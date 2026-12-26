(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Kc="180",yf=0,Tl=1,Sf=2,su=1,ru=2,hi=3,vi=0,an=1,on=2,Ni=0,Ns=1,Al=2,Rl=3,Cl=4,bf=5,is=100,Ef=101,wf=102,Tf=103,Af=104,Rf=200,Cf=201,Pf=202,Lf=203,Za=204,ja=205,If=206,Df=207,Uf=208,Nf=209,Ff=210,Of=211,Bf=212,zf=213,kf=214,Qa=0,tc=1,ec=2,Bs=3,nc=4,ic=5,sc=6,rc=7,No=0,Hf=1,Vf=2,Fi=0,Gf=1,Wf=2,Xf=3,qf=4,Yf=5,$f=6,Kf=7,ou=300,zs=301,ks=302,oc=303,ac=304,Fo=306,Hs=1e3,rs=1001,cc=1002,pn=1003,Jf=1004,Nr=1005,Yn=1006,Wo=1007,os=1008,Zn=1009,au=1010,cu=1011,xr=1012,Jc=1013,hs=1014,$n=1015,Ir=1016,Zc=1017,jc=1018,Mr=1020,lu=35902,hu=35899,uu=1021,fu=1022,Nn=1023,yr=1026,Sr=1027,Qc=1028,tl=1029,du=1030,el=1031,nl=1033,So=33776,bo=33777,Eo=33778,wo=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,vc=37809,_c=37810,xc=37811,Mc=37812,yc=37813,Sc=37814,bc=37815,Ec=37816,wc=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Lc=36494,Ic=36495,Dc=36283,Uc=36284,Nc=36285,Fc=36286,Zf=3200,pu=3201,il=0,jf=1,Li="",je="srgb",Vs="srgb-linear",Ro="linear",ge="srgb",gs=7680,Pl=519,Qf=512,td=513,ed=514,mu=515,nd=516,id=517,sd=518,rd=519,Oc=35044,od=35048,Ll="300 es",Kn=2e3,Co=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Il=1234567;const ur=Math.PI/180,br=180/Math.PI;function Jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function sl(i,t){return(i%t+t)%t}function ad(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cd(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function ld(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function hd(i,t=1){return t-Math.abs(sl(i,t*2)-t)}function ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pd(i,t){return i+Math.random()*(t-i)}function md(i){return i*(.5-Math.random())}function gd(i){i!==void 0&&(Il=i);let t=Il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vd(i){return i*ur}function _d(i){return i*br}function xd(i){return(i&i-1)===0&&i!==0}function Md(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const gu={DEG2RAD:ur,RAD2DEG:br,generateUUID:Jn,clamp:oe,euclideanModulo:sl,mapLinear:ad,inverseLerp:cd,lerp:fr,damp:ld,pingpong:hd,smoothstep:ud,smootherstep:fd,randInt:dd,randFloat:pd,randFloatSpread:md,seededRandom:gd,degToRad:vd,radToDeg:_d,isPowerOfTwo:xd,ceilPowerOfTwo:Md,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Sd,normalize:pe,denormalize:Dn};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let g=1-a;const m=l*f+c*d+h*p+u*v,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),E=Math.atan2(A,m*M);g=Math.sin(g*E)/A,a=Math.sin(a*E)/A}const _=a*M;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+v*_,g===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xo=new W,Dl=new xi;class ie{constructor(t,e,n,s,r,o,a,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],M=s[1],y=s[4],_=s[7],A=s[2],E=s[5],I=s[8];return r[0]=o*v+a*M+l*A,r[3]=o*g+a*y+l*E,r[6]=o*m+a*_+l*I,r[1]=c*v+h*M+u*A,r[4]=c*g+h*y+u*E,r[7]=c*m+h*_+u*I,r[2]=f*v+d*M+p*A,r[5]=f*g+d*y+p*E,r[8]=f*m+d*_+p*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qo.makeScale(t,e)),this}rotate(t){return this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qo=new ie;function vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bd(){const i=Er("canvas");return i.style.display="block",i}const Ul={};function wr(i){i in Ul||(Ul[i]=!0,console.warn(i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Nl=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){const i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}const ue=wd();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vs;class Td{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Er("canvas")),vs.width=t.width,vs.height=t.height;const s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ad=0;class rl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yo(s[o].image)):r.push(Yo(s[o]))}else r=Yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rd=0;const $o=new W;class Ke extends qs{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=rs,s=rs,r=Yn,o=os,a=Nn,l=Zn,c=Ke.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Jn(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=ou;Ke.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(d+1)/2,A=(m+1)/2,E=(h+f)/4,I=(u+v)/4,N=(p+g)/4;return y>_&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=I/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=N/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=I/r,s=N/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cd extends qs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ke(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new rl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends Cd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _u extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Or.subVectors(this.max,Zs),_s.subVectors(t.a,Zs),xs.subVectors(t.b,Zs),Ms.subVectors(t.c,Zs),yi.subVectors(xs,_s),Si.subVectors(Ms,xs),Wi.subVectors(_s,Ms);let e=[0,-yi.z,yi.y,0,-Si.z,Si.y,0,-Wi.z,Wi.y,yi.z,0,-yi.x,Si.z,0,-Si.x,Wi.z,0,-Wi.x,-yi.y,yi.x,0,-Si.y,Si.x,0,-Wi.y,Wi.x,0];return!Ko(e,_s,xs,Ms,Or)||(e=[1,0,0,0,1,0,0,0,1],!Ko(e,_s,xs,Ms,Or))?!1:(Br.crossVectors(yi,Si),e=[Br.x,Br.y,Br.z],Ko(e,_s,xs,Ms,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new W,new W,new W,new W,new W,new W,new W,new W],bn=new W,Fr=new Hi,_s=new W,xs=new W,Ms=new W,yi=new W,Si=new W,Wi=new W,Zs=new W,Or=new W,Br=new W,Xi=new W;function Ko(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);const a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ld=new Hi,js=new W,Jo=new W;class Ys{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Jo)),this.expandByPoint(js.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new W,Zo=new W,zr=new W,bi=new W,jo=new W,kr=new W,Qo=new W;class Id{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Zo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(zr),a=bi.dot(this.direction),l=-bi.dot(zr),c=bi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zo).addScaledVector(zr,f),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){jo.subVectors(e,t),kr.subVectors(n,t),Qo.crossVectors(jo,kr);let o=this.direction.dot(Qo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);const l=a*this.direction.dot(kr.crossVectors(bi,kr));if(l<0)return null;const c=a*this.direction.dot(jo.cross(bi));if(c<0||l+c>o)return null;const h=-a*bi.dot(Qo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ud)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ei.crossVectors(n,fn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ei.crossVectors(n,fn)),Ei.normalize(),Hr.crossVectors(fn,Ei),s[0]=Ei.x,s[4]=Hr.x,s[8]=fn.x,s[1]=Ei.y,s[5]=Hr.y,s[9]=fn.y,s[2]=Ei.z,s[6]=Hr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],y=n[7],_=n[11],A=n[15],E=s[0],I=s[4],N=s[8],S=s[12],x=s[1],D=s[5],L=s[9],z=s[13],X=s[2],B=s[6],w=s[10],C=s[14],T=s[3],P=s[7],O=s[11],V=s[15];return r[0]=o*E+a*x+l*X+c*T,r[4]=o*I+a*D+l*B+c*P,r[8]=o*N+a*L+l*w+c*O,r[12]=o*S+a*z+l*C+c*V,r[1]=h*E+u*x+f*X+d*T,r[5]=h*I+u*D+f*B+d*P,r[9]=h*N+u*L+f*w+d*O,r[13]=h*S+u*z+f*C+d*V,r[2]=p*E+v*x+g*X+m*T,r[6]=p*I+v*D+g*B+m*P,r[10]=p*N+v*L+g*w+m*O,r[14]=p*S+v*z+g*C+m*V,r[3]=M*E+y*x+_*X+A*T,r[7]=M*I+y*D+_*B+A*P,r[11]=M*N+y*L+_*w+A*O,r[15]=M*S+y*z+_*C+A*V,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=u*g*c-v*f*c+v*l*d-a*g*d-u*l*m+a*f*m,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,_=h*v*c-p*u*c+p*a*d-o*v*d-h*a*m+o*u*m,A=p*u*l-h*v*l-p*a*f+o*v*f+h*a*g-o*u*g,E=e*M+n*y+s*_+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/E;return t[0]=M*I,t[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*m-n*f*m)*I,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*I,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*I,t[4]=y*I,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*I,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*I,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*I,t[8]=_*I,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*m-e*u*m)*I,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*I,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*I,t[12]=A*I,t[13]=(h*v*s-p*u*s+p*n*f-e*v*f-h*n*g+e*u*g)*I,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*I,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,M=l*c,y=l*h,_=l*u,A=n.x,E=n.y,I=n.z;return s[0]=(1-(v+m))*A,s[1]=(d+_)*A,s[2]=(p-y)*A,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+y)*I,s[9]=(g-M)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ys.set(s[0],s[1],s[2]).length();const o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const c=1/r,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Kn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Kn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Co)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Kn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Co)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ys=new W,En=new Gt,Dd=new W(0,0,0),Ud=new W(1,1,1),Ei=new W,Hr=new W,fn=new W,Ol=new Gt,Bl=new xi;class On{constructor(t=0,e=0,n=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class xu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nd=0;const zl=new W,Ss=new xi,ni=new Gt,Vr=new W,Qs=new W,Fd=new W,Od=new xi,kl=new W(1,0,0),Hl=new W(0,1,0),Vl=new W(0,0,1),Gl={type:"added"},Bd={type:"removed"},bs={type:"childadded",child:null},ta={type:"childremoved",child:null};class $e extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new W,e=new On,n=new xi,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ie}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Hl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Hl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Qs,Vr,this.up):ni.lookAt(Vr,Qs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ni),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gl),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gl),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}$e.DEFAULT_UP=new W(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new W,ii=new W,ea=new W,si=new W,Es=new W,ws=new W,Wl=new W,na=new W,ia=new W,sa=new W,ra=new Le,oa=new Le,aa=new Le;class Un{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),ii.subVectors(n,e),ea.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(ii),l=wn.dot(ea),c=ii.dot(ii),h=ii.dot(ea),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ra.setScalar(0),oa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ra,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(aa,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),ii.subVectors(t,e),wn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),wn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Es.subVectors(s,n),ws.subVectors(r,n),na.subVectors(t,n);const l=Es.dot(na),c=ws.dot(na);if(l<=0&&c<=0)return e.copy(n);ia.subVectors(t,s);const h=Es.dot(ia),u=ws.dot(ia);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Es,o);sa.subVectors(t,r);const d=Es.dot(sa),p=ws.dot(sa);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ws,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Wl.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Wl,a);const m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Es,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=sl(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ue.workingToColorSpace(Ze.copy(this),t),Math.round(oe(Ze.r*255,0,255))*65536+Math.round(oe(Ze.g*255,0,255))*256+Math.round(oe(Ze.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ze.copy(this),e);const n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=je){ue.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,s=Ze.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Gr);const n=fr(wi.h,Gr.h,e),s=fr(wi.s,Gr.s,e),r=fr(wi.l,Gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Ot;Ot.NAMES=Mu;let zd=0;class $s extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ns,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=ja,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class yu extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new W,Wr=new Et;let kd=0;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}}class Su extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bu extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hd=0;const vn=new Gt,la=new $e,Ts=new W,dn=new Hi,tr=new Hi,qe=new W;class ye extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vu(t)?bu:Su)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(dn.min,tr.min),dn.expandByPoint(qe),qe.addVectors(dn.max,tr.max),dn.expandByPoint(qe)):(dn.expandByPoint(tr.min),dn.expandByPoint(tr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),qe.add(Ts)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new W,l[N]=new W;const c=new W,h=new W,u=new W,f=new Et,d=new Et,p=new Et,v=new W,g=new W;function m(N,S,x){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(D),a[N].add(v),a[S].add(v),a[x].add(v),l[N].add(g),l[S].add(g),l[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,S=M.length;N<S;++N){const x=M[N],D=x.start,L=x.count;for(let z=D,X=D+L;z<X;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new W,_=new W,A=new W,E=new W;function I(N){A.fromBufferAttribute(s,N),E.copy(A);const S=a[N];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(E,S);const D=_.dot(l[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,D)}for(let N=0,S=M.length;N<S;++N){const x=M[N],D=x.start,L=x.count;for(let z=D,X=D+L;z<X;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new Gt,qi=new Id,Xr=new Ys,ql=new W,qr=new W,Yr=new W,$r=new W,ha=new W,Kr=new W,Yl=new W,Jr=new W;class Ie extends $e{constructor(t=new ye,e=new yu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ha.fromBufferAttribute(u,t),o?Kr.addScaledVector(ha,h):Kr.addScaledVector(ha.sub(e),h))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Xr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Xr,ql)===null||qi.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Xl.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){const E=a.getX(_),I=a.getX(_+1),N=a.getX(_+2);s=Zr(this,m,t,n,c,h,u,E,I,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const M=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Zr(this,o,t,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){const E=_,I=_+1,N=_+2;s=Zr(this,m,t,n,c,h,u,E,I,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const M=g,y=g+1,_=g+2;s=Zr(this,o,t,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Vd(i,t,e,n,s,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vi,a),l===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Jr);return c<e.near||c>e.far?null:{distance:c,point:Jr.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,qr),i.getVertexPosition(l,Yr),i.getVertexPosition(c,$r);const h=Vd(i,t,e,n,qr,Yr,$r,Yl);if(h){const u=new W;Un.getBarycoord(Yl,qr,Yr,$r,u),s&&(h.uv=Un.getInterpolatedAttribute(s,a,l,c,u,new Et)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new W,materialIndex:0};Un.getNormal(qr,Yr,$r,f.normal),h.face=f,h.barycoord=u}return h}class ke extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(v,g,m,M,y,_,A,E,I,N,S){const x=_/I,D=A/N,L=_/2,z=A/2,X=E/2,B=I+1,w=N+1;let C=0,T=0;const P=new W;for(let O=0;O<w;O++){const V=O*D-z;for(let $=0;$<B;$++){const ot=$*x-L;P[v]=ot*M,P[g]=V*y,P[m]=X,c.push(P.x,P.y,P.z),P[v]=0,P[g]=0,P[m]=E>0?1:-1,h.push(P.x,P.y,P.z),u.push($/I),u.push(1-O/N),C+=1}}for(let O=0;O<N;O++)for(let V=0;V<I;V++){const $=f+V+B*O,ot=f+V+B*(O+1),vt=f+(V+1)+B*(O+1),_t=f+(V+1)+B*O;l.push($,ot,_t),l.push(ot,vt,_t),T+=6}a.addGroup(d,T,S),d+=T,f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){const t={};for(let e=0;e<i.length;e++){const n=Gs(i[e]);for(const s in n)t[s]=n[s]}return t}function Gd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Wd={clone:Gs,merge:rn};var Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wu extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new W,$l=new Et,Kl=new Et;class Mn extends wu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return br*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,$l,Kl),e.subVectors(Kl,$l)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const As=-90,Rs=1;class Yd extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(As,Rs,t,e);s.layers=this.layers,this.add(s);const r=new Mn(As,Rs,t,e);r.layers=this.layers,this.add(r);const o=new Mn(As,Rs,t,e);o.layers=this.layers,this.add(o);const a=new Mn(As,Rs,t,e);a.layers=this.layers,this.add(a);const l=new Mn(As,Rs,t,e);l.layers=this.layers,this.add(l);const c=new Mn(As,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Tu extends Ke{constructor(t=[],e=zs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $d extends us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ni});r.uniforms.tEquirect.value=e;const o=new Ie(s,r),a=e.minFilter;return e.minFilter===os&&(e.minFilter=Yn),new Yd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Di extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kd={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ol{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jd extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Zd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new W;class dr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jd extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jl extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cs=new Gt,Zl=new Gt,jr=[],jl=new Hi,Qd=new Gt,er=new Ie,nr=new Ys;class Au extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),jl.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),nr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Zl.multiplyMatrices(n,Cs),er.matrixWorld=Zl,er.raycast(t,jr);for(let o=0,a=jr.length;o<a;o++){const l=jr[o];l.instanceId=r,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jd(new Float32Array(s*this.count),s,this.count,Qc,$n));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fa=new W,tp=new W,ep=new ie;class es{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=fa.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ep.getNormalMatrix(t),s=this.coplanarPoint(fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new Ys,np=new Et(.5,.5),Qr=new W;class Oo{constructor(t=new es,e=new es,n=new es,s=new es,r=new es,o=new es){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],M=r[12],y=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,m-p,A-M).normalize(),s[1].setComponents(c+o,d+h,m+p,A+M).normalize(),s[2].setComponents(c+a,d+u,m+v,A+y).normalize(),s[3].setComponents(c-a,d-u,m-v,A-y).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,m-g,A-_).normalize();else if(s[4].setComponents(c-l,d-f,m-g,A-_).normalize(),e===Kn)s[5].setComponents(c+l,d+f,m+g,A+_).normalize();else if(e===Co)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);const e=np.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class al extends Ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ru extends Ke{constructor(t,e,n=hs,s,r,o,a=pn,l=pn,c,h=yr,u=1){if(h!==yr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Cu extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class zi extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new W,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ze extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function M(){const _=new W,A=new W;let E=0;const I=(e-t)/n;for(let N=0;N<=r;N++){const S=[],x=N/r,D=x*(e-t)+t;for(let L=0;L<=s;L++){const z=L/s,X=z*l+a,B=Math.sin(X),w=Math.cos(X);A.x=D*B,A.y=-x*n+g,A.z=D*w,u.push(A.x,A.y,A.z),_.set(B,I,w).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-x),S.push(p++)}v.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){const x=v[S][N],D=v[S+1][N],L=v[S+1][N+1],z=v[S][N+1];(t>0||S!==0)&&(h.push(x,D,z),E+=3),(e>0||S!==r-1)&&(h.push(D,L,z),E+=3)}c.addGroup(m,E,0),m+=E}function y(_){const A=p,E=new Et,I=new W;let N=0;const S=_===!0?t:e,x=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*x,0),f.push(0,x,0),d.push(.5,.5),p++;const D=p;for(let L=0;L<=s;L++){const X=L/s*l+a,B=Math.cos(X),w=Math.sin(X);I.x=S*w,I.y=g*x,I.z=S*B,u.push(I.x,I.y,I.z),f.push(0,x,0),E.x=B*.5+.5,E.y=w*.5*x+.5,d.push(E.x,E.y),p++}for(let L=0;L<s;L++){const z=A+L,X=D+L;_===!0?h.push(X,X+1,z):h.push(X+1,X,z),N+=3}c.addGroup(m,N,_===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cl extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new cl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new W,_=new W,A=new W;for(let E=0;E<e.length;E+=3)d(e[E+0],y),d(e[E+1],_),d(e[E+2],A),l(y,_,A,M)}function l(M,y,_,A){const E=A+1,I=[];for(let N=0;N<=E;N++){I[N]=[];const S=M.clone().lerp(_,N/E),x=y.clone().lerp(_,N/E),D=E-N;for(let L=0;L<=D;L++)L===0&&N===E?I[N][L]=S:I[N][L]=S.clone().lerp(x,L/D)}for(let N=0;N<E;N++)for(let S=0;S<2*(E-N)-1;S++){const x=Math.floor(S/2);S%2===0?(f(I[N][x+1]),f(I[N+1][x]),f(I[N][x])):(f(I[N][x+1]),f(I[N+1][x+1]),f(I[N+1][x]))}}function c(M){const y=new W;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new W;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=g(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;o.push(_,1-A)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],_=o[M+2],A=o[M+4],E=Math.max(y,_,A),I=Math.min(y,_,A);E>.9&&I<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){const _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){const M=new W,y=new W,_=new W,A=new W,E=new Et,I=new Et,N=new Et;for(let S=0,x=0;S<r.length;S+=9,x+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(o[x+0],o[x+1]),I.set(o[x+2],o[x+3]),N.set(o[x+4],o[x+5]),A.copy(M).add(y).add(_).divideScalar(3);const D=g(A);v(E,x+0,M,D),v(I,x+2,y,D),v(N,x+4,_,D)}}function v(M,y,_,A){A<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.vertices,t.indices,t.radius,t.details)}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,s=[],r=[],o=[],a=new W,l=new Gt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ll extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ip extends ll{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const to=new W,da=new hl,pa=new hl,ma=new hl;class Pu extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(to.subVectors(s[0],s[1]).add(s[0]),c=to);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(to.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),da.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,g),pa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,g),ma.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(da.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),pa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ma.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(da.calc(l),pa.calc(l),ma.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ql(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function sp(i,t){const e=1-i;return e*e*t}function rp(i,t){return 2*(1-i)*i*t}function op(i,t){return i*i*t}function pr(i,t,e,n){return sp(i,t)+rp(i,e)+op(i,n)}function ap(i,t){const e=1-i;return e*e*e*t}function cp(i,t){const e=1-i;return 3*e*e*i*t}function lp(i,t){return 3*(1-i)*i*i*t}function hp(i,t){return i*i*i*t}function mr(i,t,e,n,s){return ap(i,t)+cp(i,e)+lp(i,n)+hp(i,s)}class Lu extends jn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class up extends jn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y),mr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Iu extends jn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Du extends jn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uu extends jn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nu extends jn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y),pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ql(a,l.x,c.x,h.x,u.x),Ql(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Et().fromArray(s))}return this}}var Po=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:Pu,CubicBezierCurve:Lu,CubicBezierCurve3:up,EllipseCurve:ll,LineCurve:Iu,LineCurve3:Du,QuadraticBezierCurve:Uu,QuadraticBezierCurve3:Nu,SplineCurve:Fu});class fp extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Po[s.type]().fromJSON(s))}return this}}class Tr extends fp{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Iu(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Uu(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Lu(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Fu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new ll(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ls extends Tr{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Tr().fromJSON(s))}return this}}function dp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ou(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_p(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ar(r,o,e,a,l,c,0),o}function Ou(i,t,e,n,s){let r;if(s===Cp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=th(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=th(o/n|0,i[o],i[o+1],r);return r&&Ws(r,r.next)&&(Cr(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ws(e,e.next)||Re(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&bp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?mp(i,n,s,r):pp(i)){t.push(l.i,i.i,c.i),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=gp(fs(i),t),Ar(i,t,e,n,s,r,2)):o===2&&vp(i,t,e,n,s,r):Ar(fs(i),t,e,n,s,r,1);break}}}function pp(i){const t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&or(s,a,r,l,o,c,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),m=Bc(d,p,t,e,n),M=Bc(v,g,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&or(a,h,l,u,c,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&or(a,h,l,u,c,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&or(a,h,l,u,c,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&or(a,h,l,u,c,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ws(n,s)&&zu(n,e,e.next,s)&&Rr(n,s)&&Rr(s,n)&&(t.push(n.i,e.i,s.i),Cr(e),Cr(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function vp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tp(o,a)){let l=ku(o,a);o=fs(o,o.next),l=fs(l,l.next),Ar(o,t,e,n,s,r,0),Ar(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _p(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ou(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wp(c))}s.sort(xp);for(let r=0;r<s.length;r++)e=Mp(s[r],e);return e}function xp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mp(i,t){const e=yp(i,t);if(!e)return t;const n=ku(e,i);return fs(n,n.next),fs(e,e.next)}function yp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ws(i,e))return e;do{if(Ws(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Rr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Sp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Sp(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function bp(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ep(s)}function Ep(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function or(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Bu(i,t,e,n,s,r,o,a)}function Tp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ap(i,t)&&(Rr(i,t)&&Rr(t,i)&&Rp(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Ws(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ws(i,t){return i.x===t.x&&i.y===t.y}function zu(i,t,e,n){const s=no(Re(i,t,e)),r=no(Re(i,t,n)),o=no(Re(e,n,i)),a=no(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&eo(i,e,t)||r===0&&eo(i,n,t)||o===0&&eo(e,i,n)||a===0&&eo(e,t,n))}function eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function no(i){return i>0?1:i<0?-1:0}function Ap(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Rp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ku(i,t){const e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function th(i,t,e,n){const s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Pp{static triangulate(t,e,n=2){return dp(t,e,n)}}class Qe{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Qe.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];eh(t),nh(n,t);let o=t.length;e.forEach(eh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,nh(n,e[l]);const a=Pp.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function eh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Oi extends ye{constructor(t=new ls([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Lp;let y,_=!1,A,E,I,N;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,A=m.computeFrenetFrames(h,!1),E=new W,I=new W,N=new W),f||(g=0,d=0,p=0,v=0);const S=a.extractPoints(c);let x=S.shape;const D=S.holes;if(!Qe.isClockWise(x)){x=x.reverse();for(let ct=0,at=D.length;ct<at;ct++){const lt=D[ct];Qe.isClockWise(lt)&&(D[ct]=lt.reverse())}}function z(ct){const lt=10000000000000001e-36;let ht=ct[0];for(let H=1;H<=ct.length;H++){const et=H%ct.length,U=ct[et],Y=U.x-ht.x,Q=U.y-ht.y,R=Y*Y+Q*Q,b=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(ht.x),Math.abs(ht.y)),G=lt*b*b;if(R<=G){ct.splice(et,1),H--;continue}ht=U}}z(x),D.forEach(z);const X=D.length,B=x;for(let ct=0;ct<X;ct++){const at=D[ct];x=x.concat(at)}function w(ct,at,lt){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(at,lt)}const C=x.length;function T(ct,at,lt){let ht,H,et;const U=ct.x-at.x,Y=ct.y-at.y,Q=lt.x-ct.x,R=lt.y-ct.y,b=U*U+Y*Y,G=U*R-Y*Q;if(Math.abs(G)>Number.EPSILON){const Z=Math.sqrt(b),tt=Math.sqrt(Q*Q+R*R),q=at.x-Y/Z,pt=at.y+U/Z,mt=lt.x-R/tt,xt=lt.y+Q/tt,wt=((mt-q)*R-(xt-pt)*Q)/(U*R-Y*Q);ht=q+U*wt-ct.x,H=pt+Y*wt-ct.y;const St=ht*ht+H*H;if(St<=2)return new Et(ht,H);et=Math.sqrt(St/2)}else{let Z=!1;U>Number.EPSILON?Q>Number.EPSILON&&(Z=!0):U<-Number.EPSILON?Q<-Number.EPSILON&&(Z=!0):Math.sign(Y)===Math.sign(R)&&(Z=!0),Z?(ht=-Y,H=U,et=Math.sqrt(b)):(ht=U,H=Y,et=Math.sqrt(b/2))}return new Et(ht/et,H/et)}const P=[];for(let ct=0,at=B.length,lt=at-1,ht=ct+1;ct<at;ct++,lt++,ht++)lt===at&&(lt=0),ht===at&&(ht=0),P[ct]=T(B[ct],B[lt],B[ht]);const O=[];let V,$=P.concat();for(let ct=0,at=X;ct<at;ct++){const lt=D[ct];V=[];for(let ht=0,H=lt.length,et=H-1,U=ht+1;ht<H;ht++,et++,U++)et===H&&(et=0),U===H&&(U=0),V[ht]=T(lt[ht],lt[et],lt[U]);O.push(V),$=$.concat(V)}let ot;if(g===0)ot=Qe.triangulateShape(B,D);else{const ct=[],at=[];for(let lt=0;lt<g;lt++){const ht=lt/g,H=d*Math.cos(ht*Math.PI/2),et=p*Math.sin(ht*Math.PI/2)+v;for(let U=0,Y=B.length;U<Y;U++){const Q=w(B[U],P[U],et);J(Q.x,Q.y,-H),ht===0&&ct.push(Q)}for(let U=0,Y=X;U<Y;U++){const Q=D[U];V=O[U];const R=[];for(let b=0,G=Q.length;b<G;b++){const Z=w(Q[b],V[b],et);J(Z.x,Z.y,-H),ht===0&&R.push(Z)}ht===0&&at.push(R)}}ot=Qe.triangulateShape(ct,at)}const vt=ot.length,_t=p+v;for(let ct=0;ct<C;ct++){const at=f?w(x[ct],$[ct],_t):x[ct];_?(I.copy(A.normals[0]).multiplyScalar(at.x),E.copy(A.binormals[0]).multiplyScalar(at.y),N.copy(y[0]).add(I).add(E),J(N.x,N.y,N.z)):J(at.x,at.y,0)}for(let ct=1;ct<=h;ct++)for(let at=0;at<C;at++){const lt=f?w(x[at],$[at],_t):x[at];_?(I.copy(A.normals[ct]).multiplyScalar(lt.x),E.copy(A.binormals[ct]).multiplyScalar(lt.y),N.copy(y[ct]).add(I).add(E),J(N.x,N.y,N.z)):J(lt.x,lt.y,u/h*ct)}for(let ct=g-1;ct>=0;ct--){const at=ct/g,lt=d*Math.cos(at*Math.PI/2),ht=p*Math.sin(at*Math.PI/2)+v;for(let H=0,et=B.length;H<et;H++){const U=w(B[H],P[H],ht);J(U.x,U.y,u+lt)}for(let H=0,et=D.length;H<et;H++){const U=D[H];V=O[H];for(let Y=0,Q=U.length;Y<Q;Y++){const R=w(U[Y],V[Y],ht);_?J(R.x,R.y+y[h-1].y,y[h-1].x+lt):J(R.x,R.y,u+lt)}}}j(),st();function j(){const ct=s.length/3;if(f){let at=0,lt=C*at;for(let ht=0;ht<vt;ht++){const H=ot[ht];nt(H[2]+lt,H[1]+lt,H[0]+lt)}at=h+g*2,lt=C*at;for(let ht=0;ht<vt;ht++){const H=ot[ht];nt(H[0]+lt,H[1]+lt,H[2]+lt)}}else{for(let at=0;at<vt;at++){const lt=ot[at];nt(lt[2],lt[1],lt[0])}for(let at=0;at<vt;at++){const lt=ot[at];nt(lt[0]+C*h,lt[1]+C*h,lt[2]+C*h)}}n.addGroup(ct,s.length/3-ct,0)}function st(){const ct=s.length/3;let at=0;bt(B,at),at+=B.length;for(let lt=0,ht=D.length;lt<ht;lt++){const H=D[lt];bt(H,at),at+=H.length}n.addGroup(ct,s.length/3-ct,1)}function bt(ct,at){let lt=ct.length;for(;--lt>=0;){const ht=lt;let H=lt-1;H<0&&(H=ct.length-1);for(let et=0,U=h+g*2;et<U;et++){const Y=C*et,Q=C*(et+1),R=at+ht+Y,b=at+H+Y,G=at+H+Q,Z=at+ht+Q;ft(R,b,G,Z)}}}function J(ct,at,lt){l.push(ct),l.push(at),l.push(lt)}function nt(ct,at,lt){gt(ct),gt(at),gt(lt);const ht=s.length/3,H=M.generateTopUV(n,s,ht-3,ht-2,ht-1);k(H[0]),k(H[1]),k(H[2])}function ft(ct,at,lt,ht){gt(ct),gt(at),gt(ht),gt(at),gt(lt),gt(ht);const H=s.length/3,et=M.generateSideWallUV(n,s,H-6,H-3,H-2,H-1);k(et[0]),k(et[1]),k(et[3]),k(et[1]),k(et[2]),k(et[3])}function gt(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function k(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ip(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Po[s.type]().fromJSON(s)),new Oi(n,t.options)}}const Lp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-u),new Et(f,1-p),new Et(v,1-m)]:[new Et(a,1-l),new Et(h,1-u),new Et(d,1-p),new Et(g,1-m)]}};function Ip(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ul extends Bo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ul(t.radius,t.detail)}}class Lo extends ye{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new W,f=new Et,d=new W,p=new W,v=new W;let g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let M=0;M<=e;M++){const y=n+M*h*s,_=Math.sin(y),A=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*A,o.push(u.x,u.y,u.z),f.x=M/e,f.y=E/(t.length-1),a.push(f.x,f.y);const I=l[3*E+0]*_,N=l[3*E+1],S=l[3*E+0]*A;c.push(I,N,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const _=y+M*t.length,A=_,E=_+t.length,I=_+t.length+1,N=_+1;r.push(A,E,N),r.push(I,N,E)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.points,t.segments,t.phiStart,t.phiLength)}}class fl extends Bo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fl(t.radius,t.detail)}}class zo extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const M=m*f-o;for(let y=0;y<c;y++){const _=y*u-r;p.push(_,-M,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){const y=M+c*m,_=M+c*(m+1),A=M+1+c*(m+1),E=M+1+c*m;d.push(y,_,E),d.push(_,A,E)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bi extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new W,f=new W,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const M=[],y=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(E+_,1-y),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const y=h[m][M+1],_=h[m][M],A=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&d.push(y,_,E),(m!==n-1||l<Math.PI)&&d.push(_,A,E)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xs extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new W,u=new W,f=new W;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,M=(s+1)*d+p;o.push(v,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ko extends ye{constructor(t=new Nu(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new W,l=new W,c=new Et;let h=new W;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),M(),m()}function g(y){h=t.getPointAt(y/e,h);const _=o.normals[y],A=o.binormals[y];for(let E=0;E<=s;E++){const I=E/s*Math.PI*2,N=Math.sin(I),S=-Math.cos(I);l.x=S*_.x+N*A.x,l.y=S*_.y+N*A.y,l.z=S*_.z+N*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){const A=(s+1)*(y-1)+(_-1),E=(s+1)*y+(_-1),I=(s+1)*y+_,N=(s+1)*(y-1)+_;p.push(A,E,N),p.push(E,I,N)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ko(new Po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Dp extends $s{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bn extends $s{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hu extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Up extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ga={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Np{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Fp=new Np;class dl{constructor(t){this.manager=t!==void 0?t:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}dl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ps=new WeakMap;class Op extends dl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ga.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ps.get(o);u===void 0&&(u=[],Ps.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Er("img");function l(){h(),e&&e(this);const u=Ps.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Ps.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ga.remove(`image:${t}`);const f=Ps.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ga.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Bp extends dl{constructor(t){super(t)}load(t,e,n,s){const r=new Ke,o=new Op(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Vu extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zp extends Vu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const va=new Gt,ih=new W,sh=new W;class kp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sh),e.updateMatrixWorld(),va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(va,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Gu extends wu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hp extends kp{constructor(){super(new Gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vp extends Vu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Hp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gp extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Wp extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Xp extends Zd{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}function rh(i,t,e,n){const s=qp(n);switch(e){case uu:return i*t;case Qc:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case du:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Lc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qp(i){switch(i){case Zn:case au:return{byteLength:1,components:1};case xr:case cu:case Ir:return{byteLength:2,components:1};case Zc:case jc:return{byteLength:2,components:4};case hs:case Jc:case $n:return{byteLength:4,components:1};case lu:case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);function Wu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,q0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,u1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,M1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,E1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Zp,alphatest_fragment:jp,alphatest_pars_fragment:Qp,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:c0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:v0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:x0,displacementmap_pars_vertex:M0,displacementmap_vertex:y0,emissivemap_fragment:S0,emissivemap_pars_fragment:b0,colorspace_fragment:E0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:k0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:I0,fog_fragment:D0,fog_pars_fragment:U0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:B0,lights_pars_begin:z0,lights_toon_fragment:H0,lights_toon_pars_fragment:V0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:$0,lights_fragment_end:K0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:tm,map_pars_fragment:em,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:om,morphcolor_vertex:am,morphnormal_vertex:cm,morphtarget_pars_vertex:lm,morphtarget_vertex:hm,normal_fragment_begin:um,normal_fragment_maps:fm,normal_pars_fragment:dm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:xm,iridescence_pars_fragment:Mm,opaque_fragment:ym,packing:Sm,premultiplied_alpha_fragment:bm,project_vertex:Em,dithering_fragment:wm,dithering_pars_fragment:Tm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Im,skinbase_vertex:Dm,skinning_pars_vertex:Um,skinning_vertex:Nm,skinnormal_vertex:Fm,specularmap_fragment:Om,specularmap_pars_fragment:Bm,tonemapping_fragment:zm,tonemapping_pars_fragment:km,transmission_fragment:Hm,transmission_pars_fragment:Vm,uv_pars_fragment:Gm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:Ym,background_frag:$m,backgroundCube_vert:Km,backgroundCube_frag:Jm,cube_vert:Zm,cube_frag:jm,depth_vert:Qm,depth_frag:t1,distanceRGBA_vert:e1,distanceRGBA_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:o1,meshbasic_vert:a1,meshbasic_frag:c1,meshlambert_vert:l1,meshlambert_frag:h1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:v1,meshphysical_frag:_1,meshtoon_vert:x1,meshtoon_frag:M1,points_vert:y1,points_frag:S1,shadow_vert:b1,shadow_frag:E1,sprite_vert:w1,sprite_frag:T1},Dt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},qn={basic:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:rn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:rn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:rn([Dt.points,Dt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:rn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:rn([Dt.common,Dt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:rn([Dt.sprite,Dt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:rn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:rn([Dt.lights,Dt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};qn.physical={uniforms:rn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const io={r:0,b:0,g:0},$i=new On,A1=new Gt;function R1(i,t,e,n,s,r,o){const a=new Ot(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const A=p(y);A===null?m(a,l):A&&A.isColor&&(m(A,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){const A=p(_);A&&(A.isCubeTexture||A.mapping===Fo)?(h===void 0&&(h=new Ie(new ke(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Gs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(_.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler($i)),h.material.toneMapped=ue.getTransfer(A.colorSpace)!==ge,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ie(new zo(2,2),new _i({name:"BackgroundMaterial",uniforms:Gs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ue.getTransfer(A.colorSpace)!==ge,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(io,Eu(i)),n.buffers.color.setClear(io.r,io.g,io.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:g,dispose:M}}function C1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(x,D,L,z,X){let B=!1;const w=u(z,L,D);r!==w&&(r=w,c(r.object)),B=d(x,z,L,X),B&&p(x,z,L,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(x,D,L,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,D,L){const z=L.wireframe===!0;let X=n[x.id];X===void 0&&(X={},n[x.id]=X);let B=X[D.id];B===void 0&&(B={},X[D.id]=B);let w=B[z];return w===void 0&&(w=f(l()),B[z]=w),w}function f(x){const D=[],L=[],z=[];for(let X=0;X<e;X++)D[X]=0,L[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:z,object:x,attributes:{},index:null}}function d(x,D,L,z){const X=r.attributes,B=D.attributes;let w=0;const C=L.getAttributes();for(const T in C)if(C[T].location>=0){const O=X[T];let V=B[T];if(V===void 0&&(T==="instanceMatrix"&&x.instanceMatrix&&(V=x.instanceMatrix),T==="instanceColor"&&x.instanceColor&&(V=x.instanceColor)),O===void 0||O.attribute!==V||V&&O.data!==V.data)return!0;w++}return r.attributesNum!==w||r.index!==z}function p(x,D,L,z){const X={},B=D.attributes;let w=0;const C=L.getAttributes();for(const T in C)if(C[T].location>=0){let O=B[T];O===void 0&&(T==="instanceMatrix"&&x.instanceMatrix&&(O=x.instanceMatrix),T==="instanceColor"&&x.instanceColor&&(O=x.instanceColor));const V={};V.attribute=O,O&&O.data&&(V.data=O.data),X[T]=V,w++}r.attributes=X,r.attributesNum=w,r.index=z}function v(){const x=r.newAttributes;for(let D=0,L=x.length;D<L;D++)x[D]=0}function g(x){m(x,0)}function m(x,D){const L=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;L[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),X[x]!==D&&(i.vertexAttribDivisor(x,D),X[x]=D)}function M(){const x=r.newAttributes,D=r.enabledAttributes;for(let L=0,z=D.length;L<z;L++)D[L]!==x[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function y(x,D,L,z,X,B,w){w===!0?i.vertexAttribIPointer(x,D,L,X,B):i.vertexAttribPointer(x,D,L,z,X,B)}function _(x,D,L,z){v();const X=z.attributes,B=L.getAttributes(),w=D.defaultAttributeValues;for(const C in B){const T=B[C];if(T.location>=0){let P=X[C];if(P===void 0&&(C==="instanceMatrix"&&x.instanceMatrix&&(P=x.instanceMatrix),C==="instanceColor"&&x.instanceColor&&(P=x.instanceColor)),P!==void 0){const O=P.normalized,V=P.itemSize,$=t.get(P);if($===void 0)continue;const ot=$.buffer,vt=$.type,_t=$.bytesPerElement,j=vt===i.INT||vt===i.UNSIGNED_INT||P.gpuType===Jc;if(P.isInterleavedBufferAttribute){const st=P.data,bt=st.stride,J=P.offset;if(st.isInstancedInterleavedBuffer){for(let nt=0;nt<T.locationSize;nt++)m(T.location+nt,st.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let nt=0;nt<T.locationSize;nt++)g(T.location+nt);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let nt=0;nt<T.locationSize;nt++)y(T.location+nt,V/T.locationSize,vt,O,bt*_t,(J+V/T.locationSize*nt)*_t,j)}else{if(P.isInstancedBufferAttribute){for(let st=0;st<T.locationSize;st++)m(T.location+st,P.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let st=0;st<T.locationSize;st++)g(T.location+st);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let st=0;st<T.locationSize;st++)y(T.location+st,V/T.locationSize,vt,O,V*_t,V/T.locationSize*st*_t,j)}}else if(w!==void 0){const O=w[C];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(T.location,O);break;case 3:i.vertexAttrib3fv(T.location,O);break;case 4:i.vertexAttrib4fv(T.location,O);break;default:i.vertexAttrib1fv(T.location,O)}}}}M()}function A(){N();for(const x in n){const D=n[x];for(const L in D){const z=D[L];for(const X in z)h(z[X].object),delete z[X];delete D[L]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const D=n[x.id];for(const L in D){const z=D[L];for(const X in z)h(z[X].object),delete z[X];delete D[L]}delete n[x.id]}function I(x){for(const D in n){const L=n[D];if(L[x.id]===void 0)continue;const z=L[x.id];for(const X in z)h(z[X].object),delete z[X];delete L[x.id]}}function N(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function P1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function L1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const N=I===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Zn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==$n&&!N)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function I1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new es,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,y=M*4;let _=m.clippingState||null;l.value=_,_=h(p,f,y,d);for(let A=0;A!==y;++A)_[A]=e[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=d;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function D1(i){let t=new WeakMap;function e(o,a){return a===oc?o.mapping=zs:a===ac&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===oc||a===ac)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new $d(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Us=4,oh=[.125,.215,.35,.446,.526,.582],ss=20,_a=new Gu,ah=new Ot;let xa=null,Ma=0,ya=0,Sa=!1;const ns=(1+Math.sqrt(5))/2,Ls=1/ns,ch=[new W(-ns,Ls,0),new W(ns,Ls,0),new W(-Ls,0,ns),new W(Ls,0,ns),new W(0,ns,-Ls),new W(0,ns,Ls),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],U1=new W;class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=U1}=r;xa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,Ma,ya),this._renderer.xr.enabled=Sa,t.scissorTest=!1,so(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Ir,format:Nn,colorSpace:Vs,depthBuffer:!1},s=hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N1(r)),this._blurMaterial=F1(r,t,e)}return s}_compileMaterial(t){const e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,s,r){const l=new Mn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ah),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new yu({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Ie(new ke,v);let m=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,m=!0):(v.color.copy(ah),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;so(s,_*A,y>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;so(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ch[(s-r-1)%ch.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ss-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);const m=[];let M=0;for(let I=0;I<ss;++I){const N=I/v,S=Math.exp(-N*N/2);m.push(S),I===0?M+=S:I<g&&(M+=2*S)}for(let I=0;I<m.length;I++)m[I]=m[I]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const _=this._sizeLods[s],A=3*_*(s>y-Us?s-y+Us:0),E=4*(this._cubeSize-_);so(e,A,E,3*_,2*_),l.setRenderTarget(e),l.render(u,_a)}}function N1(i){const t=[],e=[],n=[];let s=i;const r=i-Us+1+oh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Us?l=oh[o-i+Us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*d),y=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let E=0;E<d;E++){const I=E%3*2/3-1,N=E>2?0:-1,S=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];M.set(S,v*p*E),y.set(f,g*p*E);const x=[E,E,E,E,E,E];_.set(x,m*p*E)}const A=new ye;A.setAttribute("position",new Ge(M,v)),A.setAttribute("uv",new Ge(y,g)),A.setAttribute("faceIndex",new Ge(_,m)),t.push(A),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hh(i,t,e){const n=new us(i,t,e);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function F1(i,t,e){const n=new Float32Array(ss),s=new W(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function uh(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function fh(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function O1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===oc||l===ac,h=l===zs||l===ks;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new lh(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new lh(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function B1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function z1(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let y=0,_=M.length;y<_;y+=3){const A=M[y+0],E=M[y+1],I=M[y+2];f.push(A,E,E,I,I,A)}}else if(p!==void 0){const M=p.array;v=p.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const A=y+0,E=y+1,I=y+2;f.push(A,E,E,I,I,A)}}else return;const g=new(vu(f)?bu:Su)(f,1);g.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function k1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*v[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function H1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V1(i,t,e){const n=new WeakMap,s=new Le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let A=a.attributes.position.count*_,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const I=new Float32Array(A*E*4*u),N=new _u(I,A,E,u);N.type=$n,N.needsUpdate=!0;const S=_*4;for(let D=0;D<u;D++){const L=m[D],z=M[D],X=y[D],B=A*E*4*D;for(let w=0;w<L.count;w++){const C=w*S;p===!0&&(s.fromBufferAttribute(L,w),I[B+C+0]=s.x,I[B+C+1]=s.y,I[B+C+2]=s.z,I[B+C+3]=0),v===!0&&(s.fromBufferAttribute(z,w),I[B+C+4]=s.x,I[B+C+5]=s.y,I[B+C+6]=s.z,I[B+C+7]=0),g===!0&&(s.fromBufferAttribute(X,w),I[B+C+8]=s.x,I[B+C+9]=s.y,I[B+C+10]=s.z,I[B+C+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:N,size:new Et(A,E)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function G1(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Xu=new Ke,dh=new Ru(1,1),qu=new _u,Yu=new Pd,$u=new Tu,ph=[],mh=[],gh=new Float32Array(16),vh=new Float32Array(9),_h=new Float32Array(4);function Ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ho(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Y1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function $1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;_h.set(n),i.uniformMatrix2fv(this.addr,!1,_h),Xe(e,n)}}function K1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;vh.set(n),i.uniformMatrix3fv(this.addr,!1,vh),Xe(e,n)}}function J1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),Xe(e,n)}}function Z1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dh.compareFunction=mu,r=dh):r=Xu,e.setTexture2D(t||r,s)}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$u,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function lg(i){switch(i){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return $1;case 35675:return K1;case 35676:return J1;case 5124:case 35670:return Z1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return cg}}function hg(i,t){i.uniform1fv(this.addr,t)}function ug(i,t){const e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){const e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function dg(i,t){const e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function pg(i,t){const e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mg(i,t){const e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gg(i,t){const e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function xg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Eg(i,t){i.uniform4uiv(this.addr,t)}function wg(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xu,r[o])}function Tg(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yu,r[o])}function Ag(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$u,r[o])}function Rg(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qu,r[o])}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return xg;case 35669:case 35673:return Mg;case 5125:return yg;case 36294:return Sg;case 36295:return bg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}class Pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lg(e.type)}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}}class Ig{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function xh(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){const n=i.name,s=n.length;for(ba.lastIndex=0;;){const r=ba.exec(n),o=ba.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xh(e,c===void 0?new Pg(a,i,t):new Lg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ig(a),xh(e,u)),e=u}}}class To{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Mh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ug=37297;let Ng=0;function Fg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const yh=new ie;function Og(i){ue._getMatrix(yh,ue.workingColorSpace,i);const t=`mat3( ${yh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Ro:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Fg(i.getShaderSource(t),a)}else return r}function Bg(i,t){const e=Og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zg(i,t){let e;switch(t){case Gf:e="Linear";break;case Wf:e="Reinhard";break;case Xf:e="Cineon";break;case qf:e="ACESFilmic";break;case $f:e="AgX";break;case Kf:e="Neutral";break;case Yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ro=new W;function kg(){ue.getLuminanceCoefficients(ro);const i=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Vg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ar(i){return i!==""}function bh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(Wg,qg)}const Xg=new Map;function qg(i,t){let e=se[t];if(e===void 0){const n=Xg.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(Yg,$g)}function $g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===su?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case Fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case No:t="ENVMAP_BLENDING_MULTIPLY";break;case Hf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Kg(e),c=Jg(e),h=Zg(e),u=jg(e),f=Qg(e),d=Hg(e),p=Vg(r),v=s.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),m.length>0&&(m+=`
`)):(g=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),m=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?se.tonemapping_pars_fragment:"",e.toneMapping!==Fi?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),o=kc(o),o=bh(o,e),o=Eh(o,e),a=kc(a),a=bh(a,e),a=Eh(a,e),o=wh(o),a=wh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=M+g+o,_=M+m+a,A=Mh(s,s.VERTEX_SHADER,y),E=Mh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(D){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(A)||"",X=s.getShaderInfoLog(E)||"",B=L.trim(),w=z.trim(),C=X.trim();let T=!0,P=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,E);else{const O=Sh(s,A,"vertex"),V=Sh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+O+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(w===""||C==="")&&(P=!1);P&&(D.diagnostics={runnable:T,programLog:B,vertexShader:{log:w,prefix:g},fragmentShader:{log:C,prefix:m}})}s.deleteShader(A),s.deleteShader(E),N=new To(s,v),S=Gg(s,v)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Ug)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let ev=0;class nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new iv(t),e.set(t,n)),n}}class iv{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}}function sv(i,t,e,n,s,r,o){const a=new xu,l=new nv,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,x,D,L,z){const X=L.fog,B=z.geometry,w=S.isMeshStandardMaterial?L.environment:null,C=(S.isMeshStandardMaterial?e:t).get(S.envMap||w),T=C&&C.mapping===Fo?C.image.height:null,P=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const O=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,V=O!==void 0?O.length:0;let $=0;B.morphAttributes.position!==void 0&&($=1),B.morphAttributes.normal!==void 0&&($=2),B.morphAttributes.color!==void 0&&($=3);let ot,vt,_t,j;if(P){const fe=qn[P];ot=fe.vertexShader,vt=fe.fragmentShader}else ot=S.vertexShader,vt=S.fragmentShader,l.update(S),_t=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);const st=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),J=z.isInstancedMesh===!0,nt=z.isBatchedMesh===!0,ft=!!S.map,gt=!!S.matcap,k=!!C,ct=!!S.aoMap,at=!!S.lightMap,lt=!!S.bumpMap,ht=!!S.normalMap,H=!!S.displacementMap,et=!!S.emissiveMap,U=!!S.metalnessMap,Y=!!S.roughnessMap,Q=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,G=S.iridescence>0,Z=S.sheen>0,tt=S.transmission>0,q=Q&&!!S.anisotropyMap,pt=R&&!!S.clearcoatMap,mt=R&&!!S.clearcoatNormalMap,xt=R&&!!S.clearcoatRoughnessMap,wt=G&&!!S.iridescenceMap,St=G&&!!S.iridescenceThicknessMap,Ct=Z&&!!S.sheenColorMap,Xt=Z&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,Mt=!!S.specularColorMap,Bt=!!S.specularIntensityMap,K=tt&&!!S.transmissionMap,At=tt&&!!S.thicknessMap,Lt=!!S.gradientMap,Vt=!!S.alphaMap,Tt=S.alphaTest>0,yt=!!S.alphaHash,qt=!!S.extensions;let te=Fi;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(te=i.toneMapping);const Se={shaderID:P,shaderType:S.type,shaderName:S.name,vertexShader:ot,fragmentShader:vt,defines:S.defines,customVertexShaderID:_t,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:nt,batchingColor:nt&&z._colorsTexture!==null,instancing:J,instancingColor:J&&z.instanceColor!==null,instancingMorph:J&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Vs,alphaToCoverage:!!S.alphaToCoverage,map:ft,matcap:gt,envMap:k,envMapMode:k&&C.mapping,envMapCubeUVHeight:T,aoMap:ct,lightMap:at,bumpMap:lt,normalMap:ht,displacementMap:f&&H,emissiveMap:et,normalMapObjectSpace:ht&&S.normalMapType===jf,normalMapTangentSpace:ht&&S.normalMapType===il,metalnessMap:U,roughnessMap:Y,anisotropy:Q,anisotropyMap:q,clearcoat:R,clearcoatMap:pt,clearcoatNormalMap:mt,clearcoatRoughnessMap:xt,dispersion:b,iridescence:G,iridescenceMap:wt,iridescenceThicknessMap:St,sheen:Z,sheenColorMap:Ct,sheenRoughnessMap:Xt,specularMap:Nt,specularColorMap:Mt,specularIntensityMap:Bt,transmission:tt,transmissionMap:K,thicknessMap:At,gradientMap:Lt,opaque:S.transparent===!1&&S.blending===Ns&&S.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Tt,alphaHash:yt,combine:S.combine,mapUv:ft&&v(S.map.channel),aoMapUv:ct&&v(S.aoMap.channel),lightMapUv:at&&v(S.lightMap.channel),bumpMapUv:lt&&v(S.bumpMap.channel),normalMapUv:ht&&v(S.normalMap.channel),displacementMapUv:H&&v(S.displacementMap.channel),emissiveMapUv:et&&v(S.emissiveMap.channel),metalnessMapUv:U&&v(S.metalnessMap.channel),roughnessMapUv:Y&&v(S.roughnessMap.channel),anisotropyMapUv:q&&v(S.anisotropyMap.channel),clearcoatMapUv:pt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:St&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(S.sheenRoughnessMap.channel),specularMapUv:Nt&&v(S.specularMap.channel),specularColorMapUv:Mt&&v(S.specularColorMap.channel),specularIntensityMapUv:Bt&&v(S.specularIntensityMap.channel),transmissionMapUv:K&&v(S.transmissionMap.channel),thicknessMapUv:At&&v(S.thicknessMap.channel),alphaMapUv:Vt&&v(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ht||Q),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!B.attributes.uv&&(ft||Vt),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:z.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:$,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ft&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:et&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function m(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)x.push(D),x.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const x=p[S.type];let D;if(x){const L=qn[x];D=Wd.clone(L.uniforms)}else D=S.uniforms;return D}function A(S,x){let D;for(let L=0,z=h.length;L<z;L++){const X=h[L];if(X.cacheKey===x){D=X,++D.usedTimes;break}}return D===void 0&&(D=new tv(i,x,S,r),h.push(D)),D}function E(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:N}}function rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,v,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(f||Ah),s.length>1&&s.sort(f||Ah)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function av(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Rh,i.set(n,[o])):s>=r.length?(o=new Rh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Ot};break;case"SpotLight":e={position:new W,direction:new W,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function lv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){const t=new cv,e=lv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const s=new W,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,M=0,y=0,_=0,A=0,E=0,I=0;c.sort(uv);for(let S=0,x=c.length;S<x;S++){const D=c[S],L=D.color,z=D.intensity,X=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=L.r*z,u+=L.g*z,f+=L.b*z;else if(D.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(D.sh.coefficients[w],z);I++}else if(D.isDirectionalLight){const w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const C=D.shadow,T=e.get(D);T.shadowIntensity=C.intensity,T.shadowBias=C.bias,T.shadowNormalBias=C.normalBias,T.shadowRadius=C.radius,T.shadowMapSize=C.mapSize,n.directionalShadow[d]=T,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=D.shadow.matrix,M++}n.directional[d]=w,d++}else if(D.isSpotLight){const w=t.get(D);w.position.setFromMatrixPosition(D.matrixWorld),w.color.copy(L).multiplyScalar(z),w.distance=X,w.coneCos=Math.cos(D.angle),w.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),w.decay=D.decay,n.spot[v]=w;const C=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,C.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[v]=C.matrix,D.castShadow){const T=e.get(D);T.shadowIntensity=C.intensity,T.shadowBias=C.bias,T.shadowNormalBias=C.normalBias,T.shadowRadius=C.radius,T.shadowMapSize=C.mapSize,n.spotShadow[v]=T,n.spotShadowMap[v]=B,_++}v++}else if(D.isRectAreaLight){const w=t.get(D);w.color.copy(L).multiplyScalar(z),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=w,g++}else if(D.isPointLight){const w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),w.distance=D.distance,w.decay=D.decay,D.castShadow){const C=D.shadow,T=e.get(D);T.shadowIntensity=C.intensity,T.shadowBias=C.bias,T.shadowNormalBias=C.normalBias,T.shadowRadius=C.radius,T.shadowMapSize=C.mapSize,T.shadowCameraNear=C.camera.near,T.shadowCameraFar=C.camera.far,n.pointShadow[p]=T,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=D.shadow.matrix,y++}n.point[p]=w,p++}else if(D.isHemisphereLight){const w=t.get(D);w.skyColor.copy(D.color).multiplyScalar(z),w.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[m]=w,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const N=n.hash;(N.directionalLength!==d||N.pointLength!==p||N.spotLength!==v||N.rectAreaLength!==g||N.hemiLength!==m||N.numDirectionalShadows!==M||N.numPointShadows!==y||N.numSpotShadows!==_||N.numSpotMaps!==A||N.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,N.directionalLength=d,N.pointLength=p,N.spotLength=v,N.rectAreaLength=g,N.hemiLength=m,N.numDirectionalShadows=M,N.numPointShadows=y,N.numSpotShadows=_,N.numSpotMaps=A,N.numLightProbes=I,n.version=hv++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const y=c[m];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Ch(i){const t=new fv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ch(i),t.set(s,[a])):r>=o.length?(a=new Ch(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(i,t,e){let n=new Oo;const s=new Et,r=new Et,o=new Le,a=new Hu({depthPacking:pu}),l=new Up,c={},h=e.maxTextureSize,u={[vi]:an,[an]:vi,[on]:on},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ye;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ie(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let m=this.type;this.render=function(E,I,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ni),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const z=m!==hi&&this.type===hi,X=m===hi&&this.type!==hi;for(let B=0,w=E.length;B<w;B++){const C=E[B],T=C.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const P=T.getFrameExtents();if(s.multiply(P),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/P.x),s.x=r.x*P.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/P.y),s.y=r.y*P.y,T.mapSize.y=r.y)),T.map===null||z===!0||X===!0){const V=this.type!==hi?{minFilter:pn,magFilter:pn}:{};T.map!==null&&T.map.dispose(),T.map=new us(s.x,s.y,V),T.map.texture.name=C.name+".shadowMap",T.camera.updateProjectionMatrix()}i.setRenderTarget(T.map),i.clear();const O=T.getViewportCount();for(let V=0;V<O;V++){const $=T.getViewport(V);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(o),T.updateMatrices(C,V),n=T.getFrustum(),_(I,N,T.camera,C,this.type)}T.isPointLightShadow!==!0&&this.type===hi&&M(T,N),T.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,x,D)};function M(E,I){const N=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new us(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,N,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,N,d,v,null)}function y(E,I,N,S){let x=null;const D=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)x=D;else if(x=N.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const L=x.uuid,z=I.uuid;let X=c[L];X===void 0&&(X={},c[L]=X);let B=X[z];B===void 0&&(B=x.clone(),X[z]=B,I.addEventListener("dispose",A)),x=B}if(x.visible=I.visible,x.wireframe=I.wireframe,S===hi?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,N.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const L=i.properties.get(x);L.light=N}return x}function _(E,I,N,S,x){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===hi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);const z=t.update(E),X=E.material;if(Array.isArray(X)){const B=z.groups;for(let w=0,C=B.length;w<C;w++){const T=B[w],P=X[T.materialIndex];if(P&&P.visible){const O=y(E,P,S,x);E.onBeforeShadow(i,E,I,N,z,O,T),i.renderBufferDirect(N,null,z,O,E,T),E.onAfterShadow(i,E,I,N,z,O,T)}}}else if(X.visible){const B=y(E,X,S,x);E.onBeforeShadow(i,E,I,N,z,B,null),i.renderBufferDirect(N,null,z,B,E,null),E.onAfterShadow(i,E,I,N,z,B,null)}}const L=E.children;for(let z=0,X=L.length;z<X;z++)_(L[z],I,N,S,x)}function A(E){E.target.removeEventListener("dispose",A);for(const N in c){const S=c[N],x=E.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const vv={[Qa]:tc,[ec]:sc,[nc]:rc,[Bs]:ic,[tc]:Qa,[sc]:ec,[rc]:nc,[ic]:Bs};function _v(i,t){function e(){let K=!1;const At=new Le;let Lt=null;const Vt=new Le(0,0,0,0);return{setMask:function(Tt){Lt!==Tt&&!K&&(i.colorMask(Tt,Tt,Tt,Tt),Lt=Tt)},setLocked:function(Tt){K=Tt},setClear:function(Tt,yt,qt,te,Se){Se===!0&&(Tt*=te,yt*=te,qt*=te),At.set(Tt,yt,qt,te),Vt.equals(At)===!1&&(i.clearColor(Tt,yt,qt,te),Vt.copy(At))},reset:function(){K=!1,Lt=null,Vt.set(-1,0,0,0)}}}function n(){let K=!1,At=!1,Lt=null,Vt=null,Tt=null;return{setReversed:function(yt){if(At!==yt){const qt=t.get("EXT_clip_control");yt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),At=yt;const te=Tt;Tt=null,this.setClear(te)}},getReversed:function(){return At},setTest:function(yt){yt?st(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(yt){Lt!==yt&&!K&&(i.depthMask(yt),Lt=yt)},setFunc:function(yt){if(At&&(yt=vv[yt]),Vt!==yt){switch(yt){case Qa:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=yt}},setLocked:function(yt){K=yt},setClear:function(yt){Tt!==yt&&(At&&(yt=1-yt),i.clearDepth(yt),Tt=yt)},reset:function(){K=!1,Lt=null,Vt=null,Tt=null,At=!1}}}function s(){let K=!1,At=null,Lt=null,Vt=null,Tt=null,yt=null,qt=null,te=null,Se=null;return{setTest:function(fe){K||(fe?st(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(fe){At!==fe&&!K&&(i.stencilMask(fe),At=fe)},setFunc:function(fe,Qn,zn){(Lt!==fe||Vt!==Qn||Tt!==zn)&&(i.stencilFunc(fe,Qn,zn),Lt=fe,Vt=Qn,Tt=zn)},setOp:function(fe,Qn,zn){(yt!==fe||qt!==Qn||te!==zn)&&(i.stencilOp(fe,Qn,zn),yt=fe,qt=Qn,te=zn)},setLocked:function(fe){K=fe},setClear:function(fe){Se!==fe&&(i.clearStencil(fe),Se=fe)},reset:function(){K=!1,At=null,Lt=null,Vt=null,Tt=null,yt=null,qt=null,te=null,Se=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,M=null,y=null,_=null,A=null,E=null,I=new Ot(0,0,0),N=0,S=!1,x=null,D=null,L=null,z=null,X=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let w=!1,C=0;const T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(T)[1]),w=C>=1):T.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),w=C>=2);let P=null,O={};const V=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),ot=new Le().fromArray(V),vt=new Le().fromArray($);function _t(K,At,Lt,Vt){const Tt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(K,yt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Lt;qt++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(At+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return yt}const j={};j[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Bs),lt(!1),ht(Tl),st(i.CULL_FACE),ct(Ni);function st(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function bt(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function J(K,At){return u[K]!==At?(i.bindFramebuffer(K,At),u[K]=At,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function nt(K,At){let Lt=d,Vt=!1;if(K){Lt=f.get(At),Lt===void 0&&(Lt=[],f.set(At,Lt));const Tt=K.textures;if(Lt.length!==Tt.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,qt=Tt.length;yt<qt;yt++)Lt[yt]=i.COLOR_ATTACHMENT0+yt;Lt.length=Tt.length,Vt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Lt)}function ft(K){return p!==K?(i.useProgram(K),p=K,!0):!1}const gt={[is]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};gt[Tf]=i.MIN,gt[Af]=i.MAX;const k={[Rf]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(K,At,Lt,Vt,Tt,yt,qt,te,Se,fe){if(K===Ni){v===!0&&(bt(i.BLEND),v=!1);return}if(v===!1&&(st(i.BLEND),v=!0),K!==bf){if(K!==g||fe!==S){if((m!==is||_!==is)&&(i.blendEquation(i.FUNC_ADD),m=is,_=is),fe)switch(K){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}M=null,y=null,A=null,E=null,I.set(0,0,0),N=0,g=K,S=fe}return}Tt=Tt||At,yt=yt||Lt,qt=qt||Vt,(At!==m||Tt!==_)&&(i.blendEquationSeparate(gt[At],gt[Tt]),m=At,_=Tt),(Lt!==M||Vt!==y||yt!==A||qt!==E)&&(i.blendFuncSeparate(k[Lt],k[Vt],k[yt],k[qt]),M=Lt,y=Vt,A=yt,E=qt),(te.equals(I)===!1||Se!==N)&&(i.blendColor(te.r,te.g,te.b,Se),I.copy(te),N=Se),g=K,S=!1}function at(K,At){K.side===on?bt(i.CULL_FACE):st(i.CULL_FACE);let Lt=K.side===an;At&&(Lt=!Lt),lt(Lt),K.blending===Ns&&K.transparent===!1?ct(Ni):ct(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);const Vt=K.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),et(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(K){x!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),x=K)}function ht(K){K!==yf?(st(i.CULL_FACE),K!==D&&(K===Tl?i.cullFace(i.BACK):K===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),D=K}function H(K){K!==L&&(w&&i.lineWidth(K),L=K)}function et(K,At,Lt){K?(st(i.POLYGON_OFFSET_FILL),(z!==At||X!==Lt)&&(i.polygonOffset(At,Lt),z=At,X=Lt)):bt(i.POLYGON_OFFSET_FILL)}function U(K){K?st(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Y(K){K===void 0&&(K=i.TEXTURE0+B-1),P!==K&&(i.activeTexture(K),P=K)}function Q(K,At,Lt){Lt===void 0&&(P===null?Lt=i.TEXTURE0+B-1:Lt=P);let Vt=O[Lt];Vt===void 0&&(Vt={type:void 0,texture:void 0},O[Lt]=Vt),(Vt.type!==K||Vt.texture!==At)&&(P!==Lt&&(i.activeTexture(Lt),P=Lt),i.bindTexture(K,At||j[K]),Vt.type=K,Vt.texture=At)}function R(){const K=O[P];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Z(){try{i.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function tt(){try{i.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function mt(){try{i.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function xt(){try{i.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function wt(){try{i.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function St(){try{i.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ct(K){ot.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),ot.copy(K))}function Xt(K){vt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),vt.copy(K))}function Nt(K,At){let Lt=c.get(At);Lt===void 0&&(Lt=new WeakMap,c.set(At,Lt));let Vt=Lt.get(K);Vt===void 0&&(Vt=i.getUniformBlockIndex(At,K.name),Lt.set(K,Vt))}function Mt(K,At){const Vt=c.get(At).get(K);l.get(At)!==Vt&&(i.uniformBlockBinding(At,Vt,K.__bindingPointIndex),l.set(At,Vt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},P=null,O={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,M=null,y=null,_=null,A=null,E=null,I=new Ot(0,0,0),N=0,S=!1,x=null,D=null,L=null,z=null,X=null,ot.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:bt,bindFramebuffer:J,drawBuffers:nt,useProgram:ft,setBlending:ct,setMaterial:at,setFlipSided:lt,setCullFace:ht,setLineWidth:H,setPolygonOffset:et,setScissorTest:U,activeTexture:Y,bindTexture:Q,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:wt,texImage3D:St,updateUBOMapping:Nt,uniformBlockBinding:Mt,texStorage2D:mt,texStorage3D:xt,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:pt,scissor:Ct,viewport:Xt,reset:Bt}}function xv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):Er("canvas")}function v(R,b,G){let Z=1;const tt=Q(R);if((tt.width>G||tt.height>G)&&(Z=G/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(Z*tt.width),pt=Math.floor(Z*tt.height);u===void 0&&(u=p(q,pt));const mt=b?p(q,pt):u;return mt.width=q,mt.height=pt,mt.getContext("2d").drawImage(R,0,0,q,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+pt+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,G,Z,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=b;if(b===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),b===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),b===i.RGBA){const pt=tt?Ro:ue.getTransfer(Z);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=pt===ge?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(R,b){let G;return R?b===null||b===hs||b===Mr?G=i.DEPTH24_STENCIL8:b===$n?G=i.DEPTH32F_STENCIL8:b===xr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hs||b===Mr?G=i.DEPTH_COMPONENT24:b===$n?G=i.DEPTH_COMPONENT32F:b===xr&&(G=i.DEPTH_COMPONENT16),G}function A(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Yn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),N(b),b.isVideoTexture&&h.delete(b)}function I(R){const b=R.target;b.removeEventListener("dispose",I),x(b)}function N(R){const b=n.get(R);if(b.__webglInit===void 0)return;const G=R.source,Z=f.get(G);if(Z){const tt=Z[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(R),Object.keys(Z).length===0&&f.delete(G)}n.remove(R)}function S(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const G=R.source,Z=f.get(G);delete Z[b.__cacheKey],o.memory.textures--}function x(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let tt=0;tt<b.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=R.textures;for(let Z=0,tt=G.length;Z<tt;Z++){const q=n.get(G[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(R)}let D=0;function L(){D=0}function z(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function X(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function B(R,b){const G=n.get(R);if(R.isVideoTexture&&U(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function w(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){j(G,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function C(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){j(G,R,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function T(R,b){const G=n.get(R);if(R.version>0&&G.__version!==R.version){st(G,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const P={[Hs]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[cc]:i.MIRRORED_REPEAT},O={[pn]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},V={[Qf]:i.NEVER,[rd]:i.ALWAYS,[td]:i.LESS,[mu]:i.LEQUAL,[ed]:i.EQUAL,[sd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function $(R,b){if(b.type===$n&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Yn||b.magFilter===Wo||b.magFilter===Nr||b.magFilter===os||b.minFilter===Yn||b.minFilter===Wo||b.minFilter===Nr||b.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,P[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,P[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,P[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,O[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,O[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,V[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Nr&&b.minFilter!==os||b.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const Z=b.source;let tt=f.get(Z);tt===void 0&&(tt={},f.set(Z,tt));const q=X(b);if(q!==R.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[q].usedTimes++;const pt=tt[R.__cacheKey];pt!==void 0&&(tt[R.__cacheKey].usedTimes--,pt.usedTimes===0&&S(b)),R.__cacheKey=q,R.__webglTexture=tt[q].texture}return G}function vt(R,b,G){return Math.floor(Math.floor(R/G)/b)}function _t(R,b,G,Z){const q=R.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,Z,b.data);else{q.sort((St,Ct)=>St.start-Ct.start);let pt=0;for(let St=1;St<q.length;St++){const Ct=q[pt],Xt=q[St],Nt=Ct.start+Ct.count,Mt=vt(Xt.start,b.width,4),Bt=vt(Ct.start,b.width,4);Xt.start<=Nt+1&&Mt===Bt&&vt(Xt.start+Xt.count-1,b.width,4)===Mt?Ct.count=Math.max(Ct.count,Xt.start+Xt.count-Ct.start):(++pt,q[pt]=Xt)}q.length=pt+1;const mt=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let St=0,Ct=q.length;St<Ct;St++){const Xt=q[St],Nt=Math.floor(Xt.start/4),Mt=Math.ceil(Xt.count/4),Bt=Nt%b.width,K=Math.floor(Nt/b.width),At=Mt,Lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,K),e.texSubImage2D(i.TEXTURE_2D,0,Bt,K,At,Lt,G,Z,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function j(R,b,G){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);const tt=ot(R,b),q=b.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+G);const pt=n.get(q);if(q.version!==pt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const mt=ue.getPrimaries(ue.workingColorSpace),xt=b.colorSpace===Li?null:ue.getPrimaries(b.colorSpace),wt=b.colorSpace===Li||mt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let St=v(b.image,!1,s.maxTextureSize);St=Y(b,St);const Ct=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type);let Nt=y(b.internalFormat,Ct,Xt,b.colorSpace,b.isVideoTexture);$(Z,b);let Mt;const Bt=b.mipmaps,K=b.isVideoTexture!==!0,At=pt.__version===void 0||tt===!0,Lt=q.dataReady,Vt=A(b,St);if(b.isDepthTexture)Nt=_(b.format===Sr,b.type),At&&(K?e.texStorage2D(i.TEXTURE_2D,1,Nt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,Nt,St.width,St.height,0,Ct,Xt,null));else if(b.isDataTexture)if(Bt.length>0){K&&At&&e.texStorage2D(i.TEXTURE_2D,Vt,Nt,Bt[0].width,Bt[0].height);for(let Tt=0,yt=Bt.length;Tt<yt;Tt++)Mt=Bt[Tt],K?Lt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Ct,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,Tt,Nt,Mt.width,Mt.height,0,Ct,Xt,Mt.data);b.generateMipmaps=!1}else K?(At&&e.texStorage2D(i.TEXTURE_2D,Vt,Nt,St.width,St.height),Lt&&_t(b,St,Ct,Xt)):e.texImage2D(i.TEXTURE_2D,0,Nt,St.width,St.height,0,Ct,Xt,St.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){K&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Nt,Bt[0].width,Bt[0].height,St.depth);for(let Tt=0,yt=Bt.length;Tt<yt;Tt++)if(Mt=Bt[Tt],b.format!==Nn)if(Ct!==null)if(K){if(Lt)if(b.layerUpdates.size>0){const qt=rh(Mt.width,Mt.height,b.format,b.type);for(const te of b.layerUpdates){const Se=Mt.data.subarray(te*qt/Mt.data.BYTES_PER_ELEMENT,(te+1)*qt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,te,Mt.width,Mt.height,1,Ct,Se)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,St.depth,Ct,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,Nt,Mt.width,Mt.height,St.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,St.depth,Ct,Xt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,Nt,Mt.width,Mt.height,St.depth,0,Ct,Xt,Mt.data)}else{K&&At&&e.texStorage2D(i.TEXTURE_2D,Vt,Nt,Bt[0].width,Bt[0].height);for(let Tt=0,yt=Bt.length;Tt<yt;Tt++)Mt=Bt[Tt],b.format!==Nn?Ct!==null?K?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Ct,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?Lt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Ct,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,Tt,Nt,Mt.width,Mt.height,0,Ct,Xt,Mt.data)}else if(b.isDataArrayTexture)if(K){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Nt,St.width,St.height,St.depth),Lt)if(b.layerUpdates.size>0){const Tt=rh(St.width,St.height,b.format,b.type);for(const yt of b.layerUpdates){const qt=St.data.subarray(yt*Tt/St.data.BYTES_PER_ELEMENT,(yt+1)*Tt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,St.width,St.height,1,Ct,Xt,qt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ct,Xt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,St.width,St.height,St.depth,0,Ct,Xt,St.data);else if(b.isData3DTexture)K?(At&&e.texStorage3D(i.TEXTURE_3D,Vt,Nt,St.width,St.height,St.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ct,Xt,St.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,St.width,St.height,St.depth,0,Ct,Xt,St.data);else if(b.isFramebufferTexture){if(At)if(K)e.texStorage2D(i.TEXTURE_2D,Vt,Nt,St.width,St.height);else{let Tt=St.width,yt=St.height;for(let qt=0;qt<Vt;qt++)e.texImage2D(i.TEXTURE_2D,qt,Nt,Tt,yt,0,Ct,Xt,null),Tt>>=1,yt>>=1}}else if(Bt.length>0){if(K&&At){const Tt=Q(Bt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,Nt,Tt.width,Tt.height)}for(let Tt=0,yt=Bt.length;Tt<yt;Tt++)Mt=Bt[Tt],K?Lt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Ct,Xt,Mt):e.texImage2D(i.TEXTURE_2D,Tt,Nt,Ct,Xt,Mt);b.generateMipmaps=!1}else if(K){if(At){const Tt=Q(St);e.texStorage2D(i.TEXTURE_2D,Vt,Nt,Tt.width,Tt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Xt,St)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Ct,Xt,St);g(b)&&m(Z),pt.__version=q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function st(R,b,G){if(b.image.length!==6)return;const Z=ot(R,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const q=n.get(tt);if(tt.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);const pt=ue.getPrimaries(ue.workingColorSpace),mt=b.colorSpace===Li?null:ue.getPrimaries(b.colorSpace),xt=b.colorSpace===Li||pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const wt=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let yt=0;yt<6;yt++)!wt&&!St?Ct[yt]=v(b.image[yt],!0,s.maxCubemapSize):Ct[yt]=St?b.image[yt].image:b.image[yt],Ct[yt]=Y(b,Ct[yt]);const Xt=Ct[0],Nt=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),Bt=y(b.internalFormat,Nt,Mt,b.colorSpace),K=b.isVideoTexture!==!0,At=q.__version===void 0||Z===!0,Lt=tt.dataReady;let Vt=A(b,Xt);$(i.TEXTURE_CUBE_MAP,b);let Tt;if(wt){K&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Bt,Xt.width,Xt.height);for(let yt=0;yt<6;yt++){Tt=Ct[yt].mipmaps;for(let qt=0;qt<Tt.length;qt++){const te=Tt[qt];b.format!==Nn?Nt!==null?K?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,0,0,te.width,te.height,Nt,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,Bt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,0,0,te.width,te.height,Nt,Mt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,Bt,te.width,te.height,0,Nt,Mt,te.data)}}}else{if(Tt=b.mipmaps,K&&At){Tt.length>0&&Vt++;const yt=Q(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Bt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(St){K?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ct[yt].width,Ct[yt].height,Nt,Mt,Ct[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,Ct[yt].width,Ct[yt].height,0,Nt,Mt,Ct[yt].data);for(let qt=0;qt<Tt.length;qt++){const Se=Tt[qt].image[yt].image;K?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,0,0,Se.width,Se.height,Nt,Mt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,Bt,Se.width,Se.height,0,Nt,Mt,Se.data)}}else{K?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Nt,Mt,Ct[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,Nt,Mt,Ct[yt]);for(let qt=0;qt<Tt.length;qt++){const te=Tt[qt];K?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,0,0,Nt,Mt,te.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,Bt,Nt,Mt,te.image[yt])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),q.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function bt(R,b,G,Z,tt,q){const pt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),xt=y(G.internalFormat,pt,mt,G.colorSpace),wt=n.get(b),St=n.get(G);if(St.__renderTarget=b,!wt.__hasExternalTextures){const Ct=Math.max(1,b.width>>q),Xt=Math.max(1,b.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,xt,Ct,Xt,b.depth,0,pt,mt,null):e.texImage2D(tt,q,xt,Ct,Xt,0,pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,St.__webglTexture,0,H(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,St.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,q=_(b.stencilBuffer,tt),pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=H(b);et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,R)}else{const Z=b.textures;for(let tt=0;tt<Z.length;tt++){const q=Z[tt],pt=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),xt=y(q.internalFormat,pt,mt,q.colorSpace),wt=H(b);G&&et(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,xt,b.width,b.height):et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,xt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const tt=Z.__webglTexture,q=H(b);if(b.depthTexture.format===yr)et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Sr)et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function ft(R){const b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=R.texture.mipmaps;Z&&Z.length>0?nt(b.__webglFramebuffer[0],R):nt(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),J(b.__webglDepthbuffer[Z],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else{const Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),J(b.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,b,G){const Z=n.get(R);b!==void 0&&bt(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ft(R)}function k(R){const b=R.texture,G=n.get(R),Z=n.get(b);R.addEventListener("dispose",I);const tt=R.textures,q=R.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(pt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,o.memory.textures++),q){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let xt=0;xt<b.mipmaps.length;xt++)G.__webglFramebuffer[mt][xt]=i.createFramebuffer()}else G.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)G.__webglFramebuffer[mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pt)for(let mt=0,xt=tt.length;mt<xt;mt++){const wt=n.get(tt[mt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&et(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){const xt=tt[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const wt=r.convert(xt.format,xt.colorSpace),St=r.convert(xt.type),Ct=y(xt.internalFormat,wt,St,xt.colorSpace,R.isXRRenderTarget===!0),Xt=H(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Ct,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),J(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),$(i.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)bt(G.__webglFramebuffer[mt][xt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else bt(G.__webglFramebuffer[mt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let mt=0,xt=tt.length;mt<xt;mt++){const wt=tt[mt],St=n.get(wt);let Ct=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,St.__webglTexture),$(Ct,wt),bt(G.__webglFramebuffer,R,wt,i.COLOR_ATTACHMENT0+mt,Ct,0),g(wt)&&m(Ct)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Z.__webglTexture),$(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)bt(G.__webglFramebuffer[xt],R,b,i.COLOR_ATTACHMENT0,mt,xt);else bt(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,mt,0);g(b)&&m(mt),e.unbindTexture()}R.depthBuffer&&ft(R)}function ct(R){const b=R.textures;for(let G=0,Z=b.length;G<Z;G++){const tt=b[G];if(g(tt)){const q=M(R),pt=n.get(tt).__webglTexture;e.bindTexture(q,pt),m(q),e.unbindTexture()}}}const at=[],lt=[];function ht(R){if(R.samples>0){if(et(R)===!1){const b=R.textures,G=R.width,Z=R.height;let tt=i.COLOR_BUFFER_BIT;const q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(R),mt=b.length>1;if(mt)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);const xt=R.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[wt]);const St=n.get(b[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,tt,i.NEAREST),l===!0&&(at.length=0,lt.length=0,at.push(i.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(q),lt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[wt]);const St=n.get(b[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function H(R){return Math.min(s.maxSamples,R.samples)}function et(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function U(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Y(R,b){const G=R.colorSpace,Z=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Vs&&G!==Li&&(ue.getTransfer(G)===ge?(Z!==Nn||tt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Q(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=w,this.setTexture3D=C,this.setTextureCube=T,this.rebindTextures=gt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=et}function Mv(i,t){function e(n,s=Li){let r;const o=ue.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===cu)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Ir)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===fu)return i.RGB;if(n===Nn)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===du)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===So||n===bo||n===Eo||n===wo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===vc||n===_c||n===xc||n===Mc||n===yc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Lc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Uc||n===Nc||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`;class bv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Cu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:yv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new zo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ev extends qs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new bv,m={},M=e.getContextAttributes();let y=null,_=null;const A=[],E=[],I=new Et;let N=null;const S=new Mn;S.viewport=new Le;const x=new Mn;x.viewport=new Le;const D=[S,x],L=new Wp;let z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=A[j];return st===void 0&&(st=new ua,A[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=A[j];return st===void 0&&(st=new ua,A[j]=st),st.getGripSpace()},this.getHand=function(j){let st=A[j];return st===void 0&&(st=new ua,A[j]=st),st.getHandSpace()};function B(j){const st=E.indexOf(j.inputSource);if(st===-1)return;const bt=A[st];bt!==void 0&&(bt.update(j.inputSource,j.frame,c||o),bt.dispatchEvent({type:j.type,data:j.inputSource}))}function w(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",C);for(let j=0;j<A.length;j++){const st=E[j];st!==null&&(E[j]=null,A[j].disconnect(st))}z=null,X=null,g.reset();for(const j in m)delete m[j];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",w),s.addEventListener("inputsourceschange",C),M.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,J=null,nt=null;M.depth&&(nt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?Sr:yr,J=M.stencil?Mr:hs);const ft={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new us(f.textureWidth,f.textureHeight,{format:Nn,type:Zn,depthTexture:new Ru(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new us(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(j){for(let st=0;st<j.removed.length;st++){const bt=j.removed[st],J=E.indexOf(bt);J>=0&&(E[J]=null,A[J].disconnect(bt))}for(let st=0;st<j.added.length;st++){const bt=j.added[st];let J=E.indexOf(bt);if(J===-1){for(let ft=0;ft<A.length;ft++)if(ft>=E.length){E.push(bt),J=ft;break}else if(E[ft]===null){E[ft]=bt,J=ft;break}if(J===-1)break}const nt=A[J];nt&&nt.connect(bt)}}const T=new W,P=new W;function O(j,st,bt){T.setFromMatrixPosition(st.matrixWorld),P.setFromMatrixPosition(bt.matrixWorld);const J=T.distanceTo(P),nt=st.projectionMatrix.elements,ft=bt.projectionMatrix.elements,gt=nt[14]/(nt[10]-1),k=nt[14]/(nt[10]+1),ct=(nt[9]+1)/nt[5],at=(nt[9]-1)/nt[5],lt=(nt[8]-1)/nt[0],ht=(ft[8]+1)/ft[0],H=gt*lt,et=gt*ht,U=J/(-lt+ht),Y=U*-lt;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Y),j.translateZ(U),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),nt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Q=gt+U,R=k+U,b=H-Y,G=et+(J-Y),Z=ct*k/R*Q,tt=at*k/R*Q;j.projectionMatrix.makePerspective(b,G,Z,tt,Q,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function V(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,bt=j.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),L.near=x.near=S.near=st,L.far=x.far=S.far=bt,(z!==L.near||X!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,X=L.far),L.layers.mask=j.layers.mask|6,S.layers.mask=L.layers.mask&3,x.layers.mask=L.layers.mask&5;const J=j.parent,nt=L.cameras;V(L,J);for(let ft=0;ft<nt.length;ft++)V(nt[ft],J);nt.length===2?O(L,S,x):L.projectionMatrix.copy(S.projectionMatrix),$(j,L,J)};function $(j,st,bt){bt===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(bt.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=br*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(j){return m[j]};let ot=null;function vt(j,st){if(h=st.getViewerPose(c||o),p=st,h!==null){const bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let J=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,J=!0);for(let k=0;k<bt.length;k++){const ct=bt[k];let at=null;if(d!==null)at=d.getViewport(ct);else{const ht=u.getViewSubImage(f,ct);at=ht.viewport,k===0&&(t.setRenderTargetTextures(_,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(_))}let lt=D[k];lt===void 0&&(lt=new Mn,lt.layers.enable(k),lt.viewport=new Le,D[k]=lt),lt.matrix.fromArray(ct.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(ct.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(at.x,at.y,at.width,at.height),k===0&&(L.matrix.copy(lt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),J===!0&&L.cameras.push(lt)}const nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const k=u.getDepthInformation(bt[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(nt&&nt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let k=0;k<bt.length;k++){const ct=bt[k].camera;if(ct){let at=m[ct];at||(at=new Cu,m[ct]=at);const lt=u.getCameraImage(ct);at.sourceTexture=lt}}}}for(let bt=0;bt<A.length;bt++){const J=E[bt],nt=A[bt];J!==null&&nt!==void 0&&nt.update(J,st,c||o)}ot&&ot(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const _t=new Wu;_t.setAnimationLoop(vt),this.setAnimationLoop=function(j){ot=j},this.dispose=function(){}}}const Ki=new On,wv=new Gt;function Tv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),y=M.envMap,_=M.envMapRotation;y&&(g.envMap.value=y,Ki.copy(_),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Ki)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(p(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(M,A);const E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){const y=u();M.__bindingPointIndex=y;const _=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,I=_.length;E<I;E++){const N=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,x=N.length;S<x;S++){const D=N[S];if(d(D,E,S,A)===!0){const L=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let B=0;B<z.length;B++){const w=z[B],C=v(w);typeof w=="number"||typeof w=="boolean"?(D.__data[0]=w,i.bufferSubData(i.UNIFORM_BUFFER,L+X,D.__data)):w.isMatrix3?(D.__data[0]=w.elements[0],D.__data[1]=w.elements[1],D.__data[2]=w.elements[2],D.__data[3]=0,D.__data[4]=w.elements[3],D.__data[5]=w.elements[4],D.__data[6]=w.elements[5],D.__data[7]=0,D.__data[8]=w.elements[6],D.__data[9]=w.elements[7],D.__data[10]=w.elements[8],D.__data[11]=0):(w.toArray(D.__data,X),X+=C.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,_,A){const E=M.value,I=y+"_"+_;if(A[I]===void 0)return typeof E=="number"||typeof E=="boolean"?A[I]=E:A[I]=E.clone(),!0;{const N=A[I];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return A[I]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function p(M){const y=M.uniforms;let _=0;const A=16;for(let I=0,N=y.length;I<N;I++){const S=Array.isArray(y[I])?y[I]:[y[I]];for(let x=0,D=S.length;x<D;x++){const L=S[x],z=Array.isArray(L.value)?L.value:[L.value];for(let X=0,B=z.length;X<B;X++){const w=z[X],C=v(w),T=_%A,P=T%C.boundary,O=T+P;_+=P,O!==0&&A-O<C.storage&&(_+=A-O),L.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=C.storage}}}const E=_%A;return E>0&&(_+=A-E),M.__size=_,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Rv{constructor(t={}){const{canvas:e=bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=je;let E=0,I=0,N=null,S=-1,x=null;const D=new Le,L=new Le;let z=null;const X=new Ot(0);let B=0,w=e.width,C=e.height,T=1,P=null,O=null;const V=new Le(0,0,w,C),$=new Le(0,0,w,C);let ot=!1;const vt=new Oo;let _t=!1,j=!1;const st=new Gt,bt=new W,J=new Le,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function gt(){return N===null?T:1}let k=n;function ct(F,it){return e.getContext(F,it)}try{const F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kc}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){const it="webgl2";if(k=ct(it,F),k===null)throw ct(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let at,lt,ht,H,et,U,Y,Q,R,b,G,Z,tt,q,pt,mt,xt,wt,St,Ct,Xt,Nt,Mt,Bt;function K(){at=new B1(k),at.init(),Nt=new Mv(k,at),lt=new L1(k,at,t,Nt),ht=new _v(k,at),lt.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),H=new H1(k),et=new rv,U=new xv(k,at,ht,et,lt,Nt,H),Y=new D1(_),Q=new O1(_),R=new Yp(k),Mt=new C1(k,R),b=new z1(k,R,H,Mt),G=new G1(k,b,R,H),St=new V1(k,lt,U),mt=new I1(et),Z=new sv(_,Y,Q,at,lt,Mt,mt),tt=new Tv(_,et),q=new av,pt=new dv(at),wt=new R1(_,Y,Q,ht,G,d,l),xt=new gv(_,G,lt),Bt=new Av(k,H,lt,ht),Ct=new P1(k,at,H),Xt=new k1(k,at,H),H.programs=Z.programs,_.capabilities=lt,_.extensions=at,_.properties=et,_.renderLists=q,_.shadowMap=xt,_.state=ht,_.info=H}K();const At=new Ev(_,k);this.xr=At,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const F=at.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=at.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(F){F!==void 0&&(T=F,this.setSize(w,C,!1))},this.getSize=function(F){return F.set(w,C)},this.setSize=function(F,it,ut=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=F,C=it,e.width=Math.floor(F*T),e.height=Math.floor(it*T),ut===!0&&(e.style.width=F+"px",e.style.height=it+"px"),this.setViewport(0,0,F,it)},this.getDrawingBufferSize=function(F){return F.set(w*T,C*T).floor()},this.setDrawingBufferSize=function(F,it,ut){w=F,C=it,T=ut,e.width=Math.floor(F*ut),e.height=Math.floor(it*ut),this.setViewport(0,0,F,it)},this.getCurrentViewport=function(F){return F.copy(D)},this.getViewport=function(F){return F.copy(V)},this.setViewport=function(F,it,ut,dt){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,it,ut,dt),ht.viewport(D.copy(V).multiplyScalar(T).round())},this.getScissor=function(F){return F.copy($)},this.setScissor=function(F,it,ut,dt){F.isVector4?$.set(F.x,F.y,F.z,F.w):$.set(F,it,ut,dt),ht.scissor(L.copy($).multiplyScalar(T).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(F){ht.setScissorTest(ot=F)},this.setOpaqueSort=function(F){P=F},this.setTransparentSort=function(F){O=F},this.getClearColor=function(F){return F.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(F=!0,it=!0,ut=!0){let dt=0;if(F){let rt=!1;if(N!==null){const Rt=N.texture.format;rt=Rt===nl||Rt===el||Rt===tl}if(rt){const Rt=N.texture.type,Ut=Rt===Zn||Rt===hs||Rt===xr||Rt===Mr||Rt===Zc||Rt===jc,Wt=wt.getClearColor(),kt=wt.getClearAlpha(),Zt=Wt.r,jt=Wt.g,Kt=Wt.b;Ut?(p[0]=Zt,p[1]=jt,p[2]=Kt,p[3]=kt,k.clearBufferuiv(k.COLOR,0,p)):(v[0]=Zt,v[1]=jt,v[2]=Kt,v[3]=kt,k.clearBufferiv(k.COLOR,0,v))}else dt|=k.COLOR_BUFFER_BIT}it&&(dt|=k.DEPTH_BUFFER_BIT),ut&&(dt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),wt.dispose(),q.dispose(),pt.dispose(),et.dispose(),Y.dispose(),Q.dispose(),G.dispose(),Mt.dispose(),Bt.dispose(),Z.dispose(),At.dispose(),At.removeEventListener("sessionstart",zn),At.removeEventListener("sessionend",Ml),Vi.stop()};function Lt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const F=H.autoReset,it=xt.enabled,ut=xt.autoUpdate,dt=xt.needsUpdate,rt=xt.type;K(),H.autoReset=F,xt.enabled=it,xt.autoUpdate=ut,xt.needsUpdate=dt,xt.type=rt}function Tt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function yt(F){const it=F.target;it.removeEventListener("dispose",yt),qt(it)}function qt(F){te(F),et.remove(F)}function te(F){const it=et.get(F).programs;it!==void 0&&(it.forEach(function(ut){Z.releaseProgram(ut)}),F.isShaderMaterial&&Z.releaseShaderCache(F))}this.renderBufferDirect=function(F,it,ut,dt,rt,Rt){it===null&&(it=nt);const Ut=rt.isMesh&&rt.matrixWorld.determinant()<0,Wt=mf(F,it,ut,dt,rt);ht.setMaterial(dt,Ut);let kt=ut.index,Zt=1;if(dt.wireframe===!0){if(kt=b.getWireframeAttribute(ut),kt===void 0)return;Zt=2}const jt=ut.drawRange,Kt=ut.attributes.position;let ae=jt.start*Zt,me=(jt.start+jt.count)*Zt;Rt!==null&&(ae=Math.max(ae,Rt.start*Zt),me=Math.min(me,(Rt.start+Rt.count)*Zt)),kt!==null?(ae=Math.max(ae,0),me=Math.min(me,kt.count)):Kt!=null&&(ae=Math.max(ae,0),me=Math.min(me,Kt.count));const Ce=me-ae;if(Ce<0||Ce===1/0)return;Mt.setup(rt,dt,Wt,ut,kt);let be,ve=Ct;if(kt!==null&&(be=R.get(kt),ve=Xt,ve.setIndex(be)),rt.isMesh)dt.wireframe===!0?(ht.setLineWidth(dt.wireframeLinewidth*gt()),ve.setMode(k.LINES)):ve.setMode(k.TRIANGLES);else if(rt.isLine){let Jt=dt.linewidth;Jt===void 0&&(Jt=1),ht.setLineWidth(Jt*gt()),rt.isLineSegments?ve.setMode(k.LINES):rt.isLineLoop?ve.setMode(k.LINE_LOOP):ve.setMode(k.LINE_STRIP)}else rt.isPoints?ve.setMode(k.POINTS):rt.isSprite&&ve.setMode(k.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ve.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const Jt=rt._multiDrawStarts,we=rt._multiDrawCounts,le=rt._multiDrawCount,hn=kt?R.get(kt).bytesPerElement:1,ms=et.get(dt).currentProgram.getUniforms();for(let un=0;un<le;un++)ms.setValue(k,"_gl_DrawID",un),ve.render(Jt[un]/hn,we[un])}else if(rt.isInstancedMesh)ve.renderInstances(ae,Ce,rt.count);else if(ut.isInstancedBufferGeometry){const Jt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,we=Math.min(ut.instanceCount,Jt);ve.renderInstances(ae,Ce,we)}else ve.render(ae,Ce)};function Se(F,it,ut){F.transparent===!0&&F.side===on&&F.forceSinglePass===!1?(F.side=an,F.needsUpdate=!0,Ur(F,it,ut),F.side=vi,F.needsUpdate=!0,Ur(F,it,ut),F.side=on):Ur(F,it,ut)}this.compile=function(F,it,ut=null){ut===null&&(ut=F),m=pt.get(ut),m.init(it),y.push(m),ut.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(m.pushLight(rt),rt.castShadow&&m.pushShadow(rt))}),F!==ut&&F.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(m.pushLight(rt),rt.castShadow&&m.pushShadow(rt))}),m.setupLights();const dt=new Set;return F.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Rt=rt.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){const Wt=Rt[Ut];Se(Wt,ut,rt),dt.add(Wt)}else Se(Rt,ut,rt),dt.add(Rt)}),m=y.pop(),dt},this.compileAsync=function(F,it,ut=null){const dt=this.compile(F,it,ut);return new Promise(rt=>{function Rt(){if(dt.forEach(function(Ut){et.get(Ut).currentProgram.isReady()&&dt.delete(Ut)}),dt.size===0){rt(F);return}setTimeout(Rt,10)}at.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let fe=null;function Qn(F){fe&&fe(F)}function zn(){Vi.stop()}function Ml(){Vi.start()}const Vi=new Wu;Vi.setAnimationLoop(Qn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(F){fe=F,At.setAnimationLoop(F),F===null?Vi.stop():Vi.start()},At.addEventListener("sessionstart",zn),At.addEventListener("sessionend",Ml),this.render=function(F,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(it),it=At.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,it,N),m=pt.get(F,y.length),m.init(it),y.push(m),st.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),vt.setFromProjectionMatrix(st,Kn,it.reversedDepth),j=this.localClippingEnabled,_t=mt.init(this.clippingPlanes,j),g=q.get(F,M.length),g.init(),M.push(g),At.enabled===!0&&At.isPresenting===!0){const Rt=_.xr.getDepthSensingMesh();Rt!==null&&Vo(Rt,it,-1/0,_.sortObjects)}Vo(F,it,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(P,O),ft=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,ft&&wt.addToRenderList(g,F),this.info.render.frame++,_t===!0&&mt.beginShadows();const ut=m.state.shadowsArray;xt.render(ut,F,it),_t===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=g.opaque,rt=g.transmissive;if(m.setupLights(),it.isArrayCamera){const Rt=it.cameras;if(rt.length>0)for(let Ut=0,Wt=Rt.length;Ut<Wt;Ut++){const kt=Rt[Ut];Sl(dt,rt,F,kt)}ft&&wt.render(F);for(let Ut=0,Wt=Rt.length;Ut<Wt;Ut++){const kt=Rt[Ut];yl(g,F,kt,kt.viewport)}}else rt.length>0&&Sl(dt,rt,F,it),ft&&wt.render(F),yl(g,F,it);N!==null&&I===0&&(U.updateMultisampleRenderTarget(N),U.updateRenderTargetMipmap(N)),F.isScene===!0&&F.onAfterRender(_,F,it),Mt.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(m=y[y.length-1],_t===!0&&mt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Vo(F,it,ut,dt){if(F.visible===!1)return;if(F.layers.test(it.layers)){if(F.isGroup)ut=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(it);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||vt.intersectsSprite(F)){dt&&J.setFromMatrixPosition(F.matrixWorld).applyMatrix4(st);const Ut=G.update(F),Wt=F.material;Wt.visible&&g.push(F,Ut,Wt,ut,J.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||vt.intersectsObject(F))){const Ut=G.update(F),Wt=F.material;if(dt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),J.copy(F.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),J.copy(Ut.boundingSphere.center)),J.applyMatrix4(F.matrixWorld).applyMatrix4(st)),Array.isArray(Wt)){const kt=Ut.groups;for(let Zt=0,jt=kt.length;Zt<jt;Zt++){const Kt=kt[Zt],ae=Wt[Kt.materialIndex];ae&&ae.visible&&g.push(F,Ut,ae,ut,J.z,Kt)}}else Wt.visible&&g.push(F,Ut,Wt,ut,J.z,null)}}const Rt=F.children;for(let Ut=0,Wt=Rt.length;Ut<Wt;Ut++)Vo(Rt[Ut],it,ut,dt)}function yl(F,it,ut,dt){const rt=F.opaque,Rt=F.transmissive,Ut=F.transparent;m.setupLightsView(ut),_t===!0&&mt.setGlobalState(_.clippingPlanes,ut),dt&&ht.viewport(D.copy(dt)),rt.length>0&&Dr(rt,it,ut),Rt.length>0&&Dr(Rt,it,ut),Ut.length>0&&Dr(Ut,it,ut),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Sl(F,it,ut,dt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[dt.id]===void 0&&(m.state.transmissionRenderTarget[dt.id]=new us(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ir:Zn,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const Rt=m.state.transmissionRenderTarget[dt.id],Ut=dt.viewport||D;Rt.setSize(Ut.z*_.transmissionResolutionScale,Ut.w*_.transmissionResolutionScale);const Wt=_.getRenderTarget(),kt=_.getActiveCubeFace(),Zt=_.getActiveMipmapLevel();_.setRenderTarget(Rt),_.getClearColor(X),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),ft&&wt.render(ut);const jt=_.toneMapping;_.toneMapping=Fi;const Kt=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),m.setupLightsView(dt),_t===!0&&mt.setGlobalState(_.clippingPlanes,dt),Dr(F,ut,dt),U.updateMultisampleRenderTarget(Rt),U.updateRenderTargetMipmap(Rt),at.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let me=0,Ce=it.length;me<Ce;me++){const be=it[me],ve=be.object,Jt=be.geometry,we=be.material,le=be.group;if(we.side===on&&ve.layers.test(dt.layers)){const hn=we.side;we.side=an,we.needsUpdate=!0,bl(ve,ut,dt,Jt,we,le),we.side=hn,we.needsUpdate=!0,ae=!0}}ae===!0&&(U.updateMultisampleRenderTarget(Rt),U.updateRenderTargetMipmap(Rt))}_.setRenderTarget(Wt,kt,Zt),_.setClearColor(X,B),Kt!==void 0&&(dt.viewport=Kt),_.toneMapping=jt}function Dr(F,it,ut){const dt=it.isScene===!0?it.overrideMaterial:null;for(let rt=0,Rt=F.length;rt<Rt;rt++){const Ut=F[rt],Wt=Ut.object,kt=Ut.geometry,Zt=Ut.group;let jt=Ut.material;jt.allowOverride===!0&&dt!==null&&(jt=dt),Wt.layers.test(ut.layers)&&bl(Wt,it,ut,kt,jt,Zt)}}function bl(F,it,ut,dt,rt,Rt){F.onBeforeRender(_,it,ut,dt,rt,Rt),F.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),rt.onBeforeRender(_,it,ut,dt,F,Rt),rt.transparent===!0&&rt.side===on&&rt.forceSinglePass===!1?(rt.side=an,rt.needsUpdate=!0,_.renderBufferDirect(ut,it,dt,rt,F,Rt),rt.side=vi,rt.needsUpdate=!0,_.renderBufferDirect(ut,it,dt,rt,F,Rt),rt.side=on):_.renderBufferDirect(ut,it,dt,rt,F,Rt),F.onAfterRender(_,it,ut,dt,rt,Rt)}function Ur(F,it,ut){it.isScene!==!0&&(it=nt);const dt=et.get(F),rt=m.state.lights,Rt=m.state.shadowsArray,Ut=rt.state.version,Wt=Z.getParameters(F,rt.state,Rt,it,ut),kt=Z.getProgramCacheKey(Wt);let Zt=dt.programs;dt.environment=F.isMeshStandardMaterial?it.environment:null,dt.fog=it.fog,dt.envMap=(F.isMeshStandardMaterial?Q:Y).get(F.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&F.envMap===null?it.environmentRotation:F.envMapRotation,Zt===void 0&&(F.addEventListener("dispose",yt),Zt=new Map,dt.programs=Zt);let jt=Zt.get(kt);if(jt!==void 0){if(dt.currentProgram===jt&&dt.lightsStateVersion===Ut)return wl(F,Wt),jt}else Wt.uniforms=Z.getUniforms(F),F.onBeforeCompile(Wt,_),jt=Z.acquireProgram(Wt,kt),Zt.set(kt,jt),dt.uniforms=Wt.uniforms;const Kt=dt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Kt.clippingPlanes=mt.uniform),wl(F,Wt),dt.needsLights=vf(F),dt.lightsStateVersion=Ut,dt.needsLights&&(Kt.ambientLightColor.value=rt.state.ambient,Kt.lightProbe.value=rt.state.probe,Kt.directionalLights.value=rt.state.directional,Kt.directionalLightShadows.value=rt.state.directionalShadow,Kt.spotLights.value=rt.state.spot,Kt.spotLightShadows.value=rt.state.spotShadow,Kt.rectAreaLights.value=rt.state.rectArea,Kt.ltc_1.value=rt.state.rectAreaLTC1,Kt.ltc_2.value=rt.state.rectAreaLTC2,Kt.pointLights.value=rt.state.point,Kt.pointLightShadows.value=rt.state.pointShadow,Kt.hemisphereLights.value=rt.state.hemi,Kt.directionalShadowMap.value=rt.state.directionalShadowMap,Kt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Kt.spotShadowMap.value=rt.state.spotShadowMap,Kt.spotLightMatrix.value=rt.state.spotLightMatrix,Kt.spotLightMap.value=rt.state.spotLightMap,Kt.pointShadowMap.value=rt.state.pointShadowMap,Kt.pointShadowMatrix.value=rt.state.pointShadowMatrix),dt.currentProgram=jt,dt.uniformsList=null,jt}function El(F){if(F.uniformsList===null){const it=F.currentProgram.getUniforms();F.uniformsList=To.seqWithValue(it.seq,F.uniforms)}return F.uniformsList}function wl(F,it){const ut=et.get(F);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function mf(F,it,ut,dt,rt){it.isScene!==!0&&(it=nt),U.resetTextureUnits();const Rt=it.fog,Ut=dt.isMeshStandardMaterial?it.environment:null,Wt=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Vs,kt=(dt.isMeshStandardMaterial?Q:Y).get(dt.envMap||Ut),Zt=dt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,jt=!!ut.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Kt=!!ut.morphAttributes.position,ae=!!ut.morphAttributes.normal,me=!!ut.morphAttributes.color;let Ce=Fi;dt.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ce=_.toneMapping);const be=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ve=be!==void 0?be.length:0,Jt=et.get(dt),we=m.state.lights;if(_t===!0&&(j===!0||F!==x)){const tn=F===x&&dt.id===S;mt.setState(dt,F,tn)}let le=!1;dt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==we.state.version||Jt.outputColorSpace!==Wt||rt.isBatchedMesh&&Jt.batching===!1||!rt.isBatchedMesh&&Jt.batching===!0||rt.isBatchedMesh&&Jt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&Jt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&Jt.instancing===!1||!rt.isInstancedMesh&&Jt.instancing===!0||rt.isSkinnedMesh&&Jt.skinning===!1||!rt.isSkinnedMesh&&Jt.skinning===!0||rt.isInstancedMesh&&Jt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Jt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Jt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Jt.instancingMorph===!1&&rt.morphTexture!==null||Jt.envMap!==kt||dt.fog===!0&&Jt.fog!==Rt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==mt.numPlanes||Jt.numIntersection!==mt.numIntersection)||Jt.vertexAlphas!==Zt||Jt.vertexTangents!==jt||Jt.morphTargets!==Kt||Jt.morphNormals!==ae||Jt.morphColors!==me||Jt.toneMapping!==Ce||Jt.morphTargetsCount!==ve)&&(le=!0):(le=!0,Jt.__version=dt.version);let hn=Jt.currentProgram;le===!0&&(hn=Ur(dt,it,rt));let ms=!1,un=!1,Js=!1;const Te=hn.getUniforms(),mn=Jt.uniforms;if(ht.useProgram(hn.program)&&(ms=!0,un=!0,Js=!0),dt.id!==S&&(S=dt.id,un=!0),ms||x!==F){ht.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Te.setValue(k,"projectionMatrix",F.projectionMatrix),Te.setValue(k,"viewMatrix",F.matrixWorldInverse);const cn=Te.map.cameraPosition;cn!==void 0&&cn.setValue(k,bt.setFromMatrixPosition(F.matrixWorld)),lt.logarithmicDepthBuffer&&Te.setValue(k,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Te.setValue(k,"isOrthographic",F.isOrthographicCamera===!0),x!==F&&(x=F,un=!0,Js=!0)}if(rt.isSkinnedMesh){Te.setOptional(k,rt,"bindMatrix"),Te.setOptional(k,rt,"bindMatrixInverse");const tn=rt.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Te.setValue(k,"boneTexture",tn.boneTexture,U))}rt.isBatchedMesh&&(Te.setOptional(k,rt,"batchingTexture"),Te.setValue(k,"batchingTexture",rt._matricesTexture,U),Te.setOptional(k,rt,"batchingIdTexture"),Te.setValue(k,"batchingIdTexture",rt._indirectTexture,U),Te.setOptional(k,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Te.setValue(k,"batchingColorTexture",rt._colorsTexture,U));const gn=ut.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&St.update(rt,ut,hn),(un||Jt.receiveShadow!==rt.receiveShadow)&&(Jt.receiveShadow=rt.receiveShadow,Te.setValue(k,"receiveShadow",rt.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(mn.envMap.value=kt,mn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&it.environment!==null&&(mn.envMapIntensity.value=it.environmentIntensity),un&&(Te.setValue(k,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&gf(mn,Js),Rt&&dt.fog===!0&&tt.refreshFogUniforms(mn,Rt),tt.refreshMaterialUniforms(mn,dt,T,C,m.state.transmissionRenderTarget[F.id]),To.upload(k,El(Jt),mn,U)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(To.upload(k,El(Jt),mn,U),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Te.setValue(k,"center",rt.center),Te.setValue(k,"modelViewMatrix",rt.modelViewMatrix),Te.setValue(k,"normalMatrix",rt.normalMatrix),Te.setValue(k,"modelMatrix",rt.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const tn=dt.uniformsGroups;for(let cn=0,Go=tn.length;cn<Go;cn++){const Gi=tn[cn];Bt.update(Gi,hn),Bt.bind(Gi,hn)}}return hn}function gf(F,it){F.ambientLightColor.needsUpdate=it,F.lightProbe.needsUpdate=it,F.directionalLights.needsUpdate=it,F.directionalLightShadows.needsUpdate=it,F.pointLights.needsUpdate=it,F.pointLightShadows.needsUpdate=it,F.spotLights.needsUpdate=it,F.spotLightShadows.needsUpdate=it,F.rectAreaLights.needsUpdate=it,F.hemisphereLights.needsUpdate=it}function vf(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(F,it,ut){const dt=et.get(F);dt.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),et.get(F.texture).__webglTexture=it,et.get(F.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ut,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,it){const ut=et.get(F);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0};const _f=k.createFramebuffer();this.setRenderTarget=function(F,it=0,ut=0){N=F,E=it,I=ut;let dt=!0,rt=null,Rt=!1,Ut=!1;if(F){const kt=et.get(F);if(kt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(k.FRAMEBUFFER,null),dt=!1;else if(kt.__webglFramebuffer===void 0)U.setupRenderTarget(F);else if(kt.__hasExternalTextures)U.rebindTextures(F,et.get(F.texture).__webglTexture,et.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const Kt=F.depthTexture;if(kt.__boundDepthTexture!==Kt){if(Kt!==null&&et.has(Kt)&&(F.width!==Kt.image.width||F.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(F)}}const Zt=F.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ut=!0);const jt=et.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(jt[it])?rt=jt[it][ut]:rt=jt[it],Rt=!0):F.samples>0&&U.useMultisampledRTT(F)===!1?rt=et.get(F).__webglMultisampledFramebuffer:Array.isArray(jt)?rt=jt[ut]:rt=jt,D.copy(F.viewport),L.copy(F.scissor),z=F.scissorTest}else D.copy(V).multiplyScalar(T).floor(),L.copy($).multiplyScalar(T).floor(),z=ot;if(ut!==0&&(rt=_f),ht.bindFramebuffer(k.FRAMEBUFFER,rt)&&dt&&ht.drawBuffers(F,rt),ht.viewport(D),ht.scissor(L),ht.setScissorTest(z),Rt){const kt=et.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt.__webglTexture,ut)}else if(Ut){const kt=it;for(let Zt=0;Zt<F.textures.length;Zt++){const jt=et.get(F.textures[Zt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Zt,jt.__webglTexture,ut,kt)}}else if(F!==null&&ut!==0){const kt=et.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,ut)}S=-1},this.readRenderTargetPixels=function(F,it,ut,dt,rt,Rt,Ut,Wt=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=et.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){ht.bindFramebuffer(k.FRAMEBUFFER,kt);try{const Zt=F.textures[Wt],jt=Zt.format,Kt=Zt.type;if(!lt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=F.width-dt&&ut>=0&&ut<=F.height-rt&&(F.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Wt),k.readPixels(it,ut,dt,rt,Nt.convert(jt),Nt.convert(Kt),Rt))}finally{const Zt=N!==null?et.get(N).__webglFramebuffer:null;ht.bindFramebuffer(k.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(F,it,ut,dt,rt,Rt,Ut,Wt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=et.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt)if(it>=0&&it<=F.width-dt&&ut>=0&&ut<=F.height-rt){ht.bindFramebuffer(k.FRAMEBUFFER,kt);const Zt=F.textures[Wt],jt=Zt.format,Kt=Zt.type;if(!lt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ae),k.bufferData(k.PIXEL_PACK_BUFFER,Rt.byteLength,k.STREAM_READ),F.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Wt),k.readPixels(it,ut,dt,rt,Nt.convert(jt),Nt.convert(Kt),0);const me=N!==null?et.get(N).__webglFramebuffer:null;ht.bindFramebuffer(k.FRAMEBUFFER,me);const Ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ed(k,Ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ae),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Rt),k.deleteBuffer(ae),k.deleteSync(Ce),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,it=null,ut=0){const dt=Math.pow(2,-ut),rt=Math.floor(F.image.width*dt),Rt=Math.floor(F.image.height*dt),Ut=it!==null?it.x:0,Wt=it!==null?it.y:0;U.setTexture2D(F,0),k.copyTexSubImage2D(k.TEXTURE_2D,ut,0,0,Ut,Wt,rt,Rt),ht.unbindTexture()};const xf=k.createFramebuffer(),Mf=k.createFramebuffer();this.copyTextureToTexture=function(F,it,ut=null,dt=null,rt=0,Rt=null){Rt===null&&(rt!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=rt,rt=0):Rt=0);let Ut,Wt,kt,Zt,jt,Kt,ae,me,Ce;const be=F.isCompressedTexture?F.mipmaps[Rt]:F.image;if(ut!==null)Ut=ut.max.x-ut.min.x,Wt=ut.max.y-ut.min.y,kt=ut.isBox3?ut.max.z-ut.min.z:1,Zt=ut.min.x,jt=ut.min.y,Kt=ut.isBox3?ut.min.z:0;else{const gn=Math.pow(2,-rt);Ut=Math.floor(be.width*gn),Wt=Math.floor(be.height*gn),F.isDataArrayTexture?kt=be.depth:F.isData3DTexture?kt=Math.floor(be.depth*gn):kt=1,Zt=0,jt=0,Kt=0}dt!==null?(ae=dt.x,me=dt.y,Ce=dt.z):(ae=0,me=0,Ce=0);const ve=Nt.convert(it.format),Jt=Nt.convert(it.type);let we;it.isData3DTexture?(U.setTexture3D(it,0),we=k.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(U.setTexture2DArray(it,0),we=k.TEXTURE_2D_ARRAY):(U.setTexture2D(it,0),we=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,it.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,it.unpackAlignment);const le=k.getParameter(k.UNPACK_ROW_LENGTH),hn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ms=k.getParameter(k.UNPACK_SKIP_PIXELS),un=k.getParameter(k.UNPACK_SKIP_ROWS),Js=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,be.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Zt),k.pixelStorei(k.UNPACK_SKIP_ROWS,jt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);const Te=F.isDataArrayTexture||F.isData3DTexture,mn=it.isDataArrayTexture||it.isData3DTexture;if(F.isDepthTexture){const gn=et.get(F),tn=et.get(it),cn=et.get(gn.__renderTarget),Go=et.get(tn.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,cn.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,Go.__webglFramebuffer);for(let Gi=0;Gi<kt;Gi++)Te&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.get(F).__webglTexture,rt,Kt+Gi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.get(it).__webglTexture,Rt,Ce+Gi)),k.blitFramebuffer(Zt,jt,Ut,Wt,ae,me,Ut,Wt,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(rt!==0||F.isRenderTargetTexture||et.has(F)){const gn=et.get(F),tn=et.get(it);ht.bindFramebuffer(k.READ_FRAMEBUFFER,xf),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,Mf);for(let cn=0;cn<kt;cn++)Te?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,rt,Kt+cn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,rt),mn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,tn.__webglTexture,Rt,Ce+cn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,tn.__webglTexture,Rt),rt!==0?k.blitFramebuffer(Zt,jt,Ut,Wt,ae,me,Ut,Wt,k.COLOR_BUFFER_BIT,k.NEAREST):mn?k.copyTexSubImage3D(we,Rt,ae,me,Ce+cn,Zt,jt,Ut,Wt):k.copyTexSubImage2D(we,Rt,ae,me,Zt,jt,Ut,Wt);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else mn?F.isDataTexture||F.isData3DTexture?k.texSubImage3D(we,Rt,ae,me,Ce,Ut,Wt,kt,ve,Jt,be.data):it.isCompressedArrayTexture?k.compressedTexSubImage3D(we,Rt,ae,me,Ce,Ut,Wt,kt,ve,be.data):k.texSubImage3D(we,Rt,ae,me,Ce,Ut,Wt,kt,ve,Jt,be):F.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Rt,ae,me,Ut,Wt,ve,Jt,be.data):F.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Rt,ae,me,be.width,be.height,ve,be.data):k.texSubImage2D(k.TEXTURE_2D,Rt,ae,me,Ut,Wt,ve,Jt,be);k.pixelStorei(k.UNPACK_ROW_LENGTH,le),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,hn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ms),k.pixelStorei(k.UNPACK_SKIP_ROWS,un),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Js),Rt===0&&it.generateMipmaps&&k.generateMipmap(we),ht.unbindTexture()},this.initRenderTarget=function(F){et.get(F).__webglFramebuffer===void 0&&U.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?U.setTextureCube(F,0):F.isData3DTexture?U.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?U.setTexture2DArray(F,0):U.setTexture2D(F,0),ht.unbindTexture()},this.resetState=function(){E=0,I=0,N=null,ht.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const He=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Fn=(i,t,e)=>i+(t-i)*e,Hc=i=>He(i)**2*(3-2*He(i)),Pr=Math.PI/180,ml=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function Mi(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Ea(i,t,e){return(n,s)=>{const r=He(n/e+(t-1)/2,0,t-1),o=He(s/e+(t-1)/2,0,t-1),a=Math.min(Math.floor(r),t-2),l=Math.min(Math.floor(o),t-2),c=l*t+a,h=r-a,u=o-l;return h+u<=1?i[c]*(1-h-u)+i[c+1]*h+i[c+t]*u:i[c+t+1]*(h+u-1)+i[c+1]*(1-u)+i[c+t]*(1-h)}}const Ds=-25;function Cv(i){return i.flatMap(({name:t,p:e,w:n})=>{const s=e.findIndex(([l,c])=>Math.hypot(l-30.3,c+343.6)<.3);if(s===-1)return[];const r=t==="Busento",o=[0];for(let l=1;l<e.length;l++)o.push(o[l-1]+ml(e[l-1],e[l]));const a=[];for(let l=1;l<e.length;l++){const c=o[l]-o[l-1],h=Math.ceil(c/3),u=Array.from({length:h},(f,d)=>(d+1)/h);if(l===1&&u.unshift(0),!r&&l===s+1){for(const f of[Ds+.55,Ds,Ds-.6,Ds-1.6])-f<c&&u.push(-f/c);u.sort((f,d)=>f-d)}for(const f of u){const d=Fn(e[l-1][0],e[l][0],f),p=Fn(e[l-1][1],e[l][1],f);if(Math.max(Math.abs(d),Math.abs(p))>780)continue;const v=o[s]-Fn(o[l-1],o[l],f),g=225.4+(v<0?v*.006-.88*Hc((Ds-v)/.6):r?13.4*(1-Math.exp(-v/174))+v*.004:9*(1-Math.exp(-v/239))+v*.0115),m=n/2+Math.sin(v/25)*.46+Math.sin(v/7)*.22+(v<0?2:0);a.push({x:d,z:p,y:g,half:m,along:v})}}return[a]})}function Pv(i,t,e){if(i.length!==301**2||t.length!==401**2)throw new Error("Dati altimetrici incompleti");const n=Float32Array.from(i,f=>f/10),s=Ea(Float32Array.from(t,f=>f/10),401,30),r=Cv(e);if(r.length!==2)throw new Error("Confluenza mancante");const o=new Float32Array(n.length).fill(1/0),a=new Float32Array(n.length);for(const f of r)for(const{x:d,z:p,y:v,half:g}of f){const m=Math.round(p/5)+150,M=Math.round(d/5)+150;for(let y=Math.max(0,m-6);y<=Math.min(300,m+6);y++)for(let _=Math.max(0,M-6);_<=Math.min(300,M+6);_++){const A=y*301+_,E=Math.hypot(_*5-750-d,y*5-750-p)-g;E>=o[A]||(o[A]=E,a[A]=v)}}for(let f=0;f<n.length;f++){const d=(f%301-150)*5,p=(Math.floor(f/301)-150)*5,v=o[f];if(v<16){const m=a[f]+He(v*.52-.52,-2.4,4.2);n[f]=Fn(m,n[f],Hc((v-2)/14))}const g=Math.max(Math.abs(d),Math.abs(p));g>685&&(n[f]=Fn(n[f],s(d,p),Hc((g-685)/65)))}const l=Ea(n,301,5),c=(f,d)=>Math.max(Math.abs(f),Math.abs(d))<=750?l(f,d):s(f,d),h=Ea(a,301,5);return{ground:c,valley:s,water:r,floor:(f,d)=>Math.max(c(f,d),h(f,d))}}const wa=new Map,Ku=(i,t)=>(i*5+t*3)%8<3,Lv=`
  varying vec3 vSpot;
  float speck(vec2 p) {
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float patches(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(speck(i),speck(i+vec2(1.,0.)),f.x),mix(speck(i+vec2(0.,1.)),speck(i+1.),f.x),f.y);
  }
`,Iv={tiles:`
    float worn=patches(vSpot.xz*.21)*.6+patches(vSpot.xz*.83)*.4;
    diffuseColor.rgb*=mix(.86,1.2,worn);
    diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.33))*vec3(1.12,1.02,.84),.45*smoothstep(.5,.85,patches(vSpot.xz*.37+40.)));
    #ifdef USE_MAP
      vec2 grid=vMapUv*vec2(20.,12.);
      float near=1.-smoothstep(.3,1.1,max(fwidth(grid.x),fwidth(grid.y)));
      float tone=speck(floor(grid))-.5;
      diffuseColor.rgb*=1.+near*tone*vec3(.36,.46,.52)+near*vec3(.0,-.01,-.02);
    #endif`,plaster:`
    float along=vSpot.x*.8+vSpot.z*.62;
    float worn=patches(vec2(along*.85,vSpot.y*.2))*.5+patches(vec2(along*.24,vSpot.y*.31)+17.)*.5;
    diffuseColor.rgb*=mix(vec3(.84,.82,.79),vec3(1.16,1.15,1.13),worn);
    #ifndef USE_MAP
      float grain=patches(vec2(along*2.6,vSpot.y*3.1))*.6+patches(vec2(along*7.3,vSpot.y*8.7))*.4;
      diffuseColor.rgb*=mix(.9,1.09,grain);
      float bare=smoothstep(.6,.72,patches(vec2(along*.31,vSpot.y*.43)+61.)*.75+grain*.25);
      vec2 course=vec2(along*1.7+floor(vSpot.y*3.4)*.5,vSpot.y*3.4), joint=abs(fract(course)-.5);
      float block=mix(.8,1.02,speck(floor(course)))*(1.-.16*smoothstep(.4,.48,max(joint.x,joint.y)));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.93,.86,.77)*block,bare*(1.-smoothstep(.25,.8,fwidth(course.y))));
    #endif`};function Ui(i,t){return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=Lv+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Iv[t])},i.customProgramCacheKey=()=>"weather-"+t,i}function ki(i){if(typeof document>"u")return null;if(wa.has(i))return wa.get(i);const t=Mi(84744),e=document.createElement("canvas");e.width=e.height=i==="plaster"?1024:512;const n=e.getContext("2d"),s=(l,c,h,u,f)=>{n.fillStyle=l,n.fillRect(c,h,u,f)};if(s("#faf9f7",0,0,e.width,e.height),i==="stone"){s("#bcb7b1",0,0,512,512);for(let l=0;l<20;l++){const c=l*25.6;for(let h=-t()*40;h<512;){const u=30+t()*53,f=Math.round(204+t()*50);s("rgb("+f+","+(f-3)+","+(f-6)+")",h+.6,c+.7,u-1.2,24.3),s("#ffffff65",h+1,c+1,u-2,1.3),h+=u}}}else if(i==="roof"){const c=42.666666666666664;s("#a08d7f",0,0,512,512);for(let h=0;h<12;h++)for(let u=0;u<20;u++){const f=u*25.6,d=h*c+t()*2.4,[p,v,g]=[[240,214,192],[252,236,216],[228,198,176],[222,206,190],[230,188,164],[246,224,202]][Math.floor(t()*6)],m=.9+t()*.18,M=_=>"rgb("+[p,v,g].map(A=>Math.round(A*m*_)).join(",")+")",y=n.createLinearGradient(f,0,f+25.6,0);y.addColorStop(0,M(.72)),y.addColorStop(.22,M(.92)),y.addColorStop(.5,M(1.06)),y.addColorStop(.76,M(.95)),y.addColorStop(1,M(.68)),n.fillStyle=y,n.fillRect(f,d,25.6+.5,c+1),s("rgba(255,246,226,.38)",f+25.6*.3,d+1,25.6*.42,1.6),s("rgba(84,60,46,.42)",f+1,d+c-3,25.6-1.5,2.6),t()<.12&&s("rgba(96,92,74,.35)",f+2,d+t()*c*.6,25.6*.7,c*.3)}}else{const l=i==="modern",c=e.width/8;for(let h=0;h<8;h++)for(let u=0;u<8;u++){n.save(),n.translate(u*c,h*c),n.scale(c/128,c/128);const f=!l&&Ku(u,h),d=l?58:38+t()*6,p=64-d/2,v=t()<(l?.22:.3),g=l?28:30,m=l?63:f?86:58+t()*6,M=(l?["#4a624f","#486860","#746252","#56544a","#576c59"]:["#5d5f4c","#6b5644","#7a6652","#5a5148","#6f6a58","#4f5b50"])[Math.floor(t()*(l?5:6))];if(l)h%3===0&&(s("#a79a9170",0,6,128,4),s("#ffffff",0,0,128,5));else{for(let y=0;y<3;y++){const _=n.createLinearGradient(0,20,0,128);_.addColorStop(0,"rgba(92,80,64,"+(.05+t()*.12)+")"),_.addColorStop(1,"rgba(92,80,64,0)"),n.fillStyle=_,n.fillRect(t()*116,g+m*t(),4+t()*16,128)}if(h%4===1&&(s("#8a7d6c55",0,5,128,3),s("#ffffff66",0,0,128,5)),(u*3+h*5)%13===0){n.restore();continue}}if(s("#7b695b6b",p-4,g-5,d+10,m+12),s(l?"#fffcf2":t()<.6?"#efe8da":"#cfc4b2",p-5,g-6,d+10,m+10),s("#322e2b",p,g,d,m),s(v?M:t()<.5?"#646e75":"#43515b",p+3,g+5,d-6,m-8),s("#2b292a71",p,g,d,6),v||(s("#cdc1ac",63,g+4,2,m-6),s("#c1bbad",p+2,g+24,d-4,2),s("#d5e0e62e",p+5,g+6,d/2-9,15)),!l&&!v&&t()<.4)for(const y of[p-20,p+d+3]){s("#53443b66",y+2,g+3,17,m),s(M,y,g,17,m);for(let _=3;_<m-1;_+=5)s("#282c2d80",y+2,g+_,13,1.3)}if(v)for(let y=5;y<m;y+=6)s("#2e3332",p+2,g+y,d-4,1.4);s("#86797088",p-7,g+m+4,d+14,6),s("#fff9ec",p-6,g+m,d+12,5),l&&h%2===0&&(s("#82878b",9,79,110,24),s("#edecea",7,102,114,9)),n.restore()}}const r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let l=0;l<o.length;l+=4){const c=(t()-.5)*(i==="stone"?39:19);for(let h=0;h<3;h++)o[l+h]+=c}n.putImageData(r,0,0);const a=new al(e);return a.wrapS=a.wrapT=Hs,a.colorSpace=je,a.anisotropy=4,wa.set(i,a),a}function Dv(i,t){const e=i.getAttribute("position"),n=i.getAttribute("normal"),s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=e.getX(r),a=e.getY(r),l=e.getZ(r),c=Math.abs(n.getY(r))>.65;s[r*2]=(c||Math.abs(n.getX(r))<.7?o:l)/t,s[r*2+1]=(c?l:a)/t}i.setAttribute("uv",new Ge(s,2))}const Vc={shrub:6,reed:7},Ph=[["#46593a","#3f5233","#4f6338","#38492e","#586b3a","#4a5f3c","#5f6a3a","#2f4129"],["#2f4430","#364d34","#2a3d2c"],["#21352a","#293f2e","#1e2f26"],["#76825f","#7f8a66","#6c7a58","#868f6e"],["#76893f","#6d8238","#819547"],["#889a48","#7f9342","#92a44f"],["#52633a","#626b37","#4a5a33","#726f3f"],["#8a9450","#9b9757","#7a8847"]],Uv=[.4,.34,.09,.5,.13,.4,.8,.28],Pi=10,Gc=[];function Wc(i,t,e,n,s,r,o=1){const a=s/10,l=new Ot(Ph[n][Math.floor(r()*Ph[n].length)]).multiplyScalar(.82+r()*.36);return[i,t,e,n,a,a*Uv[n]*o*(.82+r()*.4),r(),l.r,l.g,l.b]}function Nv(i){Gc.push(...i)}const Fv=`
attribute vec3 offset;
attribute vec4 shape;
attribute vec3 tint;
attribute float part;
varying vec4 vTree;
varying vec3 vLocal;
varying vec3 vTint;
float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
vec3 treeLocal(vec3 d, float part, vec4 s, out float vert) {
  int k=int(s.x+.5);
  float H=s.y, W=s.z, seed=s.w;
  float b=k==0?.36:k==1?.6:k==2?.04:k==3?.3:k==4?.15:k==5?.24:0.;
  #ifdef FAR
  b=min(b,.2);
  #endif
  if (part<.5) {
    float r=k==1?.03:k==3?.05:k==4||k==2?.012:k==5?.032:k>=6?0.:.026;
    vert=d.y*.25;
    return vec3(d.x,0.,d.z)*r*H*(1.-.5*d.y)+vec3(0.,d.y*H*(b+.5*(1.-b)),0.);
  }
  float amp=k==0?.3:k==1?.22:k==2?.1:k==3?.34:k==4?.12:k==5?.2:k==6?.36:.2;
  float y01=d.y*.5+.5, f=1., yy=d.y, lo=-1., hi=1.;
  if (k==2) f=pow(1.-y01,.62)*(.5+.5*smoothstep(0.,.4,y01));
  if (k==4) f=pow(1.-y01,.42)*(.62+.38*smoothstep(0.,.3,y01));
  if (k==7) f=pow(1.-y01,.5);
  if (k==5) f=1.12-.3*y01;
  if (k==1) { lo=-.3; hi=.78; yy=d.y>0.?d.y*.78:d.y*.3; }
  if (k>=6) { lo=-.22; hi=1.; yy=d.y>0.?d.y:d.y*.22; }
  #ifdef VFAR
  float fq=1.;
  #elif defined(FAR)
  float fq=1.2;
  #else
  float fq=1.8;
  #endif
  float n=vnoise(d*fq+seed*17.3)-.5, n2=vnoise(d*fq*2.5+seed*5.1)-.5;
  float lump=1.+amp*(n*1.8+n2*.9);
  vec3 p;
  p.xz=d.xz*W*f*lump;
  vert=clamp((yy-lo)/(hi-lo),0.,1.);
  p.y=H*(b+(1.-b)*vert)+n2*amp*(1.-b)*H*.25;
  return p;
}
vec3 treeRotate(vec3 p, float seed) {
  float a=seed*6.2831853, c=cos(a), s=sin(a);
  return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
}
`;function Lh(i,t,e){i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Fv);const s="float tv; vec3 treeP=treeLocal(position,part,shape,tv);";t?n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",s+`
vec3 transformed=treeRotate(treeP,shape.w)+offset;`):(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",s+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)),shape.w);`).replace("#include <begin_vertex>",`vec3 transformed=treeRotate(treeP,shape.w)+offset;
vTree=vec4(tv,shape.w,part,shape.x);
vLocal=treeP;
vTint=tint;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
          float vnoise(vec3 x){
            vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
            return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
                       mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
          }`).replace("#include <color_fragment>",`
          float tdist=length(vViewPosition);
          float tnear=${e?"1.-smoothstep(50.,190.,tdist)":"0."};
          if (vTree.z<.5) diffuseColor.rgb=vec3(.11,.085,.065)*(.75+.5*vTree.x);
          else {
            float vert=vTree.x, seed=vTree.y;
            float c1=vnoise(vLocal*.42+seed*9.);
            float c2=vnoise(vLocal*1.35+seed*3.7);
            float seam=1.-abs(vnoise(vLocal*1.7+seed*5.)*2.-1.);
            float c=c1*.55+c2*.45*(.3+.7*tnear);
            float ao=mix(.5,1.08,pow(vert,.65));
            float s=ao*(.86+.72*c)*(1.-.16*pow(seam,3.)*(.4+.6*tnear));
            vec3 warm=vec3(1.05,1.01,.86), cool=vec3(.78,.9,.92);
            diffuseColor.rgb*=vTint*s*mix(cool,warm,smoothstep(.3,.85,vert*.5+c*.6));
            ${e?`
            // Leaf clusters: light tips, dark gaps, and a frayed outline.
            float tleaf=1.-smoothstep(45.,150.,tdist);
            float leaves=vnoise(vLocal*3.6+seed*11.)*.5+vnoise(vLocal*8.3+seed*2.)*.5;
            float clump=smoothstep(.3,.68,leaves);
            diffuseColor.rgb*=mix(1.,.5+.86*clump,tleaf);
            float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
            float ragged=smoothstep(.3,.95,rim)*(1.-smoothstep(90.,240.,tdist));
            if (leaves<.2+ragged*.42*step(.02,ragged) && ragged>.0) discard;`:""}
          }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          ${e?`if (vTree.z>.5) {
            vec3 q=vLocal*1.1+vTree.y*7., q2=vLocal*4.4+vTree.y*3.;
            normal=normalize(normal+(vec3(vnoise(q),vnoise(q+17.1),vnoise(q+31.7))-.5)*1.1*tnear
              +(vec3(vnoise(q2),vnoise(q2+17.1),vnoise(q2+31.7))-.5)*1.5*(1.-smoothstep(30.,110.,length(vViewPosition))));
          }`:""}`))},i.customProgramCacheKey=()=>(t?"d":"l")+(e?"1":"0")}function Ov(i){const t=(1+Math.sqrt(5))/2,e=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<i;s++){const r=new Map,o=[],a=(l,c)=>{const h=l<c?l+"_"+c:c+"_"+l;return r.has(h)||(r.set(h,e.length),e.push(e[l].map((u,f)=>(u+e[c][f])/2))),r.get(h)};for(const[l,c,h]of n){const u=a(l,c),f=a(c,h),d=a(h,l);o.push([l,u,d],[c,f,u],[h,d,f],[u,f,d])}n=o}return{pos:e,faces:n}}const Bv=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],zv={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function kv(i,t){const e=[],n=[],s=[],r=[],o=i==="near"?Bv:[[0,0,0,1,0]];for(const[h,u,f,d,p]of o){const{pos:v,faces:g}=t<0?zv:Ov(i==="near"?p??0:t),m=e.length/3;for(const M of v){const y=Math.hypot(...M),_=[M[0]/y,M[1]/y,M[2]/y],A=[h+_[0]*d,u+_[1]*d,f+_[2]*d],E=Math.hypot(...A)||1;e.push(...A);const I=_[0]*.55+A[0]/E*.45,N=_[1]*.55+A[1]/E*.45,S=_[2]*.55+A[2]/E*.45,x=Math.hypot(I,N,S);n.push(I/x,N/x,S/x),s.push(1)}for(const M of g)r.push(M[0]+m,M[1]+m,M[2]+m)}const a=e.length/3,l=(h,u,f,d,p)=>{e.push(h,u,f),n.push(d,0,p),s.push(0)};if(i==="near"){for(const h of[0,1])for(let u=0;u<4;u++){const f=u*Math.PI/2+Math.PI/4;l(Math.cos(f),h,Math.sin(f),Math.cos(f),Math.sin(f))}for(let h=0;h<4;h++){const u=(h+1)%4;r.push(a+h,a+u,a+4+h,a+u,a+4+u,a+4+h)}}else if(i==="mid"){for(const h of[0,Math.PI/2])for(const u of[0,1])for(const f of[-1,1])l(Math.cos(h)*f,u,Math.sin(h)*f,Math.cos(h)*f,Math.sin(h)*f);for(const h of[0,4])r.push(a+h,a+h+1,a+h+3,a+h,a+h+3,a+h+2)}const c=new Gp;return c.setAttribute("position",new $t(e,3)),c.setAttribute("normal",new $t(n,3)),c.setAttribute("part",new $t(s,1)),c.setIndex(r),c}function Ta(i,t,e,n){const s=kv(i,n),r=new Xp(new Float32Array(t*Pi),Pi);r.setUsage(od),s.setAttribute("offset",new dr(r,3,0)),s.setAttribute("shape",new dr(r,4,3)),s.setAttribute("tint",new dr(r,3,7)),s.instanceCount=0;const o=i==="far"?{FAR:1,VFAR:1}:i==="mid"&&n<1?{FAR:1}:void 0,a=new Bn,l=new Hu({depthPacking:pu,side:on});if(o)for(const h of[a,l])Object.assign(h,{defines:o});Lh(a,!1,e),Lh(l,!0,!1);const c=new Ie(s,a);return c.customDepthMaterial=l,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,{mesh:c,buffer:r,geometry:s,array:r.array,count:0,capacity:t}}function Hv(i,t,e,n){const s=Mi(6631),r=[...Gc];Gc.length=0;for(const[x,D,L]of t){const z=Math.floor(L/1e3);Math.abs(x+88)<12&&Math.abs(D-284)<26||n&&(z===Vc.shrub||s()<(Math.max(Math.abs(x),Math.abs(D))>470?.6:.45))||r.push(Wc(x,e(x,D)-.1,D,z,L%1e3,s,n?1.22:1))}const o=r.length,a=new Float32Array(o*Pi);r.forEach((x,D)=>a.set(x,D*Pi));const l=n?0:230,c=n?330:480,h={near:Ta("near",n?1:4200,!n,0),mid:Ta("mid",o,!1,n?0:1),far:Ta("far",o,!1,n?-1:0)},u=new Di;u.name="Alberi",u.userData.sets=h;for(const x of Object.values(h))u.add(x.mesh);i.add(u);const f=new Oo,d=new Gt,p=new W(1/0,0,0),v=new W,g=new W,m=new W;let M=0,y=!0,_=!1;const A=Math.cos((n?3:1.4)*Math.PI/180),E=n?9:4,I=n?.05:.025;function N(x){const D=x.projectionMatrix.elements,L=D[0]+D[5]*7.3;x.getWorldDirection(v);const{x:z,y:X,z:B}=x.getWorldPosition(m);if(!y&&!_&&L===M&&v.dot(g)>A&&(z-p.x)**2+(X-p.y)**2+(B-p.z)**2<E*E)return;p.set(z,X,B),g.copy(v),M=L,f.setFromProjectionMatrix(d.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));const w=f.planes.map(C=>[C.normal.x,C.normal.y,C.normal.z,C.constant]);for(const C of Object.values(h))C.count=0;for(let C=0;C<o;C++){const T=C*Pi,P=a[T],O=a[T+1],V=a[T+2],$=P-z,ot=O-X,vt=V-B,_t=Math.sqrt($*$+ot*ot+vt*vt);let j=h.far;if(!y){const J=Math.max(a[T+4],a[T+5])+3+_t*I;let nt=!0;for(let ft=0;ft<6;ft++){const gt=w[ft];if(gt[0]*P+gt[1]*(O+a[T+4]*.5)+gt[2]*V+gt[3]<-J){nt=!1;break}}if(!nt)continue;j=_t<l&&h.near.count<h.near.capacity?h.near:_t<c?h.mid:h.far}const st=j.count++*Pi,bt=j.array;for(let J=0;J<Pi;J++)bt[st+J]=a[T+J]}_=y,y=!1;for(const C of Object.values(h))C.geometry.instanceCount=C.count,C.buffer.clearUpdateRanges(),C.buffer.addUpdateRange(0,Math.max(1,C.count)*Pi),C.buffer.needsUpdate=!0}const S=i.onBeforeRender;i.onBeforeRender=function(...x){S.apply(this,x),N(x[2])}}function Vv(i,t,e){const n=Mi(3557),s=[],r=[],o=[],a=[],l=new Ot,c=new $e,h=(p,v,g,m,M)=>{s.push(...p,...v,...g,...p,...g,...m),l.setHex(M).multiplyScalar(.92+n()*.16);for(let y=0;y<6;y++)r.push(l.r,l.g,l.b)};for(const p of t)for(const v of[-1,1]){const g=p.at(-1).along===0;let m;for(let M=1;M<p.length-1;M++){const y=p[M],_=p[M-1],A=p[M+1],{x:E,z:I,half:N,y:S,along:x}=y;if(Math.max(Math.abs(E),Math.abs(I))>560)continue;const D=Math.atan2(A.z-_.z,A.x-_.x),L=-Math.sin(D)*v,z=Math.cos(D)*v,X=(T,P)=>[E+L*T,P,I+z*T];if(e(E+L*(N+2.6),I+z*(N+2.6))<S-.1){m=void 0;continue}const B=!g&&v===1&&x>49&&x<400,w=x>24&&x<175;if(B||w){const T=N+(B?3.9:1.55),P=B?S+2.9:S+.85,O=[X(T-.6,S-1),X(T,P),X(T+.85,P),X(T+1,S-.5)];if(m&&Math.abs(m[1][1]-P)<1)for(let V=0;V<3;V++)h(m[V],m[V+1],O[V+1],O[V],V===1?13287848:10853506);m=O}else m=void 0;if(Math.max(Math.abs(E),Math.abs(I))>600)continue;if(Math.abs(E)<285&&I<180)for(let T=0;T<(x<200?3:1);T++){const P=N+n()*2.5+.2,O=Fn(E,A.x,n())+L*P,V=Fn(I,A.z,n())+z*P,$=e(O,V);if($<S-.63)continue;const ot=.1+n()**2*.42;c.position.set(O,$-.04,V),c.rotation.set(n()*.6,D+n(),n()*.61),c.scale.set(ot*1.17,ot*(.4+n()*.4),ot*.86),c.updateMatrix(),a.push(c.matrix.clone())}if(n()<.34){const T=N-.5+n()*1.6,P=E+L*T,O=I+z*T;for(let V=0;V<3;V++){const $=P+(n()-.5)*1.4,ot=O+(n()-.5)*1.4;o.push(Wc($,e($,ot)-.1,ot,Vc.reed,8+Math.floor(n()*15),n))}}if(n()<(B?.2:.42)){const T=N+.9+n()*(B?2:5),P=E+L*T+n()-.5,O=I+z*T+n()-.5;e(P,O)>=S-.3&&o.push(Wc(P,e(P,O)-.1,O,Vc.shrub,10+Math.floor(n()*22),n,1.1))}}}const u=new ye;u.setAttribute("position",new $t(s,3)),u.setAttribute("color",new $t(r,3)),u.computeVertexNormals(),Dv(u,4.2);const f=new Ie(u,new Bn({vertexColors:!0,map:ki("stone"),side:on}));f.castShadow=f.receiveShadow=!0,i.add(f),Nv(o);const d=new Au(new fl(1),new Bn,a.length);a.forEach((p,v)=>{d.setMatrixAt(v,p),d.setColorAt(v,l.setHex([9667953,8484971,11773582,10918022,7760993][Math.floor(n()*5)]))}),d.receiveShadow=d.castShadow=!0,i.add(d)}const ln=([i,t,e],[n,s])=>i*n+t*s+e,Os=(i,t)=>Math.min(...i.map(e=>ln(e,t))),Ih=(i,t)=>i[0]*t[0]+i[1]*t[1];function Gv(i){let t,e=1/0;return i.forEach((n,s)=>{const r=i[(s+1)%i.length],o=Math.hypot(r[0]-n[0],r[1]-n[1]);if(o<.8)return;const a=[(r[0]-n[0])/o,(r[1]-n[1])/o],l=[-a[1],a[0]],c=i.map(d=>Ih(d,a)),h=i.map(d=>Ih(d,l)),u={u:a,v:l,u0:Math.min(...c),u1:Math.max(...c),v0:Math.min(...h),v1:Math.max(...h)},f=(u.u1-u.u0)*(u.v1-u.v0);f<e-.01&&(e=f,t=u)}),t}function gl(i,t,e,n){if(t==="flat")return{planes:[[0,0,0]],rise:0};let{u:s,v:r,u0:o,u1:a,v0:l,v1:c}=Gv(i);c-l>(a-o)*(n()<.5?1:1.25)&&([s,r,o,a,l,c]=[r,s,l,c,o,a]);const h=c-l,u=(v,g,m)=>[v[0]*m,v[1]*m,-g*m],f=(v,g,m)=>[-v[0]*m,-v[1]*m,g*m];if(t==="mono"){const v=Math.min(e*.8,2.6/h);return{planes:[n()<.5?u(r,l,v):f(r,c,v)],rise:v*h}}const d=Math.min(e,3.6/(h/2)),p=[u(r,l,d),f(r,c,d)];return t==="hip"&&p.push(u(s,o,d*1.15),f(s,a,d*1.15)),{planes:p,rise:d*h/2}}function Wv(i,t){const e=[];return i.forEach((n,s)=>{const r=i[(s+1)%i.length],o=t(n),a=t(r);if(o>=0&&e.push(n),o*a<0){const l=o/(o-a);e.push([n[0]+(r[0]-n[0])*l,n[1]+(r[1]-n[1])*l])}}),e}function vl(i,t,e){const n=i.map(o=>new Et(...o)),s=t.map(o=>o.map(a=>new Et(...a))),r=[...n,...s.flat()].map(o=>[o.x,o.y]);return Qe.triangulateShape(n,s).flatMap(o=>e.flatMap(a=>{let l=o.map(c=>r[c]);for(const c of e)c!==a&&l.length&&(l=Wv(l,h=>ln(c,h)-ln(a,h)));return Array.from({length:Math.max(0,l.length-2)},(c,h)=>({plane:a,triangle:[l[0],l[h+1],l[h+2]]}))}))}function Ju(i,t,e){const n=[0,1];return e.forEach((s,r)=>e.slice(r+1).forEach(o=>{const a=ln(s,i)-ln(o,i),l=ln(s,t)-ln(o,t);if(a*l>=0)return;const c=a/(a-l),h=[i[0]+(t[0]-i[0])*c,i[1]+(t[1]-i[1])*c];ln(s,h)<Os(e,h)+.001&&n.push(c)})),n.sort((s,r)=>s-r)}const Xv=(i,t)=>i.reduce((e,n)=>ln(n,t)<ln(e,t)?n:e),ds=(...i)=>i.map(t=>new Ot(t)),qv=ds("#d9ccb3","#cfc0a4","#e4dac6","#c4b8a3","#bcb3a4","#d8c598","#e6dab4","#d3b27c","#dcc3a6","#d7ab8e","#c9b79c","#e9e3d6","#b5a78f","#dfcfb4","#ad9f89","#cda78a"),Yv=ds("#ead9b0","#e5c98f","#e9e4da","#dcb79a","#d9d3c8","#e3c7a8","#cf9f86","#efe3c4"),$v=ds("#cbb7a3","#bfa995","#d3c3b0","#c0a08a","#b7a596","#c9b09b","#d1baa5","#b29f8f","#c4a591","#cab4a0"),Kv=ds("#cf9076","#c5836a","#d29c80"),Jv=ds("#b9b1a4","#a8a49b","#c1a996","#b5a08d"),Zv=ds("#4d5b48","#5d4a3b","#6b5846"),Aa=new Ot("#3b3936"),jv=new Ot("#5a4334"),Qv=new Ot("#c3b5a0"),Dh=new Ot("#cfc2ac"),t2=ds("#8d7a68","#77695c","#b8a88f","#6d6660");function Io(i){return i.reduce((t,[e,n],s)=>{const[r,o]=i[(s+1)%i.length];return t+e*o-r*n},0)/2}function Xc(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return Mi(t)}function e2(i,t){return i.y??i.ring.reduce((e,[n,s])=>e+t(n,s),0)/i.ring.length}const Uh=new WeakMap;function Zu(i,t){const e=Uh.get(i);if(e)return e;const n=Xc(i.id+":roof"),s=Math.abs(Io(i.ring)),r=gu.clamp(i.h,3.2,42),o=n(),a=(i.party?.length??0)>1,l=i.modern&&o<.42?"flat":s<62||o>.84?"mono":(a?o<.3:o<.62)?"hip":"gable",{planes:c,rise:h}=gl(i.ring,l,i.y===void 0?.27+n()*.11:.31,n),u=i.ring.map(([p,v])=>t(p,v)),f=Math.max(e2(i,t)+r-h,Math.max(...u)+2.3),d={bottom:Math.min(...u)-1.2,eave:f,top:f+h,kind:l,planes:c};return Uh.set(i,d),d}function n2(i,t){return Zu(i,t).top+.95}const oo=()=>({positions:[],colors:[],uv:[]});function gr(i,[t,e,n],s,r,o){const a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=(a[1]*l[2]-a[2]*l[1])*r[0]+(a[2]*l[0]-a[0]*l[2])*r[1]+(a[0]*l[1]-a[1]*l[0])*r[2];i.positions.push(...t,...c<0?[...n,...e]:[...e,...n]);for(let h=0;h<3;h++)i.colors.push(s.r,s.g,s.b);o&&i.uv.push(...o[0],...c<0?[...o[2],...o[1]]:[...o[1],...o[2]])}function Ln(i,t,e,n,s,r,o){gr(i,[t,e,n],r,o),gr(i,[t,n,s],r,o)}const Do=[0,1,0],i2=[0,-1,0];function Nh(i,[t,e,n],[s,r,o],a,l){const c=Math.cos(a),h=Math.sin(a),u=(d,p,v)=>[t+d*s*c-p*o*h,e+v*r,n+d*s*h+p*o*c],f=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];f.forEach(([d,p],v)=>{const[g,m]=f[(v+1)%4],M=u((d+g)/2,(p+m)/2,0);Ln(i,u(d,p,0),u(g,m,0),u(g,m,1),u(d,p,1),l,[M[0]-t,0,M[2]-n])}),Ln(i,u(-.5,-.5,1),u(.5,-.5,1),u(.5,.5,1),u(-.5,.5,1),l,Do)}const ao=4.8;function Fh([i,t],[e,n]){const s=Math.hypot(e,n);return s<.001?[i/ao,t/ao]:[(i*n-t*e)/s/ao,(i*e+t*n)/s*Math.hypot(1,s)/ao]}function s2(i,t,e){const n=(Math.sign(Io(i))||1)*(t?-1:1);return i.map((s,r)=>{const o=i[(r+1)%i.length],a=Math.hypot(o[0]-s[0],o[1]-s[1])||1;return{a:s,b:o,normal:[(o[1]-s[1])/a*n,-(o[0]-s[0])/a*n],shared:!t&&e.includes(r)}})}function r2(i,t,e,n,s,r,o){const a=n-r/e,l=n+r/e,c=.78,h=(f,d,p,v,g)=>Ln(i,t(f,p,c),t(d,p,c),t(d,v,c),t(f,v,c),g,o);Ln(i,t(a,s,.02),t(l,s,.02),t(l,s,c),t(a,s,c),Dh,Do),h(a,l,s-.13,s,Dh),h(a,l,s+.86,s+.93,Aa);for(const f of[a,l])Ln(i,t(f,s+.86,0),t(f,s+.86,c),t(f,s+.93,c),t(f,s+.93,0),Aa,[(f===l?1:-1)*-o[2],0,(f===l?1:-1)*o[0]]);const u=Math.max(3,Math.round(r*2/.42));for(let f=0;f<=u;f++){const d=a+(l-a)*f/u;h(d-.018/e,d+.018/e,s,s+.88,Aa)}}function o2(i,t,e,n=!1){const s=new Map;for(const c of t){if(c.ring.length<3||Math.abs(Io(c.ring))<3||c.h<2)continue;const h=Xc(c.id),u=c.y===void 0?h:Xc(c.id.split(":")[0]),[f,d]=c.ring[0],p=Math.floor(f/250)+10*Math.floor(d/250);s.has(p)||s.set(p,{walls:oo(),roofs:oo(),eaves:oo(),details:oo()});const{walls:v,roofs:g,eaves:m,details:M}=s.get(p),{bottom:y,eave:_,kind:A,planes:E}=Zu(c,e),I=c.holes??[],N=Math.abs(f)<(n?195:378)&&Math.abs(d)<495,S=T=>T[Math.floor(u()*T.length)].clone(),x=S(c.modern||u()<.13?Yv:qv).multiplyScalar(.93+u()*.12),D=S(A==="flat"?Jv:u()<(c.modern?.4:.1)?Kv:$v).multiplyScalar(.93+u()*.12),L=x.clone().lerp(Qv,.72),z=S(t2),X=S(Zv),B=3.15+u()*.35,w=A==="flat"?.8:0,C=Math.floor(h()*8);for(const{plane:T,triangle:P}of vl(c.ring,I,E)){const O=P.map(V=>[V[0],_+ln(T,V),V[1]]);gr(g,O,D,Do,P.map(V=>Fh(V,T)))}for(const[T,P]of[[c.ring,!1],...I.map(O=>[O,!0])]){const O=s2(T,P,c.party??[]);O.forEach(({a:V,b:$,normal:ot,shared:vt},_t)=>{const j=Math.hypot($[0]-V[0],$[1]-V[1]);if(j<.02)return;const st=[ot[0],0,ot[1]],bt=H=>[V[0]+($[0]-V[0])*H,V[1]+($[1]-V[1])*H],J=(H,et,U=0)=>{const[Y,Q]=bt(H);return[Y+ot[0]*U,et,Q+ot[1]*U]},nt=Ju(V,$,E),ft=nt.map(H=>_+Os(E,bt(H))+w),gt=Math.min(...ft),k=vt||j<2;for(let H=1;H<nt.length;H++)Math.max(ft[H-1],ft[H])<gt+.02||Ln(M,J(nt[H-1],gt),J(nt[H],gt),J(nt[H],ft[H]),J(nt[H-1],ft[H-1]),vt?L:x,st);if(k)Ln(M,J(0,y),J(1,y),J(1,gt),J(0,gt),vt?L:x,st);else{const H=Math.max(1,Math.round(j/(c.modern?3.9:3.3))),et=Math.floor(h()*8),U=Math.min(e(...V),e(...$),e(...bt(.5)))-1.2,Y=(R,b)=>[(et+R*H)/8,1-(C+(gt-w-b)/B)/8],Q=[[0,U],[1,U],[1,gt],[0,gt]];for(const R of[[0,1,2],[0,2,3]]){gr(v,R.map(b=>J(...Q[b])),x,st,R.map(b=>Y(...Q[b])));for(let b=1;b<=3;b++)if(v.positions.at(-3*b+1)<gt-.01)for(let G=1;G<=3;G++)v.colors[v.colors.length-3*b+3-G]*=.76}if(N&&!P){const R=(Math.floor(h()*H)+.5)/H,b=Math.min(.75,j/H*.3)/j,G=e(...bt(R))-.3;if(Ln(M,J(R-b,G,.06),J(R+b,G,.06),J(R+b,G+2.75,.06),J(R-b,G+2.75,.06),h()<.5?jv:X,st),j>2.6)for(let Z=0;Z<9;Z++){const tt=gt-w-(Z+1)*B+B*.1;if(tt<G+2.9)break;for(let q=0;q<H;q++)!Ku((et+q)%8,(C+Z)%8)||h()<.22||r2(M,J,j,(q+.5)/H,tt,Math.min(.95,j/H*.42),st)}h()<.35&&Ln(M,J(.12/j,U,.1),J(.24/j,U,.1),J(.24/j,gt,.1),J(.12/j,gt,.1),z,st)}}if(vt||A==="flat")return;const ct=P?.25:.42,at=(H,et)=>{const U=1+ot[0]*et.normal[0]+ot[1]*et.normal[1],Y=et.shared||U<.45?[ot[0],ot[1]]:[(ot[0]+et.normal[0])/U,(ot[1]+et.normal[1])/U];return[H[0]+Y[0]*ct,H[1]+Y[1]*ct]},lt=nt.map(bt),ht=lt.map(([H,et])=>[H+ot[0]*ct,et+ot[1]*ct]);ht[0]=at(V,O[(_t+O.length-1)%O.length]),ht[ht.length-1]=at($,O[(_t+1)%O.length]);for(let H=1;H<nt.length;H++){const et=Xv(E,bt((nt[H-1]+nt[H])/2)),U=.03,Y=(R,b=0)=>[R[0],_+ln(et,R)+U-b,R[1]],Q=[lt[H-1],lt[H],ht[H],ht[H-1]];for(const R of[[0,1,2],[0,2,3]])gr(m,R.map(b=>Y(Q[b])),D,Do,R.map(b=>Fh(Q[b],et)));Ln(M,Y(ht[H-1]),Y(ht[H]),Y(ht[H],.17),Y(ht[H-1],.17),z,st),Ln(M,Y(ht[H-1],.17),Y(ht[H],.17),Y(lt[H],.17),Y(lt[H-1],.17),z,i2)}})}if(A!=="flat"&&Math.abs(Io(c.ring))>55&&h()<.5){const T=c.ring.reduce((V,$)=>V+$[0],0)/c.ring.length+h()*2-1,P=c.ring.reduce((V,$)=>V+$[1],0)/c.ring.length+h()*2-1,O=Os(E,[T,P]);if(O>.5){const V=Math.atan2(E[0][1],E[0][0]);Nh(M,[T,_+O-.3,P],[.55,1.05,.42],V,x),Nh(M,[T,_+O+.75,P],[.7,.12,.56],V,D)}}}const r=(c,h)=>Ui(new Bn({vertexColors:!0,side:on,map:c}),h),o=r(ki("plaster"),"plaster"),a=r(ki("roof"),"tiles"),l=r(null,"plaster");for(const{walls:c,roofs:h,eaves:u,details:f}of s.values()){const d=h.positions.length/3;for(const p of["positions","colors","uv"])for(const v of u[p])h[p].push(v);for(const[p,v,g]of[["Facciate",c,o],["Tetti",h,a],["Dettagli",f,l]]){if(!v.positions.length)continue;const m=new ye;m.setAttribute("position",new $t(v.positions,3)),m.setAttribute("color",new $t(v.colors,3)),v.uv.length&&m.setAttribute("uv",new $t(v.uv,2)),m.computeVertexNormals(),p==="Tetti"&&(m.userData.covered=d);const M=new Ie(m,g);M.name=p,M.castShadow=p!=="Dettagli",M.receiveShadow=!0,i.add(M)}}}const a2=()=>({positions:[],colors:[],indices:[]});function In(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function di(i,t,e){const n=In(i,t[0],e),s=In(i,t[1],e),r=In(i,t[2],e),o=In(i,t[3],e);i.indices.push(n,s,o,s,r,o)}function Cn(i,t,e,n,s,r){const o=new W(...t),l=new W(...e).sub(o),c=l.length();if(c<.001)return;l.normalize();let h=new W(-l.z,0,l.x);h.lengthSq()<1e-8&&h.set(0,0,1),h.normalize();const u=h.clone().cross(l).normalize(),f=o.addScaledVector(l,c*.5),d=l.multiplyScalar(c*.5),p=u.multiplyScalar(s*.5),v=h.multiplyScalar(n*.5),g=[];for(const[M,y,_]of[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])g.push([f.x+M*d.x+y*p.x+_*v.x,f.y+M*d.y+y*p.y+_*v.y,f.z+M*d.z+y*p.z+_*v.z]);const m=i.positions.length/3;for(const M of g)In(i,M,r);for(const M of[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){const[y,_,A,E]=M.map(I=>m+I);i.indices.push(y,_,E,_,A,E)}}function c2(i){const t=new ye;return t.setAttribute("position",new $t(i.positions,3)),t.setAttribute("color",new $t(i.colors,3)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function vr(i){const t=[0];for(let n=1;n<i.length;n++)t.push(t[n-1]+ml(i[n-1],i[n]));const e=t.at(-1)??0;return{length:e,at(n,s=0){n=Math.max(0,Math.min(e,n));let r=1;for(;r<t.length-1&&t[r]<n;)r++;const o=Math.max(1,r),a=i[o-1],l=i[o],c=Math.max(.001,t[o]-t[o-1]),h=(n-t[o-1])/c,u=(l[0]-a[0])/c,f=(l[1]-a[1])/c;return{x:a[0]+(l[0]-a[0])*h-f*s,z:a[1]+(l[1]-a[1])*h+u*s,tx:u,tz:f}}}}function ju(i,t,e,n=0){const s=Array.from({length:21},(l,c)=>c/20-.5),r=l=>Math.max(...s.map(c=>{const h=i.at(l,c*n);return t(h.x,h.z)})),o=r(0)+.3,a=r(i.length)+.3;return l=>Math.max(o+(a-o)*l/i.length,r(l)+.3)}function re(i,t,e,n){const s=i.at(t,e);return[s.x,n,s.z]}function Qu(i,t,e,n,s,r,o=.68){const a=ju(t,e,n,s),l=Math.ceil(t.length/1);for(let c=0;c<l;c++){const h=t.length*c/l,u=t.length*(c+1)/l,f=re(t,h,-s/2,a(h)),d=re(t,h,s/2,a(h)),p=re(t,u,-s/2,a(u)),v=re(t,u,s/2,a(u)),g=[f[0],f[1]-o,f[2]],m=[d[0],d[1]-o,d[2]],M=[p[0],p[1]-o,p[2]],y=[v[0],v[1]-o,v[2]];di(i,[f,d,v,p],r),di(i,[f,p,M,g],r),di(i,[v,d,m,y],r),di(i,[g,M,y,m],r)}return a}function tf(i,t,e,n,s,r,o,a,l=16){const c=t.at(e),h=[],u=[];let f=0;for(let m=0;m<l;m++){const M=2*Math.PI*m/l,y=Math.cos(M)*r,_=Math.sin(M)*o,A=c.x+c.tx*y-c.tz*_,E=c.z+c.tz*y+c.tx*_,I=n(A,E);h.push([A,I,E]),u.push([A,s,E]),f+=I}f/=l,s=Math.max(s,...h.map(m=>m[1]))+.12;const d=[c.x,f,c.z],p=[c.x,s,c.z],v=a.clone().multiplyScalar(1.055),g=a.clone().multiplyScalar(.9);for(let m=0;m<l;m++){const M=(m+1)%l,y=m%3===0?v:m%4===0?g:a;di(i,[h[m],h[M],u[M],u[m]],y);const _=In(i,d,a),A=In(i,h[m],a),E=In(i,h[M],a);i.indices.push(_,A,E);const I=In(i,p,v),N=In(i,u[m],v),S=In(i,u[M],v);i.indices.push(I,S,N)}return s}function l2(i,t){const e=Math.max(2,Math.ceil(i.length/5)),n=[],s=[];for(let r=0;r<=e;r++){const o=i.at(i.length*r/e,-t);n.push([o.x,o.z]);const a=i.at(i.length*r/e,t);s.push([a.x,a.z])}return[...n,...s.reverse()]}function ef(i,t,e,n,s,r){let o=-1/0;const a=ju(i,t,e,n),l=Math.ceil(i.length/.5);for(let c=0;c<=l;c++)o=Math.max(o,a(i.length*c/l));return{ring:l2(i,s/2+.65),top:o+r}}function h2(i,t,e,n){const s=vr(t),r=Math.max(4.1,e+1),o=Qu(i,s,n,t,r,new Ot("#66584b")),a=new Ot("#b5b0a6"),l=new Ot("#7b5442"),c=[new Ot("#8d7263"),new Ot("#a09283"),new Ot("#774f3e")],h=new Ot("#645142"),u=new Ot("#3f4444"),f=new Ot("#aaa69a"),d=r/2-.18,p=s.length;for(let _=0;_<p;_+=.72){const A=o(_)+.13;Cn(i,re(s,_,-d,A),re(s,_,d,A),.14,.12,h)}for(const _ of[-.71,.71])Cn(i,re(s,0,_,o(0)+.23),re(s,p,_,o(p)+.23),.12,.22,u);const v=Math.round(p/1.7),g=p/v,m=2.2,M=-.62,y=1.72;for(const _ of[-m,m])for(let A=0;A<=v;A++){const E=A*g,I=E+g,N=o(E),S=o(I);(A%5===0||A===v)&&Cn(i,re(s,E,_,N+M),re(s,E,_,N+y),.2,.3,a),A!==v&&(Cn(i,re(s,E,_,N+M),re(s,I,_,S+M),.32,.26,l),Cn(i,re(s,E,_,N+y),re(s,I,_,S+y),.34,.36,a),Cn(i,re(s,E,_,N+M),re(s,I,_,S+y),.08,.15,c[A%3]),Cn(i,re(s,E,_,N+y),re(s,I,_,S+M),.08,.15,c[(A+1)%3]))}for(const _ of[s.length/3,2*s.length/3]){const A=o(_)-.58;tf(i,s,_,n,A,3,2.25,f,20),Cn(i,re(s,_,-2.35,A+.03),re(s,_,2.35,A+.03),4.8,.32,new Ot("#969187"))}return ef(s,n,t,r,r,y+.4)}function Oh(i,t,e,n,s){const r=vr(t),o=Qu(i,r,n,t,e,new Ot("#9c988e")),a=new Ot("#b9b1a2"),l=new Ot("#cec4b3"),c=new Ot("#918a7f"),h=.68,u=e*.48,f=[];for(let d=0;d<=s;d++){const p=r.length*d/s;if(d===0||d===s)f.push(o(p)-.78);else{const v=tf(i,r,p,n,o(p)-1,Math.min(3.1,r.length/s*.13),e*.38+.25,a,18);f.push(v-.82)}}for(let d=0;d<s;d++){const p=r.length*d/s,v=r.length*(d+1)/s,g=Math.ceil((v-p)/1.9),m=f[d],M=f[d+1];let _=Math.min(3.7,(v-p)*.12);for(const I of[.2,.35,.5,.65,.8]){const N=p+(v-p)*I,S=m+(M-m)*I,x=Math.sin(Math.PI*I);_=Math.min(_,(o(N)-1.15-S)/x)}_=Math.max(.35,_);const A=I=>m+(M-m)*(I-p)/(v-p)+_*Math.sin(Math.PI*(I-p)/(v-p)),E=I=>A(I)+1;for(let I=0;I<g;I++){const N=p+(v-p)*I/g,S=p+(v-p)*(I+1)/g;for(const T of[-1,1]){const P=T*u,O=re(r,N,P,A(N)),V=re(r,S,P,A(S)),$=re(r,N,P,E(N)),ot=re(r,S,P,E(S)),vt=re(r,N,P,o(N)-h),_t=re(r,S,P,o(S)-h);di(i,[O,V,ot,$],I%4===0?l:a),o(N)-h>E(N)+.03&&o(S)-h>E(S)+.03&&di(i,[$,ot,_t,vt],I%3===0?c:a)}const x=re(r,N,-u,E(N)),D=re(r,N,u,E(N)),L=re(r,S,-u,E(S)),z=re(r,S,u,E(S)),X=re(r,N,-u,A(N)),B=re(r,N,u,A(N)),w=re(r,S,-u,A(S)),C=re(r,S,u,A(S));di(i,[x,D,z,L],l),di(i,[w,C,B,X],c)}}for(const d of[-1,1]){const p=d*(e/2-.22),v=g=>o(g)+.72;Cn(i,re(r,0,p,o(0)+.24),re(r,r.length,p,o(r.length)+.24),.45,.42,c),Cn(i,re(r,0,p,v(0)),re(r,r.length,p,v(r.length)),.34,.32,l);for(let g=0;g<=r.length;g+=3.8){const m=o(g);Cn(i,re(r,g,p,m+.32),re(r,g,p,m+.72),.3,.55,a)}}return ef(r,n,t,e,e,1.35)}function u2(i,t,e,n,s,r,o){const a=e[0],l=e[e.length-1],c=ml(a,l);if(c<3)return;const h=s==="narrow_gauge"||s==="rail",u=(l[0]-a[0])/c,f=(l[1]-a[1])/c,d=(S,x)=>[a[0]+S*u-x*f,a[1]+S*f+x*u];let p=Math.max(o(...a),o(...l))+.35;for(let S=1;S<c;S+=1.8)for(const x of[-1,0,1])p=Math.max(p,o(...d(S,x*n*.5))+.28);const v=Math.max(1,Math.round(c/29)),g=c/v,m=(S,x,D)=>{const[L,z]=d(S,x);return[L,p+D,z]};function M(S,x,D,L,z){const X=new W(...S),B=new W(...x),w=B.clone().sub(X),C=w.length();if(C<.001)return;w.normalize();const T=Math.abs(w.y)>.999?new W(0,0,1):w.clone().cross(new W(0,1,0)).normalize(),P=T.clone().cross(w),O=new Gt().makeBasis(w.multiplyScalar(C),P.multiplyScalar(L),T.multiplyScalar(D));O.setPosition(X.lerp(B,.5)),i.push([O,z])}const y=(S,x,D,L,z,X,B)=>M(m(S,D,L),m(x,D,L),z,X,B),_=(S,x,D,L,z,X,B)=>y(S-X/2,S+X/2,x,(D+L)/2,z,L-D,B),A=10260609,E=12891293,I=5261890,N=8932145;y(0,c,0,-.55,n,1.05,h?I:A),y(0,c,0,0,n-.2,.09,h?6311488:8486521);for(let S=0;S<=v;S++){const x=S*g,D=Math.min(o(...d(x,0)),o(...d(x,-n*.5)),o(...d(x,n*.5)))-p-3;if(_(x,0,D,-.9,n*.87,2,A),_(x,0,-1.7,-.85,n+1,3.3,E),!(S===v||h||g<13))for(const L of[-1,1])for(let z=0;z<12;z++){const X=B=>m(x+g*B/12,L*n*.385,-1.15-3*(2*B/12-1)**2);M(X(z),X(z+1),1.1,.94,E)}}for(const S of[-1,1])if(h)y(0,c,S*.475,.17,.1,.17,3156518),y(0,c,S*n*.47,.49,.11,.15,N);else{const x=S*(n/2-.16),D=n>6?1.18:.43;y(0,c,S*(n-D)/2,.115,D,.23,E),y(0,c,S*n/2,-.55,.25,.49,E);for(const L of[.65,1.21])y(0,c,x,L,.1,.1,I);for(let L=0;L<c;L+=2.2)_(L,x,.2,1.26,.105,.115,I);if(n>7)for(let L=6;L<c-3;L+=20)_(L,x,.18,4.8,.135,.145,I),_(L,x,.19,1.14,.28,.28,I),M(m(L,x,4.74),m(L,x-S*.8,5.15),.13,.14,I),_(L,x-S*.81,4.93,5.19,.51,.5,16245943),_(L,x-S*.81,5.19,5.28,.6,.55,I)}if(h)for(let S=.5;S<c;S+=.9)M(m(S,-.9,.09),m(S,.9,.09),.2,.11,10255711);else if(n>=7)for(let S=2;S<c-3;S+=6)y(S,S+3,0,.056,.14,.026,15194296);for(const S of[-1,1]){const x=S<0?0:c,D=Math.min(28,Math.max(3,(p-(S<0?o(...a):o(...l)))*2.3)),[L,z]=d(x+S*D,0),X=o(L,z)-p;M(m(x,0,-.37),m(x+S*D,0,X-.33),n,.76,h?I:9538434),t.push({ring:[d(x,-n/2),d(x,n/2),d(x+S*D,n/2),d(x+S*D,-n/2)],top:p+Math.max(0,X)})}t.push({ring:[d(0,-n/2-.5),d(0,n/2+.5),d(c,n/2+.5),d(c,-n/2-.5)],top:p+1.28})}function f2(i,t,e){const n=[],s=[],r=a2();for(const{p:o,w:a,kind:l,id:c}of t)if(!(o.length<2))if(c===112628063){if(vr(o).length<3)continue;s.push(h2(r,o,a,e))}else if(c===36913600){if(vr(o).length<3)continue;s.push(Oh(r,o,a,e,4))}else if(c===120661967){if(vr(o).length<3)continue;s.push(Oh(r,o,a,e,2))}else u2(n,s,o,a,l,c,e);if(r.indices.length){const o=new Ie(c2(r),new Bn({vertexColors:!0,side:on}));o.castShadow=o.receiveShadow=!0,i.add(o)}if(n.length){const o=new Au(new ke,new Bn,n.length),a=new Ot;n.forEach(([l,c],h)=>{o.setMatrixAt(h,l),o.setColorAt(h,a.setHex(c))}),o.castShadow=o.receiveShadow=!0,i.add(o)}return s}const d2=()=>({positions:[],colors:[],indices:[],uv:[]});function p2(i){let t=(i^2654435769)>>>0;return()=>(t=Math.imul(t^t>>>16,569420461),t=Math.imul(t^t>>>15,1935289751),t^=t>>>15,(t>>>0)/4294967296)}function m2(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return Math.abs(t)*.5}function cr(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function g2(i,t,e){const n=cr(i,t[0],e),s=cr(i,t[1],e),r=cr(i,t[2],e),o=cr(i,t[3],e);i.indices.push(n,s,o,s,r,o)}const Bh=["#ebe6dc","#e2dbcd","#f0ece4","#d9d3c7","#efe6d2","#d6d5d0","#e6cfae","#e3c39a","#dfb9a0","#eadcc6","#cfcac0","#f3efe8","#d9c2a0","#ead6a8","#cf9f82","#e4ddd0","#dedbd4","#c9b7a2"].map(i=>new Ot(i)),v2=["#b9b7b1","#c9c7c1","#d8d6d0","#c4bcae","#aaa9a5","#dcdad6","#cfc6b8"].map(i=>new Ot(i)),_2=["#b8755a","#c08469","#a96c55","#c79378","#b98a73"].map(i=>new Ot(i));function x2(i,t,e,n,s){const r=t.map(([p,v])=>n(p,v));if(r.some(p=>!Number.isFinite(p)))return;const o=Math.max(4,Math.min(38,e)),a=r.reduce((p,v)=>p+v,0)/r.length+o,l=Bh[Math.floor(s()*Bh.length)].clone().multiplyScalar(.94+s()*.12),c=s()<(e<14?.62:.3)?_2:v2,h=c[Math.floor(s()*c.length)].clone().multiplyScalar(.94+s()*.12),u=Math.min(...r)-1.4;for(let p=0;p<t.length;p++){const v=t[p],g=t[(p+1)%t.length],m=g[0]-v[0],M=g[1]-v[1],y=Math.hypot(m,M);if(y<.2)continue;g2(i,[[v[0],u,v[1]],[g[0],u,g[1]],[g[0],a,g[1]],[v[0],a,v[1]]],l);const _=y>2?Math.max(1,Math.round(y/3.5))/8:0,A=Math.max(1,Math.round((a-u)/3.35))/8;i.uv.push(0,0,_,0,_,A,0,A)}const f=t.map(([p,v])=>new Et(p,v)),d=i.positions.length/3;for(const[p,v]of t)cr(i,[p,a,v],h),i.uv.push(0,0);for(const p of Qe.triangulateShape(f,[]))i.indices.push(d+p[0],d+p[1],d+p[2])}function M2(i){const t=new ye;return t.setAttribute("position",new $t(i.positions,3)),t.setAttribute("color",new $t(i.colors,3)),t.setAttribute("uv",new $t(i.uv,2)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function y2(i,t,e){const n=new Map;for(let r=0;r<t.length;r++){const[o,a]=t[r];if(o.length<3||!Number.isFinite(a)||a<3)continue;const l=o.length>3&&o[0][0]===o.at(-1)[0]&&o[0][1]===o.at(-1)[1]?o.slice(0,-1):o;if(l.length<3||m2(l)<4)continue;const c=l.reduce((d,p)=>d+p[0],0)/l.length,h=l.reduce((d,p)=>d+p[1],0)/l.length;if(Math.hypot(c,h)>3200)continue;const u=`${Math.floor(c/1e3)},${Math.floor(h/1e3)}`;let f=n.get(u);f||n.set(u,f=d2()),x2(f,l,a,e,p2(r+1))}const s=new Bn({vertexColors:!0,map:ki("modern"),side:on});for(const r of n.values()){if(!r.indices.length)continue;const o=new Ie(M2(r),s);o.castShadow=!1,o.receiveShadow=!0,i.add(o)}}const S2=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),pi=90,Ai=[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]];function Ao(i){const t=He(i,0,pi);let e=0;for(;e<Ai.length-2&&t>Ai[e+1][0];)e++;const n=Ai[Math.max(e-1,0)],s=Ai[e],r=Ai[e+1],o=Ai[Math.min(e+2,Ai.length-1)],a=r[0]-s[0],l=(t-s[0])/a,c=h=>{const u=e===0?0:a*(r[h]-n[h])/(r[0]-n[0]),f=e===Ai.length-2?0:a*(o[h]-s[h])/(o[0]-s[0]);return Fn(s[h],r[h],l*l*(3-2*l))+u*l*(1-l)**2-f*l*l*(1-l)};return{x:c(1),y:c(2),z:c(3),heading:c(4),pitch:c(5)}}function zh(i,t,e,n){let s=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){const[a,l]=e[o],[c,h]=e[r];l>t!=h>t&&i<(c-a)*(t-l)/(h-l)+a&&(s=!s);const u=c-a,f=h-l,d=He(((i-a)*u+(t-l)*f)/(u*u+f*f||1));if((i-a-d*u)**2+(t-l-d*f)**2<n**2)return n>0}return s}function b2(i){const t=new Map,e=n=>Math.floor(n/32);for(const n of i){const s=n.ring.map(o=>o[0]),r=n.ring.map(o=>o[1]);for(let o=e(Math.min(...s)-2);o<=e(Math.max(...s)+2);o++)for(let a=e(Math.min(...r)-2);a<=e(Math.max(...r)+2);a++){const l=o+128*a;t.has(l)||t.set(l,[]),t.get(l).push(n)}}return(n,s)=>{let r=-1/0;const o=t.get(e(n)+128*e(s));if(o)for(const{ring:a,top:l,holes:c}of o)l>r&&zh(n,s,a,1.3)&&!c?.some(h=>zh(n,s,h,-1.3))&&(r=l);return r}}class E2{pose=Ao(0);speed=0;elapsed=null;completed=!1;warning="";vx=0;vy=0;vz=0;floor;obstacle;constructor(t,e){this.floor=t,this.obstacle=b2(e)}reset(t=0){this.pose=typeof t=="number"?Ao(t):{...t};const e=this.pose;e.y=Math.max(e.y,this.floor(e.x,e.z)+3,this.obstacle(e.x,e.z)+2),this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}look(t,e){this.elapsed=null,this.pose.heading+=t,this.pose.pitch=He(this.pose.pitch+e,-88,75)}step(t,e){if(this.warning="",this.completed=!1,(e.forward||e.right||e.climb||e.turn||e.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(pi,this.elapsed+t);const u=Ao(this.elapsed);u.y=Math.max(u.y,this.floor(u.x,u.z)+3,this.obstacle(u.x,u.z)+2),this.speed=Math.hypot(u.x-this.pose.x,u.z-this.pose.z,u.y-this.pose.y)/t,this.pose=u,this.elapsed>=pi&&(this.completed=!0,this.elapsed=null);return}this.look(e.turn*t*78,e.tilt*t*57);const n=this.pose,s=n.heading*Pr,r=(e.boost?35:18)/Math.max(1,Math.hypot(e.forward,e.right)),o=r*(e.forward*Math.sin(s)+e.right*Math.cos(s)),a=r*(-e.forward*Math.cos(s)+e.right*Math.sin(s)),l=1-Math.exp(-t*5.6);this.vx=Fn(this.vx,o,l),this.vz=Fn(this.vz,a,l),this.vy=Fn(this.vy,e.climb*(e.boost?21:11),l);const c=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),h=t/c;for(let u=0;u<c;u++){let f=n.x+this.vx*h,d=n.z+this.vz*h;Math.abs(f)>500&&(this.warning="Limite dell’area di volo",this.vx=0),Math.abs(d)>500&&(this.warning="Limite dell’area di volo",this.vz=0),f=He(f,-500,500),d=He(d,-500,500);const p=(m,M)=>this.obstacle(m,M)+1.5<=n.y+.001;p(f,n.z)?n.x=f:(this.vx=0,this.warning="Ostacolo · Prendi quota"),p(n.x,d)?n.z=d:(this.vz=0,this.warning="Ostacolo · Prendi quota");const v=Math.max(this.floor(n.x,n.z)+2.5,this.obstacle(n.x,n.z)+1.5),g=n.y+this.vy*h;n.y=He(g,v,550),(g<v||g>550)&&(this.vy=0,e.climb&&(this.warning=g>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function w2(i,t,e){const n=new Set,s=[{x:0,y:0},{x:0,y:0}],r="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let o;window.addEventListener("keydown",h=>{h.altKey||h.ctrlKey||h.metaKey||e()||!r.includes(h.code)||h.code==="Space"&&h.target instanceof HTMLButtonElement||(h.preventDefault(),n.add(h.code))}),window.addEventListener("keyup",h=>n.delete(h.code));const a=[...document.querySelectorAll(".stick")];function l(){n.clear(),o=void 0,a.forEach((h,u)=>{s[u].x=s[u].y=0,h.querySelector(".knob").style.transform="",delete h.dataset.active})}window.addEventListener("blur",l),a.forEach((h,u)=>{const f=h.querySelector(".knob");function d(p){if(h.dataset.active!==String(p.pointerId))return;const v=h.getBoundingClientRect(),g=v.width*.31,m=p.clientX-v.x-v.width*.5,M=p.clientY-v.y-v.height*.5,y=Math.max(g,Math.hypot(m,M));s[u].x=m/y,s[u].y=M/y,f.style.transform="translate("+m*g/y+"px,"+M*g/y+"px)"}h.onpointerdown=p=>{h.dataset.active||e()||(h.dataset.active=String(p.pointerId),h.setPointerCapture(p.pointerId),d(p))},h.onpointermove=d,h.onlostpointercapture=h.onpointercancel=h.onpointerup=p=>{h.dataset.active===String(p.pointerId)&&(delete h.dataset.active,s[u].x=s[u].y=0,f.style.transform="")}});for(const h of[i,...a])h.addEventListener("touchstart",u=>u.preventDefault(),{passive:!1});i.onpointerdown=h=>{o||e()||h.button!==0||(i.setPointerCapture(h.pointerId),o={id:h.pointerId,x:h.clientX,y:h.clientY})},i.onpointermove=h=>{if(e()||!o||o.id!==h.pointerId)return;const u=h.pointerType==="touch"?.21:.145;t.look((h.clientX-o.x)*u,(o.y-h.clientY)*u),o.x=h.clientX,o.y=h.clientY},i.onlostpointercapture=i.onpointerup=i.onpointercancel=h=>{o?.id===h.pointerId&&(o=void 0)},i.addEventListener("wheel",h=>{e()||h.ctrlKey||(h.preventDefault(),t.look(0,-h.deltaY*.052))},{passive:!1});const c=(...h)=>Number(h.some(u=>n.has(u)));return{clear:l,read:()=>e()?S2():{forward:c("KeyW")-c("KeyS")-s[0].y,right:c("KeyD")-c("KeyA")+s[0].x,climb:c("KeyE","Space")-c("KeyQ","KeyC")-s[1].y,turn:c("ArrowRight")-c("ArrowLeft")+s[1].x,tilt:c("ArrowUp")-c("ArrowDown"),boost:!!c("ShiftLeft","ShiftRight")}}}const qc=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],_l=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}];function T2(i){const t=_l.find(e=>Math.hypot(i.x-e.x,i.z-e.z)<85);return t?t.name:Math.hypot(i.x-30,i.z+344)<175?"Confluenza":Math.hypot(i.x+77,i.z-346)<174?"Castello":Math.hypot(i.x-130,i.z-71)<125?"Piazza Duomo":"Centro storico"}function A2(i,t,e){const n=document.createElement("canvas");n.width=n.height=2e3;const s=n.getContext("2d");s.fillStyle="#243b41",s.fillRect(0,0,2e3,2e3),s.translate(1e3,1e3),s.scale(1.25,1.25);function r(o){s.beginPath();for(const[a,l]of o)s.lineTo(a,l)}s.fillStyle="#294a44";for(const[o,a]of i.trees)s.beginPath(),s.arc(o,a,10,0,Math.PI*2),s.fill();s.fillStyle="#435660";for(const o of[...t.map(a=>a.ring),...e.map(([a])=>a)])Math.max(Math.abs(o[0][0]),Math.abs(o[0][1]))>850||(r(o),s.fill());s.lineCap="round",s.lineJoin="round";for(const{p:o,w:a}of i.rivers)r(o),s.strokeStyle="#52a7b6",s.lineWidth=a+4,s.stroke();for(const[o,a]of i.roads)r(o),s.strokeStyle=a>=6?"#91a1a1":"#6d8184",s.lineWidth=a*.85+1.15,s.stroke();s.strokeStyle="#ffda65",s.lineWidth=3.6,s.setLineDash([6,9]),s.beginPath();for(let o=0;o<=pi;o++){const a=Ao(o);s.lineTo(a.x,a.z)}return s.stroke(),(o,a,l=!1)=>{const c=o.getContext("2d"),h=o.width,u=o.height,f=h/(l?1120:544),d=l?0:He(a.x,-480,480),p=l?0:He(a.z+24,-480,480);c.save(),c.translate(h/2-d*f,u/2-p*f),c.scale(f,f),c.drawImage(n,-800,-800,1600,1600),l&&(c.lineWidth=2,c.strokeStyle="#a1b5b69a",c.strokeRect(-500,-500,1e3,1e3));for(const{x:g,z:m,label:[M,y,_,A]}of[...qc,..._l])c.beginPath(),c.arc(g,m,l?10:8,0,Math.PI*2),c.fillStyle="#ffcf54",c.fill(),c.lineWidth=l?4:3,c.strokeStyle="#192e36",c.stroke(),l&&(c.font="800 38px Manrope",c.textAlign=A??"center",c.strokeStyle="#16252f",c.lineWidth=8,c.strokeText(M,g+y,m+_),c.fillStyle="#fff",c.fillText(M,g+y,m+_));c.translate(a.x,a.z),c.rotate(a.heading*Pr);const v=c.createRadialGradient(0,0,1,0,0,112);v.addColorStop(0,"#ffdc76a6"),v.addColorStop(1,"#ffdc7600"),c.fillStyle=v,c.beginPath(),c.moveTo(0,0),c.arc(0,0,112,-2.16,-.98),c.fill(),c.beginPath(),c.moveTo(0,-24),c.lineTo(17,17),c.lineTo(0,9),c.lineTo(-17,17),c.closePath(),c.fillStyle="#ffcb40",c.strokeStyle="#fff",c.lineWidth=4,c.shadowColor="#12212b",c.shadowBlur=6,c.fill(),c.stroke(),c.restore()}}const ce=i=>document.getElementById(i),Ra=i=>'<svg><use href="#i-'+i+'"/></svg>',R2=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0");function ui(i,t){const e=ce(i);e.textContent!==t&&(e.textContent=t)}function C2(i){const t=(i%360+360)%360,e=["N","NE","E","SE","S","SO","O","NO"],n=ce("compass").getContext("2d");n.clearRect(0,0,720,104),n.textAlign="center",n.font="bold 25px Plex, monospace";for(let s=Math.floor((t-56)/5)*5;s<=t+56;s+=5){const r=360+(s-t)*6.8;n.fillStyle=s%90===0?"#ffda6f":"#fff",s%45===0&&n.fillText(e[(s/45+8)%8],r,27);const o=s%15===0;n.fillRect(r-1,39,o?3:2,o?15:8)}ui("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const P2=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera","Maiusc"],["Ritorna al punto di partenza","R"],["Mappa e punti di partenza","M"],["Etichette dei luoghi","L"],["Volo guidato","G"],["Pausa","P"]],L2="<p>Muovi la leva sinistra per volare. Con la destra sali, scendi e ruoti. Trascina un dito sul paesaggio per orientare la visuale.</p><p>Rilascia le leve per fermarti in aria. Tocca la mappa per cambiare punto di partenza o la casa per tornare alla confluenza.</p>",I2="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera. Rilascia i comandi per restare in volo stazionario.</p>"+P2.map(([i,t])=>'<div class="line"><span>'+i+"</span><span>"+t.split(" ").map(e=>"<kbd>"+e+"</kbd>").join("")+"</span></div>").join(""),D2=`
  <p>Prima area esplorabile di 1 km² intorno al centro storico di Cosenza. Quote in metri sopra il suolo, edifici e monumenti ricostruiti con altezze stimate.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo riproiettato, ricampionato e adattato agli alvei. Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function U2(i,t,e,n,s){const r=ce("panel"),o=ce("hud"),a=ce("rotate"),l=w2(ce("view"),i,()=>r.open||a.open),c=A2(e,n,s),h=ce("map");let u=!0,f=!1,d=-1/0,p=-1/0,v=null;const g=qc.map((S,x)=>{const D=document.createElement("button");D.className=x===0?"mark river":"mark",D.innerHTML="<span>"+S.name+"<em></em></span>",D.title="Vai a "+S.name,D.onclick=()=>m(S.t),ce("marks").append(D);const L=new W(S.x,i.floor(S.x,S.z)+S.lift,S.z);return{button:D,distance:D.querySelector("em"),target:L,width:[152,110,239][x],river:x===0}});function m(S=0){l.clear(),v=null,i.reset(S),r.open&&r.close(),p=d=-1/0}function M(){l.clear(),v=null,i.elapsed===null?(m(),i.elapsed=0):i.elapsed=null}function y(){m(),i.elapsed=0,v=[],d=-1/0}function _(){u=!u,ce("pins").setAttribute("aria-pressed",String(u)),ce("marks").hidden=!u}async function A(){document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()}document.addEventListener("fullscreenchange",()=>{ce("full").innerHTML=Ra(document.fullscreenElement?"small":"full")}),document.fullscreenEnabled||(ce("full").hidden=!0);function E(S){l.clear(),ui("title",{pause:"Volo in pausa",help:"Comandi di volo",map:"Punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"}[S]);const D=ce("content");r.classList.toggle("atlas",S==="map"),D.replaceChildren();const L=(z,X,B,w="")=>{const C=document.createElement("button");C.className="link",C.innerHTML=Ra(z)+X+"<small>"+w+"</small>",C.onclick=B,D.appendChild(C)};if(S==="pause")L("home","Torna alla partenza",()=>m(),"R"),L("map","Mappa e punti di partenza",()=>E("map"),"M"),L("keys","Comandi di volo",()=>E("help"),"?"),L("speed","Prova prestazioni",y,pi+" s"),L("info","Fonti e crediti",()=>E("info"));else if(S==="results"&&v?.length){v.sort((T,P)=>T-P);const z=v,X=T=>z[Math.ceil(T*z.length)-1],B=T=>T.toFixed(1).replace(".",","),w=ce("view"),C=(T,P)=>'<div class="line"><span>'+T+"</span><strong>"+P+"</strong></div>";D.innerHTML=C("FPS mediani",B(1e3/X(.5)))+C("Tempo per fotogramma · p95",B(X(.95))+" ms")+C("Fotogrammi oltre 100 ms",String(z.filter(T=>T>100).length))+C("Risoluzione",w.width+" × "+w.height)+"<p>"+z.length+" fotogrammi in "+pi+" secondi di volo. Il 95% ha richiesto al massimo "+B(X(.95))+" ms.</p>",L("speed","Ripeti la prova",y,pi+" s")}else if(S==="map"){D.innerHTML='<canvas id="atlas" width="880" height="880"></canvas>',c(ce("atlas"),i.pose,!0);for(const{t:z,name:X}of qc)L("goto",X,()=>m(z),"↗");for(const{pose:z,name:X}of _l)L("goto",X,()=>m(z),"↗");L("goto","Panorama sulla città moderna",()=>m(pi),"↗")}else D.innerHTML=S==="help"?matchMedia("(pointer:coarse)").matches?L2:I2:D2,D.querySelectorAll("a").forEach(z=>{z.target="_blank",z.rel="noopener"});r.open||r.showModal(),r.scrollTop=0}ce("pause").onclick=()=>E("pause"),ce("help").onclick=()=>E("help"),ce("info").onclick=()=>E("info"),ce("mini").onclick=()=>E("map"),ce("pins").onclick=_,ce("full").onclick=A,ce("guide").onclick=M,ce("home").onclick=()=>m(),ce("close").onclick=ce("resume").onclick=()=>r.close(),r.onclick=S=>{S.target===r&&r.close()},r.onclose=()=>{l.clear(),document.activeElement?.blur()},document.addEventListener("pointerup",S=>{S.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",S=>{if(!(a.open||S.altKey||S.ctrlKey||S.metaKey||S.repeat)){if(r.open){(S.code==="KeyP"||S.code==="KeyM"||S.key==="?")&&r.close();return}(S.code==="KeyP"||S.code==="Escape")&&(S.preventDefault(),E("pause")),S.key==="?"&&E("help"),S.code==="KeyM"&&E("map"),S.code==="KeyL"&&_(),S.code==="KeyR"&&m(),S.code==="KeyG"&&M(),S.code==="KeyF"&&A()}});const I=new W;function N(S,x){if(o.hidden)return;v&&(x>0&&v.push(x*1e3),i.elapsed===null&&(i.completed&&E("results"),v=null)),f!==(i.elapsed!==null)&&(f=!f,o.classList.toggle("guiding",f),ui("mode",f?"Volo guidato":"Volo libero"),ce("guide").innerHTML=Ra(f?"stop":"play")+"<span>"+(f?"Interrompi":"Volo guidato")+"</span>",ce("route").hidden=!f);const D=i.pose;if(u){const L=[];for(const{button:z,target:X,distance:B,width:w,river:C}of g){I.copy(X).project(t);const T=(I.x+1)*innerWidth/2,P=(1-I.y)*innerHeight/2,O=t.position.distanceTo(X),V=w*(innerWidth<740?.44:.51);if(z.hidden=I.z>=1||I.z<=-1||T<V+8||T>innerWidth-V-8||P<(innerWidth<620?180:125)||P>innerHeight-(C?140:100)||O<(C?45:109)||f&&P<210&&Math.abs(T-innerWidth/2)<185||L.some(([ot,vt,_t])=>Math.abs(T-ot)<_t+V+10&&Math.abs(P-vt)<47),z.hidden)continue;L.push([T,P,V]),z.style.left=T.toFixed(1)+"px",z.style.top=P.toFixed(1)+"px";const $=Math.round(O)+" m";B.textContent!==$&&(B.textContent=$)}}if(!(S-d<40)){if(d=S,ui("height",String(Math.round(D.y-i.floor(D.x,D.z)))),ui("speed",String(Math.round(i.speed*3.6))),ui("notice",i.warning),C2(D.heading),i.elapsed!==null){const L=i.elapsed;ui("leg",v?"Prova prestazioni":L<16?"Crati e Busento":L<46?"Verso il Duomo":L<75?"Salita al Castello":"Panorama sulla valle"),ui("timer",R2(L)+" / 1:30"),ce("progress").value=L}S-p<95||(p=S,ui("location",T2(D)),c(h,D))}}return{update:N,input:l,paused:()=>r.open}}const de=512;function N2(i){if(typeof document>"u")return null;const t=Mi({rubble:4177,ashlar:9013,banded:2207,cobble:6151}[i]),e=f=>f[Math.floor(t()*f.length)],n=document.createElement("canvas");n.width=n.height=de;const s=n.getContext("2d"),r=(f,d,p,v,g)=>{for(const m of[-de,0,de])for(const M of[-de,0,de])f+m<de&&f+m+p>0&&d+M<de&&d+M+v>0&&g(m,M)},o=(f,d,p,v,g,m,M=.3,y=.35)=>{const _=()=>(t()-.5)*g,A=[[f+_(),d+_()],[f+p/2+_(),d+_()*.5],[f+p+_(),d+_()],[f+p+_()*.5,d+v/2+_()],[f+p+_(),d+v+_()],[f+p/2+_(),d+v+_()*.5],[f+_(),d+v+_()],[f+_()*.5,d+v/2+_()]];r(f-2,d-2,p+4,v+4,(E,I)=>{s.beginPath(),A.forEach(([N,S],x)=>x?s.lineTo(N+E,S+I):s.moveTo(N+E,S+I)),s.closePath(),s.fillStyle=m,s.fill(),s.strokeStyle="rgba(255,247,225,"+M+")",s.lineWidth=1.4,s.beginPath(),s.moveTo(A[0][0]+E,A[0][1]+I+.8),s.lineTo(A[2][0]+E,A[2][1]+I+.8),s.stroke(),s.strokeStyle="rgba(28,22,16,"+y+")",s.beginPath(),s.moveTo(A[6][0]+E,A[6][1]+I-.8),s.lineTo(A[4][0]+E,A[4][1]+I-.8),s.stroke()})},a=(f,d)=>{const p=parseInt(f.slice(1),16);return"rgb("+[p>>16,p>>8&255,p&255].map(g=>Math.max(0,Math.min(255,Math.round(g*d)))).join(",")+")"},l=["#d9d2c3","#ccc5b5","#dfd9ca","#c0baab","#d3ccbc","#e3ddcf","#b6b1a3","#cac0ab","#d6cdb9","#c1b9a8"],c=(f,d,p,v,g)=>{let m=f;for(;m<d-4;){const M=Math.min(d-m,p+t()*(v-p));for(let y=-t()*50;y<de;){const _=16+t()*38,A=t()<.015?"#a8795f":t()<.06?"#9c998f":e(l);o(y+1,m+1+(t()-.5)*3,_-2.2,M-2.2+(t()-.5)*3,3.2,a(A,.93+t()*.14),.2,.3),y+=_}m+=M}};if(s.fillStyle="#9b9383",s.fillRect(0,0,de,de),i==="rubble")c(0,de+8,15,30);else if(i==="banded"){for(let d=0;d<de/128;d++){const p=d*128;c(p,p+84,18,30),s.fillStyle="#cfc2a8",s.fillRect(0,p+84,de,44);for(let v=0;v<4;v++)for(let g=-t()*30;g<de;g+=32+t()*5){const m=29+t()*4;o(g,p+85.5+v*11,m,9,1.6,a(e(["#a8644a","#9a5a42","#b0705a","#8f5440","#b57a62"]),.88+t()*.22),.18,.3)}}for(let d=0;d<30;d++){const p=t()*de,v=t()*de,g=14+t()*34;s.fillStyle="rgba(222,212,190,"+(.12+t()*.16)+")",s.beginPath(),s.ellipse(p,v,g,g*.7,t()*3,0,7),s.fill()}}else if(i==="ashlar"){const f=de/10;for(let d=0;d<10;d++)for(let p=-t()*90;p<de;){const v=78+t()*70,g=e(["#e0d6bf","#d8cdb4","#e4dbc6","#cfc3a8","#dcd1ba","#d3c8af","#ddd3bd"]);o(p+1.2,d*f+1.2,v-2.4,f-2.4,1.3,a(g,.93+t()*.12),.38,.3);for(let m=0;m<14;m++)s.fillStyle="rgba(90,70,45,"+t()*.12+")",s.fillRect(p+t()*v,d*f+t()*f,1+t()*2,1+t()*2);p+=v}}else{s.fillStyle="#8a8272",s.fillRect(0,0,de,de);const f=27;for(let d=0;d<de/f+1;d++)for(let p=0;p<de/f+1;p++){const v=(p+d%2*.5)*f+(t()-.5)*6,g=d*f+(t()-.5)*6,m=10+t()*4,M=8+t()*4,y=t()*3,_=a(e(["#bcb5a6","#aaa294","#cdc5b4","#968f82","#c3b9a5","#a39b8b","#d3cab8"]),.9+t()*.2);r(v-m,g-m,2*m,2*m,(A,E)=>{s.fillStyle=_,s.beginPath(),s.ellipse(v+A,g+E,m,M,y,0,7),s.fill(),s.strokeStyle="rgba(255,248,230,.22)",s.lineWidth=1.3,s.beginPath(),s.ellipse(v+A,g+E-.8,m-1.2,M-1.2,y,3.4,5.6),s.stroke()})}}if(i!=="cobble"){const f=(d,p,v,g)=>r(d,0,p,de,(m,M)=>{const y=t()*de,_=s.createLinearGradient(0,y+M,0,y+M+v);_.addColorStop(0,"rgba(48,38,28,0)"),_.addColorStop(.25,"rgba(48,38,28,"+g+")"),_.addColorStop(1,"rgba(48,38,28,0)"),s.fillStyle=_,s.fillRect(d+m,y+M,p,v)});for(let d=0;d<34;d++)f(t()*de,2+t()*9,60+t()*180,.07+t()*.12);for(let d=0;d<16;d++){const p=t()*de,v=t()*de,g=10+t()*30;s.fillStyle=t()<.5?"rgba(110,118,84,.07)":"rgba(236,228,206,.08)",s.beginPath(),s.ellipse(p,v,g,g*.7,t()*3,0,7),s.fill()}}const h=s.getImageData(0,0,de,de),u=h.data;for(let f=0;f<u.length;f+=4){const d=(t()-.5)*14;for(let p=0;p<3;p++)u[f+p]+=d}return s.putImageData(h,0,0),n}const Ca=["rubble","ashlar","banded","cobble","roof","plain"],F2={rubble:5,ashlar:3.2,banded:5,cobble:3.2,roof:4.8,plain:1},Pa=new Map;function O2(i){if(!Pa.has(i)){const t=N2(i);let e=null;t&&(e=new al(t),e.wrapS=e.wrapT=Hs,e.colorSpace=je,e.anisotropy=4),Pa.set(i,e)}return Pa.get(i)}const co=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],La=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ia=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];class B2{pos=new Map(Ca.map(t=>[t,[]]));col=new Map(Ca.map(t=>[t,[]]));tint=new Ot;light;constructor(t=()=>1){this.light=t}get triangles(){return[...this.pos.values()].reduce((t,e)=>t+e.length/9,0)}tri(t,e,n,s,r){const o=this.pos.get(t),a=this.col.get(t);[n,s,r].forEach((l,c)=>{o.push(...l),this.tint.setHex(Array.isArray(e)?e[c]:e);const h=this.light(l[1]);a.push(this.tint.r*h,this.tint.g*h,this.tint.b*h)})}quad(t,e,n,s,r,o){const a=Array.isArray(e);this.tri(t,a?[e[0],e[1],e[2]]:e,n,s,r),this.tri(t,a?[e[0],e[2],e[3]]:e,n,r,o)}face(t,e,n,...s){const r=Ia(La(co(s[1],s[0]),co(s[2],s[0])),n)<0,o=r?[...s].reverse():s,a=Array.isArray(e)?r?[...e].reverse():e:null;for(let l=1;l<o.length-1;l++)this.tri(t,a?[a[0],a[l],a[l+1]]:e,o[0],o[l],o[l+1])}mesh(t,e,n){const s=n.getAttribute("position"),r=n.index,o=l=>[s.getX(l),s.getY(l),s.getZ(l)],a=r?r.count:s.count;for(let l=0;l<a;l+=3){const c=[0,1,2].map(h=>o(r?r.getX(l+h):l+h));this.tri(t,e,c[0],c[1],c[2])}n.dispose()}flush(){const t=new Di;for(const e of Ca){const n=this.pos.get(e),s=this.col.get(e);if(!n.length)continue;const r=new Float32Array(n.length),o=new Float32Array(n.length/3*2),a=F2[e];for(let f=0;f<n.length;f+=9){const d=[n[f],n[f+1],n[f+2]],p=[n[f+3],n[f+4],n[f+5]],v=[n[f+6],n[f+7],n[f+8]],g=La(co(p,d),co(v,d)),m=Math.hypot(...g)||1,M=[g[0]/m,g[1]/m,g[2]/m],y=Math.abs(M[1])>.985,_=y?[1,0,0]:(()=>{const E=Math.hypot(M[2],M[0])||1;return[M[2]/E,0,-M[0]/E]})(),A=y?[0,0,1]:La(M,_);for(let E=0;E<3;E++){r.set(M,f+E*3);const I=[n[f+E*3],n[f+E*3+1],n[f+E*3+2]];o[(f/3+E)*2]=Ia(I,_)/a,o[(f/3+E)*2+1]=Ia(I,A)/a}}const l=new ye;l.setAttribute("position",new $t(n,3)),l.setAttribute("normal",new Ge(r,3)),l.setAttribute("color",new $t(s,3)),l.setAttribute("uv",new Ge(o,2));const c=e==="roof"?ki("roof"):e==="plain"?null:O2(e),h=new Bn({vertexColors:!0,map:c,side:on});e==="roof"?Ui(h,"tiles"):e!=="plain"&&e!=="cobble"&&Ui(h,"plaster");const u=new Ie(l,h);u.name="castello-"+e,u.castShadow=u.receiveShadow=!0,t.add(u)}return t}}const xl=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,De=(i,t,e,n)=>[[i,e],[t,e],[t,n],[i,n]],ri=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],lo=(i,t)=>typeof i=="number"?i:i(t),Tn=(i,t)=>({a:i,n:t,d:[t[1],-t[0]]}),kh=(i,t,e,n=0)=>[i.a[0]+i.d[0]*t+i.n[0]*n,e,i.a[1]+i.d[1]*t+i.n[1]*n];function Da(i,t){const e=Math.sign(xl(i)),n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,-(o[0]-r[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),l=s(r,i[(o+1)%n]),c=t/Math.max(.35,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*c,r[1]+(a[1]+l[1])*c]})}function kn(i,t,e,n,s=!1,r=7){if(n<=0)return[[i-e/2,t],[i+e/2,t]];if(!s){const c=t+n-e/2,h=[[i-e/2,t],[i-e/2,c]];for(let u=1;u<r;u++){const f=Math.PI*(1-u/r);h.push([i+Math.cos(f)*e/2,c+Math.sin(f)*e/2])}return[...h,[i+e/2,c],[i+e/2,t]]}const o=t+n-e*.866,a=[[i-e/2,t],[i-e/2,o]],l=Math.PI/3;for(let c=1;c<=r;c++){const h=Math.PI-l*c/r;a.push([i+e/2+Math.cos(h)*e,o+Math.sin(h)*e])}for(let c=1;c<r;c++){const h=l*(1-c/r);a.push([i-e/2+Math.cos(h)*e,o+Math.sin(h)*e])}return[...a,[i+e/2,o],[i+e/2,t]]}function z2(i){const t=(l,c,h,u,f)=>{const d=Math.sign(xl(h));h.forEach((p,v)=>{const g=h[(v+1)%h.length];i.face(l,c,[(g[1]-p[1])*d,0,-(g[0]-p[0])*d],[p[0],lo(u,p),p[1]],[g[0],lo(u,g),g[1]],[g[0],lo(f,g),g[1]],[p[0],lo(f,p),p[1]])})},e=(l,c,h,u,f=[])=>{const d=v=>v.map(g=>new Et(...g)),p=[...h,...f.flat()];for(const v of Qe.triangulateShape(d(h),f.map(d))){const g=v.map(m=>p[m]);i.face(l,typeof c=="number"?c:g.map(c),[0,1,0],...g.map(m=>[m[0],u,m[1]]))}},n=(l,c,h,u,f,d)=>{t(l,c,h,u,f),e(d?.key??l,d?.color??c,h,f)};return{walls:t,cap:e,prism:n,box:(l,c,h,u,f,d,p,v,g)=>n(l,c,De(h,u,p,v),f,d,g),fbox:(l,c,h,u,f,d,p,v,g)=>{const m=(_,A,E)=>kh(l,_,A,E),M=[l.n[0],0,l.n[1]],y=[l.d[0],0,l.d[1]];i.face(c,h,M,m(u,d,g),m(f,d,g),m(f,p,g),m(u,p,g)),i.face(c,h,[-y[0],0,-y[2]],m(u,d,v),m(u,d,g),m(u,p,g),m(u,p,v)),i.face(c,h,y,m(f,d,v),m(f,d,g),m(f,p,g),m(f,p,v)),i.face(c,h,[0,1,0],m(u,p,v),m(f,p,v),m(f,p,g),m(u,p,g))},flat:(l,c,h,u,f)=>i.face(c,h,[l.n[0],0,l.n[1]],...u.map(([d,p])=>kh(l,d,p,f))),slab:(l,c,h,u,f,d)=>{const p=new ls(u.map(([m,M])=>new Et(m,M)));for(const m of f)p.holes.push(new Tr(m.map(([M,y])=>new Et(M,y))));const v=new Oi(p,{depth:d,bevelEnabled:!1,curveSegments:1}),g=new Gt().makeBasis(new W(h.d[0],0,h.d[1]),new W(0,1,0),new W(h.n[0],0,h.n[1]));g.setPosition(h.a[0]-h.n[0]*d,0,h.a[1]-h.n[1]*d),v.applyMatrix4(g),i.mesh(l,c,v)}}}const Pt={wall:16381421,light:16775922,talus:14999248,ash:15986397,tower:16249050,dark:2959652,glass:3885652,iron:7501167,wood:9270101,grey:10461343,grass:8031307,path:12103064,brick:11036235,lift:14931639,tile:13413267,tileOld:12755853,moss:7503952};function k2(i,t){const e=[-77,346],n=11*Pr,s=t(...e)+4.8,r=([U,Y])=>[e[0]+U*Math.cos(n)+Y*Math.sin(n),e[1]-U*Math.sin(n)+Y*Math.cos(n)],o=(U,Y)=>t(...r([U,Y]))-s,a=new B2(U=>.86+.14*gu.smoothstep(U,-7,7)),{walls:l,cap:c,prism:h,box:u,fbox:f,flat:d,slab:p}=z2(a),v=[],g=(U,Y)=>v.push({ring:U.map(r),top:s+Y}),m=Mi(1953),M=U=>(m()-.5)*U,y=(U,Y,Q)=>{const R=Math.hypot(Y[0]-U[0],Y[1]-U[1]),b=[-(Y[1]-U[1])/R*Q/2,(Y[0]-U[0])/R*Q/2];return[[U[0]+b[0],U[1]+b[1]],[Y[0]+b[0],Y[1]+b[1]],[Y[0]-b[0],Y[1]-b[1]],[U[0]-b[0],U[1]-b[1]]]},_=(U,Y,Q)=>{const R=Math.hypot(Y[0]-U[0],Y[1]-U[1]);let b=[(Y[1]-U[1])/R,-(Y[0]-U[0])/R];(U[0]+Y[0]-2*Q[0])*b[0]+(U[1]+Y[1]-2*Q[1])*b[1]<0&&(b=[-b[0],-b[1]]);const G=Tn(U,b);return G.d[0]*(Y[0]-U[0])+G.d[1]*(Y[1]-U[1])>0?{F:G,len:R}:{F:Tn(Y,b),len:R}};function A(U,Y,Q,R,b,G={}){const Z=G.arch??0,tt=G.rim??.2,q=(pt,mt,xt)=>Z?kn(Y,xt,pt,mt,Z===2):[[Y-pt/2,xt],[Y+pt/2,xt],[Y+pt/2,xt+mt],[Y-pt/2,xt+mt]];Z?d(U,"ashlar",G.frame??Pt.ash,q(R+2*tt,b+tt,Q-.1),.08):f(U,"ashlar",G.frame??Pt.ash,Y-R/2-tt,Y+R/2+tt,Q-tt,Q+b+tt,-.05,.1),d(U,"plain",G.glass??Pt.dark,q(R,b,Q),.115)}function E(U,Y,Q,R,b){d(U,"ashlar",Pt.ash,kn(Y,Q,R+.7,b+.35,!1),.05),d(U,"rubble",12168858,kn(Y,Q+.05,R,b,!1),.08)}function I(U,Y,Q,R,b,G,Z=!1){const tt=kn(Y,Q,R,b,Z),q=kn(Y,Q,R+2*G,b+G,Z);for(let pt=0;pt<tt.length-1;pt++)d(U,"ashlar",Pt.ash,[tt[pt],tt[pt+1],q[pt+1],q[pt]],.05)}const N=(U,Y,Q,R,b=.8)=>f(U,"ashlar",Pt.ash,Y-b/2,Y+b/2,Q,R,0,.1),S=(U,Y,Q,R,b,G,Z=1,tt=Pt.wall,q="rubble")=>{for(let pt=Y;pt+.95<=Q;pt+=1.8){if(m()<.18)continue;const mt=R(pt+.45);f(U,q,tt,pt,pt+.95,mt-.3,mt+Z-m()*.25,b,G)}};function x(U,Y,Q=.035){const R=new W(Y[0]-U[0],Y[1]-U[1],Y[2]-U[2]).normalize(),b=new W().crossVectors(R,new W(0,1,0)).normalize().multiplyScalar(Q),G=new W().crossVectors(b,R).normalize().multiplyScalar(Q),Z=(tt,q)=>{const pt=[[1,1],[-1,1],[-1,-1],[1,-1]][q];return[tt[0]+b.x*pt[0]+G.x*pt[1],tt[1]+b.y*pt[0]+G.y*pt[1],tt[2]+b.z*pt[0]+G.z*pt[1]]};for(let tt=0;tt<4;tt++){const q=(tt+1)%4,pt=[(Z(U,tt)[0]+Z(U,q)[0])/2-U[0],(Z(U,tt)[1]+Z(U,q)[1])/2-U[1],(Z(U,tt)[2]+Z(U,q)[2])/2-U[2]];a.face("plain",Pt.iron,pt,Z(U,tt),Z(U,q),Z(Y,q),Z(Y,tt))}}function D(U,Y,Q,R=1,b=3,G=Q){const Z=Math.max(1,Math.round(Math.hypot(Y[0]-U[0],Y[1]-U[1])/b));for(let tt=0;tt<=Z;tt++){const q=ri(U,Y,tt/Z),pt=Q+(G-Q)*tt/Z;x([q[0],pt,q[1]],[q[0],pt+R,q[1]],.04)}for(const tt of[.45,1])x([U[0],Q+R*tt,U[1]],[Y[0],G+R*tt,Y[1]],.035)}const L=[[-24.2,-34.6],[-.3,-34.6],[-.3,-36.3],[19.2,-36.3],[19.2,-20.2],[16.7,-20.2],[15.7,30.5],[19.5,30.9],[22.9,33.7],[22.8,38.9],[19.4,41.5],[15.1,41.2],[12.7,39.3],[12.4,35],[-22.8,34.6],[-22.8,19.1],[-23.7,-12.3],[-24.1,-28.6]],z=-.15,X=[];{const U=Math.sign(xl(L)),Y=L.length,Q=L.map((q,pt)=>{const mt=L[(pt+1)%Y],xt=Math.hypot(mt[0]-q[0],mt[1]-q[1]);return[(mt[1]-q[1])/xt*U,-(mt[0]-q[0])/xt*U]}),R=[];L.forEach((q,pt)=>{const mt=L[(pt+1)%Y],xt=Q[(pt+Y-1)%Y],wt=Q[pt],St=Math.max(1,Math.ceil(Math.hypot(mt[0]-q[0],mt[1]-q[1])/1.7));for(let Ct=0;Ct<St;Ct++){const Xt=ri(q,mt,Ct/St),Nt=Ct?wt:(()=>{const K=1/Math.max(.45,1+xt[0]*wt[0]+xt[1]*wt[1]);return[(xt[0]+wt[0])*K,(xt[1]+wt[1])*K]})();let Mt=2,Bt=Xt;for(let K=0;K<4;K++)Bt=[Xt[0]+Nt[0]*Mt,Xt[1]+Nt[1]*Mt],Mt=Math.min(13,Math.max(.7,(z-o(...Bt))*.78));Bt=[Xt[0]+Nt[0]*Mt,Xt[1]+Nt[1]*Mt],R.push({top:Xt,bottom:Bt,floor:o(...Bt)-.7,dir:Nt})}});const b=Math.max(3,Math.ceil(Math.max(...R.map(q=>z-q.floor))/1.8)),G=(q,pt)=>{const mt=pt/b,xt=pt===0||pt===b,wt=ri(q.top,q.bottom,mt),St=xt?0:M(.3),Ct=z+(q.floor-z)*mt+(xt?0:M(.22)),Xt=new Ot(15920091).lerp(new Ot(11774872),mt).lerp(new Ot(Pt.moss),pt>=b-1?m()*.4:m()*.06);return{at:[wt[0]+q.dir[0]*St,Ct,wt[1]+q.dir[1]*St],color:Xt.getHex()}},Z=R.map(q=>Array.from({length:b+1},(pt,mt)=>G(q,mt)));Z.forEach((q,pt)=>{const mt=Z[(pt+1)%Z.length];for(let xt=0;xt<b;xt++){const wt=[q[xt],mt[xt],mt[xt+1],q[xt+1]],St=[R[pt].dir[0],.9,R[pt].dir[1]];a.face("rubble",wt.map(Ct=>Ct.color),St,...wt.map(Ct=>Ct.at))}}),R.forEach(q=>X.push(ri(q.top,q.bottom,.5)));const tt=Da(L,.22);l("ashlar",Pt.ash,tt,z-.25,z+.55);for(let q=0;q<tt.length;q++){const pt=(q+1)%tt.length;a.face("ashlar",Pt.ash,[0,1,0],[L[q][0],z+.55,L[q][1]],[L[pt][0],z+.55,L[pt][1]],[tt[pt][0],z+.55,tt[pt][1]],[tt[q][0],z+.55,tt[q][1]])}}g(X,.6);const B=[[-23.3,-12.3],[3.4,-12.3],[3.4,19.1],[-22.8,19.1]];c("plain",Pt.grass,B,0);for(let U=-22.6;U<.8;U+=3.9)for(let Y=-11.6;Y<18.4;Y+=3.75){const Q=()=>new Ot(Pt.grass).multiplyScalar(.94+m()*.12).getHex();a.face("plain",[Q(),Q(),Q(),Q()],[0,1,0],[U,.01,Y],[U+3.9,.01,Y],[U+3.9,.01,Y+3.75],[U,.01,Y+3.75])}c("plain",Pt.path,De(.9,3.4,-12.3,19.1),.04);for(const U of[-11.6,18.4])u("ashlar",Pt.ash,-22.6,.9,0,.4,U-.2,U+.2);u("ashlar",Pt.ash,.6,1,0,.4,-11.8,18.6),u("ashlar",Pt.ash,-22.9,-22.5,0,.4,-12,19),u("plain",6969925,-1.9,-1.5,0,2.4,-9.4,-9),a.mesh("plain",7309884,new ul(1.9,0).scale(1,.85,1).translate(-1.7,3.6,-9.2));const w=.35;function C(U,Y,Q,R,b,G,Z){const tt=(Q+R)/2,q=w*(G-b)/(tt-Q),pt=b-q;a.face("roof",Z,[0,1,.4],[U-w,pt,Q-w],[Y+w,pt,Q-w],[Y+w,G,tt],[U-w,G,tt]),a.face("roof",Z,[0,1,-.4],[U-w,pt,R+w],[Y+w,pt,R+w],[Y+w,G,tt],[U-w,G,tt]);for(const[mt,xt]of[[U,-1],[Y,1]])a.face("rubble",Pt.wall,[xt,0,0],[mt,b,Q],[mt,b,R],[mt,G,tt]);u("roof",11902345,U-w,Y+w,G-.05,G+.22,tt-.2,tt+.2)}function T(U,Y,Q,R,b,G,Z){const tt=w*(G-b)/(Y-U);a.face("roof",Z,[-.3,1,0],[U-w,b-tt,Q-w],[U-w,b-tt,R+w],[Y,G,R+w],[Y,G,Q-w]);for(const[q,pt]of[[Q,-1],[R,1]])a.face("rubble",Pt.wall,[0,0,pt],[U,b,q],[Y,b,q],[Y,G,q])}const P=-34.6;h("rubble",Pt.wall,De(-24.2,-12.3,P,-12.3),-.6,9.3),T(-24.2,-12.3,P,-12.3,9.3,12.3,Pt.tileOld);const O=Tn([-.3,P],[0,-1]),V=U=>kn(U,0,2.9,5.25);p("rubble",Pt.wall,O,[[0,-.6],[12,-.6],[12,10.4],[0,10.4]],[2.05,5.85,9.65].map(V),3.1),h("rubble",Pt.wall,De(-12.3,-.3,P+3.1,-12.3),-.6,10.4),C(-12.3,-.3,P,-12.3,10.4,13.4,Pt.tile);for(const U of[2.05,5.85,9.65])d(O,"plain",9076073,kn(U,0,2.9,3.85),-3.05),f(O,"plain",Pt.brick,U-.7,U+.7,6.2,8.9,-.02,.1),d(O,"plain",Pt.glass,[[U-.5,6.4],[U+.5,6.4],[U+.5,8.7],[U-.5,8.7]],.11),f(O,"ashlar",Pt.ash,U-.85,U+.85,8.9,9.15,-.02,.14);for(const U of[0,12])f(O,"ashlar",Pt.ash,U-.45,U+.45,-.3,10.4,0,.1);for(const U of[3.95,7.75])N(O,U,-.3,3.9,.9),f(O,"ashlar",Pt.ash,U-.6,U+.6,3.8,4.15,0,.14);for(const U of[2.05,5.85,9.65])I(O,U,0,2.9,5.25,.32);for(const U of[-12.3,-.3])f(Tn([U,P],[0,-1]),"ashlar",Pt.ash,-.5,.5,-.3,10.4,0,.12);const $=De(-.3,19.2,-36.3,-20.2);h("rubble",Pt.wall,$,-.6,11.8,{key:"ashlar",color:Pt.grey}),h("rubble",Pt.wall,De(-.3,3.4,-20.2,-12.3),-.6,10.4,{key:"ashlar",color:Pt.grey}),C(-.3,11.4,-36.3,-20.2,11.8,14,Pt.tile);for(const[U,Y]of[[[11.4,-35.85],[18.75,-35.85]],[[18.75,-35.85],[18.75,-20.65]]])h("rubble",Pt.wall,y(U,Y,.9),11.7,12.7,{key:"ashlar",color:Pt.ash});const ot=_([-.3,-36.3],[19.2,-36.3],[9,-28]);for(const U of[4.3,11.3])A(ot.F,U,6.6,1.9,2.4,{glass:Pt.glass,rim:.14}),A(ot.F,U,2.4,1.2,3.1,{arch:2});const vt=_([19.2,-36.3],[19.2,-20.2],[9,-28]);for(const U of[3.5,9.5])A(vt.F,U,6.6,1.8,2.4,{glass:Pt.glass,rim:.14});A(vt.F,6.5,2.4,1.1,3,{arch:2}),f(Tn([19.2,-36.3],[1,0]),"ashlar",Pt.ash,-.5,.5,-.3,11.8,0,.14),f(Tn([-.3,-36.3],[0,-1]),"ashlar",Pt.ash,-.9,.9,-.3,11.8,0,.14);const _t=_([-24.1,-34.6],[-24.1,-12.3],[-10,-22]);for(const U of[5,14.5])A(_t.F,U,5.6,.9,1.9,{rim:.16});const j=_([-24.2,P],[-12.3,P],[-18,-22]);for(const U of[3.4,8.9])A(j.F,U,5.6,.9,1.9,{rim:.16});f(Tn([-24.2,P],[0,-1]),"ashlar",Pt.ash,-.5,.5,-.3,9.9,0,.14);const st=_([-23.3,-12.3],[3.4,-12.3],[-10,-24]);A(st.F,7.5,.1,1.5,3.4,{arch:2,rim:.22}),A(st.F,13.1,2.4,1.1,3.2,{arch:2,rim:.22}),A(st.F,22.2,.1,2.4,3.6,{arch:2,rim:.3}),A(st.F,18.4,6,.9,2,{rim:.16}),g(De(-24.2,-20.2,P,-12.3),10.4),g(De(-20.2,-12.3,P,-12.3),12.3),g(De(-12.3,-.3,P,-12.3),13.4),g(De(-.3,11.4,-36.3,-20.2),14.3),g([[11.4,-36.3],[19.2,-36.3],[19.2,-20.2],[3.4,-20.2],[3.4,-12.3],[-.3,-12.3],[-.3,-20.2],[11.4,-20.2]],12.8);const bt=[[3.4,-20.2],[16.7,-20.2],[15.7,30.5],[3.4,30.5]];h("rubble",Pt.wall,bt,-.6,8.7,{key:"ashlar",color:Pt.grey});const J=_([15.7,30.5],[16.7,-20.2],[8,5]);for(const[U,Y]of[[[16.7,-20.2],[15.7,30.5]],[[3.4,-20.2],[3.4,30.5]]]){const Q=Math.sign(U[0]-8),R=[U[0]-Q*.45,U[1]],b=[Y[0]-Q*.45,Y[1]];h("rubble",Pt.wall,y(R,b,.9),8.6,9.7,{key:"ashlar",color:Pt.ash}),D([R[0],R[1]+.2],[b[0],b[1]-.2],9.7,1)}for(const[U,Y,Q]of[[2.3,2.6,6.1],[8.4,2.3,6.6],[13.2,2.4,5.8],[20.7,2.7,6.6],[27.3,2.4,6.2],[32.3,2.3,5.9],[39.6,2.6,6.4],[45.3,2.4,6]])E(J.F,U,1.5,Y,Q),(U<40||U>44)&&A(J.F,U,1.5+Q-1.9,.55,1.6,{rim:.14});for(const[U,Y,Q,R]of[[5.4,2,2.4,2.8],[17,.5,3,2.2],[24,4.5,2.2,2.6],[35.6,3.2,2.6,2.4],[42.6,.6,2.8,2],[48.2,5.5,2,1.8]])d(J.F,"banded",Pt.light,[[U-Q/2,Y],[U+Q/2,Y],[U+Q/2,Y+R],[U-Q/2,Y+R]],.04);const nt=_([3.4,-12.3],[3.4,19.1],[8,5]);for(const U of[3,10,17,25.5])A(nt.F,U,2.6,1.2,3.3,{arch:2,rim:.22});for(const U of[6.5,21.5])A(nt.F,U,.1,1.6,3.3,{arch:1,rim:.25});g(bt,10.7),a.face("plain",Pt.glass,[0,1,0],[7.8,8.95,4],[12.4,8.95,4],[12.4,8.95,16],[7.8,8.95,16]),u("plain",Pt.iron,7.6,7.8,8.7,9.1,4,16),u("plain",Pt.iron,12.4,12.6,8.7,9.1,4,16),u("plain",Pt.grey,5.4,6.6,8.7,9.6,-3,-1.6);const ft=De(-22.8,12.4,19.1,34.6);h("rubble",Pt.wall,ft,-.6,9.2,{key:"ashlar",color:Pt.grey});const gt=_([-22.8,34.6],[12.4,35],[-5,26]);for(const U of[6,12.6,19,25.5,31.5])A(gt.F,U,5.5,.8,1.8,{rim:.16});for(const U of[10,24])A(gt.F,U,2.2,.7,1.7,{rim:.16});N(gt.F,.45,-.3,9.2,.9);const k=_([-22.8,19.1],[-22.8,34.6],[-5,26]);for(const U of[5,11])A(k.F,U,4.5,.8,1.8,{rim:.16});N(k.F,k.len-.45,-.3,9.2,.9);for(const[U,Y]of[[[-22.3,19.6],[12,19.6]],[[-22.3,34.1],[12,34.5]],[[-22.3,19.6],[-22.3,34.1]]])h("rubble",Pt.wall,y(U,Y,.9),9.1,10.1,{key:"ashlar",color:Pt.ash});g(ft,10.3),u("plain",Pt.lift,-5.6,-1.8,-.6,14.4,19.1,22.9,{color:Pt.grey});const ct=Tn([-1.8,19.1],[0,-1]);d(ct,"plain",Pt.glass,[[.9,1.8],[2.1,1.8],[2.1,12.4],[.9,12.4]],.04),f(ct,"plain",Pt.grey,-.1,3.9,14.2,14.7,-.1,.1),g(De(-5.6,-1.8,19.1,22.9),14.6);{const U=Tn([3.2,15.8],[0,-1]),Y=[];for(let R=17;R>=0;R-=.9)Y.push([R,R<4.6||R>13.6?4.2+m()*1.8:6+m()*2.4]);const Q=[kn(4.8,0,3,4.9),kn(10.8,0,2.6,3.8),[[7.3,4.2],[8.2,4.2],[8.2,5.6],[7.3,5.6]]];p("banded",Pt.light,U,[[0,-.6],[17,-.6],...Y,[0,5.4]],Q,1.15);for(const R of Q)d(U,"plain",5063479,R,-1.1);g(De(-13.8,3.2,15.8,17),8.5)}const at=[[15.7,30.5],[19.5,30.9],[22.9,33.7],[22.8,38.9],[19.4,41.5],[15.1,41.2],[12.7,39.3],[12.4,35]];h("ashlar",Pt.tower,at,-.6,11.4,{key:"ashlar",color:Pt.tower}),h("ashlar",Pt.tower,Da(at,.28),10.95,11.8,{key:"ashlar",color:Pt.tower}),h("ashlar",Pt.tower,Da(at,.02),11.8,12.35,{key:"ashlar",color:Pt.grey});for(const U of[2,4,5]){const Y=_(at[U],at[(U+1)%8],[17.7,36]);A(Y.F,Y.len/2,6.4,.4,1.5,{rim:.1})}g(at,12.4);{const U=[-23.3,-12.3],Y=[-22.8,19.1],Q=Math.hypot(Y[0]-U[0],Y[1]-U[1]),R=Math.ceil(Q/1.5);for(let b=0;b<R;b++){const G=ri(U,Y,b/R),Z=ri(U,Y,(b+1)/R);h("rubble",Pt.light,y(G,Z,.95),-.6,2.5+m()*.7)}g(y(U,Y,1),3.2)}{const Q=o(-6.2,-50),R=-44,b=-.12,G=Math.ceil((b-Q)/.17),Z=.32;u("rubble",Pt.wall,-8-.4,-4.4+.4,Q-1,b,R,-41.6,{key:"ashlar",color:Pt.grey});for(let tt=0;tt<G-1;tt++){const q=b-(tt+1)*.17;u("ashlar",Pt.ash,-8,-4.4,Q-1,q,R-(tt+1)*Z,R-tt*Z)}u("plain",Pt.wood,-8,-4.4,b-.22,b,-41.6,-34.6);for(const tt of[-8,-4.4])D([tt,-41.6],[tt,-34.9],b,1,1.8),D([tt,R],[tt,R-G*Z],b,1,1.8,b-G*.17);g(De(-8-.6,-4.4+.6,R,-34.6),b),g(De(-8-.6,-4.4+.6,R-G*Z,R),-1.2)}const lt=(U,Y,Q=10)=>Math.min(...Array.from({length:Q+1},(R,b)=>o(...ri(U,Y,b/Q)))),ht=De(7.7,18.8,-59.6,-46.9);{h("rubble",Pt.wall,ht,lt([7.7,-59.6],[18.8,-46.9])-1.6,-1.3,{key:"ashlar",color:Pt.grey});for(const[Q,R,b,G]of[[7.7,8.3,-59.6,-46.9],[18.2,18.8,-59.6,-46.9],[8.3,18.2,-59.6,-59],[8.3,18.2,-47.5,-46.9]])u("rubble",Pt.wall,Q,R,-1.3,-.65,b,G,{key:"ashlar",color:Pt.ash});u("plain",Pt.grey,9.5,13.5,-1.3,-.7,-57.8,-55.4);const U=_([18.8,-59.6],[18.8,-46.9],[13,-53]);A(U.F,6.4,o(18.8,-53)+.1,1.4,2.9,{arch:2,rim:.22});for(const Q of[2.4,10.4])A(U.F,Q,-3.6,.45,1.5,{rim:.12});for(const Q of[.4,12.3])N(U.F,Q,o(18.8,-53)-.5,-1.3,.7);const Y=_([7.7,-59.6],[18.8,-59.6],[13,-53]);for(const Q of[3.2,8])A(Y.F,Q,o(13,-59.6)+2.6,.45,1.5,{rim:.12});for(const Q of[.4,10.7])N(Y.F,Q,o(13,-59.6)-.5,-1.3,.7);u("rubble",Pt.wall,15.7,18.3,lt([17,-46.9],[17,-38.7])-1.6,-.6,-46.9,-38.7,{key:"ashlar",color:Pt.grey}),g(ht,-.6),g(De(15.7,18.3,-46.9,-38.7),-.6)}{const Y=o(-7.7,-59.6),Q=29.7,R=7.7- -7.7,b=Tn([7.7,-59.6],[0,-1]),G=[];for(let Mt=0;Mt<Q;Mt+=1.2)G.push(Mt);G.push(Q);const Z=G.map(Mt=>{const Bt=7.7-Mt;return Math.abs(Mt-R)<3.6?Y+5:o(Bt,-59.6)+3.5-(m()<.25?.25+m()*.7:m()*.15)-Math.max(0,Mt-24)*.3}),tt=Mt=>{const Bt=Math.min(G.length-2,Math.max(0,G.findIndex(K=>K>Mt)-1));return Z[Bt]+(Z[Bt+1]-Z[Bt])*(Mt-G[Bt])/(G[Bt+1]-G[Bt])},q=lt([7.7,-59.6],[-22,-59.6],20)-1.6;p("rubble",Pt.light,b,[[0,q],[Q,q],...G.map((Mt,Bt)=>[Mt,Z[Bt]]).reverse()],[kn(R,Y,3.2,3.9,!0)],1),f(b,"ashlar",Pt.ash,R-2.1,R-1.4,Y,Y+3.7,-.1,.14),f(b,"ashlar",Pt.ash,R+1.4,R+2.1,Y,Y+3.7,-.1,.14),S(b,0,Q-2.5,tt,-.65,0,1);const pt=(Mt,Bt)=>Math.max(...G.map((K,At)=>K>=Mt&&K<=Bt?Z[At]:-99))+1;g(De(-22,-9.3,-60.3,-58.5),pt(Q-12.7,Q)),g(De(-6,7.7,-60.3,-58.5),pt(0,13.7));const mt=Tn([-22,-59.6],[-1,0]),xt=22.1,wt=[];for(let Mt=0;Mt<xt;Mt+=1.3)wt.push(Mt);wt.push(xt);const St=wt.map(Mt=>o(-22,-59.6+Mt)+2.9-(m()<.3?.3+m()*.8:m()*.2)-Mt*.03),Ct=lt([-22,-59.6],[-22,-37.5])-1.4;p("rubble",Pt.light,mt,[[0,Ct],[xt,Ct],...wt.map((Mt,Bt)=>[Mt,St[Bt]]).reverse()],[],1),S(mt,1,xt-3,Mt=>{const Bt=Math.min(wt.length-2,Math.max(0,wt.findIndex(K=>K>Mt)-1));return St[Bt]},-.65,0,1),g(De(-22.6,-21,-59.6,-37.5),Math.max(...St)+1);const Xt=lt([-24.2,-61.6],[-19.8,-57.6])-1.6,Nt=o(-22,-59.6);u("rubble",Pt.wall,-24.2,-22,Xt,Nt+4.4,-61.6,-57.6),u("rubble",Pt.wall,-22,-19.8,Xt,Nt+3.4,-61.6,-57.6);for(const[Mt,Bt]of[[-24.2,-61.6],[-23.4,-58.4],[-22.2,-61.6]])u("rubble",Pt.wall,Mt,Mt+.9,Nt+4.4,Nt+5.3-m()*.4,Bt,Bt+.9);g(De(-24.2,-19.8,-61.6,-57.6),Nt+5.3)}function H(U,Y,Q,R,b=()=>!1){const G=[];U.forEach((q,pt)=>{if(!pt)return G.push(q);const mt=U[pt-1],xt=Math.max(1,Math.ceil(Math.hypot(q[0]-mt[0],q[1]-mt[1])/2.8));for(let wt=1;wt<=xt;wt++)G.push(ri(mt,q,wt/xt))});const Z=(q,pt)=>{const mt=G[Math.max(0,q-1)],xt=G[Math.min(G.length-1,q+1)],wt=Math.hypot(xt[0]-mt[0],xt[1]-mt[1]);return[G[q][0]-(xt[1]-mt[1])/wt*pt,G[q][1]+(xt[0]-mt[0])/wt*pt]},tt=(q,pt,mt,xt)=>{for(let wt=0;wt<G.length-1;wt++){const St=[Z(wt,q),Z(wt,pt),Z(wt+1,pt),Z(wt+1,q)];a.face("cobble",xt,[0,1,0],...St.map(Ct=>[Ct[0],o(...Ct)+mt,Ct[1]]))}};tt(-Y/2,Y/2,.1,16773852);for(const q of[-Q,Q])tt(q-.25,q+.25,.13,11774875);for(const q of R){const pt=q<0?1.1:.7;for(let mt=0;mt<G.length-1;mt++){const xt=Z(mt,q*(Y/2+.55)),wt=Z(mt+1,q*(Y/2+.55));if(b(xt)||b(wt))continue;const St=Math.min(o(...xt),o(...wt));h("rubble",Pt.talus,y(xt,wt,.8),St-.8,o(...ri(xt,wt,.5))+pt+m()*.15,{key:"rubble",color:Pt.talus})}}}H([[46.5,55.8],[41.4,47.5],[36.4,-9.6],[33.4,-49.7],[23.7,-65.9],[10,-76.3],[3.6,-86.7],[-.5,-89.4],[-3.6,-89.6],[-6.8,-87.5]],4.9,.95,[-1]),H([[-6.8,-87.5],[-7.9,-54.5],[-7.9,-48.4]],3.5,.7,[-1,1],U=>U[1]>-61);const et=a.flush();return et.name="Castello normanno-svevo",et.position.set(e[0],s,e[1]),et.rotation.y=n,i.add(et),v}function H2(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Hh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=Hh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Hh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ge(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const nf=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,ho=(i,t,e)=>typeof i=="number"?i:i(t,e);function Ae(i,t,e){const n=e*Math.PI/180,s=Math.sin(n),r=Math.cos(n),o=(h,u)=>[i+s*h+r*u,t-r*h+s*u],a=(h,u,f)=>{const[d,p]=o(h,f);return[d,u,p]};return{p2:o,p3:a,rect:(h,u,f,d)=>[o(h,f),o(u,f),o(u,d),o(h,d)],matrix:(h,u,f)=>new Gt().makeRotationY(-n).setPosition(...a(h,u,f))}}function Yt(i,t="plaster"){const e=t==="stone"||t==="roof"?ki(t):null,n=new Bn({color:i,map:e});return t==="smooth"?n:Ui(n,t==="roof"?"tiles":"plaster")}class ps{parts=new Map;loose=new Map;tri(t,e,n,s){this.loose.has(t)||this.loose.set(t,[]),this.loose.get(t).push(...e,...n,...s)}quad(t,e,n,s,r){this.tri(t,e,n,s),this.tri(t,e,s,r)}face(t,e,...n){const[s,r,o]=n.map(c=>new W(...c)),l=r.sub(s).cross(o.sub(s)).dot(new W(...e))<0?[...n].reverse():n;for(let c=1;c<l.length-1;c++)this.tri(t,l[0],l[c],l[c+1])}add(t,e,n){const s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}walls(t,e,n,s,r=!1){const o=(nf(e)>0?1:-1)*(r?-1:1);e.forEach((a,l)=>{const c=e[(l+1)%e.length],h=[(c[1]-a[1])*o,0,(a[0]-c[0])*o];this.face(t,h,[a[0],ho(n,...a),a[1]],[c[0],ho(n,...c),c[1]],[c[0],ho(s,...c),c[1]],[a[0],ho(s,...a),a[1]])})}cap(t,e,n,s=[],r=!1){const o=l=>l.map(c=>new Et(...c)),a=[...e,...s.flat()];for(const l of Qe.triangulateShape(o(e),s.map(o)))this.face(t,[0,r?-1:1,0],...l.map(c=>[a[c][0],n,a[c][1]]))}prism(t,e,n,s,r=t){this.walls(t,e,n,s),this.cap(r,e,s)}band(t,e,n,s,r){const o=Be(e,r);this.walls(t,o,n,s),this.cap(t,o,s,[e]),this.cap(t,o,n,[e],!0)}roof(t,e,n,[s,r,o,a],l,c,{hip0:h=0,hip1:u=0,over:f=.35,ridgeV:d=(o+a)/2}={}){const p=(c-l)/Math.max(d-o,a-d),v=p*f,g=s-f,m=r+f,M=o-f,y=a+f,_=l-v,A=n.p3(h?s+h:g,c,d),E=n.p3(u?r-u:m,c,d),I=[n.p3(g,_,M),n.p3(m,_,M),n.p3(m,_,y),n.p3(g,_,y)],N=[0,1,0];this.face(t,N,I[0],I[1],E,A),this.face(t,N,I[3],I[2],E,A);const S=(D,L,z,X,B,w)=>{if(D)return this.face(t,N,z,X,B);const C=n.p3(w,0,0),T=n.p3(0,0,0);this.face(e,[C[0]-T[0],0,C[2]-T[2]],n.p3(L,l,o),n.p3(L,l,a),n.p3(L,c,d))};S(h,s,I[0],I[3],A,-1),S(u,r,I[1],I[2],E,1);const x=[0,-1,0];this.face(t,x,I[0],I[1],E,A),this.face(t,x,I[3],I[2],E,A)}panel(t,e,n,s,r,o,a=.06,l=0){const c=Math.hypot(...o),h=[o[0]/c*a,o[1]/c*a],u=(d,p)=>[e[0]+(n[0]-e[0])*d+h[0],p,e[1]+(n[1]-e[1])*d+h[1]],f=l?Array.from({length:9},(d,p)=>{const v=Math.PI*p/8;return u((1+Math.cos(v))/2,r-l+l*Math.sin(v))}):[u(1,r),u(0,r)];this.face(t,[o[0],0,o[1]],u(0,s),u(1,s),...f)}build(t){const e=new Di;for(const n of new Set([...this.parts.keys(),...this.loose.keys()])){const s=this.parts.get(n)??[],r=this.loose.get(n);if(r){const a=new ye;a.setAttribute("position",new $t(r,3)),a.computeVertexNormals(),s.push(a)}if(!t[n])throw new Error(`Materiale mancante: ${n}`);const o=new Ie(V2(H2(s)),t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}}function V2(i,t=4.8){const e=i.getAttribute("position"),n=new Float32Array(e.count*2),[s,r,o]=[new W,new W,new W],a=new W,l=new W,c=new W(0,1,0);for(let h=0;h<e.count;h+=3){const u=[s,r,o].map((f,d)=>f.fromBufferAttribute(e,h+d));a.subVectors(r,s).cross(l.subVectors(o,s)).normalize(),l.crossVectors(c,a),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),a.cross(l),u.forEach((f,d)=>{n[2*(h+d)]=f.dot(l)/t,n[2*(h+d)+1]=f.dot(a)/t})}return i.setAttribute("uv",new Ge(n,2))}function Be(i,t){const e=nf(i)>0?1:-1,n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,(r[0]-o[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),l=s(r,i[(o+1)%n]),c=t/Math.max(.35,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*c,r[1]+(a[1]+l[1])*c]})}const _r=[130.4,70.7],lr=57.1194*Math.PI/180,Ua=(i,t)=>[_r[0]+Math.cos(lr)*i+Math.sin(lr)*t,_r[1]-Math.sin(lr)*i+Math.cos(lr)*t],G2=[[41.62,35.36],[40.49,44.74],[26.05,43.54],[25.45,47.84],[19.05,46.79],[14.17,75.75],[12.43,76.69],[5.42,75.7],[3.02,70.31],[1.91,65.11],[9.2,66.12],[9.34,66.78],[12.22,66.67],[15.32,48.39],[7.51,45.97],[7.94,44.25],[9.05,44.13],[10.21,33.87],[25.9,34.6],[26.98,22.32],[15.44,21.93],[15.63,13.44],[27.78,14.02],[27.84,3.58],[40.23,1.75],[41.74,14.85]],Sn={u:-.085,v:-30.325,turn:Math.atan2(1.67,23.37)},hr=i=>Sn.v+(i-Sn.u)*Math.tan(Sn.turn);function uo(i,t,e,n){const s=o=>n?o[t]>=e:o[t]<=e,r=[];return i.forEach((o,a)=>{const l=i[(a+1)%i.length];if(s(o)&&r.push(o),s(o)!==s(l)){const c=(e-o[t])/(l[t]-o[t]);r.push([o[0]+(l[0]-o[0])*c,o[1]+(l[1]-o[1])*c])}}),r}function Is(i,t,e,n,s){let r=i;return r=uo(r,0,t,!0),r=uo(r,0,e,!1),r=uo(r,1,n,!0),r=uo(r,1,s,!1),r}const Vh=[15983300,14929846,15058318,15785929,14394498,15258555,14469549,15325632],Gh=3.4;function W2(i,t,{ring:e,h:n,kind:s,seed:r}){const o=Mi(r),a=e.map(E=>t(...E)),l=Math.min(...a),c=a.reduce((E,I)=>E+I,0)/a.length+n,{planes:h,rise:u}=gl(e,s,.3,o),f=new Ot(Vh[Math.floor(o()*Vh.length)]).multiplyScalar(.94+o()*.12),d=[f.r,f.g,f.b],p=l-1,v=1-Math.floor(o()*8)/8,g=Math.floor(o()*8)/8,m=Qe.isClockWise(e.map(E=>new Et(...E)))?-1:1;e.forEach((E,I)=>{const N=e[(I+1)%e.length],S=Math.hypot(N[0]-E[0],N[1]-E[1]);if(S<.5)return;const x=Math.max(1,Math.round(S/Gh)),D=[(N[1]-E[1])*-m,0,(E[0]-N[0])*-m],L=Ju(E,N,h);for(let z=0;z<L.length-1;z++){const X=L[z],B=L[z+1];if(B-X<.001)continue;const w=$=>[E[0]+(N[0]-E[0])*$,E[1]+(N[1]-E[1])*$],[C,T]=[w(X),w(B)],P=c+Os(h,w(X+(B-X)*.001)),O=c+Os(h,w(B-(B-X)*.001)),V=$=>v-(c-$)/(Gh*1.03*8);i.poly("plaster",D,[[C[0],p,C[1]],[T[0],p,T[1]],[T[0],O,T[1]],[C[0],P,C[1]]],d,[[g+x*X/8,V(p)],[g+x*B/8,V(p)],[g+x*B/8,V(O)],[g+x*X/8,V(P)]])}});const M=.85+o()*.2;for(const{plane:E,triangle:I}of vl(e,[],h))i.poly("roof",[0,1,0],I.map(([N,S])=>[N,c+ln(E,[N,S]),S]),[M,M*.98,M*.96]);const[y,_]=[e.reduce((E,I)=>E+I[0],0)/e.length,e.reduce((E,I)=>E+I[1],0)/e.length],A=[y+(o()-.5)*2,_+(o()-.5)*3];if(o()<.75){const E=c+Os(h,A)-.25;i.box("wall",[A[0]-.3,A[0]+.3],[E,E+1.5],[A[1]-.3,A[1]+.3],14272171),i.box("dark",[A[0]-.34,A[0]+.34],[E+1.5,E+1.62],[A[1]-.34,A[1]+.34],4864819)}return{ring:e,top:c+u+1.7}}function Na(i,t,[e,n,s,r],o,a=1.8){const l=(f,d)=>Math.hypot(f[0]-d[0],f[1]-d[1]),c=Math.max(1,Math.ceil(Math.max(l(e,n),l(r,s))/a)),h=Math.max(1,Math.ceil(Math.max(l(n,s),l(e,r))/a)),u=(f,d)=>{const p=(1-d)*((1-f)*e[0]+f*n[0])+d*((1-f)*r[0]+f*s[0]),v=(1-d)*((1-f)*e[1]+f*n[1])+d*((1-f)*r[1]+f*s[1]);return[p,t(p,v)+.05,v]};for(let f=0;f<c;f++)for(let d=0;d<h;d++){const p=[u(f/c,d/h),u((f+1)/c,d/h),u((f+1)/c,(d+1)/h),u(f/c,(d+1)/h)];i.poly("paving",[0,1,0],p,o,p.map(([v,,g])=>[v/6.4,g/6.4]))}}function X2(i,t,e,n){const s=Be(e,-.9),r=(a,l)=>t(a,l)+3.2+2*(.5+.5*Math.sin(a*.55+l*.9)),o=[.66,.6,.54];for(const a of n){const l=e[a],c=e[(a+1)%e.length],h=s[a],u=s[(a+1)%e.length];i.poly("stone",[c[1]-l[1],0,-(c[0]-l[0])],[[l[0],t(...l)-.8,l[1]],[c[0],t(...c)-.8,c[1]],[c[0],r(...c),c[1]],[l[0],r(...l),l[1]]],o),i.poly("stone",[-(c[1]-l[1]),0,c[0]-l[0]],[[h[0],t(...h)-.8,h[1]],[u[0],t(...u)-.8,u[1]],[u[0],r(...u),u[1]],[h[0],r(...h),h[1]]],[o[0]*.9,o[1]*.9,o[2]*.9]),i.poly("stone",[0,1,0],[[l[0],r(...l),l[1]],[c[0],r(...c),c[1]],[u[0],r(...u),u[1]],[h[0],r(...h),h[1]]],[o[0]*1.1,o[1]*1.08,o[2]*1.05])}return{ring:e,top:Math.max(...e.map(a=>r(...a)))+.6}}function q2(i,t){const e=G2,s=[{ring:Is(e,27.8,45,1,24),h:8.2,kind:"gable",seed:11},{ring:Is(e,27.8,45,24,50),h:7.6,kind:"gable",seed:12},{ring:Is(e,15.5,27.9,13,22.3),h:7.4,kind:"hip",seed:13},{ring:Is(e,7,27,34.2,49),h:8,kind:"gable",seed:14},{ring:Is(e,0,20,49,66.5),h:7,kind:"gable",seed:15},{ring:Is(e,0,20,66.5,80),h:7.4,kind:"hip",seed:16},{ring:[[13.6,-2.2],[28.3,-2.2],[27.78,14.02],[15.63,13.44],[15.63,9.3],[13.5,9.3]],h:8.2,kind:"hip",seed:17}].map(a=>W2(i,t,a)),o=X2(i,t,[[13.56,-17.67],[24.66,-16.77],[24.97,-8.73],[28.59,-8.63],[28.3,-2.2],[13.6,-2.2]],[0,1,2,3]);return s.push({...o,holes:[[[14.5,-16.6],[24,-15.8],[24.1,-9],[27.7,-9],[27.5,-2.2],[14.5,-2.2]]]}),Na(i,t,[[14.4,-16.3],[24,-15.5],[24.1,-9.4],[14.4,-9.4]],[.55,.5,.45]),Na(i,t,[[14.4,-9.4],[27.7,-9.4],[27.5,-3.1],[14.4,-3.1]],[.55,.5,.45]),Na(i,t,[[12.7,22.1],[26.8,22.4],[25.8,34.4],[11.9,33.9]],[.8,.76,.7]),s}const Y2={stone:8,roof:4.8,plaster:6,wall:6,dark:6,paving:6.4};class sf{o;ea;ed;constructor(t,e,n){this.o=t,this.ea=e,this.ed=n}p([t,e,n]){return[this.o[0]+t*this.ea[0]+n*this.ed[0],e,this.o[1]+t*this.ea[1]+n*this.ed[1]]}d([t,e,n]){return[t*this.ea[0]+n*this.ed[0],e,t*this.ea[1]+n*this.ed[1]]}}const fo=new Ot,$2=(i,t=1)=>typeof i!="number"?[i[0]*t,i[1]*t,i[2]*t]:(fo.setHex(i),[fo.r*t,fo.g*t,fo.b*t]);class K2{frame=null;data=new Map;bucket(t){return this.data.has(t)||this.data.set(t,{p:[],n:[],c:[],uv:[]}),this.data.get(t)}get triangles(){let t=0;for(const e of this.data.values())t+=e.p.length/9;return t}poly(t,e,n,s,r){const o=this.frame;let a=o?n.map(g=>o.p(g)):n;const l=o?o.d(e):e,c=[0,0,0];for(let g=0;g<a.length;g++){const m=a[g],M=a[(g+1)%a.length];c[0]+=(m[1]-M[1])*(m[2]+M[2]),c[1]+=(m[2]-M[2])*(m[0]+M[0]),c[2]+=(m[0]-M[0])*(m[1]+M[1])}const h=Math.hypot(...c);if(h<1e-9)return;let u=a.map((g,m)=>m);c[0]*l[0]+c[1]*l[1]+c[2]*l[2]<0&&(u=u.reverse(),c[0]=-c[0],c[1]=-c[1],c[2]=-c[2]);const f=[c[0]/h,c[1]/h,c[2]/h];a=u.map(g=>a[g]);const d=r?u.map(g=>r[g]):this.drape(t,f,a),p=this.bucket(t),v=$2(s);for(let g=1;g<a.length-1;g++)for(const m of[0,g,g+1])p.p.push(...a[m]),p.n.push(...f),p.c.push(...v),p.uv.push(...d[m])}drape(t,e,n){const s=Y2[t];let r=[e[2],0,-e[0]];const o=Math.hypot(r[0],r[2]);o<.001?r=[1,0,0]:r=[r[0]/o,0,r[2]/o];const a=[e[1]*r[2]-e[2]*r[1],e[2]*r[0]-e[0]*r[2],e[0]*r[1]-e[1]*r[0]];return n.map(l=>[(l[0]*r[0]+l[1]*r[1]+l[2]*r[2])/s,(l[0]*a[0]+l[1]*a[1]+l[2]*a[2])/s])}quad(t,e,n,s,r,o,a,l){this.poly(t,e,[n,s,r,o],a,l)}box(t,[e,n],[s,r],[o,a],l,c={}){const h=(u,f,d)=>[u,f,d];this.poly(t,[1,0,0],[h(n,s,o),h(n,s,a),h(n,r,a),h(n,r,o)],l),this.poly(t,[-1,0,0],[h(e,s,o),h(e,s,a),h(e,r,a),h(e,r,o)],l),this.poly(t,[0,1,0],[h(e,r,o),h(n,r,o),h(n,r,a),h(e,r,a)],l),this.poly(t,[0,0,1],[h(e,s,a),h(n,s,a),h(n,r,a),h(e,r,a)],l),c.back!==!1&&this.poly(t,[0,0,-1],[h(e,s,o),h(n,s,o),h(n,r,o),h(e,r,o)],l),c.bottom&&this.poly(t,[0,-1,0],[h(e,s,o),h(n,s,o),h(n,s,a),h(e,s,a)],l)}walls(t,e,n,s,r,o={}){const a=o.closed??!0,l=a?J2(e)>0?1:-1:o.side??1,c=a?e.length:e.length-1;for(let h=0;h<c;h++){const u=e[h],f=e[(h+1)%e.length],d=Math.hypot(f[0]-u[0],f[1]-u[1]);if(d<.001)continue;const p=[(f[1]-u[1])*l,0,(u[0]-f[0])*l],v=[[u[0],n(...u),u[1]],[f[0],n(...f),f[1]],[f[0],s(...f),f[1]],[u[0],s(...u),u[1]]];this.poly(t,p,v,r,o.uvOf?.(h,d,Math.min(v[0][1],v[1][1]),Math.max(v[2][1],v[3][1])))}}cap(t,e,n,s,r=!1){const o=e.map(([a,l])=>new Et(a,l));for(const[a,l,c]of Qe.triangulateShape(o,[]))this.poly(t,[0,r?-1:1,0],[[e[a][0],n,e[a][1]],[e[l][0],n,e[l][1]],[e[c][0],n,e[c][1]]],s)}meshes(t){const e=new Di;for(const[n,s]of this.data){const r=new ye;r.setAttribute("position",new $t(s.p,3)),r.setAttribute("normal",new $t(s.n,3)),r.setAttribute("color",new $t(s.c,3)),r.setAttribute("uv",new $t(s.uv,2));const o=new Ie(r,t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}}const J2=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;function rf(i,t,e){if(typeof document>"u")return null;const n=Mi(t),s=document.createElement("canvas");s.width=s.height=i;const r=s.getContext("2d");r.fillStyle=e.mortar,r.fillRect(0,0,i,i);const o=e.palette.reduce((d,[p])=>d+p,0),a=()=>{let d=n()*o;for(const[p,v]of e.palette)if(d-=p,d<=0)return v;return e.palette[0][1]},l=[];for(let d=0;d<i;){const p=e.courses[Math.floor(n()*e.courses.length)];l.push(i-d-p<e.courses[0]*.6?i-d:p),d+=l[l.length-1]}let c=0;for(const d of l){const p=[];for(let g=0;g<i;){const m=e.blocks[0]+n()*(e.blocks[1]-e.blocks[0]);p.push(i-g-m<e.blocks[0]*.6?i-g:m),g+=p[p.length-1]}let v=0;for(const g of p){const[m,M,y]=a(),_=(n()-.5)*11,A=r.createLinearGradient(0,c,0,c+d);A.addColorStop(0,`rgb(${m+_+10},${M+_+9},${y+_+8})`),A.addColorStop(1,`rgb(${m+_-8},${M+_-8},${y+_-8})`),r.fillStyle=A,r.fillRect(v+1.5,c+1.5,g-3,d-3),v+=g}c+=d}for(let d=0;d<e.stains;d++){const p=n()*i,v=6+n()*26,g=60+n()*260,m=n()*i,M=r.createLinearGradient(0,m,0,m+g);M.addColorStop(0,"rgba(70,60,50,0)"),M.addColorStop(.3,`rgba(70,60,50,${.05+n()*.1})`),M.addColorStop(1,"rgba(70,60,50,0)"),r.fillStyle=M,r.fillRect(p,m,v,g),m+g>i&&r.fillRect(p,m-i,v,g)}const h=r.getImageData(0,0,i,i),u=h.data;for(let d=0;d<u.length;d+=4){const p=(n()-.5)*e.grain;u[d]+=p,u[d+1]+=p,u[d+2]+=p}r.putImageData(h,0,0);const f=new al(s);return f.wrapS=f.wrapT=Hs,f.colorSpace=je,f.anisotropy=4,f}const Z2=()=>rf(1024,4417,{mortar:"#a69c8b",courses:[38,44,50,56],blocks:[75,190],grain:14,stains:44,palette:[[60,[208,198,181]],[16,[196,189,175]],[12,[216,197,174]],[3,[178,171,159]],[2,[206,174,146]],[9,[222,214,198]]]}),j2=()=>rf(1024,8821,{mortar:"#8d857a",courses:[86,104,120,138],blocks:[96,230],grain:16,stains:0,palette:[[60,[204,197,184]],[20,[192,187,176]],[10,[212,204,189]],[6,[178,171,160]],[4,[198,184,164]]]});function Q2(){const i=(t,e=16777215)=>new Bn({color:e,map:t,vertexColors:!0});return{stone:Ui(i(Z2(),16183788),"plaster"),roof:Ui(i(ki("roof"),13413267),"tiles"),plaster:Ui(i(ki("plaster")),"plaster"),wall:Ui(i(null),"plaster"),dark:i(null),paving:i(j2())}}const Oe={half:11.85,nave:5.35,aisle:12.7,eave:16.4,apex:18.1,cornice:9.2,outerEave:9.97,thick:1.6},he=i=>[i*1.34,i*1.31,i*1.26],as=[.42,.41,.4],Wh=[1.06,1.05,1.03],of=2959654,t_=4663581,e_=7307673,Yc=2763312,Xh=2759701;function Fa(i,t,e,n,s=6){const r=n-e,o=(r*r+i*i)/(2*i),a=Math.acos((o-i)/o),l=[],c=[];for(let h=0;h<=s;h++){const u=a*h/s,f=i-o+o*Math.cos(u),d=e+o*Math.sin(u);c.push([f,d]),l.push([-f,d])}return[[-i,t],...l,...c.reverse().slice(1),[i,t]]}function n_(i,t,e,n,s){for(let r=0;r<t.length-1;r++)i.quad("stone",[0,0,1],[t[r][0],t[r][1],n],[t[r+1][0],t[r+1][1],n],[e[r+1][0],e[r+1][1],n],[e[r][0],e[r][1],n],s)}function i_(i,t,e,n,s,r,o){for(let a=0;a<t.length-1;a++){const[l,c]=[t[a],t[a+1]],h=r?-1:1,u=[h*((l[0]+c[0])/2-s[0]),h*((l[1]+c[1])/2-s[1]),0];i.quad("stone",u,[l[0],l[1],e],[c[0],c[1],e],[c[0],c[1],n],[l[0],l[1],n],o)}}function qh(i,t,e,n,s){const r=p=>p.map(([v,g])=>[v+t,g]),o=[...e.map(p=>r(Fa(p.hw,0,p.spring,p.apex))),r(Fa(n.hw,0,n.spring,n.apex))],a=[t,n.spring*.8],l=[0,...e.map(p=>p.depth),.04];e.forEach((p,v)=>n_(i,o[v],o[v+1],p.depth,he(p.tint))),o.forEach((p,v)=>i_(i,p,l[v],l[v+1],a,l[v+1]<l[v],he(v?.82:.92)));const c=o[o.length-1];i.poly("dark",[0,0,1],c.map(([p,v])=>[p,v,.05]),of);const h=r(Fa(n.hw*.93,.05,n.spring,n.apex-.12));i.poly("dark",[0,0,1],h.map(([p,v])=>[p,v,.1]),t_);const u=n.spring;i.box("dark",[t-.025,t+.025],[.05,u],[.1,.13],Yc);const f=s,d=Math.floor((u-.4)/.6);for(let p=1;p<f;p++){const v=t-n.hw*.93+n.hw*1.86*p/f;Math.abs(v-t)>.06&&i.box("dark",[v-.014,v+.014],[.2,u],[.1,.12],Xh)}for(let p=0;p<=d;p++)i.box("dark",[t-n.hw*.93,t+n.hw*.93],[.3+p*.6-.014,.3+p*.6+.014],[.1,.12],Xh);for(const p of[-1,1])e.slice(0,3).forEach((v,g)=>{if(g===1)return;const m=(e[g].hw+e[g+1].hw)/2,M=t+p*m;i.box("stone",[M-.1,M+.1],[.15,v.spring-.22],[0,v.depth+.05],he(1.1)),i.box("stone",[M-.17,M+.17],[v.spring-.22,v.spring+.08],[0,v.depth+.1],he(1.04))})}function af(i,t,e,n,s,r,o,a=24){i.poly(r,[0,0,1],Array.from({length:a},(l,c)=>[t+n*Math.cos(c*2*Math.PI/a),e+n*Math.sin(c*2*Math.PI/a),s]),o)}function Ii(i,t,e,n,s,r,o,a=32){for(let l=0;l<a;l++){const c=l*2*Math.PI/a,h=(l+1)*2*Math.PI/a,u=(f,d)=>[t+f*Math.cos(d),e+f*Math.sin(d),r];i.quad("stone",[0,0,1],u(s,c),u(s,h),u(n,h),u(n,c),o),i.quad("stone",[Math.cos((c+h)/2),Math.sin((c+h)/2),0],[t+s*Math.cos(c),e+s*Math.sin(c),0],[t+s*Math.cos(h),e+s*Math.sin(h),0],u(s,h),u(s,c),he(.9))}}function s_(i,t){af(i,0,t,1.9,.06,"dark",e_,32);for(let n=-2;n<=2;n++){const s=n*1.9/3,r=Math.sqrt(1.9*1.9-s*s);i.box("dark",[s-.022,s+.022],[t-r,t+r],[.06,.09],Yc),i.box("dark",[-r,r],[t+s-.022,t+s+.022],[.06,.09],Yc)}Ii(i,0,t,1.9,1.9+.2,.1,he(.62)),Ii(i,0,t,1.9+.2,1.9+.75,.12,he(1.32)),Ii(i,0,t,1.9+.75,1.9+.87,.1,he(.7)),Ii(i,0,t,1.9+.87,1.9+1.4,.2,he(1.24)),Ii(i,0,t,1.9+1.4,1.9+1.62,.26,he(.86)),r_(i,t,1.9+1.62,1.9+1.95,.5)}function r_(i,t,e,n,s){const o=(a,l)=>[a*Math.cos(l*Math.PI/18),t+a*Math.sin(l*Math.PI/18)];for(let a=0;a<18;a++){const[l,c,h,u]=[o(e,a),o(e,a+1),o(n,a+1),o(n,a)],f=(a+.5)*Math.PI/18,d=([p,v],g)=>[p,v,g];i.quad("stone",[0,0,1],d(l,s),d(c,s),d(h,s),d(u,s),he(.74)),i.quad("stone",[Math.cos(f),Math.sin(f),0],d(u,0),d(h,0),d(h,s),d(u,s),as),i.quad("stone",[-Math.cos(f),-Math.sin(f),0],d(l,0),d(c,0),d(c,s),d(l,s),he(.8))}}function o_(i,t,e){af(i,t,e,.72,.06,"dark",of,16);for(const n of[Math.PI/4,3*Math.PI/4]){const s=Math.cos(n),r=Math.sin(n),o=.07,a=.68,l=(c,h)=>[t+c*s-h*r,e+c*r+h*s,.09];i.quad("stone",[0,0,1],l(-a,-o),l(a,-o),l(a,o),l(-a,o),he(.95))}Ii(i,t,e,.72,1.12,.12,he(1.3),20),Ii(i,t,e,1.12,1.24,.1,he(.66),20),Ii(i,t,e,1.24,1.62,.28,he(1.12),20)}function Yh(i,t,e,n){const s=[[0,-.4],[.78,-.4],[.78,n-.5],[0,n]],r=(o,a,l)=>{const c=[0,-(a[0]-o[0]),a[1]-o[1]];i.quad("stone",c,[t,o[1],o[0]],[e,o[1],o[0]],[e,a[1],a[0]],[t,a[1],a[0]],l)};s.forEach((o,a)=>{const l=s[(a+1)%s.length];a!==3&&r(o,l,a===2?as:he(.98))});for(const[o,a]of[[t,-1],[e,1]])i.poly("stone",[a,0,0],s.map(([l,c])=>[o,c,l]),he(.88));i.box("stone",[t-.06,e+.06],[-.4,.6],[0,.9],he(.84)),i.box("stone",[t-.08,e+.08],[5.5,5.66],[0,.92],as)}function a_(i,t,e,n){const s=[[t-.3,e+.45,.8],[t+.3,e+.45,.8],[t+.3,e-.1,.8],[t,e-.5,.8],[t-.3,e-.1,.8]];i.poly("dark",[0,0,1],s,n?9058864:4153228),i.poly("dark",[0,0,1],s.map(([r,o,a])=>[t+(r-t)*.62,e+(o-e)*.62-.02,a+.01]),n?12888674:13618621)}function c_(i){const t=Math.cos(Sn.turn),e=Math.sin(Sn.turn),n=Oe;i.frame=new sf([Sn.u,Sn.v],[t,e],[e,-t]);const s=n.half,r=n.nave;i.box("stone",[-s,s],[-.4,n.cornice],[-1.6,0],he(1),{back:!1});for(const a of[-1,1]){const l=(c,h,u)=>[a*c,h,u];i.poly("stone",[0,0,1],[l(r,n.cornice,0),l(s,n.cornice,0),l(s,n.outerEave,0),l(r,n.aisle,0)],he(1)),i.poly("stone",[a,0,0],[l(s,n.cornice,-1.6),l(s,n.cornice,0),l(s,n.outerEave,0),l(s,n.outerEave,-1.6)],he(.95)),i.poly("stone",[0,1,0],[l(r,n.aisle+.06,.15),l(s,n.outerEave+.06,.15),l(s,n.outerEave+.06,-1.6),l(r,n.aisle+.06,-1.6)],he(.8)),i.poly("stone",[0,0,1],[l(r,n.aisle-.02,.15),l(s,n.outerEave-.02,.15),l(s,n.outerEave+.2,.3),l(r,n.aisle+.2,.3)],as)}i.box("stone",[-r,r],[n.cornice,12.6],[-1.6,0],he(1),{back:!1}),i.box("stone",[-r,r],[12.6,n.eave],[-1.6,0],Wh,{back:!1});const o=(a,l,c)=>[a,l,c];i.poly("stone",[0,0,1],[o(-r,n.eave,0),o(r,n.eave,0),o(0,n.apex,0)],Wh);for(const a of[-1,1]){const l=o(a*r,n.eave,0),c=o(0,n.apex,0);i.poly("stone",[a,1,0],[[l[0]+a*.12,l[1]-.02,.18],[0,n.apex+.22,.18],[0,n.apex+.22,-1.6],[l[0]+a*.12,l[1]-.02,-1.6]],he(.72)),i.poly("stone",[0,0,1],[[l[0]+a*.12,l[1]-.02,.18],[0,n.apex+.22,.18],[c[0],c[1],.18],[l[0],l[1]-.26,.18]],as)}for(const a of[-1,1])Yh(i,a*9.25,a*s,8.1),Yh(i,a*4.55,a*5.95,8.1),a_(i,a*5.25,4.4,a>0),i.box("stone",[a*3.55-.1,a*3.55+.1],[n.cornice+.2,12.6],[0,.22],he(1.08)),i.box("stone",[a*3.55-.15,a*3.55+.15],[10.8,11],[0,.26],he(1.1)),o_(i,a*7.45,7.3);i.box("stone",[-s,s],[n.cornice-.35,n.cornice-.1],[0,.24],he(1.12)),i.box("stone",[-s,s],[n.cornice-.1,n.cornice+.06],[0,.36],as);for(const a of[-1,1])i.box("stone",a<0?[-4.5,-2.6]:[2.6,4.5],[6.9,7.06],[0,.22],as);i.box("stone",[-s,s],[3.95,4.05],[0,.1],he(1.04)),i.box("stone",[-s,s],[-.4,.6],[0,.12],he(.86)),s_(i,12.2),qh(i,0,[{hw:2.9,spring:3.9,apex:6.9,depth:.36,tint:1.22},{hw:2.55,spring:3.7,apex:6.55,depth:.22,tint:.9},{hw:2.25,spring:3.5,apex:6.25,depth:.36,tint:1.25},{hw:1.95,spring:3.3,apex:5.95,depth:.14,tint:.85}],{hw:1.7,spring:3.1,apex:5.6},6);for(const a of[-1,1])qh(i,a*7.75,[{hw:1.7,spring:2.8,apex:4.65,depth:.3,tint:1.22},{hw:1.5,spring:2.65,apex:4.45,depth:.18,tint:.9},{hw:1.32,spring:2.5,apex:4.25,depth:.3,tint:1.25},{hw:1.15,spring:2.4,apex:4.1,depth:.12,tint:.85}],{hw:1,spring:2.3,apex:3.95},2);i.box("stone",[-.1,.1],[n.apex+.2,n.apex+2],[-.1,.1],he(.9)),i.box("stone",[-.5,.5],[n.apex+1.35,n.apex+1.55],[-.1,.1],he(.9)),i.frame=null}const Wn=Oe.nave,Hn=i=>hr(i)+Oe.thick/Math.cos(Sn.turn),ir=i=>Oe.aisle-.42*(Math.abs(i)-Wn),yn=i=>[i,i*.97,i*.94],Pn={half:7.1,cv:15.3},Ve={nave:15126961,trim:15786440,tiburio:14467750,tiburioTrim:15718581,cornice:13872514,window:3814192};function mi(i,t,e,n,s,r,o,a,l,c,h,u){const f=(p,v)=>[e[0]+n[0]*(r+p)+s[0]*h,v,e[1]+n[1]*(r+p)+s[1]*h],d=[f(-o,a),f(o,a)];if(c>0)for(let p=0;p<=8;p++){const v=Math.PI*p/8;d.push(f(o*Math.cos(v),l-c+c*Math.sin(v)))}else d.push(f(o,l),f(-o,l));i.poly(t,[s[0],0,s[1]],d,u)}const cf=(i,t,e,n,s,r,o,a)=>{mi(i,"wall",t,e,n,s,r+.14,o-.12,a+.14,r+.14,.02,Ve.trim),mi(i,"dark",t,e,n,s,r,o,a,r,.05,Ve.window)};function Lr(i,[t,e,n,s],r,o,a,l){const c=(t+e)/2,h=(n+s)/2,u=(e-t)/2,f=(s-n)/2,d=Math.min(u,f),p=o/d,v=r-p*a,g=r+o,m=u+a,M=f+a,y=[[c-m,v,h-M],[c+m,v,h-M],[c+m,v,h+M],[c-m,v,h+M]],_=u>f,A=_?[c-(u-d),g,h]:[c,g,h-(f-d)],E=_?[c+(u-d),g,h]:[c,g,h+(f-d)],I=[0,1,0],N=Math.abs(u-f)<1e-6,S=(...x)=>i.poly("roof",I,x,l);if(N){for(let x=0;x<4;x++)S(y[x],y[(x+1)%4],A);return}_?(S(y[0],y[1],E,A),S(y[3],y[2],E,A),S(y[0],y[3],A),S(y[1],y[2],E)):(S(y[0],y[3],E,A),S(y[1],y[2],E,A),S(y[0],y[1],A),S(y[3],y[2],E))}function l_(i,[t,e,n,s],r,o,a,l,c,h=[!0,!0]){const u=(t+e)/2,f=(o-r)/((e-t)/2),d=r-f*a,p=(e-t)/2+a,v=[0,1,0];for(const g of[-1,1])i.poly("roof",v,[[u+g*p,d,n-a],[u,o,n-a],[u,o,s+a],[u+g*p,d,s+a]],l);h.forEach((g,m)=>{g&&i.poly("wall",[0,0,m?1:-1],[[t,r,m?s:n],[e,r,m?s:n],[u,o,m?s:n]],c)})}function h_(i,t){const e=Pn.cv-Pn.half,n=(Oe.apex-Oe.eave)/Wn,s=(o,a)=>t(o,a)-.8;i.walls("stone",[[11.6,-29.49],[11.68,-24.48],[13.22,-24.21],[13.56,-17.67],[13.5,9.3]],s,ir,yn(.74),{closed:!1}),i.walls("stone",[[-12.24,9.3],[-11.77,-31.16]],s,ir,yn(.78),{closed:!1});for(const o of[-10,2]){const a=13.56-.06*(o+17.67)/26.97;mi(i,"stone",[a,0],[0,1],[1,0],o,.95,4.4,8.3,.95,.03,11034435),mi(i,"dark",[a,0],[0,1],[1,0],o,.55,4.9,8,.55,.06,Ve.window)}const r=o=>{const a=o>0?[[12.1,Hn(12.1)],[12.18,-24.48],[13.72,-24.21],[14.06,-17.67],[14,9.3]]:[[-12.74,9.3],[-12.29,Hn(-12.29)]],l=o>0?[[Wn,Hn(Wn)],...a,[Wn,9.3]]:[[-Wn,Hn(-Wn)],[-Wn,9.3],...a],c=l.map(([h,u])=>new Et(h,u));for(const[h,u,f]of Qe.triangulateShape(c,[]))i.poly("roof",[0,1,0],[h,u,f].map(d=>[l[d][0],ir(l[d][0]),l[d][1]]),yn(.86));i.walls("wall",a,h=>ir(h)-.24,ir,Ve.trim,{closed:!1})};r(1),r(-1),i.box("roof",[-.2,.2],[Oe.apex-.12,Oe.apex+.2],[Hn(0),e],yn(.78));for(let o=-25;o<=3;o+=5.6){const a=-11.77-.0116*(o+31.16);mi(i,"wall",[a,0],[0,1],[-1,0],o,.66,3.9,8.5,.66,.03,Ve.trim),mi(i,"dark",[a,0],[0,1],[-1,0],o,.46,4.3,8.2,.46,.06,Ve.window)}for(const o of[-1,1]){const a=o*Wn,l=Hn(a),c=e;i.poly("wall",[o,0,0],[[a,12.3,l],[a,12.3,c],[a,Oe.eave,c],[a,Oe.eave,l]],Ve.nave);const h=11,u=l+.9,f=c-.9;for(let v=0;v<=h;v++){const g=u+(f-u)*v/h;i.box("wall",o>0?[a,a+.16]:[a-.16,a],[12.6,Oe.eave-.55],[g-.24,g+.24],Ve.trim)}for(let v=0;v<h;v++)cf(i,[a,0],[0,1],[o,0],u+(f-u)*(v+.5)/h,.4,13.6,14.9);i.box("wall",o>0?[a,a+.3]:[a-.3,a],[Oe.eave-.65,Oe.eave-.1],[l,c],Ve.trim);for(let v=l+.5;v<c-.3;v+=.72)i.box("dark",o>0?[a+.3,a+.31]:[a-.31,a-.3],[Oe.eave-.55,Oe.eave-.25],[v,v+.34],Ve.cornice);const d=o*(Wn+.6),p=Oe.eave-.6*n;i.poly("wall",[o,0,0],[[d,p-.26,Hn(d)],[d,p-.26,c],[d,p,c],[d,p,Hn(d)]],Ve.trim),i.poly("roof",[0,1,0],[[d,p,Hn(d)],[0,Oe.apex,Hn(0)],[0,Oe.apex,c],[d,p,c]],yn(1))}}function u_(i,t){const{half:e,cv:n}=Pn,s=9,r=25,o=n-e,a=n+e,l=[{at:[-e,0],t:[0,1],n:[-1,0]},{at:[e,0],t:[0,1],n:[1,0]},{at:[0,o],t:[1,0],n:[0,-1]},{at:[0,a],t:[1,0],n:[0,1]}];i.walls("wall",[[-e,o],[e,o],[e,a],[-e,a]],(c,h)=>Math.min(s,t(c,h)-.5),()=>r,Ve.tiburio);for(const{at:c,t:h,n:u}of l){const f=u[0]?n:0;mi(i,"wall",c,h,u,f,4.7,20.1,23.4,0,.04,Ve.tiburioTrim);for(let d=0;d<4;d++)mi(i,"dark",c,h,u,f+(d-1.5)*2.15,.68,20.5,23.1,.68,.09,Ve.window);for(let d=0;d<5;d++){const p=c[0]+h[0]*(f+(d-2)*2.15)+u[0]*.1,v=c[1]+h[1]*(f+(d-2)*2.15)+u[1]*.1,g=u[0]?[.09,.11]:[.11,.09];i.box("wall",[p-g[0],p+g[0]],[20.2,23.3],[v-g[1],v+g[1]],Ve.tiburioTrim)}for(let d=0;d<26;d++)mi(i,"dark",c,h,u,f+(d-12.5)*.52,.13,23.95,24.35,0,.51,Ve.window)}for(const[c,h,u,f]of[[19.85,20.1,.16,Ve.tiburioTrim],[23.85,24.45,.5,Ve.cornice]])for(const d of[-1,1])i.box("wall",d>0?[e,e+u]:[-e-u,-e],[c,h],[o-u,a+u],f),i.box("wall",[-e,e],[c,h],d>0?[a,a+u]:[o-u,o],f);Lr(i,[-e-.1,e+.1,o-.1,a+.1],r,3.4,.9,[1,1,1])}function f_(i,t){const n=(a,l)=>t(a,l)-.8,s=Pn.half,r=[[-13.21,9.29],[-s,9.3],[-s,21.6],[-9.15,21.25],[-13.79,21.02]],o=[[s,9.3],[15.63,9.3],[15.63,13.44],[15.44,21.93],[s,21.6]];for(const a of[r,o])i.walls("stone",a,n,()=>11,yn(.8));Lr(i,[-13.6,-s,9.3,21.5],11,2.7,.45,yn(.92)),Lr(i,[s,15.6,9.3,21.6],11,2.8,.45,yn(.92)),cf(i,[-13.5,0],[0,1],[-1,0],15.3,.75,6.4,9.5)}function d_(i,t){const e=(s,r)=>t(s,r)-.8,n=[[12.85,21.78],[11.77,33.95],[10.21,33.87],[9.05,44.13],[-9.32,43.33],[-8.71,37.26],[-.07,37.92],[.24,33.06],[-6.7,32.69],[-9.16,26.47],[-9.15,21.25]];i.walls("stone",n,e,()=>10.4,yn(.8)),l_(i,[-9.15,12.3,21.6,33.4],10.4,14.3,.45,yn(.9),Ve.nave,[!1,!0]),Lr(i,[.2,10.4,33.4,37.6],9.8,1.8,.4,yn(.88)),Lr(i,[-9.3,9.6,37.5,44.1],10.2,2.8,.45,yn(.9))}function p_(i,t){h_(i,t),f_(i,t),u_(i,t),d_(i,t);const e=Pn.half+1,n=Oe.aisle+.2;return[{ring:[[-6,hr(-6)],[6,hr(6)],[6,9.3],[-6,9.3]],top:Oe.apex+.3},{ring:[[-11.77,-31.16],[-6,hr(-6)],[-6,9.3],[-12.24,9.3]],top:n},{ring:[[6,hr(6)],[11.6,-29.49],[11.68,-24.48],[13.22,-24.21],[13.56,-17.67],[13.5,9.3],[6,9.3]],top:n},{ring:[[-13.21,9.29],[-7.1,9.3],[-7.1,21.6],[-9.15,21.25],[-13.79,21.02]],top:14},{ring:[[Pn.half,9.3],[15.63,9.3],[15.63,13.44],[15.44,21.93],[Pn.half,21.6]],top:14.1},{ring:[[-e,Pn.cv-e],[e,Pn.cv-e],[e,Pn.cv+e],[-e,Pn.cv+e]],top:28.5},{ring:[[12.85,21.78],[12.2,33.4],[.2,33.4],[-6.7,32.69],[-9.16,26.47],[-9.15,21.25]],top:14.6},{ring:[[.24,33.06],[11.77,33.95],[10.21,33.87],[9.05,44.13],[-9.32,43.33],[-8.71,37.26],[-.07,37.92]],top:13.3}]}function m_(){const i=[{d0:0,d1:1.3,y:0}];let t=1.3;for(let e=1;e<=9;e++)i.push({d0:t,d1:t+.42,y:-.16*e}),t+=.42;i[i.length-1].d1=t=8.8;for(let e=1;e<=12;e++)i.push({d0:t,d1:t+.55,y:-1.44-.17*e}),t+=.55;return{levels:i,end:t}}const g_=[.5,.49,.46],v_=[.2,.195,.185],$h=[.92,.91,.89],__=i=>{const t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};function x_(i,t){const e=Math.cos(Sn.turn),n=Math.sin(Sn.turn),s=new sf([Sn.u,Sn.v],[e,n],[n,-e]);i.frame=s;const r=(x,D)=>{const[L,,z]=s.p([x,0,D]);return t(L,z)},{levels:o,end:a}=m_(),l=13.2,c=-13.2,h=.75,u=.05,f=Array.from({length:Math.round((l-c)/h)+1},(x,D)=>c+D*h),d=(x,D,L)=>Math.max(x,r(D,L)+u),p=(x,D)=>{for(let L=0;L<f.length-1;L++){const[z,X]=[f[L],f[L+1]],B=(w,C)=>[w,d(x.y,w,C),C];i.poly("paving",[0,1,0],[B(z,x.d0),B(X,x.d0),B(X,x.d1),B(z,x.d1)],D,[[z/6.4,x.d0/6.4],[X/6.4,x.d0/6.4],[X/6.4,x.d1/6.4],[z/6.4,x.d1/6.4]])}},v=(x,D)=>{const L=x.d1;for(let z=0;z<f.length-1;z++){const[X,B]=[f[z],f[z+1]],w=d(x.y,X,L),C=d(x.y,B,L),T=d(D.y,X,L),P=d(D.y,B,L);w-T<.004&&C-P<.004||i.poly("paving",[0,0,1],[[X,T,L],[B,P,L],[B,C,L],[X,w,L]],v_)}},g=(x,D,L)=>{const z=d(x.y,D,x.d0),X=d(x.y,D,x.d1),B=r(D,x.d0)-.6,w=r(D,x.d1)-.6;z-B<.6&&X-w<.6||i.poly("stone",[L,0,0],[[D,B,x.d0],[D,w,x.d1],[D,X,x.d1],[D,z,x.d0]],[.66,.63,.59])};o.forEach((x,D)=>{p(x,D===0?$h:g_),D+1<o.length&&v(x,o[D+1]),g(x,l,1),g(x,c,-1)});const m=o[o.length-1];v(m,{y:-99});const M=c,y=17,_=24,A=Math.round((_-a)/1.5),E=Array.from({length:A+1},(x,D)=>a+D*(_-a)/A),I=Array.from({length:Math.round((y-M)/1.5)+1},(x,D)=>M+D*(y-M)/Math.round((y-M)/1.5)),N=(x,D)=>__(Math.min(x-M,y-x,_-D)/1.8),S=(x,D)=>r(x,D)+.04+.04*N(x,D);for(let x=0;x<E.length-1;x++)for(let D=0;D<I.length-1;D++){const L=(C,T)=>[C,S(C,T),T],[z,X,B,w]=[I[D],I[D+1],E[x],E[x+1]];i.poly("paving",[0,1,0],[L(z,B),L(X,B),L(X,w),L(z,w)],$h,[[z/6.4,B/6.4],[X/6.4,B/6.4],[X/6.4,w/6.4],[z/6.4,w/6.4]])}i.frame=null}function M_(i,t){const e=t(..._r)+2.35,n=(a,l)=>t(...Ua(a,l))-e,s=new K2;c_(s);const r=[...p_(s,n),...q2(s,n)];x_(s,n);const o=s.meshes(Q2());return o.name="Duomo di Cosenza",o.position.set(_r[0],e,_r[1]),o.rotation.y=lr,i.add(o),r.map(({ring:a,top:l,holes:c})=>({ring:a.map(([h,u])=>Ua(h,u)),top:e+l,holes:c?.map(h=>h.map(([u,f])=>Ua(u,f)))}))}function y_(i,t){return[...M_(i,t),...k2(i,t)]}function S_(i,t){const e=new Vp(16772563,2.59),n=new W(-.84,.94,.32).normalize();e.position.copy(n).multiplyScalar(1100),e.position.y+=276,e.target.position.set(0,276,0),e.castShadow=!0;const s=t?1536:4096;e.shadow.mapSize.set(s,s),Object.assign(e.shadow.camera,{near:40,far:2200,left:-685,right:685,top:650,bottom:-650}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.38,e.shadow.bias=-6e-5,e.shadow.radius=1.7,i.add(e,e.target,new zp(15004159,16770771,1.76)),i.fog=new ol(12834785,426e-6);const r=new Ie(new Bi(9400,40,22),new _i({side:an,depthWrite:!1,uniforms:{lightDir:{value:n}},vertexShader:`
      varying vec3 v;
      void main() {
        v=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 v;
      uniform vec3 lightDir;
      float hash(vec2 p) {
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main() {
        vec3 d=normalize(v);
        float h=max(0.,d.y);
        vec3 col=mix(vec3(.64,.77,.84),vec3(.115,.396,.73),smoothstep(.0,.48,pow(h,.78)));
        col=mix(col,vec3(.036,.202,.545),smoothstep(.36,1.,h));
        vec2 u=(d.xz/(h+.04))*vec2(1.2,2.4)+14.;
        float n=noise(u)*.53+noise(2.17*u)*.27+noise(4.4*u)*.14+noise(9.*u)*.06;
        float clouds=smoothstep(.56,.74,n)*smoothstep(.025,.19,h);
        col=mix(col,vec3(.94,.949,.947),.71*clouds);
        float sun=max(0.,dot(d,lightDir));
        col+=vec3(1.,.86,.56)*(.22*pow(sun,9.)+.36*pow(sun,190.)+smoothstep(.99989,.99999,sun));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));return r.renderOrder=-5,r.frustumCulled=!1,i.add(r),r}function b_(i,t,e,n){for(const s of[!1,!0]){const r=s?750:6e3,o=s?e:n,a=[];for(let p=-r;p<=r;p+=s?5:p<-1500||p>=1500?60:30)a.push(p);const l=a.length,c=new Float32Array(l*l*3),h=new Float32Array(l*l*2),u=new ye,f=new Map;for(let p=0;p<l;p++)for(let v=0;v<l;v++){const g=p*l+v,m=a[v],M=a[p];if(c[3*g]=m,c[3*g+1]=t(m,M),c[3*g+2]=M,h[2*g]=.5+m/(2*r),h[2*g+1]=.5-M/(2*r),p===l-1||v===l-1||!s&&Math.max(Math.abs(m+15),Math.abs(M+15))<750)continue;const y=Math.floor(p/50)*10+Math.floor(v/50);f.has(y)||f.set(y,[]),f.get(y).push(g,g+l,g+1,g+1,g+l,g+l+1)}u.setAttribute("position",new Ge(c,3)),u.setAttribute("uv",new Ge(h,2)),u.setIndex([...f.values()].flat()),u.computeVertexNormals(),o.colorSpace=je,o.anisotropy=4;const d=new Bn({map:o});d.onBeforeCompile=p=>{p.vertexShader=`varying vec2 vGround;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = position.xz;`),p.fragmentShader=`varying vec2 vGround;
        float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
        `+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        {
          float dist=length(vViewPosition);
          float luma=dot(diffuseColor.rgb,vec3(.3,.55,.15));
          float woody=1.-smoothstep(.07,.16,luma);
          float near=1.-smoothstep(40.,380.,dist), near2=1.-smoothstep(10.,70.,dist);
          float grain=(n2(vGround*.7)-.5)*.5+(n2(vGround*2.3+9.1)-.5)*.34+(n2(vGround*6.1+3.7)-.5)*.2+(n2(vGround*17.+1.3)-.5)*.12*near2;
          float blot=n2(vGround*.075+4.2)-.5;
          float crowns=(n2(vGround*.16+1.7)-.5)*.5+(n2(vGround*.42+8.3)-.5)*.35;
          float far=smoothstep(120.,900.,dist)*(1.-smoothstep(3000.,7000.,dist));
          diffuseColor.rgb*=1.+grain*near*(1.-.5*woody)+blot*.3*near+crowns*woody*(.45+.55*far)*(.4+.6*near+far);
          float green=clamp((diffuseColor.g-diffuseColor.b)*4.,0.,1.)*(1.-woody);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.28,1.1,.72),smoothstep(.05,.3,n2(vGround*.06+11.)-.35)*green*near*.8);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.8,.92,.8),smoothstep(.55,.8,n2(vGround*.11+5.))*green*near*.6);
        }`)};for(const p of f.values()){const v=new ye;for(const[y,_]of Object.entries(u.attributes))v.setAttribute(y,_);v.setIndex(p);const g=new Hi,m=new W;for(const y of p)g.expandByPoint(m.fromArray(c,3*y));v.boundingSphere=g.getBoundingSphere(new Ys);const M=new Ie(v,d);M.receiveShadow=M.castShadow=s,i.add(M)}}}function E_(i,t){const e=[],n=[],s=[],r=[],o=[],a=(d,p)=>.07-He((Math.abs(d)-p)*.52-.52,-2.4,4.2);for(const d of t)d.forEach(({x:p,z:v,y:g,half:m,along:M},y)=>{const _=d[Math.max(0,y-1)],A=d[Math.min(y+1,d.length-1)],E=Math.atan2(A.z-_.z,A.x-_.x),I=Math.cos(E),N=Math.sin(E),S=e.length/3,x=[-m-2.1,-m-1.2,-m-.5,-m+.6,-.55*m,0,.55*m,m-.6,m+.5,m+1.2,m+2.1];for(const L of x)e.push(p-N*L,g+.07,v+I*L),n.push(L,M),s.push(I,N),r.push(a(L,m));if(!y)return;const D=x.length;for(let L=0;L<D-1;L++)o.push(S-D+L,S-D+L+1,S+L,S-D+L+1,S+L+1,S+L)});const l=new ye;l.setAttribute("position",new $t(e,3)),l.setAttribute("uv",new $t(n,2)),l.setAttribute("flow",new $t(s,2)),l.setAttribute("depth",new $t(r,1)),l.setIndex(o);const c=new Dp({color:16777215,specular:11187894,shininess:70,transparent:!0,depthWrite:!1,side:vi}),h={value:0},u=d=>({value:new Ot(d)});c.onBeforeCompile=d=>{Object.assign(d.uniforms,{seconds:h,lip:{value:Ds},deep:u("#43544a"),shallow:u("#a09878"),horizon:u("#c3cdc8"),zenith:u("#9db4bf"),foamColor:u("#e4ebe5")}),d.vertexShader=`varying vec2 river; varying vec2 vFlow; varying float vDepth; varying vec3 vWater;
      attribute vec2 flow; attribute float depth;
      `+d.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 river = uv; vFlow = flow; vDepth = depth;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vWater = position;`),d.fragmentShader=`uniform float seconds, lip; uniform vec3 deep, shallow, horizon, zenith, foamColor;
      varying vec2 river; varying vec2 vFlow; varying float vDepth; varying vec3 vWater;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      `+d.fragmentShader.replace("#include <color_fragment>",`
        float u=river.x, s=river.y+seconds*1.1;
        float dp=max(vDepth,0.);
        // Gentle ripples as a sum of drifting waves in world space, so the two rivers agree where they meet.
        vec2 wp=vWater.xz-vFlow*seconds*1.1;
        // Bend the wave fronts, otherwise the sum reads as a woven pattern from above.
        vec2 bent=wp+vec2(n2(wp*.19),n2(wp*.19+13.7))*9.+vec2(n2(wp*.71+5.),n2(wp*.71+21.))*1.7;
        vec2 g=vec2(0.); float h=0.;
        vec4 k1=vec4(1.7,.6,.7,0.), k2=vec4(-2.9,1.4,1.1,2.), k3=vec4(4.6,-2.1,1.9,4.), k4=vec4(.9,3.8,.8,1.), k5=vec4(-6.3,-3.6,2.4,3.), k6=vec4(8.1,4.4,3.1,5.);
        float ph;
        ph=dot(k1.xy,bent)+k1.w+seconds*k1.z; h+=.5*sin(ph);  g+=.5*k1.xy*cos(ph);
        ph=dot(k2.xy,bent)+k2.w+seconds*k2.z; h+=.4*sin(ph);  g+=.4*k2.xy*cos(ph);
        ph=dot(k3.xy,bent)+k3.w+seconds*k3.z; h+=.25*sin(ph); g+=.25*k3.xy*cos(ph);
        ph=dot(k4.xy,bent)+k4.w+seconds*k4.z; h+=.2*sin(ph);  g+=.2*k4.xy*cos(ph);
        ph=dot(k5.xy,bent)+k5.w+seconds*k5.z; h+=.12*sin(ph); g+=.12*k5.xy*cos(ph);
        ph=dot(k6.xy,bent)+k6.w+seconds*k6.z; h+=.08*sin(ph); g+=.08*k6.xy*cos(ph);
        g*=.6+.8*n2(wp*.35);
        h*=1.-.7*smoothstep(50.,240.,length(vViewPosition));
        float closeUp=1.-smoothstep(25.,170.,length(vViewPosition));
        vec2 q=wp*3.1; float a0=n2(q);
        g+=vec2(n2(q+vec2(.3,0.))-a0,n2(q+vec2(0.,.3))-a0)*(1./.3)*.55*closeUp;
        q=wp*8.3+7.7; a0=n2(q);
        g+=vec2(n2(q+vec2(.3,0.))-a0,n2(q+vec2(0.,.3))-a0)*(1./.3)*.4*closeUp;
        float calm=mix(.45,1.,smoothstep(.1,1.2,dp))*(1.-.75*smoothstep(90.,520.,length(vViewPosition)));
        vec3 wn=normalize(vec3(-g.x*.03*calm,1.,-g.y*.03*calm));
        vec3 V=normalize(cameraPosition-vWater);
        float cosv=clamp(dot(wn,V),0.,1.);
        float fres=.06+.7*pow(1.-cosv,3.2);
        vec3 R=reflect(-V,wn);
        vec3 sky=mix(horizon,zenith,smoothstep(.0,.65,R.y));
        float depthT=smoothstep(.0,1.5,dp);
        vec3 body=mix(shallow,deep,depthT);
        body*=1.+h*.07*depthT+(n2(vec2(u*1.6,s*1.2))-.5)*.16;
        float shore=1.-smoothstep(.0,.45,dp);
        float wobble=n2(vec2(u*3.,s*2.2+seconds*.7));
        diffuseColor.rgb=body;
        // Foam at the weir and thin lines on the shallows.
        float d=lip-river.y;
        float streak=n2(vec2(u*5.5,s*.7))*.6+n2(vec2(u*13.,s*1.9))*.4;
        float drop=smoothstep(-.2,.35,d)*(1.-smoothstep(.5,1.2,d));
        float foam=smoothstep(.23,.9,d)*(1.-smoothstep(1.1,5.5,d+(streak-.5)*3.2+h*.4));
        float lace=shore*smoothstep(.55,.85,wobble)*.34;
        float whiteness=clamp(drop*(.5+streak*.6)+foam*(.55+streak*.5)+lace,0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,foamColor,whiteness);
        diffuseColor.a=smoothstep(.0,.4,vDepth)*mix(.9,1.,depthT)*(1.-.0*shore);
        float mirror=fres*(1.-whiteness)*(.6+.4*depthT);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,sky*(.85+.3*smoothstep(.2,.9,h*.5+.5)),clamp(mirror,0.,.85));
        #include <opaque_fragment>`)};const f=new Ie(l,c);return f.receiveShadow=!0,i.add(f),h}const oi=[[-122.19,3.27],[-121.13,4.19],[-125.63,11.15],[-116.82,18.76],[-113.69,14.43],[-104.15,21.77],[-107.67,26.66],[-87.65,43.93],[-78.4,38.79],[-86.81,23.67],[-93.29,15.3],[-113.78,-4.86],[-114.81,-4.11]],Ri=[[-114.81,-4.11],[-115.83,-3.36],[-126.28,-12.21],[-131.77,-5.02],[-122.19,3.27]],po=[[-87.65,43.93],[-81,49.67],[-77.31,48.24],[-78.4,38.79]],w_=[[-105.79,30.42],[-113.1,41.47],[-139.73,25.22],[-133.8,16.42],[-130.64,18.9],[-125.63,11.15],[-116.82,18.76],[-119.24,22.1],[-109.34,28.98]],Oa=[[-81,49.67],[-82.5,50.25],[-105.79,30.42],[-109.34,28.98],[-107.67,26.66]],sr=[[-141,20.15],[-177.38,30.38],[-180.42,20.45],[-143.97,10.33]],mo=[[-114.81,-4.11],[-113.78,-4.86],[-93.29,15.3],[-86.81,23.67],[-78.4,38.79]],Vn=Ae(-109.45,35.95,301.4),Kh=Ae(-141,20.15,254.4),$c=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function Jh(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const Xn=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function Ba(i,t,e,n,s,r,{arched:o=!1,shutters:a=!1}={}){const l=(c,h,u,f,d,p,v=0)=>i.panel(c,Xn(t,h/t.len),Xn(t,u/t.len),f,d,t.out,p,v);if(l("trim",e-s/2-.2,e+s/2+.2,n-.2,n+r+.2,.06,o?s/2+.2:0),l("dark",e-s/2,e+s/2,n,n+r,.14,o?s/2:0),a)for(const c of[-1,1])l("wood",e+c*(s/2+.2),e+c*(s/2+.2+.5),n-.1,n+r+.1,.18)}function za(i,t,e,n,s,r,o){const a=Math.hypot(...e.out),[l,c]=Xn(e,n/e.len),h=new xi().setFromUnitVectors(new W(0,0,1),new W(e.out[0]/a,0,e.out[1]/a));i.add(t,new zi(r,16),new Gt().compose(new W(l+e.out[0]/a*o,s,c+e.out[1]/a*o),h,new W(1,1,1)))}function T_(i,t,e){const n=(o,a)=>{const l=Math.hypot(a[0]-o[0],a[1]-o[1]);return[(a[0]-o[0])/l,(a[1]-o[1])/l]},s=i.map((o,a)=>{const l=a===i.length-1,c=l?n(i[a-1],o):n(o,i[a+1]),h=a?n(i[a-1],o):c,u=[-(h[1]+c[1]),h[0]+c[0]],f=Math.hypot(...u);return[u[0]/f,u[1]/f]}),r=i.reduce((o,a,l)=>o+($c([a[0]+s[l][0]*2,a[1]+s[l][1]*2],t)?1:-1),0);return i.map((o,a)=>{const l=r>=0?s[a]:[-s[a][0],-s[a][1]];let c=e;return t.forEach((h,u)=>{const f=t[(u+1)%t.length],d=[f[0]-h[0],f[1]-h[1]],p=l[0]*d[1]-l[1]*d[0];if(Math.abs(p)<1e-9)return;const v=((h[0]-o[0])*d[1]-(h[1]-o[1])*d[0])/p,g=((h[0]-o[0])*l[1]-(h[1]-o[1])*l[0])/p;v>.5&&g>1e-6&&g<1-1e-6&&(c=Math.min(c,v))}),[o[0]+l[0]*c,o[1]+l[1]*c]})}function A_(i,t,e,n,s,r,o=.3){const a=[0,1,0],l=(r-s)/6,c=l*o,h=(v,g)=>{const m=Math.hypot(v[0]-g[0],v[1]-g[1]);return[v[0]+(v[0]-g[0])/m*o,s-c,v[1]+(v[1]-g[1])/m*o]},u=e.map((v,g)=>h(v,n[g])),f=n.map((v,g)=>h(v,e[g])),d=e.map((v,g)=>[(v[0]+n[g][0])/2,r,(v[1]+n[g][1])/2]);for(let v=0;v<e.length-1;v++)i.face(t,a,u[v],u[v+1],d[v+1],d[v]),i.face(t,a,f[v],f[v+1],d[v+1],d[v]);const p=e.length-1;i.face(t,a,u[0],f[0],d[0]),i.face(t,a,u[p],f[p],d[p])}const R_={name:"cappuccinelle",replace:["73a4df1d34af4aa9-0","1a12edde3ea84c88-0"],build(i){const t=new ps,e=(L,z)=>i(L,z)-1.5,n=[],s=[],r=(L,z)=>{n.push({ring:L,top:z}),s.push({ring:L,top:z})},o=(L,z,X)=>s.some(B=>B.ring!==X&&B.top>z&&$c(L,B.ring)),a=(L,z,X,{pitch:B=3.3,width:w=1.15,height:C=1.9,shutters:T=!0,only:P=V=>!0,courtyard:O=!1}={})=>{const V=Math.sign(Qe.area(L.map($=>new Et(...$))))*(O?-1:1);L.forEach(($,ot)=>{if(!P(ot))return;const vt=L[(ot+1)%L.length],_t=Math.hypot(vt[0]-$[0],vt[1]-$[1]),j=[(vt[1]-$[1])/_t*V,($[0]-vt[0])/_t*V],st=Math.floor((_t-1.2)/B),bt={a:$,b:vt,out:j,len:_t};for(let J=0;J<st;J++){const nt=_t/2+(J-(st-1)/2)*B,[ft,gt]=Xn(bt,nt/_t),k=[ft+j[0]*.8,gt+j[1]*.8];X.forEach((ct,at)=>{const lt=z-ct;lt>i(...k)+.8&&!o(k,lt,L)&&Ba(t,bt,nt,lt,w,at===0?C-.4:C,{shutters:T})})}})},l=320,c=l+2.9,h=l-3.6;t.walls("wall",oi,e,l),t.cap("tiles",oi,l),t.band("trim",oi,l-.7,l-.2,.3),t.band("trim",oi,l-5.2,l-4.95,.1),A_(t,"tiles",mo.slice(1),T_(mo.slice(1),oi,13),l,c),r(oi,c+.2);const u=(L,z,X,B,w=1.6)=>{const C=Math.hypot(z[0]-L[0],z[1]-L[1]),T=Math.max(1,Math.round(C/3.3)),P=[(z[1]-L[1])/C,(L[0]-z[0])/C],O=$c([(L[0]+z[0])/2+P[0]*.5,(L[1]+z[1])/2+P[1]*.5],X)?-1:1;for(let V=0;V<T;V++){const $=[L[0]+(z[0]-L[0])*V/T,L[1]+(z[1]-L[1])*V/T],ot=[L[0]+(z[0]-L[0])*(V+1)/T,L[1]+(z[1]-L[1])*(V+1)/T],vt=i(($[0]+ot[0])/2,($[1]+ot[1])/2);t.panel("stone",$,ot,vt-1.2,Math.min(Math.max(vt+w,B-14.4),B),[P[0]*O,P[1]*O],.12)}};mo.slice(1).forEach((L,z)=>z<3&&u(L,mo.slice(1)[z+1],oi,l)),a(oi,l,[2.5,7.2,10.8,14.4],{only:L=>L>=8&&L<=10}),a(oi,l,[3,6.6],{only:L=>L===6,pitch:3.4});const f=h-.8,d=f+4.4,p=Ae(...Ri[2],220.3);t.walls("wall",Ri,e,f),t.roof("tiles","wall",p,[0,10.2,-13.7,0],f,d,{hip1:3.5,over:.3}),t.band("trim",Ri,f-.6,f-.2,.25),u(Ri[2],Ri[1],Ri,f,5);const v=Jh(p,[0,-13.7],[0,0],[-1,0]);t.panel("dark",Xn(v,.32),Xn(v,.4),i(...Xn(v,.36))-.1,i(...Xn(v,.36))+3.4,v.out,.16,1.4),a(Ri,f,[2.6,6.2],{only:L=>L>=1&&L<=3}),za(t,"dark",v,v.len/2,d-1.6,.6,.14),r(Ri,d+.2),t.prism("wall",po,e,h,"tiles"),t.band("trim",po,h-.6,h-.2,.2),r(po,h+.2),a(po,h,[2.6,6.2],{only:L=>L===2||L===3});const g=Math.max(...Oa.map(L=>i(...L)))+4.4;t.prism("wall",Oa,e,g,"tiles"),r(Oa,g+.1);const m=i(...Vn.p2(0,0)),M=m+9.3,y=m+13,_=Vn.rect(0,27,-6.6,6.6),A=Vn.rect(27,31.4,-6.6,3.8),E=[[15.4,6.6],[15.2,10.8],[26.7,12.7],[26.9,6.6]].map(([L,z])=>Vn.p2(L,z));t.walls("wall",_,e,M),t.roof("tiles","wall",Vn,[0,27,-6.6,6.6],M,y,{hip1:5,over:.12}),t.band("trim",_,M-.6,M-.25,.2),t.prism("wall",A,e,M-1.4,"tiles"),t.roof("tiles","wall",Vn,[27,31.4,-6.6,3.8],M-1.4,M+.4,{hip1:1.8,ridgeV:-1.4,hip0:.1}),t.prism("wall",E,e,M-2.6,"tiles");const I=Jh(Vn,[0,-6.6],[0,6.6],[-1,0]),N=I.len/2;for(const L of[-6.4,6.4])t.add("trim",new ke(.7,M-m+1,.5),Vn.matrix(-.05,m+(M-m+1)/2-.5,L));t.band("trim",Vn.rect(-.05,.05,-6.6,6.6),M-.5,M-.2,.1),t.panel("stone",Xn(I,(N-1.9)/I.len),Xn(I,(N+1.9)/I.len),m-.2,m+5.2,I.out,.04,1.9),Ba(t,I,N,m,2.2,3.8,{arched:!0});const S=m+7.2;za(t,"stone",I,N,S,1.55,.06),za(t,"dark",I,N,S,1.05,.14),t.add("trim",new Xs(1.3,.16,5,24),Vn.matrix(-.1,S,0));for(const L of[-3.9,3.9])Ba(t,I,N+L,m+3.6,.8,1.7,{arched:!0});a(_,M,[4.2],{pitch:4.6,width:1.3,height:2.3,shutters:!1,only:L=>L===0||L===2}),r(w_,y+.2);const x=Math.round(i(...Kh.p2(19,10))+10.8);return t.walls("light",sr,e,x),t.cap("tiles",sr,x),t.roof("tiles","light",Kh,[0,37.8,0,10.3],x,x+2.1,{hip0:3,hip1:3,over:.25}),t.band("trim",sr,x-.6,x-.2,.2),r(sr,x+2.3),a(sr,x,[2.4,6,9.6],{pitch:3,width:1.2,height:1.7,shutters:!1}),{object:t.build({wall:Yt(15783055),trim:Yt(16116434),light:Yt(15852214),stone:Yt(13482389,"stone"),tiles:Yt(13413267,"roof"),dark:Yt(4866105,"smooth"),wood:Yt(11038016,"smooth")}),obstacles:n}}},lf=[237.4,-170.9],Ue=Ae(...lf,128),ka=Ae(...lf,38),hf=260.4,Ht=i=>hf+i,Fe=89.8,_n=14.6,_e={u0:78.6,out:3},Pe={u0:54,u1:69,v:-29},Ft={eave:17.9,ridge:19.7,attic:20.6,atticRidge:25.2,deep:21.8,plinth:2.7,sc1:7.1,sc2:12.6,rearB:16.9,rearC:15.4,spine:19.5,block:21.5,blockRidge:25.5},Ji=29,Zh=(i,t,e)=>typeof i=="number"?i:i(t,e),nn=(i,t)=>(e,n=0)=>Ue.p2(e,i+t*n),An=(i,t)=>(e,n=0)=>Ue.p2(i+t*n,e),Ha=i=>{const t=i(0),e=i(0,1);return[e[0]-t[0],e[1]-t[1]]};function C_(i,t,e){const n=(B,w)=>t(B,w)-1.2,s=(B,w,C)=>{const T=Ue.p2(0,0),P=Ue.p2(1,0),O=Ue.p2(0,1),V=Ue.p2(B,C);return new Gt().makeBasis(new W(P[0]-T[0],0,P[1]-T[1]),new W(0,1,0),new W(O[0]-T[0],0,O[1]-T[1])).setPosition(V[0],w,V[1])},r=(B,w,C,T,P,O)=>{const V=Math.max(1,Math.ceil(Math.abs(T-C)/4)),$=Ha(w);for(let ot=0;ot<V;ot++){const vt=w(C+(T-C)*ot/V),_t=w(C+(T-C)*(ot+1)/V);i.face(B,[$[0],0,$[1]],[vt[0],Zh(P,...vt),vt[1]],[_t[0],Zh(P,..._t),_t[1]],[_t[0],O,_t[1]],[vt[0],O,vt[1]])}},o=(B,w,C,T,P,O,V=.06,$=0)=>i.panel(B,w(C-T/2),w(C+T/2),Ht(P),Ht(O),Ha(w),V,$),a=(B,w,C,T,P,O,V)=>{const $=[w(C,-.05),w(T,-.05),w(T,V),w(C,V)];i.walls(B,$,typeof P=="number"?Ht(P):P,Ht(O)),i.cap(B,$,Ht(O))},l=(B,w,C,T,P,O=!0)=>{o("stone",B,w,T+.5,C-.15,C+P+.2,.05),o("glass",B,w,T,C,C+P,.1),O&&(o("stone",B,w,.07,C,C+P,.13),a("stone",B,w-T/2-.4,w+T/2+.4,C-.14,C,.2),a("stone",B,w-T/2-.45,w+T/2+.45,C+P+.22,C+P+.5,.3))},c=[[3.1,1.8],[7.7,2.4],[12.9,2.5]],h=(B,w,C,T,P,O,V,$="brick")=>o($,B,w,T,C,C+P,V,O),u=(B,w)=>e.push({ring:B,top:Ht(w)}),f=nn(0,1);r("plaster",f,0,_e.u0,n,Ht(Ft.eave)),r("stone",nn(.12,1),0,_e.u0,n,Ht(Ft.plinth)),i.cap("stone",Ue.rect(0,_e.u0,0,.12),Ht(Ft.plinth));const d=[[0,2.7],[15.6,17.9],[29.2,31.5],[41,43.3],[53.9,56.4],[66.4,69.1]];for(const[B,w]of d)a("stone",f,B,w,n,Ft.eave-.6,.3);for(const B of[Ft.sc1,Ft.sc2])a("stone",f,0,_e.u0,B-.18,B+.18,.12);a("stone",f,0,_e.u0,Ft.eave-.75,Ft.eave-.3,.45),a("stone",f,0,_e.u0,Ft.eave-.3,Ft.eave,.8);const p=[7.7,14.2,20.9,27.8,34.4,39.9,45.4,52,58.1,64.8,70.8,77.3];for(const B of p)c.forEach(([w,C],T)=>{(T||B!==58.1&&B!==64.8)&&l(f,B,w,1.45,C)});const v=61.5,g=t(...f(v));for(const B of[-1,1]){const w=(C,T)=>[v+B*Math.min(C,T),v+B*Math.max(C,T)];a("stone",f,...w(1.55,2.25),n,5,.45),a("stone",f,...w(2.25,2.7),n,5,.3)}o("stone",f,v,3.1,g-hf,4.9,.08,1.55),i.panel("glass",f(v-1.3),f(v+1.3),g+.05,Ht(4.5),Ha(f),.16,1.3),a("stone",f,v-2.9,v+2.9,5,6.1,.6),a("stone",f,v-3.1,v+3.1,6.1,6.4,.85),o("stone",f,v,1.1,5.2,5.9,.64),r("stone",f,Pe.u0,Pe.u1,Ht(Ft.eave),Ht(Ft.attic)),a("stone",f,Pe.u0-.2,Pe.u1+.2,Ft.attic-.3,Ft.attic+.2,.3);const m=nn(_e.out,1),M=An(_e.u0,-1),y=An(Fe,1);r("stone",m,_e.u0,Fe,n,Ht(Ft.sc1)),r("plaster",m,_e.u0,Fe,Ht(Ft.sc1),Ht(18.3)),r("stone",M,0,_e.out,n,Ht(Ft.sc1)),r("plaster",M,0,_e.out,Ht(Ft.sc1),Ht(18.3)),r("stone",y,0,_e.out,n,Ht(Ft.sc1)),r("plaster",y,0,_e.out,Ht(Ft.sc1),Ht(18.3));for(const[B,w]of[[_e.u0,_e.u0+1.1],[Fe-1.1,Fe]])a("stone",m,B,w,n,18.3,.2);for(const B of[Ft.sc1,Ft.sc2])a("stone",m,_e.u0,Fe,B-.18,B+.18,.15);a("stone",m,_e.u0,Fe,17.5,17.9,.5),a("stone",m,_e.u0,Fe,17.9,18.3,.85);for(const B of[82.4,86])l(m,B,c[1][0],1.15,c[1][1]),l(m,B,c[2][0],1.15,c[2][1]),h(m,B,8.3,3,2.6,1.3,.04),h(m,B,8.55,2.5,2.35,1.1,.07,"plaster");i.cap("roof",Ue.rect(_e.u0,Fe,0,_e.out),Ht(18.3));const _=Ue.rect(_e.u0,Fe,1.9,_e.out-.1);i.walls("plaster",_,Ht(18.3),Ht(20.5)),i.cap("plaster",_,Ht(20.5)),a("stone",m,_e.u0-.1,Fe+.1,20.5,20.8,.1);const A=(_e.u0+Fe)/2,E=new ls;E.moveTo(-3.3,0),E.lineTo(3.3,0),E.absarc(0,0,3.3,0,Math.PI,!1),i.add("plaster",new Oi(E,{depth:.9,bevelEnabled:!1,curveSegments:12}),s(A,Ht(20.5),1.95)),i.add("stone",new Xs(3.3,.14,4,16,Math.PI),s(A,Ht(20.5),2.9));const I=s(A,Ht(21.8),2.9+.02);i.add("stone",new zi(1.1,18),I.clone().multiply(new Gt().makeTranslation(0,0,.02))),i.add("white",new zi(.95,18),I.clone().multiply(new Gt().makeTranslation(0,0,.05))),o("glass",nn(2.95,1),A+.2,.09,21.7,22.55,.08),o("glass",nn(2.95,1),A-.3,.1,21.65,21.8,.08),o("glass",nn(2.95,1),A,.9,24.3,24.7,.06),o("glass",nn(2.95,1),A,.12,23.5,24.4,.06);const N=An(0,-1),S=An(Fe,1);for(const[B,w,C]of[[N,-_n,[-10.3,-4.3]],[S,-Ji,[-4.3,-10.3,-16.3,-22.3]]]){r("plaster",B,w,0,n,Ht(Ft.eave)),r("stone",B,w,0,n,Ht(Ft.plinth));for(const[T,P]of[[w,w+1.1],[-1.1,0]])a("stone",B,T,P,n,Ft.eave-.6,.2);for(const T of[Ft.sc1,Ft.sc2])a("stone",B,w,0,T-.18,T+.18,.1);a("stone",B,w,0,Ft.eave-.75,Ft.eave,.6);for(const T of C)c.forEach(([P,O])=>l(B,T,P,1.3,O,!1))}const x=nn(-_n,-1),D=An(39.2,-1),L=nn(-42.6,1);r("cream",x,0,39.2,n,Ht(Ft.eave)),r("cream",x,39.2,54,Ht(14),Ht(Ft.eave)),r("cream",D,-42.6,-_n,n,Ht(Ft.spine)),r("cream",L,-1,39.2,n,Ht(Ft.rearB)),a("stone",x,0,39.2,Ft.eave-.5,Ft.eave,.5);for(const B of[4,10.5,17,23.5,30,36])c.forEach(([w,C])=>l(x,B,w,1.2,C));for(const B of[-39,-33,-27,-21])c.slice(1).forEach(([w,C])=>l(D,B,w+.5,1.1,C-.3,!1));for(const B of[4,11,18,25,32])c.slice(0,2).forEach(([w,C])=>l(L,B,w+3,1.1,C-.4,!1));const z=nn(-54.6,-1);r("cream",z,-1,39.2,n,Ht(Ft.rearB)),r("cream",z,39.2,54,n,Ht(Ft.spine)),r("cream",z,69,Fe,n,Ht(Ft.rearC)),r("cream",An(-1,-1),-54.6,-42.6,n,Ht(Ft.rearB)),r("cream",An(Pe.u0,1),-54.6,Pe.v,n,Ht(Ft.spine)),r("cream",An(Pe.u1,-1),-54.6,Pe.v,n,Ht(Ft.rearC)),r("cream",nn(Pe.v,-1),Pe.u0,Pe.u1,n,Ht(Ft.attic)),r("cream",S,-54.6,-Ji,n,Ht(Ft.rearC)),r("cream",nn(-Ji,-1),69,Fe,Ht(12),Ht(Ft.eave)),r("cream",nn(-_n,1),39.2,46.5,Ht(17),Ht(Ft.block));for(const[B,w,C]of[[An(46.5,1),-24,-_n],[An(39.2,-1),-24,-_n],[nn(-24,-1),39.2,46.5]])r("cream",B,w,C,Ht(Ft.spine-1),Ht(Ft.block));for(const B of[-1,1]){const w=An(B<0?Pe.u0:Pe.u1,B);r("cream",w,Pe.v,0,Ht(14),Ht(Ft.attic)),l(w,Pe.v/2,21.3,1,1.7,!1)}for(const B of[57.4,61.5,65.6])c.forEach(([w,C])=>l(nn(Pe.v,-1),B,w+3,1.2,C-.4,!1));for(const B of[6,14,22,30,38])c.slice(0,2).forEach(([w,C])=>l(z,B,w+4,1.1,C-.4,!1));for(const B of[72,78,84])l(z,B,9,1.1,1.9,!1);for(const B of[-50,-44,-38,-33])l(S,B,9,1.1,1.9,!1);const X=(B,w,C,T,P={})=>i.roof("roof","cream",B,w,C,T,P);X(Ue,[0,54,-_n,0],Ht(Ft.eave),Ht(Ft.ridge),{hip0:7.3,over:.4}),X(Ue,[69,Fe,-Ji,0],Ht(Ft.eave),Ht(Ft.deep),{hip1:9,over:.4}),X(Ue,[Pe.u0,Pe.u1,Pe.v,0],Ht(Ft.attic),Ht(Ft.atticRidge),{over:0}),X(Ue,[-1,39.2,-54.6,-42.6],Ht(Ft.rearB),Ht(Ft.rearB+2.2),{hip0:5.5,over:.4}),X(ka,[_n,54.6,39.2,54],Ht(Ft.spine),Ht(Ft.spine+2.8),{hip1:7.3,over:.4}),X(ka,[Ji,54.6,69,Fe],Ht(Ft.rearC),Ht(Ft.rearC+2.7),{hip1:8,over:.4}),X(ka,[_n,24,39.2,46.5],Ht(Ft.block),Ht(Ft.blockRidge),{hip0:3.5,hip1:3.5,over:.3}),u(Ue.rect(0,54,-_n,.5),Ft.ridge),u(Ue.rect(Pe.u0,Pe.u1,Pe.v,.5),Ft.atticRidge),u(Ue.rect(69,Fe,-Ji,.5),Ft.deep),u(Ue.rect(_e.u0,Fe,0,_e.out),24),u(Ue.rect(-1,39.2,-54.6,-42.6),Ft.rearB+2.2),u(Ue.rect(39.2,54,-54.6,-_n),Ft.spine+2.8),u(Ue.rect(69,Fe,-54.6,-Ji),Ft.rearC+2.7),u(Ue.rect(39.2,46.5,-24,-_n),Ft.blockRidge)}function P_(i){const t=new ps,e=[];C_(t,i,e);const n=t.build({plaster:Yt(13868168),cream:Yt(15524040),stone:Yt(14930868,"stone"),roof:Yt(12887954,"roof"),glass:Yt(5260346,"smooth"),white:Yt(15986918,"smooth"),brick:Yt(11758156,"smooth")});return n.children.filter(s=>s.name==="stone").forEach(s=>{const r=s.geometry.getAttribute("uv");for(let o=0;o<r.array.length;o++)r.array[o]*=.6}),{object:n,obstacles:e}}const L_={name:"palazzo-arnone",replace:["45d2860920194665-0"],build:P_};function I_(i,t,e){const n=(c,h)=>t(c,h)-1,s=(c,h,u,f=8)=>Array.from({length:f},(d,p)=>{const v=2*Math.PI*(p+.5)/f;return[c+u*Math.cos(v),h+u*Math.sin(v)]}),r=(c,h,u,f,d,p,v,g)=>{const m=h.rect(u-d/2,u+d/2,f-p/2,f+p/2);i.walls(c,m,v,g),i.cap(c,m,g),i.cap(c,m,v,[],!0)},o=(c,h,u,f,d,p=d)=>{const v=new W(...h.p3(...u)),g=new W(...h.p3(...f)),m=g.clone().sub(v),M=new ze(p,d,m.length(),7);M.applyQuaternion(new xi().setFromUnitVectors(new W(0,1,0),m.normalize())),i.add(c,M.translate(...v.add(g).multiplyScalar(.5).toArray()))},a=(c,h,u,f)=>i.add(c,new Bi(f,8,6).translate(...h.p3(...u))),l=(c,h,u)=>{const f=s(c,h,u,16),d=(p,v)=>t(p,v)+.35;i.walls("stone",f,n,d),f.forEach((p,v)=>{const g=f[(v+1)%16];i.face("stone",[0,1,0],[p[0],d(...p),p[1]],[g[0],d(...g),g[1]],[c,d(c,h),h])})};{const u=Ae(280.7,325.1,52),f=u.rect(-3,3,-3,3).map(p=>t(...p));l(280.7,325.1,4.7);let d=Math.max(...f)+.1;r("stone",u,0,0,6,6,Math.min(...f)-1,d);for(const p of[5,4])r("stone",u,0,0,p,p,d,d+.35),d+=.35;r("stone",u,0,0,2.9,2.6,d,d+.5),r("stone",u,0,0,2.4,2.1,d+.5,d+2.8),r("stone",u,0,0,2.8,2.5,d+2.8,d+3.15),r("bronze",u,1.21,0,.05,1.4,d+1.1,d+2.1),d+=3.15,r("bronze",u,-.25,0,1.4,1.5,d,d+.25),r("bronze",u,-.55,0,.7,1.2,d+.25,d+1.15),r("bronze",u,-.95,0,.2,1.3,d+1.15,d+2.1),o("bronze",u,[-.45,d+1.1,0],[-.3,d+2.3,0],.55,.4);for(const p of[-.33,.33])o("bronze",u,[-.3,d+1.25,p],[.5,d+1.25,p],.3,.24),o("bronze",u,[.5,d+1.3,p],[.65,d+.2,p],.3,.2),o("bronze",u,[-.3,d+2.1,p*1.6],[.25,d+1.6,p*1.3],.19,.13);r("bronze",u,.45,0,.45,.75,d+1.55,d+1.68),a("bronze",u,[-.2,d+2.65,0],.34),e.push({ring:s(280.7,325.1,4.9,16),top:d+3})}{const u=Ae(296.2,348.2,52),f=Math.max(...s(296.2,348.2,3.3).map(v=>t(...v)))+.15;i.prism("stone",s(296.2,348.2,3.3),n,f);for(let v=0;v<12;v++){const g=s(296.2,348.2,3.1,6)[v%6],m=s(296.2,348.2,3.1,6)[(v+1)%6],M=v<6?0:.5,y=g[0]+(m[0]-g[0])*M,_=g[1]+(m[1]-g[1])*M;r("slate",Ae(y,_,0),0,0,.12,.12,f,f+1.1)}const d=s(296.2,348.2,3.1,6);d.forEach((v,g)=>{const m=d[(g+1)%6];i.add("slate",new ko(new Du(new W(v[0],f+1.05,v[1]),new W(m[0],f+1.05,m[1])),1,.07,4))});let p=f;for(const v of[2.3,1.85,1.4])i.prism("stone",s(296.2,348.2,v),p-.05,p+.3),p+=.3;r("white",u,0,0,1.7,1.7,p,p+.4),r("white",u,0,0,1.35,1.35,p+.4,p+2.6),r("white",u,0,0,1.6,1.6,p+2.6,p+2.85),r("white",u,0,0,.9,.9,p+2.85,p+3.7),p+=3.7,o("white",u,[0,p,0],[0,p+1.45,0],.55,.28),o("white",u,[0,p+1.3,0],[0,p+1.95,0],.3,.26),a("white",u,[0,p+2.25,0],.26),o("white",u,[0,p+1.8,-.25],[.35,p+2.1,-.6],.12),o("slate",u,[.35,p+.4,-.6],[.35,p+3.3,-.6],.06),o("white",u,[.3,p+3.2,-.6],[.05,p+1.9,-.75],.08,.28),e.push({ring:s(296.2,348.2,3.6),top:p+3.35})}}const ee=Ae(260.5,341.4,52),D_=265.3,uf=1.06,zt=i=>D_+(i>0?i*uf:i);function U_(i,t,e){const n=(w,C)=>t(w,C)-1.2,s=w=>w.flatMap((C,T)=>{const P=w[(T+1)%w.length],O=Math.ceil(Math.hypot(P[0]-C[0],P[1]-C[1])/4);return Array.from({length:O},(V,$)=>[C[0]+(P[0]-C[0])*$/O,C[1]+(P[1]-C[1])*$/O])}),r=(...w)=>w.map(([C,T])=>ee.p2(C,T)),o=(w,C,T,P,O,V,$)=>{const ot=ee.rect(C,T,P,O);i.walls(w,ot,zt(V),zt($)),i.cap(w,ot,zt($)),i.cap(w,ot,zt(V),[],!0)},a=(w,C,T,P=w)=>{i.walls(w,s(C),n,zt(T)),i.cap(P,C,zt(T))},l=(w,C)=>e.push({ring:w,top:zt(C)}),c=w=>(C,T=0)=>ee.p2(w+T,C),h=w=>(C,T=0)=>ee.p2(C,w+Math.sign(w)*T),u=w=>{const C=w(0),T=w(0,1);return[T[0]-C[0],T[1]-C[1]]},f=(w,C,T,P,O,V,$=.06,ot=0)=>i.panel(w,C(T-P/2),C(T+P/2),zt(O),zt(V),u(C),$,ot),d=(w,C,T,P,O,V,$)=>{const ot=[C(T-P/2,-.05),C(T+P/2,-.05),C(T+P/2,$),C(T-P/2,$)];i.walls(w,ot,zt(O),zt(V)),i.cap(w,ot,zt(V)),i.cap(w,ot,zt(O),[],!0)},p=(w,C,T,P,O)=>{f("cream",w,C,P+.5,T-.25,T+O+.25,.08),f("glass",w,C,P,T,T+O,.14),f("white",w,C,.14,T,T+O,.2),d("cream",w,C,P+.9,T+O+.35,T+O+.65,.3)},v=(w,C,T,P,O)=>{const V=new ls([[w,-.3],[C,-.3],[C,T],[w,T]].map($=>new Et($[0],$[1])));for(const{c:$,w:ot,top:vt}of P){const _t=ot/2,j=new Tr;j.moveTo($-_t,-.1),j.lineTo($-_t,vt-_t),j.absarc($,vt-_t,_t,Math.PI,0,!0),j.lineTo($+_t,-.1),j.closePath(),V.holes.push(j)}return new Oi(V,{depth:O,bevelEnabled:!1,curveSegments:14})},g=(w,C,T,P,O,V=[])=>{for(let $=P+.75;$<O-.2;$+=.75){let ot=C;for(const vt of[...V].sort((_t,j)=>_t.c-j.c)){const _t=vt.w/2+.95,j=$-(vt.top-vt.w/2),st=$<vt.top-vt.w/2?vt.w/2:j<_t?Math.sqrt(_t*_t-j*j):0;st&&(vt.c-st>ot&&f("tan",w,(ot+vt.c-st)/2,vt.c-st-ot,$,$+.09,.05),ot=vt.c+st)}T>ot&&f("tan",w,(ot+T)/2,T-ot,$,$+.09,.05)}for(const $ of V){const ot=$.w/2,vt=$.top-ot;for(let _t=0;_t<=8;_t++){const j=Math.PI*_t/8,st=(J,nt)=>{const[ft,gt]=w($.c+J*Math.cos(j+nt),.06);return[ft,zt(vt+J*Math.sin(j+nt)),gt]},bt=u(w);i.face("tan",[bt[0],0,bt[1]],st(ot+.05,-.012),st(ot+.95,-.008),st(ot+.95,.008),st(ot+.05,.012))}}},m=[-6.1,0,6.1].map(w=>({c:w,w:3.5,top:6.9})),M=[{c:-3,w:3,top:6.6}],y=ee.matrix(0,zt(0),0).scale(new W(1,uf,1));i.add("cream",v(-10.6,10.6,8,m,1.1),y);for(const w of[-10.6,9.5]){const C=new Gt().makeRotationY(Math.PI/2).setPosition(w,0,0);i.add("cream",v(-7,-1.1,8,M,1.1).applyMatrix4(C),y)}g(c(0),-10.6,10.6,0,8,m);for(const w of[-10.6,10.6])g(h(w),-7,0,0,8,M);for(const w of[-9.15,-3.05,3.05,9.15])d("cream",c(0),w,2.9,4.95,5.25,.15);const _=ee.rect(-7,0,-10.6,10.6);i.walls("cream",s(_),n,zt(-.02)),i.cap("stone",_,zt(-.02)),i.cap("tan",ee.rect(-4.8,-1.1,-9.5,9.5),zt(7.6),[],!0),o("shade",-7,-4.8,-9.5,9.5,-.02,7.6);for(const w of[-6.1,0,6.1])f("cream",c(-4.8),w,2.4,0,4.2,.06),f("glass",c(-4.8),w,1.6,0,3.6,.12),f("glass",c(-4.8),w,1.8,4.6,5.9,.12,.8);const A=ee.rect(-20,0,-10.6,10.6);i.walls("cream",A,zt(8),zt(17.4)),i.cap("cream",A,zt(8),[],!0),i.walls("salmon",s(ee.rect(-20,-7,-10.6,10.6)),n,zt(8)),i.band("cream",A,zt(8),zt(8.55),.35),i.band("cream",A,zt(16.1),zt(16.4),.2),i.band("cream",A,zt(17.4),zt(17.75),.45),i.band("cream",A,zt(17.75),zt(18.1),.75);for(const w of[-9.15,-3.05,3.05,9.15]){for(const C of[-.62,.62])d("white",c(0),w+C,.72,8.55,9.7,.45),d("white",c(0),w+C,.55,9.7,15.75,.28),d("white",c(0),w+C,.85,15.75,16.1,.42);f("salmon",c(0),w,.5,9.8,15.7)}for(const w of[-6.1,0,6.1]){f("tan",c(0),w,3.1,9.6,15,.05,1.55),f("cream",c(0),w,2.55,9.7,14.6,.1,1.27),f("glass",c(0),w,1.95,9.9,14.2,.15,.97);for(const C of[-.33,.33])f("white",c(0),w+C,.1,9.9,13.1,.2);f("white",c(0),w,2,13.05,13.25,.21);for(let C=-3;C<=3;C++)d("white",c(0),w+C*.3,.14,8.6,9.5,.3);d("white",c(0),w,2.3,9.5,9.75,.4);for(const C of[-1.3,1.3])f("salmon",c(0),w+C,1.1,14.8,16);f("tan",c(0),w,.9,14.85,15.95,.12,.45)}let E=-4.6;for(const w of[6,8,2,7]){for(let C=0;C<w;C++,E+=.36)f("slate",c(0),E,.2,16.62,16.98,.07);E+=.32}for(const w of[-1,1]){const C=w<0?ee.rect(-20,-7,-16.4,-10.6):ee.rect(-20,-7,10.6,16.4);i.walls("cream",s(C),n,zt(8)),i.walls("salmon",C,zt(8),zt(16)),i.band("cream",C,zt(8),zt(8.5),.3),i.band("cream",C,zt(15.2),zt(15.7),.25),i.band("cream",C,zt(15.9),zt(16.45),.65);const T=c(-7),P=h(w*16.4),O=w*13.3;g(T,w<0?-16.4:10.6,w<0?-10.6:16.4,0,8),g(P,-20,-7,0,8),p(T,O,9.6,1.5,2.9),p(T,O,4.6,1.2,2.2),f("glass",T,O,1.5,-.3,2.9,.1);for(const V of[-18,-13.5,-9])p(P,V,9.6,1.4,2.9),p(P,V,4.4,1.2,2.2);for(const V of[w*11.05,w*15.95])d("cream",T,V,.65,8.5,15.2,.2);for(const V of[-19.6,-7.4])d("cream",P,V,.65,8.5,15.2,.2)}for(const w of[-10.6,10.6])f("salmon",h(w),-3.5,5.6,9,15.7,.05),p(h(w),-3.5,9.6,1.4,2.9);const I=(w,C,T,P)=>{d("cream",w,(C+T)/2,T-C,P,P+1.25,-.4),d("white",w,(C+T)/2,T-C+.1,P+1.25,P+1.45,.1);const O=Math.floor((T-C)/1.1);for(let V=0;V<O;V++){const $=C+(V+.5)*(T-C)/O,ot=_t=>{const[j,st]=w($+.42*Math.cos(_t),.06);return[j,zt(P+.65+.42*Math.sin(_t)),st]},vt=u(w);i.face("salmon",[vt[0],0,vt[1]],...Array.from({length:8},(_t,j)=>ot(j*Math.PI/4)))}};I(c(0),-10.6,10.6,18.1);for(const w of[-10.6,10.6])I(h(w),-20,-.4,18.1);for(const w of[-1,1])I(c(-7),w<0?-16.4:11,w<0?-11:16.4,16.45),I(h(w*16.4),-20,-7.4,16.45);const N=new ls;N.moveTo(-7.8,0),N.lineTo(7.8,0),N.quadraticCurveTo(5,.1,4.6,1.3),N.lineTo(-4.6,1.3),N.quadraticCurveTo(-5,.1,-7.8,0),i.add("cream",new Oi(N,{depth:.35,bevelEnabled:!1,curveSegments:6}),ee.matrix(.02,zt(19.3),0));for(const w of[-3.4,3.4])f("salmon",c(.02),w,1,19.5,20.45,.06,.5);const S=new ls;S.moveTo(-5,0),S.lineTo(5,0),S.quadraticCurveTo(3,.15,2.5,1.1),S.quadraticCurveTo(2.2,2.15,0,2.2),S.quadraticCurveTo(-2.2,2.15,-2.5,1.1),S.quadraticCurveTo(-3,.15,-5,0),i.add("salmon",new Oi(S,{depth:.55,bevelEnabled:!1,curveSegments:6}),ee.matrix(.08,zt(19.3),0)),f("cream",c(.08),0,1.5,19.6,21.15,.07,.3),f("bronze",c(.08),0,1.1,19.75,20.5,.12,.4);for(const w of[-.6,-.2,.2,.6])o("bronze",-.4,0,w-.13,w+.13,21.3,w*w>.2?21.85:22.05);o("bronze",-.45,.05,-.8,.8,21.25,21.55),i.roof("coppi","tan",ee,[-20,-.6,-10.2,10.2],zt(17.6),zt(19.9),{hip1:7,over:0});for(const w of[-1,1])i.roof("coppi","tan",ee,w<0?[-20,-7.4,-16,-10.6]:[-20,-7.4,10.6,16],zt(16.2),zt(17.8),{hip1:3,over:0});const x=[[-16.4,16.45],[-13.3,17.9],[-10.7,16.5],[-10.6,17.7],[0,20],[10.6,17.7],[10.7,16.5],[13.3,17.9],[16.4,16.45]];for(let w=1;w<x.length;w++){const[C,T]=[x[w-1],x[w]],P=(V,$,ot)=>ee.p3($,zt(V[1]+ot),V[0]),O=[-u(c(0))[0],0,-u(c(0))[1]];i.face("slate",O,P(C,-20.05,-.4),P(T,-20.05,-.4),P(T,-20.05,.35),P(C,-20.05,.35)),i.face("slate",[0,1,0],P(C,-20.05,.35),P(T,-20.05,.35),P(T,-19.5,.35),P(C,-19.5,.35)),i.face("slate",[-O[0],0,-O[2]],P(C,-19.5,-.4),P(T,-19.5,-.4),P(T,-19.5,.35),P(C,-19.5,.35))}const D=(w,C=0)=>ee.p2(-20-C,w);f("tan",D,0,21.2,8,17.35,.03);for(const w of[-13.5,13.5])f("tan",D,w,5.8,8,15.95,.03);l(ee.rect(-20.7,.8,-11.4,11.4),20.4),l(ee.rect(-1,.8,-5.2,5.2),22.1);for(const w of[-1,1])l(w<0?ee.rect(-20.7,-6.3,-17.1,-11.4):ee.rect(-20.7,-6.3,11.4,17.1),18);const L=[ee.p2(-44,-12.6),ee.p2(-32,-12.6),...Array.from({length:15},(w,C)=>{const T=-Math.PI/2+Math.PI*(C+1)/16;return ee.p2(-32+12.4*Math.cos(T),12.6*Math.sin(T))}),ee.p2(-32,12.6),ee.p2(-44,12.6)];a("white",L,15.6),i.band("slate",L,zt(15.45),zt(15.85),.3);const z=ee.p3(-32,zt(17),0);L.forEach((w,C)=>{const T=L[(C+1)%L.length];i.face("slate",[0,1,0],[w[0],zt(15.85),w[1]],[T[0],zt(15.85),T[1]],z)}),l(Be(L,.4),17);for(const w of[-1,1]){const C=w*9,T=w*(w<0?16.4:17),P=r([-20,C],[-20,T],[-44,T],[-44,C]);i.walls(w<0?"white":"tan",s(P),n,(O,V)=>{const $=(O-ee.p2(0,0)[0])*Math.cos(52*Math.PI/180)+(V-ee.p2(0,0)[1])*Math.sin(52*Math.PI/180);return zt(Math.abs($-T)<.1?9.3:Math.abs($-C)<.1?11:9.3+1.7*(T-$)/(T-C))}),i.face("slate",[0,1,0],ee.p3(-20,zt(11),C),ee.p3(-44,zt(11),C),ee.p3(-44,zt(9.3),T),ee.p3(-20,zt(9.3),T));for(const O of[-23,-27.5,-32,-36.5])f("glass",h(T),O,1.2,6.2,8.2,.07);l(r([-20.7,w*8.9],[-20.7,T+w*.2],[-44,T+w*.2],[-44,w*8.9]),11)}const X=ee.rect(-60.5,-44,-13.7,12);i.walls("tan",s(X),n,zt(21)),i.band("white",X,zt(20.7),zt(21.2),.3),i.roof("slate","tan",Ae(...ee.p2(-52.25,-.85),142),[-12.85,12.85,-8.25,8.25],zt(21.2),zt(22.7),{over:.3});for(const w of[-7,0,6])f("glass",(C,T=0)=>ee.p2(-60.5-T,C),w,1.6,16.8,18.8,.07);for(const w of[-57,-49])f("glass",h(-13.7),w,1.4,15.8,18.3,.07);l(Be(X,.4),22.8);const B=ee.rect(-60.5,-44,12,20.5);a("white",B,13.8,"slate"),i.band("slate",B,zt(13.8),zt(14.15),.15);for(const w of[-56,-49])f("glass",h(20.5),w,1.2,11.4,13,.07);l(Be(B,.2),14.2);for(let w=0;w<9;w++)a("stone",ee.rect(w*.42,(w+1)*.42,-8.9,8.9),-.02-w*.24);for(const w of[-10.1,10.1])a("salmon",ee.rect(.05,3.9,w-1.2,w+1.2),-.5,"stone");l(ee.rect(.8,4,-11.4,11.4),0);for(const[w,C,T]of[[-9,-29,-16.4],[-7.9,16.4,27]]){const P=ee.rect(w-.6,w,C,T);a("cream",P,4.6),i.band("white",P,zt(4.6),zt(4.9),.2);const O=c(w),V=4,$=(T-C)/V;for(let ot=0;ot<V;ot++){const vt=C+(ot+.5)*$;ot===(C<0?V-1:0)?f("glass",O,vt,1.7,-.6,3,.07,.85):f("salmon",O,vt,$-.8,.9,3.9)}for(let ot=C+.3;ot<T;ot+=.55)d("white",O,ot,.2,4.9,5.6,-.3);d("white",O,(C+T)/2,T-C,5.6,5.85,-.45),l(ee.rect(w-.8,w+.2,C-.3,T+.3),5.9)}}function N_(i){const t=new ps,e=[];return U_(t,i,e),I_(t,i,e),{object:t.build({cream:Yt(15786952),salmon:Yt(15044458),coppi:Yt(13413267,"roof"),slate:Yt(7432802),shade:Yt(11890518),tan:Yt(14467481),white:Yt(15723488),stone:Yt(12564649),glass:Yt(5398636,"smooth"),bronze:Yt(6126185,"smooth")}),obstacles:e}}const F_={name:"rendano",replace:["ab7965ad4c674ad8-1","e4d789a1a0674007-0","1e56d489a69349ab-0"],build:N_},ff=[-88.2,-305.7],It=Ae(...ff,75),Zi=Ae(...ff,165),ji=[[-97.1,-356.5],[-59.9,-366.7],[-48.8,-324.7],[-60.9,-321.7],[-69.2,-351],[-97.1,-343],[-89,-312.7],[-99.4,-309.4],[-107,-336.9],[-109.3,-336.2],[-113,-349.9]],Qi=[[-117.9,-400.2],[-113.4,-388.4],[-121.2,-385.4],[-120.3,-382.4],[-86.5,-393.2],[-83.6,-384.4],[-86.4,-383.5],[-83.9,-376.6],[-89,-374.6],[-91.3,-382.1],[-104.6,-378],[-103.2,-375.5],[-101.5,-376],[-97.1,-356.5],[-113,-349.9],[-122.7,-345.2],[-127.1,-353.6],[-141.7,-391.8],[-127.2,-397.4],[-126.8,-396.5]],Va=[[-129.5,-388.9],[-127.8,-384.9],[-122.2,-387],[-124.4,-391]],ai=[[-30.9,-317.4],[-37.4,-315.3],[-42.6,-331.4],[-39.1,-332.8],[-34.2,-327.7]],Ci=[[-43.7,-299.7],[-49.9,-297.8],[-51.4,-303.2],[-45.3,-304.9]],Ga=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function Gn(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const cs=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function sn(i,t,e,n,s,r,o=!1,a="trim"){const l=(c,h,u,f,d)=>i.panel(c,cs(t,(e-h)/t.len),cs(t,(e+h)/t.len),u,f,t.out,d,o?h:0);l(a,s/2+.22,n-.22,n+r+.22,.06),l("dark",s/2,n,n+r,.11)}function Uo(i,t,e,n,s,r,o){const a=Math.hypot(...e.out),[l,c]=cs(e,n/e.len),h=new xi().setFromUnitVectors(new W(0,0,1),new W(e.out[0]/a,0,e.out[1]/a));i.add(t,new zi(r,16),new Gt().compose(new W(l+e.out[0]/a*o,s,c+e.out[1]/a*o),h,new W(1,1,1)))}function Wa(i,t,e,n,s){Uo(i,"trim",t,e,n,s+.22,.07),Uo(i,"dark",t,e,n,s,.11)}function O_(i,t,e,n,s,r,o,a,l){const c=[[s,o],[r,o],[r,a],[(s+r)/2,l],[s,a]],h=m=>c.map(([M,y])=>It.p3(m,y,M)),u=h(e),f=h(n),d=It.p3(-1,0,0),p=It.p3(0,0,0),v=[d[0]-p[0],0,d[2]-p[2]];i.face(t,v,...u),i.face(t,[-v[0],0,-v[2]],...f);const g=It.p3((e+n)/2,(o+a)/2,(s+r)/2);u.forEach((m,M)=>{const y=(M+1)%u.length,_=[(m[0]+u[y][0])/2-g[0],(m[1]+u[y][1])/2-g[1],(m[2]+u[y][2])/2-g[2]];i.face(t,_,m,u[y],f[y],f[M])})}function jh(i,t,e,n){const s=t*1.5,r=8,o=Math.acos((s-t)/s);i.moveTo(-t,e),i.lineTo(t,e);for(let a=0;a<=r;a++)i.lineTo(t-s+s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));for(let a=r-1;a>=0;a--)i.lineTo(s-t-s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));return i}const B_={name:"san-domenico",replace:["25dc88463fea4fdc-3","25dc88463fea4fdc-1","25dc88463fea4fdc-2","25dc88463fea4fdc-4"],build(i){const t=new ps,e=(J,nt)=>i(J,nt)-1.5,n=i(...It.p2(-2,0)),s=[],r=(J,nt,ft)=>s.push({ring:J,top:nt,...ft?{holes:ft}:{}}),o=(J,nt,ft)=>t.prism(J,It.rect(...nt),e,ft,"tiles"),a=-.4,l=n+14,c=n+17.3;t.walls("church",It.rect(.3,26.5,-7,6.2),e,l),t.roof("tiles","church",It,[.7,26.5,-7,6.2],l,c),t.band("trim",It.rect(.3,26.5,-7,6.2),l-.75,l-.35,.18);for(const[J,nt]of[[6.2,1],[-7,-1]]){const ft=Gn(It,[0,J],[26.5,J],[0,nt]);for(const gt of[9.5,15.7,21.9])sn(t,ft,gt,l-5.2,1.9,3.1)}O_(t,"church",-.05,.75,-7.05,6.25,n-1.5,l+.5,c+.65);for(const J of[-1,1]){const nt=It.p3(-.2,l+.5,a+J*6.75),ft=It.p3(-.2,c+.65,a),gt=It.p3(.9,c+.65,a),k=It.p3(.9,l+.5,a+J*6.75),ct=at=>[at[0],at[1]+.12,at[2]];t.face("trim",[0,1,0],ct(nt),ct(ft),ct(gt),ct(k))}const h=Gn(It,[0,-7],[0,6.2],[-1,0]),u=a+7;t.add("trim",new ke(.12,1.1,.12),It.matrix(.3,c+1.3,a)),t.add("trim",new ke(.6,.12,.12),It.matrix(.3,c+1.5,a));const f=(J,nt,ft,gt,k,ct,at)=>{const lt=jh(new ls,nt,0,ft);gt&&lt.holes.push(jh(new Tr,gt,.02,k)),t.add(J,new Oi(lt,{depth:ct,bevelEnabled:!1}),It.matrix(at,n-.05,a))};f("trim",3.1,4.9,2.5,4.8,.65,-.02),f("church",2.5,4.8,2,4.6,.4,-.02),f("trim",2,4.6,1.55,4.3,.25,-.02),f("wood",1.55,4.3,0,0,.1,-.02);const d=n+11.7;Uo(t,"dark",h,u,d,2.45,.1);for(const[J,nt,ft]of[[3,.27,32],[2.5,.17,32],[.55,.14,12]])t.add("trim",new Xs(J,nt,6,ft),It.matrix(-.3,d,a));for(let J=0;J<16;J++){const nt=J*Math.PI/8,ft=new ke(1.9,.13,.12).translate(1.5,0,0).rotateZ(nt);t.add("trim",ft,It.matrix(-.25,d,a)),t.add("trim",new Xs(.4,.07,4,8).translate(Math.cos(nt)*2.1,Math.sin(nt)*2.1,0),It.matrix(-.25,d,a))}for(const[J,nt]of[[-6.95,a-3.25],[a+3.25,6.15]]){t.walls("church",It.rect(-1.15,.1,J,nt),e,n+6),t.face("tiles",[0,1,0],It.p3(-1.45,n+6,J),It.p3(-1.45,n+6,nt),It.p3(0,n+6.9,nt),It.p3(0,n+6.9,J));for(const k of[J,nt])t.face("church",It.p3(0,0,k===J?-1:1).map((ct,at)=>ct-It.p3(0,0,0)[at]),It.p3(-1.15,n+6,k),It.p3(0,n+6,k),It.p3(0,n+6.72,k));t.band("trim",It.rect(-1.15,-.05,J+.02,nt-.02),n+4.5,n+4.75,.12);const ft=Gn(It,[-1.15,J],[-1.15,nt],[-1,0]);for(const k of[.28,.72])Wa(t,ft,ft.len*k,n+3.2,.25);const gt=(k,ct)=>{const[at,lt]=cs(ft,k);return[at+ft.out[0]*.08,ct,lt+ft.out[1]*.08]};t.face("trim",[ft.out[0],0,ft.out[1]],gt(.08,n+4.75),gt(.92,n+4.75),gt(.5,n+5.85))}r(It.rect(-1.6,26.5,-7.4,6.6),c+2),o("church",[6.6,24,6.2,12.55],n+4.6),t.face("tiles",[0,1,0],It.p3(6.3,n+4.5,12.75),It.p3(24,n+4.5,12.75),It.p3(24,n+6.3,6.25),It.p3(6.3,n+6.3,6.25)),t.face("church",It.p3(-1,0,0).map((J,nt)=>J-It.p3(0,0,0)[nt]),It.p3(6.6,n+4.6,6.2),It.p3(6.6,n+4.6,12.55),It.p3(6.6,n+6.3,6.2)),r(It.rect(7.6,24,6.6,12.6),n+6.3);const p=32.5,v=.2,g=n+14.2;t.walls("church",It.rect(26.4,39,-7,7),e,g),t.band("trim",It.rect(26.4,39,-7,7),g-.6,g-.2,.18);const m=Be(It.rect(26.4,39,-7,7),.4),M=It.rect(p-4.6,p+4.6,v-4.6,v+4.6);m.forEach((J,nt)=>{const ft=(nt+1)%4;t.face("tiles",[0,1,0],[J[0],g-.1,J[1]],[m[ft][0],g-.1,m[ft][1]],[M[ft][0],n+16.4,M[ft][1]],[M[nt][0],n+16.4,M[nt][1]])});for(const[J,nt,ft]of[[[26.4,7],[39,7],[0,1]],[[39,7],[39,-7],[1,0]]]){const gt=Gn(It,J,nt,ft);sn(t,gt,gt.len/2,n+10,1.7,2.6,!0)}const[y,_]=It.p2(p,v),A=-75*Math.PI/180,E=(J,nt,ft,gt,k,ct=!1)=>{const at=1/Math.cos(Math.PI/8),lt=new ze(ft/2*at,nt/2*at,k-gt,8,1,ct).rotateY(Math.PI/8+A);return t.add(J,lt.toNonIndexed(),new Gt().makeTranslation(y,(gt+k)/2,_)),lt},I=(J,nt)=>{const ft=nt*Math.PI/4,gt=J/2,k=gt*Math.tan(Math.PI/8),ct=[Math.cos(ft),Math.sin(ft)],at=[-ct[1],ct[0]];return Gn(It,[p+ct[0]*gt-at[0]*k,v+ct[1]*gt-at[1]*k],[p+ct[0]*gt+at[0]*k,v+ct[1]*gt+at[1]*k],ct)};E("church",10.8,10.8,n+13.8,n+20.8),E("trim",11.3,11.3,n+16.4,n+17),E("trim",11.2,11.2,n+20.4,n+20.9),E("tiles",11.9,11.9,n+20.9,n+21.35),E("church",9.9,9.9,n+21.3,n+23.2),E("trim",10.4,10.4,n+23.1,n+23.5);for(let J=0;J<8;J++){const nt=I(10.8,J);sn(t,nt,nt.len/2,n+17.2,J%2?.9:1.4,J%2?2:2.9,!0),Wa(t,I(9.9,J),nt.len*.46,n+22.2,.55);const ft=(J+.5)*Math.PI/4;for(const[ct,at,lt,ht]of[[5.85,"trim",n+17,3.9],[5.55,"trim",n+21.3,2.2]])t.add(at,new ke(.55,ht,.55).rotateY(-ft),It.matrix(p+Math.cos(ft)*ct,lt+ht/2,v+Math.sin(ft)*ct));const[gt,k]=It.p2(p+Math.cos(ft)*5.55,v+Math.sin(ft)*5.55);t.add("trim",new Lo([[0,0],[.25,0],[.14,.25],[.36,.65],[.12,.95],[0,1.25]].map(ct=>new Et(...ct)),6),new Gt().makeTranslation(gt,n+23.45,k))}const N=n+23.4,S=6.1,x=4.8,D=Array.from({length:9},(J,nt)=>{const ft=nt/8*1.33;return new Et(x*Math.cos(ft),S*Math.sin(ft)/Math.sin(1.33))}),L=new Lo(D,16,A).toNonIndexed();L.computeVertexNormals(),t.add("copper",L,new Gt().makeTranslation(y,N,_));for(let J=0;J<16;J++){const nt=A+J*Math.PI/8,ft=new Pu(D.map(gt=>new W(Math.sin(nt)*gt.x,gt.y,Math.cos(nt)*gt.x)));t.add("copper",new ko(ft,8,J%2?.05:.08,3),new Gt().makeTranslation(y,N,_))}const z=N+S;E("trim",3.5,3.3,z-.35,z+.25),E("church",2.4,2.4,z+.2,z+2.5),E("trim",3.1,3.1,z+2.4,z+2.75);for(let J=0;J<8;J++){const nt=I(2.4,J);sn(t,nt,nt.len/2,z+.6,.45,1.4,!0)}t.add("copper",new Bi(1.35,12,5,0,Math.PI*2,0,Math.PI/2),new Gt().makeTranslation(y,z+2.7,_)),t.add("copper",new ze(.15,.3,.9,6),new Gt().makeTranslation(y,z+4.4,_)),t.add("copper",new Bi(.4,8,6),new Gt().makeTranslation(y,z+5.1,_)),t.add("lead",new ke(.1,1.3,.1),It.matrix(p,z+6,v)),t.add("lead",new ke(.65,.1,.1),It.matrix(p,z+6.25,v)),r(It.rect(26.5,39.4,-7.4,7.4),n+16.6);for(const[J,nt]of[[6.2,n+24.7],[5,N+3.6],[3.9,z+.3],[1.8,z+6.7]])r(Array.from({length:12},(ft,gt)=>It.p2(p+J*Math.cos(gt*Math.PI/6),v+J*Math.sin(gt*Math.PI/6))),nt);const X=Be(Ci,.05),B=Be(Ci,-.4),w=Be(Ci,-.55);t.walls("brick",X,e,n+11.4),t.cap("trim",X,n+11.4),t.walls("brick",B,n+11.2,n+16),t.band("trim",B,n+15.6,n+16.05,.25),t.cap("trim",B,n+16),t.walls("brick",w,n+15.8,n+21),t.band("trim",w,n+20.6,n+21.2,.45);const C=Be(Ci,-.95);t.walls("brick",C,n+21,n+22.4),t.band("trim",C,n+22.2,n+22.5,.35);const T=Be(Ci,-.65),P=[Ci.reduce((J,nt)=>J+nt[0],0)/4,Ci.reduce((J,nt)=>J+nt[1],0)/4];T.forEach((J,nt)=>{const ft=T[(nt+1)%4];t.face("lead",[(J[0]+ft[0])/2-P[0],1,(J[1]+ft[1])/2-P[1]],[J[0],n+22.5,J[1]],[ft[0],n+22.5,ft[1]],[P[0],n+24.1,P[1]]);for(const[gt,k,ct,at]of[[w,n+17,1.3,2.9],[B,n+12.3,.8,1.7]]){const lt=gt[nt],ht=gt[(nt+1)%4],H=[(lt[0]+ht[0])/2-P[0],(lt[1]+ht[1])/2-P[1]],et=Math.hypot(ht[0]-lt[0],ht[1]-lt[1]);sn(t,{a:lt,b:ht,out:H,len:et},et/2,k,ct,at,!0),gt===w&&Uo(t,"dark",{a:C[nt],b:C[(nt+1)%4],out:H,len:et-1.1},(et-1.1)/2,n+21.7,.35,.07)}}),t.add("lead",new ze(.07,.07,1.9,5),new Gt().makeTranslation(P[0],n+24.9,P[1])),t.add("lead",new Bi(.32,8,6),new Gt().makeTranslation(P[0],n+24.6,P[1])),r(Be(Ci,.5),n+26),t.prism("stone",[It.p2(24.4,7),It.p2(34.6,7),It.p2(34.6,22.6),[-59.2,-289.9],[-61.4,-299.9]],e,n+11.5,"tiles"),t.roof("tiles","stone",Zi,[7,22.6,-34.6,-24.2],n+11.5,n+14.3);const O=Gn(It,[24,22.6],[34.6,22.6],[0,1]);sn(t,O,5.3,n+8.6,1.3,2.1,!0),sn(t,O,5.3,n+3.6,1.4,2);const V=Gn(It,[34.6,22.6],[34.6,7],[1,0]);for(const J of[3,7.5])for(const nt of[3,7.5])sn(t,V,J,n+nt,1.1,1.8);r(It.rect(23.7,35,7.4,23),n+14.4);for(const[J,nt,ft]of[[[39,47,.2,8.6],n+10.8,n+13.6],[[39,50,-8.1,.2],n+11.3,n+14.3]]){o("white",J,nt),t.roof("tiles","white",It,J,nt,ft,{over:.3});const gt=Gn(It,[J[1],J[3]],[J[1],J[2]],[1,0]);Wa(t,gt,gt.len/2,nt+.2,.55),sn(t,gt,gt.len/2,n+5.2,1.3,2.8,!0);for(const k of[.2,.8])sn(t,gt,gt.len*k,n+1.6,.8,1.3);t.band("trim",It.rect(...J),nt-.3,nt-.05,.12),r(It.rect(J[0],J[1]+.35,J[2]-.3,J[3]+.3),ft)}o("white",[41.3,47.3,8.6,12.4],n+5.6),t.roof("tiles","white",It,[41.3,47.3,8.6,12.4],n+5.6,n+8,{hip0:2.2,hip1:2.2}),sn(t,Gn(It,[47.3,12.4],[47.3,8.6],[1,0]),1.9,n+1.5,.9,2.2,!0),r(It.rect(41,47.7,9,12.8),n+8);const $=i(-33,-318)+5.8;for(const[J,nt,ft]of[[ai[0],ai[4],[.95,.31]],[ai[4],ai[3],[.72,-.69]]]){const gt={a:J,b:nt,out:ft,len:Math.hypot(nt[0]-J[0],nt[1]-J[1])};for(const k of[.3,.7])for(const ct of[1.2,3.8])sn(t,gt,gt.len*k,i(...cs(gt,k))+ct,.9,1.3)}t.prism("white",ai,e,$,"tiles"),t.band("trim",ai,$-.3,$-.05,.15),t.roof("tiles","white",Zi,[-12,3,-57.2,-51],$,$+2.1,{hip0:2.5,hip1:2.5,over:.1});const ot={a:ai[1],b:ai[0],out:[2.1,6.5],len:6.8};sn(t,ot,3.4,i(-34,-316)+.1,1.2,2.3,!0),r(Be(ai,.4),$+2.2);const vt=(J,nt)=>s.some(ft=>ft.top>nt&&Ga(J,ft.ring)&&!(ft.holes??[]).some(gt=>Ga(J,gt))),_t=(J,nt,ft,gt,k=!1)=>{const ct=Math.sign(Qe.area(J.map(at=>new Et(...at))))*(k?-1:1);J.forEach((at,lt)=>{const ht=J[(lt+1)%J.length],H=Math.hypot(ht[0]-at[0],ht[1]-at[1]),et=[(ht[1]-at[1])/H*ct,(at[0]-ht[0])/H*ct],U=Math.floor((H-1)/3.6),Y={a:at,b:ht,out:et,len:H};for(let Q=0;Q<U;Q++){const R=H/2+(Q-(U-1)/2)*3.6,[b,G]=cs(Y,R/H),Z=[b+et[0]*.8,G+et[1]*.8];for(const tt of gt){const q=nt-tt;q>i(...Z)+.7&&!vt(Z,q)&&!ft.some(pt=>Ga(Z,pt))&&sn(t,Y,R,q,1.15,1.85)}}})},j=i(...It.p2(15,-24))+12;t.walls("white",ji,e,j),t.cap("tiles",ji,j),t.band("trim",ji,j-.45,j-.15,.2),t.roof("tiles","white",It,[-12.3,43,-51.5,-38.4],j,j+3.2,{hip0:6,hip1:6.5}),t.roof("tiles","white",Zi,[-45,-8.3,-43,-30.3],j,j+3.2),t.roof("tiles","white",Zi,[-45,-6.8,-1.1,10],j,j+2.8,{hip1:4}),_t(ji,j,[Qi],[2.9,6.5]),_t(ji,j,[Qi,It.rect(0,31,-39.5,-6)],[10]);for(const[J,nt,ft]of[[[30.3,-8.2],[30.3,-38.5],[-1,0]],[[30.3,-38.5],[1,-38.5],[0,1]],[[1,-38.5],[1,-7],[1,0]]]){const gt=Gn(It,J,nt,ft),k=Math.floor(gt.len/3.7);for(let ct=0;ct<k;ct++){const at=(ct+.5)*gt.len/k,lt=i(...cs(gt,at/gt.len));sn(t,gt,at,lt-.1,2.6,4,!0)}}const st=i(...It.p2(-12,-75))+13.5;return t.walls("church",Qi,e,st),t.walls("church",Va,e,st,!0),t.cap("tiles",Qi,st,[Va]),t.band("trim",Qi,st-.45,st-.15,.2),t.roof("tiles","church",Zi,[-96,-50,12.2,23.3],st,st+3,{hip0:5,hip1:5}),t.roof("tiles","church",It,[-12.2,24,-83.2,-74.6],st,st+2.5,{hip1:4}),t.roof("tiles","church",Zi,[-75,-51.5,-4.3,12.2],st,st+2.8,{hip1:6}),t.roof("tiles","church",Zi,[-97,-83.2,4.6,13.4],st,st+2.2,{hip0:4}),t.roof("tiles","church",It,[17,22.3,-74.6,-67.3],st,st+1.4,{hip1:2}),_t(Qi,st,[ji],[2.8,6.3,9.8]),r(Be(ji,.4),j+3.3),r(Be(Qi,.4),st+3.1,[Va]),{object:t.build({church:Yt(14928038),white:Yt(15786176),stone:Yt(14732200,"stone"),brick:Yt(14263428,"stone"),tiles:Yt(13217433,"roof"),copper:Yt(8822161),trim:Yt(15720902),dark:Yt(4867135,"smooth"),wood:Yt(9066038,"smooth"),lead:Yt(11841700,"roof")}),obstacles:s}}},Me=Ae(-37.9,-15.5,310.2),Xa=[[-40.84,-12.05],[-43.77,-8.58],[-70.63,-31.26],[-53.21,-52.39],[-54.74,-53.71],[-52.08,-57.71],[-41.9,-49.88],[-51.09,-38.02],[-32,-22.5]],ci=[[-53.21,-52.39],[-57.39,-47.58],[-62.95,-52.02],[-59.17,-56.94]],Qh=[[-30.64,-38.37],[-33.34,-34.35],[-27.6,-29.95],[-32.5,-22.9],[-51.09,-38.02],[-45.94,-44.66]],tu=[[-88.26,-62.08],[-75.12,-82.4],[-52.3,-68.58],[-36.59,-57.83],[-37.6,-56.54],[-25.22,-44.64],[-24.51,-40.78],[-27.45,-37.54],[-29.75,-39.7],[-30.64,-38.37],[-45.94,-44.66],[-41.9,-49.88],[-52.08,-57.71],[-54.74,-53.71],[-68.75,-63.11],[-73.48,-55.99]],go=[[-72.52,-49.28],[-65.91,-44.4],[-63.53,-47.57],[-58.22,-46.55],[-70.63,-31.26],[-110.08,-56.45]],vo=[[-63.53,-47.57],[-61.23,-50.64],[-57.39,-47.58],[-58.22,-46.55]],_o=[[-119.19,-74.8],[-93.85,-59.44],[-92.47,-61.26],[-89.78,-59.74],[-88.26,-62.08],[-73.48,-55.99],[-76.16,-51.97],[-72.52,-49.28],[-110.08,-56.45],[-135.3,-72.55],[-133.17,-80.55]],xo=[[-118.62,-88.35],[-120.92,-80.63],[-122.35,-81.3],[-124.18,-77.83],[-119.19,-74.8],[-133.17,-80.55],[-130.58,-90.29]],z_=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function qa(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const fi=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function ts(i,t,e,n,s,r,o=!1,a="trim"){const l=(c,h,u,f,d)=>i.panel(c,fi(t,(e-h)/t.len),fi(t,(e+h)/t.len),u,f,t.out,d,o?h:0);l(a,s/2+.2,n-.2,n+r+.2,.06),l("dark",s/2,n,n+r,.14)}function k_(i,t,e,n,s){const r=f=>s.map(([d,p])=>Me.p3(f,p,d)),o=r(e),a=r(n),l=Me.p3(0,0,0),c=Me.p3(-1,0,0),h=[c[0]-l[0],0,c[2]-l[2]];i.face(t,h,...o),i.face(t,[-h[0],0,-h[2]],...a);const u=Me.p3((e+n)/2,s.reduce((f,d)=>f+d[1],0)/s.length,0);o.forEach((f,d)=>{const p=(d+1)%o.length;i.face(t,[(f[0]+o[p][0])/2-u[0],(f[1]+o[p][1])/2-u[1],(f[2]+o[p][2])/2-u[2]],f,o[p],a[p],a[d])})}const H_={name:"san-francesco-assisi",replace:["73eb9917fa60403b-0","73eb9917fa60403b-2","73eb9917fa60403b-3"],build(i){const t=new ps,e=(P,O)=>i(P,O)-1.5,n=[],s=[],r=(P,O)=>{n.push({ring:P,top:O}),s.push({ring:P,top:O})},o=(P,O,V)=>s.some($=>$.ring!==V&&$.top>O&&z_(P,$.ring)),a=Mi(7319),l=(P,O,V,{pitch:$=3.4,width:ot=1.1,height:vt=1.8,arch:_t=[],only:j=st=>!0}={})=>{const st=Math.sign(Qe.area(P.map(bt=>new Et(...bt))));P.forEach((bt,J)=>{if(!j(J))return;const nt=P[(J+1)%P.length],ft=Math.hypot(nt[0]-bt[0],nt[1]-bt[1]),gt=[(nt[1]-bt[1])/ft*st,(bt[0]-nt[0])/ft*st],k=Math.floor((ft-1.2)/$),ct={a:bt,b:nt,out:gt,len:ft};for(let at=0;at<k;at++){const lt=ft/2+(at-(k-1)/2)*$,[ht,H]=fi(ct,lt/ft),et=[ht+gt[0]*.8,H+gt[1]*.8];V.forEach((U,Y)=>{const Q=O-U;Q>i(...et)+.8&&!o(et,Q,P)&&ts(t,ct,lt,Q,ot,vt,_t.includes(Y))})}})},c=(P,O,V,$,ot={})=>{t.walls("conv",P,e,O),t.band("trim",P,O-.6,O-.2,.2);const{planes:vt}=gl(P,V,.3,a);for(const{plane:_t,triangle:j}of vl(P,[],vt))t.face("tiles",[0,1,0],...j.map(([st,bt])=>[st,O+ln(_t,[st,bt]),bt]));t.cap("tiles",P,O-.05),l(P,O,$,ot)},h=(P,O)=>Math.max(...P.map(V=>i(...V)))+O,u=i(...Me.p2(0,0)),f=u+7.4,d=u+14.4,p=u+18.4,v=Me.rect(24.6,38,9.2,23.4);t.walls("wall",Xa,e,f),t.cap("tiles",Xa,f),t.band("trim",Xa,f-.6,f-.25,.2);for(const[P,O,V]of[[-9.1,-5.1,-9.5],[5.1,9.2,9.6]]){const $=O>0?24.6:35.3;t.face("tiles",[0,1,0],Me.p3(.4,f-.3,V),Me.p3($,f-.3,V),Me.p3($,u+9,P>0?5.1:-5.1),Me.p3(.4,u+9,P>0?5.1:-5.1))}const g=Me.rect(.1,35.3,-5.1,5.1);t.walls("wall",g,u+6,d),t.band("trim",g,d-.6,d-.25,.2),t.roof("tiles","wall",Me,[.7,35.3,-5.1,5.1],d,p,{hip1:4,over:.3});for(const P of[-1,1]){const O=qa(Me,[1.5,P*5.1],[24,P*5.1],[0,P]);for(const V of[4.4,11.4,18.4])ts(t,O,V,d-4.6,1.4,3,!0)}for(const[P,O]of[[5.4,-9.1],[13,-9.1],[20.6,-9.1]]){const V=qa(Me,[P-1,O],[P+1,O],[0,-1]);ts(t,V,1,f-4.6,1.4,2.6,!0)}const m=u+13;t.walls("wall",v,f-1,m),t.band("trim",v,m-.6,m-.25,.2),t.roof("tiles","wall",Me,[24.6,38,9.2,23.4],m,m+5,{hip0:6,hip1:6,over:.3}),l(v,m,[3.6],{pitch:4,width:1.3,height:2.4,arch:[0],only:P=>P===1||P===2});const M=qa(Me,[0,-9.1],[0,9.2],[-1,0]);k_(t,"wall",-.1,.65,[[-9.2,u-1.5],[9.3,u-1.5],[9.3,u+8.3],[5.2,u+9.3],[5.2,u+13.2],[0,u+16],[-5.2,u+13.2],[-5.2,u+9.3],[-9.2,u+8.3]]),t.band("ochre",Me.rect(-.12,.1,-9.3,9.4),u+6.7,u+7.6,.12);for(const[P,O]of[[-9.2,8.3],[-5.2,13.2],[-2,13],[2,13],[5.2,13.2],[9.3,8.3]])Math.abs(P)<3||t.add("trim",new ke(.9,O+1.4,.55),Me.matrix(-.3,u-.8+(O+1.4)/2,P+(P>0?-.45:.45)));for(const P of[-1,1])t.face("ochre",[-1,.4,0],Me.p3(-.2,u+13.2,5.2*P),Me.p3(-.2,u+16.1,0),Me.p3(-.4,u+16.1,0),Me.p3(-.4,u+13.2,5.2*P));const y=M.len/2+.05;t.panel("ochre",fi(M,(y-2.2)/M.len),fi(M,(y+2.2)/M.len),u-.2,u+5.6,M.out,.04,2.2),ts(t,M,y,u,3,4.4,!0),ts(t,M,y,u+9.3,2,2.8);for(const P of[-3.5,3.5]){const O=y+P,V=u+9.2;t.panel("trim",fi(M,(O-.9)/M.len),fi(M,(O+.9)/M.len),V,V+3.2,M.out,.1,.9),t.panel("ochre",fi(M,(O-.6)/M.len),fi(M,(O+.6)/M.len),V+.2,V+3,M.out,.15,.6)}r(Me.rect(0,35.3,-5.1,5.1),p+.2),r(Me.rect(0,35.3,-9.1,-5.1),f+2.2),r(Me.rect(0,24.6,5.1,9.2),f+2.2),r(v,m+5.2),r(Me.rect(35.3,38,9.2,18.3),f+.3);const[_,A]=Me.p2(40.3,-3.4),E=7.3,I=u+9.4;t.add("wall",new ze(E,E,I-u+1.6,16,1,!0).toNonIndexed(),new Gt().makeTranslation(_,(I+u-1.6)/2,A)),t.add("trim",new ze(E+.3,E+.3,.35,16),new Gt().makeTranslation(_,I-.2,A));const N=8,S=.95;for(let P=0;P<N;P++){const O=E-(E-1.9)*P/N,V=E-(E-1.9)*(P+.75)/N,$=I+P*S;t.add("tiles",new ze(V,O,S,16).toNonIndexed(),new Gt().makeTranslation(_,$+S/2,A))}const x=I+N*S;t.add("wall",new ze(1.5,1.7,2.1,10).toNonIndexed(),new Gt().makeTranslation(_,x+1,A)),t.add("dark",new ze(.62,.62,1.3,8,1,!1,0,Math.PI).toNonIndexed(),new Gt().makeTranslation(_,x+1.1,A).multiply(new Gt().makeRotationY(-.5)));for(let P=0;P<5;P++)t.add("tiles",new ze(1.7-P*.3-.3,1.7-P*.3,.45,10).toNonIndexed(),new Gt().makeTranslation(_,x+2.3+P*.4,A));t.add("trim",new ze(.05,.05,1.1,4),new Gt().makeTranslation(_,x+4.8,A)),r(Array.from({length:16},(P,O)=>[_+E*Math.cos(O*Math.PI/8),A+E*Math.sin(O*Math.PI/8)]),x+5.5);const D=[ci.reduce((P,O)=>P+O[0],0)/4,ci.reduce((P,O)=>P+O[1],0)/4],L=i(...D),z=L+19.5,X=L+23.8;t.walls("wall",ci,e,z),t.band("trim",ci,L+9.8,L+10.2,.15),t.band("trim",ci,z-.5,z,.25);const B=Be(ci,-.2);t.walls("wall",B,z,X),t.band("trim",B,X-.5,X,.3),ci.forEach((P,O)=>{const V=ci[(O+1)%4],$=Math.hypot(V[0]-P[0],V[1]-P[1]),ot=[(P[0]+V[0])/2-D[0],(P[1]+V[1])/2-D[1]],vt={a:P,b:V,out:ot,len:$};ts(t,vt,$/2,z+.5,1.6,3.2,!0),ts(t,vt,$/2,L+11.8,.7,1.6,!0),t.face("tiles",[ot[0],1,ot[1]],[P[0],X,P[1]],[V[0],X,V[1]],[D[0],X+3.6,D[1]])}),t.add("trim",new ze(.06,.06,1.6,4),new Gt().makeTranslation(D[0],X+4.2,D[1])),r(Be(ci,.3),X+5.1);const w=[2.8,6.4,10,13.6],C=i(-55,-62)+11;return c(tu,C,"hip",w,{arch:[0]}),r(tu,C+3.7),c(Qh,u+9.4,"mono",w),r(Qh,u+11.9),c(go,h(go,5.5),"hip",w),r(go,h(go,5.5)+3.7),t.prism("conv",vo,e,h(vo,4),"tiles"),r(vo,h(vo,4)+.1),c(_o,h(_o,7),"gable",w),r(_o,h(_o,7)+3.7),c(xo,h(xo,8),"hip",w),r(xo,h(xo,8)+3.7),{object:t.build({wall:Yt(15391406),conv:Yt(14998208),trim:Yt(15984847),ochre:Yt(13147244),tiles:Yt(13413267,"roof"),dark:Yt(4866105,"smooth")}),obstacles:n}}},xe=([i,t,e,n])=>[[i,e],[t,e],[t,n],[i,n]],Ya=i=>i.flatMap((t,e)=>{const n=i[(e+1)%i.length],s=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3);return Array.from({length:s},(r,o)=>[t[0]+(n[0]-t[0])*o/s,t[1]+(n[1]-t[1])*o/s])}),eu={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]},$a=(i,t,e)=>i==="n"||i==="s"?[e,t]:[t,e];function V_(i){const t=new ps,e=[],n=(H,et)=>i(H,et)-1.3,s=(H,et,U=.5)=>e.push({ring:Be(xe(H),U),top:et}),r=(H,et,U)=>{t.walls(H,Ya(xe(et)),n,U),t.cap(H,xe(et),U)},o=(H,et,U,Y,Q,R,b)=>{t.walls(H,xe([et,U,R,b]),Y,Q),t.cap(H,xe([et,U,R,b]),Q),t.cap(H,xe([et,U,R,b]),Y,[],!0)},a=(H,et,U,Y,Q,R,b,G,Z=!1)=>t.panel(H,$a(et,U,Y-R/2),$a(et,U,Y+R/2),Q,Q+b,eu[et],G,Z?R/2:0),l=(H,et,U,Y,Q,R,b=!1,G="trim")=>{a(G,H,et,U,Y-.2,Q+.45,R+.45,.07,b),a("dark",H,et,U,Y,Q,R,.13,b)},c=(H,et,U,Y,Q,R,b=1.1,G=1.8)=>{const Z=Math.max(1,Math.floor((Y-U)/R)),tt=(Y-U-Z*R)/2;for(let q=0;q<Z;q++){const pt=U+tt+R*(q+.5),mt=$a(H,et,pt),xt=eu[H];Q>i(mt[0]+xt[0],mt[1]+xt[1])+.6&&l(H,et,pt,Q,b,G)}},h=(H,et,U="trim")=>t.band(U,xe(H),et-.32,et-.04,.22),u=[80,85.4,-321.6,-315.8],f=82.7,d=-318.7,p=248.3,v=256.9,g=258.4,m=262.9,M=263.7,y=H=>[u[0]+H,u[1]-H,u[2]+H,u[3]-H];r("stone",u,v),t.walls("stone",xe(y(.3)),v,m),t.cap("stone",xe(y(.3)),m),t.band("trim",Ya(xe(u)),242.3,242.9,.2),t.band("trim",xe(u),p-.5,p+.2,.32),t.band("trim",xe(u),v-.6,v+.15,.42),t.band("trim",xe(y(.3)),g-.35,g,.28),t.band("trim",xe(y(.3)),m-.55,m,.3),t.band("trim",xe(y(.3)),m+.3,M,.5),t.walls("stone",xe(y(.3)),m,M);const _=[["s",u[3],f,1],["n",u[2],f,-1],["w",u[0],d,-1],["e",u[1],d,1]];for(const[H,et,U,Y]of _){const Q=et-Y*.3;for(const R of[-2.3,2.3])a("trim",H,et,U+R,242.9,.65,p-.5-242.9,.09),a("trim",H,et,U+R,p+.2,.65,v-.6-p-.2,.09),a("trim",H,Q,U+R*.84,g,.45,m-.55-g,.16);H!=="e"&&(l(H,et,U,251,1.45,2.9,!0),a("trim",H,et,U,253.95,2.3,.22,.2)),(H==="s"||H==="w")&&(l(H,et,U,244.3,1.1,2.2,!0),a("trim",H,et,U,242.95,2,.95,.11)),l(H,Q,U,g+.25,1.65,3.4,!0)}for(const[H,et]of xe(y(.3))){const U=new ze(.22,.26,m-.55-g,8);t.add("trim",U,new Gt().makeTranslation(H+Math.sign(f-H)*.05,(g+m-.55)/2,et+Math.sign(d-et)*.05))}const A=Be(xe(y(.3)),.3);A.forEach((H,et)=>{const U=A[(et+1)%4],Y=Q=>t.add("iron",new ke(Math.abs(U[0]-H[0])+.08,.08,Math.abs(U[1]-H[1])+.08),new Gt().makeTranslation((H[0]+U[0])/2,Q,(H[1]+U[1])/2));Y(M+1.05),Y(M+.55);for(let Q=1;Q<8;Q++)t.add("iron",new ke(.07,1.05,.07),new Gt().makeTranslation(H[0]+(U[0]-H[0])*Q/8,M+.52,H[1]+(U[1]-H[1])*Q/8));t.add("trim",new ke(.45,.7,.45),new Gt().makeTranslation(H[0],M+.35,H[1])),t.add("iron",new cl(.22,.9,6),new Gt().makeTranslation(H[0],M+1.15,H[1]))});const E=[[2.3,0],[2.3,.45],[2.15,1.1],[1.75,1.75],[1.15,2.2],[.5,2.45]],I=24,N=([H,et])=>Array.from({length:I},(U,Y)=>{const Q=Y/I*2*Math.PI,R=Math.cos(Q),b=Math.sin(Q),G=H/(Math.abs(R)**3.2+Math.abs(b)**3.2)**(1/3.2);return[f+G*R,M+et,d+G*b]});for(let H=0;H+1<E.length;H++){const et=N(E[H]),U=N(E[H+1]);for(let Y=0;Y<I;Y++){const Q=(Y+1)%I,R=(Y+.5)/I*2*Math.PI;t.face("dome",[Math.cos(R),.35,Math.sin(R)],et[Y],et[Q],U[Q],U[Y])}}for(const H of[0,1,2,3].map(et=>et*Math.PI/2))E.slice(0,-1).forEach(([et,U],Y)=>{const[Q,R]=E[Y+1],b=new W(f+et*Math.cos(H),M+U,d+et*Math.sin(H)),G=new W(f+Q*Math.cos(H),M+R,d+Q*Math.sin(H)),Z=G.clone().sub(b),tt=new xi().setFromUnitVectors(new W(0,1,0),Z.clone().normalize());t.add("iron",new ze(.07,.07,Z.length(),5),new Gt().compose(b.add(G).multiplyScalar(.5),tt,new W(1,1,1)))});const S=(H,et,U,Y=0)=>t.add(et,H,new Gt().makeTranslation(f+Y,U,d));S(new ze(.45,.6,.7,8),"trim",M+2.65),S(new ze(.68,.5,.2,8),"trim",M+3.1),S(new ze(.16,.34,.65,8),"trim",M+3.5),S(new Bi(.4,10,8),"dome",M+4.15),S(new ke(.1,1.8,.1),"iron",M+5.35),S(new ke(.8,.1,.1),"iron",M+5.8),S(new ke(.7,.35,.05),"iron",M+4.95,-.38),s(u,M+1.6,.8),e.push({ring:xe(y(1.6)),top:M+6.3});const x=-315.8,D=92.4,L=i(D,x+.6),z=[85.4,99.4,-317.2,x];r("stone",z,260.2),s(z,261,.9);const X=(H,et,U)=>o("trim",85.4,99.4+U,H,et,x-.2,x+U);X(248.3,248.65,.45),X(249.6,250.15,.7),X(258.3,258.6,.35),X(259.7,260.1,.55),o("trim",85.4,100.1,260.1,260.55,-317.4,x+.75),o("stone",85.6,99.2,260.55,261,-317,x+.1);for(let H=85.9;H<99.3;H+=1.25)o("trim",H,H+.3,248.65,249.6,x-.1,x+.16);for(const H of[86.05,89.7,95.1,98.75])o("trim",H-.6,H+.6,i(H,x+.5)-1,L+.9,x-.2,x+.48),o("trim",H-.45,H+.45,L+.9,247.85,x-.2,x+.3),o("trim",H-.6,H+.6,247.85,248.3,x-.2,x+.42),o("trim",H-.55,H+.55,250.15,250.9,x-.2,x+.36),o("trim",H-.36,H+.36,250.9,257.85,x-.2,x+.22),o("trim",H-.55,H+.55,257.85,258.3,x-.2,x+.32);for(const H of[87.9,96.9])l("s",x,H,244,1.45,2.7,!0),a("niche","s",x,H,244,1.45,2.7,.16,!0),a("trim","s",x,H,251.8,2.2,4.8,.07,!0),a("niche","s",x,H,252.1,1.6,4.15,.13,!0);a("trim","s",x,D,L,3.2,248.2-L,.07,!0),a("dark","s",x,D,L,2.5,4.1,.13),a("niche","s",x,D,L+4.55,2.4,1.35,.13,!0),l("s",x,D,251.9,2.15,4.3),a("trim","s",x,D,256.65,2.9,.25,.22);const B=(H,et,U)=>t.add(et,new zi(H,14),new Gt().makeTranslation(D,257.6,U));B(.72,"trim",x+.1),B(.42,"niche",x+.16);for(let H=0;H<3;H++)o("flat",80-H*.35,85.4,n(80,x+1),i(82.7,x+1)+.55-H*.18,x,x+.7+H*.4);s([80,85.4,x+.5,x+1.6],i(86.2,x+2.4)+.3,.8);const w=[85.4,99.4,-347,-317.2],C=257.2,T=259.9;r("white",w,C),t.roof("coppi","white",Ae(D,x,0),[1.2,31.2,-7,7],C,T,{over:.45}),h([85.4,99.4,-347,-317.2],C),s(w,T);for(const H of[-326,-331.8,-337.6,-343.4])l("w",85.4,H,253.1,1.5,2.9,!0),l("e",99.4,H,253.1,1.5,2.9,!0);const P=[80,85.4,-347,-321.6],O=249.9,V=252.2;t.walls("plaster",Ya(xe(P)),n,O),t.roof("coppi","plaster",Ae(85.4,-321.6,0),[.35,25.05,-5.4,0],O,V,{ridgeV:0,over:.35}),t.face("plaster",[0,0,1],[80,O,-321.6],[85.4,O,-321.6],[85.4,V,-321.6]),t.face("plaster",[0,0,-1],[80,O,-347],[85.4,O,-347],[85.4,V,-347]),t.face("plaster",[1,0,0],[85.4,O,-347],[85.4,V,-347],[85.4,V,-321.6],[85.4,O,-321.6]),s(P,V);for(const H of[-323.5,-329.5,-333])a("trim","w",80,H,n(80,H)+1.3,.55,O-n(80,H)-1.6,.09);h(P,O);for(const H of[-326.5,-337,-341,-345])l("w",80,H,246.6,.9,1.5);for(const H of[-331.2,-337,-341,-345])l("w",80,H,242.9,.9,1.5);t.add("dark",new zi(.55,12),new Gt().makeRotationY(-Math.PI/2).setPosition(79.86,248.4,-323.8)),a("dark","w",80,-326.5,i(79.6,-326.5),1.3,2.7,.13,!0);const $=[83.4,99.6,-363,-347],ot=255.6;r("niche",$,ot),t.roof("coppi","niche",Ae(91.5,-347,0),[0,16,-8.1,8.1],ot,259,{hip0:6.5,hip1:8,over:.5}),h($,ot),s($,259,.6);for(const H of[241.2,245,249,252.4])c("w",83.4,-362.5,-347.5,H,3.7),c("n",-363,84,99,H,3.7);c("e",99.6,-362.8,-357.3,252.4,2.7);const vt=[83.4,99.9,-367.2,-363];r("plaster",vt,245.2),t.cap("flat",Be(xe(vt),-.3),245.25),t.band("trim",xe(vt),244.9,245.4,.12),c("w",83.4,-367,-363.2,241.6,3),c("n",-367.2,84,99.5,241.6,3.6),s(vt,245.5);const _t=[99.6,145.4,-356.6,-343.4],j=256.6;r("plaster",_t,j),t.roof("coppi","plaster",Ae(99.6,-350,90),[-4,45.8,-6.6,6.6],j,259.1,{hip1:6,over:.45}),h(_t,j),s(_t,259.1);const st=[99.6,145.4,-359.8,-356.6];r("plaster",st,253.4),t.cap("flat",xe(st),253.45),t.band("trim",xe(st),253.1,253.6,.12),s(st,253.7);for(const H of[244.6,248.6,253.6])c("s",-343.4,102,124,H,3.6),H<253&&c("n",-359.8,100,145,H,3.6);c("n",-356.6,100,142,254.2,3.6,1,1.5),c("e",145.4,-359.5,-357,250.5,2.4),c("e",145.4,-356,-351,252.6,2.4);const bt=[125.6,142.3,-343.4,-310.2],J=257.6;r("plaster",bt,J),t.roof("coppi","plaster",Ae(134,-310.2,0),[.45,39.8,-8.4,8.3],J,260,{hip1:5,over:.45}),h(bt,J),s([125.6,142.3,-350,-310.2],260);for(const H of[249.2,254])c("w",125.6,-343,-318,H,3.8),c("e",142.3,-343,-309.5,H,3.8),c("s",-310.2,127.5,141,H,3.6);const nt=[99.4,102.3,-343.4,-322],ft=[102.3,125.6,-322.4,-317];r("plaster",nt,251.2),t.roof("coppi","plaster",Ae(99.4,-322,0),[.4,21,0,2.9],251.3,252.7,{ridgeV:0,over:.3}),s(nt,252.9,.4),r("plaster",ft,251),t.roof("coppi","plaster",Ae(102.3,-317,90),[.4,22.9,-5.4,0],251.1,252.9,{ridgeV:0,over:.3}),s(ft,253);const gt=[102.3,109.6,-341,-324.5];r("plaster",gt,249.4),t.cap("flat",xe(gt),249.45),t.band("trim",xe(gt),249.15,249.6,.12),s(gt,249.7,.3);for(let H=110.8;H<124.5;H+=2.8)a("dark","s",-343.4,H,i(H,-343),2,3.2,.12,!0),a("dark","n",-322.4,H,i(H,-323),2,3.2,.12,!0);for(let H=-340.5;H<-324;H+=2.9)a("dark","w",125.6,H,i(125,H),2,3.2,.12,!0);c("e",109.6,-340.5,-325,246.3,3,1,1.6);const k=[99.4,105.2,-322,-317],ct=i(102.2,-316.6);r("niche",k,254.6),t.band("trim",xe(k),254.3,254.65,.12),a("trim","s",-317,102.2,ct,3.3,5.4,.07,!0),a("dark","s",-317,102.2,ct,2.4,4.9,.13,!0),l("s",-317,102.2,ct+7.2,1.2,2),s(k,254.8,.3);const at=[105.2,126,-317,-308.2],lt=255.2;r("plaster",at,lt),t.roof("coppi","plaster",Ae(105.2,-312.6,90),[0,20.8,-4.4,4.4],lt,257.9,{over:.4}),h(at,lt),s(at,257.9,.6);const ht=i(104.6,-312.6);a("trim","w",105.2,-312.6,ht,4,5.6,.08,!0),a("dark","w",105.2,-312.6,ht,2.2,4.2,.15,!0),a("trim","w",105.2,-312.6,ht+5.6,4.6,.4,.3),l("w",105.2,-312.6,ht+6.6,1.6,2.2,!0);for(const H of[-314.7,-310.5])l("w",105.2,H,252.2,.8,1.6,!0);return c("s",-308.2,106,125,251.9,3.1,1,1.7),c("s",-308.2,106,125,248.3,3.1,1,1.4),c("n",-317,106,125,253,3.6,1,1.4),{object:t.build({stone:Yt(15324074,"stone"),trim:Yt(15523004),niche:Yt(13216640),white:Yt(15326658),plaster:Yt(14864558),coppi:Yt(13347988,"roof"),dark:Yt(4866104,"smooth"),dome:Yt(11181188),iron:Yt(4011826,"smooth"),flat:Yt(11184534)}),obstacles:e}}const G_={name:"san-francesco-paola",replace:["9ad9ec5d3f2445cb-1","9ad9ec5d3f2445cb-2","9ad9ec5d3f2445cb-3"],build:V_},Ye=Ae(450.2,-13.7,62.6),Ka=Ae(450.2,-13.7,-27.4),W_=248.8,Qt=i=>W_+i,ne={u1:25.2,v0:-12.3,eave:12.2,ridge:14.4},Ee={u0:4.5,u1:17.5,v0:5.3,v1:16},xn={eave:11.4,ridge:13.2},X_=[[0,0],[0,3.6],[-4.7,3.6],[-4.7,16.2],[-.9,16.2],[-.9,25.7],[35.1,25.7],[35.1,14.3],[30.4,14.3],[29.2,16.7],[25.2,16.7],[25.2,0]],nu=(i,t,e)=>typeof i=="number"?i:i(t,e),Rn=(i,t)=>(e,n=0)=>Ye.p2(e,i+t*n),li=(i,t)=>(e,n=0)=>Ye.p2(i+t*n,e),Mo=i=>{const t=i(0),e=i(0,1);return[e[0]-t[0],e[1]-t[1]]},yo=i=>i.map(([t,e])=>Ye.p2(t,e));function q_(i,t,e){const n=(C,T)=>t(C,T)-1.2,s=(C,T,P,O,V,$)=>{const ot=Math.max(1,Math.ceil(Math.abs(O-P)/4)),vt=Mo(T);for(let _t=0;_t<ot;_t++){const j=T(P+(O-P)*_t/ot),st=T(P+(O-P)*(_t+1)/ot);i.face(C,[vt[0],0,vt[1]],[j[0],nu(V,...j),j[1]],[st[0],nu(V,...st),st[1]],[st[0],$,st[1]],[j[0],$,j[1]])}},r=(C,T,P,O,V,$,ot=.06,vt=0)=>i.panel(C,T(P-O/2),T(P+O/2),Qt(V),Qt($),Mo(T),ot,vt),o=(C,T,P,O,V,$,ot)=>{const vt=[T(P,-.05),T(O,-.05),T(O,ot),T(P,ot)];i.walls(C,vt,typeof V=="number"?Qt(V):V,Qt($)),i.cap(C,vt,Qt($))},a=(C,T,P,O,V,$=!0,ot=!1)=>{r("stone",C,T,O+.5,P-.15,P+V+.2,.05,ot?(O+.5)/2:0),r("glass",C,T,O,P,P+V,.1,ot?O/2:0),$&&!ot&&o("stone",C,T-O/2-.35,T+O/2+.35,P-.14,P,.18)},l=(C,T,P)=>e.push({ring:C,top:Qt(T),...P&&{holes:P}}),c=(C,T,P,O,V,$,ot,vt=.62)=>{const _t=O*vt,j=[[P-O/2,V],[P-O/2,V+$]],st=Math.acos((O/2-_t)/_t),bt=6;for(let ft=1;ft<=bt;ft++){const gt=Math.PI-(Math.PI-st)*ft/bt;j.push([P-O/2+_t+_t*Math.cos(gt),V+$+_t*Math.sin(gt)])}for(let ft=bt-1;ft>=1;ft--){const gt=Math.PI-(Math.PI-st)*ft/bt;j.push([P+O/2-_t-_t*Math.cos(gt),V+$+_t*Math.sin(gt)])}j.push([P+O/2,V+$],[P+O/2,V]);const J=Mo(T),nt=Math.hypot(...J);i.face(C,[J[0],0,J[1]],...j.map(([ft,gt])=>{const[k,ct]=T(ft);return[k+J[0]/nt*ot,Qt(gt),ct+J[1]/nt*ot]}))},h=li(0,-1);s("plaster",h,ne.v0,0,n,Qt(ne.eave));for(const[C,T]of[[ne.v0,ne.v0+.9],[-.9,0]])o("stone",h,C,T,n,ne.eave+.9,.12);o("stone",h,ne.v0,0,ne.eave-.25,ne.eave,.3);const u=-6.15;for(let C=0;C<5;C++){const T=.5+(4-C)*.45,P=Qt(.2*(C+1)),O=[h(u-5.9,T),h(u+5.9,T),h(u+5.9,-.05),h(u-5.9,-.05)];i.walls("stone",O,n,P),i.cap("stone",O,P)}c("stone",h,u,4.2,1,2.9,.06),c("glass",h,u,2.6,1,2.5,.12);for(const C of[-1,1])o("stone",h,u+C*2.45-.3,u+C*2.45+.3,n,4,.3);a(h,u,8.7,2.1,3.1,!0),r("stone",h,u,.7,13,13.7,.07,.35);for(const C of[-9.3,-3.1])r("stone",h,C,.9,5.5,8.6,.06);const f=C=>{const T=h(C*6.15+u,0),P=Mo(h),O=[P[0],0,P[1]],V=h(u,0),$=(ot,vt,_t)=>[ot[0]+P[0]*_t,vt,ot[1]+P[1]*_t];i.face("stone",[0,1,0],$(T,Qt(ne.eave),.05),$(V,Qt(ne.ridge),.05),$(V,Qt(ne.ridge+.4),.05),$(T,Qt(ne.eave+.4),.05)),i.face("stone",O,$(T,Qt(ne.eave),.3),$(V,Qt(ne.ridge),.3),$(V,Qt(ne.ridge+.4),.3),$(T,Qt(ne.eave+.4),.3))};f(-1),f(1);const d=Rn(ne.v0,-1),p=Rn(0,1);s("plaster",d,0,ne.u1,n,Qt(ne.eave)),s("plaster",p,0,ne.u1,Qt(8.5),Qt(ne.eave));for(const C of[4.5,9.5,14.5,19.5])a(d,C,8.4,.9,2.2,!1,!0),a(p,C,9.4,.9,1.9,!1,!0);o("stone",d,0,ne.u1,ne.eave-.3,ne.eave,.3),o("stone",p,0,ne.u1,ne.eave-.3,ne.eave,.3),i.roof("roof","plaster",Ye,[0,ne.u1,ne.v0,0],Qt(ne.eave),Qt(ne.ridge),{over:.3});const v=ne.u1,g=ne.v0/2,m=6.1,M=Ye.p2(v,g),y=Ye.p3(v,Qt(11.6),g),_=Array.from({length:7},(C,T)=>{const P=-Math.PI/2+Math.PI*T/6;return[v+m*Math.cos(P),g+m*Math.sin(P)]});_.slice(0,-1).forEach((C,T)=>{const P=Ye.p2(...C),O=Ye.p2(..._[T+1]),V=Qt(8.6);i.face("plaster",[(P[0]+O[0])/2-M[0],0,(P[1]+O[1])/2-M[1]],[P[0],n(...P),P[1]],[O[0],n(...O),O[1]],[O[0],V,O[1]],[P[0],V,P[1]]);const $=ot=>[M[0]+(ot[0]-M[0])*1.08,V-.3,M[1]+(ot[1]-M[1])*1.08];i.face("roof",[0,1,0],$(P),$(O),y)}),l(yo([[ne.u1,ne.v0],..._.slice(1,-1),[ne.u1,0]]),11.6),l(yo([[0,ne.v0],[ne.u1,ne.v0],[ne.u1,0],[0,0]]),ne.ridge);const A=Ye.rect(5.6,9.8,-17.6,-13.4);i.walls("stone",A,n,Qt(11.4)),i.band("stone",A,Qt(11.4),Qt(11.8),.25);for(const[C,T]of[[li(5.6,-1),-15.5],[li(9.8,1),-15.5],[Rn(-17.6,-1),7.7],[Rn(-13.4,1),7.7]])r("glass",C,T,1.5,8.2,10.6,.1,.75),r("stone",C,T,2,8,10.9,.06,1);const E=Ye.p3(7.7,Qt(14),-15.5),I=[Ye.p3(5.4,Qt(11.8),-17.8),Ye.p3(10,Qt(11.8),-17.8),Ye.p3(10,Qt(11.8),-13.2),Ye.p3(5.4,Qt(11.8),-13.2)];I.forEach((C,T)=>i.face("roof",[0,1,0],C,I[(T+1)%4],E)),l(A,14);const N=(C,T,P,O,V,$,ot,vt="house")=>{const _t=Ye.rect(C,T,P,O);return i.walls(vt,_t,n,Qt(V)),i.roof("roof",vt,ot==="u"?Ye:Ka,ot==="u"?[C,T,P,O]:[-O,-P,C,T],Qt(V),Qt($),{over:.35}),l(_t,$),_t};N(-1.2,10.5,-21.6,-12.3,7.2,9,"v"),N(10.5,21,-21.6,-12.3,7.8,9.6,"v"),N(2,26,-28.4,-21.6,6.6,8.4,"u");const S=li(-1.2,-1);for(const C of[-19.6,-14.2])a(S,C,4.3,1,1.7,!0),a(S,C,1,1,1.9,!1);a(Rn(-12.3,-1),14.5,4.3,.9,1.5,!1);const x=yo(X_),D=yo([[Ee.u0,Ee.v0],[Ee.u1,Ee.v0],[Ee.u1,Ee.v1],[Ee.u0,Ee.v1]]);i.walls("ochre",x,n,Qt(xn.eave)),i.band("stone",x,Qt(5.2),Qt(5.5),.12),i.band("stone",x,Qt(xn.eave-.4),Qt(xn.eave),.4),l(x,xn.ridge,[D]),i.cap("roof",x,Qt(xn.eave-.6),[D]);const L=(C,T,P,O,V=[[1.3,2.2,!0],[6.6,2.2,!1]])=>{for(let $=T+O/2;$<P;$+=O)for(const[ot,vt,_t]of V)a(C,$,ot,1,vt,!1,_t)},z=li(-4.7,-1);L(z,3.6,16.2,3.3),L(li(-.9,-1),16.2,25.7,3.2),L(Rn(25.7,1),-.9,35.1,3.6),L(li(35.1,1),14.3,25.7,3.6),L(Rn(3.6,-1),-4.7,0,3),L(Rn(16.2,1),-4.7,-.9,3.8),L(Rn(14.3,-1),30.4,35.1,4);const X=(C,T,P,O)=>{const V=(P-T)/O,$=V-.8;for(let ot=0;ot<O;ot++){const vt=T+(ot+.5)*V;r("glass",C,vt,$,.2,3.8,.1,$/2),r("glass",C,vt,$,6,9.6,.1,$/2)}for(let ot=0;ot<=O;ot++){const vt=T+ot*V;o("stone",C,vt-.35,vt+.35,n,5.9,.15),o("stone",C,vt-.3,vt+.3,5.9,9.6,.12)}o("stone",C,T,P,5.6,5.95,.2),o("stone",C,T,P,9.5,9.9,.3)},B=[Rn(Ee.v0,1),li(Ee.u1,-1),Rn(Ee.v1,-1),li(Ee.u0,1)];i.walls("cream",D,n,Qt(xn.eave-.4),!0),X(B[0],Ee.u0,Ee.u1,4),X(B[2],Ee.u0,Ee.u1,4),X(B[1],Ee.v0,Ee.v1,3),X(B[3],Ee.v0,Ee.v1,3);const w=(C,T,P,O,V={})=>i.roof("roof","ochre",C,T,Qt(P),Qt(O),{over:.4,...V});w(Ye,[Ee.u0,25.2,0,Ee.v0],xn.eave-.4,xn.ridge-.7),w(Ye,[-.9,35.1,Ee.v1,25.7],xn.eave,xn.ridge,{hip0:0,hip1:0}),w(Ka,[-16,-5.3,Ee.u1,25.2],xn.eave-.4,xn.ridge-.7),w(Ka,[-16.2,-3.6,-4.7,4.5],12.4,14.4)}function Y_(i){const t=new ps,e=[];q_(t,i,e);const n=t.build({plaster:Yt(15129792),ochre:Yt(14667952),house:Yt(15324848),cream:Yt(15721152),stone:Yt(13481614,"stone"),roof:Yt(13019797,"roof"),glass:Yt(4865846,"smooth")});return n.children.filter(s=>s.name==="stone").forEach(s=>{const r=s.geometry.getAttribute("uv");for(let o=0;o<r.array.length;o++)r.array[o]*=.6}),{object:n,obstacles:e}}const $_={name:"sant-agostino",replace:["ccb03441614c4674-1","ccb03441614c4674-2","ccb03441614c4674-3","ccb03441614c4674-4"],build:Y_};function K_(i,t,e,n=Object.assign({"./places/cappuccinelle.place.ts":R_,"./places/palazzo-arnone.place.ts":L_,"./places/rendano.place.ts":F_,"./places/san-domenico.place.ts":B_,"./places/san-francesco-assisi.place.ts":H_,"./places/san-francesco-paola.place.ts":G_,"./places/sant-agostino.place.ts":$_})){const s=l=>l.split(":")[0],r=new Set(t.flatMap(l=>[l.id,s(l.id)])),o=new Set,a=[];for(const[l,c]of Object.entries(n)){const h=c.replace.find(f=>!r.has(f)||o.has(f));if(h){console.warn("Sostituzione non applicata",l,h);continue}const u=c.build(e);if(!u.object||!u.obstacles.length||u.obstacles.some(f=>!Number.isFinite(f.top)||f.ring.length<3||!f.ring.flat().every(Number.isFinite))){console.warn("Modello incompleto",l);continue}u.object.name=c.name,i.add(u.object),a.push(...u.obstacles),c.replace.forEach(f=>o.add(f))}return{buildings:t.filter(l=>!o.has(l.id)&&!o.has(s(l.id))),obstacles:a}}const rr=new URLSearchParams(location.search);async function df(i){const t=await fetch("./data/"+i);if(!t.ok)throw new Error("Dati mancanti · "+i);return t}async function Ja(i){return(await df(i)).json()}async function iu(i){return new Int16Array(await(await df(i)).arrayBuffer())}async function J_(){const i=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=i||innerWidth<700,e=ce("rotate"),n=matchMedia("(orientation:portrait)");let s=0,r=!0,o=()=>{};function a(){const T=i&&n.matches;T&&!e.open?(o(),e.showModal()):!T&&e.open&&e.close(),s=0}e.addEventListener("cancel",T=>T.preventDefault()),n.addEventListener("change",a),window.addEventListener("resize",a),a();const l=new Rv({canvas:ce("view"),antialias:!t,alpha:!1,powerPreference:"high-performance"});l.shadowMap.enabled=!0,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.shadowMap.type=ru;const c=new Jd,h=new Mn(59,1,.4,11e3);function u(){l.setPixelRatio(Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)))),l.setSize(innerWidth,innerHeight,!1),h.aspect=innerWidth/innerHeight,h.fov=He(59/Math.min(1,h.aspect)**.35,59,80),h.updateProjectionMatrix()}window.addEventListener("resize",u),u();const f=new Bp,[d,p,v,g,m,M,y]=await Promise.all([iu("terrain.bin"),iu("valley.bin"),Ja("buildings.json"),Ja("context.json"),Ja("network.json"),f.loadAsync("./data/city.webp"),f.loadAsync("./data/valley.webp")]),{ground:_,water:A,floor:E}=Pv(d,p,m.rivers),I=S_(c,t);b_(c,_,M,y);const N=E_(c,A);Vv(c,A,_);const S=f2(c,m.bridges,_),x=y_(c,_),D=K_(c,v,_);o2(c,D.buildings,_,t),y2(c,g,_),Hv(c,m.trees,_,t);const L=D.buildings.map(T=>({ring:T.ring,holes:T.holes,top:n2(T,_)})),z=new E2(E,[...L,...x,...D.obstacles,...S]),X=U2(z,h,m,v,g),B=rr.get("view")?.split(",").map(Number),w=Number(rr.get("t"));if(Number.isFinite(w)&&z.reset(He(w,0,pi)),B?.length===5&&B.every(Number.isFinite)){const[T,P,O,V,$]=B;z.pose={x:He(T,-500,500),y:He(P,180,550),z:He(O,-500,500),heading:V,pitch:He($,-90,90)}}rr.has("tour")&&(z.elapsed=0),rr.has("check")&&Object.assign(window,{sim:{flight:z,renderer:l,scene:c}}),o=X.input.clear;const C=l.domElement;C.addEventListener("webglcontextlost",()=>pf("Grafica sospesa. Ricarica la scena per riprendere il volo.")),C.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{X.input.clear(),s=0}),l.setAnimationLoop(T=>{const P=s?(T-s)*.001:0;if(s=T,e.open||X.paused()||document.hidden){s=0;return}P>0&&z.step(z.elapsed===null?Math.min(P,.1):P,X.input.read());const{x:O,y:V,z:$,heading:ot,pitch:vt}=z.pose;h.position.set(O,V,$),h.rotation.set(vt*Pr,-ot*Pr,0,"YXZ"),I.position.copy(h.position),N.value+=Math.min(.1,P),l.render(c,h),r&&(r=!1,ce("loading").hidden=!0,ce("hud").hidden=rr.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),s=0),X.update(T,P)})}function pf(i){const t=ce("loading");if(t.hidden=!1,t.querySelector("span").textContent=i,!t.querySelector("button")){const e=document.createElement("button");e.className="primary",e.textContent="Riprova",e.onclick=()=>location.reload(),t.appendChild(e)}}J_().catch(i=>{console.error(i),pf("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});
