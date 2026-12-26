(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const qf="modulepreload",Yf=function(i,t){return new URL(i,t).href},Wl={},$f=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(e.map(h=>{if(h=Yf(h,n),h in Wl)return;Wl[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const v=o[p];if(v.href===h&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":qf,u||(f.as="script"),f.crossOrigin="",f.href=h,c&&f.setAttribute("nonce",c),document.head.appendChild(f),u)return new Promise((p,v)=>{f.addEventListener("load",p),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};const fl="180",Kf=0,Xl=1,Zf=2,bu=1,Eu=2,gi=3,Yi=0,hn=1,en=2,Gi=0,Ks=1,ql=2,Yl=3,$l=4,wu=5,fs=100,jf=101,Jf=102,Qf=103,td=104,Tu=200,ed=201,nd=202,id=203,Ko=204,Ir=205,sd=206,rd=207,od=208,ad=209,cd=210,ld=211,hd=212,ud=213,fd=214,xc=0,Mc=1,yc=2,Js=3,Sc=4,bc=5,Ec=6,wc=7,ra=0,dd=1,pd=2,Wi=0,md=1,gd=2,vd=3,_d=4,xd=5,Md=6,yd=7,Au=300,Qs=301,tr=302,Tc=303,Ac=304,oa=306,Ti=1e3,ps=1001,Rc=1002,vn=1003,Sd=1004,Kr=1005,Qn=1006,da=1007,ms=1008,Vn=1009,Ru=1010,Cu=1011,Dr=1012,dl=1013,Ms=1014,ti=1015,sr=1016,pl=1017,ml=1018,Ur=1020,Pu=35902,Lu=35899,Iu=1021,Du=1022,Bn=1023,Nr=1026,Fr=1027,gl=1028,vl=1029,Uu=1030,_l=1031,xl=1033,ko=33776,Vo=33777,Ho=33778,Go=33779,Cc=35840,Pc=35841,Lc=35842,Ic=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,zc=37810,Bc=37811,kc=37812,Vc=37813,Hc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,$c=37820,Kc=37821,Zc=36492,jc=36494,Jc=36495,Qc=36283,tl=36284,el=36285,nl=36286,bd=3200,Nu=3201,Ml=0,Ed=1,ki="",Xe="srgb",ys="srgb-linear",Zo="linear",ge="srgb",As=7680,Kl=519,wd=512,Td=513,Ad=514,Fu=515,Rd=516,Cd=517,Pd=518,Ld=519,il=35044,Id=35048,Zl="300 es",ei=2e3,jo=2001;class rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jl=1234567;const Er=Math.PI/180,Or=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function yl(i,t){return(i%t+t)%t}function Dd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ud(i,t,e){return i!==t?(e-i)/(t-i):0}function wr(i,t,e){return(1-e)*i+e*t}function Nd(i,t,e,n){return wr(i,t,1-Math.exp(-e*n))}function Fd(i,t=1){return t-Math.abs(yl(i,t*2)-t)}function Od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kd(i,t){return i+Math.random()*(t-i)}function Vd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(jl=i);let t=jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gd(i){return i*Er}function Wd(i){return i*Or}function Xd(i){return(i&i-1)===0&&i!==0}function qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $d(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ou={DEG2RAD:Er,RAD2DEG:Or,generateUUID:ni,clamp:oe,euclideanModulo:yl,mapLinear:Dd,inverseLerp:Ud,lerp:wr,damp:Nd,pingpong:Fd,smoothstep:Od,smootherstep:zd,randInt:Bd,randFloat:kd,randFloatSpread:Vd,seededRandom:Hd,degToRad:Gd,radToDeg:Wd,isPowerOfTwo:Xd,ceilPowerOfTwo:qd,floorPowerOfTwo:Yd,setQuaternionFromProperEuler:$d,normalize:de,denormalize:On};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ri{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==p){let m=1-a;const g=c*d+l*f+h*p+u*v,M=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const w=Math.sqrt(x),E=Math.atan2(w,g*M);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}const _=a*M;if(c=c*m+d*_,l=l*m+f*_,h=h*m+p*_,u=u*m+v*_,m===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pa=new W,Jl=new Ri;class ie{constructor(t,e,n,s,r,o,a,c,l){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],M=s[1],x=s[4],_=s[7],w=s[2],E=s[5],C=s[8];return r[0]=o*v+a*M+c*w,r[3]=o*m+a*x+c*E,r[6]=o*g+a*_+c*C,r[1]=l*v+h*M+u*w,r[4]=l*m+h*x+u*E,r[7]=l*g+h*_+u*C,r[2]=d*v+f*M+p*w,r[5]=d*m+f*x+p*E,r[8]=d*g+f*_+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ma.makeScale(t,e)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ma=new ie;function zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){const i=zr("canvas");return i.style.display="block",i}const Ql={};function Br(i){i in Ql||(Ql[i]=!0,console.warn(i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const th=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){const i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:Zo,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const ue=jd();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rs;class Jd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=zr("canvas")),Rs.width=t.width,Rs.height=t.height;const s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qd=0;class Sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ga(s[o].image)):r.push(ga(s[o]))}else r=ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tp=0;const va=new W;class Je extends rr{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=ps,s=ps,r=Qn,o=ms,a=Bn,c=Vn,l=Je.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ni(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case Rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case Rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Au;Je.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(f+1)/2,w=(g+1)/2,E=(h+d)/4,C=(u+v)/4,D=(p+m)/4;return x>_&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=C/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=D/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ep extends rr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Je(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends ep{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bu extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class np extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),jr.subVectors(this.max,hr),Cs.subVectors(t.a,hr),Ps.subVectors(t.b,hr),Ls.subVectors(t.c,hr),Pi.subVectors(Ps,Cs),Li.subVectors(Ls,Ps),Qi.subVectors(Cs,Ls);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return!_a(e,Cs,Ps,Ls,jr)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Cs,Ps,Ls,jr))?!1:(Jr.crossVectors(Pi,Li),e=[Jr.x,Jr.y,Jr.z],_a(e,Cs,Ps,Ls,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new W,new W,new W,new W,new W,new W,new W,new W],Rn=new W,Zr=new Zi,Cs=new W,Ps=new W,Ls=new W,Pi=new W,Li=new W,Qi=new W,hr=new W,jr=new W,Jr=new W,ts=new W;function _a(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);const a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ip=new Zi,ur=new W,xa=new W;class or{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);const e=ur.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(xa)),this.expandByPoint(ur.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ai=new W,Ma=new W,Qr=new W,Ii=new W,ya=new W,to=new W,Sa=new W;class sp{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ma.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Ma);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qr),a=Ii.dot(this.direction),c=-Ii.dot(Qr),l=Ii.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ma).addScaledVector(Qr,d),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){ya.subVectors(e,t),to.subVectors(n,t),Sa.crossVectors(ya,to);let o=this.direction.dot(Sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);const c=a*this.direction.dot(to.crossVectors(Ii,to));if(c<0)return null;const l=a*this.direction.dot(ya.cross(Ii));if(l<0||c+l>o)return null;const h=-a*Ii.dot(Sa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,p,v,m){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*c,f=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Di.crossVectors(n,pn),Di.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Di.crossVectors(n,pn)),Di.normalize(),eo.crossVectors(pn,Di),s[0]=Di.x,s[4]=eo.x,s[8]=pn.x,s[1]=Di.y,s[5]=eo.y,s[9]=pn.y,s[2]=Di.z,s[6]=eo.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],M=n[3],x=n[7],_=n[11],w=n[15],E=s[0],C=s[4],D=s[8],T=s[12],y=s[1],O=s[5],R=s[9],N=s[13],H=s[2],z=s[6],b=s[10],A=s[14],I=s[3],L=s[7],U=s[11],V=s[15];return r[0]=o*E+a*y+c*H+l*I,r[4]=o*C+a*O+c*z+l*L,r[8]=o*D+a*R+c*b+l*U,r[12]=o*T+a*N+c*A+l*V,r[1]=h*E+u*y+d*H+f*I,r[5]=h*C+u*O+d*z+f*L,r[9]=h*D+u*R+d*b+f*U,r[13]=h*T+u*N+d*A+f*V,r[2]=p*E+v*y+m*H+g*I,r[6]=p*C+v*O+m*z+g*L,r[10]=p*D+v*R+m*b+g*U,r[14]=p*T+v*N+m*A+g*V,r[3]=M*E+x*y+_*H+w*I,r[7]=M*C+x*O+_*z+w*L,r[11]=M*D+x*R+_*b+w*U,r[15]=M*T+x*N+_*A+w*V,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15];return p*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+g*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],M=u*m*l-v*d*l+v*c*f-a*m*f-u*c*g+a*d*g,x=p*d*l-h*m*l-p*c*f+o*m*f+h*c*g-o*d*g,_=h*v*l-p*u*l+p*a*f-o*v*f-h*a*g+o*u*g,w=p*u*c-h*v*c-p*a*d+o*v*d+h*a*m-o*u*m,E=e*M+n*x+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=M*C,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*g-n*d*g)*C,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*g+n*c*g)*C,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=x*C,t[5]=(h*m*r-p*d*r+p*s*f-e*m*f-h*s*g+e*d*g)*C,t[6]=(p*c*r-o*m*r-p*s*l+e*m*l+o*s*g-e*c*g)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=_*C,t[9]=(p*u*r-h*v*r-p*n*f+e*v*f+h*n*g-e*u*g)*C,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*g+e*a*g)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=w*C,t[13]=(h*v*s-p*u*s+p*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(p*a*s-o*v*s-p*n*c+e*v*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,v=o*h,m=o*u,g=a*u,M=c*l,x=c*h,_=c*u,w=n.x,E=n.y,C=n.z;return s[0]=(1-(v+g))*w,s[1]=(f+_)*w,s[2]=(p-x)*w,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+g))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(p+x)*C,s[9]=(m-M)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Is.set(s[0],s[1],s[2]).length();const o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===ei)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===jo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===ei)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===jo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Is=new W,Cn=new Ht,rp=new W(0,0,0),op=new W(1,1,1),Di=new W,eo=new W,pn=new W,nh=new Ht,ih=new Ri;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class ku{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ap=0;const sh=new W,Ds=new Ri,ci=new Ht,no=new W,fr=new W,cp=new W,lp=new Ri,rh=new W(1,0,0),oh=new W(0,1,0),ah=new W(0,0,1),ch={type:"added"},hp={type:"removed"},Us={type:"childadded",child:null},ba={type:"childremoved",child:null};class Ze extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new W,e=new Hn,n=new Ri,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new ie}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(fr,no,this.up):ci.lookAt(no,fr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(ci),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ze.DEFAULT_UP=new W(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new W,li=new W,Ea=new W,hi=new W,Ns=new W,Fs=new W,lh=new W,wa=new W,Ta=new W,Aa=new W,Ra=new Ne,Ca=new Ne,Pa=new Ne;class zn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),li.subVectors(n,e),Ea.subVectors(t,e);const o=Pn.dot(Pn),a=Pn.dot(li),c=Pn.dot(Ea),l=li.dot(li),h=li.dot(Ea),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ra.setScalar(0),Ca.setScalar(0),Pa.setScalar(0),Ra.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,n),Pa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ra,r.x),o.addScaledVector(Ca,r.y),o.addScaledVector(Pa,r.z),o}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),li.subVectors(t,e),Pn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Pn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return zn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ns.subVectors(s,n),Fs.subVectors(r,n),wa.subVectors(t,n);const c=Ns.dot(wa),l=Fs.dot(wa);if(c<=0&&l<=0)return e.copy(n);Ta.subVectors(t,s);const h=Ns.dot(Ta),u=Fs.dot(Ta);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ns,o);Aa.subVectors(t,r);const f=Ns.dot(Aa),p=Fs.dot(Aa);if(p>=0&&f<=p)return e.copy(r);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Fs,a);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return lh.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(lh,a);const g=1/(m+v+d);return o=v*g,a=d*g,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},io={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=yl(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=La(o,r,t+1/3),this.g=La(o,r,t),this.b=La(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ue.workingToColorSpace(tn.copy(this),t),Math.round(oe(tn.r*255,0,255))*65536+Math.round(oe(tn.g*255,0,255))*256+Math.round(oe(tn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Xe){ue.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(io);const n=wr(Ui.h,io.h,e),s=wr(Ui.s,io.s,e),r=wr(Ui.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new zt;zt.NAMES=Vu;let up=0;class ar extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ks,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Ir,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Ir&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Hu extends ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new W,so=new Tt;let fp=0;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}}class Gu extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wu extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dp=0;const Mn=new Ht,Ia=new Ze,Os=new W,mn=new Zi,dr=new Zi,$e=new W;class ye extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Wu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(mn.min,dr.min),mn.expandByPoint($e),$e.addVectors(mn.max,dr.max),mn.expandByPoint($e)):(mn.expandByPoint(dr.min),mn.expandByPoint(dr.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),$e.add(Os)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new W,c[D]=new W;const l=new W,h=new W,u=new W,d=new Tt,f=new Tt,p=new Tt,v=new W,m=new W;function g(D,T,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),p.sub(d);const O=1/(f.x*p.y-p.x*f.y);isFinite(O)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(O),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(O),a[D].add(v),a[T].add(v),a[y].add(v),c[D].add(m),c[T].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,T=M.length;D<T;++D){const y=M[D],O=y.start,R=y.count;for(let N=O,H=O+R;N<H;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const x=new W,_=new W,w=new W,E=new W;function C(D){w.fromBufferAttribute(s,D),E.copy(w);const T=a[D];x.copy(T),x.sub(w.multiplyScalar(w.dot(T))).normalize(),_.crossVectors(E,T);const O=_.dot(c[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,O)}for(let D=0,T=M.length;D<T;++D){const y=M[D],O=y.start,R=y.count;for(let N=O,H=O+R;N<H;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hh=new Ht,es=new sp,ro=new or,uh=new W,oo=new W,ao=new W,co=new W,Da=new W,lo=new W,fh=new W,ho=new W;class Pe extends Ze{constructor(t=new ye,e=new Hu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Da.fromBufferAttribute(u,t),o?lo.addScaledVector(Da,h):lo.addScaledVector(Da.sub(e),h))}e.add(lo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ro.containsPoint(es.origin)===!1&&(es.intersectSphere(ro,uh)===null||es.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),es.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=x;_<w;_+=3){const E=a.getX(_),C=a.getX(_+1),D=a.getX(_+2);s=uo(this,g,t,n,l,h,u,E,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=uo(this,o,t,n,l,h,u,M,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=x;_<w;_+=3){const E=_,C=_+1,D=_+2;s=uo(this,g,t,n,l,h,u,E,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=m,x=m+1,_=m+2;s=uo(this,o,t,n,l,h,u,M,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function pp(i,t,e,n,s,r,o,a){let c;if(t.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ho);return l<e.near||l>e.far?null:{distance:l,point:ho.clone(),object:i}}function uo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,oo),i.getVertexPosition(c,ao),i.getVertexPosition(l,co);const h=pp(i,t,e,n,oo,ao,co,fh);if(h){const u=new W;zn.getBarycoord(fh,oo,ao,co,u),s&&(h.uv=zn.getInterpolatedAttribute(s,a,c,l,u,new Tt)),r&&(h.uv1=zn.getInterpolatedAttribute(r,a,c,l,u,new Tt)),o&&(h.normal=zn.getInterpolatedAttribute(o,a,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new W,materialIndex:0};zn.getNormal(oo,ao,co,d.normal),h.face=d,h.barycoord=u}return h}class Re extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(v,m,g,M,x,_,w,E,C,D,T){const y=_/C,O=w/D,R=_/2,N=w/2,H=E/2,z=C+1,b=D+1;let A=0,I=0;const L=new W;for(let U=0;U<b;U++){const V=U*O-N;for(let Y=0;Y<z;Y++){const st=Y*y-R;L[v]=st*M,L[m]=V*x,L[g]=H,l.push(L.x,L.y,L.z),L[v]=0,L[m]=0,L[g]=E>0?1:-1,h.push(L.x,L.y,L.z),u.push(Y/C),u.push(1-U/D),A+=1}}for(let U=0;U<D;U++)for(let V=0;V<C;V++){const Y=d+V+z*U,st=d+V+z*(U+1),ht=d+(V+1)+z*(U+1),ft=d+(V+1)+z*U;c.push(Y,st,ft),c.push(st,ht,ft),I+=6}a.addGroup(f,I,T),f+=I,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function er(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){const t={};for(let e=0;e<i.length;e++){const n=er(i[e]);for(const s in n)t[s]=n[s]}return t}function mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const gp={clone:er,merge:cn};var vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class bl extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new W,dh=new Tt,ph=new Tt;class bn extends bl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,dh,ph),e.subVectors(ph,dh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zs=-90,Bs=1;class xp extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(zs,Bs,t,e);s.layers=this.layers,this.add(s);const r=new bn(zs,Bs,t,e);r.layers=this.layers,this.add(r);const o=new bn(zs,Bs,t,e);o.layers=this.layers,this.add(o);const a=new bn(zs,Bs,t,e);a.layers=this.layers,this.add(a);const c=new bn(zs,Bs,t,e);c.layers=this.layers,this.add(c);const l=new bn(zs,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class qu extends Je{constructor(t=[],e=Qs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mp extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Gi});r.uniforms.tEquirect.value=e;const o=new Pe(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=Qn),new xp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Hi extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yp={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Sp extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new W;class Tr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ep extends Je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=vn,h=vn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mh extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ks=new Ht,gh=new Ht,fo=[],vh=new Zi,wp=new Ht,pr=new Pe,mr=new or;class El extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),vh.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(vh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),mr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),gh.multiplyMatrices(n,ks),pr.matrixWorld=gh,pr.raycast(t,fo);for(let o=0,a=fo.length;o<a;o++){const c=fo[o];c.instanceId=r,c.object=this,e.push(c)}fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ep(new Float32Array(s*this.count),s,this.count,gl,ti));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Na=new W,Tp=new W,Ap=new ie;class hs{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Na.subVectors(n,e).cross(Tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new or,Rp=new Tt(.5,.5),po=new W;class aa{constructor(t=new hs,e=new hs,n=new hs,s=new hs,r=new hs,o=new hs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],M=r[12],x=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,g-p,w-M).normalize(),s[1].setComponents(l+o,f+h,g+p,w+M).normalize(),s[2].setComponents(l+a,f+u,g+v,w+x).normalize(),s[3].setComponents(l-a,f-u,g-v,w-x).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,g-m,w-_).normalize();else if(s[4].setComponents(l-c,f-d,g-m,w-_).normalize(),e===ei)s[5].setComponents(l+c,f+d,g+m,w+_).normalize();else if(e===jo)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);const e=Rp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wl extends Je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tl extends Je{constructor(t,e,n=Ms,s,r,o,a=vn,c=vn,l,h=Nr,u=1){if(h!==Nr&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Yu extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ai extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new W,h=new Tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ue extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const v=[],m=n/2;let g=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function M(){const _=new W,w=new W;let E=0;const C=(e-t)/n;for(let D=0;D<=r;D++){const T=[],y=D/r,O=y*(e-t)+t;for(let R=0;R<=s;R++){const N=R/s,H=N*c+a,z=Math.sin(H),b=Math.cos(H);w.x=O*z,w.y=-y*n+m,w.z=O*b,u.push(w.x,w.y,w.z),_.set(z,C,b).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-y),T.push(p++)}v.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){const y=v[T][D],O=v[T+1][D],R=v[T+1][D+1],N=v[T][D+1];(t>0||T!==0)&&(h.push(y,O,N),E+=3),(e>0||T!==r-1)&&(h.push(O,R,N),E+=3)}l.addGroup(g,E,0),g+=E}function x(_){const w=p,E=new Tt,C=new W;let D=0;const T=_===!0?t:e,y=_===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),p++;const O=p;for(let R=0;R<=s;R++){const H=R/s*c+a,z=Math.cos(H),b=Math.sin(H);C.x=T*b,C.y=m*y,C.z=T*z,u.push(C.x,C.y,C.z),d.push(0,y,0),E.x=z*.5+.5,E.y=b*.5*y+.5,f.push(E.x,E.y),p++}for(let R=0;R<s;R++){const N=w+R,H=O+R;_===!0?h.push(H,H+1,N):h.push(H+1,H,N),D+=3}l.addGroup(g,D,_===!0?1:2),g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Al extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Al(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rl extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new W,_=new W,w=new W;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],_),f(e[E+2],w),c(x,_,w,M)}function c(M,x,_,w){const E=w+1,C=[];for(let D=0;D<=E;D++){C[D]=[];const T=M.clone().lerp(_,D/E),y=x.clone().lerp(_,D/E),O=E-D;for(let R=0;R<=O;R++)R===0&&D===E?C[D][R]=T:C[D][R]=T.clone().lerp(y,R/O)}for(let D=0;D<E;D++)for(let T=0;T<2*(E-D)-1;T++){const y=Math.floor(T/2);T%2===0?(d(C[D][y+1]),d(C[D+1][y]),d(C[D][y])):(d(C[D][y+1]),d(C[D+1][y+1]),d(C[D+1][y]))}}function l(M){const x=new W;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(M),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const M=new W;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const _=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;o.push(_,1-w)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){const x=o[M+0],_=o[M+2],w=o[M+4],E=Math.max(x,_,w),C=Math.min(x,_,w);E>.9&&C<.1&&(x<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,x){const _=M*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const M=new W,x=new W,_=new W,w=new W,E=new Tt,C=new Tt,D=new Tt;for(let T=0,y=0;T<r.length;T+=9,y+=6){M.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),E.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),w.copy(M).add(x).add(_).divideScalar(3);const O=m(w);v(E,y+0,M,O),v(C,y+2,x,O),v(D,y+4,_,O)}}function v(M,x,_,w){w<0&&M.x===1&&(o[x]=M.x-1),_.x===0&&_.z===0&&(o[x]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.vertices,t.indices,t.radius,t.details)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Tt:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,s=[],r=[],o=[],a=new W,c=new Ht;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cl extends si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Tt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cp extends Cl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const mo=new W,Fa=new Pl,Oa=new Pl,za=new Pl;class $u extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),l=mo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Fa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,v,m),Oa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,v,m),za.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Oa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),za.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Fa.calc(c),Oa.calc(c),za.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _h(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Pp(i,t){const e=1-i;return e*e*t}function Lp(i,t){return 2*(1-i)*i*t}function Ip(i,t){return i*i*t}function Ar(i,t,e,n){return Pp(i,t)+Lp(i,e)+Ip(i,n)}function Dp(i,t){const e=1-i;return e*e*e*t}function Up(i,t){const e=1-i;return 3*e*e*i*t}function Np(i,t){return 3*(1-i)*i*i*t}function Fp(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return Dp(i,t)+Up(i,e)+Np(i,n)+Fp(i,s)}class Ku extends si{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Op extends si{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y),Rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zu extends si{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends si{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends si{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends si{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y),Ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_h(a,c.x,l.x,h.x,u.x),_h(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}}var Jo=Object.freeze({__proto__:null,ArcCurve:Cp,CatmullRomCurve3:$u,CubicBezierCurve:Ku,CubicBezierCurve3:Op,EllipseCurve:Cl,LineCurve:Zu,LineCurve3:ju,QuadraticBezierCurve:Ju,QuadraticBezierCurve3:Qu,SplineCurve:tf});class zp extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Jo[s.type]().fromJSON(s))}return this}}class kr extends zp{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zu(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ju(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ku(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new tf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Cl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _s extends kr{constructor(t){super(t),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new kr().fromJSON(s))}return this}}function Bp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ef(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Wp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=i[d],p=i[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Vr(r,o,e,a,c,l,0),o}function ef(i,t,e,n,s){let r;if(s===e0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=xh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xh(o/n|0,i[o],i[o+1],r);return r&&nr(r,r.next)&&(Gr(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(nr(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Vp(i,n,s,r):kp(i)){t.push(c.i,i.i,l.i),Gr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Hp(Ss(i),t),Vr(i,t,e,n,s,r,2)):o===2&&Gp(i,t,e,n,s,r):Vr(Ss(i),t,e,n,s,r,1);break}}}function kp(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&_r(s,a,r,c,o,l,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Vp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),v=Math.max(a,c,l),m=Math.max(h,u,d),g=sl(f,p,t,e,n),M=sl(v,m,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=g&&_&&_.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&_r(a,h,c,u,l,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&_r(a,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&_r(a,h,c,u,l,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&_r(a,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!nr(n,s)&&sf(n,e,e.next,s)&&Hr(n,s)&&Hr(s,n)&&(t.push(n.i,e.i,s.i),Gr(e),Gr(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function Gp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let c=rf(o,a);o=Ss(o,o.next),c=Ss(c,c.next),Vr(o,t,e,n,s,r,0),Vr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ef(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(jp(l))}s.sort(Xp);for(let r=0;r<s.length;r++)e=qp(s[r],e);return e}function Xp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qp(i,t){const e=Yp(i,t);if(!e)return t;const n=rf(e,i);return Ss(n,n.next),Ss(e,e.next)}function Yp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(nr(i,e))return e;do{if(nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&nf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Hr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&$p(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function $p(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Kp(i,t,e,n){let s=i;do s.z===0&&(s.z=sl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zp(s)}function Zp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function sl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _r(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&nf(i,t,e,n,s,r,o,a)}function Jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qp(i,t)&&(Hr(i,t)&&Hr(t,i)&&t0(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||nr(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function nr(i,t){return i.x===t.x&&i.y===t.y}function sf(i,t,e,n){const s=vo(Ce(i,t,e)),r=vo(Ce(i,t,n)),o=vo(Ce(e,n,i)),a=vo(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&go(i,e,t)||r===0&&go(i,n,t)||o===0&&go(e,i,n)||a===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function Qp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function t0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rf(i,t){const e=rl(i.i,i.x,i.y),n=rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xh(i,t,e,n){const s=rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class n0{static triangulate(t,e,n=2){return Bp(t,e,n)}}class nn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return nn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Mh(t),yh(n,t);let o=t.length;e.forEach(Mh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yh(n,e[c]);const a=n0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Mh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Xi extends ye{constructor(t=new _s([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:i0;let x,_=!1,w,E,C,D;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,w=g.computeFrenetFrames(h,!1),E=new W,C=new W,D=new W),d||(m=0,f=0,p=0,v=0);const T=a.extractPoints(l);let y=T.shape;const O=T.holes;if(!nn.isClockWise(y)){y=y.reverse();for(let ot=0,J=O.length;ot<J;ot++){const rt=O[ot];nn.isClockWise(rt)&&(O[ot]=rt.reverse())}}function N(ot){const rt=10000000000000001e-36;let dt=ot[0];for(let X=1;X<=ot.length;X++){const at=X%ot.length,B=ot[at],K=B.x-dt.x,$=B.y-dt.y,P=K*K+$*$,S=Math.max(Math.abs(B.x),Math.abs(B.y),Math.abs(dt.x),Math.abs(dt.y)),G=rt*S*S;if(P<=G){ot.splice(at,1),X--;continue}dt=B}}N(y),O.forEach(N);const H=O.length,z=y;for(let ot=0;ot<H;ot++){const J=O[ot];y=y.concat(J)}function b(ot,J,rt){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(J,rt)}const A=y.length;function I(ot,J,rt){let dt,X,at;const B=ot.x-J.x,K=ot.y-J.y,$=rt.x-ot.x,P=rt.y-ot.y,S=B*B+K*K,G=B*P-K*$;if(Math.abs(G)>Number.EPSILON){const Q=Math.sqrt(S),tt=Math.sqrt($*$+P*P),q=J.x-K/Q,pt=J.y+B/Q,mt=rt.x-P/tt,_t=rt.y+$/tt,Et=((mt-q)*P-(_t-pt)*$)/(B*P-K*$);dt=q+B*Et-ot.x,X=pt+K*Et-ot.y;const Mt=dt*dt+X*X;if(Mt<=2)return new Tt(dt,X);at=Math.sqrt(Mt/2)}else{let Q=!1;B>Number.EPSILON?$>Number.EPSILON&&(Q=!0):B<-Number.EPSILON?$<-Number.EPSILON&&(Q=!0):Math.sign(K)===Math.sign(P)&&(Q=!0),Q?(dt=-K,X=B,at=Math.sqrt(S)):(dt=B,X=K,at=Math.sqrt(S/2))}return new Tt(dt/at,X/at)}const L=[];for(let ot=0,J=z.length,rt=J-1,dt=ot+1;ot<J;ot++,rt++,dt++)rt===J&&(rt=0),dt===J&&(dt=0),L[ot]=I(z[ot],z[rt],z[dt]);const U=[];let V,Y=L.concat();for(let ot=0,J=H;ot<J;ot++){const rt=O[ot];V=[];for(let dt=0,X=rt.length,at=X-1,B=dt+1;dt<X;dt++,at++,B++)at===X&&(at=0),B===X&&(B=0),V[dt]=I(rt[dt],rt[at],rt[B]);U.push(V),Y=Y.concat(V)}let st;if(m===0)st=nn.triangulateShape(z,O);else{const ot=[],J=[];for(let rt=0;rt<m;rt++){const dt=rt/m,X=f*Math.cos(dt*Math.PI/2),at=p*Math.sin(dt*Math.PI/2)+v;for(let B=0,K=z.length;B<K;B++){const $=b(z[B],L[B],at);it($.x,$.y,-X),dt===0&&ot.push($)}for(let B=0,K=H;B<K;B++){const $=O[B];V=U[B];const P=[];for(let S=0,G=$.length;S<G;S++){const Q=b($[S],V[S],at);it(Q.x,Q.y,-X),dt===0&&P.push(Q)}dt===0&&J.push(P)}}st=nn.triangulateShape(ot,J)}const ht=st.length,ft=p+v;for(let ot=0;ot<A;ot++){const J=d?b(y[ot],Y[ot],ft):y[ot];_?(C.copy(w.normals[0]).multiplyScalar(J.x),E.copy(w.binormals[0]).multiplyScalar(J.y),D.copy(x[0]).add(C).add(E),it(D.x,D.y,D.z)):it(J.x,J.y,0)}for(let ot=1;ot<=h;ot++)for(let J=0;J<A;J++){const rt=d?b(y[J],Y[J],ft):y[J];_?(C.copy(w.normals[ot]).multiplyScalar(rt.x),E.copy(w.binormals[ot]).multiplyScalar(rt.y),D.copy(x[ot]).add(C).add(E),it(D.x,D.y,D.z)):it(rt.x,rt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){const J=ot/m,rt=f*Math.cos(J*Math.PI/2),dt=p*Math.sin(J*Math.PI/2)+v;for(let X=0,at=z.length;X<at;X++){const B=b(z[X],L[X],dt);it(B.x,B.y,u+rt)}for(let X=0,at=O.length;X<at;X++){const B=O[X];V=U[X];for(let K=0,$=B.length;K<$;K++){const P=b(B[K],V[K],dt);_?it(P.x,P.y+x[h-1].y,x[h-1].x+rt):it(P.x,P.y,u+rt)}}}j(),nt();function j(){const ot=s.length/3;if(d){let J=0,rt=A*J;for(let dt=0;dt<ht;dt++){const X=st[dt];et(X[2]+rt,X[1]+rt,X[0]+rt)}J=h+m*2,rt=A*J;for(let dt=0;dt<ht;dt++){const X=st[dt];et(X[0]+rt,X[1]+rt,X[2]+rt)}}else{for(let J=0;J<ht;J++){const rt=st[J];et(rt[2],rt[1],rt[0])}for(let J=0;J<ht;J++){const rt=st[J];et(rt[0]+A*h,rt[1]+A*h,rt[2]+A*h)}}n.addGroup(ot,s.length/3-ot,0)}function nt(){const ot=s.length/3;let J=0;St(z,J),J+=z.length;for(let rt=0,dt=O.length;rt<dt;rt++){const X=O[rt];St(X,J),J+=X.length}n.addGroup(ot,s.length/3-ot,1)}function St(ot,J){let rt=ot.length;for(;--rt>=0;){const dt=rt;let X=rt-1;X<0&&(X=ot.length-1);for(let at=0,B=h+m*2;at<B;at++){const K=A*at,$=A*(at+1),P=J+dt+K,S=J+X+K,G=J+X+$,Q=J+dt+$;ut(P,S,G,Q)}}}function it(ot,J,rt){c.push(ot),c.push(J),c.push(rt)}function et(ot,J,rt){xt(ot),xt(J),xt(rt);const dt=s.length/3,X=M.generateTopUV(n,s,dt-3,dt-2,dt-1);F(X[0]),F(X[1]),F(X[2])}function ut(ot,J,rt,dt){xt(ot),xt(J),xt(dt),xt(J),xt(rt),xt(dt);const X=s.length/3,at=M.generateSideWallUV(n,s,X-6,X-3,X-2,X-1);F(at[0]),F(at[1]),F(at[3]),F(at[1]),F(at[2]),F(at[3])}function xt(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function F(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return s0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jo[s.type]().fromJSON(s)),new Xi(n,t.options)}}const i0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,c),new Tt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Tt(o,1-c),new Tt(l,1-u),new Tt(d,1-p),new Tt(v,1-g)]:[new Tt(a,1-c),new Tt(h,1-u),new Tt(f,1-p),new Tt(m,1-g)]}};function s0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ca extends Rl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ca(t.radius,t.detail)}}class Qo extends ye{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new W,d=new Tt,f=new W,p=new W,v=new W;let m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(p)}for(let M=0;M<=e;M++){const x=n+M*h*s,_=Math.sin(x),w=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*w,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);const C=c[3*E+0]*_,D=c[3*E+1],T=c[3*E+0]*w;l.push(C,D,T)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const _=x+M*t.length,w=_,E=_+t.length,C=_+t.length+1,D=_+1;r.push(w,E,D),r.push(C,D,E)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.points,t.segments,t.phiStart,t.phiLength)}}class qr extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const M=g*d-o;for(let x=0;x<l;x++){const _=x*u-r;p.push(_,-M,0),v.push(0,0,1),m.push(x/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<a;M++){const x=M+l*g,_=M+l*(g+1),w=M+1+l*(g+1),E=M+1+l*g;f.push(x,_,E),f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.width,t.height,t.widthSegments,t.heightSegments)}}class qi extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new W,d=new W,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const M=[],x=g/n;let _=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const E=w/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-x),M.push(l++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const x=h[g][M+1],_=h[g][M],w=h[g+1][M],E=h[g+1][M+1];(g!==0||o>0)&&f.push(x,_,E),(g!==n-1||c<Math.PI)&&f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ir extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new W,u=new W,d=new W;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,m=(s+1)*(f-1)+p-1,g=(s+1)*(f-1)+p,M=(s+1)*f+p;o.push(v,m,M),o.push(m,g,M)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class la extends ye{constructor(t=new Qu(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new W,c=new W,l=new Tt;let h=new W;const u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),g()}function m(x){h=t.getPointAt(x/e,h);const _=o.normals[x],w=o.binormals[x];for(let E=0;E<=s;E++){const C=E/s*Math.PI*2,D=Math.sin(C),T=-Math.cos(C);c.x=T*_.x+D*w.x,c.y=T*_.y+D*w.y,c.z=T*_.z+D*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const w=(s+1)*(x-1)+(_-1),E=(s+1)*x+(_-1),C=(s+1)*x+_,D=(s+1)*(x-1)+_;p.push(w,E,D),p.push(E,C,D)}}function M(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new la(new Jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class of extends ar{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new zt(16777215),this.specular=new zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gn extends ar{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class af extends ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class r0 extends ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ba={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class o0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const a0=new o0;class Ll{constructor(t){this.manager=t!==void 0?t:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vs=new WeakMap;class c0 extends Ll{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ba.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Vs.get(o);u===void 0&&(u=[],Vs.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=zr("img");function c(){h(),e&&e(this);const u=Vs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Vs.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Ba.remove(`image:${t}`);const d=Vs.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}Vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ba.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class l0 extends Ll{constructor(t){super(t)}load(t,e,n,s){const r=new Je,o=new c0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class cf extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class h0 extends cf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new Ht,Sh=new W,bh=new W;class u0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class lf extends bl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class f0 extends u0{constructor(){super(new lf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class d0 extends cf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new f0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class p0 extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class m0 extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class g0 extends bp{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}function Eh(i,t,e,n){const s=v0(n);switch(e){case Iu:return i*t;case gl:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Uu:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Du:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Lc:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zc:case jc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qc:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case Vn:case Ru:return{byteLength:1,components:1};case Dr:case Cu:case sr:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Ms:case dl:case ti:return{byteLength:4,components:1};case Pu:case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);function hf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,w1=`#if DEPTH_PACKING == 3200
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
}`,T1=`#define DISTANCE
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
}`,A1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,k1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,X1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,Z1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:x0,alphahash_pars_fragment:M0,alphamap_fragment:y0,alphamap_pars_fragment:S0,alphatest_fragment:b0,alphatest_pars_fragment:E0,aomap_fragment:w0,aomap_pars_fragment:T0,batching_pars_vertex:A0,batching_vertex:R0,begin_vertex:C0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:I0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:z0,color_pars_fragment:B0,color_pars_vertex:k0,color_vertex:V0,common:H0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:Z0,envmap_fragment:j0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:cm,lights_lambert_pars_fragment:lm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:vm,lights_fragment_begin:_m,lights_fragment_maps:xm,lights_fragment_end:Mm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Em,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Im,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:Nm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:zm,normal_pars_vertex:Bm,normal_vertex:km,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:$m,project_vertex:Km,dithering_fragment:Zm,dithering_pars_fragment:jm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:e1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:o1,skinnormal_vertex:a1,specularmap_fragment:c1,specularmap_pars_fragment:l1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:f1,transmission_pars_fragment:d1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:v1,background_vert:_1,background_frag:x1,backgroundCube_vert:M1,backgroundCube_frag:y1,cube_vert:S1,cube_frag:b1,depth_vert:E1,depth_frag:w1,distanceRGBA_vert:T1,distanceRGBA_frag:A1,equirect_vert:R1,equirect_frag:C1,linedashed_vert:P1,linedashed_frag:L1,meshbasic_vert:I1,meshbasic_frag:D1,meshlambert_vert:U1,meshlambert_frag:N1,meshmatcap_vert:F1,meshmatcap_frag:O1,meshnormal_vert:z1,meshnormal_frag:B1,meshphong_vert:k1,meshphong_frag:V1,meshphysical_vert:H1,meshphysical_frag:G1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:q1,points_frag:Y1,shadow_vert:$1,shadow_frag:K1,sprite_vert:Z1,sprite_frag:j1},Dt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:cn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:cn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:cn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:cn([Dt.points,Dt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:cn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:cn([Dt.common,Dt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:cn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:cn([Dt.sprite,Dt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:cn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:cn([Dt.lights,Dt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const _o={r:0,b:0,g:0},is=new Hn,J1=new Ht;function Q1(i,t,e,n,s,r,o){const a=new zt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const w=p(x);w===null?g(a,c):w&&w.isColor&&(g(w,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const w=p(_);w&&(w.isCubeTexture||w.mapping===oa)?(h===void 0&&(h=new Pe(new Re(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:er(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(_.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J1.makeRotationFromEuler(is)),h.material.toneMapped=ue.getTransfer(w.colorSpace)!==ge,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Pe(new qr(2,2),new ii({name:"BackgroundMaterial",uniforms:er(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ue.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(_o,Xu(i)),n.buffers.color.setClear(_o.r,_o.g,_o.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,g(a,c)},render:v,addToRenderList:m,dispose:M}}function tg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,O,R,N,H){let z=!1;const b=u(N,R,O);r!==b&&(r=b,l(r.object)),z=f(y,N,R,H),z&&p(y,N,R,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(y,O,R,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,O,R){const N=R.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let z=H[O.id];z===void 0&&(z={},H[O.id]=z);let b=z[N];return b===void 0&&(b=d(c()),z[N]=b),b}function d(y){const O=[],R=[],N=[];for(let H=0;H<e;H++)O[H]=0,R[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:R,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,O,R,N){const H=r.attributes,z=O.attributes;let b=0;const A=R.getAttributes();for(const I in A)if(A[I].location>=0){const U=H[I];let V=z[I];if(V===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),U===void 0||U.attribute!==V||V&&U.data!==V.data)return!0;b++}return r.attributesNum!==b||r.index!==N}function p(y,O,R,N){const H={},z=O.attributes;let b=0;const A=R.getAttributes();for(const I in A)if(A[I].location>=0){let U=z[I];U===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(U=y.instanceColor));const V={};V.attribute=U,U&&U.data&&(V.data=U.data),H[I]=V,b++}r.attributes=H,r.attributesNum=b,r.index=N}function v(){const y=r.newAttributes;for(let O=0,R=y.length;O<R;O++)y[O]=0}function m(y){g(y,0)}function g(y,O){const R=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;R[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),H[y]!==O&&(i.vertexAttribDivisor(y,O),H[y]=O)}function M(){const y=r.newAttributes,O=r.enabledAttributes;for(let R=0,N=O.length;R<N;R++)O[R]!==y[R]&&(i.disableVertexAttribArray(R),O[R]=0)}function x(y,O,R,N,H,z,b){b===!0?i.vertexAttribIPointer(y,O,R,H,z):i.vertexAttribPointer(y,O,R,N,H,z)}function _(y,O,R,N){v();const H=N.attributes,z=R.getAttributes(),b=O.defaultAttributeValues;for(const A in z){const I=z[A];if(I.location>=0){let L=H[A];if(L===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(L=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(L=y.instanceColor)),L!==void 0){const U=L.normalized,V=L.itemSize,Y=t.get(L);if(Y===void 0)continue;const st=Y.buffer,ht=Y.type,ft=Y.bytesPerElement,j=ht===i.INT||ht===i.UNSIGNED_INT||L.gpuType===dl;if(L.isInterleavedBufferAttribute){const nt=L.data,St=nt.stride,it=L.offset;if(nt.isInstancedInterleavedBuffer){for(let et=0;et<I.locationSize;et++)g(I.location+et,nt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let et=0;et<I.locationSize;et++)m(I.location+et);i.bindBuffer(i.ARRAY_BUFFER,st);for(let et=0;et<I.locationSize;et++)x(I.location+et,V/I.locationSize,ht,U,St*ft,(it+V/I.locationSize*et)*ft,j)}else{if(L.isInstancedBufferAttribute){for(let nt=0;nt<I.locationSize;nt++)g(I.location+nt,L.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let nt=0;nt<I.locationSize;nt++)m(I.location+nt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let nt=0;nt<I.locationSize;nt++)x(I.location+nt,V/I.locationSize,ht,U,V*ft,V/I.locationSize*nt*ft,j)}}else if(b!==void 0){const U=b[A];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(I.location,U);break;case 3:i.vertexAttrib3fv(I.location,U);break;case 4:i.vertexAttrib4fv(I.location,U);break;default:i.vertexAttrib1fv(I.location,U)}}}}M()}function w(){D();for(const y in n){const O=n[y];for(const R in O){const N=O[R];for(const H in N)h(N[H].object),delete N[H];delete O[R]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const O=n[y.id];for(const R in O){const N=O[R];for(const H in N)h(N[H].object),delete N[H];delete O[R]}delete n[y.id]}function C(y){for(const O in n){const R=n[O];if(R[y.id]===void 0)continue;const N=R[y.id];for(const H in N)h(N[H].object),delete N[H];delete R[y.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function eg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Vn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ti&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function ig(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new hs,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,x=M*4;let _=g.clippingState||null;c.value=_,_=h(p,d,x,f);for(let w=0;w!==x;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function sg(i){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=Qs:a===Ac&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Mp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qs=4,wh=[.125,.215,.35,.446,.526,.582],ds=20,Va=new lf,Th=new zt;let Ha=null,Ga=0,Wa=0,Xa=!1;const us=(1+Math.sqrt(5))/2,Hs=1/us,Ah=[new W(-us,Hs,0),new W(us,Hs,0),new W(-Hs,0,us),new W(Hs,0,us),new W(0,us,-Hs),new W(0,us,Hs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],rg=new W;class Rh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=rg}=r;Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Ga,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:sr,format:Bn,colorSpace:ys,depthBuffer:!1},s=Ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(r)),this._blurMaterial=ag(r,t,e)}return s}_compileMaterial(t){const e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,s,r){const c=new bn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Th),u.toneMapping=Wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Hu({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new Pe(new Re,v);let g=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,g=!0):(v.color.copy(Th),g=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;xo(s,_*w,x>2?w:0,w,w),u.setRenderTarget(s),g&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ah[(s-r-1)%Ah.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Pe(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ds-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):ds;m>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);const g=[];let M=0;for(let C=0;C<ds;++C){const D=C/v,T=Math.exp(-D*D/2);g.push(T),C===0?M+=T:C<m&&(M+=2*T)}for(let C=0;C<g.length;C++)g[C]=g[C]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const _=this._sizeLods[s],w=3*_*(s>x-qs?s-x+qs:0),E=4*(this._cubeSize-_);xo(e,w,E,3*_,2*_),c.setRenderTarget(e),c.render(u,Va)}}function og(i){const t=[],e=[],n=[];let s=i;const r=i-qs+1+wh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qs?c=wh[o-i+qs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,m=2,g=1,M=new Float32Array(v*p*f),x=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let E=0;E<f;E++){const C=E%3*2/3-1,D=E>2?0:-1,T=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(T,v*p*E),x.set(d,m*p*E);const y=[E,E,E,E,E,E];_.set(y,g*p*E)}const w=new ye;w.setAttribute("position",new Ge(M,v)),w.setAttribute("uv",new Ge(x,m)),w.setAttribute("faceIndex",new Ge(_,g)),t.push(w),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ch(i,t,e){const n=new $i(i,t,e);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ag(i,t,e){const n=new Float32Array(ds),s=new W(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ph(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Lh(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function cg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Tc||c===Ac,h=c===Qs||c===tr;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Rh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Rh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,_=M.length;x<_;x+=3){const w=M[x+0],E=M[x+1],C=M[x+2];d.push(w,E,E,C,C,w)}}else if(p!==void 0){const M=p.array;v=p.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const w=x+0,E=x+1,C=x+2;d.push(w,E,E,C,C,w)}}else return;const m=new(zu(d)?Wu:Gu)(d,1);m.version=v;const g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ug(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function u(d,f,p,v){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)l(d[g]/o,f[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let g=0;for(let M=0;M<p;M++)g+=f[M]*v[M];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,t,e){const n=new WeakMap,s=new Ne;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*w*4*u),C=new Bu(E,_,w,u);C.type=ti,C.needsUpdate=!0;const D=x*4;for(let y=0;y<u;y++){const O=m[y],R=g[y],N=M[y],H=_*w*4*y;for(let z=0;z<O.count;z++){const b=z*D;f===!0&&(s.fromBufferAttribute(O,z),E[H+b+0]=s.x,E[H+b+1]=s.y,E[H+b+2]=s.z,E[H+b+3]=0),p===!0&&(s.fromBufferAttribute(R,z),E[H+b+4]=s.x,E[H+b+5]=s.y,E[H+b+6]=s.z,E[H+b+7]=0),v===!0&&(s.fromBufferAttribute(N,z),E[H+b+8]=s.x,E[H+b+9]=s.y,E[H+b+10]=s.z,E[H+b+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Tt(_,w)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function pg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const uf=new Je,Ih=new Tl(1,1),ff=new Bu,df=new np,pf=new qu,Dh=[],Uh=[],Nh=new Float32Array(16),Fh=new Float32Array(9),Oh=new Float32Array(4);function cr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Dh[s];if(r===void 0&&(r=new Float32Array(s),Dh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ha(i,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Oh.set(n),i.uniformMatrix2fv(this.addr,!1,Oh),Ye(e,n)}}function Mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),Ye(e,n)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),Ye(e,n)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ih.compareFunction=Fu,r=Ih):r=uf,e.setTexture2D(t||r,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||df,s)}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pf,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function Ug(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return _g;case 35674:return xg;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return Eg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ng(i,t){i.uniform1fv(this.addr,t)}function Fg(i,t){const e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function Og(i,t){const e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function zg(i,t){const e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function Bg(i,t){const e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kg(i,t){const e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vg(i,t){const e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hg(i,t){i.uniform1iv(this.addr,t)}function Gg(i,t){i.uniform2iv(this.addr,t)}function Wg(i,t){i.uniform3iv(this.addr,t)}function Xg(i,t){i.uniform4iv(this.addr,t)}function qg(i,t){i.uniform1uiv(this.addr,t)}function Yg(i,t){i.uniform2uiv(this.addr,t)}function $g(i,t){i.uniform3uiv(this.addr,t)}function Kg(i,t){i.uniform4uiv(this.addr,t)}function Zg(i,t,e){const n=this.cache,s=t.length,r=ha(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||uf,r[o])}function jg(i,t,e){const n=this.cache,s=t.length,r=ha(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||df,r[o])}function Jg(i,t,e){const n=this.cache,s=t.length,r=ha(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pf,r[o])}function Qg(i,t,e){const n=this.cache,s=t.length,r=ha(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ff,r[o])}function t2(i){switch(i){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return zg;case 35674:return Bg;case 35675:return kg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return $g;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class e2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}}class n2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t2(e.type)}}class i2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function zh(i,t){i.seq.push(t),i.map[t.id]=t}function s2(i,t,e){const n=i.name,s=n.length;for(qa.lastIndex=0;;){const r=qa.exec(n),o=qa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){zh(e,l===void 0?new e2(a,i,t):new n2(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new i2(a),zh(e,u)),e=u}}}class Wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);s2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Bh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const r2=37297;let o2=0;function a2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const kh=new ie;function c2(i){ue._getMatrix(kh,ue.workingColorSpace,i);const t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Zo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+a2(i.getShaderSource(t),a)}else return r}function l2(i,t){const e=c2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h2(i,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case vd:e="Cineon";break;case _d:e="ACESFilmic";break;case Md:e="AgX";break;case yd:e="Neutral";break;case xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mo=new W;function u2(){ue.getLuminanceCoefficients(Mo);const i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function d2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function p2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xr(i){return i!==""}function Hh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const m2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(m2,v2)}const g2=new Map;function v2(i,t){let e=se[t];if(e===void 0){const n=g2.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}const _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(_2,x2)}function x2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function M2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function y2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function b2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ra:t="ENVMAP_BLENDING_MULTIPLY";break;case dd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function E2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function w2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=M2(e),l=y2(e),h=S2(e),u=b2(e),d=E2(e),f=f2(e),p=d2(r),v=s.createProgram();let m,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xr).join(`
`),g.length>0&&(g+=`
`)):(m=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),g=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?se.tonemapping_pars_fragment:"",e.toneMapping!==Wi?h2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,l2("linearToOutputTexel",e.outputColorSpace),u2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=ol(o),o=Hh(o,e),o=Gh(o,e),a=ol(a),a=Hh(a,e),a=Gh(a,e),o=Wh(o),a=Wh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=M+m+o,_=M+g+a,w=Bh(s,s.VERTEX_SHADER,x),E=Bh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(O){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(E)||"",z=R.trim(),b=N.trim(),A=H.trim();let I=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,E);else{const U=Vh(s,w,"vertex"),V=Vh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+z+`
`+U+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(b===""||A==="")&&(L=!1);L&&(O.diagnostics={runnable:I,programLog:z,vertexShader:{log:b,prefix:m},fragmentShader:{log:A,prefix:g}})}s.deleteShader(w),s.deleteShader(E),D=new Wo(s,v),T=p2(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,r2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let T2=0;class A2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new R2(t),e.set(t,n)),n}}class R2{constructor(t){this.id=T2++,this.code=t,this.usedTimes=0}}function C2(i,t,e,n,s,r,o){const a=new ku,c=new A2,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,y,O,R,N){const H=R.fog,z=N.geometry,b=T.isMeshStandardMaterial?R.environment:null,A=(T.isMeshStandardMaterial?e:t).get(T.envMap||b),I=A&&A.mapping===oa?A.image.height:null,L=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const U=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,V=U!==void 0?U.length:0;let Y=0;z.morphAttributes.position!==void 0&&(Y=1),z.morphAttributes.normal!==void 0&&(Y=2),z.morphAttributes.color!==void 0&&(Y=3);let st,ht,ft,j;if(L){const fe=Jn[L];st=fe.vertexShader,ht=fe.fragmentShader}else st=T.vertexShader,ht=T.fragmentShader,c.update(T),ft=c.getVertexShaderID(T),j=c.getFragmentShaderID(T);const nt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),it=N.isInstancedMesh===!0,et=N.isBatchedMesh===!0,ut=!!T.map,xt=!!T.matcap,F=!!A,ot=!!T.aoMap,J=!!T.lightMap,rt=!!T.bumpMap,dt=!!T.normalMap,X=!!T.displacementMap,at=!!T.emissiveMap,B=!!T.metalnessMap,K=!!T.roughnessMap,$=T.anisotropy>0,P=T.clearcoat>0,S=T.dispersion>0,G=T.iridescence>0,Q=T.sheen>0,tt=T.transmission>0,q=$&&!!T.anisotropyMap,pt=P&&!!T.clearcoatMap,mt=P&&!!T.clearcoatNormalMap,_t=P&&!!T.clearcoatRoughnessMap,Et=G&&!!T.iridescenceMap,Mt=G&&!!T.iridescenceThicknessMap,bt=Q&&!!T.sheenColorMap,Nt=Q&&!!T.sheenRoughnessMap,Ut=!!T.specularMap,yt=!!T.specularColorMap,Ft=!!T.specularIntensityMap,Z=tt&&!!T.transmissionMap,At=tt&&!!T.thicknessMap,Lt=!!T.gradientMap,kt=!!T.alphaMap,Rt=T.alphaTest>0,wt=!!T.alphaHash,qt=!!T.extensions;let te=Wi;T.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(te=i.toneMapping);const Se={shaderID:L,shaderType:T.type,shaderName:T.name,vertexShader:st,fragmentShader:ht,defines:T.defines,customVertexShaderID:ft,customFragmentShaderID:j,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:et,batchingColor:et&&N._colorsTexture!==null,instancing:it,instancingColor:it&&N.instanceColor!==null,instancingMorph:it&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ys,alphaToCoverage:!!T.alphaToCoverage,map:ut,matcap:xt,envMap:F,envMapMode:F&&A.mapping,envMapCubeUVHeight:I,aoMap:ot,lightMap:J,bumpMap:rt,normalMap:dt,displacementMap:d&&X,emissiveMap:at,normalMapObjectSpace:dt&&T.normalMapType===Ed,normalMapTangentSpace:dt&&T.normalMapType===Ml,metalnessMap:B,roughnessMap:K,anisotropy:$,anisotropyMap:q,clearcoat:P,clearcoatMap:pt,clearcoatNormalMap:mt,clearcoatRoughnessMap:_t,dispersion:S,iridescence:G,iridescenceMap:Et,iridescenceThicknessMap:Mt,sheen:Q,sheenColorMap:bt,sheenRoughnessMap:Nt,specularMap:Ut,specularColorMap:yt,specularIntensityMap:Ft,transmission:tt,transmissionMap:Z,thicknessMap:At,gradientMap:Lt,opaque:T.transparent===!1&&T.blending===Ks&&T.alphaToCoverage===!1,alphaMap:kt,alphaTest:Rt,alphaHash:wt,combine:T.combine,mapUv:ut&&v(T.map.channel),aoMapUv:ot&&v(T.aoMap.channel),lightMapUv:J&&v(T.lightMap.channel),bumpMapUv:rt&&v(T.bumpMap.channel),normalMapUv:dt&&v(T.normalMap.channel),displacementMapUv:X&&v(T.displacementMap.channel),emissiveMapUv:at&&v(T.emissiveMap.channel),metalnessMapUv:B&&v(T.metalnessMap.channel),roughnessMapUv:K&&v(T.roughnessMap.channel),anisotropyMapUv:q&&v(T.anisotropyMap.channel),clearcoatMapUv:pt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(T.sheenRoughnessMap.channel),specularMapUv:Ut&&v(T.specularMap.channel),specularColorMapUv:yt&&v(T.specularColorMap.channel),specularIntensityMapUv:Ft&&v(T.specularIntensityMap.channel),transmissionMapUv:Z&&v(T.transmissionMap.channel),thicknessMapUv:At&&v(T.thicknessMap.channel),alphaMapUv:kt&&v(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(dt||$),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(ut||kt),fog:!!H,useFog:T.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Y,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ut&&T.map.isVideoTexture===!0&&ue.getTransfer(T.map.colorSpace)===ge,decodeVideoTextureEmissive:at&&T.emissiveMap.isVideoTexture===!0&&ue.getTransfer(T.emissiveMap.colorSpace)===ge,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===en,flipSided:T.side===hn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:qt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&T.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function g(T){const y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(const O in T.defines)y.push(O),y.push(T.defines[O]);return T.isRawShaderMaterial===!1&&(M(y,T),x(y,T),y.push(i.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function M(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function x(T,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const y=p[T.type];let O;if(y){const R=Jn[y];O=gp.clone(R.uniforms)}else O=T.uniforms;return O}function w(T,y){let O;for(let R=0,N=h.length;R<N;R++){const H=h[R];if(H.cacheKey===y){O=H,++O.usedTimes;break}}return O===void 0&&(O=new w2(i,y,T,r),h.push(O)),O}function E(T){if(--T.usedTimes===0){const y=h.indexOf(T);h[y]=h[h.length-1],h.pop(),T.destroy()}}function C(T){c.remove(T)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:D}}function P2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,p,v,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),t++,g}function a(u,d,f,p,v,m){const g=o(u,d,f,p,v,m);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function c(u,d,f,p,v,m){const g=o(u,d,f,p,v,m);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,d){e.length>1&&e.sort(u||L2),n.length>1&&n.sort(d||qh),s.length>1&&s.sort(d||qh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function I2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Yh,i.set(n,[o])):s>=r.length?(o=new Yh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function D2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new zt};break;case"SpotLight":e={position:new W,direction:new W,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function U2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let N2=0;function F2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O2(i){const t=new D2,e=U2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,r=new Ht,o=new Ht;function a(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,M=0,x=0,_=0,w=0,E=0,C=0;l.sort(F2);for(let T=0,y=l.length;T<y;T++){const O=l[T],R=O.color,N=O.intensity,H=O.distance,z=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=R.r*N,u+=R.g*N,d+=R.b*N;else if(O.isLightProbe){for(let b=0;b<9;b++)n.probe[b].addScaledVector(O.sh.coefficients[b],N);C++}else if(O.isDirectionalLight){const b=t.get(O);if(b.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const A=O.shadow,I=e.get(O);I.shadowIntensity=A.intensity,I.shadowBias=A.bias,I.shadowNormalBias=A.normalBias,I.shadowRadius=A.radius,I.shadowMapSize=A.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=O.shadow.matrix,M++}n.directional[f]=b,f++}else if(O.isSpotLight){const b=t.get(O);b.position.setFromMatrixPosition(O.matrixWorld),b.color.copy(R).multiplyScalar(N),b.distance=H,b.coneCos=Math.cos(O.angle),b.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),b.decay=O.decay,n.spot[v]=b;const A=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,A.updateMatrices(O),O.castShadow&&E++),n.spotLightMatrix[v]=A.matrix,O.castShadow){const I=e.get(O);I.shadowIntensity=A.intensity,I.shadowBias=A.bias,I.shadowNormalBias=A.normalBias,I.shadowRadius=A.radius,I.shadowMapSize=A.mapSize,n.spotShadow[v]=I,n.spotShadowMap[v]=z,_++}v++}else if(O.isRectAreaLight){const b=t.get(O);b.color.copy(R).multiplyScalar(N),b.halfWidth.set(O.width*.5,0,0),b.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=b,m++}else if(O.isPointLight){const b=t.get(O);if(b.color.copy(O.color).multiplyScalar(O.intensity),b.distance=O.distance,b.decay=O.decay,O.castShadow){const A=O.shadow,I=e.get(O);I.shadowIntensity=A.intensity,I.shadowBias=A.bias,I.shadowNormalBias=A.normalBias,I.shadowRadius=A.radius,I.shadowMapSize=A.mapSize,I.shadowCameraNear=A.camera.near,I.shadowCameraFar=A.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=O.shadow.matrix,x++}n.point[p]=b,p++}else if(O.isHemisphereLight){const b=t.get(O);b.skyColor.copy(O.color).multiplyScalar(N),b.groundColor.copy(O.groundColor).multiplyScalar(N),n.hemi[g]=b,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==g||D.numDirectionalShadows!==M||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,D.directionalLength=f,D.pointLength=p,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=g,D.numDirectionalShadows=M,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=C,n.version=N2++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){const x=l[g];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function $h(i){const t=new O2(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function z2(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new $h(i),t.set(s,[a])):r>=o.length?(a=new $h(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const B2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k2=`uniform sampler2D shadow_pass;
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
}`;function V2(i,t,e){let n=new aa;const s=new Tt,r=new Tt,o=new Ne,a=new af({depthPacking:Nu}),c=new r0,l={},h=e.maxTextureSize,u={[Yi]:hn,[hn]:Yi,[en]:en},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:B2,fragmentShader:k2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ye;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let g=this.type;this.render=function(E,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const T=i.getRenderTarget(),y=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Gi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const N=g!==gi&&this.type===gi,H=g===gi&&this.type!==gi;for(let z=0,b=E.length;z<b;z++){const A=E[z],I=A.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const L=I.getFrameExtents();if(s.multiply(L),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,I.mapSize.y=r.y)),I.map===null||N===!0||H===!0){const V=this.type!==gi?{minFilter:vn,magFilter:vn}:{};I.map!==null&&I.map.dispose(),I.map=new $i(s.x,s.y,V),I.map.texture.name=A.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const U=I.getViewportCount();for(let V=0;V<U;V++){const Y=I.getViewport(V);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),R.viewport(o),I.updateMatrices(A,V),n=I.getFrustum(),_(C,D,I.camera,A,this.type)}I.isPointLightShadow!==!0&&this.type===gi&&M(I,D),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,y,O)};function M(E,C){const D=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $i(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,D,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,D,f,v,null)}function x(E,C,D,T){let y=null;const O=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)y=O;else if(y=D.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const R=y.uuid,N=C.uuid;let H=l[R];H===void 0&&(H={},l[R]=H);let z=H[N];z===void 0&&(z=y.clone(),H[N]=z,C.addEventListener("dispose",w)),y=z}if(y.visible=C.visible,y.wireframe=C.wireframe,T===gi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const R=i.properties.get(y);R.light=D}return y}function _(E,C,D,T,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);const N=t.update(E),H=E.material;if(Array.isArray(H)){const z=N.groups;for(let b=0,A=z.length;b<A;b++){const I=z[b],L=H[I.materialIndex];if(L&&L.visible){const U=x(E,L,T,y);E.onBeforeShadow(i,E,C,D,N,U,I),i.renderBufferDirect(D,null,N,U,E,I),E.onAfterShadow(i,E,C,D,N,U,I)}}}else if(H.visible){const z=x(E,H,T,y);E.onBeforeShadow(i,E,C,D,N,z,null),i.renderBufferDirect(D,null,N,z,E,null),E.onAfterShadow(i,E,C,D,N,z,null)}}const R=E.children;for(let N=0,H=R.length;N<H;N++)_(R[N],C,D,T,y)}function w(E){E.target.removeEventListener("dispose",w);for(const D in l){const T=l[D],y=E.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}const H2={[xc]:Mc,[yc]:Ec,[Sc]:wc,[Js]:bc,[Mc]:xc,[Ec]:yc,[wc]:Sc,[bc]:Js};function G2(i,t){function e(){let Z=!1;const At=new Ne;let Lt=null;const kt=new Ne(0,0,0,0);return{setMask:function(Rt){Lt!==Rt&&!Z&&(i.colorMask(Rt,Rt,Rt,Rt),Lt=Rt)},setLocked:function(Rt){Z=Rt},setClear:function(Rt,wt,qt,te,Se){Se===!0&&(Rt*=te,wt*=te,qt*=te),At.set(Rt,wt,qt,te),kt.equals(At)===!1&&(i.clearColor(Rt,wt,qt,te),kt.copy(At))},reset:function(){Z=!1,Lt=null,kt.set(-1,0,0,0)}}}function n(){let Z=!1,At=!1,Lt=null,kt=null,Rt=null;return{setReversed:function(wt){if(At!==wt){const qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),At=wt;const te=Rt;Rt=null,this.setClear(te)}},getReversed:function(){return At},setTest:function(wt){wt?nt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(wt){Lt!==wt&&!Z&&(i.depthMask(wt),Lt=wt)},setFunc:function(wt){if(At&&(wt=H2[wt]),kt!==wt){switch(wt){case xc:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=wt}},setLocked:function(wt){Z=wt},setClear:function(wt){Rt!==wt&&(At&&(wt=1-wt),i.clearDepth(wt),Rt=wt)},reset:function(){Z=!1,Lt=null,kt=null,Rt=null,At=!1}}}function s(){let Z=!1,At=null,Lt=null,kt=null,Rt=null,wt=null,qt=null,te=null,Se=null;return{setTest:function(fe){Z||(fe?nt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(fe){At!==fe&&!Z&&(i.stencilMask(fe),At=fe)},setFunc:function(fe,ri,Wn){(Lt!==fe||kt!==ri||Rt!==Wn)&&(i.stencilFunc(fe,ri,Wn),Lt=fe,kt=ri,Rt=Wn)},setOp:function(fe,ri,Wn){(wt!==fe||qt!==ri||te!==Wn)&&(i.stencilOp(fe,ri,Wn),wt=fe,qt=ri,te=Wn)},setLocked:function(fe){Z=fe},setClear:function(fe){Se!==fe&&(i.clearStencil(fe),Se=fe)},reset:function(){Z=!1,At=null,Lt=null,kt=null,Rt=null,wt=null,qt=null,te=null,Se=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,M=null,x=null,_=null,w=null,E=null,C=new zt(0,0,0),D=0,T=!1,y=null,O=null,R=null,N=null,H=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,A=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(I)[1]),b=A>=1):I.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),b=A>=2);let L=null,U={};const V=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),st=new Ne().fromArray(V),ht=new Ne().fromArray(Y);function ft(Z,At,Lt,kt){const Rt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(Z,wt),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Lt;qt++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(At+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return wt}const j={};j[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Js),rt(!1),dt(Xl),nt(i.CULL_FACE),ot(Gi);function nt(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function St(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function it(Z,At){return u[Z]!==At?(i.bindFramebuffer(Z,At),u[Z]=At,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function et(Z,At){let Lt=f,kt=!1;if(Z){Lt=d.get(At),Lt===void 0&&(Lt=[],d.set(At,Lt));const Rt=Z.textures;if(Lt.length!==Rt.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,qt=Rt.length;wt<qt;wt++)Lt[wt]=i.COLOR_ATTACHMENT0+wt;Lt.length=Rt.length,kt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Lt)}function ut(Z){return p!==Z?(i.useProgram(Z),p=Z,!0):!1}const xt={[fs]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};xt[Qf]=i.MIN,xt[td]=i.MAX;const F={[Tu]:i.ZERO,[ed]:i.ONE,[nd]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Ir]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(Z,At,Lt,kt,Rt,wt,qt,te,Se,fe){if(Z===Gi){v===!0&&(St(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),Z!==wu){if(Z!==m||fe!==T){if((g!==fs||_!==fs)&&(i.blendEquation(i.FUNC_ADD),g=fs,_=fs),fe)switch(Z){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}M=null,x=null,w=null,E=null,C.set(0,0,0),D=0,m=Z,T=fe}return}Rt=Rt||At,wt=wt||Lt,qt=qt||kt,(At!==g||Rt!==_)&&(i.blendEquationSeparate(xt[At],xt[Rt]),g=At,_=Rt),(Lt!==M||kt!==x||wt!==w||qt!==E)&&(i.blendFuncSeparate(F[Lt],F[kt],F[wt],F[qt]),M=Lt,x=kt,w=wt,E=qt),(te.equals(C)===!1||Se!==D)&&(i.blendColor(te.r,te.g,te.b,Se),C.copy(te),D=Se),m=Z,T=!1}function J(Z,At){Z.side===en?St(i.CULL_FACE):nt(i.CULL_FACE);let Lt=Z.side===hn;At&&(Lt=!Lt),rt(Lt),Z.blending===Ks&&Z.transparent===!1?ot(Gi):ot(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);const kt=Z.stencilWrite;a.setTest(kt),kt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),at(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(Z){y!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),y=Z)}function dt(Z){Z!==Kf?(nt(i.CULL_FACE),Z!==O&&(Z===Xl?i.cullFace(i.BACK):Z===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),O=Z}function X(Z){Z!==R&&(b&&i.lineWidth(Z),R=Z)}function at(Z,At,Lt){Z?(nt(i.POLYGON_OFFSET_FILL),(N!==At||H!==Lt)&&(i.polygonOffset(At,Lt),N=At,H=Lt)):St(i.POLYGON_OFFSET_FILL)}function B(Z){Z?nt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function K(Z){Z===void 0&&(Z=i.TEXTURE0+z-1),L!==Z&&(i.activeTexture(Z),L=Z)}function $(Z,At,Lt){Lt===void 0&&(L===null?Lt=i.TEXTURE0+z-1:Lt=L);let kt=U[Lt];kt===void 0&&(kt={type:void 0,texture:void 0},U[Lt]=kt),(kt.type!==Z||kt.texture!==At)&&(L!==Lt&&(i.activeTexture(Lt),L=Lt),i.bindTexture(Z,At||j[Z]),kt.type=Z,kt.texture=At)}function P(){const Z=U[L];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Q(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function tt(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function mt(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _t(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function bt(Z){st.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),st.copy(Z))}function Nt(Z){ht.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),ht.copy(Z))}function Ut(Z,At){let Lt=l.get(At);Lt===void 0&&(Lt=new WeakMap,l.set(At,Lt));let kt=Lt.get(Z);kt===void 0&&(kt=i.getUniformBlockIndex(At,Z.name),Lt.set(Z,kt))}function yt(Z,At){const kt=l.get(At).get(Z);c.get(At)!==kt&&(i.uniformBlockBinding(At,kt,Z.__bindingPointIndex),c.set(At,kt))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,U={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,M=null,x=null,_=null,w=null,E=null,C=new zt(0,0,0),D=0,T=!1,y=null,O=null,R=null,N=null,H=null,st.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:St,bindFramebuffer:it,drawBuffers:et,useProgram:ut,setBlending:ot,setMaterial:J,setFlipSided:rt,setCullFace:dt,setLineWidth:X,setPolygonOffset:at,setScissorTest:B,activeTexture:K,bindTexture:$,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Et,texImage3D:Mt,updateUBOMapping:Ut,uniformBlockBinding:yt,texStorage2D:mt,texStorage3D:_t,texSubImage2D:Q,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:pt,scissor:bt,viewport:Nt,reset:Ft}}function W2(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,S){return f?new OffscreenCanvas(P,S):zr("canvas")}function v(P,S,G){let Q=1;const tt=$(P);if((tt.width>G||tt.height>G)&&(Q=G/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(Q*tt.width),pt=Math.floor(Q*tt.height);u===void 0&&(u=p(q,pt));const mt=S?p(q,pt):u;return mt.width=q,mt.height=pt,mt.getContext("2d").drawImage(P,0,0,q,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+pt+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,S,G,Q,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=S;if(S===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),S===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),S===i.RGBA){const pt=tt?Zo:ue.getTransfer(Q);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=pt===ge?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(P,S){let G;return P?S===null||S===Ms||S===Ur?G=i.DEPTH24_STENCIL8:S===ti?G=i.DEPTH32F_STENCIL8:S===Dr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ms||S===Ur?G=i.DEPTH_COMPONENT24:S===ti?G=i.DEPTH_COMPONENT32F:S===Dr&&(G=i.DEPTH_COMPONENT16),G}function w(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==Qn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){const S=P.target;S.removeEventListener("dispose",E),D(S),S.isVideoTexture&&h.delete(S)}function C(P){const S=P.target;S.removeEventListener("dispose",C),y(S)}function D(P){const S=n.get(P);if(S.__webglInit===void 0)return;const G=P.source,Q=d.get(G);if(Q){const tt=Q[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&T(P),Object.keys(Q).length===0&&d.delete(G)}n.remove(P)}function T(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const G=P.source,Q=d.get(G);delete Q[S.__cacheKey],o.memory.textures--}function y(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let tt=0;tt<S.__webglFramebuffer[Q].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[Q][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=P.textures;for(let Q=0,tt=G.length;Q<tt;Q++){const q=n.get(G[Q]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(P)}let O=0;function R(){O=0}function N(){const P=O;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function H(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function z(P,S){const G=n.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,P,S);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function b(P,S){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function A(P,S){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function I(P,S){const G=n.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const L={[Ti]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Rc]:i.MIRRORED_REPEAT},U={[vn]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[da]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},V={[wd]:i.NEVER,[Ld]:i.ALWAYS,[Td]:i.LESS,[Fu]:i.LEQUAL,[Ad]:i.EQUAL,[Pd]:i.GEQUAL,[Rd]:i.GREATER,[Cd]:i.NOTEQUAL};function Y(P,S){if(S.type===ti&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Qn||S.magFilter===da||S.magFilter===Kr||S.magFilter===ms||S.minFilter===Qn||S.minFilter===da||S.minFilter===Kr||S.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,L[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,L[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,L[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,U[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,U[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,V[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vn||S.minFilter!==Kr&&S.minFilter!==ms||S.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function st(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));const Q=S.source;let tt=d.get(Q);tt===void 0&&(tt={},d.set(Q,tt));const q=H(S);if(q!==P.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[q].usedTimes++;const pt=tt[P.__cacheKey];pt!==void 0&&(tt[P.__cacheKey].usedTimes--,pt.usedTimes===0&&T(S)),P.__cacheKey=q,P.__webglTexture=tt[q].texture}return G}function ht(P,S,G){return Math.floor(Math.floor(P/G)/S)}function ft(P,S,G,Q){const q=P.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,Q,S.data);else{q.sort((Mt,bt)=>Mt.start-bt.start);let pt=0;for(let Mt=1;Mt<q.length;Mt++){const bt=q[pt],Nt=q[Mt],Ut=bt.start+bt.count,yt=ht(Nt.start,S.width,4),Ft=ht(bt.start,S.width,4);Nt.start<=Ut+1&&yt===Ft&&ht(Nt.start+Nt.count-1,S.width,4)===yt?bt.count=Math.max(bt.count,Nt.start+Nt.count-bt.start):(++pt,q[pt]=Nt)}q.length=pt+1;const mt=i.getParameter(i.UNPACK_ROW_LENGTH),_t=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Mt=0,bt=q.length;Mt<bt;Mt++){const Nt=q[Mt],Ut=Math.floor(Nt.start/4),yt=Math.ceil(Nt.count/4),Ft=Ut%S.width,Z=Math.floor(Ut/S.width),At=yt,Lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,Ft,Z,At,Lt,G,Q,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function j(P,S,G){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);const tt=st(P,S),q=S.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+G);const pt=n.get(q);if(q.version!==pt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const mt=ue.getPrimaries(ue.workingColorSpace),_t=S.colorSpace===ki?null:ue.getPrimaries(S.colorSpace),Et=S.colorSpace===ki||mt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Mt=v(S.image,!1,s.maxTextureSize);Mt=K(S,Mt);const bt=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type);let Ut=x(S.internalFormat,bt,Nt,S.colorSpace,S.isVideoTexture);Y(Q,S);let yt;const Ft=S.mipmaps,Z=S.isVideoTexture!==!0,At=pt.__version===void 0||tt===!0,Lt=q.dataReady,kt=w(S,Mt);if(S.isDepthTexture)Ut=_(S.format===Fr,S.type),At&&(Z?e.texStorage2D(i.TEXTURE_2D,1,Ut,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,bt,Nt,null));else if(S.isDataTexture)if(Ft.length>0){Z&&At&&e.texStorage2D(i.TEXTURE_2D,kt,Ut,Ft[0].width,Ft[0].height);for(let Rt=0,wt=Ft.length;Rt<wt;Rt++)yt=Ft[Rt],Z?Lt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,bt,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,Rt,Ut,yt.width,yt.height,0,bt,Nt,yt.data);S.generateMipmaps=!1}else Z?(At&&e.texStorage2D(i.TEXTURE_2D,kt,Ut,Mt.width,Mt.height),Lt&&ft(S,Mt,bt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,bt,Nt,Mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Z&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Ut,Ft[0].width,Ft[0].height,Mt.depth);for(let Rt=0,wt=Ft.length;Rt<wt;Rt++)if(yt=Ft[Rt],S.format!==Bn)if(bt!==null)if(Z){if(Lt)if(S.layerUpdates.size>0){const qt=Eh(yt.width,yt.height,S.format,S.type);for(const te of S.layerUpdates){const Se=yt.data.subarray(te*qt/yt.data.BYTES_PER_ELEMENT,(te+1)*qt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,te,yt.width,yt.height,1,bt,Se)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,yt.width,yt.height,Mt.depth,bt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,Ut,yt.width,yt.height,Mt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,yt.width,yt.height,Mt.depth,bt,Nt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,Ut,yt.width,yt.height,Mt.depth,0,bt,Nt,yt.data)}else{Z&&At&&e.texStorage2D(i.TEXTURE_2D,kt,Ut,Ft[0].width,Ft[0].height);for(let Rt=0,wt=Ft.length;Rt<wt;Rt++)yt=Ft[Rt],S.format!==Bn?bt!==null?Z?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,bt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Lt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,bt,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,Rt,Ut,yt.width,yt.height,0,bt,Nt,yt.data)}else if(S.isDataArrayTexture)if(Z){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Ut,Mt.width,Mt.height,Mt.depth),Lt)if(S.layerUpdates.size>0){const Rt=Eh(Mt.width,Mt.height,S.format,S.type);for(const wt of S.layerUpdates){const qt=Mt.data.subarray(wt*Rt/Mt.data.BYTES_PER_ELEMENT,(wt+1)*Rt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,Mt.width,Mt.height,1,bt,Nt,qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,bt,Nt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,Mt.width,Mt.height,Mt.depth,0,bt,Nt,Mt.data);else if(S.isData3DTexture)Z?(At&&e.texStorage3D(i.TEXTURE_3D,kt,Ut,Mt.width,Mt.height,Mt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,bt,Nt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,Mt.width,Mt.height,Mt.depth,0,bt,Nt,Mt.data);else if(S.isFramebufferTexture){if(At)if(Z)e.texStorage2D(i.TEXTURE_2D,kt,Ut,Mt.width,Mt.height);else{let Rt=Mt.width,wt=Mt.height;for(let qt=0;qt<kt;qt++)e.texImage2D(i.TEXTURE_2D,qt,Ut,Rt,wt,0,bt,Nt,null),Rt>>=1,wt>>=1}}else if(Ft.length>0){if(Z&&At){const Rt=$(Ft[0]);e.texStorage2D(i.TEXTURE_2D,kt,Ut,Rt.width,Rt.height)}for(let Rt=0,wt=Ft.length;Rt<wt;Rt++)yt=Ft[Rt],Z?Lt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,bt,Nt,yt):e.texImage2D(i.TEXTURE_2D,Rt,Ut,bt,Nt,yt);S.generateMipmaps=!1}else if(Z){if(At){const Rt=$(Mt);e.texStorage2D(i.TEXTURE_2D,kt,Ut,Rt.width,Rt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Nt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,bt,Nt,Mt);m(S)&&g(Q),pt.__version=q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function nt(P,S,G){if(S.image.length!==6)return;const Q=st(P,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const q=n.get(tt);if(tt.version!==q.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);const pt=ue.getPrimaries(ue.workingColorSpace),mt=S.colorSpace===ki?null:ue.getPrimaries(S.colorSpace),_t=S.colorSpace===ki||pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Et=S.isCompressedTexture||S.image[0].isCompressedTexture,Mt=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let wt=0;wt<6;wt++)!Et&&!Mt?bt[wt]=v(S.image[wt],!0,s.maxCubemapSize):bt[wt]=Mt?S.image[wt].image:S.image[wt],bt[wt]=K(S,bt[wt]);const Nt=bt[0],Ut=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),Ft=x(S.internalFormat,Ut,yt,S.colorSpace),Z=S.isVideoTexture!==!0,At=q.__version===void 0||Q===!0,Lt=tt.dataReady;let kt=w(S,Nt);Y(i.TEXTURE_CUBE_MAP,S);let Rt;if(Et){Z&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Ft,Nt.width,Nt.height);for(let wt=0;wt<6;wt++){Rt=bt[wt].mipmaps;for(let qt=0;qt<Rt.length;qt++){const te=Rt[qt];S.format!==Bn?Ut!==null?Z?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,0,0,te.width,te.height,Ut,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,Ft,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,0,0,te.width,te.height,Ut,yt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,Ft,te.width,te.height,0,Ut,yt,te.data)}}}else{if(Rt=S.mipmaps,Z&&At){Rt.length>0&&kt++;const wt=$(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Ft,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Mt){Z?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,bt[wt].width,bt[wt].height,Ut,yt,bt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ft,bt[wt].width,bt[wt].height,0,Ut,yt,bt[wt].data);for(let qt=0;qt<Rt.length;qt++){const Se=Rt[qt].image[wt].image;Z?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,0,0,Se.width,Se.height,Ut,yt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,Ft,Se.width,Se.height,0,Ut,yt,Se.data)}}else{Z?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Ut,yt,bt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ft,Ut,yt,bt[wt]);for(let qt=0;qt<Rt.length;qt++){const te=Rt[qt];Z?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,0,0,Ut,yt,te.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,Ft,Ut,yt,te.image[wt])}}}m(S)&&g(i.TEXTURE_CUBE_MAP),q.__version=tt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function St(P,S,G,Q,tt,q){const pt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),_t=x(G.internalFormat,pt,mt,G.colorSpace),Et=n.get(S),Mt=n.get(G);if(Mt.__renderTarget=S,!Et.__hasExternalTextures){const bt=Math.max(1,S.width>>q),Nt=Math.max(1,S.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,_t,bt,Nt,S.depth,0,pt,mt,null):e.texImage2D(tt,q,_t,bt,Nt,0,pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),at(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,tt,Mt.__webglTexture,0,X(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,tt,Mt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const Q=S.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,q=_(S.stencilBuffer,tt),pt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=X(S);at(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,q,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,P)}else{const Q=S.textures;for(let tt=0;tt<Q.length;tt++){const q=Q[tt],pt=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),_t=x(q.internalFormat,pt,mt,q.colorSpace),Et=X(S);G&&at(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,_t,S.width,S.height):at(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,_t,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_t,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);const tt=Q.__webglTexture,q=X(S);if(S.depthTexture.format===Nr)at(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===Fr)at(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function ut(P){const S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=Q}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Q=P.texture.mipmaps;Q&&Q.length>0?et(S.__webglFramebuffer[0],P):et(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),it(S.__webglDepthbuffer[Q],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),it(S.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,S,G){const Q=n.get(P);S!==void 0&&St(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ut(P)}function F(P){const S=P.texture,G=n.get(P),Q=n.get(S);P.addEventListener("dispose",C);const tt=P.textures,q=P.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(pt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,o.memory.textures++),q){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let _t=0;_t<S.mipmaps.length;_t++)G.__webglFramebuffer[mt][_t]=i.createFramebuffer()}else G.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)G.__webglFramebuffer[mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pt)for(let mt=0,_t=tt.length;mt<_t;mt++){const Et=n.get(tt[mt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&at(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){const _t=tt[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const Et=r.convert(_t.format,_t.colorSpace),Mt=r.convert(_t.type),bt=x(_t.internalFormat,Et,Mt,_t.colorSpace,P.isXRRenderTarget===!0),Nt=X(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),it(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Y(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)St(G.__webglFramebuffer[mt][_t],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,_t);else St(G.__webglFramebuffer[mt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(S)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let mt=0,_t=tt.length;mt<_t;mt++){const Et=tt[mt],Mt=n.get(Et);let bt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Mt.__webglTexture),Y(bt,Et),St(G.__webglFramebuffer,P,Et,i.COLOR_ATTACHMENT0+mt,bt,0),m(Et)&&g(bt)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),Y(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)St(G.__webglFramebuffer[_t],P,S,i.COLOR_ATTACHMENT0,mt,_t);else St(G.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,mt,0);m(S)&&g(mt),e.unbindTexture()}P.depthBuffer&&ut(P)}function ot(P){const S=P.textures;for(let G=0,Q=S.length;G<Q;G++){const tt=S[G];if(m(tt)){const q=M(P),pt=n.get(tt).__webglTexture;e.bindTexture(q,pt),g(q),e.unbindTexture()}}}const J=[],rt=[];function dt(P){if(P.samples>0){if(at(P)===!1){const S=P.textures,G=P.width,Q=P.height;let tt=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(P),mt=S.length>1;if(mt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);const _t=P.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Et]);const Mt=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,tt,i.NEAREST),c===!0&&(J.length=0,rt.length=0,J.push(i.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(J.push(q),rt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Et]);const Mt=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function X(P){return Math.min(s.maxSamples,P.samples)}function at(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function B(P){const S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function K(P,S){const G=P.colorSpace,Q=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ys&&G!==ki&&(ue.getTransfer(G)===ge?(Q!==Bn||tt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function $(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=z,this.setTexture2DArray=b,this.setTexture3D=A,this.setTextureCube=I,this.rebindTextures=xt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=St,this.useMultisampledRTT=at}function X2(i,t){function e(n,s=ki){let r;const o=ue.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Du)return i.RGB;if(n===Bn)return i.RGBA;if(n===Nr)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Uu)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===ko||n===Vo||n===Ho||n===Go)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Lc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===jc||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const q2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y2=`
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

}`;class $2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Yu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ii({vertexShader:q2,fragmentShader:Y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K2 extends rr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new $2,g={},M=e.getContextAttributes();let x=null,_=null;const w=[],E=[],C=new Tt;let D=null;const T=new bn;T.viewport=new Ne;const y=new bn;y.viewport=new Ne;const O=[T,y],R=new m0;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let nt=w[j];return nt===void 0&&(nt=new Ua,w[j]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(j){let nt=w[j];return nt===void 0&&(nt=new Ua,w[j]=nt),nt.getGripSpace()},this.getHand=function(j){let nt=w[j];return nt===void 0&&(nt=new Ua,w[j]=nt),nt.getHandSpace()};function z(j){const nt=E.indexOf(j.inputSource);if(nt===-1)return;const St=w[nt];St!==void 0&&(St.update(j.inputSource,j.frame,l||o),St.dispatchEvent({type:j.type,data:j.inputSource}))}function b(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",A);for(let j=0;j<w.length;j++){const nt=E[j];nt!==null&&(E[j]=null,w[j].disconnect(nt))}N=null,H=null,m.reset();for(const j in g)delete g[j];t.setRenderTarget(x),f=null,d=null,u=null,s=null,_=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",b),s.addEventListener("inputsourceschange",A),M.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,it=null,et=null;M.depth&&(et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?Fr:Nr,it=M.stencil?Ur:Ms);const ut={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new $i(d.textureWidth,d.textureHeight,{format:Bn,type:Vn,depthTexture:new Tl(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $i(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(j){for(let nt=0;nt<j.removed.length;nt++){const St=j.removed[nt],it=E.indexOf(St);it>=0&&(E[it]=null,w[it].disconnect(St))}for(let nt=0;nt<j.added.length;nt++){const St=j.added[nt];let it=E.indexOf(St);if(it===-1){for(let ut=0;ut<w.length;ut++)if(ut>=E.length){E.push(St),it=ut;break}else if(E[ut]===null){E[ut]=St,it=ut;break}if(it===-1)break}const et=w[it];et&&et.connect(St)}}const I=new W,L=new W;function U(j,nt,St){I.setFromMatrixPosition(nt.matrixWorld),L.setFromMatrixPosition(St.matrixWorld);const it=I.distanceTo(L),et=nt.projectionMatrix.elements,ut=St.projectionMatrix.elements,xt=et[14]/(et[10]-1),F=et[14]/(et[10]+1),ot=(et[9]+1)/et[5],J=(et[9]-1)/et[5],rt=(et[8]-1)/et[0],dt=(ut[8]+1)/ut[0],X=xt*rt,at=xt*dt,B=it/(-rt+dt),K=B*-rt;if(nt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(K),j.translateZ(B),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),et[10]===-1)j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const $=xt+B,P=F+B,S=X-K,G=at+(it-K),Q=ot*F/P*$,tt=J*F/P*$;j.projectionMatrix.makePerspective(S,G,Q,tt,$,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function V(j,nt){nt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(nt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let nt=j.near,St=j.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),R.near=y.near=T.near=nt,R.far=y.far=T.far=St,(N!==R.near||H!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,H=R.far),R.layers.mask=j.layers.mask|6,T.layers.mask=R.layers.mask&3,y.layers.mask=R.layers.mask&5;const it=j.parent,et=R.cameras;V(R,it);for(let ut=0;ut<et.length;ut++)V(et[ut],it);et.length===2?U(R,T,y):R.projectionMatrix.copy(T.projectionMatrix),Y(j,R,it)};function Y(j,nt,St){St===null?j.matrix.copy(nt.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(nt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Or*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(j){return g[j]};let st=null;function ht(j,nt){if(h=nt.getViewerPose(l||o),p=nt,h!==null){const St=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let it=!1;St.length!==R.cameras.length&&(R.cameras.length=0,it=!0);for(let F=0;F<St.length;F++){const ot=St[F];let J=null;if(f!==null)J=f.getViewport(ot);else{const dt=u.getViewSubImage(d,ot);J=dt.viewport,F===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let rt=O[F];rt===void 0&&(rt=new bn,rt.layers.enable(F),rt.viewport=new Ne,O[F]=rt),rt.matrix.fromArray(ot.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ot.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(J.x,J.y,J.width,J.height),F===0&&(R.matrix.copy(rt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),it===!0&&R.cameras.push(rt)}const et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const F=u.getDepthInformation(St[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(et&&et.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<St.length;F++){const ot=St[F].camera;if(ot){let J=g[ot];J||(J=new Yu,g[ot]=J);const rt=u.getCameraImage(ot);J.sourceTexture=rt}}}}for(let St=0;St<w.length;St++){const it=E[St],et=w[St];it!==null&&et!==void 0&&et.update(it,nt,l||o)}st&&st(j,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}const ft=new hf;ft.setAnimationLoop(ht),this.setAnimationLoop=function(j){st=j},this.dispose=function(){}}}const ss=new Hn,Z2=new Ht;function j2(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Xu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,x,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,M,x):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),x=M.envMap,_=M.envMapRotation;x&&(m.envMap.value=x,ss.copy(_),ss.x*=-1,ss.y*=-1,ss.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(ss)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=x*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J2(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=s[M.id];_===void 0&&(p(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const w=x.program;n.updateUBOMapping(M,w);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const x=u();M.__bindingPointIndex=x;const _=i.createBuffer(),w=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=s[M.id],_=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,C=_.length;E<C;E++){const D=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,y=D.length;T<y;T++){const O=D[T];if(f(O,E,T,w)===!0){const R=O.__offset,N=Array.isArray(O.value)?O.value:[O.value];let H=0;for(let z=0;z<N.length;z++){const b=N[z],A=v(b);typeof b=="number"||typeof b=="boolean"?(O.__data[0]=b,i.bufferSubData(i.UNIFORM_BUFFER,R+H,O.__data)):b.isMatrix3?(O.__data[0]=b.elements[0],O.__data[1]=b.elements[1],O.__data[2]=b.elements[2],O.__data[3]=0,O.__data[4]=b.elements[3],O.__data[5]=b.elements[4],O.__data[6]=b.elements[5],O.__data[7]=0,O.__data[8]=b.elements[6],O.__data[9]=b.elements[7],O.__data[10]=b.elements[8],O.__data[11]=0):(b.toArray(O.__data,H),H+=A.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,_,w){const E=M.value,C=x+"_"+_;if(w[C]===void 0)return typeof E=="number"||typeof E=="boolean"?w[C]=E:w[C]=E.clone(),!0;{const D=w[C];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return w[C]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function p(M){const x=M.uniforms;let _=0;const w=16;for(let C=0,D=x.length;C<D;C++){const T=Array.isArray(x[C])?x[C]:[x[C]];for(let y=0,O=T.length;y<O;y++){const R=T[y],N=Array.isArray(R.value)?R.value:[R.value];for(let H=0,z=N.length;H<z;H++){const b=N[H],A=v(b),I=_%w,L=I%A.boundary,U=I+L;_+=L,U!==0&&w-U<A.storage&&(_+=w-U),R.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=A.storage}}}const E=_%w;return E>0&&(_+=w-E),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class Q2{constructor(t={}){const{canvas:e=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=Xe;let E=0,C=0,D=null,T=-1,y=null;const O=new Ne,R=new Ne;let N=null;const H=new zt(0);let z=0,b=e.width,A=e.height,I=1,L=null,U=null;const V=new Ne(0,0,b,A),Y=new Ne(0,0,b,A);let st=!1;const ht=new aa;let ft=!1,j=!1;const nt=new Ht,St=new W,it=new Ne,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function xt(){return D===null?I:1}let F=n;function ot(k,ct){return e.getContext(k,ct)}try{const k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),F===null){const ct="webgl2";if(F=ot(ct,k),F===null)throw ot(ct)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let J,rt,dt,X,at,B,K,$,P,S,G,Q,tt,q,pt,mt,_t,Et,Mt,bt,Nt,Ut,yt,Ft;function Z(){J=new lg(F),J.init(),Ut=new X2(F,J),rt=new ng(F,J,t,Ut),dt=new G2(F,J),rt.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),X=new fg(F),at=new P2,B=new W2(F,J,dt,at,rt,Ut,X),K=new sg(_),$=new cg(_),P=new _0(F),yt=new tg(F,P),S=new hg(F,P,X,yt),G=new pg(F,S,P,X),Mt=new dg(F,rt,B),mt=new ig(at),Q=new C2(_,K,$,J,rt,yt,mt),tt=new j2(_,at),q=new I2,pt=new z2(J),Et=new Q1(_,K,$,dt,G,f,c),_t=new V2(_,G,rt),Ft=new J2(F,X,rt,dt),bt=new eg(F,J,X),Nt=new ug(F,J,X),X.programs=Q.programs,_.capabilities=rt,_.extensions=J,_.properties=at,_.renderLists=q,_.shadowMap=_t,_.state=dt,_.info=X}Z();const At=new K2(_,F);this.xr=At,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const k=J.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=J.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(k){k!==void 0&&(I=k,this.setSize(b,A,!1))},this.getSize=function(k){return k.set(b,A)},this.setSize=function(k,ct,gt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}b=k,A=ct,e.width=Math.floor(k*I),e.height=Math.floor(ct*I),gt===!0&&(e.style.width=k+"px",e.style.height=ct+"px"),this.setViewport(0,0,k,ct)},this.getDrawingBufferSize=function(k){return k.set(b*I,A*I).floor()},this.setDrawingBufferSize=function(k,ct,gt){b=k,A=ct,I=gt,e.width=Math.floor(k*gt),e.height=Math.floor(ct*gt),this.setViewport(0,0,k,ct)},this.getCurrentViewport=function(k){return k.copy(O)},this.getViewport=function(k){return k.copy(V)},this.setViewport=function(k,ct,gt,vt){k.isVector4?V.set(k.x,k.y,k.z,k.w):V.set(k,ct,gt,vt),dt.viewport(O.copy(V).multiplyScalar(I).round())},this.getScissor=function(k){return k.copy(Y)},this.setScissor=function(k,ct,gt,vt){k.isVector4?Y.set(k.x,k.y,k.z,k.w):Y.set(k,ct,gt,vt),dt.scissor(R.copy(Y).multiplyScalar(I).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(k){dt.setScissorTest(st=k)},this.setOpaqueSort=function(k){L=k},this.setTransparentSort=function(k){U=k},this.getClearColor=function(k){return k.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(k=!0,ct=!0,gt=!0){let vt=0;if(k){let lt=!1;if(D!==null){const Pt=D.texture.format;lt=Pt===xl||Pt===_l||Pt===vl}if(lt){const Pt=D.texture.type,Ot=Pt===Vn||Pt===Ms||Pt===Dr||Pt===Ur||Pt===pl||Pt===ml,Xt=Et.getClearColor(),Gt=Et.getClearAlpha(),jt=Xt.r,Jt=Xt.g,Kt=Xt.b;Ot?(p[0]=jt,p[1]=Jt,p[2]=Kt,p[3]=Gt,F.clearBufferuiv(F.COLOR,0,p)):(v[0]=jt,v[1]=Jt,v[2]=Kt,v[3]=Gt,F.clearBufferiv(F.COLOR,0,v))}else vt|=F.COLOR_BUFFER_BIT}ct&&(vt|=F.DEPTH_BUFFER_BIT),gt&&(vt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Et.dispose(),q.dispose(),pt.dispose(),at.dispose(),K.dispose(),$.dispose(),G.dispose(),yt.dispose(),Ft.dispose(),Q.dispose(),At.dispose(),At.removeEventListener("sessionstart",Wn),At.removeEventListener("sessionend",zl),ji.stop()};function Lt(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const k=X.autoReset,ct=_t.enabled,gt=_t.autoUpdate,vt=_t.needsUpdate,lt=_t.type;Z(),X.autoReset=k,_t.enabled=ct,_t.autoUpdate=gt,_t.needsUpdate=vt,_t.type=lt}function Rt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function wt(k){const ct=k.target;ct.removeEventListener("dispose",wt),qt(ct)}function qt(k){te(k),at.remove(k)}function te(k){const ct=at.get(k).programs;ct!==void 0&&(ct.forEach(function(gt){Q.releaseProgram(gt)}),k.isShaderMaterial&&Q.releaseShaderCache(k))}this.renderBufferDirect=function(k,ct,gt,vt,lt,Pt){ct===null&&(ct=et);const Ot=lt.isMesh&&lt.matrixWorld.determinant()<0,Xt=kf(k,ct,gt,vt,lt);dt.setMaterial(vt,Ot);let Gt=gt.index,jt=1;if(vt.wireframe===!0){if(Gt=S.getWireframeAttribute(gt),Gt===void 0)return;jt=2}const Jt=gt.drawRange,Kt=gt.attributes.position;let ae=Jt.start*jt,pe=(Jt.start+Jt.count)*jt;Pt!==null&&(ae=Math.max(ae,Pt.start*jt),pe=Math.min(pe,(Pt.start+Pt.count)*jt)),Gt!==null?(ae=Math.max(ae,0),pe=Math.min(pe,Gt.count)):Kt!=null&&(ae=Math.max(ae,0),pe=Math.min(pe,Kt.count));const Le=pe-ae;if(Le<0||Le===1/0)return;yt.setup(lt,vt,Xt,gt,Gt);let be,ve=bt;if(Gt!==null&&(be=P.get(Gt),ve=Nt,ve.setIndex(be)),lt.isMesh)vt.wireframe===!0?(dt.setLineWidth(vt.wireframeLinewidth*xt()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(lt.isLine){let Zt=vt.linewidth;Zt===void 0&&(Zt=1),dt.setLineWidth(Zt*xt()),lt.isLineSegments?ve.setMode(F.LINES):lt.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else lt.isPoints?ve.setMode(F.POINTS):lt.isSprite&&ve.setMode(F.TRIANGLES);if(lt.isBatchedMesh)if(lt._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount,lt._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ve.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{const Zt=lt._multiDrawStarts,Te=lt._multiDrawCounts,ce=lt._multiDrawCount,fn=Gt?P.get(Gt).bytesPerElement:1,Ts=at.get(vt).currentProgram.getUniforms();for(let dn=0;dn<ce;dn++)Ts.setValue(F,"_gl_DrawID",dn),ve.render(Zt[dn]/fn,Te[dn])}else if(lt.isInstancedMesh)ve.renderInstances(ae,Le,lt.count);else if(gt.isInstancedBufferGeometry){const Zt=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Te=Math.min(gt.instanceCount,Zt);ve.renderInstances(ae,Le,Te)}else ve.render(ae,Le)};function Se(k,ct,gt){k.transparent===!0&&k.side===en&&k.forceSinglePass===!1?(k.side=hn,k.needsUpdate=!0,$r(k,ct,gt),k.side=Yi,k.needsUpdate=!0,$r(k,ct,gt),k.side=en):$r(k,ct,gt)}this.compile=function(k,ct,gt=null){gt===null&&(gt=k),g=pt.get(gt),g.init(ct),x.push(g),gt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(ct.layers)&&(g.pushLight(lt),lt.castShadow&&g.pushShadow(lt))}),k!==gt&&k.traverseVisible(function(lt){lt.isLight&&lt.layers.test(ct.layers)&&(g.pushLight(lt),lt.castShadow&&g.pushShadow(lt))}),g.setupLights();const vt=new Set;return k.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;const Pt=lt.material;if(Pt)if(Array.isArray(Pt))for(let Ot=0;Ot<Pt.length;Ot++){const Xt=Pt[Ot];Se(Xt,gt,lt),vt.add(Xt)}else Se(Pt,gt,lt),vt.add(Pt)}),g=x.pop(),vt},this.compileAsync=function(k,ct,gt=null){const vt=this.compile(k,ct,gt);return new Promise(lt=>{function Pt(){if(vt.forEach(function(Ot){at.get(Ot).currentProgram.isReady()&&vt.delete(Ot)}),vt.size===0){lt(k);return}setTimeout(Pt,10)}J.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let fe=null;function ri(k){fe&&fe(k)}function Wn(){ji.stop()}function zl(){ji.start()}const ji=new hf;ji.setAnimationLoop(ri),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(k){fe=k,At.setAnimationLoop(k),k===null?ji.stop():ji.start()},At.addEventListener("sessionstart",Wn),At.addEventListener("sessionend",zl),this.render=function(k,ct){if(ct!==void 0&&ct.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.parent===null&&ct.matrixWorldAutoUpdate===!0&&ct.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(ct),ct=At.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,ct,D),g=pt.get(k,x.length),g.init(ct),x.push(g),nt.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),ht.setFromProjectionMatrix(nt,ei,ct.reversedDepth),j=this.localClippingEnabled,ft=mt.init(this.clippingPlanes,j),m=q.get(k,M.length),m.init(),M.push(m),At.enabled===!0&&At.isPresenting===!0){const Pt=_.xr.getDepthSensingMesh();Pt!==null&&ua(Pt,ct,-1/0,_.sortObjects)}ua(k,ct,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(L,U),ut=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,ut&&Et.addToRenderList(m,k),this.info.render.frame++,ft===!0&&mt.beginShadows();const gt=g.state.shadowsArray;_t.render(gt,k,ct),ft===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const vt=m.opaque,lt=m.transmissive;if(g.setupLights(),ct.isArrayCamera){const Pt=ct.cameras;if(lt.length>0)for(let Ot=0,Xt=Pt.length;Ot<Xt;Ot++){const Gt=Pt[Ot];kl(vt,lt,k,Gt)}ut&&Et.render(k);for(let Ot=0,Xt=Pt.length;Ot<Xt;Ot++){const Gt=Pt[Ot];Bl(m,k,Gt,Gt.viewport)}}else lt.length>0&&kl(vt,lt,k,ct),ut&&Et.render(k),Bl(m,k,ct);D!==null&&C===0&&(B.updateMultisampleRenderTarget(D),B.updateRenderTargetMipmap(D)),k.isScene===!0&&k.onAfterRender(_,k,ct),yt.resetDefaultState(),T=-1,y=null,x.pop(),x.length>0?(g=x[x.length-1],ft===!0&&mt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ua(k,ct,gt,vt){if(k.visible===!1)return;if(k.layers.test(ct.layers)){if(k.isGroup)gt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ct);else if(k.isLight)g.pushLight(k),k.castShadow&&g.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ht.intersectsSprite(k)){vt&&it.setFromMatrixPosition(k.matrixWorld).applyMatrix4(nt);const Ot=G.update(k),Xt=k.material;Xt.visible&&m.push(k,Ot,Xt,gt,it.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ht.intersectsObject(k))){const Ot=G.update(k),Xt=k.material;if(vt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),it.copy(k.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),it.copy(Ot.boundingSphere.center)),it.applyMatrix4(k.matrixWorld).applyMatrix4(nt)),Array.isArray(Xt)){const Gt=Ot.groups;for(let jt=0,Jt=Gt.length;jt<Jt;jt++){const Kt=Gt[jt],ae=Xt[Kt.materialIndex];ae&&ae.visible&&m.push(k,Ot,ae,gt,it.z,Kt)}}else Xt.visible&&m.push(k,Ot,Xt,gt,it.z,null)}}const Pt=k.children;for(let Ot=0,Xt=Pt.length;Ot<Xt;Ot++)ua(Pt[Ot],ct,gt,vt)}function Bl(k,ct,gt,vt){const lt=k.opaque,Pt=k.transmissive,Ot=k.transparent;g.setupLightsView(gt),ft===!0&&mt.setGlobalState(_.clippingPlanes,gt),vt&&dt.viewport(O.copy(vt)),lt.length>0&&Yr(lt,ct,gt),Pt.length>0&&Yr(Pt,ct,gt),Ot.length>0&&Yr(Ot,ct,gt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function kl(k,ct,gt,vt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[vt.id]===void 0&&(g.state.transmissionRenderTarget[vt.id]=new $i(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?sr:Vn,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const Pt=g.state.transmissionRenderTarget[vt.id],Ot=vt.viewport||O;Pt.setSize(Ot.z*_.transmissionResolutionScale,Ot.w*_.transmissionResolutionScale);const Xt=_.getRenderTarget(),Gt=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(Pt),_.getClearColor(H),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),ut&&Et.render(gt);const Jt=_.toneMapping;_.toneMapping=Wi;const Kt=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),g.setupLightsView(vt),ft===!0&&mt.setGlobalState(_.clippingPlanes,vt),Yr(k,gt,vt),B.updateMultisampleRenderTarget(Pt),B.updateRenderTargetMipmap(Pt),J.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let pe=0,Le=ct.length;pe<Le;pe++){const be=ct[pe],ve=be.object,Zt=be.geometry,Te=be.material,ce=be.group;if(Te.side===en&&ve.layers.test(vt.layers)){const fn=Te.side;Te.side=hn,Te.needsUpdate=!0,Vl(ve,gt,vt,Zt,Te,ce),Te.side=fn,Te.needsUpdate=!0,ae=!0}}ae===!0&&(B.updateMultisampleRenderTarget(Pt),B.updateRenderTargetMipmap(Pt))}_.setRenderTarget(Xt,Gt,jt),_.setClearColor(H,z),Kt!==void 0&&(vt.viewport=Kt),_.toneMapping=Jt}function Yr(k,ct,gt){const vt=ct.isScene===!0?ct.overrideMaterial:null;for(let lt=0,Pt=k.length;lt<Pt;lt++){const Ot=k[lt],Xt=Ot.object,Gt=Ot.geometry,jt=Ot.group;let Jt=Ot.material;Jt.allowOverride===!0&&vt!==null&&(Jt=vt),Xt.layers.test(gt.layers)&&Vl(Xt,ct,gt,Gt,Jt,jt)}}function Vl(k,ct,gt,vt,lt,Pt){k.onBeforeRender(_,ct,gt,vt,lt,Pt),k.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),lt.onBeforeRender(_,ct,gt,vt,k,Pt),lt.transparent===!0&&lt.side===en&&lt.forceSinglePass===!1?(lt.side=hn,lt.needsUpdate=!0,_.renderBufferDirect(gt,ct,vt,lt,k,Pt),lt.side=Yi,lt.needsUpdate=!0,_.renderBufferDirect(gt,ct,vt,lt,k,Pt),lt.side=en):_.renderBufferDirect(gt,ct,vt,lt,k,Pt),k.onAfterRender(_,ct,gt,vt,lt,Pt)}function $r(k,ct,gt){ct.isScene!==!0&&(ct=et);const vt=at.get(k),lt=g.state.lights,Pt=g.state.shadowsArray,Ot=lt.state.version,Xt=Q.getParameters(k,lt.state,Pt,ct,gt),Gt=Q.getProgramCacheKey(Xt);let jt=vt.programs;vt.environment=k.isMeshStandardMaterial?ct.environment:null,vt.fog=ct.fog,vt.envMap=(k.isMeshStandardMaterial?$:K).get(k.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&k.envMap===null?ct.environmentRotation:k.envMapRotation,jt===void 0&&(k.addEventListener("dispose",wt),jt=new Map,vt.programs=jt);let Jt=jt.get(Gt);if(Jt!==void 0){if(vt.currentProgram===Jt&&vt.lightsStateVersion===Ot)return Gl(k,Xt),Jt}else Xt.uniforms=Q.getUniforms(k),k.onBeforeCompile(Xt,_),Jt=Q.acquireProgram(Xt,Gt),jt.set(Gt,Jt),vt.uniforms=Xt.uniforms;const Kt=vt.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Kt.clippingPlanes=mt.uniform),Gl(k,Xt),vt.needsLights=Hf(k),vt.lightsStateVersion=Ot,vt.needsLights&&(Kt.ambientLightColor.value=lt.state.ambient,Kt.lightProbe.value=lt.state.probe,Kt.directionalLights.value=lt.state.directional,Kt.directionalLightShadows.value=lt.state.directionalShadow,Kt.spotLights.value=lt.state.spot,Kt.spotLightShadows.value=lt.state.spotShadow,Kt.rectAreaLights.value=lt.state.rectArea,Kt.ltc_1.value=lt.state.rectAreaLTC1,Kt.ltc_2.value=lt.state.rectAreaLTC2,Kt.pointLights.value=lt.state.point,Kt.pointLightShadows.value=lt.state.pointShadow,Kt.hemisphereLights.value=lt.state.hemi,Kt.directionalShadowMap.value=lt.state.directionalShadowMap,Kt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Kt.spotShadowMap.value=lt.state.spotShadowMap,Kt.spotLightMatrix.value=lt.state.spotLightMatrix,Kt.spotLightMap.value=lt.state.spotLightMap,Kt.pointShadowMap.value=lt.state.pointShadowMap,Kt.pointShadowMatrix.value=lt.state.pointShadowMatrix),vt.currentProgram=Jt,vt.uniformsList=null,Jt}function Hl(k){if(k.uniformsList===null){const ct=k.currentProgram.getUniforms();k.uniformsList=Wo.seqWithValue(ct.seq,k.uniforms)}return k.uniformsList}function Gl(k,ct){const gt=at.get(k);gt.outputColorSpace=ct.outputColorSpace,gt.batching=ct.batching,gt.batchingColor=ct.batchingColor,gt.instancing=ct.instancing,gt.instancingColor=ct.instancingColor,gt.instancingMorph=ct.instancingMorph,gt.skinning=ct.skinning,gt.morphTargets=ct.morphTargets,gt.morphNormals=ct.morphNormals,gt.morphColors=ct.morphColors,gt.morphTargetsCount=ct.morphTargetsCount,gt.numClippingPlanes=ct.numClippingPlanes,gt.numIntersection=ct.numClipIntersection,gt.vertexAlphas=ct.vertexAlphas,gt.vertexTangents=ct.vertexTangents,gt.toneMapping=ct.toneMapping}function kf(k,ct,gt,vt,lt){ct.isScene!==!0&&(ct=et),B.resetTextureUnits();const Pt=ct.fog,Ot=vt.isMeshStandardMaterial?ct.environment:null,Xt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ys,Gt=(vt.isMeshStandardMaterial?$:K).get(vt.envMap||Ot),jt=vt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Jt=!!gt.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),Kt=!!gt.morphAttributes.position,ae=!!gt.morphAttributes.normal,pe=!!gt.morphAttributes.color;let Le=Wi;vt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Le=_.toneMapping);const be=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,ve=be!==void 0?be.length:0,Zt=at.get(vt),Te=g.state.lights;if(ft===!0&&(j===!0||k!==y)){const sn=k===y&&vt.id===T;mt.setState(vt,k,sn)}let ce=!1;vt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Te.state.version||Zt.outputColorSpace!==Xt||lt.isBatchedMesh&&Zt.batching===!1||!lt.isBatchedMesh&&Zt.batching===!0||lt.isBatchedMesh&&Zt.batchingColor===!0&&lt.colorTexture===null||lt.isBatchedMesh&&Zt.batchingColor===!1&&lt.colorTexture!==null||lt.isInstancedMesh&&Zt.instancing===!1||!lt.isInstancedMesh&&Zt.instancing===!0||lt.isSkinnedMesh&&Zt.skinning===!1||!lt.isSkinnedMesh&&Zt.skinning===!0||lt.isInstancedMesh&&Zt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Zt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Zt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Zt.instancingMorph===!1&&lt.morphTexture!==null||Zt.envMap!==Gt||vt.fog===!0&&Zt.fog!==Pt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==mt.numPlanes||Zt.numIntersection!==mt.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==Jt||Zt.morphTargets!==Kt||Zt.morphNormals!==ae||Zt.morphColors!==pe||Zt.toneMapping!==Le||Zt.morphTargetsCount!==ve)&&(ce=!0):(ce=!0,Zt.__version=vt.version);let fn=Zt.currentProgram;ce===!0&&(fn=$r(vt,ct,lt));let Ts=!1,dn=!1,lr=!1;const Ae=fn.getUniforms(),_n=Zt.uniforms;if(dt.useProgram(fn.program)&&(Ts=!0,dn=!0,lr=!0),vt.id!==T&&(T=vt.id,dn=!0),Ts||y!==k){dt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ae.setValue(F,"projectionMatrix",k.projectionMatrix),Ae.setValue(F,"viewMatrix",k.matrixWorldInverse);const un=Ae.map.cameraPosition;un!==void 0&&un.setValue(F,St.setFromMatrixPosition(k.matrixWorld)),rt.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",k.isOrthographicCamera===!0),y!==k&&(y=k,dn=!0,lr=!0)}if(lt.isSkinnedMesh){Ae.setOptional(F,lt,"bindMatrix"),Ae.setOptional(F,lt,"bindMatrixInverse");const sn=lt.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ae.setValue(F,"boneTexture",sn.boneTexture,B))}lt.isBatchedMesh&&(Ae.setOptional(F,lt,"batchingTexture"),Ae.setValue(F,"batchingTexture",lt._matricesTexture,B),Ae.setOptional(F,lt,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",lt._indirectTexture,B),Ae.setOptional(F,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",lt._colorsTexture,B));const xn=gt.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Mt.update(lt,gt,fn),(dn||Zt.receiveShadow!==lt.receiveShadow)&&(Zt.receiveShadow=lt.receiveShadow,Ae.setValue(F,"receiveShadow",lt.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(_n.envMap.value=Gt,_n.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&ct.environment!==null&&(_n.envMapIntensity.value=ct.environmentIntensity),dn&&(Ae.setValue(F,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&Vf(_n,lr),Pt&&vt.fog===!0&&tt.refreshFogUniforms(_n,Pt),tt.refreshMaterialUniforms(_n,vt,I,A,g.state.transmissionRenderTarget[k.id]),Wo.upload(F,Hl(Zt),_n,B)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(Wo.upload(F,Hl(Zt),_n,B),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&Ae.setValue(F,"center",lt.center),Ae.setValue(F,"modelViewMatrix",lt.modelViewMatrix),Ae.setValue(F,"normalMatrix",lt.normalMatrix),Ae.setValue(F,"modelMatrix",lt.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){const sn=vt.uniformsGroups;for(let un=0,fa=sn.length;un<fa;un++){const Ji=sn[un];Ft.update(Ji,fn),Ft.bind(Ji,fn)}}return fn}function Vf(k,ct){k.ambientLightColor.needsUpdate=ct,k.lightProbe.needsUpdate=ct,k.directionalLights.needsUpdate=ct,k.directionalLightShadows.needsUpdate=ct,k.pointLights.needsUpdate=ct,k.pointLightShadows.needsUpdate=ct,k.spotLights.needsUpdate=ct,k.spotLightShadows.needsUpdate=ct,k.rectAreaLights.needsUpdate=ct,k.hemisphereLights.needsUpdate=ct}function Hf(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(k,ct,gt){const vt=at.get(k);vt.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,vt.__autoAllocateDepthBuffer===!1&&(vt.__useRenderToTexture=!1),at.get(k.texture).__webglTexture=ct,at.get(k.depthTexture).__webglTexture=vt.__autoAllocateDepthBuffer?void 0:gt,vt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ct){const gt=at.get(k);gt.__webglFramebuffer=ct,gt.__useDefaultFramebuffer=ct===void 0};const Gf=F.createFramebuffer();this.setRenderTarget=function(k,ct=0,gt=0){D=k,E=ct,C=gt;let vt=!0,lt=null,Pt=!1,Ot=!1;if(k){const Gt=at.get(k);if(Gt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(F.FRAMEBUFFER,null),vt=!1;else if(Gt.__webglFramebuffer===void 0)B.setupRenderTarget(k);else if(Gt.__hasExternalTextures)B.rebindTextures(k,at.get(k.texture).__webglTexture,at.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const Kt=k.depthTexture;if(Gt.__boundDepthTexture!==Kt){if(Kt!==null&&at.has(Kt)&&(k.width!==Kt.image.width||k.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(k)}}const jt=k.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ot=!0);const Jt=at.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Jt[ct])?lt=Jt[ct][gt]:lt=Jt[ct],Pt=!0):k.samples>0&&B.useMultisampledRTT(k)===!1?lt=at.get(k).__webglMultisampledFramebuffer:Array.isArray(Jt)?lt=Jt[gt]:lt=Jt,O.copy(k.viewport),R.copy(k.scissor),N=k.scissorTest}else O.copy(V).multiplyScalar(I).floor(),R.copy(Y).multiplyScalar(I).floor(),N=st;if(gt!==0&&(lt=Gf),dt.bindFramebuffer(F.FRAMEBUFFER,lt)&&vt&&dt.drawBuffers(k,lt),dt.viewport(O),dt.scissor(R),dt.setScissorTest(N),Pt){const Gt=at.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt.__webglTexture,gt)}else if(Ot){const Gt=ct;for(let jt=0;jt<k.textures.length;jt++){const Jt=at.get(k.textures[jt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+jt,Jt.__webglTexture,gt,Gt)}}else if(k!==null&&gt!==0){const Gt=at.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,gt)}T=-1},this.readRenderTargetPixels=function(k,ct,gt,vt,lt,Pt,Ot,Xt=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=at.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ot!==void 0&&(Gt=Gt[Ot]),Gt){dt.bindFramebuffer(F.FRAMEBUFFER,Gt);try{const jt=k.textures[Xt],Jt=jt.format,Kt=jt.type;if(!rt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ct>=0&&ct<=k.width-vt&&gt>=0&&gt<=k.height-lt&&(k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Xt),F.readPixels(ct,gt,vt,lt,Ut.convert(Jt),Ut.convert(Kt),Pt))}finally{const jt=D!==null?at.get(D).__webglFramebuffer:null;dt.bindFramebuffer(F.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(k,ct,gt,vt,lt,Pt,Ot,Xt=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=at.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ot!==void 0&&(Gt=Gt[Ot]),Gt)if(ct>=0&&ct<=k.width-vt&&gt>=0&&gt<=k.height-lt){dt.bindFramebuffer(F.FRAMEBUFFER,Gt);const jt=k.textures[Xt],Jt=jt.format,Kt=jt.type;if(!rt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.bufferData(F.PIXEL_PACK_BUFFER,Pt.byteLength,F.STREAM_READ),k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Xt),F.readPixels(ct,gt,vt,lt,Ut.convert(Jt),Ut.convert(Kt),0);const pe=D!==null?at.get(D).__webglFramebuffer:null;dt.bindFramebuffer(F.FRAMEBUFFER,pe);const Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Zd(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pt),F.deleteBuffer(ae),F.deleteSync(Le),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ct=null,gt=0){const vt=Math.pow(2,-gt),lt=Math.floor(k.image.width*vt),Pt=Math.floor(k.image.height*vt),Ot=ct!==null?ct.x:0,Xt=ct!==null?ct.y:0;B.setTexture2D(k,0),F.copyTexSubImage2D(F.TEXTURE_2D,gt,0,0,Ot,Xt,lt,Pt),dt.unbindTexture()};const Wf=F.createFramebuffer(),Xf=F.createFramebuffer();this.copyTextureToTexture=function(k,ct,gt=null,vt=null,lt=0,Pt=null){Pt===null&&(lt!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=lt,lt=0):Pt=0);let Ot,Xt,Gt,jt,Jt,Kt,ae,pe,Le;const be=k.isCompressedTexture?k.mipmaps[Pt]:k.image;if(gt!==null)Ot=gt.max.x-gt.min.x,Xt=gt.max.y-gt.min.y,Gt=gt.isBox3?gt.max.z-gt.min.z:1,jt=gt.min.x,Jt=gt.min.y,Kt=gt.isBox3?gt.min.z:0;else{const xn=Math.pow(2,-lt);Ot=Math.floor(be.width*xn),Xt=Math.floor(be.height*xn),k.isDataArrayTexture?Gt=be.depth:k.isData3DTexture?Gt=Math.floor(be.depth*xn):Gt=1,jt=0,Jt=0,Kt=0}vt!==null?(ae=vt.x,pe=vt.y,Le=vt.z):(ae=0,pe=0,Le=0);const ve=Ut.convert(ct.format),Zt=Ut.convert(ct.type);let Te;ct.isData3DTexture?(B.setTexture3D(ct,0),Te=F.TEXTURE_3D):ct.isDataArrayTexture||ct.isCompressedArrayTexture?(B.setTexture2DArray(ct,0),Te=F.TEXTURE_2D_ARRAY):(B.setTexture2D(ct,0),Te=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ct.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ct.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ct.unpackAlignment);const ce=F.getParameter(F.UNPACK_ROW_LENGTH),fn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ts=F.getParameter(F.UNPACK_SKIP_PIXELS),dn=F.getParameter(F.UNPACK_SKIP_ROWS),lr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const Ae=k.isDataArrayTexture||k.isData3DTexture,_n=ct.isDataArrayTexture||ct.isData3DTexture;if(k.isDepthTexture){const xn=at.get(k),sn=at.get(ct),un=at.get(xn.__renderTarget),fa=at.get(sn.__renderTarget);dt.bindFramebuffer(F.READ_FRAMEBUFFER,un.__webglFramebuffer),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,fa.__webglFramebuffer);for(let Ji=0;Ji<Gt;Ji++)Ae&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.get(k).__webglTexture,lt,Kt+Ji),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.get(ct).__webglTexture,Pt,Le+Ji)),F.blitFramebuffer(jt,Jt,Ot,Xt,ae,pe,Ot,Xt,F.DEPTH_BUFFER_BIT,F.NEAREST);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(lt!==0||k.isRenderTargetTexture||at.has(k)){const xn=at.get(k),sn=at.get(ct);dt.bindFramebuffer(F.READ_FRAMEBUFFER,Wf),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xf);for(let un=0;un<Gt;un++)Ae?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xn.__webglTexture,lt,Kt+un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xn.__webglTexture,lt),_n?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,Pt,Le+un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,Pt),lt!==0?F.blitFramebuffer(jt,Jt,Ot,Xt,ae,pe,Ot,Xt,F.COLOR_BUFFER_BIT,F.NEAREST):_n?F.copyTexSubImage3D(Te,Pt,ae,pe,Le+un,jt,Jt,Ot,Xt):F.copyTexSubImage2D(Te,Pt,ae,pe,jt,Jt,Ot,Xt);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _n?k.isDataTexture||k.isData3DTexture?F.texSubImage3D(Te,Pt,ae,pe,Le,Ot,Xt,Gt,ve,Zt,be.data):ct.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,Pt,ae,pe,Le,Ot,Xt,Gt,ve,be.data):F.texSubImage3D(Te,Pt,ae,pe,Le,Ot,Xt,Gt,ve,Zt,be):k.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pt,ae,pe,Ot,Xt,ve,Zt,be.data):k.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pt,ae,pe,be.width,be.height,ve,be.data):F.texSubImage2D(F.TEXTURE_2D,Pt,ae,pe,Ot,Xt,ve,Zt,be);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ts),F.pixelStorei(F.UNPACK_SKIP_ROWS,dn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,lr),Pt===0&&ct.generateMipmaps&&F.generateMipmap(Te),dt.unbindTexture()},this.initRenderTarget=function(k){at.get(k).__webglFramebuffer===void 0&&B.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?B.setTextureCube(k,0):k.isData3DTexture?B.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?B.setTexture2DArray(k,0):B.setTexture2D(k,0),dt.unbindTexture()},this.resetState=function(){E=0,C=0,D=null,dt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const gn={x:0,z:0,width:1e3,depth:1e3},ln={x:-1980,z:-2190,width:2280,depth:1140},tv={...gn,width:1500,depth:1500},ev={x:-1980,z:-2220,width:2880,depth:1800};function Ki(i,t,e,n=0){return Math.abs(t-i.x)<=i.width/2+n&&Math.abs(e-i.z)<=i.depth/2+n}const He=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Tn=(i,t,e)=>i+(t-i)*e,ta=i=>He(i)**2*(3-2*He(i)),bs=Math.PI/180,Ei=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function An(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Xo(i,t,e,n=t){return(s,r)=>{const o=He(s/e+(t-1)/2,0,t-1),a=He(r/e+(n-1)/2,0,n-1),c=Math.min(Math.floor(o),t-2),l=Math.min(Math.floor(a),n-2),h=l*t+c,u=o-c,d=a-l;return u+d<=1?i[h]*(1-u-d)+i[h+1]*u+i[h+t]*d:i[h+t+1]*(u+d-1)+i[h+1]*(1-d)+i[h+t]*(1-u)}}function Tx(i,t){const{x:e,z:n,width:s,depth:r}=ev,o=s/5+1,a=r/5+1;if(i.length!==o*a)throw new Error("Dati altimetrici incompleti a ovest");const c=Float32Array.from(i,h=>h/10);for(let h=0;h<c.length;h++){const u=h%o*5-s/2,d=Math.floor(h/o)*5-r/2,f=Math.min(s/2-Math.abs(u),r/2-Math.abs(d));f<60&&(c[h]=Tn(t(u+e,d+n),c[h],ta(f/60)))}const l=Xo(c,o,5,a);return(h,u)=>Math.abs(h-e)<=s/2&&Math.abs(u-n)<=r/2?l(h-e,u-n):t(h,u)}const Xs=-25;function nv(i){return i.flatMap(({name:t,p:e,w:n})=>{const s=e.findIndex(([c,l])=>Math.hypot(c-30.3,l+343.6)<.3);if(s===-1)return[];const r=t==="Busento",o=[0];for(let c=1;c<e.length;c++)o.push(o[c-1]+Ei(e[c-1],e[c]));const a=[];for(let c=1;c<e.length;c++){const l=o[c]-o[c-1],h=Math.ceil(l/3),u=Array.from({length:h},(d,f)=>(f+1)/h);if(c===1&&u.unshift(0),!r&&c===s+1){for(const d of[Xs+.55,Xs,Xs-.6,Xs-1.6])-d<l&&u.push(-d/l);u.sort((d,f)=>d-f)}for(const d of u){const f=Tn(e[c-1][0],e[c][0],d),p=Tn(e[c-1][1],e[c][1],d);if(Math.max(Math.abs(f),Math.abs(p))>780)continue;const v=o[s]-Tn(o[c-1],o[c],d),m=225.4+(v<0?v*.006-.88*ta((Xs-v)/.6):r?13.4*(1-Math.exp(-v/174))+v*.004:9*(1-Math.exp(-v/239))+v*.0115),g=n/2+Math.sin(v/25)*.46+Math.sin(v/7)*.22+(v<0?2:0);a.push({x:f,z:p,y:m,half:g,along:v})}}return[a]})}function iv(i,t,e){if(i.length!==301**2||t.length!==401**2)throw new Error("Dati altimetrici incompleti");const n=Float32Array.from(i,d=>d/10),s=Xo(Float32Array.from(t,d=>d/10),401,30),r=nv(e);if(r.length!==2)throw new Error("Confluenza mancante");const o=new Float32Array(n.length).fill(1/0),a=new Float32Array(n.length);for(const d of r)for(const{x:f,z:p,y:v,half:m}of d){const g=Math.round(p/5)+150,M=Math.round(f/5)+150;for(let x=Math.max(0,g-6);x<=Math.min(300,g+6);x++)for(let _=Math.max(0,M-6);_<=Math.min(300,M+6);_++){const w=x*301+_,E=Math.hypot(_*5-750-f,x*5-750-p)-m;E>=o[w]||(o[w]=E,a[w]=v)}}for(let d=0;d<n.length;d++){const f=(d%301-150)*5,p=(Math.floor(d/301)-150)*5,v=o[d];if(v<16){const g=a[d]+He(v*.52-.52,-2.4,4.2);n[d]=Tn(g,n[d],ta((v-2)/14))}const m=Math.max(Math.abs(f),Math.abs(p));m>685&&(n[d]=Tn(n[d],s(f,p),ta((m-685)/65)))}const c=Xo(n,301,5),l=(d,f)=>Math.max(Math.abs(d),Math.abs(f))<=750?c(d,f):s(d,f),h=Xo(a,301,5);return{ground:l,valley:s,water:r,floor:(d,f)=>Math.max(l(d,f),h(d,f))}}const wi=new Map;async function sv(i,t){async function e(s,r){const o=await i.loadAsync("./data/"+r+".webp");return o.wrapS=o.wrapT=Ti,o.anisotropy=t?2:4,(s==="roof"||s==="roof-normal")&&o.repeat.set(2,2),s.endsWith("-normal")||(o.colorSpace=Xe),wi.set(s,o),o}const[n]=await Promise.all([e("soil","soil"),e("patina","patina"),e("roof","tiles"),e("masonry","masonry"),t?null:e("roof-normal","tiles-normal"),t?null:e("masonry-normal","masonry-normal")]);return n}const mf=(i,t)=>(i*3+t*5)%13===0,gf=(i,t)=>!mf(i,t)&&(i*5+t*3)%8<3,rv=`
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
`,ov={tiles:`
    float worn=patches(vSpot.xz*.19)*.64+patches(vSpot.xz*.76)*.36;
    // Remove the large light patch that would repeat every 2.4 m.
    float lod=log2(max(length(dFdx(vMapUv)),length(dFdy(vMapUv)))*768.);
    vec3 base=textureLod(map,vMapUv,max(6.45,lod)).rgb;
    diffuseColor.rgb*=vec3(.58,.43,.33)/max(base,vec3(.07));
    diffuseColor.rgb*=mix(.54,1.40,worn);
    vec2 grid=vMapUv*vec2(11.,6.)+vec2(.35,.38);
    float unit=speck(floor(grid))-.5;
    float near=1.-smoothstep(.2,1.3,max(fwidth(grid.x),fwidth(grid.y)));
    diffuseColor.rgb*=1.+near*unit*vec3(.52,.63,.74);
    float ash=smoothstep(.43,.88,patches(vSpot.xz*.35+40.));
    diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.36,.51,.13))*vec3(1.1,1.02,.92),.5*ash);`,plaster:`
    vec3 n=abs(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=n.x>n.z?vSpot.z:vSpot.x;
    vec2 wall=n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y);
    float worn=patches(wall*vec2(.48,.16))*.5+patches(wall*vec2(.095,.12)+17.)*.5;
    vec3 dirt=texture2D(patina,wall/7.6).rgb*vec3(2.5,2.7,3.0);
    float stain=smoothstep(.27,.75,worn);
    diffuseColor.rgb*=mix(vec3(.79,.76,.72),vec3(1.15,1.14,1.11),worn);
    diffuseColor.rgb*=mix(vec3(1.),dirt,.59-.46*stain);
    #ifndef USE_MAP
      float grain=patches(vec2(along*2.6,vSpot.y*3.1))*.6+patches(vec2(along*7.3,vSpot.y*8.7))*.4;
      diffuseColor.rgb*=mix(.9,1.09,grain);
      float bare=smoothstep(.6,.72,patches(vec2(along*.31,vSpot.y*.43)+61.)*.75+grain*.25);
      vec2 course=vec2(along*1.7+floor(vSpot.y*3.4)*.5,vSpot.y*3.4), joint=abs(fract(course)-.5);
      float block=mix(.8,1.02,speck(floor(course)))*(1.-.16*smoothstep(.4,.48,max(joint.x,joint.y)));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.93,.86,.77)*block,bare*(1.-smoothstep(.25,.8,fwidth(course.y))));
    #endif`};function kn(i,t){return t==="tiles"&&wi.has("roof-normal")&&(i.normalMap=wi.get("roof-normal"),i.normalScale.set(.85,.85)),i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(e.uniforms.patina={value:wi.get("patina")}),e.fragmentShader=`uniform sampler2D patina;
`+rv+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+ov[t])},i.customProgramCacheKey=()=>"weather-"+t,i}function vf(){const i=new Gn({vertexColors:!0,side:en,map:wi.get("masonry")??null,normalMap:wi.get("masonry-normal")??null});return i.color.setRGB(3.45,3.98,4.52),i.normalScale.set(.83,.83),kn(i,"plaster")}function Es(i){if(typeof document>"u")return null;if(wi.has(i))return wi.get(i);if(i==="roof"||i==="soil")return null;const t=An(84744),e=document.createElement("canvas");e.width=e.height=i==="plaster"?1024:512;const n=e.getContext("2d"),s=(c,l,h,u,d)=>{n.fillStyle=c,n.fillRect(l,h,u,d)};if(s("#faf9f7",0,0,e.width,e.height),i==="stone"){s("#bcb7b1",0,0,512,512);for(let c=0;c<20;c++){const l=c*25.6;for(let h=-t()*40;h<512;){const u=30+t()*53,d=Math.round(204+t()*50);s("rgb("+d+","+(d-3)+","+(d-6)+")",h+.6,l+.7,u-1.2,24.3),s("#ffffff65",h+1,l+1,u-2,1.3),h+=u}}}else{const c=i==="modern",l=e.width/8;for(let h=0;h<8;h++)for(let u=0;u<8;u++){n.save(),n.translate(u*l,h*l),n.scale(l/128,l/128);const d=!c&&gf(u,h),f=c?58:38+t()*6,p=64-f/2,v=t()<(c?.22:.3),m=c?28:30,g=c?63:d?86:58+t()*6,M=(c?["#4a624f","#486860","#746252","#56544a","#576c59"]:["#5d5f4c","#6b5644","#7a6652","#5a5148","#6f6a58","#4f5b50"])[Math.floor(t()*(c?5:6))];if(c)h%3===0&&(s("#a79a9170",0,6,128,4),s("#ffffff",0,0,128,5));else{for(let x=0;x<3;x++){const _=n.createLinearGradient(0,20,0,128);_.addColorStop(0,"rgba(92,80,64,"+(.05+t()*.12)+")"),_.addColorStop(1,"rgba(92,80,64,0)"),n.fillStyle=_,n.fillRect(t()*116,m+g*t(),4+t()*16,128)}if(h%4===1&&(s("#8a7d6c55",0,5,128,3),s("#ffffff66",0,0,128,5)),mf(u,h)){n.restore();continue}}if(s("#75675e9c",p-6,m-7,f+12,g+15),s(c?"#f2eee5":t()<.55?"#d8cbb8":"#c4b39d",p-5,m-6,f+10,g+10),s("#a99a86",p-2,m-3,f+4,g+5),s("#292725",p,m,f,g),s(M,p+3,m+5,f-6,g-8),!v){const x=t(),_=n.createLinearGradient(0,m,0,m+g);_.addColorStop(0,x<.64?"#72888d":"#364046"),_.addColorStop(.55,x<.27?"#a4a8a4":"#393936"),_.addColorStop(1,x<.27?"#70706c":"#231f1c"),n.fillStyle=_,n.fillRect(p+3,m+5,f-6,g-8),x>.83&&s("#e2d9bfaa",p+4,m+7,f*.3,g-10),s("#cdc1ac",63,m+4,2,g-6),s("#c1bbad",p+2,m+24,f-4,2),s("#d5e0e62e",p+5,m+6,f/2-9,15)}if(s("#1f2020a8",p,m,f,9),s("#16141677",p,m,6,g),!c&&!v&&t()<.58)for(const x of[p-20,p+f+3]){s("#53443b66",x+2,m+3,17,g),s(M,x,m,17,g);for(let _=3;_<g-1;_+=5)s("#282c2d80",x+2,m+_,13,1.3)}if(v)for(let x=5;x<g;x+=6)s("#2e3332",p+2,m+x,f-4,1.4);s("#66584b",p-8,m+g+3,f+16,8),s("#d6c6ad",p-8,m+g,f+16,6),s("#f1e7d4",p-6,m+g,f+12,3),c&&h%2===0&&(s("#82878b",9,79,110,24),s("#edecea",7,102,114,9)),n.restore()}}const r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let c=0;c<o.length;c+=4){const l=(t()-.5)*(i==="stone"?39:19);for(let h=0;h<3;h++)o[c+h]+=l}n.putImageData(r,0,0);const a=new wl(e);return a.wrapS=a.wrapT=Ti,a.colorSpace=Xe,a.anisotropy=4,wi.set(i,a),a}function av(i,t){const e=i.getAttribute("position"),n=i.getAttribute("normal"),s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=e.getX(r),a=e.getY(r),c=e.getZ(r),l=Math.abs(n.getY(r))>.65;s[r*2]=(l||Math.abs(n.getX(r))<.7?o:c)/t,s[r*2+1]=(l?c:a)/t}i.setAttribute("uv",new Ge(s,2))}const ea={shrub:6,reed:7},Kh=[["#46593a","#3f5233","#4f6338","#38492e","#586b3a","#4a5f3c","#5f6a3a","#2f4129"],["#2f4430","#364d34","#2a3d2c"],["#21352a","#293f2e","#1e2f26"],["#76825f","#7f8a66","#6c7a58","#868f6e"],["#76893f","#6d8238","#819547"],["#889a48","#7f9342","#92a44f"],["#52633a","#626b37","#4a5a33","#726f3f"],["#8a9450","#9b9757","#7a8847"]],cv=[.4,.34,.09,.5,.13,.4,.8,.28],Bi=10,al=[];function na(i,t,e,n,s,r,o=1){const a=s/10,c=new zt(Kh[n][Math.floor(r()*Kh[n].length)]).multiplyScalar(.82+r()*.36);return[i,t,e,n,a,a*cv[n]*o*(.82+r()*.4),r(),c.r,c.g,c.b]}function _f(i){al.push(...i)}const xf=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,lv=`
attribute vec3 offset;
attribute vec4 shape;
attribute vec3 tint;
attribute float part;
varying vec4 vTree;
varying vec3 vLocal;
varying vec3 vTint;
${xf}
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
  if (part>1.5 && (k==1 || k==2 || k==7)) { vert=0.; return vec3(0.,H*.6,0.); }
  float amp=k==0?.3:k==1?.22:k==2?.1:k==3?.34:k==4?.12:k==5?.2:k==6?.36:.2;
  float y01=clamp(d.y*.5+.5,0.,1.), f=1., yy=d.y, lo=-1., hi=1.;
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
  float n3=vnoise(d*7.1+seed*23.9)-.5;
  #ifdef VFAR
  float detailAmp=.2;
  #else
  float detailAmp=.075;
  #endif
  float lump=1.+amp*(n*1.8+n2*.9)+n3*(k==2?.025:detailAmp);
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
`;function Zh(i,t,e){i.onBeforeCompile=n=>{e&&(n.uniforms.foliageMask={value:e});const s=e?"varying vec2 vMaskUv; varying float vMaskPart;":"",r=e?"vMaskUv=foliageUv; vMaskPart=part;":"",o="float tv; vec3 treeP=treeLocal(position,part,shape,tv);",a="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+r;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+lv+"attribute vec2 foliageUv;"+s),e&&(n.fragmentShader="uniform sampler2D foliageMask;"+s+`
`+n.fragmentShader.replace("#include <alphamap_fragment>",`
        if (vMaskPart>1.5) {
          vec4 leaf=texture2D(foliageMask,vMaskUv);
          diffuseColor*=vec4(leaf.rgb*2.85,leaf.a);
        }`)),t?n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",o+a):(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",o+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)),shape.w);`).replace("#include <begin_vertex>",a+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP; vTint=tint;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          ${xf}`).replace("#include <color_fragment>",`
          float tdist=length(vViewPosition);
          float tnear=${e?"1.-smoothstep(50.,190.,tdist)":"0."};
          if (vTree.z<.5) diffuseColor.rgb=vec3(.11,.085,.065)*(.75+.5*vTree.x);
          else {
            float vert=vTree.x, seed=vTree.y;
            float c=vnoise(vLocal*.48+seed*3.), seam=vnoise(vLocal*1.35+seed*7.);
            c=mix(c,seam,.42);
            float ao=mix(.5,1.08,pow(vert,.65));
            float s=ao*(.48+1.14*c)*(.74+.52*seam);
            vec3 warm=vec3(1.05,1.01,.86), cool=vec3(.78,.9,.92);
            diffuseColor.rgb*=vTint*s*mix(cool,warm,smoothstep(.3,.85,vert*.5+c*.6));
            ${e?`
            // Leaf clusters: light tips, dark gaps, and a frayed outline.
            float tleaf=1.-smoothstep(70.,520.,tdist);
            if (tdist<520.) {
              float leaves=vnoise(vLocal*2.8+seed*11.)*.56+vnoise(vLocal*6.7+seed*2.)*.44;
              float clump=smoothstep(.28,.7,leaves);
              float sun=vnoise(vLocal*.65+seed*19.);
              diffuseColor.rgb*=mix(1.,.4+.8*clump,tleaf);
              diffuseColor.rgb*=1.+tleaf*(sun-.5)*.24;
              if (tdist<240. && vTree.z<1.5) {
                vec2 patchUv=(vLocal.xz+vLocal.y*vec2(.73,.88))*.37+seed;
                vec4 leaf=texture2D(foliageMask,patchUv);
                diffuseColor.rgb*=mix(1.,.72+leaf.g*leaf.a*2.7,tnear);
                float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
                float ragged=smoothstep(.22,.9,rim)*(1.-smoothstep(90.,240.,tdist));
                float edgeNoise=vnoise(vLocal*4.9+seed*13.);
                if (leaves<.18+ragged*(.22+edgeNoise*.42) && ragged>.0) discard;
              }
            }
            `:`
            float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
            if (seam<.34*smoothstep(.35,.8,rim)) discard;
            `}
          }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          ${e?`if (vTree.z>.5 && tnear>.001) {
            vec3 q=vLocal*1.1+vTree.y*7., q2=vLocal*4.4+vTree.y*3.;
            normal=normalize(normal+(vec3(vnoise(q),vnoise(q+17.1),vnoise(q+31.7))-.5)*1.1*tnear
              +(vec3(vnoise(q2),vnoise(q2+17.1),vnoise(q2+31.7))-.5)*1.5*(1.-smoothstep(30.,110.,length(vViewPosition))));
          }`:""}`))},i.customProgramCacheKey=()=>(t?"d":"l")+(e?"1":"0")}function hv(i){const t=(1+Math.sqrt(5))/2,e=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<i;s++){const r=new Map,o=[],a=(c,l)=>{const h=c<l?c+"_"+l:l+"_"+c;return r.has(h)||(r.set(h,e.length),e.push(e[c].map((u,d)=>(u+e[l][d])/2))),r.get(h)};for(const[c,l,h]of n){const u=a(c,l),d=a(l,h),f=a(h,c);o.push([c,u,f],[l,d,u],[h,f,d],[u,d,f])}n=o}return{pos:e,faces:n}}const uv=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],fv={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function dv(i,t){const e=[],n=[],s=[],r=[],o=[],a=i==="near"?uv:[[0,0,0,1,0]];for(const[u,d,f,p,v]of a){const{pos:m,faces:g}=t<0?fv:hv(i==="near"?v??0:t),M=e.length/3;for(const x of m){const _=Math.hypot(...x),w=[x[0]/_,x[1]/_,x[2]/_],E=[u+w[0]*p,d+w[1]*p,f+w[2]*p],C=Math.hypot(...E)||1;e.push(...E),s.push(0,0);const D=w[0]*.55+E[0]/C*.45,T=w[1]*.55+E[1]/C*.45,y=w[2]*.55+E[2]/C*.45,O=Math.hypot(D,T,y);n.push(D/O,T/O,y/O),r.push(1)}for(const x of g)o.push(x[0]+M,x[1]+M,x[2]+M)}if(i!=="far"){const u=An(i==="near"?827:t<1?431:973),d=i==="near"?42:t<1?9:16;for(let f=0;f<d;f++){const p=u()*Math.PI*2,v=(u()-.49)*1.68,m=.86*Math.sqrt(1-v*v),g=[Math.cos(p)*m,v,Math.sin(p)*m],M=new W(...g).normalize();let x=new W().crossVectors(M,new W(0,1,0));x.lengthSq()<.01&&x.set(1,0,0),x.normalize();const _=new W().crossVectors(M,x).normalize(),w=Math.floor(u()*4),E=w%2,C=Math.floor(w/2),D=e.length/3,T=.21+u()*.1,y=.24+u()*.11;for(let O=0;O<2;O++){const R=O*Math.PI*.56+u()*.35,N=x.clone().multiplyScalar(Math.cos(R)).addScaledVector(_,Math.sin(R)),H=new W().crossVectors(M,N).addScaledVector(M,O===0?.85:-1.6).normalize(),z=new W(...g),b=[z.clone().addScaledVector(N,-T).addScaledVector(H,-y),z.clone().addScaledVector(N,T).addScaledVector(H,-y),z.clone().addScaledVector(N,T).addScaledVector(H,y),z.clone().addScaledVector(N,-T).addScaledVector(H,y)];for(const[A,I]of b.entries()){e.push(I.x,I.y,I.z),n.push(M.x,M.y,M.z),r.push(2);const L=A===1||A===2?1:0,U=A>=2?1:0;s.push((E+.02+L*.96)/2,(C+.02+U*.96)/2)}o.push(D+4*O,D+4*O+1,D+4*O+2,D+4*O,D+4*O+2,D+4*O+3)}}}const c=e.length/3,l=(u,d,f,p,v)=>{e.push(u,d,f),n.push(p,0,v),s.push(.125,.125),r.push(0)};if(i==="near"){for(const u of[0,1])for(let d=0;d<4;d++){const f=d*Math.PI/2+Math.PI/4;l(Math.cos(f),u,Math.sin(f),Math.cos(f),Math.sin(f))}for(let u=0;u<4;u++){const d=(u+1)%4;o.push(c+u,c+d,c+4+u,c+d,c+4+d,c+4+u)}}else if(i==="mid"){for(const u of[0,Math.PI/2])for(const d of[0,1])for(const f of[-1,1])l(Math.cos(u)*f,d,Math.sin(u)*f,Math.cos(u)*f,Math.sin(u)*f);for(const u of[0,4])o.push(c+u,c+u+1,c+u+3,c+u,c+u+3,c+u+2)}const h=new p0;return h.setAttribute("position",new $t(e,3)),h.setAttribute("normal",new $t(n,3)),h.setAttribute("foliageUv",new $t(s,2)),h.setAttribute("part",new $t(r,1)),h.setIndex(o),h}function Ya(i,t,e,n){const s=dv(i,e),r=new g0(new Float32Array(t*Bi),Bi);r.setUsage(Id),s.setAttribute("offset",new Tr(r,3,0)),s.setAttribute("shape",new Tr(r,4,3)),s.setAttribute("tint",new Tr(r,3,7)),s.instanceCount=0;const o=i==="far"?{FAR:1,VFAR:1}:i==="mid"&&e<1?{FAR:1}:void 0,a=new Gn,c=new af({depthPacking:Nu,side:en});if(n)for(const h of[a,c])h.alphaTest=.31,h.side=en;if(o)for(const h of[a,c])Object.assign(h,{defines:o});Zh(a,!1,n),Zh(c,!0,n);const l=new Pe(s,a);return l.customDepthMaterial=c,l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,{mesh:l,buffer:r,geometry:s,array:r.array,count:0,capacity:t}}function pv(i,t,e,n,s,r){s.wrapS=s.wrapT=Ti;const o=An(6631),a=[...al];al.length=0;for(const[R,N,H]of t){const z=Math.floor(H/1e3);if(Math.abs(R+88)<12&&Math.abs(N-284)<26||n&&(z===ea.shrub||o()<(Math.max(Math.abs(R),Math.abs(N))>470?.6:.45)))continue;const b=na(R,e(R,N)-.1,N,z,H%1e3,o,n?1.22:1),A=b[5]*.73;r(R,N)>-1/0||r(R-A,N)>-1/0||r(R+A,N)>-1/0||r(R,N-A)>-1/0||r(R,N+A)>-1/0||a.push(b)}const c=a.length,l=new Float32Array(c*Bi);a.forEach((R,N)=>l.set(R,N*Bi));const h=n?0:230,u=n?330:480,d={near:Ya("near",n?1:4200,0,s),mid:Ya("mid",c,n?0:1,s),far:Ya("far",c,n?-1:0)},f=new Hi;f.name="Alberi",f.userData.sets=d;for(const R of Object.values(d))f.add(R.mesh);i.add(f);const p=new aa,v=new Ht,m=new W(1/0,0,0),g=new W,M=new W,x=new W;let _=0,w=!0,E=!1;const C=Math.cos((n?3:1.4)*Math.PI/180),D=n?9:4,T=n?.05:.025;function y(R){const N=R.projectionMatrix.elements,H=N[0]+N[5]*7.3;R.getWorldDirection(g);const{x:z,y:b,z:A}=R.getWorldPosition(x);if(!w&&!E&&H===_&&g.dot(M)>C&&(z-m.x)**2+(b-m.y)**2+(A-m.z)**2<D*D)return;m.set(z,b,A),M.copy(g),_=H,p.setFromProjectionMatrix(v.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));const I=p.planes.map(L=>[L.normal.x,L.normal.y,L.normal.z,L.constant]);for(const L of Object.values(d))L.count=0;for(let L=0;L<c;L++){const U=L*Bi,V=l[U],Y=l[U+1],st=l[U+2],ht=V-z,ft=Y-b,j=st-A,nt=Math.sqrt(ht*ht+ft*ft+j*j);let St=d.far;if(!w){const ut=Math.max(l[U+4],l[U+5])+3+nt*T;let xt=!0;for(let F=0;F<6;F++){const ot=I[F];if(ot[0]*V+ot[1]*(Y+l[U+4]*.5)+ot[2]*st+ot[3]<-ut){xt=!1;break}}if(!xt)continue;St=nt<h&&d.near.count<d.near.capacity?d.near:nt<u?d.mid:d.far}const it=St.count++*Bi,et=St.array;for(let ut=0;ut<Bi;ut++)et[it+ut]=l[U+ut]}E=w,w=!1;for(const L of Object.values(d))L.geometry.instanceCount=L.count,L.buffer.clearUpdateRanges(),L.buffer.addUpdateRange(0,Math.max(1,L.count)*Bi),L.buffer.needsUpdate=!0}const O=i.onBeforeRender;i.onBeforeRender=function(...R){O.apply(this,R),y(R[2])}}const yo=[12236197,13287850,9733494,11564117,13736819,10383446,12826531,13550767,9799797],jh=[12236200,12827042,14933715,13945785,11249048,9734520];function mv(i,t,e){const n=An(3557),s=[],r=[],o=[],a=[],c=[],l=new zt,h=new Ze,u=(m,g,M,x,_)=>{s.push(...m,...g,...M,...m,...M,...x),l.setHex(_).multiplyScalar(.93+n()*.14);for(let w=0;w<6;w++)r.push(l.r,l.g,l.b)},d=m=>{u(m[0],m[1],m[8],m[9],yo[1]),u(m[1],m[4],m[5],m[7],yo[3])};for(const m of t)for(const g of[-1,1]){const M=m.at(-1).along===0,x=M?g===1:g===-1;let _;for(let w=1;w<m.length-1;w++){const{x:E,z:C,half:D,y:T,along:y}=m[w];if(Math.max(Math.abs(E),Math.abs(C))>560)continue;const O=m[Math.max(0,w-3)],R=m[Math.min(m.length-1,w+3)],N=Math.atan2(R.z-O.z,R.x-O.x),H=-Math.sin(N)*g,z=Math.cos(N)*g,b=(U,V)=>[E+H*U,V,C+z*U],A=U=>e(E+H*U,C+z*U),I=x&&y>-11&&y<40,L=!I&&y>-136&&y<(M?245:418)&&A(D+3)>T;if(L){const U=D+(M?3.5:4.2),V=Math.min(T+6.5,Math.max(T+2.4,A(U+3.7)+.21)),Y=[b(U-.45,T-.48),b(U,V-.38),b(U-.06,V-.38),b(U-.06,V+.27),b(U-.11,V+.27),b(U+.51,V+.27),b(U+.51,V+.11),b(U+.43,V-.44),b(U+3.65,V-.44),b(U+3.65,T-.55)];if(_){for(let ht=0;ht<yo.length;ht++)u(_[ht],_[ht+1],Y[ht+1],Y[ht],yo[ht]);const st=[_[0],_[9],Y[9],Y[0]].map(([ht,,ft])=>[ht,ft]);o.push({ring:st,top:Math.max(_[4][1],Y[4][1])})}else d(Y);_=Y}else _&&(d(_),_=void 0);if(!(I||A(D+2.6)<T-.1)){if(Math.abs(E)<285&&C<180){const U=L?5:1;for(let V=0;V<U;V++){const Y=D+.65+n()**2*1.6,st=(V+n())/U,ht=Tn(E,m[w+1].x,st)+H*Y,ft=Tn(C,m[w+1].z,st)+z*Y,j=e(ht,ft);if(j<T-.56)continue;const nt=.2+n()**.85*.67;h.position.set(ht,j+.02,ft),h.rotation.set(n()*.7,N+n(),n()*.8),h.scale.set(nt*1.2,nt*(.58+n()*.43),nt*.9),h.updateMatrix(),c.push(h.matrix.clone())}}if(n()<.36){const U=D+.2+n()*1.65,V=E+H*U,Y=C+z*U;for(let st=0;st<3;st++){const ht=V+(n()-.5)*1.4,ft=Y+(n()-.5)*1.4;a.push(na(ht,e(ht,ft)-.1,ft,ea.reed,8+Math.floor(n()*15),n))}}if(n()<(L?.22:.42)){const U=D+.9+n()*(L?2:5),V=E+H*U+n()-.5,Y=C+z*U+n()-.5;e(V,Y)>=T-.3&&a.push(na(V,e(V,Y)-.1,Y,ea.shrub,10+Math.floor(n()*22),n,1.1))}}}_&&d(_)}const f=new ye;f.setAttribute("position",new $t(s,3)),f.setAttribute("color",new $t(r,3)),f.computeVertexNormals(),av(f,5.4);const p=new Pe(f,vf());p.castShadow=p.receiveShadow=!0,i.add(p),_f(a);const v=new El(new ca(1),new Gn({flatShading:!0}),c.length);return c.forEach((m,g)=>{v.setMatrixAt(g,m),v.setColorAt(g,l.setHex(jh[Math.floor(n()*jh.length)]))}),v.receiveShadow=v.castShadow=!0,i.add(v),o}const je=([i,t,e],[n,s])=>i*n+t*s+e,xs=(i,t)=>Math.min(...i.map(e=>je(e,t))),Jh=(i,t)=>i[0]*t[0]+i[1]*t[1];function gv(i){let t,e=1/0;return i.forEach((n,s)=>{const r=i[(s+1)%i.length],o=Math.hypot(r[0]-n[0],r[1]-n[1]);if(o<.8)return;const a=[(r[0]-n[0])/o,(r[1]-n[1])/o],c=[-a[1],a[0]],l=i.map(f=>Jh(f,a)),h=i.map(f=>Jh(f,c)),u={u:a,v:c,u0:Math.min(...l),u1:Math.max(...l),v0:Math.min(...h),v1:Math.max(...h)},d=(u.u1-u.u0)*(u.v1-u.v0);d<e-.01&&(e=d,t=u)}),t}function Dl(i,t,e,n){if(t==="flat")return{planes:[[0,0,0]],rise:0};let{u:s,v:r,u0:o,u1:a,v0:c,v1:l}=gv(i);l-c>(a-o)*(n()<.5?1:1.25)&&([s,r,o,a,c,l]=[r,s,c,l,o,a]);const h=l-c,u=(v,m,g)=>[v[0]*g,v[1]*g,-m*g],d=(v,m,g)=>[-v[0]*g,-v[1]*g,m*g];if(t==="mono"){const v=Math.min(e*.8,2.6/h);return{planes:[n()<.5?u(r,c,v):d(r,l,v)],rise:v*h}}const f=Math.min(e,3.6/(h/2)),p=[u(r,c,f),d(r,l,f)];return t==="hip"&&p.push(u(s,o,f*1.15),d(s,a,f*1.15)),{planes:p,rise:f*h/2}}function vv(i,t){const e=[];return i.forEach((n,s)=>{const r=i[(s+1)%i.length],o=t(n),a=t(r);if(o>=0&&e.push(n),o*a<0){const c=o/(o-a);e.push([n[0]+(r[0]-n[0])*c,n[1]+(r[1]-n[1])*c])}}),e}function Ul(i,t,e){const n=i.map(o=>new Tt(...o)),s=t.map(o=>o.map(a=>new Tt(...a))),r=[...n,...s.flat()].map(o=>[o.x,o.y]);return nn.triangulateShape(n,s).flatMap(o=>e.flatMap(a=>{let c=o.map(l=>r[l]);for(const l of e)l!==a&&c.length&&(c=vv(c,h=>je(l,h)-je(a,h)));return Array.from({length:Math.max(0,c.length-2)},(l,h)=>({plane:a,triangle:[c[0],c[h+1],c[h+2]]}))}))}function Mf(i,t,e){const n=[0,1];return e.forEach((s,r)=>e.slice(r+1).forEach(o=>{const a=je(s,i)-je(o,i),c=je(s,t)-je(o,t);if(a*c>=0)return;const l=a/(a-c),h=[i[0]+(t[0]-i[0])*l,i[1]+(t[1]-i[1])*l];je(s,h)<xs(e,h)+.001&&n.push(l)})),n.sort((s,r)=>s-r)}const _v=(i,t)=>i.reduce((e,n)=>je(n,t)<je(e,t)?n:e),Ci=(...i)=>i.map(t=>new zt(t)),xv=Ci("#d9ccb3","#cfc0a4","#e4dac6","#c4b8a3","#bcb3a4","#d8c598","#e6dab4","#d3b27c","#dcc3a6","#d7ab8e","#c9b79c","#e9e3d6","#b5a78f","#dfcfb4","#ad9f89","#cda78a"),Mv=Ci("#ead9b0","#e5c98f","#e9e4da","#dcb79a","#d9d3c8","#e3c7a8","#cf9f86","#efe3c4"),yv=Ci("#cbb7a3","#bfa995","#d3c3b0","#c0a08a","#b7a596","#c9b09b","#d1baa5","#b29f8f","#c4a591","#cab4a0"),Sv=Ci("#cf9076","#c5836a","#d29c80"),bv=Ci("#b9b1a4","#a8a49b","#c1a996","#b5a08d"),Ev=Ci("#4d5b48","#5d4a3b","#6b5846"),js=new zt("#3b3936"),wv=new zt("#5a4334"),$a=Ci("#eee2cb","#d8c6a9","#c9b99f","#f3e8d2"),So=Ci("#a06852","#ede1c4","#d4b87b","#6f8274","#eeeada"),Tv=new zt("#914e33"),Av=new zt("#465664"),Rv=new zt("#c3b5a0"),ia=new zt("#cfc2ac"),Cv=Ci("#8d7a68","#77695c","#b8a88f","#6d6660");function Cr(i){return i.reduce((t,[e,n],s)=>{const[r,o]=i[(s+1)%i.length];return t+e*o-r*n},0)/2}function qo(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return An(t)}function Pv(i,t){return i.y??i.ring.reduce((e,[n,s])=>e+t(n,s),0)/i.ring.length}const Qh=new WeakMap;function yf(i,t){const e=Qh.get(i);if(e)return e;const n=qo(i.id+":roof"),s=Math.abs(Cr(i.ring)),r=Ou.clamp(i.h,3.2,42),o=n(),a=(i.party?.length??0)>1,c=i.modern&&o<.42?"flat":s<62||o>.84?"mono":(a?o<.3:o<.62)?"hip":"gable",{planes:l,rise:h}=Dl(i.ring,c,i.y===void 0?.27+n()*.11:.31,n),u=i.ring.map(([p,v])=>t(p,v)),d=Math.max(Pv(i,t)+r-h,Math.max(...u)+2.3),f={bottom:Math.min(...u)-1.2,eave:d,top:d+h,kind:c,planes:l};return Qh.set(i,f),f}function Lv(i,t){return yf(i,t).top+.95}const bo=()=>({positions:[],colors:[],uv:[]});function Ys(i,[t,e,n],s,r,o){const a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],l=(a[1]*c[2]-a[2]*c[1])*r[0]+(a[2]*c[0]-a[0]*c[2])*r[1]+(a[0]*c[1]-a[1]*c[0])*r[2];i.positions.push(...t,...l<0?[...n,...e]:[...e,...n]);for(let h=0;h<3;h++)i.colors.push(s.r,s.g,s.b);o&&i.uv.push(...o[0],...l<0?[...o[2],...o[1]]:[...o[1],...o[2]])}function De(i,t,e,n,s,r,o){Ys(i,[t,e,n],r,o),Ys(i,[t,n,s],r,o)}const Zn=[0,1,0],Iv=[0,-1,0];function tu(i,[t,e,n],[s,r,o],a,c){const l=Math.cos(a),h=Math.sin(a),u=(f,p,v)=>[t+f*s*l-p*o*h,e+v*r,n+f*s*h+p*o*l],d=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];d.forEach(([f,p],v)=>{const[m,g]=d[(v+1)%4],M=u((f+m)/2,(p+g)/2,0);De(i,u(f,p,0),u(m,g,0),u(m,g,1),u(f,p,1),c,[M[0]-t,0,M[2]-n])}),De(i,u(-.5,-.5,1),u(.5,-.5,1),u(.5,.5,1),u(-.5,.5,1),c,Zn)}const Eo=4.8;function eu([i,t],[e,n]){const s=Math.hypot(e,n);return s<.001?[i/Eo,t/Eo]:[(i*n-t*e)/s/Eo,(i*e+t*n)/s*Math.hypot(1,s)/Eo]}function Dv(i,t,e){const n=(Math.sign(Cr(i))||1)*(t?-1:1);return i.map((s,r)=>{const o=i[(r+1)%i.length],a=Math.hypot(o[0]-s[0],o[1]-s[1])||1;return{a:s,b:o,normal:[(o[1]-s[1])/a*n,-(o[0]-s[0])/a*n],shared:!t&&e.includes(r)}})}function Uv(i,t,e,n,s,r,o){const a=n-r/e,c=n+r/e,l=.78,h=(d,f,p,v,m)=>De(i,t(d,p,l),t(f,p,l),t(f,v,l),t(d,v,l),m,o);De(i,t(a,s,.02),t(c,s,.02),t(c,s,l),t(a,s,l),ia,Zn),h(a,c,s-.13,s,ia),h(a,c,s+.86,s+.93,js);for(const d of[a,c])De(i,t(d,s+.86,0),t(d,s+.86,l),t(d,s+.93,l),t(d,s+.93,0),js,[(d===c?1:-1)*-o[2],0,(d===c?1:-1)*o[0]]);const u=Math.max(3,Math.round(r*2/.42));for(let d=0;d<=u;d++){const f=a+(c-a)*d/u;h(f-.018/e,f+.018/e,s,s+.88,js)}}function Nv(i,t,e,n=!1,s=gn){const r=new Map;for(const h of t){if(h.ring.length<3||Math.abs(Cr(h.ring))<3||h.h<2)continue;const u=qo(h.id),d=h.y===void 0?u:qo(h.id.split(":")[0]),[f,p]=h.ring[0],v=Math.floor(f/250)+32*Math.floor(p/250);r.has(v)||r.set(v,{walls:bo(),roofs:bo(),eaves:bo(),details:bo()});const{walls:m,roofs:g,eaves:M,details:x}=r.get(v),{bottom:_,eave:w,kind:E,planes:C}=yf(h,e),D=h.holes??[],T=Math.abs(f)<(n?195:378)&&Math.abs(p)<495,y=Y=>Y[Math.floor(d()*Y.length)].clone(),O=y(h.modern||d()<.13?Mv:xv).multiplyScalar(.93+d()*.12),R=y(E==="flat"?bv:d()<(h.modern?.4:.1)?Sv:yv).multiplyScalar(.93+d()*.12),N=O.clone().lerp(Rv,.72),H=y(Cv),z=y(Ev),b=3.15+d()*.35,A=E==="flat"?.8:0,I=Math.floor(u()*8),L=R.clone().lerp(Tv,.62),U=Ul(h.ring,D,C);for(const{plane:Y,triangle:st}of U){const ht=st.map(ft=>[ft[0],w+je(Y,ft),ft[1]]);s===ln&&E==="flat"?Ys(x,ht,R,Zn):Ys(g,ht,R,Zn,st.map(ft=>eu(ft,Y)));for(let ft=0;ft<C.indexOf(Y);ft++){const j=ot=>Math.abs(je(C[ft],ot)-je(Y,ot))<1e-4,nt=st.filter(j);if(nt.length!==2)continue;const[St,it]=nt,et=it[0]-St[0],ut=it[1]-St[1],xt=Math.hypot(et,ut);if(xt<1.6)continue;const F=([ot,J],rt)=>{const dt=[ot-ut/xt*rt,J+et/xt*rt];return[dt[0],w+xs(C,dt)+(rt?.022:.115),dt[1]]};for(const ot of[-.135,.135])De(x,F(St,0),F(it,0),F(it,ot),F(St,ot),L,Zn)}}const V=qo(h.id+":fixtures");if(E!=="flat"&&T&&V()<.37)for(const{plane:Y,triangle:[st,ht,ft]}of U){const j=Ei(st,ht),nt=Ei(ht,ft),St=Ei(ft,st),it=j+nt+St;if(!(Math.abs((ht[0]-st[0])*(ft[1]-st[1])-(ht[1]-st[1])*(ft[0]-st[0]))/it>.89))continue;const ut=X=>(st[X]*nt+ht[X]*St+ft[X]*j)/it,xt=ut(0),F=ut(1),ot=Math.atan2(Y[1],Y[0]),J=Math.cos(ot),rt=Math.sin(ot),dt=(X,at,B,K)=>{const $=(P,S)=>{const G=[xt+J*S-rt*P,F+rt*S+J*P];return[G[0],w+je(Y,G)+B,G[1]]};De(x,$(-X,-at),$(X,-at),$(X,at),$(-X,at),K,Zn)};dt(.51,.66,.055,js),dt(.44,.59,.085,Av),dt(.026,.59,.106,js);break}for(const[Y,st]of[[h.ring,!1],...D.map(ht=>[ht,!0])]){const ht=Dv(Y,st,h.party??[]);ht.forEach(({a:ft,b:j,normal:nt,shared:St},it)=>{const et=Math.hypot(j[0]-ft[0],j[1]-ft[1]);if(et<.02)return;const ut=[nt[0],0,nt[1]],xt=$=>[ft[0]+(j[0]-ft[0])*$,ft[1]+(j[1]-ft[1])*$],F=($,P,S=0)=>{const[G,Q]=xt($);return[G+nt[0]*S,P,Q+nt[1]*S]},ot=Mf(ft,j,C),J=ot.map($=>w+xs(C,xt($))+A),rt=Math.min(...J),dt=St||et<2;for(let $=1;$<ot.length;$++)Math.max(J[$-1],J[$])<rt+.02||De(x,F(ot[$-1],rt),F(ot[$],rt),F(ot[$],J[$]),F(ot[$-1],J[$-1]),St?N:O,ut);if(dt)De(x,F(0,_),F(1,_),F(1,rt),F(0,rt),St?N:O,ut);else{const $=Math.max(1,Math.round(et/(h.modern?3.9:3.3))),P=Math.floor(u()*8),S=Math.min(e(...ft),e(...j),e(...xt(.5)))-1.2,G=(tt,q)=>[(P+tt*$)/8,1-(I+(rt-A-q)/b)/8],Q=[[0,S],[1,S],[1,rt],[0,rt]];for(const tt of[[0,1,2],[0,2,3]]){Ys(m,tt.map(q=>F(...Q[q])),O,ut,tt.map(q=>G(...Q[q])));for(let q=1;q<=3;q++)if(m.positions.at(-3*q+1)<rt-.01)for(let pt=1;pt<=3;pt++)m.colors[m.colors.length-3*q+3-pt]*=.76}if(s===ln&&et>=6&&!st&&h.h>=8){const tt=Math.floor((rt-A-S)/b),q=et>12&&u()<.74,pt=u()<.42?js:H;for(let mt=1;mt<tt;mt++){const _t=rt-A-b*mt+.22;if(!(!q||_t<S+3.6))for(let Et=0;Et<$;Et+=4){const Mt=(Et+.06)/$,bt=(Math.min($,Et+3)-.06)/$;if(!(bt-Mt<.07)&&(De(x,F(Mt,_t),F(bt,_t),F(bt,_t,1.08),F(Mt,_t,1.08),ia,Zn),De(x,F(Mt,_t-.18,1.08),F(bt,_t-.18,1.08),F(bt,_t,1.08),F(Mt,_t,1.08),$a[0],ut),De(x,F(Mt,_t,1.06),F(bt,_t,1.06),F(bt,_t+.84,1.06),F(Mt,_t+.84,1.06),pt,ut),V()<.16)){const Nt=So[Math.floor(V()*So.length)];De(x,F(Mt,_t+2.67),F(bt,_t+2.67),F(bt,_t+2.13,1.2),F(Mt,_t+2.13,1.2),Nt,Zn)}}}}if(T&&!st){const tt=(Math.floor(u()*$)+.5)/$,q=Math.min(.75,et/$*.3)/et,pt=e(...xt(tt))-.3,mt=q+.14/et;if(De(x,F(tt-mt,pt,.04),F(tt+mt,pt,.04),F(tt+mt,pt+2.91,.04),F(tt-mt,pt+2.91,.04),ia,ut),De(x,F(tt-q,pt,.08),F(tt+q,pt,.08),F(tt+q,pt+2.75,.08),F(tt-q,pt+2.75,.08),u()<.5?wv:z,ut),et>2.6)for(let _t=0;_t<9;_t++){const Et=rt-A-(_t+1)*b+b*.1;if(Et<pt+2.9)break;for(let Mt=0;Mt<$;Mt++){if(!gf((P+Mt)%8,(I+_t)%8)||u()<.22)continue;const bt=(Mt+.5)/$,Nt=Math.min(.59,et/$*.22)/et,Ut=Et+.14,yt=Et+b*.67;if(u()<.72){const Ft=$a[Math.floor(d()*$a.length)].clone().multiplyScalar(.92+d()*.12);De(x,F(bt-Nt-.035/et,yt,.06),F(bt+Nt+.035/et,yt,.06),F(bt+Nt+.035/et,yt+.075,.06),F(bt-Nt-.035/et,yt+.075,.06),Ft,ut),De(x,F(bt-Nt-.05/et,Ut-.035,.13),F(bt+Nt+.05/et,Ut-.035,.13),F(bt+Nt+.05/et,Ut+.04,.13),F(bt-Nt-.05/et,Ut+.04,.13),Ft,ut)}if(Uv(x,F,et,(Mt+.5)/$,Et,Math.min(.95,et/$*.42),ut),V()<.13){const Ft=So[Math.floor(V()*So.length)],Z=bt-Nt*1.48,At=bt+Nt*1.48,Lt=F(Z,yt-.33,.96),kt=F(At,yt-.33,.96);De(x,F(Z,yt+.21),F(At,yt+.21),kt,Lt,Ft,Zn),De(x,Lt,kt,F(At,yt-.48,.96),F(Z,yt-.48,.96),Ft,ut)}}}u()<.35&&De(x,F(.12/et,S,.1),F(.24/et,S,.1),F(.24/et,rt,.1),F(.12/et,rt,.1),H,ut)}}if(St||E==="flat")return;const X=st?.25:.42,at=($,P)=>{const S=1+nt[0]*P.normal[0]+nt[1]*P.normal[1],G=P.shared||S<.45?[nt[0],nt[1]]:[(nt[0]+P.normal[0])/S,(nt[1]+P.normal[1])/S];return[$[0]+G[0]*X,$[1]+G[1]*X]},B=ot.map(xt),K=B.map(([$,P])=>[$+nt[0]*X,P+nt[1]*X]);K[0]=at(ft,ht[(it+ht.length-1)%ht.length]),K[K.length-1]=at(j,ht[(it+1)%ht.length]);for(let $=1;$<ot.length;$++){const P=_v(C,xt((ot[$-1]+ot[$])/2)),S=.03,G=(tt,q=0)=>[tt[0],w+je(P,tt)+S-q,tt[1]],Q=[B[$-1],B[$],K[$],K[$-1]];for(const tt of[[0,1,2],[0,2,3]])Ys(M,tt.map(q=>G(Q[q])),R,Zn,tt.map(q=>eu(Q[q],P)));De(x,G(K[$-1]),G(K[$]),G(K[$],.17),G(K[$-1],.17),H,ut),De(x,G(K[$-1],.17),G(K[$],.17),G(B[$],.17),G(B[$-1],.17),H,Iv)}})}if(E!=="flat"&&Math.abs(Cr(h.ring))>55&&u()<.5){const Y=U.find(({triangle:j})=>Math.abs(Cr(j))>6);if(!Y)continue;const st=Y.triangle.reduce((j,nt)=>j+nt[0],0)/3,ht=Y.triangle.reduce((j,nt)=>j+nt[1],0)/3,ft=xs(C,[st,ht]);if(ft>.5){const j=Math.atan2(C[0][1],C[0][0]);tu(x,[st,w+ft-.3,ht],[.55,1.05,.42],j,O),tu(x,[st,w+ft+.75,ht],[.7,.12,.56],j,R)}}}const o=(h,u)=>kn(new Gn({vertexColors:!0,side:en,map:h}),u),a=o(Es(s===ln?"modern":"plaster"),"plaster"),c=o(Es("roof"),"tiles"),l=o(null,"plaster");for(const{walls:h,roofs:u,eaves:d,details:f}of r.values()){const p=u.positions.length/3;for(const v of["positions","colors","uv"])for(const m of d[v])u[v].push(m);for(const[v,m,g]of[["Facciate",h,a],["Tetti",u,c],["Dettagli",f,l]]){if(!m.positions.length)continue;const M=new ye;M.setAttribute("position",new $t(m.positions,3)),M.setAttribute("color",new $t(m.colors,3)),m.uv.length&&M.setAttribute("uv",new $t(m.uv,2)),M.computeVertexNormals(),v==="Tetti"&&(M.userData.covered=p);const x=new Pe(M,g);x.name=v,x.castShadow=!0,x.receiveShadow=!0,i.add(x)}}}const Fv=()=>({positions:[],colors:[],indices:[]});function Fn(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function Mi(i,t,e){const n=Fn(i,t[0],e),s=Fn(i,t[1],e),r=Fn(i,t[2],e),o=Fn(i,t[3],e);i.indices.push(n,s,o,s,r,o)}function Un(i,t,e,n,s,r){const o=new W(...t),c=new W(...e).sub(o),l=c.length();if(l<.001)return;c.normalize();let h=new W(-c.z,0,c.x);h.lengthSq()<1e-8&&h.set(0,0,1),h.normalize();const u=h.clone().cross(c).normalize(),d=o.addScaledVector(c,l*.5),f=c.multiplyScalar(l*.5),p=u.multiplyScalar(s*.5),v=h.multiplyScalar(n*.5),m=[];for(const[M,x,_]of[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])m.push([d.x+M*f.x+x*p.x+_*v.x,d.y+M*f.y+x*p.y+_*v.y,d.z+M*f.z+x*p.z+_*v.z]);const g=i.positions.length/3;for(const M of m)Fn(i,M,r);for(const M of[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){const[x,_,w,E]=M.map(C=>g+C);i.indices.push(x,_,E,_,w,E)}}function Ov(i){const t=new ye;return t.setAttribute("position",new $t(i.positions,3)),t.setAttribute("color",new $t(i.colors,3)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Pr(i){const t=[0];for(let n=1;n<i.length;n++)t.push(t[n-1]+Ei(i[n-1],i[n]));const e=t.at(-1)??0;return{length:e,at(n,s=0){n=Math.max(0,Math.min(e,n));let r=1;for(;r<t.length-1&&t[r]<n;)r++;const o=Math.max(1,r),a=i[o-1],c=i[o],l=Math.max(.001,t[o]-t[o-1]),h=(n-t[o-1])/l,u=(c[0]-a[0])/l,d=(c[1]-a[1])/l;return{x:a[0]+(c[0]-a[0])*h-d*s,z:a[1]+(c[1]-a[1])*h+u*s,tx:u,tz:d}}}}function Sf(i,t,e,n=0){const s=Array.from({length:21},(c,l)=>l/20-.5),r=c=>Math.max(...s.map(l=>{const h=i.at(c,l*n);return t(h.x,h.z)})),o=r(0)+.3,a=r(i.length)+.3;return c=>Math.max(o+(a-o)*c/i.length,r(c)+.3)}function re(i,t,e,n){const s=i.at(t,e);return[s.x,n,s.z]}function bf(i,t,e,n,s,r,o=.68){const a=Sf(t,e,n,s),c=Math.ceil(t.length/1);for(let l=0;l<c;l++){const h=t.length*l/c,u=t.length*(l+1)/c,d=re(t,h,-s/2,a(h)),f=re(t,h,s/2,a(h)),p=re(t,u,-s/2,a(u)),v=re(t,u,s/2,a(u)),m=[d[0],d[1]-o,d[2]],g=[f[0],f[1]-o,f[2]],M=[p[0],p[1]-o,p[2]],x=[v[0],v[1]-o,v[2]];Mi(i,[d,f,v,p],r),Mi(i,[d,p,M,m],r),Mi(i,[v,f,g,x],r),Mi(i,[m,M,x,g],r)}return a}function Ef(i,t,e,n,s,r,o,a,c=16){const l=t.at(e),h=[],u=[];let d=0;for(let g=0;g<c;g++){const M=2*Math.PI*g/c,x=Math.cos(M)*r,_=Math.sin(M)*o,w=l.x+l.tx*x-l.tz*_,E=l.z+l.tz*x+l.tx*_,C=n(w,E);h.push([w,C,E]),u.push([w,s,E]),d+=C}d/=c,s=Math.max(s,...h.map(g=>g[1]))+.12;const f=[l.x,d,l.z],p=[l.x,s,l.z],v=a.clone().multiplyScalar(1.055),m=a.clone().multiplyScalar(.9);for(let g=0;g<c;g++){const M=(g+1)%c,x=g%3===0?v:g%4===0?m:a;Mi(i,[h[g],h[M],u[M],u[g]],x);const _=Fn(i,f,a),w=Fn(i,h[g],a),E=Fn(i,h[M],a);i.indices.push(_,w,E);const C=Fn(i,p,v),D=Fn(i,u[g],v),T=Fn(i,u[M],v);i.indices.push(C,T,D)}return s}function zv(i,t){const e=Math.max(2,Math.ceil(i.length/5)),n=[],s=[];for(let r=0;r<=e;r++){const o=i.at(i.length*r/e,-t);n.push([o.x,o.z]);const a=i.at(i.length*r/e,t);s.push([a.x,a.z])}return[...n,...s.reverse()]}function wf(i,t,e,n,s,r){let o=-1/0;const a=Sf(i,t,e,n),c=Math.ceil(i.length/.5);for(let l=0;l<=c;l++)o=Math.max(o,a(i.length*l/c));return{ring:zv(i,s/2+.65),top:o+r}}function Bv(i,t,e,n){const s=Pr(t),r=Math.max(4.1,e+1),o=bf(i,s,n,t,r,new zt("#66584b")),a=new zt("#b5b0a6"),c=new zt("#7b5442"),l=[new zt("#8d7263"),new zt("#a09283"),new zt("#774f3e")],h=new zt("#645142"),u=new zt("#3f4444"),d=new zt("#aaa69a"),f=r/2-.18,p=s.length;for(let _=0;_<p;_+=.72){const w=o(_)+.13;Un(i,re(s,_,-f,w),re(s,_,f,w),.14,.12,h)}for(const _ of[-.71,.71])Un(i,re(s,0,_,o(0)+.23),re(s,p,_,o(p)+.23),.12,.22,u);const v=Math.round(p/1.7),m=p/v,g=2.2,M=-.62,x=1.72;for(const _ of[-g,g])for(let w=0;w<=v;w++){const E=w*m,C=E+m,D=o(E),T=o(C);(w%5===0||w===v)&&Un(i,re(s,E,_,D+M),re(s,E,_,D+x),.2,.3,a),w!==v&&(Un(i,re(s,E,_,D+M),re(s,C,_,T+M),.32,.26,c),Un(i,re(s,E,_,D+x),re(s,C,_,T+x),.34,.36,a),Un(i,re(s,E,_,D+M),re(s,C,_,T+x),.08,.15,l[w%3]),Un(i,re(s,E,_,D+x),re(s,C,_,T+M),.08,.15,l[(w+1)%3]))}for(const _ of[s.length/3,2*s.length/3]){const w=o(_)-.58;Ef(i,s,_,n,w,3,2.25,d,20),Un(i,re(s,_,-2.35,w+.03),re(s,_,2.35,w+.03),4.8,.32,new zt("#969187"))}return wf(s,n,t,r,r,x+.4)}function nu(i,t,e,n,s){const r=Pr(t),o=bf(i,r,n,t,e,new zt("#9c988e")),a=new zt("#b9b1a2"),c=new zt("#cec4b3"),l=new zt("#918a7f"),h=.68,u=e*.48,d=[];for(let f=0;f<=s;f++){const p=r.length*f/s;if(f===0||f===s)d.push(o(p)-.78);else{const v=Ef(i,r,p,n,o(p)-1,Math.min(3.1,r.length/s*.13),e*.38+.25,a,18);d.push(v-.82)}}for(let f=0;f<s;f++){const p=r.length*f/s,v=r.length*(f+1)/s,m=Math.ceil((v-p)/1.9),g=d[f],M=d[f+1];let _=Math.min(3.7,(v-p)*.12);for(const C of[.2,.35,.5,.65,.8]){const D=p+(v-p)*C,T=g+(M-g)*C,y=Math.sin(Math.PI*C);_=Math.min(_,(o(D)-1.15-T)/y)}_=Math.max(.35,_);const w=C=>g+(M-g)*(C-p)/(v-p)+_*Math.sin(Math.PI*(C-p)/(v-p)),E=C=>w(C)+1;for(let C=0;C<m;C++){const D=p+(v-p)*C/m,T=p+(v-p)*(C+1)/m;for(const I of[-1,1]){const L=I*u,U=re(r,D,L,w(D)),V=re(r,T,L,w(T)),Y=re(r,D,L,E(D)),st=re(r,T,L,E(T)),ht=re(r,D,L,o(D)-h),ft=re(r,T,L,o(T)-h);Mi(i,[U,V,st,Y],C%4===0?c:a),o(D)-h>E(D)+.03&&o(T)-h>E(T)+.03&&Mi(i,[Y,st,ft,ht],C%3===0?l:a)}const y=re(r,D,-u,E(D)),O=re(r,D,u,E(D)),R=re(r,T,-u,E(T)),N=re(r,T,u,E(T)),H=re(r,D,-u,w(D)),z=re(r,D,u,w(D)),b=re(r,T,-u,w(T)),A=re(r,T,u,w(T));Mi(i,[y,O,N,R],c),Mi(i,[b,A,z,H],l)}}for(const f of[-1,1]){const p=f*(e/2-.22),v=m=>o(m)+.72;Un(i,re(r,0,p,o(0)+.24),re(r,r.length,p,o(r.length)+.24),.45,.42,l),Un(i,re(r,0,p,v(0)),re(r,r.length,p,v(r.length)),.34,.32,c);for(let m=0;m<=r.length;m+=3.8){const g=o(m);Un(i,re(r,m,p,g+.32),re(r,m,p,g+.72),.3,.55,a)}}return wf(r,n,t,e,e,1.35)}function kv(i,t,e,n,s,r,o){const a=e[0],c=e[e.length-1],l=Ei(a,c);if(l<3)return;const h=s==="narrow_gauge"||s==="rail",u=(c[0]-a[0])/l,d=(c[1]-a[1])/l,f=(y,O)=>[a[0]+y*u-O*d,a[1]+y*d+O*u];let p=Math.max(o(...a),o(...c))+.35;for(let y=1;y<l;y+=1.8)for(const O of[-1,0,1])p=Math.max(p,o(...f(y,O*n*.5))+.28);const v=s==="motorway";v&&(p=Math.max(p,o(...f(l/2,0))+7));const m=v?1:Math.max(1,Math.round(l/29)),g=l/m,M=(y,O,R)=>{const[N,H]=f(y,O);return[N,p+R,H]};function x(y,O,R,N,H){const z=new W(...y),b=new W(...O),A=b.clone().sub(z),I=A.length();if(I<.001)return;A.normalize();const L=Math.abs(A.y)>.999?new W(0,0,1):A.clone().cross(new W(0,1,0)).normalize(),U=L.clone().cross(A),V=new Ht().makeBasis(A.multiplyScalar(I),U.multiplyScalar(N),L.multiplyScalar(R));V.setPosition(z.lerp(b,.5)),i.push([V,H])}const _=(y,O,R,N,H,z,b)=>x(M(y,R,N),M(O,R,N),H,z,b),w=(y,O,R,N,H,z,b)=>_(y-z/2,y+z/2,O,(R+N)/2,H,N-R,b),E=10260609,C=12891293,D=5261890,T=8932145;_(0,l,0,-.55,n,1.05,h?D:E),_(0,l,0,0,n-.2,.09,h?6311488:8486521);for(let y=0;y<=m;y++){const O=y*g,R=Math.min(o(...f(O,0)),o(...f(O,-n*.5)),o(...f(O,n*.5)))-p-3;if(w(O,0,R,-.9,n*.87,2,E),w(O,0,-1.7,-.85,n+1,3.3,C),!(y===m||h||v||g<13))for(const N of[-1,1])for(let H=0;H<12;H++){const z=b=>M(O+g*b/12,N*n*.385,-1.15-3*(2*b/12-1)**2);x(z(H),z(H+1),1.1,.94,C)}}for(const y of[-1,1])if(h)_(0,l,y*.475,.17,.1,.17,3156518),_(0,l,y*n*.47,.49,.11,.15,T);else{const O=y*(n/2-.16),R=n>6?1.18:.43;_(0,l,y*(n-R)/2,.115,R,.23,C),_(0,l,y*n/2,-.55,.25,.49,C);for(const N of[.65,1.21])_(0,l,O,N,.1,.1,D);for(let N=0;N<l;N+=2.2)w(N,O,.2,1.26,.105,.115,D);if(n>7&&!v)for(let N=6;N<l-3;N+=20)w(N,O,.18,4.8,.135,.145,D),w(N,O,.19,1.14,.28,.28,D),x(M(N,O,4.74),M(N,O-y*.8,5.15),.13,.14,D),w(N,O-y*.81,4.93,5.19,.51,.5,16245943),w(N,O-y*.81,5.19,5.28,.6,.55,D)}if(h)for(let y=.5;y<l;y+=.9)x(M(y,-.9,.09),M(y,.9,.09),.2,.11,10255711);else if(n>=7)for(let y=2;y<l-3;y+=6)_(y,y+3,0,.056,.14,.026,15194296);for(const y of[-1,1]){const O=y<0?0:l,R=Math.min(28,Math.max(3,(p-(y<0?o(...a):o(...c)))*2.3)),[N,H]=f(O+y*R,0),z=o(N,H)-p;x(M(O,0,-.37),M(O+y*R,0,z-.33),n,.76,h?D:9538434),t.push({ring:[f(O,-n/2),f(O,n/2),f(O+y*R,n/2),f(O+y*R,-n/2)],top:p+Math.max(0,z)})}t.push({ring:[f(0,-n/2-.5),f(0,n/2+.5),f(l,n/2+.5),f(l,-n/2-.5)],top:p+1.28})}function Vv(i,t,e){const n=[],s=[],r=Fv();for(const{p:o,w:a,kind:c,id:l}of t)if(!(o.length<2))if(l===112628063){if(Pr(o).length<3)continue;s.push(Bv(r,o,a,e))}else if(l===36913600){if(Pr(o).length<3)continue;s.push(nu(r,o,a,e,4))}else if(l===120661967){if(Pr(o).length<3)continue;s.push(nu(r,o,a,e,2))}else kv(n,s,o,a,c,l,e);if(r.indices.length){const o=new Pe(Ov(r),kn(new Gn({vertexColors:!0,side:en}),"plaster"));o.castShadow=o.receiveShadow=!0,i.add(o)}if(n.length){const o=new El(new Re,new Gn,n.length),a=new zt;n.forEach(([c,l],h)=>{o.setMatrixAt(h,c),o.setColorAt(h,a.setHex(l))}),o.castShadow=o.receiveShadow=!0,i.add(o)}return s}const Hv=()=>({positions:[],colors:[],indices:[],uv:[]});function Gv(i){let t=(i^2654435769)>>>0;return()=>(t=Math.imul(t^t>>>16,569420461),t=Math.imul(t^t>>>15,1935289751),t^=t>>>15,(t>>>0)/4294967296)}function Wv(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return Math.abs(t)*.5}function Mr(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function Xv(i,t,e){const n=Mr(i,t[0],e),s=Mr(i,t[1],e),r=Mr(i,t[2],e),o=Mr(i,t[3],e);i.indices.push(n,s,o,s,r,o)}const iu=["#ebe6dc","#e2dbcd","#f0ece4","#d9d3c7","#efe6d2","#d6d5d0","#e6cfae","#e3c39a","#dfb9a0","#eadcc6","#cfcac0","#f3efe8","#d9c2a0","#ead6a8","#cf9f82","#e4ddd0","#dedbd4","#c9b7a2"].map(i=>new zt(i)),qv=["#b9b7b1","#c9c7c1","#d8d6d0","#c4bcae","#aaa9a5","#dcdad6","#cfc6b8"].map(i=>new zt(i)),Yv=["#b8755a","#c08469","#a96c55","#c79378","#b98a73"].map(i=>new zt(i));function $v(i,t,e,n,s){const r=t.map(([p,v])=>n(p,v));if(r.some(p=>!Number.isFinite(p)))return;const o=Math.max(4,Math.min(38,e)),a=r.reduce((p,v)=>p+v,0)/r.length+o,c=iu[Math.floor(s()*iu.length)].clone().multiplyScalar(.94+s()*.12),l=s()<(e<14?.62:.3)?Yv:qv,h=l[Math.floor(s()*l.length)].clone().multiplyScalar(.63+s()*.32),u=Math.min(...r)-1.4;for(let p=0;p<t.length;p++){const v=t[p],m=t[(p+1)%t.length],g=m[0]-v[0],M=m[1]-v[1],x=Math.hypot(g,M);if(x<.2)continue;Xv(i,[[v[0],u,v[1]],[m[0],u,m[1]],[m[0],a,m[1]],[v[0],a,v[1]]],c);for(let E=i.colors.length-12;E<i.colors.length-6;E++)i.colors[E]*=.52;const _=x>2?Math.max(1,Math.round(x/3.5))/8:0,w=Math.max(1,Math.round((a-u)/3.35))/8;i.uv.push(0,0,_,0,_,w,0,w)}const d=t.map(([p,v])=>new Tt(p,v)),f=i.positions.length/3;for(const[p,v]of t)Mr(i,[p,a,v],h),i.uv.push(0,0);for(const p of nn.triangulateShape(d,[]))i.indices.push(f+p[0],f+p[1],f+p[2])}function Kv(i){const t=new ye;return t.setAttribute("position",new $t(i.positions,3)),t.setAttribute("color",new $t(i.colors,3)),t.setAttribute("uv",new $t(i.uv,2)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Zv(i,t,e,n=gn){const s=new Map;for(let o=0;o<t.length;o++){const[a,c]=t[o];if(a.length<3||!Number.isFinite(c)||c<3)continue;const l=a.length>3&&a[0][0]===a.at(-1)[0]&&a[0][1]===a.at(-1)[1]?a.slice(0,-1):a;if(l.length<3||Wv(l)<4)continue;const h=l.reduce((p,v)=>p+v[0],0)/l.length,u=l.reduce((p,v)=>p+v[1],0)/l.length;if(Math.hypot(h-n.x,u-n.z)>3200)continue;const d=`${Math.floor(h/1e3)},${Math.floor(u/1e3)}`;let f=s.get(d);f||s.set(d,f=Hv()),$v(f,l,c,e,Gv(o+1))}const r=kn(new Gn({vertexColors:!0,map:Es("modern"),side:en}),"plaster");for(const o of s.values()){if(!o.indices.length)continue;const a=new Pe(Kv(o),r);a.castShadow=!1,a.receiveShadow=!0,i.add(a)}}const Ka=47.86*bs,su=246*bs,yr=new W(Math.sin(su)*Math.cos(Ka),Math.sin(Ka),-Math.cos(su)*Math.cos(Ka));function jv(i,t,e,n=gn){const s=new d0(16772046,3.98),r=Math.max(685,n.width/2+150),o=Math.max(1100,r*1.35);s.target.position.set(n.x,276,n.z),s.position.copy(s.target.position).addScaledVector(yr,o),s.castShadow=!0;const a=t?1536:4096;s.shadow.mapSize.set(a,a);const c=Math.max(650,r-35);Object.assign(s.shadow.camera,{near:40,far:o*2,left:-r,right:r,top:c,bottom:-c}),s.shadow.camera.updateProjectionMatrix(),s.shadow.normalBias=t?.38:.19,s.shadow.bias=-47e-6,i.add(s,s.target,new h0(12836605,15912109,1.19)),e.wrapS=Ti,e.colorSpace=Xe;const l=.59509+.5-Math.atan2(yr.z,yr.x)/(2*Math.PI),h=new Pe(new qi(9400,96,48),new ii({side:hn,depthWrite:!1,uniforms:{clouds:{value:e},offset:{value:l},sun:{value:yr}},vertexShader:`
      varying vec3 ray;
      varying vec2 coord;
      uniform float offset;
      void main(){
        ray=position;
        coord=vec2(offset-uv.x,2.*uv.y-1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D clouds;
      uniform vec3 sun;
      varying vec3 ray;
      varying vec2 coord;
      void main(){
        vec3 d=normalize(ray);
        float beam=max(0.,dot(d,sun));
        vec3 col=texture2D(clouds,coord).rgb;
        col*=vec3(.85,1.02,1.06);
        col+=vec3(1.,.87,.63)*(.35*pow(beam,26.)+1.4*pow(beam,550.));
        col=mix(vec3(.54,.66,.76),col,smoothstep(-.012,.105,d.y));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));return h.renderOrder=-5,h.frustumCulled=!1,i.add(h),h}const Jv=`
  uniform sampler2D frame, depths;
  uniform vec2 inverseLens, clip, pixel;
  uniform mat4 viewToWorld;
  uniform vec3 sun;
  uniform float seconds;

  float viewDepth(vec2 uv) {
    float z=texture2D(depths,uv).r;
    return clip.x/(1.-z+z*clip.x/clip.y);
  }
  vec3 pointAt(vec2 uv) {
    return vec3((2.*uv-1.)*inverseLens,-1.)*viewDepth(uv);
  }
  vec3 slope(vec2 uv,vec2 stepUV,vec3 p) {
    vec3 a=p-pointAt(uv-stepUV), b=pointAt(uv+stepUV)-p;
    return abs(a.z)<abs(b.z)?a:b;
  }

  // Reconstruct from the nearer neighbour on each axis to keep silhouettes sharp.
  float occlusion(vec2 uv,vec3 p,float jitter) {
    vec3 dx=slope(uv,vec2(pixel.x,0.),p), dy=slope(uv,vec2(0.,pixel.y),p);
    vec3 n=normalize(cross(dx,dy));
    float metres=-2.*p.z*inverseLens.y*pixel.y;
    float radius=clamp(7.5/metres,3.,56.);
    float a=6.2831853*jitter;
    vec2 dir=vec2(cos(a),sin(a));
    float sum=0.;
    for(int i=0;i<TAPS;i++){
      float t=(float(i)+.5)/float(TAPS);
      vec2 at=uv+round(dir*(1.+radius*t*t))*pixel;
      vec3 v=pointAt(at)-p;
      float d2=max(dot(v,v),.00001);
      float facing=max(0.,(dot(n,v)-.025*metres)*inversesqrt(d2)-.075);
      sum+=facing*max(0.,1.-d2/196.);
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return exp(-3.65*sum/float(TAPS));
  }

  vec3 expose(vec3 rgb) {
    vec3 light=max(vec3(0.),rgb-.005);
    vec3 shoulder=max(light-.55,0.);
    return min(light,vec3(.55))+.45*shoulder/(shoulder+.45);
  }

  vec3 reflection(vec3 p,vec3 ray,vec3 original) {
    vec2 xz=(viewToWorld*vec4(p,1.)).xz;
    float t=seconds*2.7;
    vec2 ripples=sin(xz*4.2+xz.yx*6.3+t)+.65*sin(xz*12.-xz.yx*4.7-t*1.6)+.52*sin(xz*28.+t);
    vec3 up=normalize(vec3(.016*ripples.x,1.,.018*ripples.y));
    vec3 bounce=reflect(ray,up)*mat3(viewToWorld);
    float fresnel=.18+.69*pow(1.-clamp(-dot(ray,up),0.,1.),2.);
    for (int i=1;i<=28;i++) {
      float travel=float(i)*(.41+.113*float(i));
      vec3 q=p+travel*bounce;
      if(q.z>=-.4) break;
      vec2 uv=.5-.5*q.xy/(q.z*inverseLens);
      vec2 edge=min(uv,1.-uv);
      float border=min(edge.x,edge.y);
      if(border<0.) break;
      float gap=-q.z-viewDepth(uv);
      if(gap>0. && gap<2.8+.15*travel) {
        vec4 hit=texture2D(frame,uv);
        if(hit.a<.96) continue;
        float weight=smoothstep(0.,.065,border)*(1.-smoothstep(54.,99.,travel));
        return mix(original,hit.rgb,weight*fresnel);
      }
    }
    return original;
  }

  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec4 sampleColor=texture2D(frame,uv);
    vec3 rgb=sampleColor.rgb;
    vec3 p=pointAt(uv);
    float d=length(p);
    vec3 dir=mat3(viewToWorld)*normalize(p);
    #ifdef REFLECTIONS
      vec3 avg=texture2D(frame,uv+vec2(pixel.x,0.)).rgb+texture2D(frame,uv-vec2(pixel.x,0.)).rgb;
      avg+=texture2D(frame,uv+vec2(0.,pixel.y)).rgb+texture2D(frame,uv-vec2(0.,pixel.y)).rgb;
      rgb+=clamp((rgb-.25*avg)*.46,-.20*rgb,vec3(.036));
      if(sampleColor.a<.99 && d<350.) {
        float water=(1.-sampleColor.a)*(1.-smoothstep(145.,350.,d))*(1.-smoothstep(.32,.68,rgb.g));
        rgb=mix(rgb,reflection(p,dir,rgb),water);
      }
    #endif
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(d<1200.) {
      float ao=occlusion(uv,p,grain);
      rgb*=mix(vec3(ao,ao,ao*.95+.05),vec3(1.),smoothstep(600.,1200.,d));
    }
    if(d<clip.y) {
      float glare=pow(max(0.,dot(dir,sun)),6.);
      float mist=1.-exp(-d*(.000125+.000000062*d));
      vec3 air=mix(vec3(.21,.335,.47),vec3(.54,.66,.76),smoothstep(1300.,5900.,d));
      air+=vec3(.4,.26,.12)*glare;
      rgb=mix(rgb,air,mist);
    }
    rgb=mix(vec3(dot(rgb,vec3(.2126,.7152,.0722))),rgb,1.08);
    rgb*=1.08-.21*dot(uv-.5,uv-.5);
    gl_FragColor=vec4(expose(rgb),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain-.5)/255.;
  }
`;function Qv(i,t,e,n){const s=!e&&i.extensions.has("EXT_color_buffer_float"),r=i.getContext(),o=r.getInternalformatParameter(r.RENDERBUFFER,s?r.RGBA16F:r.SRGB8_ALPHA8,r.SAMPLES),a=new $i(1,1,{type:s?sr:Vn,colorSpace:s?ys:Xe,depthTexture:new Tl(1,1),samples:e?0:Math.max(0,...o.filter(f=>f<=4))}),c=new Tt,l=new Tt,h=new ii({depthWrite:!1,depthTest:!1,uniforms:{frame:{value:a.texture},depths:{value:a.depthTexture},clip:{value:new Tt(t.near,t.far)},pixel:{value:c},inverseLens:{value:l},viewToWorld:{value:t.matrixWorld},sun:{value:yr},seconds:n},defines:e?{TAPS:6}:{TAPS:24,REFLECTIONS:1},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Jv}),u=new Pe(new qr(2,2),h);u.frustumCulled=!1;const d=new bl;return i.info.autoReset=!1,f=>{i.getDrawingBufferSize(c),a.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const p=t.projectionMatrix.elements;l.set(1/p[0],1/p[5]),i.info.reset(),i.setRenderTarget(a),i.render(f,t),i.setRenderTarget(null),i.render(u,d)}}const t_=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),yi=90,Fi=[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]];function Yo(i){const t=He(i,0,yi);let e=0;for(;e<Fi.length-2&&t>Fi[e+1][0];)e++;const n=Fi[Math.max(e-1,0)],s=Fi[e],r=Fi[e+1],o=Fi[Math.min(e+2,Fi.length-1)],a=r[0]-s[0],c=(t-s[0])/a,l=h=>{const u=e===0?0:a*(r[h]-n[h])/(r[0]-n[0]),d=e===Fi.length-2?0:a*(o[h]-s[h])/(o[0]-s[0]);return Tn(s[h],r[h],c*c*(3-2*c))+u*c*(1-c)**2-d*c*c*(1-c)};return{x:l(1),y:l(2),z:l(3),heading:l(4),pitch:l(5)}}function ru(i,t,e,n){let s=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){const[a,c]=e[o],[l,h]=e[r];c>t!=h>t&&i<(l-a)*(t-c)/(h-c)+a&&(s=!s);const u=l-a,d=h-c,f=He(((i-a)*u+(t-c)*d)/(u*u+d*d||1));if((i-a-f*u)**2+(t-c-f*d)**2<n**2)return n>0}return s}function Tf(i){const t=new Map,e=n=>Math.floor(n/32);for(const n of i){const s=n.ring.map(o=>o[0]),r=n.ring.map(o=>o[1]);for(let o=e(Math.min(...s)-2);o<=e(Math.max(...s)+2);o++)for(let a=e(Math.min(...r)-2);a<=e(Math.max(...r)+2);a++){const c=o+128*a;t.has(c)||t.set(c,[]),t.get(c).push(n)}}return(n,s)=>{let r=-1/0;const o=t.get(e(n)+128*e(s));if(o)for(const{ring:a,top:c,holes:l}of o)c>r&&ru(n,s,a,1.3)&&!l?.some(h=>ru(n,s,h,-1.3))&&(r=c);return r}}class e_{pose=Yo(0);speed=0;elapsed=null;completed=!1;warning="";vx=0;vy=0;vz=0;airspace;constructor(t,e,n=gn){this.airspace={area:n,floor:t,obstacle:Tf(e)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(t=0){this.pose=typeof t=="number"?Yo(t):{...t};const e=this.pose;e.y=Math.max(e.y,this.floor(e.x,e.z)+3,this.obstacle(e.x,e.z)+2),this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}look(t,e){this.elapsed=null,this.pose.heading+=t,this.pose.pitch=He(this.pose.pitch+e,-88,75)}step(t,e){if(this.warning="",this.completed=!1,(e.forward||e.right||e.climb||e.turn||e.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(yi,this.elapsed+t);const v=Yo(this.elapsed);v.y=Math.max(v.y,this.floor(v.x,v.z)+3,this.obstacle(v.x,v.z)+2),this.speed=Math.hypot(v.x-this.pose.x,v.z-this.pose.z,v.y-this.pose.y)/t,this.pose=v,this.elapsed>=yi&&(this.completed=!0,this.elapsed=null);return}this.look(e.turn*t*78,e.tilt*t*57);const n=this.pose,s=n.heading*bs,r=(e.boost?35:18)/Math.max(1,Math.hypot(e.forward,e.right)),o=r*(e.forward*Math.sin(s)+e.right*Math.cos(s)),a=r*(-e.forward*Math.cos(s)+e.right*Math.sin(s)),c=1-Math.exp(-t*5.6);this.vx=Tn(this.vx,o,c),this.vz=Tn(this.vz,a,c),this.vy=Tn(this.vy,e.climb*(e.boost?21:11),c);const l=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),h=t/l,{x:u,z:d,width:f,depth:p}=this.area;for(let v=0;v<l;v++){let m=n.x+this.vx*h,g=n.z+this.vz*h;Math.abs(m-u)>f/2&&(this.warning="Limite dell’area di volo",this.vx=0),Math.abs(g-d)>p/2&&(this.warning="Limite dell’area di volo",this.vz=0),m=He(m,u-f/2,u+f/2),g=He(g,d-p/2,d+p/2);const M=(w,E)=>this.obstacle(w,E)+1.5<=n.y+.001;M(m,n.z)?n.x=m:(this.vx=0,this.warning="Ostacolo · Prendi quota"),M(n.x,g)?n.z=g:(this.vz=0,this.warning="Ostacolo · Prendi quota");const x=Math.max(this.floor(n.x,n.z)+2.5,this.obstacle(n.x,n.z)+1.5),_=n.y+this.vy*h;n.y=He(_,x,550),(_<x||_>550)&&(this.vy=0,e.climb&&(this.warning=_>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function n_(i,t,e){const n=new Set,s=[{x:0,y:0},{x:0,y:0}],r="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let o;window.addEventListener("keydown",h=>{h.altKey||h.ctrlKey||h.metaKey||e()||!r.includes(h.code)||h.code==="Space"&&h.target instanceof HTMLButtonElement||(h.preventDefault(),n.add(h.code))}),window.addEventListener("keyup",h=>n.delete(h.code));const a=[...document.querySelectorAll(".stick")];function c(){n.clear(),o=void 0,a.forEach((h,u)=>{s[u].x=s[u].y=0,h.querySelector(".knob").style.transform="",delete h.dataset.active})}window.addEventListener("blur",c),a.forEach((h,u)=>{const d=h.querySelector(".knob");function f(p){if(h.dataset.active!==String(p.pointerId))return;const v=h.getBoundingClientRect(),m=v.width*.31,g=p.clientX-v.x-v.width*.5,M=p.clientY-v.y-v.height*.5,x=Math.max(m,Math.hypot(g,M));s[u].x=g/x,s[u].y=M/x,d.style.transform="translate("+g*m/x+"px,"+M*m/x+"px)"}h.onpointerdown=p=>{h.dataset.active||e()||(h.dataset.active=String(p.pointerId),h.setPointerCapture(p.pointerId),f(p))},h.onpointermove=f,h.onlostpointercapture=h.onpointercancel=h.onpointerup=p=>{h.dataset.active===String(p.pointerId)&&(delete h.dataset.active,s[u].x=s[u].y=0,d.style.transform="")}});for(const h of[i,...a])h.addEventListener("touchstart",u=>u.preventDefault(),{passive:!1});i.onpointerdown=h=>{o||e()||h.button!==0||(i.setPointerCapture(h.pointerId),o={id:h.pointerId,x:h.clientX,y:h.clientY})},i.onpointermove=h=>{if(e()||!o||o.id!==h.pointerId)return;const u=h.pointerType==="touch"?.21:.145;t.look((h.clientX-o.x)*u,(o.y-h.clientY)*u),o.x=h.clientX,o.y=h.clientY},i.onlostpointercapture=i.onpointerup=i.onpointercancel=h=>{o?.id===h.pointerId&&(o=void 0)},i.addEventListener("wheel",h=>{e()||h.ctrlKey||(h.preventDefault(),t.look(0,-h.deltaY*.052))},{passive:!1});const l=(...h)=>Number(h.some(u=>n.has(u)));return{clear:c,read:()=>e()?t_():{forward:l("KeyW")-l("KeyS")-s[0].y,right:l("KeyD")-l("KeyA")+s[0].x,climb:l("KeyE","Space")-l("KeyQ","KeyC")-s[1].y,turn:l("ArrowRight")-l("ArrowLeft")+s[1].x,tilt:l("ArrowUp")-l("ArrowDown"),boost:!!l("ShiftLeft","ShiftRight")}}}const cl=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],Nl=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],Wr=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},label:["Campo Scuola",0,108]}];function i_(i){if(Ki(ln,i.x,i.z)){const e=Wr.find(n=>Math.hypot(i.x-n.pose.x,i.z-n.pose.z)<45);return e?e.id==="marulla"?"Stadio Marulla":e.name:Math.hypot(i.x+2429,i.z+2239)<145?"Stadio Marulla":Math.hypot(i.x+2600,i.z+2114)<130?"Campo Scuola":i.x>-1660&&i.x<-1140&&i.z<-2e3?"Città 2000":"Via degli Stadi"}const t=Nl.find(e=>Math.hypot(i.x-e.x,i.z-e.z)<85);return t?t.name:Math.hypot(i.x-30,i.z+344)<175?"Confluenza":Math.hypot(i.x+77,i.z-346)<174?"Castello":Math.hypot(i.x-130,i.z-71)<125?"Piazza Duomo":"Centro storico"}function s_(i,t,e,n=gn){const{x:s,z:r,width:o,depth:a}=n,c=s-o/2,l=r-a/2,h=document.createElement("canvas");h.width=(o+600)*1.25,h.height=(a+600)*1.25;const u=h.getContext("2d");u.fillStyle="#243b41",u.fillRect(0,0,h.width,h.height),u.scale(1.25,1.25),u.translate(300-c,300-l);function d(f){u.beginPath();for(const[p,v]of f)u.lineTo(p,v)}u.fillStyle="#294a44";for(const[f,p]of i.trees)u.beginPath(),u.arc(f,p,10,0,Math.PI*2),u.fill();u.fillStyle="#435660";for(const f of[...t.map(p=>p.ring),...e.map(([p])=>p)])Ki(n,...f[0],350)&&(d(f),u.fill());u.lineCap="round",u.lineJoin="round";for(const{p:f,w:p}of i.rivers)d(f),u.strokeStyle="#52a7b6",u.lineWidth=p+4,u.stroke();for(const[f,p]of i.roads)d(f),u.strokeStyle=p>=6?"#91a1a1":"#6d8184",u.lineWidth=p*.85+1.15,u.stroke();u.strokeStyle="#ffda65",u.lineWidth=3.6,u.setLineDash([6,9]),u.beginPath();for(let f=0;n===gn&&f<=yi;f++){const p=Yo(f);u.lineTo(p.x,p.z)}return u.stroke(),(f,p,v=!1)=>{const m=f.getContext("2d"),g=f.width,M=f.height,x=g/(v?o+120:544),_=v?s:He(p.x,c+20,c+o-20),w=v?r:He(p.z+24,l+20,l+a-20),E=v?o/1e3:1;m.save(),m.translate(g/2-_*x,M/2-w*x),m.scale(x,x),m.drawImage(h,c-300,l-300,o+600,a+600),v&&(m.lineWidth=2,m.strokeStyle="#a1b5b69a",m.strokeRect(c,l,o,a));for(const{x:D,z:T,label:[y,O,R,N]}of n===ln?Wr:[...cl,...Nl])m.beginPath(),m.arc(D,T,v?10*E:8,0,Math.PI*2),m.fillStyle="#ffcf54",m.fill(),m.lineWidth=v?4*E:3,m.strokeStyle="#192e36",m.stroke(),v&&(m.font="800 "+38*E+"px Manrope",m.textAlign=N??"center",m.strokeStyle="#16252f",m.lineWidth=8*E,m.strokeText(y,D+O,T+R),m.fillStyle="#fff",m.fillText(y,D+O,T+R));if(!Ki(n,p.x,p.z)){m.restore();return}m.translate(p.x,p.z),m.scale(E,E),m.rotate(p.heading*bs);const C=m.createRadialGradient(0,0,1,0,0,112);C.addColorStop(0,"#ffdc76a6"),C.addColorStop(1,"#ffdc7600"),m.fillStyle=C,m.beginPath(),m.moveTo(0,0),m.arc(0,0,112,-2.16,-.98),m.fill(),m.beginPath(),m.moveTo(0,-24),m.lineTo(17,17),m.lineTo(0,9),m.lineTo(-17,17),m.closePath(),m.fillStyle="#ffcb40",m.strokeStyle="#fff",m.lineWidth=4,m.shadowColor="#12212b",m.shadowBlur=6,m.fill(),m.stroke(),m.restore()}}const le=i=>document.getElementById(i),Za=i=>'<svg><use href="#i-'+i+'"/></svg>',r_=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0");function vi(i,t){const e=le(i);e.textContent!==t&&(e.textContent=t)}function o_(i){const t=(i%360+360)%360,e=["N","NE","E","SE","S","SO","O","NO"],n=le("compass").getContext("2d");n.clearRect(0,0,720,104),n.textAlign="center",n.font="bold 25px Plex, monospace";for(let s=Math.floor((t-56)/5)*5;s<=t+56;s+=5){const r=360+(s-t)*6.8;n.fillStyle=s%90===0?"#ffda6f":"#fff",s%45===0&&n.fillText(e[(s/45+8)%8],r,27);const o=s%15===0;n.fillRect(r-1,39,o?3:2,o?15:8)}vi("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const a_=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera","Maiusc"],["Ritorna al punto di partenza","R"],["Mappa e punti di partenza","M"],["Etichette dei luoghi","L"],["Volo guidato","G"],["Pausa","P"]],c_="<p>Muovi la leva sinistra per volare. Con la destra sali, scendi e ruoti. Trascina un dito sul paesaggio per orientare la visuale.</p><p>Rilascia le leve per fermarti in aria. Tocca la mappa per cambiare punto di partenza o la casa per tornare alla confluenza.</p>",l_="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera. Rilascia i comandi per restare in volo stazionario.</p>"+a_.map(([i,t])=>'<div class="line"><span>'+i+"</span><span>"+t.split(" ").map(e=>"<kbd>"+e+"</kbd>").join("")+"</span></div>").join(""),h_=`
  <p>Due aree di volo a Cosenza. Il centro storico copre 1 km², Città 2000 e via degli Stadi circa 2,6 km². Quote in metri sopra il suolo, altezze degli edifici stimate.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo riproiettato, ricampionato e adattato agli alvei, agli impianti sportivi e alla rotatoria. Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function u_(i,t,e,n,s){const r=le("panel"),o=le("hud"),a=le("rotate"),c=n_(le("view"),i,()=>r.open||a.open),l=le("map");let h=!0,u=!1,d=-1/0,f=-1/0,p=null;const v=[...cl,...Wr].map((y,O)=>{const R=document.createElement("button");R.className=O===0?"mark river":"mark",R.innerHTML="<span>"+y.name+"<em></em></span>",R.title="Vai a "+y.name,R.onclick=()=>m("t"in y?y.t:y.pose),le("marks").append(R);const N=new W(y.x,0,y.z);return{button:R,distance:R.querySelector("em"),target:N,lift:y.lift,width:[152,110,239,135,162,251,153][O],river:O===0}});function m(y=0){c.clear(),p=null,s(y),r.open&&r.close(),f=d=-1/0}function g(){c.clear(),p=null,i.elapsed===null?(m(),i.elapsed=0):i.elapsed=null}function M(){m(),i.elapsed=0,p=[],d=-1/0}function x(){h=!h,le("pins").setAttribute("aria-pressed",String(h)),le("marks").hidden=!h}const _=le("full");_.hidden=!document.fullscreenEnabled;let w=0;async function E(){if(!_.hidden)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{w=performance.now()+3e3}}document.addEventListener("fullscreenchange",()=>{const y=!!document.fullscreenElement,O=y?"Esci dallo schermo intero":"Schermo intero";_.innerHTML=Za(y?"small":"full"),_.setAttribute("aria-label",O),_.title=O+" (F)",w=0});function C(y){c.clear(),vi("title",{pause:"Volo in pausa",help:"Comandi di volo",map:"Punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"}[y]);const R=le("content");r.classList.toggle("atlas",y==="map"),R.replaceChildren();let N=R;const H=(z,b,A,I="")=>{const L=document.createElement("button");L.className="link",L.innerHTML=Za(z)+b+"<small>"+I+"</small>",L.onclick=A,N.appendChild(L)};if(y==="pause")H("home","Torna alla partenza",()=>m(),"R"),H("map","Mappa e punti di partenza",()=>C("map"),"M"),H("keys","Comandi di volo",()=>C("help"),"?"),H("speed","Prova prestazioni",M,yi+" s"),H("info","Fonti e crediti",()=>C("info"));else if(y==="results"&&p?.length){p.sort((U,V)=>U-V);const z=p,b=U=>z[Math.ceil(U*z.length)-1],A=U=>U.toFixed(1).replace(".",","),I=le("view"),L=(U,V)=>'<div class="line"><span>'+U+"</span><strong>"+V+"</strong></div>";R.innerHTML=L("FPS mediani",A(1e3/b(.5)))+L("Tempo per fotogramma · p95",A(b(.95))+" ms")+L("Fotogrammi oltre 100 ms",String(z.filter(U=>U>100).length))+L("Risoluzione",I.width+" × "+I.height)+"<p>"+z.length+" fotogrammi in "+yi+" secondi di volo. Il 95% ha richiesto al massimo "+A(b(.95))+" ms.</p>",H("speed","Ripeti la prova",M,yi+" s")}else if(y==="map"){R.innerHTML='<div id="areas"><button>Centro storico</button><button>Città 2000 e via degli Stadi</button></div><canvas id="atlas" width="880" height="880"></canvas><div id="locations" aria-live="polite"></div>';const z=R.querySelectorAll("#areas button"),b=le("atlas"),A=le("locations");N=A;let I=0;async function L(U){const V=++I,Y=()=>A.isConnected&&V===I&&r.open,st=U===ln;if(z[0].setAttribute("aria-pressed",String(!st)),z[1].setAttribute("aria-pressed",String(st)),A.replaceChildren(),A.scrollTop=0,b.height=st?468:880,st){A.textContent="Caricamento della zona…";try{await n()}catch{if(!Y())return;A.textContent="Zona non disponibile. ",H("map","Riprova",()=>L(U));return}if(!Y())return;A.replaceChildren()}if(e(U)(b,i.pose,!0),!st)for(const{t:ht,name:ft}of cl)H("goto",ft,()=>m(ht),"↗");for(const{pose:ht,name:ft}of st?Wr:Nl)H("goto",ft,()=>m(ht),"↗");st||H("goto","Panorama sulla città moderna",()=>m(yi),"↗")}z[0].onclick=()=>L(gn),z[1].onclick=()=>L(ln),L(i.area)}else R.innerHTML=y==="help"?matchMedia("(pointer:coarse)").matches?c_:l_:h_,R.querySelectorAll("a").forEach(z=>{z.target="_blank",z.rel="noopener"});r.open||r.showModal(),r.scrollTop=0}le("pause").onclick=()=>C("pause"),le("help").onclick=()=>C("help"),le("info").onclick=()=>C("info"),le("mini").onclick=()=>C("map"),le("pins").onclick=x,_.onclick=E,le("guide").onclick=g,le("home").onclick=()=>m(),le("close").onclick=le("resume").onclick=()=>r.close(),r.onclick=y=>{y.target===r&&r.close()},r.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",y=>{y.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",y=>{if(!(a.open||y.altKey||y.ctrlKey||y.metaKey||y.repeat)){if(r.open){(y.code==="KeyP"||y.code==="KeyM"||y.key==="?")&&r.close();return}(y.code==="KeyP"||y.code==="Escape")&&(y.preventDefault(),C("pause")),y.key==="?"&&C("help"),y.code==="KeyM"&&C("map"),y.code==="KeyL"&&x(),y.code==="KeyR"&&m(),y.code==="KeyG"&&g(),y.code==="KeyF"&&E()}});const D=new W;function T(y,O){if(o.hidden)return;p&&(O>0&&p.push(O*1e3),i.elapsed===null&&(i.completed&&C("results"),p=null)),u!==(i.elapsed!==null)&&(u=!u,o.classList.toggle("guiding",u),vi("mode",u?"Volo guidato":"Volo libero"),le("guide").innerHTML=Za(u?"stop":"play")+"<span>"+(u?"Interrompi":"Volo guidato")+"</span>",le("route").hidden=!u);const R=i.pose;if(h){const N=[];for(const{button:H,target:z,lift:b,distance:A,width:I,river:L}of v){if(!Ki(i.area,z.x,z.z)){H.hidden=!0;continue}z.y=i.floor(z.x,z.z)+b,D.copy(z).project(t);const U=(D.x+1)*innerWidth/2,V=(1-D.y)*innerHeight/2,Y=t.position.distanceTo(z),st=I*(innerWidth<740?.44:.51);if(H.hidden=D.z>=1||D.z<=-1||U<st+8||U>innerWidth-st-8||V<(innerWidth<620?180:125)||V>innerHeight-(L?140:100)||Y<(L?45:109)||u&&V<210&&Math.abs(U-innerWidth/2)<185||N.some(([ft,j,nt])=>Math.abs(U-ft)<nt+st+10&&Math.abs(V-j)<47),H.hidden)continue;N.push([U,V,st]),H.style.left=U.toFixed(1)+"px",H.style.top=V.toFixed(1)+"px";const ht=Math.round(Y)+" m";A.textContent!==ht&&(A.textContent=ht)}}if(!(y-d<40)){if(d=y,vi("height",String(Math.round(R.y-i.floor(R.x,R.z)))),vi("speed",String(Math.round(i.speed*3.6))),vi("notice",i.warning||(y<w?"Schermo intero non disponibile.":"")),o_(R.heading),i.elapsed!==null){const N=i.elapsed;vi("leg",p?"Prova prestazioni":N<16?"Crati e Busento":N<46?"Verso il Duomo":N<75?"Salita al Castello":"Panorama sulla valle"),vi("timer",r_(N)+" / 1:30"),le("progress").value=N}y-f<95||(f=y,vi("location",i_(R)),e(i.area)(l,R))}}return{update:T,input:c,paused:()=>r.open}}const me=512;function f_(i){if(typeof document>"u")return null;const t=An({ashlar:9013,banded:2207,cobble:6151}[i]),e=d=>d[Math.floor(t()*d.length)],n=document.createElement("canvas");n.width=n.height=me;const s=n.getContext("2d"),r=(d,f,p,v,m)=>{for(const g of[-me,0,me])for(const M of[-me,0,me])d+g<me&&d+g+p>0&&f+M<me&&f+M+v>0&&m(g,M)},o=(d,f,p,v,m,g,M=.3,x=.35)=>{const _=()=>(t()-.5)*m,w=[[d+_(),f+_()],[d+p/2+_(),f+_()*.5],[d+p+_(),f+_()],[d+p+_()*.5,f+v/2+_()],[d+p+_(),f+v+_()],[d+p/2+_(),f+v+_()*.5],[d+_(),f+v+_()],[d+_()*.5,f+v/2+_()]];r(d-2,f-2,p+4,v+4,(E,C)=>{s.beginPath(),w.forEach(([D,T],y)=>y?s.lineTo(D+E,T+C):s.moveTo(D+E,T+C)),s.closePath(),s.fillStyle=g,s.fill(),s.strokeStyle="rgba(255,247,225,"+M+")",s.lineWidth=1.4,s.beginPath(),s.moveTo(w[0][0]+E,w[0][1]+C+.8),s.lineTo(w[2][0]+E,w[2][1]+C+.8),s.stroke(),s.strokeStyle="rgba(28,22,16,"+x+")",s.beginPath(),s.moveTo(w[6][0]+E,w[6][1]+C-.8),s.lineTo(w[4][0]+E,w[4][1]+C-.8),s.stroke()})},a=(d,f)=>{const p=parseInt(d.slice(1),16);return"rgb("+[p>>16,p>>8&255,p&255].map(m=>Math.max(0,Math.min(255,Math.round(m*f)))).join(",")+")"},c=["#d9d2c3","#ccc5b5","#dfd9ca","#c0baab","#d3ccbc","#e3ddcf","#b6b1a3","#cac0ab","#d6cdb9","#c1b9a8"],l=(d,f,p,v,m)=>{let g=d;for(;g<f-4;){const M=Math.min(f-g,p+t()*(v-p));for(let x=-t()*50;x<me;){const _=16+t()*38,w=t()<.015?"#a8795f":t()<.06?"#9c998f":e(c);o(x+1,g+1+(t()-.5)*3,_-2.2,M-2.2+(t()-.5)*3,3.2,a(w,.93+t()*.14),.2,.3),x+=_}g+=M}};if(s.fillStyle="#9b9383",s.fillRect(0,0,me,me),i==="banded"){for(let f=0;f<me/128;f++){const p=f*128;l(p,p+84,18,30),s.fillStyle="#cfc2a8",s.fillRect(0,p+84,me,44);for(let v=0;v<4;v++)for(let m=-t()*30;m<me;m+=32+t()*5){const g=29+t()*4;o(m,p+85.5+v*11,g,9,1.6,a(e(["#a8644a","#9a5a42","#b0705a","#8f5440","#b57a62"]),.88+t()*.22),.18,.3)}}for(let f=0;f<30;f++){const p=t()*me,v=t()*me,m=14+t()*34;s.fillStyle="rgba(222,212,190,"+(.12+t()*.16)+")",s.beginPath(),s.ellipse(p,v,m,m*.7,t()*3,0,7),s.fill()}}else if(i==="ashlar"){const d=me/10;for(let f=0;f<10;f++)for(let p=-t()*90;p<me;){const v=78+t()*70,m=e(["#e0d6bf","#d8cdb4","#e4dbc6","#cfc3a8","#dcd1ba","#d3c8af","#ddd3bd"]);o(p+1.2,f*d+1.2,v-2.4,d-2.4,1.3,a(m,.93+t()*.12),.38,.3);for(let g=0;g<14;g++)s.fillStyle="rgba(90,70,45,"+t()*.12+")",s.fillRect(p+t()*v,f*d+t()*d,1+t()*2,1+t()*2);p+=v}}else{s.fillStyle="#8a8272",s.fillRect(0,0,me,me);const d=27;for(let f=0;f<me/d+1;f++)for(let p=0;p<me/d+1;p++){const v=(p+f%2*.5)*d+(t()-.5)*6,m=f*d+(t()-.5)*6,g=10+t()*4,M=8+t()*4,x=t()*3,_=a(e(["#bcb5a6","#aaa294","#cdc5b4","#968f82","#c3b9a5","#a39b8b","#d3cab8"]),.9+t()*.2);r(v-g,m-g,2*g,2*g,(w,E)=>{s.fillStyle=_,s.beginPath(),s.ellipse(v+w,m+E,g,M,x,0,7),s.fill(),s.strokeStyle="rgba(255,248,230,.22)",s.lineWidth=1.3,s.beginPath(),s.ellipse(v+w,m+E-.8,g-1.2,M-1.2,x,3.4,5.6),s.stroke()})}}if(i!=="cobble"){const d=(f,p,v,m)=>r(f,0,p,me,(g,M)=>{const x=t()*me,_=s.createLinearGradient(0,x+M,0,x+M+v);_.addColorStop(0,"rgba(48,38,28,0)"),_.addColorStop(.25,"rgba(48,38,28,"+m+")"),_.addColorStop(1,"rgba(48,38,28,0)"),s.fillStyle=_,s.fillRect(f+g,x+M,p,v)});for(let f=0;f<34;f++)d(t()*me,2+t()*9,60+t()*180,.07+t()*.12);for(let f=0;f<16;f++){const p=t()*me,v=t()*me,m=10+t()*30;s.fillStyle=t()<.5?"rgba(110,118,84,.07)":"rgba(236,228,206,.08)",s.beginPath(),s.ellipse(p,v,m,m*.7,t()*3,0,7),s.fill()}}const h=s.getImageData(0,0,me,me),u=h.data;for(let d=0;d<u.length;d+=4){const f=(t()-.5)*14;for(let p=0;p<3;p++)u[d+p]+=f}return s.putImageData(h,0,0),n}const Af={rubble:5,ashlar:3.2,banded:5,cobble:3.2,roof:4.8,plain:1,soil:6},ja=Object.keys(Af),Ja=new Map;function d_(i){if(!Ja.has(i)){const t=f_(i);let e=null;t&&(e=new wl(t),e.wrapS=e.wrapT=Ti,e.colorSpace=Xe,e.anisotropy=4),Ja.set(i,e)}return Ja.get(i)}const wo=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Qa=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],tc=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];class p_{pos=new Map(ja.map(t=>[t,[]]));col=new Map(ja.map(t=>[t,[]]));tint=new zt;light;constructor(t=()=>1){this.light=t}get triangles(){return[...this.pos.values()].reduce((t,e)=>t+e.length/9,0)}tri(t,e,n,s,r){const o=this.pos.get(t),a=this.col.get(t);[n,s,r].forEach((c,l)=>{o.push(...c),this.tint.setHex(Array.isArray(e)?e[l]:e);const h=this.light(c[1]);a.push(this.tint.r*h,this.tint.g*h,this.tint.b*h)})}quad(t,e,n,s,r,o){const a=Array.isArray(e);this.tri(t,a?[e[0],e[1],e[2]]:e,n,s,r),this.tri(t,a?[e[0],e[2],e[3]]:e,n,r,o)}face(t,e,n,...s){const r=tc(Qa(wo(s[1],s[0]),wo(s[2],s[0])),n)<0,o=r?[...s].reverse():s,a=Array.isArray(e)?r?[...e].reverse():e:null;for(let c=1;c<o.length-1;c++)this.tri(t,a?[a[0],a[c],a[c+1]]:e,o[0],o[c],o[c+1])}mesh(t,e,n){const s=n.getAttribute("position"),r=n.index,o=c=>[s.getX(c),s.getY(c),s.getZ(c)],a=r?r.count:s.count;for(let c=0;c<a;c+=3){const l=[0,1,2].map(h=>o(r?r.getX(c+h):c+h));this.tri(t,e,l[0],l[1],l[2])}n.dispose()}flush(){const t=new Hi;for(const e of ja){const n=this.pos.get(e),s=this.col.get(e);if(!n.length)continue;const r=new Float32Array(n.length),o=new Float32Array(n.length/3*2),a=Af[e];for(let d=0;d<n.length;d+=9){const f=[n[d],n[d+1],n[d+2]],p=[n[d+3],n[d+4],n[d+5]],v=[n[d+6],n[d+7],n[d+8]],m=Qa(wo(p,f),wo(v,f)),g=Math.hypot(...m)||1,M=[m[0]/g,m[1]/g,m[2]/g],x=Math.abs(M[1])>.985,_=x?[1,0,0]:(()=>{const E=Math.hypot(M[2],M[0])||1;return[M[2]/E,0,-M[0]/E]})(),w=x?[0,0,1]:Qa(M,_);for(let E=0;E<3;E++){r.set(M,d+E*3);const C=[n[d+E*3],n[d+E*3+1],n[d+E*3+2]];o[(d/3+E)*2]=tc(C,_)/a,o[(d/3+E)*2+1]=tc(C,w)/a}}const c=new ye;c.setAttribute("position",new $t(n,3)),c.setAttribute("normal",new Ge(r,3)),c.setAttribute("color",new $t(s,3)),c.setAttribute("uv",new Ge(o,2));const l=e==="roof"||e==="soil"?Es(e):e==="plain"||e==="rubble"?null:d_(e),h=e==="rubble"?vf():new Gn({vertexColors:!0,map:l,side:en});e==="roof"&&kn(h,"tiles"),(e==="ashlar"||e==="banded")&&kn(h,"plaster"),e==="soil"&&h.color.setRGB(3.25,4.3,4.65);const u=new Pe(c,h);u.name="castello-"+e,u.castShadow=u.receiveShadow=!0,t.add(u)}return t}}const Fl=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,Fe=(i,t,e,n)=>[[i,e],[t,e],[t,n],[i,n]],ui=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],To=(i,t)=>typeof i=="number"?i:i(t),Ln=(i,t)=>({a:i,n:t,d:[t[1],-t[0]]}),ou=(i,t,e,n=0)=>[i.a[0]+i.d[0]*t+i.n[0]*n,e,i.a[1]+i.d[1]*t+i.n[1]*n];function ec(i,t){const e=Math.sign(Fl(i)),n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,-(o[0]-r[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),c=s(r,i[(o+1)%n]),l=t/Math.max(.35,1+a[0]*c[0]+a[1]*c[1]);return[r[0]+(a[0]+c[0])*l,r[1]+(a[1]+c[1])*l]})}function Xn(i,t,e,n,s=!1,r=7){if(n<=0)return[[i-e/2,t],[i+e/2,t]];if(!s){const l=t+n-e/2,h=[[i-e/2,t],[i-e/2,l]];for(let u=1;u<r;u++){const d=Math.PI*(1-u/r);h.push([i+Math.cos(d)*e/2,l+Math.sin(d)*e/2])}return[...h,[i+e/2,l],[i+e/2,t]]}const o=t+n-e*.866,a=[[i-e/2,t],[i-e/2,o]],c=Math.PI/3;for(let l=1;l<=r;l++){const h=Math.PI-c*l/r;a.push([i+e/2+Math.cos(h)*e,o+Math.sin(h)*e])}for(let l=1;l<r;l++){const h=c*(1-l/r);a.push([i-e/2+Math.cos(h)*e,o+Math.sin(h)*e])}return[...a,[i+e/2,o],[i+e/2,t]]}function m_(i){const t=(c,l,h,u,d)=>{const f=Math.sign(Fl(h));h.forEach((p,v)=>{const m=h[(v+1)%h.length];i.face(c,l,[(m[1]-p[1])*f,0,-(m[0]-p[0])*f],[p[0],To(u,p),p[1]],[m[0],To(u,m),m[1]],[m[0],To(d,m),m[1]],[p[0],To(d,p),p[1]])})},e=(c,l,h,u,d=[])=>{const f=v=>v.map(m=>new Tt(...m)),p=[...h,...d.flat()];for(const v of nn.triangulateShape(f(h),d.map(f))){const m=v.map(g=>p[g]);i.face(c,typeof l=="number"?l:m.map(l),[0,1,0],...m.map(g=>[g[0],u,g[1]]))}},n=(c,l,h,u,d,f)=>{t(c,l,h,u,d),e(f?.key??c,f?.color??l,h,d)};return{walls:t,cap:e,prism:n,box:(c,l,h,u,d,f,p,v,m)=>n(c,l,Fe(h,u,p,v),d,f,m),fbox:(c,l,h,u,d,f,p,v,m)=>{const g=(_,w,E)=>ou(c,_,w,E),M=[c.n[0],0,c.n[1]],x=[c.d[0],0,c.d[1]];i.face(l,h,M,g(u,f,m),g(d,f,m),g(d,p,m),g(u,p,m)),i.face(l,h,[-x[0],0,-x[2]],g(u,f,v),g(u,f,m),g(u,p,m),g(u,p,v)),i.face(l,h,x,g(d,f,v),g(d,f,m),g(d,p,m),g(d,p,v)),i.face(l,h,[0,1,0],g(u,p,v),g(d,p,v),g(d,p,m),g(u,p,m))},flat:(c,l,h,u,d)=>i.face(l,h,[c.n[0],0,c.n[1]],...u.map(([f,p])=>ou(c,f,p,d))),slab:(c,l,h,u,d,f)=>{const p=new _s(u.map(([g,M])=>new Tt(g,M)));for(const g of d)p.holes.push(new kr(g.map(([M,x])=>new Tt(M,x))));const v=new Xi(p,{depth:f,bevelEnabled:!1,curveSegments:1}),m=new Ht().makeBasis(new W(h.d[0],0,h.d[1]),new W(0,1,0),new W(h.n[0],0,h.n[1]));m.setPosition(h.a[0]-h.n[0]*f,0,h.a[1]-h.n[1]*f),v.applyMatrix4(m),i.mesh(c,l,v)}}}const Ct={wall:16381421,light:16775922,talus:14999248,ash:15986397,tower:16249050,dark:2959652,glass:3885652,iron:7501167,wood:9270101,grey:10461343,grass:8031307,path:12103064,brick:11036235,lift:14931639,tile:13413267,tileOld:12755853,moss:7503952};function g_(i,t){const e=[-77,346],n=11*bs,s=t(...e)+4.8,r=([B,K])=>[e[0]+B*Math.cos(n)+K*Math.sin(n),e[1]-B*Math.sin(n)+K*Math.cos(n)],o=(B,K)=>t(...r([B,K]))-s,a=new p_(B=>.86+.14*Ou.smoothstep(B,-7,7)),{walls:c,cap:l,prism:h,box:u,fbox:d,flat:f,slab:p}=m_(a),v=[],m=(B,K)=>v.push({ring:B.map(r),top:s+K}),g=An(1953),M=B=>(g()-.5)*B,x=(B,K,$)=>{const P=Math.hypot(K[0]-B[0],K[1]-B[1]),S=[-(K[1]-B[1])/P*$/2,(K[0]-B[0])/P*$/2];return[[B[0]+S[0],B[1]+S[1]],[K[0]+S[0],K[1]+S[1]],[K[0]-S[0],K[1]-S[1]],[B[0]-S[0],B[1]-S[1]]]},_=(B,K,$)=>{const P=Math.hypot(K[0]-B[0],K[1]-B[1]);let S=[(K[1]-B[1])/P,-(K[0]-B[0])/P];(B[0]+K[0]-2*$[0])*S[0]+(B[1]+K[1]-2*$[1])*S[1]<0&&(S=[-S[0],-S[1]]);const G=Ln(B,S);return G.d[0]*(K[0]-B[0])+G.d[1]*(K[1]-B[1])>0?{F:G,len:P}:{F:Ln(K,S),len:P}};function w(B,K,$,P,S,G={}){const Q=G.arch??0,tt=G.rim??.2,q=(pt,mt,_t)=>Q?Xn(K,_t,pt,mt,Q===2):[[K-pt/2,_t],[K+pt/2,_t],[K+pt/2,_t+mt],[K-pt/2,_t+mt]];Q?f(B,"ashlar",G.frame??Ct.ash,q(P+2*tt,S+tt,$-.1),.08):d(B,"ashlar",G.frame??Ct.ash,K-P/2-tt,K+P/2+tt,$-tt,$+S+tt,-.05,.1),f(B,"plain",G.glass??Ct.dark,q(P,S,$),.115)}function E(B,K,$,P,S){f(B,"ashlar",Ct.ash,Xn(K,$,P+.7,S+.35,!1),.05),f(B,"rubble",12168858,Xn(K,$+.05,P,S,!1),.08)}function C(B,K,$,P,S,G,Q=!1){const tt=Xn(K,$,P,S,Q),q=Xn(K,$,P+2*G,S+G,Q);for(let pt=0;pt<tt.length-1;pt++)f(B,"ashlar",Ct.ash,[tt[pt],tt[pt+1],q[pt+1],q[pt]],.05)}const D=(B,K,$,P,S=.8)=>d(B,"ashlar",Ct.ash,K-S/2,K+S/2,$,P,0,.1),T=(B,K,$,P,S,G,Q=1,tt=Ct.wall,q="rubble")=>{for(let pt=K;pt+.95<=$;pt+=1.8){if(g()<.18)continue;const mt=P(pt+.45);d(B,q,tt,pt,pt+.95,mt-.3,mt+Q-g()*.25,S,G)}};function y(B,K,$=.035){const P=new W(K[0]-B[0],K[1]-B[1],K[2]-B[2]).normalize(),S=new W().crossVectors(P,new W(0,1,0)).normalize().multiplyScalar($),G=new W().crossVectors(S,P).normalize().multiplyScalar($),Q=(tt,q)=>{const pt=[[1,1],[-1,1],[-1,-1],[1,-1]][q];return[tt[0]+S.x*pt[0]+G.x*pt[1],tt[1]+S.y*pt[0]+G.y*pt[1],tt[2]+S.z*pt[0]+G.z*pt[1]]};for(let tt=0;tt<4;tt++){const q=(tt+1)%4,pt=[(Q(B,tt)[0]+Q(B,q)[0])/2-B[0],(Q(B,tt)[1]+Q(B,q)[1])/2-B[1],(Q(B,tt)[2]+Q(B,q)[2])/2-B[2]];a.face("plain",Ct.iron,pt,Q(B,tt),Q(B,q),Q(K,q),Q(K,tt))}}function O(B,K,$,P=1,S=3,G=$){const Q=Math.max(1,Math.round(Math.hypot(K[0]-B[0],K[1]-B[1])/S));for(let tt=0;tt<=Q;tt++){const q=ui(B,K,tt/Q),pt=$+(G-$)*tt/Q;y([q[0],pt,q[1]],[q[0],pt+P,q[1]],.04)}for(const tt of[.45,1])y([B[0],$+P*tt,B[1]],[K[0],G+P*tt,K[1]],.035)}const R=[[-24.2,-34.6],[-.3,-34.6],[-.3,-36.3],[19.2,-36.3],[19.2,-20.2],[16.7,-20.2],[15.7,30.5],[19.5,30.9],[22.9,33.7],[22.8,38.9],[19.4,41.5],[15.1,41.2],[12.7,39.3],[12.4,35],[-22.8,34.6],[-22.8,19.1],[-23.7,-12.3],[-24.1,-28.6]],N=-.15,H=[];{const B=Math.sign(Fl(R)),K=R.length,$=R.map((q,pt)=>{const mt=R[(pt+1)%K],_t=Math.hypot(mt[0]-q[0],mt[1]-q[1]);return[(mt[1]-q[1])/_t*B,-(mt[0]-q[0])/_t*B]}),P=[];R.forEach((q,pt)=>{const mt=R[(pt+1)%K],_t=$[(pt+K-1)%K],Et=$[pt],Mt=Math.max(1,Math.ceil(Math.hypot(mt[0]-q[0],mt[1]-q[1])/1.7));for(let bt=0;bt<Mt;bt++){const Nt=ui(q,mt,bt/Mt),Ut=bt?Et:(()=>{const Z=1/Math.max(.45,1+_t[0]*Et[0]+_t[1]*Et[1]);return[(_t[0]+Et[0])*Z,(_t[1]+Et[1])*Z]})();let yt=2,Ft=Nt;for(let Z=0;Z<4;Z++)Ft=[Nt[0]+Ut[0]*yt,Nt[1]+Ut[1]*yt],yt=Math.min(13,Math.max(.7,(N-o(...Ft))*.78));Ft=[Nt[0]+Ut[0]*yt,Nt[1]+Ut[1]*yt],P.push({top:Nt,bottom:Ft,floor:o(...Ft)-.7,dir:Ut})}});const S=Math.max(3,Math.ceil(Math.max(...P.map(q=>N-q.floor))/1.8)),G=(q,pt)=>{const mt=pt/S,_t=pt===0||pt===S,Et=ui(q.top,q.bottom,mt),Mt=_t?0:M(.3),bt=N+(q.floor-N)*mt+(_t?0:M(.22)),Nt=new zt(15920091).lerp(new zt(11774872),mt).lerp(new zt(Ct.moss),pt>=S-1?g()*.4:g()*.06);return{at:[Et[0]+q.dir[0]*Mt,bt,Et[1]+q.dir[1]*Mt],color:Nt.getHex()}},Q=P.map(q=>Array.from({length:S+1},(pt,mt)=>G(q,mt)));Q.forEach((q,pt)=>{const mt=Q[(pt+1)%Q.length];for(let _t=0;_t<S;_t++){const Et=[q[_t],mt[_t],mt[_t+1],q[_t+1]],Mt=[P[pt].dir[0],.9,P[pt].dir[1]];a.face("rubble",Et.map(bt=>bt.color),Mt,...Et.map(bt=>bt.at))}}),P.forEach(q=>H.push(ui(q.top,q.bottom,.5)));const tt=ec(R,.22);c("ashlar",Ct.ash,tt,N-.25,N+.55);for(let q=0;q<tt.length;q++){const pt=(q+1)%tt.length;a.face("ashlar",Ct.ash,[0,1,0],[R[q][0],N+.55,R[q][1]],[R[pt][0],N+.55,R[pt][1]],[tt[pt][0],N+.55,tt[pt][1]],[tt[q][0],N+.55,tt[q][1]])}}m(H,.6);const z=[[-23.3,-12.3],[3.4,-12.3],[3.4,19.1],[-22.8,19.1]];l("soil",Ct.grass,z,0),l("ashlar",Ct.path,Fe(.9,3.4,-12.3,19.1),.04);for(const B of[-11.6,18.4])u("ashlar",Ct.ash,-22.6,.9,0,.4,B-.2,B+.2);u("ashlar",Ct.ash,.6,1,0,.4,-11.8,18.6),u("ashlar",Ct.ash,-22.9,-22.5,0,.4,-12,19),u("plain",6969925,-1.9,-1.5,0,2.4,-9.4,-9),a.mesh("plain",7309884,new ca(1.9,0).scale(1,.85,1).translate(-1.7,3.6,-9.2));const b=.35;function A(B,K,$,P,S,G,Q){const tt=($+P)/2,q=b*(G-S)/(tt-$),pt=S-q;a.face("roof",Q,[0,1,.4],[B-b,pt,$-b],[K+b,pt,$-b],[K+b,G,tt],[B-b,G,tt]),a.face("roof",Q,[0,1,-.4],[B-b,pt,P+b],[K+b,pt,P+b],[K+b,G,tt],[B-b,G,tt]);for(const[mt,_t]of[[B,-1],[K,1]])a.face("rubble",Ct.wall,[_t,0,0],[mt,S,$],[mt,S,P],[mt,G,tt]);u("roof",11902345,B-b,K+b,G-.05,G+.22,tt-.2,tt+.2)}function I(B,K,$,P,S,G,Q){const tt=b*(G-S)/(K-B);a.face("roof",Q,[-.3,1,0],[B-b,S-tt,$-b],[B-b,S-tt,P+b],[K,G,P+b],[K,G,$-b]);for(const[q,pt]of[[$,-1],[P,1]])a.face("rubble",Ct.wall,[0,0,pt],[B,S,q],[K,S,q],[K,G,q])}const L=-34.6;h("rubble",Ct.wall,Fe(-24.2,-12.3,L,-12.3),-.6,9.3),I(-24.2,-12.3,L,-12.3,9.3,12.3,Ct.tileOld);const U=Ln([-.3,L],[0,-1]),V=B=>Xn(B,0,2.9,5.25);p("rubble",Ct.wall,U,[[0,-.6],[12,-.6],[12,10.4],[0,10.4]],[2.05,5.85,9.65].map(V),3.1),h("rubble",Ct.wall,Fe(-12.3,-.3,L+3.1,-12.3),-.6,10.4),A(-12.3,-.3,L,-12.3,10.4,13.4,Ct.tile);for(const B of[2.05,5.85,9.65])f(U,"plain",9076073,Xn(B,0,2.9,3.85),-3.05),d(U,"plain",Ct.brick,B-.7,B+.7,6.2,8.9,-.02,.1),f(U,"plain",Ct.glass,[[B-.5,6.4],[B+.5,6.4],[B+.5,8.7],[B-.5,8.7]],.11),d(U,"ashlar",Ct.ash,B-.85,B+.85,8.9,9.15,-.02,.14);for(const B of[0,12])d(U,"ashlar",Ct.ash,B-.45,B+.45,-.3,10.4,0,.1);for(const B of[3.95,7.75])D(U,B,-.3,3.9,.9),d(U,"ashlar",Ct.ash,B-.6,B+.6,3.8,4.15,0,.14);for(const B of[2.05,5.85,9.65])C(U,B,0,2.9,5.25,.32);for(const B of[-12.3,-.3])d(Ln([B,L],[0,-1]),"ashlar",Ct.ash,-.5,.5,-.3,10.4,0,.12);const Y=Fe(-.3,19.2,-36.3,-20.2);h("rubble",Ct.wall,Y,-.6,11.8,{key:"ashlar",color:Ct.grey}),h("rubble",Ct.wall,Fe(-.3,3.4,-20.2,-12.3),-.6,10.4,{key:"ashlar",color:Ct.grey}),A(-.3,11.4,-36.3,-20.2,11.8,14,Ct.tile);for(const[B,K]of[[[11.4,-35.85],[18.75,-35.85]],[[18.75,-35.85],[18.75,-20.65]]])h("rubble",Ct.wall,x(B,K,.9),11.7,12.7,{key:"ashlar",color:Ct.ash});const st=_([-.3,-36.3],[19.2,-36.3],[9,-28]);for(const B of[4.3,11.3])w(st.F,B,6.6,1.9,2.4,{glass:Ct.glass,rim:.14}),w(st.F,B,2.4,1.2,3.1,{arch:2});const ht=_([19.2,-36.3],[19.2,-20.2],[9,-28]);for(const B of[3.5,9.5])w(ht.F,B,6.6,1.8,2.4,{glass:Ct.glass,rim:.14});w(ht.F,6.5,2.4,1.1,3,{arch:2}),d(Ln([19.2,-36.3],[1,0]),"ashlar",Ct.ash,-.5,.5,-.3,11.8,0,.14),d(Ln([-.3,-36.3],[0,-1]),"ashlar",Ct.ash,-.9,.9,-.3,11.8,0,.14);const ft=_([-24.1,-34.6],[-24.1,-12.3],[-10,-22]);for(const B of[5,14.5])w(ft.F,B,5.6,.9,1.9,{rim:.16});const j=_([-24.2,L],[-12.3,L],[-18,-22]);for(const B of[3.4,8.9])w(j.F,B,5.6,.9,1.9,{rim:.16});d(Ln([-24.2,L],[0,-1]),"ashlar",Ct.ash,-.5,.5,-.3,9.9,0,.14);const nt=_([-23.3,-12.3],[3.4,-12.3],[-10,-24]);w(nt.F,7.5,.1,1.5,3.4,{arch:2,rim:.22}),w(nt.F,13.1,2.4,1.1,3.2,{arch:2,rim:.22}),w(nt.F,22.2,.1,2.4,3.6,{arch:2,rim:.3}),w(nt.F,18.4,6,.9,2,{rim:.16}),m(Fe(-24.2,-20.2,L,-12.3),10.4),m(Fe(-20.2,-12.3,L,-12.3),12.3),m(Fe(-12.3,-.3,L,-12.3),13.4),m(Fe(-.3,11.4,-36.3,-20.2),14.3),m([[11.4,-36.3],[19.2,-36.3],[19.2,-20.2],[3.4,-20.2],[3.4,-12.3],[-.3,-12.3],[-.3,-20.2],[11.4,-20.2]],12.8);const St=[[3.4,-20.2],[16.7,-20.2],[15.7,30.5],[3.4,30.5]];h("rubble",Ct.wall,St,-.6,8.7,{key:"ashlar",color:Ct.grey});const it=_([15.7,30.5],[16.7,-20.2],[8,5]);for(const[B,K]of[[[16.7,-20.2],[15.7,30.5]],[[3.4,-20.2],[3.4,30.5]]]){const $=Math.sign(B[0]-8),P=[B[0]-$*.45,B[1]],S=[K[0]-$*.45,K[1]];h("rubble",Ct.wall,x(P,S,.9),8.6,9.7,{key:"ashlar",color:Ct.ash}),O([P[0],P[1]+.2],[S[0],S[1]-.2],9.7,1)}for(const[B,K,$]of[[2.3,2.6,6.1],[8.4,2.3,6.6],[13.2,2.4,5.8],[20.7,2.7,6.6],[27.3,2.4,6.2],[32.3,2.3,5.9],[39.6,2.6,6.4],[45.3,2.4,6]])E(it.F,B,1.5,K,$),(B<40||B>44)&&w(it.F,B,1.5+$-1.9,.55,1.6,{rim:.14});for(const[B,K,$,P]of[[5.4,2,2.4,2.8],[17,.5,3,2.2],[24,4.5,2.2,2.6],[35.6,3.2,2.6,2.4],[42.6,.6,2.8,2],[48.2,5.5,2,1.8]])f(it.F,"banded",Ct.light,[[B-$/2,K],[B+$/2,K],[B+$/2,K+P],[B-$/2,K+P]],.04);const et=_([3.4,-12.3],[3.4,19.1],[8,5]);for(const B of[3,10,17,25.5])w(et.F,B,2.6,1.2,3.3,{arch:2,rim:.22});for(const B of[6.5,21.5])w(et.F,B,.1,1.6,3.3,{arch:1,rim:.25});m(St,10.7),a.face("plain",Ct.glass,[0,1,0],[7.8,8.95,4],[12.4,8.95,4],[12.4,8.95,16],[7.8,8.95,16]);for(let B=0;B<5;B++)u("plain",Ct.iron,7.8,12.4,8.95,9.07,3.94+3*B,4.06+3*B);for(const[B,K]of[[[7.8,4],[12.4,16]],[[12.4,4],[7.8,16]]])h("plain",12039852,x(B,K,.14),9.06,9.18);u("plain",Ct.iron,7.6,7.8,8.7,9.1,4,16),u("plain",Ct.iron,12.4,12.6,8.7,9.1,4,16),u("plain",Ct.grey,5.4,6.6,8.7,9.6,-3,-1.6);const ut=Fe(-22.8,12.4,19.1,34.6);h("rubble",Ct.wall,ut,-.6,9.2,{key:"ashlar",color:Ct.grey});const xt=_([-22.8,34.6],[12.4,35],[-5,26]);for(const B of[6,12.6,19,25.5,31.5])w(xt.F,B,5.5,.8,1.8,{rim:.16});for(const B of[10,24])w(xt.F,B,2.2,.7,1.7,{rim:.16});D(xt.F,.45,-.3,9.2,.9);const F=_([-22.8,19.1],[-22.8,34.6],[-5,26]);for(const B of[5,11])w(F.F,B,4.5,.8,1.8,{rim:.16});D(F.F,F.len-.45,-.3,9.2,.9);for(const[B,K]of[[[-22.3,19.6],[12,19.6]],[[-22.3,34.1],[12,34.5]],[[-22.3,19.6],[-22.3,34.1]]])h("rubble",Ct.wall,x(B,K,.9),9.1,10.1,{key:"ashlar",color:Ct.ash});m(ut,10.3),u("plain",Ct.lift,-5.6,-1.8,-.6,14.4,19.1,22.9,{color:Ct.grey});const ot=Ln([-1.8,19.1],[0,-1]);f(ot,"plain",Ct.glass,[[.9,1.8],[2.1,1.8],[2.1,12.4],[.9,12.4]],.04),d(ot,"plain",Ct.grey,-.1,3.9,14.2,14.7,-.1,.1),u("ashlar",Ct.ash,-5.7,-1.7,14.3,14.63,19,23),u("plain",Ct.grey,-5.5,-1.9,14.63,14.69,19.2,22.8),u("plain",Ct.dark,-4.47,-2.97,9.18,11.55,22.89,22.96),u("plain",Ct.iron,-3.75,-3.69,9.18,11.55,22.95,22.98),m(Fe(-5.7,-1.7,19,23),14.7);{const B=Ln([3.2,15.8],[0,-1]),K=[];for(let P=17;P>=0;P-=.9)K.push([P,P<4.6||P>13.6?4.2+g()*1.8:6+g()*2.4]);const $=[Xn(4.8,0,3,4.9),Xn(10.8,0,2.6,3.8),[[7.3,4.2],[8.2,4.2],[8.2,5.6],[7.3,5.6]]];p("banded",Ct.light,B,[[0,-.6],[17,-.6],...K,[0,5.4]],$,1.15);for(const P of $)f(B,"plain",5063479,P,-1.1);m(Fe(-13.8,3.2,15.8,17),8.5)}const J=[[15.7,30.5],[19.5,30.9],[22.9,33.7],[22.8,38.9],[19.4,41.5],[15.1,41.2],[12.7,39.3],[12.4,35]];h("ashlar",Ct.tower,J,-.6,11.4,{key:"ashlar",color:Ct.tower}),h("ashlar",Ct.tower,ec(J,.28),10.95,11.8,{key:"ashlar",color:Ct.tower}),h("ashlar",Ct.tower,ec(J,.02),11.8,12.35,{key:"ashlar",color:Ct.grey});for(const B of[2,4,5]){const K=_(J[B],J[(B+1)%8],[17.7,36]);w(K.F,K.len/2,6.4,.4,1.5,{rim:.1})}m(J,12.4);{const B=[-23.3,-12.3],K=[-22.8,19.1],$=Math.hypot(K[0]-B[0],K[1]-B[1]),P=Math.ceil($/1.5);for(let S=0;S<P;S++){const G=ui(B,K,S/P),Q=ui(B,K,(S+1)/P);h("rubble",Ct.light,x(G,Q,.95),-.6,2.5+g()*.7)}m(x(B,K,1),3.2)}{const $=o(-6.2,-50),P=-44,S=-.12,G=Math.ceil((S-$)/.17),Q=.32;u("rubble",Ct.wall,-8-.4,-4.4+.4,$-1,S,P,-41.6,{key:"ashlar",color:Ct.grey});for(let tt=0;tt<G-1;tt++){const q=S-(tt+1)*.17;u("ashlar",Ct.ash,-8,-4.4,$-1,q,P-(tt+1)*Q,P-tt*Q)}u("plain",Ct.wood,-8,-4.4,S-.22,S,-41.6,-34.6);for(const tt of[-8,-4.4])O([tt,-41.6],[tt,-34.9],S,1,1.8),O([tt,P],[tt,P-G*Q],S,1,1.8,S-G*.17);m(Fe(-8-.6,-4.4+.6,P,-34.6),S),m(Fe(-8-.6,-4.4+.6,P-G*Q,P),-1.2)}const rt=(B,K,$=10)=>Math.min(...Array.from({length:$+1},(P,S)=>o(...ui(B,K,S/$)))),dt=Fe(7.7,18.8,-59.6,-46.9);{h("rubble",Ct.wall,dt,rt([7.7,-59.6],[18.8,-46.9])-1.6,-1.3,{key:"ashlar",color:Ct.grey});for(const[$,P,S,G]of[[7.7,8.3,-59.6,-46.9],[18.2,18.8,-59.6,-46.9],[8.3,18.2,-59.6,-59],[8.3,18.2,-47.5,-46.9]])u("rubble",Ct.wall,$,P,-1.3,-.65,S,G,{key:"ashlar",color:Ct.ash});u("plain",Ct.grey,9.5,13.5,-1.3,-.7,-57.8,-55.4);const B=_([18.8,-59.6],[18.8,-46.9],[13,-53]);w(B.F,6.4,o(18.8,-53)+.1,1.4,2.9,{arch:2,rim:.22});for(const $ of[2.4,10.4])w(B.F,$,-3.6,.45,1.5,{rim:.12});for(const $ of[.4,12.3])D(B.F,$,o(18.8,-53)-.5,-1.3,.7);const K=_([7.7,-59.6],[18.8,-59.6],[13,-53]);for(const $ of[3.2,8])w(K.F,$,o(13,-59.6)+2.6,.45,1.5,{rim:.12});for(const $ of[.4,10.7])D(K.F,$,o(13,-59.6)-.5,-1.3,.7);u("rubble",Ct.wall,15.7,18.3,rt([17,-46.9],[17,-38.7])-1.6,-.6,-46.9,-38.7,{key:"ashlar",color:Ct.grey}),m(dt,-.6),m(Fe(15.7,18.3,-46.9,-38.7),-.6)}{const K=o(-7.7,-59.6),$=29.7,P=7.7- -7.7,S=Ln([7.7,-59.6],[0,-1]),G=[];for(let yt=0;yt<$;yt+=1.2)G.push(yt);G.push($);const Q=G.map(yt=>{const Ft=7.7-yt;return Math.abs(yt-P)<3.6?K+5:o(Ft,-59.6)+3.5-(g()<.25?.25+g()*.7:g()*.15)-Math.max(0,yt-24)*.3}),tt=yt=>{const Ft=Math.min(G.length-2,Math.max(0,G.findIndex(Z=>Z>yt)-1));return Q[Ft]+(Q[Ft+1]-Q[Ft])*(yt-G[Ft])/(G[Ft+1]-G[Ft])},q=rt([7.7,-59.6],[-22,-59.6],20)-1.6;p("rubble",Ct.light,S,[[0,q],[$,q],...G.map((yt,Ft)=>[yt,Q[Ft]]).reverse()],[Xn(P,K,3.2,3.9,!0)],1),d(S,"ashlar",Ct.ash,P-2.1,P-1.4,K,K+3.7,-.1,.14),d(S,"ashlar",Ct.ash,P+1.4,P+2.1,K,K+3.7,-.1,.14),T(S,0,$-2.5,tt,-.65,0,1);const pt=(yt,Ft)=>Math.max(...G.map((Z,At)=>Z>=yt&&Z<=Ft?Q[At]:-99))+1;m(Fe(-22,-9.3,-60.3,-58.5),pt($-12.7,$)),m(Fe(-6,7.7,-60.3,-58.5),pt(0,13.7));const mt=Ln([-22,-59.6],[-1,0]),_t=22.1,Et=[];for(let yt=0;yt<_t;yt+=1.3)Et.push(yt);Et.push(_t);const Mt=Et.map(yt=>o(-22,-59.6+yt)+2.9-(g()<.3?.3+g()*.8:g()*.2)-yt*.03),bt=rt([-22,-59.6],[-22,-37.5])-1.4;p("rubble",Ct.light,mt,[[0,bt],[_t,bt],...Et.map((yt,Ft)=>[yt,Mt[Ft]]).reverse()],[],1),T(mt,1,_t-3,yt=>{const Ft=Math.min(Et.length-2,Math.max(0,Et.findIndex(Z=>Z>yt)-1));return Mt[Ft]},-.65,0,1),m(Fe(-22.6,-21,-59.6,-37.5),Math.max(...Mt)+1);const Nt=rt([-24.2,-61.6],[-19.8,-57.6])-1.6,Ut=o(-22,-59.6);u("rubble",Ct.wall,-24.2,-22,Nt,Ut+4.4,-61.6,-57.6),u("rubble",Ct.wall,-22,-19.8,Nt,Ut+3.4,-61.6,-57.6);for(const[yt,Ft]of[[-24.2,-61.6],[-23.4,-58.4],[-22.2,-61.6]])u("rubble",Ct.wall,yt,yt+.9,Ut+4.4,Ut+5.3-g()*.4,Ft,Ft+.9);m(Fe(-24.2,-19.8,-61.6,-57.6),Ut+5.3)}function X(B,K,$,P,S=()=>!1){const G=[];B.forEach((q,pt)=>{if(!pt)return G.push(q);const mt=B[pt-1],_t=Math.max(1,Math.ceil(Math.hypot(q[0]-mt[0],q[1]-mt[1])/2.8));for(let Et=1;Et<=_t;Et++)G.push(ui(mt,q,Et/_t))});const Q=(q,pt)=>{const mt=G[Math.max(0,q-1)],_t=G[Math.min(G.length-1,q+1)],Et=Math.hypot(_t[0]-mt[0],_t[1]-mt[1]);return[G[q][0]-(_t[1]-mt[1])/Et*pt,G[q][1]+(_t[0]-mt[0])/Et*pt]},tt=(q,pt,mt,_t)=>{for(let Et=0;Et<G.length-1;Et++){const Mt=[Q(Et,q),Q(Et,pt),Q(Et+1,pt),Q(Et+1,q)];a.face("cobble",_t,[0,1,0],...Mt.map(bt=>[bt[0],o(...bt)+mt,bt[1]]))}};tt(-K/2,K/2,.1,16773852);for(const q of[-$,$])tt(q-.25,q+.25,.13,11774875);for(const q of P){const pt=q<0?1.1:.7;for(let mt=0;mt<G.length-1;mt++){const _t=Q(mt,q*(K/2+.55)),Et=Q(mt+1,q*(K/2+.55));if(S(_t)||S(Et))continue;const Mt=Math.min(o(..._t),o(...Et));h("rubble",Ct.talus,x(_t,Et,.8),Mt-.8,o(...ui(_t,Et,.5))+pt+g()*.15,{key:"rubble",color:Ct.talus})}}}X([[46.5,55.8],[41.4,47.5],[36.4,-9.6],[33.4,-49.7],[23.7,-65.9],[10,-76.3],[3.6,-86.7],[-.5,-89.4],[-3.6,-89.6],[-6.8,-87.5]],4.9,.95,[-1]),X([[-6.8,-87.5],[-7.9,-54.5],[-7.9,-48.4]],3.5,.7,[-1,1],B=>B[1]>-61);const at=a.flush();return at.name="Castello normanno-svevo",at.position.set(e[0],s,e[1]),at.rotation.y=n,i.add(at),v}function Rf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ye;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=au(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const p=au(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function au(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ge(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Cf=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,Ao=(i,t,e)=>typeof i=="number"?i:i(t,e);function we(i,t,e){const n=e*Math.PI/180,s=Math.sin(n),r=Math.cos(n),o=(h,u)=>[i+s*h+r*u,t-r*h+s*u],a=(h,u,d)=>{const[f,p]=o(h,d);return[f,u,p]};return{p2:o,p3:a,rect:(h,u,d,f)=>[o(h,d),o(u,d),o(u,f),o(h,f)],matrix:(h,u,d)=>new Ht().makeRotationY(-n).setPosition(...a(h,u,d))}}function Yt(i,t="plaster"){const e=t==="stone"||t==="roof"?Es(t):null,n=new Gn({color:i,map:e});return t==="smooth"?n:kn(n,t==="roof"?"tiles":"plaster")}class ws{parts=new Map;loose=new Map;tri(t,e,n,s){this.loose.has(t)||this.loose.set(t,[]),this.loose.get(t).push(...e,...n,...s)}quad(t,e,n,s,r){this.tri(t,e,n,s),this.tri(t,e,s,r)}face(t,e,...n){const[s,r,o]=n.map(l=>new W(...l)),c=r.sub(s).cross(o.sub(s)).dot(new W(...e))<0?[...n].reverse():n;for(let l=1;l<c.length-1;l++)this.tri(t,c[0],c[l],c[l+1])}add(t,e,n){const s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}walls(t,e,n,s,r=!1){const o=(Cf(e)>0?1:-1)*(r?-1:1);e.forEach((a,c)=>{const l=e[(c+1)%e.length],h=[(l[1]-a[1])*o,0,(a[0]-l[0])*o];this.face(t,h,[a[0],Ao(n,...a),a[1]],[l[0],Ao(n,...l),l[1]],[l[0],Ao(s,...l),l[1]],[a[0],Ao(s,...a),a[1]])})}cap(t,e,n,s=[],r=!1){const o=c=>c.map(l=>new Tt(...l)),a=[...e,...s.flat()];for(const c of nn.triangulateShape(o(e),s.map(o)))this.face(t,[0,r?-1:1,0],...c.map(l=>[a[l][0],n,a[l][1]]))}prism(t,e,n,s,r=t){this.walls(t,e,n,s),this.cap(r,e,s)}band(t,e,n,s,r){const o=Ve(e,r);this.walls(t,o,n,s),this.cap(t,o,s,[e]),this.cap(t,o,n,[e],!0)}roof(t,e,n,[s,r,o,a],c,l,{hip0:h=0,hip1:u=0,over:d=.35,ridgeV:f=(o+a)/2}={}){const p=(l-c)/Math.max(f-o,a-f),v=p*d,m=s-d,g=r+d,M=o-d,x=a+d,_=c-v,w=n.p3(h?s+h:m,l,f),E=n.p3(u?r-u:g,l,f),C=[n.p3(m,_,M),n.p3(g,_,M),n.p3(g,_,x),n.p3(m,_,x)],D=[0,1,0];this.face(t,D,C[0],C[1],E,w),this.face(t,D,C[3],C[2],E,w);const T=(O,R,N,H,z,b)=>{if(O)return this.face(t,D,N,H,z);const A=n.p3(b,0,0),I=n.p3(0,0,0);this.face(e,[A[0]-I[0],0,A[2]-I[2]],n.p3(R,c,o),n.p3(R,c,a),n.p3(R,l,f))};T(h,s,C[0],C[3],w,-1),T(u,r,C[1],C[2],E,1);const y=[0,-1,0];this.face(t,y,C[0],C[1],E,w),this.face(t,y,C[3],C[2],E,w)}panel(t,e,n,s,r,o,a=.06,c=0){const l=Math.hypot(...o),h=[o[0]/l*a,o[1]/l*a],u=(f,p)=>[e[0]+(n[0]-e[0])*f+h[0],p,e[1]+(n[1]-e[1])*f+h[1]],d=c?Array.from({length:9},(f,p)=>{const v=Math.PI*p/8;return u((1+Math.cos(v))/2,r-c+c*Math.sin(v))}):[u(1,r),u(0,r)];this.face(t,[o[0],0,o[1]],u(0,s),u(1,s),...d)}build(t){const e=new Hi;for(const n of new Set([...this.parts.keys(),...this.loose.keys()])){const s=this.parts.get(n)??[],r=this.loose.get(n);if(r){const a=new ye;a.setAttribute("position",new $t(r,3)),a.computeVertexNormals(),s.push(a)}if(!t[n])throw new Error(`Materiale mancante: ${n}`);const o=new Pe(v_(Rf(s)),t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}}function v_(i,t=4.8){const e=i.getAttribute("position"),n=new Float32Array(e.count*2),[s,r,o]=[new W,new W,new W],a=new W,c=new W,l=new W(0,1,0);for(let h=0;h<e.count;h+=3){const u=[s,r,o].map((d,f)=>d.fromBufferAttribute(e,h+f));a.subVectors(r,s).cross(c.subVectors(o,s)).normalize(),c.crossVectors(l,a),c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize(),a.cross(c),u.forEach((d,f)=>{n[2*(h+f)]=d.dot(c)/t,n[2*(h+f)+1]=d.dot(a)/t})}return i.setAttribute("uv",new Ge(n,2))}function Ve(i,t){const e=Cf(i)>0?1:-1,n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,(r[0]-o[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),c=s(r,i[(o+1)%n]),l=t/Math.max(.35,1+a[0]*c[0]+a[1]*c[1]);return[r[0]+(a[0]+c[0])*l,r[1]+(a[1]+c[1])*l]})}const Lr=[130.4,70.7],Sr=57.1194*Math.PI/180,$o=(i,t)=>[Lr[0]+Math.cos(Sr)*i+Math.sin(Sr)*t,Lr[1]-Math.sin(Sr)*i+Math.cos(Sr)*t],__=[[41.62,35.36],[40.49,44.74],[26.05,43.54],[25.45,47.84],[19.05,46.79],[14.17,75.75],[12.43,76.69],[5.42,75.7],[3.02,70.31],[1.91,65.11],[9.2,66.12],[9.34,66.78],[12.22,66.67],[15.32,48.39],[7.51,45.97],[7.94,44.25],[9.05,44.13],[10.21,33.87],[25.9,34.6],[26.98,22.32],[15.44,21.93],[15.63,13.44],[27.78,14.02],[27.84,3.58],[40.23,1.75],[41.74,14.85]],wn={u:-.085,v:-30.325,turn:Math.atan2(1.67,23.37)},br=i=>wn.v+(i-wn.u)*Math.tan(wn.turn);function Ro(i,t,e,n){const s=o=>n?o[t]>=e:o[t]<=e,r=[];return i.forEach((o,a)=>{const c=i[(a+1)%i.length];if(s(o)&&r.push(o),s(o)!==s(c)){const l=(e-o[t])/(c[t]-o[t]);r.push([o[0]+(c[0]-o[0])*l,o[1]+(c[1]-o[1])*l])}}),r}function Gs(i,t,e,n,s){let r=i;return r=Ro(r,0,t,!0),r=Ro(r,0,e,!1),r=Ro(r,1,n,!0),r=Ro(r,1,s,!1),r}const cu=[15983300,14929846,15058318,15785929,14394498,15258555,14469549,15325632],lu=3.4;function x_(i,t,{ring:e,h:n,kind:s,seed:r}){const o=An(r),a=e.map(E=>t(...E)),c=Math.min(...a),l=a.reduce((E,C)=>E+C,0)/a.length+n,{planes:h,rise:u}=Dl(e,s,.3,o),d=new zt(cu[Math.floor(o()*cu.length)]).multiplyScalar(.94+o()*.12),f=[d.r,d.g,d.b],p=c-1,v=1-Math.floor(o()*8)/8,m=Math.floor(o()*8)/8,g=nn.isClockWise(e.map(E=>new Tt(...E)))?-1:1;e.forEach((E,C)=>{const D=e[(C+1)%e.length],T=Math.hypot(D[0]-E[0],D[1]-E[1]);if(T<.5)return;const y=Math.max(1,Math.round(T/lu)),O=[(D[1]-E[1])*-g,0,(E[0]-D[0])*-g],R=Mf(E,D,h);for(let N=0;N<R.length-1;N++){const H=R[N],z=R[N+1];if(z-H<.001)continue;const b=Y=>[E[0]+(D[0]-E[0])*Y,E[1]+(D[1]-E[1])*Y],[A,I]=[b(H),b(z)],L=l+xs(h,b(H+(z-H)*.001)),U=l+xs(h,b(z-(z-H)*.001)),V=Y=>v-(l-Y)/(lu*1.03*8);i.poly("plaster",O,[[A[0],p,A[1]],[I[0],p,I[1]],[I[0],U,I[1]],[A[0],L,A[1]]],f,[[m+y*H/8,V(p)],[m+y*z/8,V(p)],[m+y*z/8,V(U)],[m+y*H/8,V(L)]])}});const M=.85+o()*.2;for(const{plane:E,triangle:C}of Ul(e,[],h))i.poly("roof",[0,1,0],C.map(([D,T])=>[D,l+je(E,[D,T]),T]),[M,M*.98,M*.96]);const[x,_]=[e.reduce((E,C)=>E+C[0],0)/e.length,e.reduce((E,C)=>E+C[1],0)/e.length],w=[x+(o()-.5)*2,_+(o()-.5)*3];if(o()<.75){const E=l+xs(h,w)-.25;i.box("wall",[w[0]-.3,w[0]+.3],[E,E+1.5],[w[1]-.3,w[1]+.3],14272171),i.box("dark",[w[0]-.34,w[0]+.34],[E+1.5,E+1.62],[w[1]-.34,w[1]+.34],4864819)}return{ring:e,top:l+u+1.7}}function nc(i,t,[e,n,s,r],o,a=1.8){const c=(d,f)=>Math.hypot(d[0]-f[0],d[1]-f[1]),l=Math.max(1,Math.ceil(Math.max(c(e,n),c(r,s))/a)),h=Math.max(1,Math.ceil(Math.max(c(n,s),c(e,r))/a)),u=(d,f)=>{const p=(1-f)*((1-d)*e[0]+d*n[0])+f*((1-d)*r[0]+d*s[0]),v=(1-f)*((1-d)*e[1]+d*n[1])+f*((1-d)*r[1]+d*s[1]);return[p,t(p,v)+.05,v]};for(let d=0;d<l;d++)for(let f=0;f<h;f++){const p=[u(d/l,f/h),u((d+1)/l,f/h),u((d+1)/l,(f+1)/h),u(d/l,(f+1)/h)];i.poly("paving",[0,1,0],p,o,p.map(([v,,m])=>[v/6.4,m/6.4]))}}function M_(i,t,e,n){const s=Ve(e,-.9),r=(a,c)=>t(a,c)+3.2+2*(.5+.5*Math.sin(a*.55+c*.9)),o=[.66,.6,.54];for(const a of n){const c=e[a],l=e[(a+1)%e.length],h=s[a],u=s[(a+1)%e.length];i.poly("stone",[l[1]-c[1],0,-(l[0]-c[0])],[[c[0],t(...c)-.8,c[1]],[l[0],t(...l)-.8,l[1]],[l[0],r(...l),l[1]],[c[0],r(...c),c[1]]],o),i.poly("stone",[-(l[1]-c[1]),0,l[0]-c[0]],[[h[0],t(...h)-.8,h[1]],[u[0],t(...u)-.8,u[1]],[u[0],r(...u),u[1]],[h[0],r(...h),h[1]]],[o[0]*.9,o[1]*.9,o[2]*.9]),i.poly("stone",[0,1,0],[[c[0],r(...c),c[1]],[l[0],r(...l),l[1]],[u[0],r(...u),u[1]],[h[0],r(...h),h[1]]],[o[0]*1.1,o[1]*1.08,o[2]*1.05])}return{ring:e,top:Math.max(...e.map(a=>r(...a)))+.6}}function y_(i,t){const e=__,s=[{ring:Gs(e,27.8,45,1,24),h:8.2,kind:"gable",seed:11},{ring:Gs(e,27.8,45,24,50),h:7.6,kind:"gable",seed:12},{ring:Gs(e,15.5,27.9,13,22.3),h:7.4,kind:"hip",seed:13},{ring:Gs(e,7,27,34.2,49),h:8,kind:"gable",seed:14},{ring:Gs(e,0,20,49,66.5),h:7,kind:"gable",seed:15},{ring:Gs(e,0,20,66.5,80),h:7.4,kind:"hip",seed:16},{ring:[[13.6,-2.2],[28.3,-2.2],[27.78,14.02],[15.63,13.44],[15.63,9.3],[13.5,9.3]],h:8.2,kind:"hip",seed:17}].map(a=>x_(i,t,a)),o=M_(i,t,[[13.56,-17.67],[24.66,-16.77],[24.97,-8.73],[28.59,-8.63],[28.3,-2.2],[13.6,-2.2]],[0,1,2,3]);return s.push({...o,holes:[[[14.5,-16.6],[24,-15.8],[24.1,-9],[27.7,-9],[27.5,-2.2],[14.5,-2.2]]]}),nc(i,t,[[14.4,-16.3],[24,-15.5],[24.1,-9.4],[14.4,-9.4]],[.55,.5,.45]),nc(i,t,[[14.4,-9.4],[27.7,-9.4],[27.5,-3.1],[14.4,-3.1]],[.55,.5,.45]),nc(i,t,[[12.7,22.1],[26.8,22.4],[25.8,34.4],[11.9,33.9]],[.8,.76,.7]),s}const S_={stone:8,roof:4.8,plaster:6,wall:6,dark:6,paving:6.4};class Pf{o;ea;ed;constructor(t,e,n){this.o=t,this.ea=e,this.ed=n}p([t,e,n]){return[this.o[0]+t*this.ea[0]+n*this.ed[0],e,this.o[1]+t*this.ea[1]+n*this.ed[1]]}d([t,e,n]){return[t*this.ea[0]+n*this.ed[0],e,t*this.ea[1]+n*this.ed[1]]}}const Co=new zt,b_=(i,t=1)=>typeof i!="number"?[i[0]*t,i[1]*t,i[2]*t]:(Co.setHex(i),[Co.r*t,Co.g*t,Co.b*t]);class E_{frame=null;data=new Map;bucket(t){return this.data.has(t)||this.data.set(t,{p:[],n:[],c:[],uv:[]}),this.data.get(t)}get triangles(){let t=0;for(const e of this.data.values())t+=e.p.length/9;return t}poly(t,e,n,s,r){const o=this.frame;let a=o?n.map(m=>o.p(m)):n;const c=o?o.d(e):e,l=[0,0,0];for(let m=0;m<a.length;m++){const g=a[m],M=a[(m+1)%a.length];l[0]+=(g[1]-M[1])*(g[2]+M[2]),l[1]+=(g[2]-M[2])*(g[0]+M[0]),l[2]+=(g[0]-M[0])*(g[1]+M[1])}const h=Math.hypot(...l);if(h<1e-9)return;let u=a.map((m,g)=>g);l[0]*c[0]+l[1]*c[1]+l[2]*c[2]<0&&(u=u.reverse(),l[0]=-l[0],l[1]=-l[1],l[2]=-l[2]);const d=[l[0]/h,l[1]/h,l[2]/h];a=u.map(m=>a[m]);const f=r?u.map(m=>r[m]):this.drape(t,d,a),p=this.bucket(t),v=b_(s);for(let m=1;m<a.length-1;m++)for(const g of[0,m,m+1])p.p.push(...a[g]),p.n.push(...d),p.c.push(...v),p.uv.push(...f[g])}drape(t,e,n){const s=S_[t];let r=[e[2],0,-e[0]];const o=Math.hypot(r[0],r[2]);o<.001?r=[1,0,0]:r=[r[0]/o,0,r[2]/o];const a=[e[1]*r[2]-e[2]*r[1],e[2]*r[0]-e[0]*r[2],e[0]*r[1]-e[1]*r[0]];return n.map(c=>[(c[0]*r[0]+c[1]*r[1]+c[2]*r[2])/s,(c[0]*a[0]+c[1]*a[1]+c[2]*a[2])/s])}quad(t,e,n,s,r,o,a,c){this.poly(t,e,[n,s,r,o],a,c)}box(t,[e,n],[s,r],[o,a],c,l={}){const h=(u,d,f)=>[u,d,f];this.poly(t,[1,0,0],[h(n,s,o),h(n,s,a),h(n,r,a),h(n,r,o)],c),this.poly(t,[-1,0,0],[h(e,s,o),h(e,s,a),h(e,r,a),h(e,r,o)],c),this.poly(t,[0,1,0],[h(e,r,o),h(n,r,o),h(n,r,a),h(e,r,a)],c),this.poly(t,[0,0,1],[h(e,s,a),h(n,s,a),h(n,r,a),h(e,r,a)],c),l.back!==!1&&this.poly(t,[0,0,-1],[h(e,s,o),h(n,s,o),h(n,r,o),h(e,r,o)],c),l.bottom&&this.poly(t,[0,-1,0],[h(e,s,o),h(n,s,o),h(n,s,a),h(e,s,a)],c)}walls(t,e,n,s,r,o={}){const a=o.closed??!0,c=a?w_(e)>0?1:-1:o.side??1,l=a?e.length:e.length-1;for(let h=0;h<l;h++){const u=e[h],d=e[(h+1)%e.length],f=Math.hypot(d[0]-u[0],d[1]-u[1]);if(f<.001)continue;const p=[(d[1]-u[1])*c,0,(u[0]-d[0])*c],v=[[u[0],n(...u),u[1]],[d[0],n(...d),d[1]],[d[0],s(...d),d[1]],[u[0],s(...u),u[1]]];this.poly(t,p,v,r,o.uvOf?.(h,f,Math.min(v[0][1],v[1][1]),Math.max(v[2][1],v[3][1])))}}cap(t,e,n,s,r=!1){const o=e.map(([a,c])=>new Tt(a,c));for(const[a,c,l]of nn.triangulateShape(o,[]))this.poly(t,[0,r?-1:1,0],[[e[a][0],n,e[a][1]],[e[c][0],n,e[c][1]],[e[l][0],n,e[l][1]]],s)}meshes(t){const e=new Hi;for(const[n,s]of this.data){const r=new ye;r.setAttribute("position",new $t(s.p,3)),r.setAttribute("normal",new $t(s.n,3)),r.setAttribute("color",new $t(s.c,3)),r.setAttribute("uv",new $t(s.uv,2));const o=new Pe(r,t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}}const w_=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;function Lf(i,t,e){if(typeof document>"u")return null;const n=An(t),s=document.createElement("canvas");s.width=s.height=i;const r=s.getContext("2d");r.fillStyle=e.mortar,r.fillRect(0,0,i,i);const o=e.palette.reduce((f,[p])=>f+p,0),a=()=>{let f=n()*o;for(const[p,v]of e.palette)if(f-=p,f<=0)return v;return e.palette[0][1]},c=[];for(let f=0;f<i;){const p=e.courses[Math.floor(n()*e.courses.length)];c.push(i-f-p<e.courses[0]*.6?i-f:p),f+=c[c.length-1]}let l=0;for(const f of c){const p=[];for(let m=0;m<i;){const g=e.blocks[0]+n()*(e.blocks[1]-e.blocks[0]);p.push(i-m-g<e.blocks[0]*.6?i-m:g),m+=p[p.length-1]}let v=0;for(const m of p){const[g,M,x]=a(),_=(n()-.5)*11,w=r.createLinearGradient(0,l,0,l+f);w.addColorStop(0,`rgb(${g+_+10},${M+_+9},${x+_+8})`),w.addColorStop(1,`rgb(${g+_-8},${M+_-8},${x+_-8})`),r.fillStyle=w,r.fillRect(v+1.5,l+1.5,m-3,f-3),v+=m}l+=f}for(let f=0;f<e.stains;f++){const p=n()*i,v=6+n()*26,m=60+n()*260,g=n()*i,M=r.createLinearGradient(0,g,0,g+m);M.addColorStop(0,"rgba(70,60,50,0)"),M.addColorStop(.3,`rgba(70,60,50,${.05+n()*.1})`),M.addColorStop(1,"rgba(70,60,50,0)"),r.fillStyle=M,r.fillRect(p,g,v,m),g+m>i&&r.fillRect(p,g-i,v,m)}const h=r.getImageData(0,0,i,i),u=h.data;for(let f=0;f<u.length;f+=4){const p=(n()-.5)*e.grain;u[f]+=p,u[f+1]+=p,u[f+2]+=p}r.putImageData(h,0,0);const d=new wl(s);return d.wrapS=d.wrapT=Ti,d.colorSpace=Xe,d.anisotropy=4,d}const T_=()=>Lf(1024,4417,{mortar:"#a69c8b",courses:[38,44,50,56],blocks:[75,190],grain:14,stains:44,palette:[[60,[208,198,181]],[16,[196,189,175]],[12,[216,197,174]],[3,[178,171,159]],[2,[206,174,146]],[9,[222,214,198]]]}),A_=()=>Lf(1024,8821,{mortar:"#8d857a",courses:[86,104,120,138],blocks:[96,230],grain:16,stains:0,palette:[[60,[204,197,184]],[20,[192,187,176]],[10,[212,204,189]],[6,[178,171,160]],[4,[198,184,164]]]});function R_(){const i=(t,e=16777215)=>new Gn({color:e,map:t,vertexColors:!0});return{stone:kn(i(T_(),16183788),"plaster"),roof:kn(i(Es("roof"),13413267),"tiles"),plaster:kn(i(Es("plaster")),"plaster"),wall:kn(i(null),"plaster"),dark:i(null),paving:i(A_())}}const ke={half:11.85,nave:5.35,aisle:12.7,eave:16.4,apex:18.1,cornice:9.2,outerEave:9.97,thick:1.6},he=i=>[i*1.34,i*1.31,i*1.26],gs=[.42,.41,.4],hu=[1.06,1.05,1.03],If=2498848,C_=4073248,P_=5466249,ll=2763312,uu=2300180;function ic(i,t,e,n,s=6){const r=n-e,o=(r*r+i*i)/(2*i),a=Math.acos((o-i)/o),c=[],l=[];for(let h=0;h<=s;h++){const u=a*h/s,d=i-o+o*Math.cos(u),f=e+o*Math.sin(u);l.push([d,f]),c.push([-d,f])}return[[-i,t],...c,...l.reverse().slice(1),[i,t]]}function L_(i,t,e,n,s){for(let r=0;r<t.length-1;r++)i.quad("stone",[0,0,1],[t[r][0],t[r][1],n],[t[r+1][0],t[r+1][1],n],[e[r+1][0],e[r+1][1],n],[e[r][0],e[r][1],n],s)}function I_(i,t,e,n,s,r,o){for(let a=0;a<t.length-1;a++){const[c,l]=[t[a],t[a+1]],h=r?-1:1,u=[h*((c[0]+l[0])/2-s[0]),h*((c[1]+l[1])/2-s[1]),0];i.quad("stone",u,[c[0],c[1],e],[l[0],l[1],e],[l[0],l[1],n],[c[0],c[1],n],o)}}function fu(i,t,e,n,s){const r=p=>p.map(([v,m])=>[v+t,m]),o=[...e.map(p=>r(ic(p.hw,0,p.spring,p.apex))),r(ic(n.hw,0,n.spring,n.apex))],a=[t,n.spring*.8],c=[0,...e.map(p=>p.depth),.04];e.forEach((p,v)=>L_(i,o[v],o[v+1],p.depth,he(p.tint))),o.forEach((p,v)=>I_(i,p,c[v],c[v+1],a,c[v+1]<c[v],he(v?.82:.92)));const l=o[o.length-1];i.poly("dark",[0,0,1],l.map(([p,v])=>[p,v,.05]),If);const h=r(ic(n.hw*.93,.05,n.spring,n.apex-.12));i.poly("dark",[0,0,1],h.map(([p,v])=>[p,v,.1]),C_);const u=n.spring;i.box("dark",[t-.025,t+.025],[.05,u],[.1,.13],ll);const d=s,f=Math.floor((u-.4)/.6);for(let p=1;p<d;p++){const v=t-n.hw*.93+n.hw*1.86*p/d;Math.abs(v-t)>.06&&i.box("dark",[v-.014,v+.014],[.2,u],[.1,.12],uu)}for(let p=0;p<=f;p++)i.box("dark",[t-n.hw*.93,t+n.hw*.93],[.3+p*.6-.014,.3+p*.6+.014],[.1,.12],uu);for(const p of[t-.18,t+.18])Ol(i,p,1.24,.085,.14,"dark",9728071,12),i.box("dark",[p-.023,p+.023],[1.01,1.26],[.14,.21],11637600);for(const p of[-1,1])e.slice(0,3).forEach((v,m)=>{if(m===1)return;const g=(e[m].hw+e[m+1].hw)/2,M=t+p*g;i.box("stone",[M-.1,M+.1],[.15,v.spring-.22],[0,v.depth+.05],he(1.1)),i.box("stone",[M-.17,M+.17],[v.spring-.22,v.spring+.08],[0,v.depth+.1],he(1.04))})}function Ol(i,t,e,n,s,r,o,a=24){i.poly(r,[0,0,1],Array.from({length:a},(c,l)=>[t+n*Math.cos(l*2*Math.PI/a),e+n*Math.sin(l*2*Math.PI/a),s]),o)}function Vi(i,t,e,n,s,r,o,a=32){for(let c=0;c<a;c++){const l=c*2*Math.PI/a,h=(c+1)*2*Math.PI/a,u=(d,f)=>[t+d*Math.cos(f),e+d*Math.sin(f),r];i.quad("stone",[0,0,1],u(s,l),u(s,h),u(n,h),u(n,l),o),i.quad("stone",[Math.cos((l+h)/2),Math.sin((l+h)/2),0],[t+s*Math.cos(l),e+s*Math.sin(l),0],[t+s*Math.cos(h),e+s*Math.sin(h),0],u(s,h),u(s,l),he(.9))}}function D_(i,t){Ol(i,0,t,1.9,.06,"dark",P_,32);for(let n=-1;n<=1;n++){const s=n*1.9/2,r=Math.sqrt(1.9*1.9-s*s);i.box("dark",[s-.028,s+.028],[t-r,t+r],[.06,.09],ll),i.box("dark",[-r,r],[t+s-.028,t+s+.028],[.06,.09],ll)}Vi(i,0,t,1.9,1.9+.2,.1,he(.62)),Vi(i,0,t,1.9+.2,1.9+.75,.12,he(1.32)),Vi(i,0,t,1.9+.75,1.9+.87,.1,he(.7)),Vi(i,0,t,1.9+.87,1.9+1.4,.2,he(1.24)),Vi(i,0,t,1.9+1.4,1.9+1.62,.26,he(.86)),U_(i,t,1.9+1.62,1.9+1.95,.5)}function U_(i,t,e,n,s){const o=(a,c)=>[a*Math.cos(c*Math.PI/18),t+a*Math.sin(c*Math.PI/18)];for(let a=0;a<18;a++){const[c,l,h,u]=[o(e,a),o(e,a+1),o(n,a+1),o(n,a)],d=(a+.5)*Math.PI/18,f=([p,v],m)=>[p,v,m];i.quad("stone",[0,0,1],f(c,s),f(l,s),f(h,s),f(u,s),he(.74)),i.quad("stone",[Math.cos(d),Math.sin(d),0],f(u,0),f(h,0),f(h,s),f(u,s),gs),i.quad("stone",[-Math.cos(d),-Math.sin(d),0],f(c,0),f(l,0),f(l,s),f(c,s),he(.8))}}function N_(i,t,e){Ol(i,t,e,.73,.06,"dark",If,32);const n=(s,r)=>{const o=s*Math.PI/32,a=r?.42+Math.sqrt(Math.abs(Math.cos(4*o)))*.18:.74;return[t+a*Math.cos(o),e+a*Math.sin(o),.15]};for(let s=0;s<64;s++)i.quad("stone",[0,0,1],n(s,!0),n(s+1,!0),n(s+1,!1),n(s,!1),he(.61));Vi(i,t,e,.72,1.12,.12,he(1.3),20),Vi(i,t,e,1.12,1.24,.1,he(.66),20),Vi(i,t,e,1.24,1.62,.28,he(1.12),20)}function du(i,t,e,n){const s=[[0,-.4],[.78,-.4],[.78,n-.5],[0,n]],r=(o,a,c)=>{const l=[0,-(a[0]-o[0]),a[1]-o[1]];i.quad("stone",l,[t,o[1],o[0]],[e,o[1],o[0]],[e,a[1],a[0]],[t,a[1],a[0]],c)};s.forEach((o,a)=>{const c=s[(a+1)%s.length];a!==3&&r(o,c,a===2?gs:he(.98))});for(const[o,a]of[[t,-1],[e,1]])i.poly("stone",[a,0,0],s.map(([c,l])=>[o,l,c]),he(.88));i.box("stone",[t-.06,e+.06],[-.4,.6],[0,.9],he(.84)),i.box("stone",[t-.08,e+.08],[5.5,5.66],[0,.92],gs)}function F_(i,t,e,n){const s=[[t-.3,e+.45,.8],[t+.3,e+.45,.8],[t+.3,e-.1,.8],[t,e-.5,.8],[t-.3,e-.1,.8]];i.poly("dark",[0,0,1],s,n?9058864:4153228),i.poly("dark",[0,0,1],s.map(([r,o,a])=>[t+(r-t)*.62,e+(o-e)*.62-.02,a+.01]),n?12888674:13618621)}function O_(i){const t=Math.cos(wn.turn),e=Math.sin(wn.turn),n=ke;i.frame=new Pf([wn.u,wn.v],[t,e],[e,-t]);const s=n.half,r=n.nave;i.box("stone",[-s,s],[-.4,n.cornice],[-1.6,0],he(1),{back:!1});for(const a of[-1,1]){const c=(l,h,u)=>[a*l,h,u];i.poly("stone",[0,0,1],[c(r,n.cornice,0),c(s,n.cornice,0),c(s,n.outerEave,0),c(r,n.aisle,0)],he(1)),i.poly("stone",[a,0,0],[c(s,n.cornice,-1.6),c(s,n.cornice,0),c(s,n.outerEave,0),c(s,n.outerEave,-1.6)],he(.95)),i.poly("stone",[0,1,0],[c(r,n.aisle+.06,.15),c(s,n.outerEave+.06,.15),c(s,n.outerEave+.06,-1.6),c(r,n.aisle+.06,-1.6)],he(.8)),i.poly("stone",[0,0,1],[c(r,n.aisle-.02,.15),c(s,n.outerEave-.02,.15),c(s,n.outerEave+.2,.3),c(r,n.aisle+.2,.3)],gs)}i.box("stone",[-r,r],[n.cornice,12.6],[-1.6,0],he(1),{back:!1}),i.box("stone",[-r,r],[12.6,n.eave],[-1.6,0],hu,{back:!1});const o=(a,c,l)=>[a,c,l];i.poly("stone",[0,0,1],[o(-r,n.eave,0),o(r,n.eave,0),o(0,n.apex,0)],hu);for(const a of[-1,1]){const c=o(a*r,n.eave,0),l=o(0,n.apex,0);i.poly("stone",[a,1,0],[[c[0]+a*.12,c[1]-.02,.18],[0,n.apex+.22,.18],[0,n.apex+.22,-1.6],[c[0]+a*.12,c[1]-.02,-1.6]],he(.72)),i.poly("stone",[0,0,1],[[c[0]+a*.12,c[1]-.02,.18],[0,n.apex+.22,.18],[l[0],l[1],.18],[c[0],c[1]-.26,.18]],gs)}for(const a of[-1,1])du(i,a*9.25,a*s,8.1),du(i,a*4.55,a*5.95,8.1),F_(i,a*5.25,4.4,a>0),i.box("stone",[a*3.55-.1,a*3.55+.1],[n.cornice+.2,12.6],[0,.22],he(1.08)),i.box("stone",[a*3.55-.15,a*3.55+.15],[10.8,11],[0,.26],he(1.1)),N_(i,a*7.45,7.3);i.box("stone",[-s,s],[n.cornice-.35,n.cornice-.1],[0,.24],he(1.12)),i.box("stone",[-s,s],[n.cornice-.1,n.cornice+.06],[0,.36],gs);for(const a of[-1,1])i.box("stone",a<0?[-4.5,-2.6]:[2.6,4.5],[6.9,7.06],[0,.22],gs);i.box("stone",[-s,s],[3.95,4.05],[0,.1],he(1.04)),i.box("stone",[-s,s],[-.4,.6],[0,.12],he(.86)),D_(i,12.2),fu(i,0,[{hw:2.9,spring:3.9,apex:6.9,depth:.36,tint:1.22},{hw:2.55,spring:3.7,apex:6.55,depth:.22,tint:.9},{hw:2.25,spring:3.5,apex:6.25,depth:.36,tint:1.25},{hw:1.95,spring:3.3,apex:5.95,depth:.14,tint:.85}],{hw:1.7,spring:3.1,apex:5.6},6);for(const a of[-1,1])fu(i,a*7.75,[{hw:1.7,spring:2.8,apex:4.65,depth:.3,tint:1.22},{hw:1.5,spring:2.65,apex:4.45,depth:.18,tint:.9},{hw:1.32,spring:2.5,apex:4.25,depth:.3,tint:1.25},{hw:1.15,spring:2.4,apex:4.1,depth:.12,tint:.85}],{hw:1,spring:2.3,apex:3.95},2);i.box("stone",[-.1,.1],[n.apex+.2,n.apex+2],[-.1,.1],he(.9)),i.box("stone",[-.5,.5],[n.apex+1.35,n.apex+1.55],[-.1,.1],he(.9)),i.frame=null}const Kn=ke.nave,qn=i=>br(i)+ke.thick/Math.cos(wn.turn),gr=i=>ke.aisle-.42*(Math.abs(i)-Kn),En=i=>[i,i*.97,i*.94],Nn={half:7.1,cv:15.3},We={nave:15126961,trim:15786440,tiburio:14467750,tiburioTrim:15718581,cornice:13872514,window:3814192};function Si(i,t,e,n,s,r,o,a,c,l,h,u){const d=(p,v)=>[e[0]+n[0]*(r+p)+s[0]*h,v,e[1]+n[1]*(r+p)+s[1]*h],f=[d(-o,a),d(o,a)];if(l>0)for(let p=0;p<=8;p++){const v=Math.PI*p/8;f.push(d(o*Math.cos(v),c-l+l*Math.sin(v)))}else f.push(d(o,c),d(-o,c));i.poly(t,[s[0],0,s[1]],f,u)}const Df=(i,t,e,n,s,r,o,a)=>{Si(i,"wall",t,e,n,s,r+.14,o-.12,a+.14,r+.14,.02,We.trim),Si(i,"dark",t,e,n,s,r,o,a,r,.05,We.window)};function Xr(i,[t,e,n,s],r,o,a,c){const l=(t+e)/2,h=(n+s)/2,u=(e-t)/2,d=(s-n)/2,f=Math.min(u,d),p=o/f,v=r-p*a,m=r+o,g=u+a,M=d+a,x=[[l-g,v,h-M],[l+g,v,h-M],[l+g,v,h+M],[l-g,v,h+M]],_=u>d,w=_?[l-(u-f),m,h]:[l,m,h-(d-f)],E=_?[l+(u-f),m,h]:[l,m,h+(d-f)],C=[0,1,0],D=Math.abs(u-d)<1e-6,T=(...y)=>i.poly("roof",C,y,c);if(D){for(let y=0;y<4;y++)T(x[y],x[(y+1)%4],w);return}_?(T(x[0],x[1],E,w),T(x[3],x[2],E,w),T(x[0],x[3],w),T(x[1],x[2],E)):(T(x[0],x[3],E,w),T(x[1],x[2],E,w),T(x[0],x[1],w),T(x[3],x[2],E))}function z_(i,[t,e,n,s],r,o,a,c,l,h=[!0,!0]){const u=(t+e)/2,d=(o-r)/((e-t)/2),f=r-d*a,p=(e-t)/2+a,v=[0,1,0];for(const m of[-1,1])i.poly("roof",v,[[u+m*p,f,n-a],[u,o,n-a],[u,o,s+a],[u+m*p,f,s+a]],c);h.forEach((m,g)=>{m&&i.poly("wall",[0,0,g?1:-1],[[t,r,g?s:n],[e,r,g?s:n],[u,o,g?s:n]],l)})}function B_(i,t){const e=Nn.cv-Nn.half,n=(ke.apex-ke.eave)/Kn,s=(o,a)=>t(o,a)-.8;i.walls("stone",[[11.6,-29.49],[11.68,-24.48],[13.22,-24.21],[13.56,-17.67],[13.5,9.3]],s,gr,En(.74),{closed:!1}),i.walls("stone",[[-12.24,9.3],[-11.77,-31.16]],s,gr,En(.78),{closed:!1});for(const o of[-10,2]){const a=13.56-.06*(o+17.67)/26.97;Si(i,"stone",[a,0],[0,1],[1,0],o,.95,4.4,8.3,.95,.03,11034435),Si(i,"dark",[a,0],[0,1],[1,0],o,.55,4.9,8,.55,.06,We.window)}const r=o=>{const a=o>0?[[12.1,qn(12.1)],[12.18,-24.48],[13.72,-24.21],[14.06,-17.67],[14,9.3]]:[[-12.74,9.3],[-12.29,qn(-12.29)]],c=o>0?[[Kn,qn(Kn)],...a,[Kn,9.3]]:[[-Kn,qn(-Kn)],[-Kn,9.3],...a],l=c.map(([h,u])=>new Tt(h,u));for(const[h,u,d]of nn.triangulateShape(l,[]))i.poly("roof",[0,1,0],[h,u,d].map(f=>[c[f][0],gr(c[f][0]),c[f][1]]),En(.86));i.walls("wall",a,h=>gr(h)-.24,gr,We.trim,{closed:!1})};r(1),r(-1),i.box("roof",[-.2,.2],[ke.apex-.12,ke.apex+.2],[qn(0),e],En(.78));for(let o=-25;o<=3;o+=5.6){const a=-11.77-.0116*(o+31.16);Si(i,"wall",[a,0],[0,1],[-1,0],o,.66,3.9,8.5,.66,.03,We.trim),Si(i,"dark",[a,0],[0,1],[-1,0],o,.46,4.3,8.2,.46,.06,We.window)}for(const o of[-1,1]){const a=o*Kn,c=qn(a),l=e;i.poly("wall",[o,0,0],[[a,12.3,c],[a,12.3,l],[a,ke.eave,l],[a,ke.eave,c]],We.nave);const h=11,u=c+.9,d=l-.9;for(let v=0;v<=h;v++){const m=u+(d-u)*v/h;i.box("wall",o>0?[a,a+.16]:[a-.16,a],[12.6,ke.eave-.55],[m-.24,m+.24],We.trim)}for(let v=0;v<h;v++)Df(i,[a,0],[0,1],[o,0],u+(d-u)*(v+.5)/h,.4,13.6,14.9);i.box("wall",o>0?[a,a+.3]:[a-.3,a],[ke.eave-.65,ke.eave-.1],[c,l],We.trim);for(let v=c+.5;v<l-.3;v+=.72)i.box("dark",o>0?[a+.3,a+.31]:[a-.31,a-.3],[ke.eave-.55,ke.eave-.25],[v,v+.34],We.cornice);const f=o*(Kn+.6),p=ke.eave-.6*n;i.poly("wall",[o,0,0],[[f,p-.26,qn(f)],[f,p-.26,l],[f,p,l],[f,p,qn(f)]],We.trim),i.poly("roof",[0,1,0],[[f,p,qn(f)],[0,ke.apex,qn(0)],[0,ke.apex,l],[f,p,l]],En(1))}}function k_(i,t){const{half:e,cv:n}=Nn,s=9,r=25,o=n-e,a=n+e,c=[{at:[-e,0],t:[0,1],n:[-1,0]},{at:[e,0],t:[0,1],n:[1,0]},{at:[0,o],t:[1,0],n:[0,-1]},{at:[0,a],t:[1,0],n:[0,1]}];i.walls("wall",[[-e,o],[e,o],[e,a],[-e,a]],(l,h)=>Math.min(s,t(l,h)-.5),()=>r,We.tiburio);for(const{at:l,t:h,n:u}of c){const d=u[0]?n:0;Si(i,"wall",l,h,u,d,4.7,20.1,23.4,0,.04,We.tiburioTrim);for(let f=0;f<4;f++)Si(i,"dark",l,h,u,d+(f-1.5)*2.15,.68,20.5,23.1,.68,.09,We.window);for(let f=0;f<5;f++){const p=l[0]+h[0]*(d+(f-2)*2.15)+u[0]*.1,v=l[1]+h[1]*(d+(f-2)*2.15)+u[1]*.1,m=u[0]?[.09,.11]:[.11,.09];i.box("wall",[p-m[0],p+m[0]],[20.2,23.3],[v-m[1],v+m[1]],We.tiburioTrim)}for(let f=0;f<26;f++)Si(i,"dark",l,h,u,d+(f-12.5)*.52,.13,23.95,24.35,0,.51,We.window)}for(const[l,h,u,d]of[[19.85,20.1,.16,We.tiburioTrim],[23.85,24.45,.5,We.cornice]])for(const f of[-1,1])i.box("wall",f>0?[e,e+u]:[-e-u,-e],[l,h],[o-u,a+u],d),i.box("wall",[-e,e],[l,h],f>0?[a,a+u]:[o-u,o],d);Xr(i,[-e-.1,e+.1,o-.1,a+.1],r,3.4,.9,[1,1,1])}function V_(i,t){const n=(a,c)=>t(a,c)-.8,s=Nn.half,r=[[-13.21,9.29],[-s,9.3],[-s,21.6],[-9.15,21.25],[-13.79,21.02]],o=[[s,9.3],[15.63,9.3],[15.63,13.44],[15.44,21.93],[s,21.6]];for(const a of[r,o])i.walls("stone",a,n,()=>11,En(.8));Xr(i,[-13.6,-s,9.3,21.5],11,2.7,.45,En(.92)),Xr(i,[s,15.6,9.3,21.6],11,2.8,.45,En(.92)),Df(i,[-13.5,0],[0,1],[-1,0],15.3,.75,6.4,9.5)}function H_(i,t){const e=(s,r)=>t(s,r)-.8,n=[[12.85,21.78],[11.77,33.95],[10.21,33.87],[9.05,44.13],[-9.32,43.33],[-8.71,37.26],[-.07,37.92],[.24,33.06],[-6.7,32.69],[-9.16,26.47],[-9.15,21.25]];i.walls("stone",n,e,()=>10.4,En(.8)),z_(i,[-9.15,12.3,21.6,33.4],10.4,14.3,.45,En(.9),We.nave,[!1,!0]),Xr(i,[.2,10.4,33.4,37.6],9.8,1.8,.4,En(.88)),Xr(i,[-9.3,9.6,37.5,44.1],10.2,2.8,.45,En(.9))}function G_(i,t){B_(i,t),V_(i,t),k_(i,t),H_(i,t);const e=Nn.half+1,n=ke.aisle+.2;return[{ring:[[-6,br(-6)],[6,br(6)],[6,9.3],[-6,9.3]],top:ke.apex+.3},{ring:[[-11.77,-31.16],[-6,br(-6)],[-6,9.3],[-12.24,9.3]],top:n},{ring:[[6,br(6)],[11.6,-29.49],[11.68,-24.48],[13.22,-24.21],[13.56,-17.67],[13.5,9.3],[6,9.3]],top:n},{ring:[[-13.21,9.29],[-7.1,9.3],[-7.1,21.6],[-9.15,21.25],[-13.79,21.02]],top:14},{ring:[[Nn.half,9.3],[15.63,9.3],[15.63,13.44],[15.44,21.93],[Nn.half,21.6]],top:14.1},{ring:[[-e,Nn.cv-e],[e,Nn.cv-e],[e,Nn.cv+e],[-e,Nn.cv+e]],top:28.5},{ring:[[12.85,21.78],[12.2,33.4],[.2,33.4],[-6.7,32.69],[-9.16,26.47],[-9.15,21.25]],top:14.6},{ring:[[.24,33.06],[11.77,33.95],[10.21,33.87],[9.05,44.13],[-9.32,43.33],[-8.71,37.26],[-.07,37.92]],top:13.3}]}function W_(){const i=[{d0:0,d1:1.3,y:0}];let t=1.3;for(let e=1;e<=9;e++)i.push({d0:t,d1:t+.42,y:-.16*e}),t+=.42;i[i.length-1].d1=t=8.8;for(let e=1;e<=12;e++)i.push({d0:t,d1:t+.55,y:-1.44-.17*e}),t+=.55;return{levels:i,end:t}}const X_=[.5,.49,.46],q_=[.2,.195,.185],pu=[.92,.91,.89],sc=i=>{const t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};function Y_(i,t,e){const n=Math.cos(wn.turn),s=Math.sin(wn.turn),r=new Pf([wn.u,wn.v],[n,s],[s,-n]);i.frame=r;const o=(R,N)=>{const[H,,z]=r.p([R,0,N]);return t(H,z)},{levels:a,end:c}=W_(),l=13.2,h=-13.2,u=.05,d=Array.from({length:49},(R,N)=>h+(l-h)*N/48),f=(R,N)=>{const H=Math.max(0,Math.abs(R)-10.7);return N-sc((N-5)/3.8)*(2.5-Math.sqrt(Math.max(0,6.25-H*H)))},p=(R,N,H)=>Math.max(R,o(N,H)+u),v=(R,N)=>{for(let H=0;H<d.length-1;H++){const[z,b]=[d[H],d[H+1]],A=(I,L)=>[I,p(R.y,I,f(I,L)),f(I,L)];i.poly("paving",[0,1,0],[A(z,R.d0),A(b,R.d0),A(b,R.d1),A(z,R.d1)],N,[[z/6.4,R.d0/6.4],[b/6.4,R.d0/6.4],[b/6.4,R.d1/6.4],[z/6.4,R.d1/6.4]])}},m=(R,N)=>{const H=R.d1;for(let z=0;z<d.length-1;z++){const[b,A]=[d[z],d[z+1]],I=f(b,H),L=f(A,H),U=p(R.y,b,I),V=p(R.y,A,L),Y=p(N.y,b,I),st=p(N.y,A,L);U-Y<.004&&V-st<.004||i.poly("paving",[0,0,1],[[b,Y,I],[A,st,L],[A,V,L],[b,U,I]],q_)}},g=(R,N,H)=>{R={...R,d0:f(N,R.d0),d1:f(N,R.d1)};const z=p(R.y,N,R.d0),b=p(R.y,N,R.d1),A=o(N,R.d0)-.6,I=o(N,R.d1)-.6;z-A<.6&&b-I<.6||i.poly("stone",[H,0,0],[[N,A,R.d0],[N,I,R.d1],[N,b,R.d1],[N,z,R.d0]],[.66,.63,.59])};a.forEach((R,N)=>{v(R,N===0?pu:X_),N+1<a.length&&m(R,a[N+1]),g(R,l,1),g(R,h,-1)});const M=a[a.length-1];m(M,{y:-99});const x=h,_=17,w=24,E=Math.round((w-c)/1.5),C=Array.from({length:E+1},(R,N)=>c+N*(w-c)/E),D=Array.from({length:Math.round((_-x)/1.5)+1},(R,N)=>x+N*(_-x)/Math.round((_-x)/1.5)),T=(R,N)=>sc(Math.min(R-x,_-R,w-N)/1.8),y=(R,N)=>o(R,N)+.04+.04*T(R,N);for(let R=0;R<C.length-1;R++)for(let N=0;N<D.length-1;N++){const H=(L,U)=>{const V=L<=l?f(L,U):U-2.5*(1-sc((L-l)/3));return[L,y(L,V),V]},[z,b,A,I]=[D[N],D[N+1],C[R],C[R+1]];i.poly("paving",[0,1,0],[H(z,A),H(b,A),H(b,I),H(z,I)],pu,[[z/6.4,A/6.4],[b/6.4,A/6.4],[b/6.4,I/6.4],[z/6.4,I/6.4]])}const O=An(593);for(const R of[-9.1,9.1]){const H=p(-1.44,R,7.18),z=(U,V,Y)=>[R+U*Math.cos(Y*Math.PI/8),H+V,7.18+U*Math.sin(Y*Math.PI/8)];for(let U=0;U<16;U++){const V=[Math.cos(U*Math.PI/8),0,Math.sin(U*Math.PI/8)];i.quad("dark",V,z(.4,-.17,U),z(.4,-.17,U+1),z(.64,.59,U+1),z(.64,.59,U),8605495),i.quad("dark",V,z(.68,.53,U),z(.68,.53,U+1),z(.68,.7,U+1),z(.68,.7,U),11627336)}i.poly("dark",[0,1,0],Array.from({length:16},(U,V)=>z(.68,.69,V)),4666150);const[b,,A]=r.p([R,0,7.18]),[I,L]=$o(b,A);_f([na(I,e+H+.54,L,ea.shrub,10,O,.88)])}i.frame=null}function $_(i,t){const e=t(...Lr)+2.35,n=(a,c)=>t(...$o(a,c))-e,s=new E_;O_(s);const r=[...G_(s,n),...y_(s,n)];Y_(s,n,e);const o=s.meshes(R_());return o.name="Duomo di Cosenza",o.position.set(Lr[0],e,Lr[1]),o.rotation.y=Sr,i.add(o),r.map(({ring:a,top:c,holes:l})=>({ring:a.map(([h,u])=>$o(h,u)),top:e+c,holes:l?.map(h=>h.map(([u,d])=>$o(u,d)))}))}function K_(i,t){return[...$_(i,t),...g_(i,t)]}function Z_(i,t,e,n,s,r=tv){function o(a,c,l){const h=[];if(a)for(let u=c-l/2;u<=c+l/2;u+=5)h.push(u);else{const u=Math.ceil(Math.max(1500,l/2+120)/60)*60;for(let d=-6e3;d<=6e3;d+=d<c-u||d>=c+u?60:30)h.push(d)}return h}for(const a of[!1,!0]){const c=a?e:n,l=o(a,r.x,r.width),h=o(a,r.z,r.depth),u=l.length,d=u*h.length,f=new Float32Array(d*3),p=new Float32Array(d*2),v=new ye,m=new Map;for(let M=0;M<h.length;M++)for(let x=0;x<u;x++){const _=M*u+x,w=l[x],E=h[M];if(f[3*_]=w,f[3*_+1]=t(w,E),f[3*_+2]=E,p[2*_]=.5+(a?(w-r.x)/r.width:w/12e3),p[2*_+1]=.5-(a?(E-r.z)/r.depth:E/12e3),M===h.length-1||x===u-1||!a&&Ki(r,w+15,E+15))continue;const C=Math.floor(M/50)*u+Math.floor(x/50);m.has(C)||m.set(C,[]),m.get(C).push(_,_+u,_+1,_+1,_+u,_+u+1)}v.setAttribute("position",new Ge(f,3)),v.setAttribute("uv",new Ge(p,2)),v.setIndex([...m.values()].flat()),v.computeVertexNormals(),c.colorSpace=Xe,c.anisotropy=4;const g=new Gn({map:c});g.onBeforeCompile=M=>{M.vertexShader=`varying vec2 vGround;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = position.xz;`),M.uniforms.soil={value:s},M.fragmentShader=`varying vec2 vGround;
        uniform sampler2D soil;
        float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
        `+M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        {
          float dist=length(vViewPosition);
          float luma=dot(diffuseColor.rgb,vec3(.3,.55,.15));
          float woody=1.-smoothstep(.07,.16,luma);
          float near=1.-smoothstep(80.,490.,dist);
          float grass=smoothstep(.15,.43,1.-diffuseColor.b/max(.02,diffuseColor.g));
          float paving=(1.-grass)*smoothstep(.26,.41,luma);
          float grain=dot(texture2D(soil,vGround/6.).rgb,vec3(1.,1.95,1.3))-1.;
          grain+=.45*(texture2D(soil,mat2(.032,.024,-.024,.032)*vGround).g*4.2-1.);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.91,1.02),grass);
          vec2 block=vGround*vec2(1.82,2.7);
          block.x+=.5*mod(floor(block.y),2.);
          vec2 seam=abs(fract(block)-.5);
          float joint=smoothstep(.441,.493,max(seam.x,seam.y));
          diffuseColor.rgb*=1.+paving*(1.-smoothstep(20.,95.,dist))*((h21(floor(block))-.5)*.15-joint*.22);
          float blot=n2(vGround*.075+4.2)-.5;
          float crowns=(n2(vGround*.16+1.7)-.5)*.5+(n2(vGround*.42+8.3)-.5)*.35;
          float far=smoothstep(120.,900.,dist)*(1.-smoothstep(3000.,7000.,dist));
          diffuseColor.rgb*=1.+grain*near*(.19+.57*grass)+blot*.26*near+crowns*(woody+.33*grass)*(.45+far)*(.4+.6*near+far);
          float green=clamp((diffuseColor.g-diffuseColor.b)*4.,0.,1.)*(1.-woody);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.28,1.1,.72),smoothstep(.05,.3,n2(vGround*.06+11.)-.35)*green*near*.8);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.8,.92,.8),smoothstep(.55,.8,n2(vGround*.11+5.))*green*near*.6);
        }`)};for(const M of m.values()){const x=new ye;for(const[C,D]of Object.entries(v.attributes))x.setAttribute(C,D);x.setIndex(M);const _=new Zi,w=new W;for(const C of M)_.expandByPoint(w.fromArray(f,3*C));x.boundingSphere=_.getBoundingSphere(new or);const E=new Pe(x,g);E.receiveShadow=E.castShadow=a,i.add(E)}}}function j_(i,t){const e=[],n=[],s=[],r=[],o=[],a=(f,p)=>.07-He((Math.abs(f)-p)*.52-.52,-2.4,4.2);for(const f of t){const p=t.filter(v=>v!==f).flat().filter(v=>Math.abs(v.along)<42);f.forEach(({x:v,z:m,y:g,half:M,along:x},_)=>{const w=f[Math.max(0,_-1)],E=f[Math.min(_+1,f.length-1)],C=Math.atan2(E.z-w.z,E.x-w.x),D=Math.cos(C),T=Math.sin(C),y=e.length/3,O=[-M-2.1,-M-1.2,-M-.5,-M+.6,-.55*M,0,.55*M,M-.6,M+.5,M+1.2,M+2.1];for(const N of O){const H=v-T*N,z=m+D*N;let b=a(N,M);if(Math.abs(x)<30)for(const A of p)b=Math.max(b,a(Math.hypot(H-A.x,z-A.z),A.half));e.push(H,g+.07,z),n.push(N,x),s.push(D,T),r.push(b)}if(!_)return;const R=O.length;for(let N=0;N<R-1;N++)o.push(y-R+N,y-R+N+1,y+N,y-R+N+1,y+N+1,y+N)})}const c=new ye;c.setAttribute("position",new $t(e,3)),c.setAttribute("uv",new $t(n,2)),c.setAttribute("flow",new $t(s,2)),c.setAttribute("depth",new $t(r,1)),c.setIndex(o);const l=new of({color:16777215,specular:14279910,shininess:135,transparent:!0,blending:wu,blendSrc:Ko,blendDst:Ir,blendSrcAlpha:Tu,blendDstAlpha:Ir}),h={value:0},u=f=>({value:new zt(f)});l.onBeforeCompile=f=>{Object.assign(f.uniforms,{seconds:h,lip:{value:Xs},deep:u("#424637"),shallow:u("#958264"),horizon:u("#deebef"),zenith:u("#779ac1"),foamColor:u("#e4ebe5")}),f.vertexShader=`varying vec2 river; varying vec2 vFlow; varying float vDepth; varying vec3 vWater;
      attribute vec2 flow; attribute float depth;
      `+f.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 river = uv; vFlow = flow; vDepth = depth;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vWater = position;`),f.fragmentShader=`uniform float seconds, lip; uniform vec3 deep, shallow, horizon, zenith, foamColor;
      varying vec2 river; varying vec2 vFlow; varying float vDepth; varying vec3 vWater;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      `+f.fragmentShader.replace("#include <color_fragment>",`
        float u=river.x, s=river.y+seconds*1.1;
        float dp=max(vDepth,0.);
        if (dp<.01) discard;
        // Gentle ripples as a sum of drifting waves in world space, so the two rivers agree where they meet.
        vec2 wp=vWater.xz-vFlow*seconds*1.1;
        // Bend the wave fronts, otherwise the sum reads as a woven pattern from above.
        vec2 bent=wp+vec2(n2(wp*.19),n2(wp*.19+13.7))*3.+vec2(n2(wp*1.1+5.),n2(wp*1.1+21.))*.65;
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
        vec3 wn=normalize(vec3(-g.x*.032*calm,1.,-g.y*.032*calm));
        vec3 V=normalize(cameraPosition-vWater);
        float cosv=clamp(dot(wn,V),0.,1.);
        float fres=.037+.77*pow(1.-cosv,3.55);
        vec3 R=reflect(-V,wn);
        vec3 sky=mix(horizon,zenith,smoothstep(.0,.65,R.y));
        float depthT=smoothstep(.0,1.25,dp);
        vec3 body=mix(shallow,deep,depthT);
        body*=1.+h*.07*depthT+(n2(vec2(u*1.6,s*1.2))-.5)*.16;
        float shore=1.-smoothstep(.0,.45,dp);
        float wobble=n2(vec2(u*3.,s*2.2+seconds*.7));
        diffuseColor.rgb=body;
        // Foam at the weir and thin lines on the shallows.
        float d=lip-river.y;
        float streak=n2(vec2(u*5.5,s*.7))*.6+n2(vec2(u*13.,s*1.9))*.4;
        float drop=smoothstep(-.2,.35,d)*(1.-smoothstep(.5,1.2,d));
        float foam=smoothstep(.23,.9,d)*(1.-smoothstep(1.1,5.2,d+(streak-.5)*5.5+h*.6));
        float lace=shore*smoothstep(.55,.85,wobble)*.34;
        float fizz=n2(vec2(u*19.,s*6.));
        float whiteness=clamp(drop*(.18+streak*.86)+foam*(.11+streak*.48+fizz*.39)+lace,0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,foamColor,whiteness);
        diffuseColor.a=smoothstep(.0,.45,dp)*mix(.8,1.,depthT);
        float mirror=fres*(1.-whiteness)*(.6+.4*depthT);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,sky*(.85+.3*smoothstep(.2,.9,h*.5+.5)),clamp(mirror,0.,.85));
        #include <opaque_fragment>`)};const d=new Pe(c,l);return d.receiveShadow=!0,i.add(d),h}const fi=[[-122.19,3.27],[-121.13,4.19],[-125.63,11.15],[-116.82,18.76],[-113.69,14.43],[-104.15,21.77],[-107.67,26.66],[-87.65,43.93],[-78.4,38.79],[-86.81,23.67],[-93.29,15.3],[-113.78,-4.86],[-114.81,-4.11]],Oi=[[-114.81,-4.11],[-115.83,-3.36],[-126.28,-12.21],[-131.77,-5.02],[-122.19,3.27]],Po=[[-87.65,43.93],[-81,49.67],[-77.31,48.24],[-78.4,38.79]],J_=[[-105.79,30.42],[-113.1,41.47],[-139.73,25.22],[-133.8,16.42],[-130.64,18.9],[-125.63,11.15],[-116.82,18.76],[-119.24,22.1],[-109.34,28.98]],rc=[[-81,49.67],[-82.5,50.25],[-105.79,30.42],[-109.34,28.98],[-107.67,26.66]],vr=[[-141,20.15],[-177.38,30.38],[-180.42,20.45],[-143.97,10.33]],Lo=[[-114.81,-4.11],[-113.78,-4.86],[-93.29,15.3],[-86.81,23.67],[-78.4,38.79]],Yn=we(-109.45,35.95,301.4),mu=we(-141,20.15,254.4),hl=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function gu(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const jn=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function oc(i,t,e,n,s,r,{arched:o=!1,shutters:a=!1}={}){const c=(l,h,u,d,f,p,v=0)=>i.panel(l,jn(t,h/t.len),jn(t,u/t.len),d,f,t.out,p,v);if(c("trim",e-s/2-.2,e+s/2+.2,n-.2,n+r+.2,.06,o?s/2+.2:0),c("dark",e-s/2,e+s/2,n,n+r,.14,o?s/2:0),a)for(const l of[-1,1])c("wood",e+l*(s/2+.2),e+l*(s/2+.2+.5),n-.1,n+r+.1,.18)}function ac(i,t,e,n,s,r,o){const a=Math.hypot(...e.out),[c,l]=jn(e,n/e.len),h=new Ri().setFromUnitVectors(new W(0,0,1),new W(e.out[0]/a,0,e.out[1]/a));i.add(t,new Ai(r,16),new Ht().compose(new W(c+e.out[0]/a*o,s,l+e.out[1]/a*o),h,new W(1,1,1)))}function Q_(i,t,e){const n=(o,a)=>{const c=Math.hypot(a[0]-o[0],a[1]-o[1]);return[(a[0]-o[0])/c,(a[1]-o[1])/c]},s=i.map((o,a)=>{const c=a===i.length-1,l=c?n(i[a-1],o):n(o,i[a+1]),h=a?n(i[a-1],o):l,u=[-(h[1]+l[1]),h[0]+l[0]],d=Math.hypot(...u);return[u[0]/d,u[1]/d]}),r=i.reduce((o,a,c)=>o+(hl([a[0]+s[c][0]*2,a[1]+s[c][1]*2],t)?1:-1),0);return i.map((o,a)=>{const c=r>=0?s[a]:[-s[a][0],-s[a][1]];let l=e;return t.forEach((h,u)=>{const d=t[(u+1)%t.length],f=[d[0]-h[0],d[1]-h[1]],p=c[0]*f[1]-c[1]*f[0];if(Math.abs(p)<1e-9)return;const v=((h[0]-o[0])*f[1]-(h[1]-o[1])*f[0])/p,m=((h[0]-o[0])*c[1]-(h[1]-o[1])*c[0])/p;v>.5&&m>1e-6&&m<1-1e-6&&(l=Math.min(l,v))}),[o[0]+c[0]*l,o[1]+c[1]*l]})}function tx(i,t,e,n,s,r,o=.3){const a=[0,1,0],c=(r-s)/6,l=c*o,h=(v,m)=>{const g=Math.hypot(v[0]-m[0],v[1]-m[1]);return[v[0]+(v[0]-m[0])/g*o,s-l,v[1]+(v[1]-m[1])/g*o]},u=e.map((v,m)=>h(v,n[m])),d=n.map((v,m)=>h(v,e[m])),f=e.map((v,m)=>[(v[0]+n[m][0])/2,r,(v[1]+n[m][1])/2]);for(let v=0;v<e.length-1;v++)i.face(t,a,u[v],u[v+1],f[v+1],f[v]),i.face(t,a,d[v],d[v+1],f[v+1],f[v]);const p=e.length-1;i.face(t,a,u[0],d[0],f[0]),i.face(t,a,u[p],d[p],f[p])}const ex={name:"cappuccinelle",replace:["73a4df1d34af4aa9-0","1a12edde3ea84c88-0"],build(i){const t=new ws,e=(R,N)=>i(R,N)-1.5,n=[],s=[],r=(R,N)=>{n.push({ring:R,top:N}),s.push({ring:R,top:N})},o=(R,N,H)=>s.some(z=>z.ring!==H&&z.top>N&&hl(R,z.ring)),a=(R,N,H,{pitch:z=3.3,width:b=1.15,height:A=1.9,shutters:I=!0,only:L=V=>!0,courtyard:U=!1}={})=>{const V=Math.sign(nn.area(R.map(Y=>new Tt(...Y))))*(U?-1:1);R.forEach((Y,st)=>{if(!L(st))return;const ht=R[(st+1)%R.length],ft=Math.hypot(ht[0]-Y[0],ht[1]-Y[1]),j=[(ht[1]-Y[1])/ft*V,(Y[0]-ht[0])/ft*V],nt=Math.floor((ft-1.2)/z),St={a:Y,b:ht,out:j,len:ft};for(let it=0;it<nt;it++){const et=ft/2+(it-(nt-1)/2)*z,[ut,xt]=jn(St,et/ft),F=[ut+j[0]*.8,xt+j[1]*.8];H.forEach((ot,J)=>{const rt=N-ot;rt>i(...F)+.8&&!o(F,rt,R)&&oc(t,St,et,rt,b,J===0?A-.4:A,{shutters:I})})}})},c=320,l=c+2.9,h=c-3.6;t.walls("wall",fi,e,c),t.cap("tiles",fi,c),t.band("trim",fi,c-.7,c-.2,.3),t.band("trim",fi,c-5.2,c-4.95,.1),tx(t,"tiles",Lo.slice(1),Q_(Lo.slice(1),fi,13),c,l),r(fi,l+.2);const u=(R,N,H,z,b=1.6)=>{const A=Math.hypot(N[0]-R[0],N[1]-R[1]),I=Math.max(1,Math.round(A/3.3)),L=[(N[1]-R[1])/A,(R[0]-N[0])/A],U=hl([(R[0]+N[0])/2+L[0]*.5,(R[1]+N[1])/2+L[1]*.5],H)?-1:1;for(let V=0;V<I;V++){const Y=[R[0]+(N[0]-R[0])*V/I,R[1]+(N[1]-R[1])*V/I],st=[R[0]+(N[0]-R[0])*(V+1)/I,R[1]+(N[1]-R[1])*(V+1)/I],ht=i((Y[0]+st[0])/2,(Y[1]+st[1])/2);t.panel("stone",Y,st,ht-1.2,Math.min(Math.max(ht+b,z-14.4),z),[L[0]*U,L[1]*U],.12)}};Lo.slice(1).forEach((R,N)=>N<3&&u(R,Lo.slice(1)[N+1],fi,c)),a(fi,c,[2.5,7.2,10.8,14.4],{only:R=>R>=8&&R<=10}),a(fi,c,[3,6.6],{only:R=>R===6,pitch:3.4});const d=h-.8,f=d+4.4,p=we(...Oi[2],220.3);t.walls("wall",Oi,e,d),t.roof("tiles","wall",p,[0,10.2,-13.7,0],d,f,{hip1:3.5,over:.3}),t.band("trim",Oi,d-.6,d-.2,.25),u(Oi[2],Oi[1],Oi,d,5);const v=gu(p,[0,-13.7],[0,0],[-1,0]);t.panel("dark",jn(v,.32),jn(v,.4),i(...jn(v,.36))-.1,i(...jn(v,.36))+3.4,v.out,.16,1.4),a(Oi,d,[2.6,6.2],{only:R=>R>=1&&R<=3}),ac(t,"dark",v,v.len/2,f-1.6,.6,.14),r(Oi,f+.2),t.prism("wall",Po,e,h,"tiles"),t.band("trim",Po,h-.6,h-.2,.2),r(Po,h+.2),a(Po,h,[2.6,6.2],{only:R=>R===2||R===3});const m=Math.max(...rc.map(R=>i(...R)))+4.4;t.prism("wall",rc,e,m,"tiles"),r(rc,m+.1);const g=i(...Yn.p2(0,0)),M=g+9.3,x=g+13,_=Yn.rect(0,27,-6.6,6.6),w=Yn.rect(27,31.4,-6.6,3.8),E=[[15.4,6.6],[15.2,10.8],[26.7,12.7],[26.9,6.6]].map(([R,N])=>Yn.p2(R,N));t.walls("wall",_,e,M),t.roof("tiles","wall",Yn,[0,27,-6.6,6.6],M,x,{hip1:5,over:.12}),t.band("trim",_,M-.6,M-.25,.2),t.prism("wall",w,e,M-1.4,"tiles"),t.roof("tiles","wall",Yn,[27,31.4,-6.6,3.8],M-1.4,M+.4,{hip1:1.8,ridgeV:-1.4,hip0:.1}),t.prism("wall",E,e,M-2.6,"tiles");const C=gu(Yn,[0,-6.6],[0,6.6],[-1,0]),D=C.len/2;for(const R of[-6.4,6.4])t.add("trim",new Re(.7,M-g+1,.5),Yn.matrix(-.05,g+(M-g+1)/2-.5,R));t.band("trim",Yn.rect(-.05,.05,-6.6,6.6),M-.5,M-.2,.1),t.panel("stone",jn(C,(D-1.9)/C.len),jn(C,(D+1.9)/C.len),g-.2,g+5.2,C.out,.04,1.9),oc(t,C,D,g,2.2,3.8,{arched:!0});const T=g+7.2;ac(t,"stone",C,D,T,1.55,.06),ac(t,"dark",C,D,T,1.05,.14),t.add("trim",new ir(1.3,.16,5,24),Yn.matrix(-.1,T,0));for(const R of[-3.9,3.9])oc(t,C,D+R,g+3.6,.8,1.7,{arched:!0});a(_,M,[4.2],{pitch:4.6,width:1.3,height:2.3,shutters:!1,only:R=>R===0||R===2}),r(J_,x+.2);const y=Math.round(i(...mu.p2(19,10))+10.8);return t.walls("light",vr,e,y),t.cap("tiles",vr,y),t.roof("tiles","light",mu,[0,37.8,0,10.3],y,y+2.1,{hip0:3,hip1:3,over:.25}),t.band("trim",vr,y-.6,y-.2,.2),r(vr,y+2.3),a(vr,y,[2.4,6,9.6],{pitch:3,width:1.2,height:1.7,shutters:!1}),{object:t.build({wall:Yt(15783055),trim:Yt(16116434),light:Yt(15852214),stone:Yt(13482389,"stone"),tiles:Yt(13413267,"roof"),dark:Yt(4866105,"smooth"),wood:Yt(11038016,"smooth")}),obstacles:n}}},Uf=[237.4,-170.9],Oe=we(...Uf,128),cc=we(...Uf,38),Nf=260.4,Wt=i=>Nf+i,Be=89.8,yn=14.6,_e={u0:78.6,out:3},Ie={u0:54,u1:69,v:-29},Bt={eave:17.9,ridge:19.7,attic:20.6,atticRidge:25.2,deep:21.8,plinth:2.7,sc1:7.1,sc2:12.6,rearB:16.9,rearC:15.4,spine:19.5,block:21.5,blockRidge:25.5},rs=29,vu=(i,t,e)=>typeof i=="number"?i:i(t,e),on=(i,t)=>(e,n=0)=>Oe.p2(e,i+t*n),In=(i,t)=>(e,n=0)=>Oe.p2(i+t*n,e),lc=i=>{const t=i(0),e=i(0,1);return[e[0]-t[0],e[1]-t[1]]};function nx(i,t,e){const n=(z,b)=>t(z,b)-1.2,s=(z,b,A)=>{const I=Oe.p2(0,0),L=Oe.p2(1,0),U=Oe.p2(0,1),V=Oe.p2(z,A);return new Ht().makeBasis(new W(L[0]-I[0],0,L[1]-I[1]),new W(0,1,0),new W(U[0]-I[0],0,U[1]-I[1])).setPosition(V[0],b,V[1])},r=(z,b,A,I,L,U)=>{const V=Math.max(1,Math.ceil(Math.abs(I-A)/4)),Y=lc(b);for(let st=0;st<V;st++){const ht=b(A+(I-A)*st/V),ft=b(A+(I-A)*(st+1)/V);i.face(z,[Y[0],0,Y[1]],[ht[0],vu(L,...ht),ht[1]],[ft[0],vu(L,...ft),ft[1]],[ft[0],U,ft[1]],[ht[0],U,ht[1]])}},o=(z,b,A,I,L,U,V=.06,Y=0)=>i.panel(z,b(A-I/2),b(A+I/2),Wt(L),Wt(U),lc(b),V,Y),a=(z,b,A,I,L,U,V)=>{const Y=[b(A,-.05),b(I,-.05),b(I,V),b(A,V)];i.walls(z,Y,typeof L=="number"?Wt(L):L,Wt(U)),i.cap(z,Y,Wt(U))},c=(z,b,A,I,L,U=!0)=>{o("stone",z,b,I+.5,A-.15,A+L+.2,.05),o("glass",z,b,I,A,A+L,.1),U&&(o("stone",z,b,.07,A,A+L,.13),a("stone",z,b-I/2-.4,b+I/2+.4,A-.14,A,.2),a("stone",z,b-I/2-.45,b+I/2+.45,A+L+.22,A+L+.5,.3))},l=[[3.1,1.8],[7.7,2.4],[12.9,2.5]],h=(z,b,A,I,L,U,V,Y="brick")=>o(Y,z,b,I,A,A+L,V,U),u=(z,b)=>e.push({ring:z,top:Wt(b)}),d=on(0,1);r("plaster",d,0,_e.u0,n,Wt(Bt.eave)),r("stone",on(.12,1),0,_e.u0,n,Wt(Bt.plinth)),i.cap("stone",Oe.rect(0,_e.u0,0,.12),Wt(Bt.plinth));const f=[[0,2.7],[15.6,17.9],[29.2,31.5],[41,43.3],[53.9,56.4],[66.4,69.1]];for(const[z,b]of f)a("stone",d,z,b,n,Bt.eave-.6,.3);for(const z of[Bt.sc1,Bt.sc2])a("stone",d,0,_e.u0,z-.18,z+.18,.12);a("stone",d,0,_e.u0,Bt.eave-.75,Bt.eave-.3,.45),a("stone",d,0,_e.u0,Bt.eave-.3,Bt.eave,.8);const p=[7.7,14.2,20.9,27.8,34.4,39.9,45.4,52,58.1,64.8,70.8,77.3];for(const z of p)l.forEach(([b,A],I)=>{(I||z!==58.1&&z!==64.8)&&c(d,z,b,1.45,A)});const v=61.5,m=t(...d(v));for(const z of[-1,1]){const b=(A,I)=>[v+z*Math.min(A,I),v+z*Math.max(A,I)];a("stone",d,...b(1.55,2.25),n,5,.45),a("stone",d,...b(2.25,2.7),n,5,.3)}o("stone",d,v,3.1,m-Nf,4.9,.08,1.55),i.panel("glass",d(v-1.3),d(v+1.3),m+.05,Wt(4.5),lc(d),.16,1.3),a("stone",d,v-2.9,v+2.9,5,6.1,.6),a("stone",d,v-3.1,v+3.1,6.1,6.4,.85),o("stone",d,v,1.1,5.2,5.9,.64),r("stone",d,Ie.u0,Ie.u1,Wt(Bt.eave),Wt(Bt.attic)),a("stone",d,Ie.u0-.2,Ie.u1+.2,Bt.attic-.3,Bt.attic+.2,.3);const g=on(_e.out,1),M=In(_e.u0,-1),x=In(Be,1);r("stone",g,_e.u0,Be,n,Wt(Bt.sc1)),r("plaster",g,_e.u0,Be,Wt(Bt.sc1),Wt(18.3)),r("stone",M,0,_e.out,n,Wt(Bt.sc1)),r("plaster",M,0,_e.out,Wt(Bt.sc1),Wt(18.3)),r("stone",x,0,_e.out,n,Wt(Bt.sc1)),r("plaster",x,0,_e.out,Wt(Bt.sc1),Wt(18.3));for(const[z,b]of[[_e.u0,_e.u0+1.1],[Be-1.1,Be]])a("stone",g,z,b,n,18.3,.2);for(const z of[Bt.sc1,Bt.sc2])a("stone",g,_e.u0,Be,z-.18,z+.18,.15);a("stone",g,_e.u0,Be,17.5,17.9,.5),a("stone",g,_e.u0,Be,17.9,18.3,.85);for(const z of[82.4,86])c(g,z,l[1][0],1.15,l[1][1]),c(g,z,l[2][0],1.15,l[2][1]),h(g,z,8.3,3,2.6,1.3,.04),h(g,z,8.55,2.5,2.35,1.1,.07,"plaster");i.cap("roof",Oe.rect(_e.u0,Be,0,_e.out),Wt(18.3));const _=Oe.rect(_e.u0,Be,1.9,_e.out-.1);i.walls("plaster",_,Wt(18.3),Wt(20.5)),i.cap("plaster",_,Wt(20.5)),a("stone",g,_e.u0-.1,Be+.1,20.5,20.8,.1);const w=(_e.u0+Be)/2,E=new _s;E.moveTo(-3.3,0),E.lineTo(3.3,0),E.absarc(0,0,3.3,0,Math.PI,!1),i.add("plaster",new Xi(E,{depth:.9,bevelEnabled:!1,curveSegments:12}),s(w,Wt(20.5),1.95)),i.add("stone",new ir(3.3,.14,4,16,Math.PI),s(w,Wt(20.5),2.9));const C=s(w,Wt(21.8),2.9+.02);i.add("stone",new Ai(1.1,18),C.clone().multiply(new Ht().makeTranslation(0,0,.02))),i.add("white",new Ai(.95,18),C.clone().multiply(new Ht().makeTranslation(0,0,.05))),o("glass",on(2.95,1),w+.2,.09,21.7,22.55,.08),o("glass",on(2.95,1),w-.3,.1,21.65,21.8,.08),o("glass",on(2.95,1),w,.9,24.3,24.7,.06),o("glass",on(2.95,1),w,.12,23.5,24.4,.06);const D=In(0,-1),T=In(Be,1);for(const[z,b,A]of[[D,-yn,[-10.3,-4.3]],[T,-rs,[-4.3,-10.3,-16.3,-22.3]]]){r("plaster",z,b,0,n,Wt(Bt.eave)),r("stone",z,b,0,n,Wt(Bt.plinth));for(const[I,L]of[[b,b+1.1],[-1.1,0]])a("stone",z,I,L,n,Bt.eave-.6,.2);for(const I of[Bt.sc1,Bt.sc2])a("stone",z,b,0,I-.18,I+.18,.1);a("stone",z,b,0,Bt.eave-.75,Bt.eave,.6);for(const I of A)l.forEach(([L,U])=>c(z,I,L,1.3,U,!1))}const y=on(-yn,-1),O=In(39.2,-1),R=on(-42.6,1);r("cream",y,0,39.2,n,Wt(Bt.eave)),r("cream",y,39.2,54,Wt(14),Wt(Bt.eave)),r("cream",O,-42.6,-yn,n,Wt(Bt.spine)),r("cream",R,-1,39.2,n,Wt(Bt.rearB)),a("stone",y,0,39.2,Bt.eave-.5,Bt.eave,.5);for(const z of[4,10.5,17,23.5,30,36])l.forEach(([b,A])=>c(y,z,b,1.2,A));for(const z of[-39,-33,-27,-21])l.slice(1).forEach(([b,A])=>c(O,z,b+.5,1.1,A-.3,!1));for(const z of[4,11,18,25,32])l.slice(0,2).forEach(([b,A])=>c(R,z,b+3,1.1,A-.4,!1));const N=on(-54.6,-1);r("cream",N,-1,39.2,n,Wt(Bt.rearB)),r("cream",N,39.2,54,n,Wt(Bt.spine)),r("cream",N,69,Be,n,Wt(Bt.rearC)),r("cream",In(-1,-1),-54.6,-42.6,n,Wt(Bt.rearB)),r("cream",In(Ie.u0,1),-54.6,Ie.v,n,Wt(Bt.spine)),r("cream",In(Ie.u1,-1),-54.6,Ie.v,n,Wt(Bt.rearC)),r("cream",on(Ie.v,-1),Ie.u0,Ie.u1,n,Wt(Bt.attic)),r("cream",T,-54.6,-rs,n,Wt(Bt.rearC)),r("cream",on(-rs,-1),69,Be,Wt(12),Wt(Bt.eave)),r("cream",on(-yn,1),39.2,46.5,Wt(17),Wt(Bt.block));for(const[z,b,A]of[[In(46.5,1),-24,-yn],[In(39.2,-1),-24,-yn],[on(-24,-1),39.2,46.5]])r("cream",z,b,A,Wt(Bt.spine-1),Wt(Bt.block));for(const z of[-1,1]){const b=In(z<0?Ie.u0:Ie.u1,z);r("cream",b,Ie.v,0,Wt(14),Wt(Bt.attic)),c(b,Ie.v/2,21.3,1,1.7,!1)}for(const z of[57.4,61.5,65.6])l.forEach(([b,A])=>c(on(Ie.v,-1),z,b+3,1.2,A-.4,!1));for(const z of[6,14,22,30,38])l.slice(0,2).forEach(([b,A])=>c(N,z,b+4,1.1,A-.4,!1));for(const z of[72,78,84])c(N,z,9,1.1,1.9,!1);for(const z of[-50,-44,-38,-33])c(T,z,9,1.1,1.9,!1);const H=(z,b,A,I,L={})=>i.roof("roof","cream",z,b,A,I,L);H(Oe,[0,54,-yn,0],Wt(Bt.eave),Wt(Bt.ridge),{hip0:7.3,over:.4}),H(Oe,[69,Be,-rs,0],Wt(Bt.eave),Wt(Bt.deep),{hip1:9,over:.4}),H(Oe,[Ie.u0,Ie.u1,Ie.v,0],Wt(Bt.attic),Wt(Bt.atticRidge),{over:0}),H(Oe,[-1,39.2,-54.6,-42.6],Wt(Bt.rearB),Wt(Bt.rearB+2.2),{hip0:5.5,over:.4}),H(cc,[yn,54.6,39.2,54],Wt(Bt.spine),Wt(Bt.spine+2.8),{hip1:7.3,over:.4}),H(cc,[rs,54.6,69,Be],Wt(Bt.rearC),Wt(Bt.rearC+2.7),{hip1:8,over:.4}),H(cc,[yn,24,39.2,46.5],Wt(Bt.block),Wt(Bt.blockRidge),{hip0:3.5,hip1:3.5,over:.3}),u(Oe.rect(0,54,-yn,.5),Bt.ridge),u(Oe.rect(Ie.u0,Ie.u1,Ie.v,.5),Bt.atticRidge),u(Oe.rect(69,Be,-rs,.5),Bt.deep),u(Oe.rect(_e.u0,Be,0,_e.out),24),u(Oe.rect(-1,39.2,-54.6,-42.6),Bt.rearB+2.2),u(Oe.rect(39.2,54,-54.6,-yn),Bt.spine+2.8),u(Oe.rect(69,Be,-54.6,-rs),Bt.rearC+2.7),u(Oe.rect(39.2,46.5,-24,-yn),Bt.blockRidge)}function ix(i){const t=new ws,e=[];nx(t,i,e);const n=t.build({plaster:Yt(13868168),cream:Yt(15524040),stone:Yt(14930868,"stone"),roof:Yt(12887954,"roof"),glass:Yt(5260346,"smooth"),white:Yt(15986918,"smooth"),brick:Yt(11758156,"smooth")});return n.children.filter(s=>s.name==="stone").forEach(s=>{const r=s.geometry.getAttribute("uv");for(let o=0;o<r.array.length;o++)r.array[o]*=.6}),{object:n,obstacles:e}}const sx={name:"palazzo-arnone",replace:["45d2860920194665-0"],build:ix};function rx(i,t,e){const n=(l,h)=>t(l,h)-1,s=(l,h,u,d=8)=>Array.from({length:d},(f,p)=>{const v=2*Math.PI*(p+.5)/d;return[l+u*Math.cos(v),h+u*Math.sin(v)]}),r=(l,h,u,d,f,p,v,m)=>{const g=h.rect(u-f/2,u+f/2,d-p/2,d+p/2);i.walls(l,g,v,m),i.cap(l,g,m),i.cap(l,g,v,[],!0)},o=(l,h,u,d,f,p=f)=>{const v=new W(...h.p3(...u)),m=new W(...h.p3(...d)),g=m.clone().sub(v),M=new Ue(p,f,g.length(),7);M.applyQuaternion(new Ri().setFromUnitVectors(new W(0,1,0),g.normalize())),i.add(l,M.translate(...v.add(m).multiplyScalar(.5).toArray()))},a=(l,h,u,d)=>i.add(l,new qi(d,8,6).translate(...h.p3(...u))),c=(l,h,u)=>{const d=s(l,h,u,16),f=(p,v)=>t(p,v)+.35;i.walls("stone",d,n,f),d.forEach((p,v)=>{const m=d[(v+1)%16];i.face("stone",[0,1,0],[p[0],f(...p),p[1]],[m[0],f(...m),m[1]],[l,f(l,h),h])})};{const u=we(280.7,325.1,52),d=u.rect(-3,3,-3,3).map(p=>t(...p));c(280.7,325.1,4.7);let f=Math.max(...d)+.1;r("stone",u,0,0,6,6,Math.min(...d)-1,f);for(const p of[5,4])r("stone",u,0,0,p,p,f,f+.35),f+=.35;r("stone",u,0,0,2.9,2.6,f,f+.5),r("stone",u,0,0,2.4,2.1,f+.5,f+2.8),r("stone",u,0,0,2.8,2.5,f+2.8,f+3.15),r("bronze",u,1.21,0,.05,1.4,f+1.1,f+2.1),f+=3.15,r("bronze",u,-.25,0,1.4,1.5,f,f+.25),r("bronze",u,-.55,0,.7,1.2,f+.25,f+1.15),r("bronze",u,-.95,0,.2,1.3,f+1.15,f+2.1),o("bronze",u,[-.45,f+1.1,0],[-.3,f+2.3,0],.55,.4);for(const p of[-.33,.33])o("bronze",u,[-.3,f+1.25,p],[.5,f+1.25,p],.3,.24),o("bronze",u,[.5,f+1.3,p],[.65,f+.2,p],.3,.2),o("bronze",u,[-.3,f+2.1,p*1.6],[.25,f+1.6,p*1.3],.19,.13);r("bronze",u,.45,0,.45,.75,f+1.55,f+1.68),a("bronze",u,[-.2,f+2.65,0],.34),e.push({ring:s(280.7,325.1,4.9,16),top:f+3})}{const u=we(296.2,348.2,52),d=Math.max(...s(296.2,348.2,3.3).map(v=>t(...v)))+.15;i.prism("stone",s(296.2,348.2,3.3),n,d);for(let v=0;v<12;v++){const m=s(296.2,348.2,3.1,6)[v%6],g=s(296.2,348.2,3.1,6)[(v+1)%6],M=v<6?0:.5,x=m[0]+(g[0]-m[0])*M,_=m[1]+(g[1]-m[1])*M;r("slate",we(x,_,0),0,0,.12,.12,d,d+1.1)}const f=s(296.2,348.2,3.1,6);f.forEach((v,m)=>{const g=f[(m+1)%6];i.add("slate",new la(new ju(new W(v[0],d+1.05,v[1]),new W(g[0],d+1.05,g[1])),1,.07,4))});let p=d;for(const v of[2.3,1.85,1.4])i.prism("stone",s(296.2,348.2,v),p-.05,p+.3),p+=.3;r("white",u,0,0,1.7,1.7,p,p+.4),r("white",u,0,0,1.35,1.35,p+.4,p+2.6),r("white",u,0,0,1.6,1.6,p+2.6,p+2.85),r("white",u,0,0,.9,.9,p+2.85,p+3.7),p+=3.7,o("white",u,[0,p,0],[0,p+1.45,0],.55,.28),o("white",u,[0,p+1.3,0],[0,p+1.95,0],.3,.26),a("white",u,[0,p+2.25,0],.26),o("white",u,[0,p+1.8,-.25],[.35,p+2.1,-.6],.12),o("slate",u,[.35,p+.4,-.6],[.35,p+3.3,-.6],.06),o("white",u,[.3,p+3.2,-.6],[.05,p+1.9,-.75],.08,.28),e.push({ring:s(296.2,348.2,3.6),top:p+3.35})}}const ee=we(260.5,341.4,52),ox=265.3,Ff=1.06,Vt=i=>ox+(i>0?i*Ff:i);function ax(i,t,e){const n=(b,A)=>t(b,A)-1.2,s=b=>b.flatMap((A,I)=>{const L=b[(I+1)%b.length],U=Math.ceil(Math.hypot(L[0]-A[0],L[1]-A[1])/4);return Array.from({length:U},(V,Y)=>[A[0]+(L[0]-A[0])*Y/U,A[1]+(L[1]-A[1])*Y/U])}),r=(...b)=>b.map(([A,I])=>ee.p2(A,I)),o=(b,A,I,L,U,V,Y)=>{const st=ee.rect(A,I,L,U);i.walls(b,st,Vt(V),Vt(Y)),i.cap(b,st,Vt(Y)),i.cap(b,st,Vt(V),[],!0)},a=(b,A,I,L=b)=>{i.walls(b,s(A),n,Vt(I)),i.cap(L,A,Vt(I))},c=(b,A)=>e.push({ring:b,top:Vt(A)}),l=b=>(A,I=0)=>ee.p2(b+I,A),h=b=>(A,I=0)=>ee.p2(A,b+Math.sign(b)*I),u=b=>{const A=b(0),I=b(0,1);return[I[0]-A[0],I[1]-A[1]]},d=(b,A,I,L,U,V,Y=.06,st=0)=>i.panel(b,A(I-L/2),A(I+L/2),Vt(U),Vt(V),u(A),Y,st),f=(b,A,I,L,U,V,Y)=>{const st=[A(I-L/2,-.05),A(I+L/2,-.05),A(I+L/2,Y),A(I-L/2,Y)];i.walls(b,st,Vt(U),Vt(V)),i.cap(b,st,Vt(V)),i.cap(b,st,Vt(U),[],!0)},p=(b,A,I,L,U)=>{d("cream",b,A,L+.5,I-.25,I+U+.25,.08),d("glass",b,A,L,I,I+U,.14),d("white",b,A,.14,I,I+U,.2),f("cream",b,A,L+.9,I+U+.35,I+U+.65,.3)},v=(b,A,I,L,U)=>{const V=new _s([[b,-.3],[A,-.3],[A,I],[b,I]].map(Y=>new Tt(Y[0],Y[1])));for(const{c:Y,w:st,top:ht}of L){const ft=st/2,j=new kr;j.moveTo(Y-ft,-.1),j.lineTo(Y-ft,ht-ft),j.absarc(Y,ht-ft,ft,Math.PI,0,!0),j.lineTo(Y+ft,-.1),j.closePath(),V.holes.push(j)}return new Xi(V,{depth:U,bevelEnabled:!1,curveSegments:14})},m=(b,A,I,L,U,V=[])=>{for(let Y=L+.75;Y<U-.2;Y+=.75){let st=A;for(const ht of[...V].sort((ft,j)=>ft.c-j.c)){const ft=ht.w/2+.95,j=Y-(ht.top-ht.w/2),nt=Y<ht.top-ht.w/2?ht.w/2:j<ft?Math.sqrt(ft*ft-j*j):0;nt&&(ht.c-nt>st&&d("tan",b,(st+ht.c-nt)/2,ht.c-nt-st,Y,Y+.09,.05),st=ht.c+nt)}I>st&&d("tan",b,(st+I)/2,I-st,Y,Y+.09,.05)}for(const Y of V){const st=Y.w/2,ht=Y.top-st;for(let ft=0;ft<=8;ft++){const j=Math.PI*ft/8,nt=(it,et)=>{const[ut,xt]=b(Y.c+it*Math.cos(j+et),.06);return[ut,Vt(ht+it*Math.sin(j+et)),xt]},St=u(b);i.face("tan",[St[0],0,St[1]],nt(st+.05,-.012),nt(st+.95,-.008),nt(st+.95,.008),nt(st+.05,.012))}}},g=[-6.1,0,6.1].map(b=>({c:b,w:3.5,top:6.9})),M=[{c:-3,w:3,top:6.6}],x=ee.matrix(0,Vt(0),0).scale(new W(1,Ff,1));i.add("cream",v(-10.6,10.6,8,g,1.1),x);for(const b of[-10.6,9.5]){const A=new Ht().makeRotationY(Math.PI/2).setPosition(b,0,0);i.add("cream",v(-7,-1.1,8,M,1.1).applyMatrix4(A),x)}m(l(0),-10.6,10.6,0,8,g);for(const b of[-10.6,10.6])m(h(b),-7,0,0,8,M);for(const b of[-9.15,-3.05,3.05,9.15])f("cream",l(0),b,2.9,4.95,5.25,.15);const _=ee.rect(-7,0,-10.6,10.6);i.walls("cream",s(_),n,Vt(-.02)),i.cap("stone",_,Vt(-.02)),i.cap("tan",ee.rect(-4.8,-1.1,-9.5,9.5),Vt(7.6),[],!0),o("shade",-7,-4.8,-9.5,9.5,-.02,7.6);for(const b of[-6.1,0,6.1])d("cream",l(-4.8),b,2.4,0,4.2,.06),d("glass",l(-4.8),b,1.6,0,3.6,.12),d("glass",l(-4.8),b,1.8,4.6,5.9,.12,.8);const w=ee.rect(-20,0,-10.6,10.6);i.walls("cream",w,Vt(8),Vt(17.4)),i.cap("cream",w,Vt(8),[],!0),i.walls("salmon",s(ee.rect(-20,-7,-10.6,10.6)),n,Vt(8)),i.band("cream",w,Vt(8),Vt(8.55),.35),i.band("cream",w,Vt(16.1),Vt(16.4),.2),i.band("cream",w,Vt(17.4),Vt(17.75),.45),i.band("cream",w,Vt(17.75),Vt(18.1),.75);for(const b of[-9.15,-3.05,3.05,9.15]){for(const A of[-.62,.62])f("white",l(0),b+A,.72,8.55,9.7,.45),f("white",l(0),b+A,.55,9.7,15.75,.28),f("white",l(0),b+A,.85,15.75,16.1,.42);d("salmon",l(0),b,.5,9.8,15.7)}for(const b of[-6.1,0,6.1]){d("tan",l(0),b,3.1,9.6,15,.05,1.55),d("cream",l(0),b,2.55,9.7,14.6,.1,1.27),d("glass",l(0),b,1.95,9.9,14.2,.15,.97);for(const A of[-.33,.33])d("white",l(0),b+A,.1,9.9,13.1,.2);d("white",l(0),b,2,13.05,13.25,.21);for(let A=-3;A<=3;A++)f("white",l(0),b+A*.3,.14,8.6,9.5,.3);f("white",l(0),b,2.3,9.5,9.75,.4);for(const A of[-1.3,1.3])d("salmon",l(0),b+A,1.1,14.8,16);d("tan",l(0),b,.9,14.85,15.95,.12,.45)}let E=-4.6;for(const b of[6,8,2,7]){for(let A=0;A<b;A++,E+=.36)d("slate",l(0),E,.2,16.62,16.98,.07);E+=.32}for(const b of[-1,1]){const A=b<0?ee.rect(-20,-7,-16.4,-10.6):ee.rect(-20,-7,10.6,16.4);i.walls("cream",s(A),n,Vt(8)),i.walls("salmon",A,Vt(8),Vt(16)),i.band("cream",A,Vt(8),Vt(8.5),.3),i.band("cream",A,Vt(15.2),Vt(15.7),.25),i.band("cream",A,Vt(15.9),Vt(16.45),.65);const I=l(-7),L=h(b*16.4),U=b*13.3;m(I,b<0?-16.4:10.6,b<0?-10.6:16.4,0,8),m(L,-20,-7,0,8),p(I,U,9.6,1.5,2.9),p(I,U,4.6,1.2,2.2),d("glass",I,U,1.5,-.3,2.9,.1);for(const V of[-18,-13.5,-9])p(L,V,9.6,1.4,2.9),p(L,V,4.4,1.2,2.2);for(const V of[b*11.05,b*15.95])f("cream",I,V,.65,8.5,15.2,.2);for(const V of[-19.6,-7.4])f("cream",L,V,.65,8.5,15.2,.2)}for(const b of[-10.6,10.6])d("salmon",h(b),-3.5,5.6,9,15.7,.05),p(h(b),-3.5,9.6,1.4,2.9);const C=(b,A,I,L)=>{f("cream",b,(A+I)/2,I-A,L,L+1.25,-.4),f("white",b,(A+I)/2,I-A+.1,L+1.25,L+1.45,.1);const U=Math.floor((I-A)/1.1);for(let V=0;V<U;V++){const Y=A+(V+.5)*(I-A)/U,st=ft=>{const[j,nt]=b(Y+.42*Math.cos(ft),.06);return[j,Vt(L+.65+.42*Math.sin(ft)),nt]},ht=u(b);i.face("salmon",[ht[0],0,ht[1]],...Array.from({length:8},(ft,j)=>st(j*Math.PI/4)))}};C(l(0),-10.6,10.6,18.1);for(const b of[-10.6,10.6])C(h(b),-20,-.4,18.1);for(const b of[-1,1])C(l(-7),b<0?-16.4:11,b<0?-11:16.4,16.45),C(h(b*16.4),-20,-7.4,16.45);const D=new _s;D.moveTo(-7.8,0),D.lineTo(7.8,0),D.quadraticCurveTo(5,.1,4.6,1.3),D.lineTo(-4.6,1.3),D.quadraticCurveTo(-5,.1,-7.8,0),i.add("cream",new Xi(D,{depth:.35,bevelEnabled:!1,curveSegments:6}),ee.matrix(.02,Vt(19.3),0));for(const b of[-3.4,3.4])d("salmon",l(.02),b,1,19.5,20.45,.06,.5);const T=new _s;T.moveTo(-5,0),T.lineTo(5,0),T.quadraticCurveTo(3,.15,2.5,1.1),T.quadraticCurveTo(2.2,2.15,0,2.2),T.quadraticCurveTo(-2.2,2.15,-2.5,1.1),T.quadraticCurveTo(-3,.15,-5,0),i.add("salmon",new Xi(T,{depth:.55,bevelEnabled:!1,curveSegments:6}),ee.matrix(.08,Vt(19.3),0)),d("cream",l(.08),0,1.5,19.6,21.15,.07,.3),d("bronze",l(.08),0,1.1,19.75,20.5,.12,.4);for(const b of[-.6,-.2,.2,.6])o("bronze",-.4,0,b-.13,b+.13,21.3,b*b>.2?21.85:22.05);o("bronze",-.45,.05,-.8,.8,21.25,21.55),i.roof("coppi","tan",ee,[-20,-.6,-10.2,10.2],Vt(17.6),Vt(19.9),{hip1:7,over:0});for(const b of[-1,1])i.roof("coppi","tan",ee,b<0?[-20,-7.4,-16,-10.6]:[-20,-7.4,10.6,16],Vt(16.2),Vt(17.8),{hip1:3,over:0});const y=[[-16.4,16.45],[-13.3,17.9],[-10.7,16.5],[-10.6,17.7],[0,20],[10.6,17.7],[10.7,16.5],[13.3,17.9],[16.4,16.45]];for(let b=1;b<y.length;b++){const[A,I]=[y[b-1],y[b]],L=(V,Y,st)=>ee.p3(Y,Vt(V[1]+st),V[0]),U=[-u(l(0))[0],0,-u(l(0))[1]];i.face("slate",U,L(A,-20.05,-.4),L(I,-20.05,-.4),L(I,-20.05,.35),L(A,-20.05,.35)),i.face("slate",[0,1,0],L(A,-20.05,.35),L(I,-20.05,.35),L(I,-19.5,.35),L(A,-19.5,.35)),i.face("slate",[-U[0],0,-U[2]],L(A,-19.5,-.4),L(I,-19.5,-.4),L(I,-19.5,.35),L(A,-19.5,.35))}const O=(b,A=0)=>ee.p2(-20-A,b);d("tan",O,0,21.2,8,17.35,.03);for(const b of[-13.5,13.5])d("tan",O,b,5.8,8,15.95,.03);c(ee.rect(-20.7,.8,-11.4,11.4),20.4),c(ee.rect(-1,.8,-5.2,5.2),22.1);for(const b of[-1,1])c(b<0?ee.rect(-20.7,-6.3,-17.1,-11.4):ee.rect(-20.7,-6.3,11.4,17.1),18);const R=[ee.p2(-44,-12.6),ee.p2(-32,-12.6),...Array.from({length:15},(b,A)=>{const I=-Math.PI/2+Math.PI*(A+1)/16;return ee.p2(-32+12.4*Math.cos(I),12.6*Math.sin(I))}),ee.p2(-32,12.6),ee.p2(-44,12.6)];a("white",R,15.6),i.band("slate",R,Vt(15.45),Vt(15.85),.3);const N=ee.p3(-32,Vt(17),0);R.forEach((b,A)=>{const I=R[(A+1)%R.length];i.face("slate",[0,1,0],[b[0],Vt(15.85),b[1]],[I[0],Vt(15.85),I[1]],N)}),c(Ve(R,.4),17);for(const b of[-1,1]){const A=b*9,I=b*(b<0?16.4:17),L=r([-20,A],[-20,I],[-44,I],[-44,A]);i.walls(b<0?"white":"tan",s(L),n,(U,V)=>{const Y=(U-ee.p2(0,0)[0])*Math.cos(52*Math.PI/180)+(V-ee.p2(0,0)[1])*Math.sin(52*Math.PI/180);return Vt(Math.abs(Y-I)<.1?9.3:Math.abs(Y-A)<.1?11:9.3+1.7*(I-Y)/(I-A))}),i.face("slate",[0,1,0],ee.p3(-20,Vt(11),A),ee.p3(-44,Vt(11),A),ee.p3(-44,Vt(9.3),I),ee.p3(-20,Vt(9.3),I));for(const U of[-23,-27.5,-32,-36.5])d("glass",h(I),U,1.2,6.2,8.2,.07);c(r([-20.7,b*8.9],[-20.7,I+b*.2],[-44,I+b*.2],[-44,b*8.9]),11)}const H=ee.rect(-60.5,-44,-13.7,12);i.walls("tan",s(H),n,Vt(21)),i.band("white",H,Vt(20.7),Vt(21.2),.3),i.roof("slate","tan",we(...ee.p2(-52.25,-.85),142),[-12.85,12.85,-8.25,8.25],Vt(21.2),Vt(22.7),{over:.3});for(const b of[-7,0,6])d("glass",(A,I=0)=>ee.p2(-60.5-I,A),b,1.6,16.8,18.8,.07);for(const b of[-57,-49])d("glass",h(-13.7),b,1.4,15.8,18.3,.07);c(Ve(H,.4),22.8);const z=ee.rect(-60.5,-44,12,20.5);a("white",z,13.8,"slate"),i.band("slate",z,Vt(13.8),Vt(14.15),.15);for(const b of[-56,-49])d("glass",h(20.5),b,1.2,11.4,13,.07);c(Ve(z,.2),14.2);for(let b=0;b<9;b++)a("stone",ee.rect(b*.42,(b+1)*.42,-8.9,8.9),-.02-b*.24);for(const b of[-10.1,10.1])a("salmon",ee.rect(.05,3.9,b-1.2,b+1.2),-.5,"stone");c(ee.rect(.8,4,-11.4,11.4),0);for(const[b,A,I]of[[-9,-29,-16.4],[-7.9,16.4,27]]){const L=ee.rect(b-.6,b,A,I);a("cream",L,4.6),i.band("white",L,Vt(4.6),Vt(4.9),.2);const U=l(b),V=4,Y=(I-A)/V;for(let st=0;st<V;st++){const ht=A+(st+.5)*Y;st===(A<0?V-1:0)?d("glass",U,ht,1.7,-.6,3,.07,.85):d("salmon",U,ht,Y-.8,.9,3.9)}for(let st=A+.3;st<I;st+=.55)f("white",U,st,.2,4.9,5.6,-.3);f("white",U,(A+I)/2,I-A,5.6,5.85,-.45),c(ee.rect(b-.8,b+.2,A-.3,I+.3),5.9)}}function cx(i){const t=new ws,e=[];return ax(t,i,e),rx(t,i,e),{object:t.build({cream:Yt(15786952),salmon:Yt(15044458),coppi:Yt(13413267,"roof"),slate:Yt(7432802),shade:Yt(11890518),tan:Yt(14467481),white:Yt(15723488),stone:Yt(12564649),glass:Yt(5398636,"smooth"),bronze:Yt(6126185,"smooth")}),obstacles:e}}const lx={name:"rendano",replace:["ab7965ad4c674ad8-1","e4d789a1a0674007-0","1e56d489a69349ab-0"],build:cx},Of=[-88.2,-305.7],It=we(...Of,75),os=we(...Of,165),as=[[-97.1,-356.5],[-59.9,-366.7],[-48.8,-324.7],[-60.9,-321.7],[-69.2,-351],[-97.1,-343],[-89,-312.7],[-99.4,-309.4],[-107,-336.9],[-109.3,-336.2],[-113,-349.9]],cs=[[-117.9,-400.2],[-113.4,-388.4],[-121.2,-385.4],[-120.3,-382.4],[-86.5,-393.2],[-83.6,-384.4],[-86.4,-383.5],[-83.9,-376.6],[-89,-374.6],[-91.3,-382.1],[-104.6,-378],[-103.2,-375.5],[-101.5,-376],[-97.1,-356.5],[-113,-349.9],[-122.7,-345.2],[-127.1,-353.6],[-141.7,-391.8],[-127.2,-397.4],[-126.8,-396.5]],hc=[[-129.5,-388.9],[-127.8,-384.9],[-122.2,-387],[-124.4,-391]],di=[[-30.9,-317.4],[-37.4,-315.3],[-42.6,-331.4],[-39.1,-332.8],[-34.2,-327.7]],zi=[[-43.7,-299.7],[-49.9,-297.8],[-51.4,-303.2],[-45.3,-304.9]],uc=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function $n(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const vs=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function an(i,t,e,n,s,r,o=!1,a="trim"){const c=(l,h,u,d,f)=>i.panel(l,vs(t,(e-h)/t.len),vs(t,(e+h)/t.len),u,d,t.out,f,o?h:0);c(a,s/2+.22,n-.22,n+r+.22,.06),c("dark",s/2,n,n+r,.11)}function sa(i,t,e,n,s,r,o){const a=Math.hypot(...e.out),[c,l]=vs(e,n/e.len),h=new Ri().setFromUnitVectors(new W(0,0,1),new W(e.out[0]/a,0,e.out[1]/a));i.add(t,new Ai(r,16),new Ht().compose(new W(c+e.out[0]/a*o,s,l+e.out[1]/a*o),h,new W(1,1,1)))}function fc(i,t,e,n,s){sa(i,"trim",t,e,n,s+.22,.07),sa(i,"dark",t,e,n,s,.11)}function hx(i,t,e,n,s,r,o,a,c){const l=[[s,o],[r,o],[r,a],[(s+r)/2,c],[s,a]],h=g=>l.map(([M,x])=>It.p3(g,x,M)),u=h(e),d=h(n),f=It.p3(-1,0,0),p=It.p3(0,0,0),v=[f[0]-p[0],0,f[2]-p[2]];i.face(t,v,...u),i.face(t,[-v[0],0,-v[2]],...d);const m=It.p3((e+n)/2,(o+a)/2,(s+r)/2);u.forEach((g,M)=>{const x=(M+1)%u.length,_=[(g[0]+u[x][0])/2-m[0],(g[1]+u[x][1])/2-m[1],(g[2]+u[x][2])/2-m[2]];i.face(t,_,g,u[x],d[x],d[M])})}function _u(i,t,e,n){const s=t*1.5,r=8,o=Math.acos((s-t)/s);i.moveTo(-t,e),i.lineTo(t,e);for(let a=0;a<=r;a++)i.lineTo(t-s+s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));for(let a=r-1;a>=0;a--)i.lineTo(s-t-s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));return i}const ux={name:"san-domenico",replace:["25dc88463fea4fdc-3","25dc88463fea4fdc-1","25dc88463fea4fdc-2","25dc88463fea4fdc-4"],build(i){const t=new ws,e=(it,et)=>i(it,et)-1.5,n=i(...It.p2(-2,0)),s=[],r=(it,et,ut)=>s.push({ring:it,top:et,...ut?{holes:ut}:{}}),o=(it,et,ut)=>t.prism(it,It.rect(...et),e,ut,"tiles"),a=-.4,c=n+14,l=n+17.3;t.walls("church",It.rect(.3,26.5,-7,6.2),e,c),t.roof("tiles","church",It,[.7,26.5,-7,6.2],c,l),t.band("trim",It.rect(.3,26.5,-7,6.2),c-.75,c-.35,.18);for(const[it,et]of[[6.2,1],[-7,-1]]){const ut=$n(It,[0,it],[26.5,it],[0,et]);for(const xt of[9.5,15.7,21.9])an(t,ut,xt,c-5.2,1.9,3.1)}hx(t,"church",-.05,.75,-7.05,6.25,n-1.5,c+.5,l+.65);for(const it of[-1,1]){const et=It.p3(-.2,c+.5,a+it*6.75),ut=It.p3(-.2,l+.65,a),xt=It.p3(.9,l+.65,a),F=It.p3(.9,c+.5,a+it*6.75),ot=J=>[J[0],J[1]+.12,J[2]];t.face("trim",[0,1,0],ot(et),ot(ut),ot(xt),ot(F))}const h=$n(It,[0,-7],[0,6.2],[-1,0]),u=a+7;t.add("trim",new Re(.12,1.1,.12),It.matrix(.3,l+1.3,a)),t.add("trim",new Re(.6,.12,.12),It.matrix(.3,l+1.5,a));const d=(it,et,ut,xt,F,ot,J)=>{const rt=_u(new _s,et,0,ut);xt&&rt.holes.push(_u(new kr,xt,.02,F)),t.add(it,new Xi(rt,{depth:ot,bevelEnabled:!1}),It.matrix(J,n-.05,a))};d("trim",3.1,4.9,2.5,4.8,.65,-.02),d("church",2.5,4.8,2,4.6,.4,-.02),d("trim",2,4.6,1.55,4.3,.25,-.02),d("wood",1.55,4.3,0,0,.1,-.02);const f=n+11.7;sa(t,"dark",h,u,f,2.45,.1);for(const[it,et,ut]of[[3,.27,32],[2.5,.17,32],[.55,.14,12]])t.add("trim",new ir(it,et,6,ut),It.matrix(-.3,f,a));for(let it=0;it<16;it++){const et=it*Math.PI/8,ut=new Re(1.9,.13,.12).translate(1.5,0,0).rotateZ(et);t.add("trim",ut,It.matrix(-.25,f,a)),t.add("trim",new ir(.4,.07,4,8).translate(Math.cos(et)*2.1,Math.sin(et)*2.1,0),It.matrix(-.25,f,a))}for(const[it,et]of[[-6.95,a-3.25],[a+3.25,6.15]]){t.walls("church",It.rect(-1.15,.1,it,et),e,n+6),t.face("tiles",[0,1,0],It.p3(-1.45,n+6,it),It.p3(-1.45,n+6,et),It.p3(0,n+6.9,et),It.p3(0,n+6.9,it));for(const F of[it,et])t.face("church",It.p3(0,0,F===it?-1:1).map((ot,J)=>ot-It.p3(0,0,0)[J]),It.p3(-1.15,n+6,F),It.p3(0,n+6,F),It.p3(0,n+6.72,F));t.band("trim",It.rect(-1.15,-.05,it+.02,et-.02),n+4.5,n+4.75,.12);const ut=$n(It,[-1.15,it],[-1.15,et],[-1,0]);for(const F of[.28,.72])fc(t,ut,ut.len*F,n+3.2,.25);const xt=(F,ot)=>{const[J,rt]=vs(ut,F);return[J+ut.out[0]*.08,ot,rt+ut.out[1]*.08]};t.face("trim",[ut.out[0],0,ut.out[1]],xt(.08,n+4.75),xt(.92,n+4.75),xt(.5,n+5.85))}r(It.rect(-1.6,26.5,-7.4,6.6),l+2),o("church",[6.6,24,6.2,12.55],n+4.6),t.face("tiles",[0,1,0],It.p3(6.3,n+4.5,12.75),It.p3(24,n+4.5,12.75),It.p3(24,n+6.3,6.25),It.p3(6.3,n+6.3,6.25)),t.face("church",It.p3(-1,0,0).map((it,et)=>it-It.p3(0,0,0)[et]),It.p3(6.6,n+4.6,6.2),It.p3(6.6,n+4.6,12.55),It.p3(6.6,n+6.3,6.2)),r(It.rect(7.6,24,6.6,12.6),n+6.3);const p=32.5,v=.2,m=n+14.2;t.walls("church",It.rect(26.4,39,-7,7),e,m),t.band("trim",It.rect(26.4,39,-7,7),m-.6,m-.2,.18);const g=Ve(It.rect(26.4,39,-7,7),.4),M=It.rect(p-4.6,p+4.6,v-4.6,v+4.6);g.forEach((it,et)=>{const ut=(et+1)%4;t.face("tiles",[0,1,0],[it[0],m-.1,it[1]],[g[ut][0],m-.1,g[ut][1]],[M[ut][0],n+16.4,M[ut][1]],[M[et][0],n+16.4,M[et][1]])});for(const[it,et,ut]of[[[26.4,7],[39,7],[0,1]],[[39,7],[39,-7],[1,0]]]){const xt=$n(It,it,et,ut);an(t,xt,xt.len/2,n+10,1.7,2.6,!0)}const[x,_]=It.p2(p,v),w=-75*Math.PI/180,E=(it,et,ut,xt,F,ot=!1)=>{const J=1/Math.cos(Math.PI/8),rt=new Ue(ut/2*J,et/2*J,F-xt,8,1,ot).rotateY(Math.PI/8+w);return t.add(it,rt.toNonIndexed(),new Ht().makeTranslation(x,(xt+F)/2,_)),rt},C=(it,et)=>{const ut=et*Math.PI/4,xt=it/2,F=xt*Math.tan(Math.PI/8),ot=[Math.cos(ut),Math.sin(ut)],J=[-ot[1],ot[0]];return $n(It,[p+ot[0]*xt-J[0]*F,v+ot[1]*xt-J[1]*F],[p+ot[0]*xt+J[0]*F,v+ot[1]*xt+J[1]*F],ot)};E("church",10.8,10.8,n+13.8,n+20.8),E("trim",11.3,11.3,n+16.4,n+17),E("trim",11.2,11.2,n+20.4,n+20.9),E("tiles",11.9,11.9,n+20.9,n+21.35),E("church",9.9,9.9,n+21.3,n+23.2),E("trim",10.4,10.4,n+23.1,n+23.5);for(let it=0;it<8;it++){const et=C(10.8,it);an(t,et,et.len/2,n+17.2,it%2?.9:1.4,it%2?2:2.9,!0),fc(t,C(9.9,it),et.len*.46,n+22.2,.55);const ut=(it+.5)*Math.PI/4;for(const[ot,J,rt,dt]of[[5.85,"trim",n+17,3.9],[5.55,"trim",n+21.3,2.2]])t.add(J,new Re(.55,dt,.55).rotateY(-ut),It.matrix(p+Math.cos(ut)*ot,rt+dt/2,v+Math.sin(ut)*ot));const[xt,F]=It.p2(p+Math.cos(ut)*5.55,v+Math.sin(ut)*5.55);t.add("trim",new Qo([[0,0],[.25,0],[.14,.25],[.36,.65],[.12,.95],[0,1.25]].map(ot=>new Tt(...ot)),6),new Ht().makeTranslation(xt,n+23.45,F))}const D=n+23.4,T=6.1,y=4.8,O=Array.from({length:9},(it,et)=>{const ut=et/8*1.33;return new Tt(y*Math.cos(ut),T*Math.sin(ut)/Math.sin(1.33))}),R=new Qo(O,16,w).toNonIndexed();R.computeVertexNormals(),t.add("copper",R,new Ht().makeTranslation(x,D,_));for(let it=0;it<16;it++){const et=w+it*Math.PI/8,ut=new $u(O.map(xt=>new W(Math.sin(et)*xt.x,xt.y,Math.cos(et)*xt.x)));t.add("copper",new la(ut,8,it%2?.05:.08,3),new Ht().makeTranslation(x,D,_))}const N=D+T;E("trim",3.5,3.3,N-.35,N+.25),E("church",2.4,2.4,N+.2,N+2.5),E("trim",3.1,3.1,N+2.4,N+2.75);for(let it=0;it<8;it++){const et=C(2.4,it);an(t,et,et.len/2,N+.6,.45,1.4,!0)}t.add("copper",new qi(1.35,12,5,0,Math.PI*2,0,Math.PI/2),new Ht().makeTranslation(x,N+2.7,_)),t.add("copper",new Ue(.15,.3,.9,6),new Ht().makeTranslation(x,N+4.4,_)),t.add("copper",new qi(.4,8,6),new Ht().makeTranslation(x,N+5.1,_)),t.add("lead",new Re(.1,1.3,.1),It.matrix(p,N+6,v)),t.add("lead",new Re(.65,.1,.1),It.matrix(p,N+6.25,v)),r(It.rect(26.5,39.4,-7.4,7.4),n+16.6);for(const[it,et]of[[6.2,n+24.7],[5,D+3.6],[3.9,N+.3],[1.8,N+6.7]])r(Array.from({length:12},(ut,xt)=>It.p2(p+it*Math.cos(xt*Math.PI/6),v+it*Math.sin(xt*Math.PI/6))),et);const H=Ve(zi,.05),z=Ve(zi,-.4),b=Ve(zi,-.55);t.walls("brick",H,e,n+11.4),t.cap("trim",H,n+11.4),t.walls("brick",z,n+11.2,n+16),t.band("trim",z,n+15.6,n+16.05,.25),t.cap("trim",z,n+16),t.walls("brick",b,n+15.8,n+21),t.band("trim",b,n+20.6,n+21.2,.45);const A=Ve(zi,-.95);t.walls("brick",A,n+21,n+22.4),t.band("trim",A,n+22.2,n+22.5,.35);const I=Ve(zi,-.65),L=[zi.reduce((it,et)=>it+et[0],0)/4,zi.reduce((it,et)=>it+et[1],0)/4];I.forEach((it,et)=>{const ut=I[(et+1)%4];t.face("lead",[(it[0]+ut[0])/2-L[0],1,(it[1]+ut[1])/2-L[1]],[it[0],n+22.5,it[1]],[ut[0],n+22.5,ut[1]],[L[0],n+24.1,L[1]]);for(const[xt,F,ot,J]of[[b,n+17,1.3,2.9],[z,n+12.3,.8,1.7]]){const rt=xt[et],dt=xt[(et+1)%4],X=[(rt[0]+dt[0])/2-L[0],(rt[1]+dt[1])/2-L[1]],at=Math.hypot(dt[0]-rt[0],dt[1]-rt[1]);an(t,{a:rt,b:dt,out:X,len:at},at/2,F,ot,J,!0),xt===b&&sa(t,"dark",{a:A[et],b:A[(et+1)%4],out:X,len:at-1.1},(at-1.1)/2,n+21.7,.35,.07)}}),t.add("lead",new Ue(.07,.07,1.9,5),new Ht().makeTranslation(L[0],n+24.9,L[1])),t.add("lead",new qi(.32,8,6),new Ht().makeTranslation(L[0],n+24.6,L[1])),r(Ve(zi,.5),n+26),t.prism("stone",[It.p2(24.4,7),It.p2(34.6,7),It.p2(34.6,22.6),[-59.2,-289.9],[-61.4,-299.9]],e,n+11.5,"tiles"),t.roof("tiles","stone",os,[7,22.6,-34.6,-24.2],n+11.5,n+14.3);const U=$n(It,[24,22.6],[34.6,22.6],[0,1]);an(t,U,5.3,n+8.6,1.3,2.1,!0),an(t,U,5.3,n+3.6,1.4,2);const V=$n(It,[34.6,22.6],[34.6,7],[1,0]);for(const it of[3,7.5])for(const et of[3,7.5])an(t,V,it,n+et,1.1,1.8);r(It.rect(23.7,35,7.4,23),n+14.4);for(const[it,et,ut]of[[[39,47,.2,8.6],n+10.8,n+13.6],[[39,50,-8.1,.2],n+11.3,n+14.3]]){o("white",it,et),t.roof("tiles","white",It,it,et,ut,{over:.3});const xt=$n(It,[it[1],it[3]],[it[1],it[2]],[1,0]);fc(t,xt,xt.len/2,et+.2,.55),an(t,xt,xt.len/2,n+5.2,1.3,2.8,!0);for(const F of[.2,.8])an(t,xt,xt.len*F,n+1.6,.8,1.3);t.band("trim",It.rect(...it),et-.3,et-.05,.12),r(It.rect(it[0],it[1]+.35,it[2]-.3,it[3]+.3),ut)}o("white",[41.3,47.3,8.6,12.4],n+5.6),t.roof("tiles","white",It,[41.3,47.3,8.6,12.4],n+5.6,n+8,{hip0:2.2,hip1:2.2}),an(t,$n(It,[47.3,12.4],[47.3,8.6],[1,0]),1.9,n+1.5,.9,2.2,!0),r(It.rect(41,47.7,9,12.8),n+8);const Y=i(-33,-318)+5.8;for(const[it,et,ut]of[[di[0],di[4],[.95,.31]],[di[4],di[3],[.72,-.69]]]){const xt={a:it,b:et,out:ut,len:Math.hypot(et[0]-it[0],et[1]-it[1])};for(const F of[.3,.7])for(const ot of[1.2,3.8])an(t,xt,xt.len*F,i(...vs(xt,F))+ot,.9,1.3)}t.prism("white",di,e,Y,"tiles"),t.band("trim",di,Y-.3,Y-.05,.15),t.roof("tiles","white",os,[-12,3,-57.2,-51],Y,Y+2.1,{hip0:2.5,hip1:2.5,over:.1});const st={a:di[1],b:di[0],out:[2.1,6.5],len:6.8};an(t,st,3.4,i(-34,-316)+.1,1.2,2.3,!0),r(Ve(di,.4),Y+2.2);const ht=(it,et)=>s.some(ut=>ut.top>et&&uc(it,ut.ring)&&!(ut.holes??[]).some(xt=>uc(it,xt))),ft=(it,et,ut,xt,F=!1)=>{const ot=Math.sign(nn.area(it.map(J=>new Tt(...J))))*(F?-1:1);it.forEach((J,rt)=>{const dt=it[(rt+1)%it.length],X=Math.hypot(dt[0]-J[0],dt[1]-J[1]),at=[(dt[1]-J[1])/X*ot,(J[0]-dt[0])/X*ot],B=Math.floor((X-1)/3.6),K={a:J,b:dt,out:at,len:X};for(let $=0;$<B;$++){const P=X/2+($-(B-1)/2)*3.6,[S,G]=vs(K,P/X),Q=[S+at[0]*.8,G+at[1]*.8];for(const tt of xt){const q=et-tt;q>i(...Q)+.7&&!ht(Q,q)&&!ut.some(pt=>uc(Q,pt))&&an(t,K,P,q,1.15,1.85)}}})},j=i(...It.p2(15,-24))+12;t.walls("white",as,e,j),t.cap("tiles",as,j),t.band("trim",as,j-.45,j-.15,.2),t.roof("tiles","white",It,[-12.3,43,-51.5,-38.4],j,j+3.2,{hip0:6,hip1:6.5}),t.roof("tiles","white",os,[-45,-8.3,-43,-30.3],j,j+3.2),t.roof("tiles","white",os,[-45,-6.8,-1.1,10],j,j+2.8,{hip1:4}),ft(as,j,[cs],[2.9,6.5]),ft(as,j,[cs,It.rect(0,31,-39.5,-6)],[10]);for(const[it,et,ut]of[[[30.3,-8.2],[30.3,-38.5],[-1,0]],[[30.3,-38.5],[1,-38.5],[0,1]],[[1,-38.5],[1,-7],[1,0]]]){const xt=$n(It,it,et,ut),F=Math.floor(xt.len/3.7);for(let ot=0;ot<F;ot++){const J=(ot+.5)*xt.len/F,rt=i(...vs(xt,J/xt.len));an(t,xt,J,rt-.1,2.6,4,!0)}}const nt=i(...It.p2(-12,-75))+13.5;return t.walls("church",cs,e,nt),t.walls("church",hc,e,nt,!0),t.cap("tiles",cs,nt,[hc]),t.band("trim",cs,nt-.45,nt-.15,.2),t.roof("tiles","church",os,[-96,-50,12.2,23.3],nt,nt+3,{hip0:5,hip1:5}),t.roof("tiles","church",It,[-12.2,24,-83.2,-74.6],nt,nt+2.5,{hip1:4}),t.roof("tiles","church",os,[-75,-51.5,-4.3,12.2],nt,nt+2.8,{hip1:6}),t.roof("tiles","church",os,[-97,-83.2,4.6,13.4],nt,nt+2.2,{hip0:4}),t.roof("tiles","church",It,[17,22.3,-74.6,-67.3],nt,nt+1.4,{hip1:2}),ft(cs,nt,[as],[2.8,6.3,9.8]),r(Ve(as,.4),j+3.3),r(Ve(cs,.4),nt+3.1,[hc]),{object:t.build({church:Yt(14928038),white:Yt(15786176),stone:Yt(14732200,"stone"),brick:Yt(14263428,"stone"),tiles:Yt(13217433,"roof"),copper:Yt(8822161),trim:Yt(15720902),dark:Yt(4867135,"smooth"),wood:Yt(9066038,"smooth"),lead:Yt(11841700,"roof")}),obstacles:s}}},Me=we(-37.9,-15.5,310.2),dc=[[-40.84,-12.05],[-43.77,-8.58],[-70.63,-31.26],[-53.21,-52.39],[-54.74,-53.71],[-52.08,-57.71],[-41.9,-49.88],[-51.09,-38.02],[-32,-22.5]],pi=[[-53.21,-52.39],[-57.39,-47.58],[-62.95,-52.02],[-59.17,-56.94]],xu=[[-30.64,-38.37],[-33.34,-34.35],[-27.6,-29.95],[-32.5,-22.9],[-51.09,-38.02],[-45.94,-44.66]],Mu=[[-88.26,-62.08],[-75.12,-82.4],[-52.3,-68.58],[-36.59,-57.83],[-37.6,-56.54],[-25.22,-44.64],[-24.51,-40.78],[-27.45,-37.54],[-29.75,-39.7],[-30.64,-38.37],[-45.94,-44.66],[-41.9,-49.88],[-52.08,-57.71],[-54.74,-53.71],[-68.75,-63.11],[-73.48,-55.99]],Io=[[-72.52,-49.28],[-65.91,-44.4],[-63.53,-47.57],[-58.22,-46.55],[-70.63,-31.26],[-110.08,-56.45]],Do=[[-63.53,-47.57],[-61.23,-50.64],[-57.39,-47.58],[-58.22,-46.55]],Uo=[[-119.19,-74.8],[-93.85,-59.44],[-92.47,-61.26],[-89.78,-59.74],[-88.26,-62.08],[-73.48,-55.99],[-76.16,-51.97],[-72.52,-49.28],[-110.08,-56.45],[-135.3,-72.55],[-133.17,-80.55]],No=[[-118.62,-88.35],[-120.92,-80.63],[-122.35,-81.3],[-124.18,-77.83],[-119.19,-74.8],[-133.17,-80.55],[-130.58,-90.29]],fx=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function pc(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const _i=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function ls(i,t,e,n,s,r,o=!1,a="trim"){const c=(l,h,u,d,f)=>i.panel(l,_i(t,(e-h)/t.len),_i(t,(e+h)/t.len),u,d,t.out,f,o?h:0);c(a,s/2+.2,n-.2,n+r+.2,.06),c("dark",s/2,n,n+r,.14)}function dx(i,t,e,n,s){const r=d=>s.map(([f,p])=>Me.p3(d,p,f)),o=r(e),a=r(n),c=Me.p3(0,0,0),l=Me.p3(-1,0,0),h=[l[0]-c[0],0,l[2]-c[2]];i.face(t,h,...o),i.face(t,[-h[0],0,-h[2]],...a);const u=Me.p3((e+n)/2,s.reduce((d,f)=>d+f[1],0)/s.length,0);o.forEach((d,f)=>{const p=(f+1)%o.length;i.face(t,[(d[0]+o[p][0])/2-u[0],(d[1]+o[p][1])/2-u[1],(d[2]+o[p][2])/2-u[2]],d,o[p],a[p],a[f])})}const px={name:"san-francesco-assisi",replace:["73eb9917fa60403b-0","73eb9917fa60403b-2","73eb9917fa60403b-3"],build(i){const t=new ws,e=(L,U)=>i(L,U)-1.5,n=[],s=[],r=(L,U)=>{n.push({ring:L,top:U}),s.push({ring:L,top:U})},o=(L,U,V)=>s.some(Y=>Y.ring!==V&&Y.top>U&&fx(L,Y.ring)),a=An(7319),c=(L,U,V,{pitch:Y=3.4,width:st=1.1,height:ht=1.8,arch:ft=[],only:j=nt=>!0}={})=>{const nt=Math.sign(nn.area(L.map(St=>new Tt(...St))));L.forEach((St,it)=>{if(!j(it))return;const et=L[(it+1)%L.length],ut=Math.hypot(et[0]-St[0],et[1]-St[1]),xt=[(et[1]-St[1])/ut*nt,(St[0]-et[0])/ut*nt],F=Math.floor((ut-1.2)/Y),ot={a:St,b:et,out:xt,len:ut};for(let J=0;J<F;J++){const rt=ut/2+(J-(F-1)/2)*Y,[dt,X]=_i(ot,rt/ut),at=[dt+xt[0]*.8,X+xt[1]*.8];V.forEach((B,K)=>{const $=U-B;$>i(...at)+.8&&!o(at,$,L)&&ls(t,ot,rt,$,st,ht,ft.includes(K))})}})},l=(L,U,V,Y,st={})=>{t.walls("conv",L,e,U),t.band("trim",L,U-.6,U-.2,.2);const{planes:ht}=Dl(L,V,.3,a);for(const{plane:ft,triangle:j}of Ul(L,[],ht))t.face("tiles",[0,1,0],...j.map(([nt,St])=>[nt,U+je(ft,[nt,St]),St]));t.cap("tiles",L,U-.05),c(L,U,Y,st)},h=(L,U)=>Math.max(...L.map(V=>i(...V)))+U,u=i(...Me.p2(0,0)),d=u+7.4,f=u+14.4,p=u+18.4,v=Me.rect(24.6,38,9.2,23.4);t.walls("wall",dc,e,d),t.cap("tiles",dc,d),t.band("trim",dc,d-.6,d-.25,.2);for(const[L,U,V]of[[-9.1,-5.1,-9.5],[5.1,9.2,9.6]]){const Y=U>0?24.6:35.3;t.face("tiles",[0,1,0],Me.p3(.4,d-.3,V),Me.p3(Y,d-.3,V),Me.p3(Y,u+9,L>0?5.1:-5.1),Me.p3(.4,u+9,L>0?5.1:-5.1))}const m=Me.rect(.1,35.3,-5.1,5.1);t.walls("wall",m,u+6,f),t.band("trim",m,f-.6,f-.25,.2),t.roof("tiles","wall",Me,[.7,35.3,-5.1,5.1],f,p,{hip1:4,over:.3});for(const L of[-1,1]){const U=pc(Me,[1.5,L*5.1],[24,L*5.1],[0,L]);for(const V of[4.4,11.4,18.4])ls(t,U,V,f-4.6,1.4,3,!0)}for(const[L,U]of[[5.4,-9.1],[13,-9.1],[20.6,-9.1]]){const V=pc(Me,[L-1,U],[L+1,U],[0,-1]);ls(t,V,1,d-4.6,1.4,2.6,!0)}const g=u+13;t.walls("wall",v,d-1,g),t.band("trim",v,g-.6,g-.25,.2),t.roof("tiles","wall",Me,[24.6,38,9.2,23.4],g,g+5,{hip0:6,hip1:6,over:.3}),c(v,g,[3.6],{pitch:4,width:1.3,height:2.4,arch:[0],only:L=>L===1||L===2});const M=pc(Me,[0,-9.1],[0,9.2],[-1,0]);dx(t,"wall",-.1,.65,[[-9.2,u-1.5],[9.3,u-1.5],[9.3,u+8.3],[5.2,u+9.3],[5.2,u+13.2],[0,u+16],[-5.2,u+13.2],[-5.2,u+9.3],[-9.2,u+8.3]]),t.band("ochre",Me.rect(-.12,.1,-9.3,9.4),u+6.7,u+7.6,.12);for(const[L,U]of[[-9.2,8.3],[-5.2,13.2],[-2,13],[2,13],[5.2,13.2],[9.3,8.3]])Math.abs(L)<3||t.add("trim",new Re(.9,U+1.4,.55),Me.matrix(-.3,u-.8+(U+1.4)/2,L+(L>0?-.45:.45)));for(const L of[-1,1])t.face("ochre",[-1,.4,0],Me.p3(-.2,u+13.2,5.2*L),Me.p3(-.2,u+16.1,0),Me.p3(-.4,u+16.1,0),Me.p3(-.4,u+13.2,5.2*L));const x=M.len/2+.05;t.panel("ochre",_i(M,(x-2.2)/M.len),_i(M,(x+2.2)/M.len),u-.2,u+5.6,M.out,.04,2.2),ls(t,M,x,u,3,4.4,!0),ls(t,M,x,u+9.3,2,2.8);for(const L of[-3.5,3.5]){const U=x+L,V=u+9.2;t.panel("trim",_i(M,(U-.9)/M.len),_i(M,(U+.9)/M.len),V,V+3.2,M.out,.1,.9),t.panel("ochre",_i(M,(U-.6)/M.len),_i(M,(U+.6)/M.len),V+.2,V+3,M.out,.15,.6)}r(Me.rect(0,35.3,-5.1,5.1),p+.2),r(Me.rect(0,35.3,-9.1,-5.1),d+2.2),r(Me.rect(0,24.6,5.1,9.2),d+2.2),r(v,g+5.2),r(Me.rect(35.3,38,9.2,18.3),d+.3);const[_,w]=Me.p2(40.3,-3.4),E=7.3,C=u+9.4;t.add("wall",new Ue(E,E,C-u+1.6,16,1,!0).toNonIndexed(),new Ht().makeTranslation(_,(C+u-1.6)/2,w)),t.add("trim",new Ue(E+.3,E+.3,.35,16),new Ht().makeTranslation(_,C-.2,w));const D=8,T=.95;for(let L=0;L<D;L++){const U=E-(E-1.9)*L/D,V=E-(E-1.9)*(L+.75)/D,Y=C+L*T;t.add("tiles",new Ue(V,U,T,16).toNonIndexed(),new Ht().makeTranslation(_,Y+T/2,w))}const y=C+D*T;t.add("wall",new Ue(1.5,1.7,2.1,10).toNonIndexed(),new Ht().makeTranslation(_,y+1,w)),t.add("dark",new Ue(.62,.62,1.3,8,1,!1,0,Math.PI).toNonIndexed(),new Ht().makeTranslation(_,y+1.1,w).multiply(new Ht().makeRotationY(-.5)));for(let L=0;L<5;L++)t.add("tiles",new Ue(1.7-L*.3-.3,1.7-L*.3,.45,10).toNonIndexed(),new Ht().makeTranslation(_,y+2.3+L*.4,w));t.add("trim",new Ue(.05,.05,1.1,4),new Ht().makeTranslation(_,y+4.8,w)),r(Array.from({length:16},(L,U)=>[_+E*Math.cos(U*Math.PI/8),w+E*Math.sin(U*Math.PI/8)]),y+5.5);const O=[pi.reduce((L,U)=>L+U[0],0)/4,pi.reduce((L,U)=>L+U[1],0)/4],R=i(...O),N=R+19.5,H=R+23.8;t.walls("wall",pi,e,N),t.band("trim",pi,R+9.8,R+10.2,.15),t.band("trim",pi,N-.5,N,.25);const z=Ve(pi,-.2);t.walls("wall",z,N,H),t.band("trim",z,H-.5,H,.3),pi.forEach((L,U)=>{const V=pi[(U+1)%4],Y=Math.hypot(V[0]-L[0],V[1]-L[1]),st=[(L[0]+V[0])/2-O[0],(L[1]+V[1])/2-O[1]],ht={a:L,b:V,out:st,len:Y};ls(t,ht,Y/2,N+.5,1.6,3.2,!0),ls(t,ht,Y/2,R+11.8,.7,1.6,!0),t.face("tiles",[st[0],1,st[1]],[L[0],H,L[1]],[V[0],H,V[1]],[O[0],H+3.6,O[1]])}),t.add("trim",new Ue(.06,.06,1.6,4),new Ht().makeTranslation(O[0],H+4.2,O[1])),r(Ve(pi,.3),H+5.1);const b=[2.8,6.4,10,13.6],A=i(-55,-62)+11;return l(Mu,A,"hip",b,{arch:[0]}),r(Mu,A+3.7),l(xu,u+9.4,"mono",b),r(xu,u+11.9),l(Io,h(Io,5.5),"hip",b),r(Io,h(Io,5.5)+3.7),t.prism("conv",Do,e,h(Do,4),"tiles"),r(Do,h(Do,4)+.1),l(Uo,h(Uo,7),"gable",b),r(Uo,h(Uo,7)+3.7),l(No,h(No,8),"hip",b),r(No,h(No,8)+3.7),{object:t.build({wall:Yt(15391406),conv:Yt(14998208),trim:Yt(15984847),ochre:Yt(13147244),tiles:Yt(13413267,"roof"),dark:Yt(4866105,"smooth")}),obstacles:n}}},xe=([i,t,e,n])=>[[i,e],[t,e],[t,n],[i,n]],mc=i=>i.flatMap((t,e)=>{const n=i[(e+1)%i.length],s=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3);return Array.from({length:s},(r,o)=>[t[0]+(n[0]-t[0])*o/s,t[1]+(n[1]-t[1])*o/s])}),yu={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]},gc=(i,t,e)=>i==="n"||i==="s"?[e,t]:[t,e];function mx(i){const t=new ws,e=[],n=(X,at)=>i(X,at)-1.3,s=(X,at,B=.5)=>e.push({ring:Ve(xe(X),B),top:at}),r=(X,at,B)=>{t.walls(X,mc(xe(at)),n,B),t.cap(X,xe(at),B)},o=(X,at,B,K,$,P,S)=>{t.walls(X,xe([at,B,P,S]),K,$),t.cap(X,xe([at,B,P,S]),$),t.cap(X,xe([at,B,P,S]),K,[],!0)},a=(X,at,B,K,$,P,S,G,Q=!1)=>t.panel(X,gc(at,B,K-P/2),gc(at,B,K+P/2),$,$+S,yu[at],G,Q?P/2:0),c=(X,at,B,K,$,P,S=!1,G="trim")=>{a(G,X,at,B,K-.2,$+.45,P+.45,.07,S),a("dark",X,at,B,K,$,P,.13,S)},l=(X,at,B,K,$,P,S=1.1,G=1.8)=>{const Q=Math.max(1,Math.floor((K-B)/P)),tt=(K-B-Q*P)/2;for(let q=0;q<Q;q++){const pt=B+tt+P*(q+.5),mt=gc(X,at,pt),_t=yu[X];$>i(mt[0]+_t[0],mt[1]+_t[1])+.6&&c(X,at,pt,$,S,G)}},h=(X,at,B="trim")=>t.band(B,xe(X),at-.32,at-.04,.22),u=[80,85.4,-321.6,-315.8],d=82.7,f=-318.7,p=248.3,v=256.9,m=258.4,g=262.9,M=263.7,x=X=>[u[0]+X,u[1]-X,u[2]+X,u[3]-X];r("stone",u,v),t.walls("stone",xe(x(.3)),v,g),t.cap("stone",xe(x(.3)),g),t.band("trim",mc(xe(u)),242.3,242.9,.2),t.band("trim",xe(u),p-.5,p+.2,.32),t.band("trim",xe(u),v-.6,v+.15,.42),t.band("trim",xe(x(.3)),m-.35,m,.28),t.band("trim",xe(x(.3)),g-.55,g,.3),t.band("trim",xe(x(.3)),g+.3,M,.5),t.walls("stone",xe(x(.3)),g,M);const _=[["s",u[3],d,1],["n",u[2],d,-1],["w",u[0],f,-1],["e",u[1],f,1]];for(const[X,at,B,K]of _){const $=at-K*.3;for(const P of[-2.3,2.3])a("trim",X,at,B+P,242.9,.65,p-.5-242.9,.09),a("trim",X,at,B+P,p+.2,.65,v-.6-p-.2,.09),a("trim",X,$,B+P*.84,m,.45,g-.55-m,.16);X!=="e"&&(c(X,at,B,251,1.45,2.9,!0),a("trim",X,at,B,253.95,2.3,.22,.2)),(X==="s"||X==="w")&&(c(X,at,B,244.3,1.1,2.2,!0),a("trim",X,at,B,242.95,2,.95,.11)),c(X,$,B,m+.25,1.65,3.4,!0)}for(const[X,at]of xe(x(.3))){const B=new Ue(.22,.26,g-.55-m,8);t.add("trim",B,new Ht().makeTranslation(X+Math.sign(d-X)*.05,(m+g-.55)/2,at+Math.sign(f-at)*.05))}const w=Ve(xe(x(.3)),.3);w.forEach((X,at)=>{const B=w[(at+1)%4],K=$=>t.add("iron",new Re(Math.abs(B[0]-X[0])+.08,.08,Math.abs(B[1]-X[1])+.08),new Ht().makeTranslation((X[0]+B[0])/2,$,(X[1]+B[1])/2));K(M+1.05),K(M+.55);for(let $=1;$<8;$++)t.add("iron",new Re(.07,1.05,.07),new Ht().makeTranslation(X[0]+(B[0]-X[0])*$/8,M+.52,X[1]+(B[1]-X[1])*$/8));t.add("trim",new Re(.45,.7,.45),new Ht().makeTranslation(X[0],M+.35,X[1])),t.add("iron",new Al(.22,.9,6),new Ht().makeTranslation(X[0],M+1.15,X[1]))});const E=[[2.3,0],[2.3,.45],[2.15,1.1],[1.75,1.75],[1.15,2.2],[.5,2.45]],C=24,D=([X,at])=>Array.from({length:C},(B,K)=>{const $=K/C*2*Math.PI,P=Math.cos($),S=Math.sin($),G=X/(Math.abs(P)**3.2+Math.abs(S)**3.2)**(1/3.2);return[d+G*P,M+at,f+G*S]});for(let X=0;X+1<E.length;X++){const at=D(E[X]),B=D(E[X+1]);for(let K=0;K<C;K++){const $=(K+1)%C,P=(K+.5)/C*2*Math.PI;t.face("dome",[Math.cos(P),.35,Math.sin(P)],at[K],at[$],B[$],B[K])}}for(const X of[0,1,2,3].map(at=>at*Math.PI/2))E.slice(0,-1).forEach(([at,B],K)=>{const[$,P]=E[K+1],S=new W(d+at*Math.cos(X),M+B,f+at*Math.sin(X)),G=new W(d+$*Math.cos(X),M+P,f+$*Math.sin(X)),Q=G.clone().sub(S),tt=new Ri().setFromUnitVectors(new W(0,1,0),Q.clone().normalize());t.add("iron",new Ue(.07,.07,Q.length(),5),new Ht().compose(S.add(G).multiplyScalar(.5),tt,new W(1,1,1)))});const T=(X,at,B,K=0)=>t.add(at,X,new Ht().makeTranslation(d+K,B,f));T(new Ue(.45,.6,.7,8),"trim",M+2.65),T(new Ue(.68,.5,.2,8),"trim",M+3.1),T(new Ue(.16,.34,.65,8),"trim",M+3.5),T(new qi(.4,10,8),"dome",M+4.15),T(new Re(.1,1.8,.1),"iron",M+5.35),T(new Re(.8,.1,.1),"iron",M+5.8),T(new Re(.7,.35,.05),"iron",M+4.95,-.38),s(u,M+1.6,.8),e.push({ring:xe(x(1.6)),top:M+6.3});const y=-315.8,O=92.4,R=i(O,y+.6),N=[85.4,99.4,-317.2,y];r("stone",N,260.2),s(N,261,.9);const H=(X,at,B)=>o("trim",85.4,99.4+B,X,at,y-.2,y+B);H(248.3,248.65,.45),H(249.6,250.15,.7),H(258.3,258.6,.35),H(259.7,260.1,.55),o("trim",85.4,100.1,260.1,260.55,-317.4,y+.75),o("stone",85.6,99.2,260.55,261,-317,y+.1);for(let X=85.9;X<99.3;X+=1.25)o("trim",X,X+.3,248.65,249.6,y-.1,y+.16);for(const X of[86.05,89.7,95.1,98.75])o("trim",X-.6,X+.6,i(X,y+.5)-1,R+.9,y-.2,y+.48),o("trim",X-.45,X+.45,R+.9,247.85,y-.2,y+.3),o("trim",X-.6,X+.6,247.85,248.3,y-.2,y+.42),o("trim",X-.55,X+.55,250.15,250.9,y-.2,y+.36),o("trim",X-.36,X+.36,250.9,257.85,y-.2,y+.22),o("trim",X-.55,X+.55,257.85,258.3,y-.2,y+.32);for(const X of[87.9,96.9])c("s",y,X,244,1.45,2.7,!0),a("niche","s",y,X,244,1.45,2.7,.16,!0),a("trim","s",y,X,251.8,2.2,4.8,.07,!0),a("niche","s",y,X,252.1,1.6,4.15,.13,!0);a("trim","s",y,O,R,3.2,248.2-R,.07,!0),a("dark","s",y,O,R,2.5,4.1,.13),a("niche","s",y,O,R+4.55,2.4,1.35,.13,!0),c("s",y,O,251.9,2.15,4.3),a("trim","s",y,O,256.65,2.9,.25,.22);const z=(X,at,B)=>t.add(at,new Ai(X,14),new Ht().makeTranslation(O,257.6,B));z(.72,"trim",y+.1),z(.42,"niche",y+.16);for(let X=0;X<3;X++)o("flat",80-X*.35,85.4,n(80,y+1),i(82.7,y+1)+.55-X*.18,y,y+.7+X*.4);s([80,85.4,y+.5,y+1.6],i(86.2,y+2.4)+.3,.8);const b=[85.4,99.4,-347,-317.2],A=257.2,I=259.9;r("white",b,A),t.roof("coppi","white",we(O,y,0),[1.2,31.2,-7,7],A,I,{over:.45}),h([85.4,99.4,-347,-317.2],A),s(b,I);for(const X of[-326,-331.8,-337.6,-343.4])c("w",85.4,X,253.1,1.5,2.9,!0),c("e",99.4,X,253.1,1.5,2.9,!0);const L=[80,85.4,-347,-321.6],U=249.9,V=252.2;t.walls("plaster",mc(xe(L)),n,U),t.roof("coppi","plaster",we(85.4,-321.6,0),[.35,25.05,-5.4,0],U,V,{ridgeV:0,over:.35}),t.face("plaster",[0,0,1],[80,U,-321.6],[85.4,U,-321.6],[85.4,V,-321.6]),t.face("plaster",[0,0,-1],[80,U,-347],[85.4,U,-347],[85.4,V,-347]),t.face("plaster",[1,0,0],[85.4,U,-347],[85.4,V,-347],[85.4,V,-321.6],[85.4,U,-321.6]),s(L,V);for(const X of[-323.5,-329.5,-333])a("trim","w",80,X,n(80,X)+1.3,.55,U-n(80,X)-1.6,.09);h(L,U);for(const X of[-326.5,-337,-341,-345])c("w",80,X,246.6,.9,1.5);for(const X of[-331.2,-337,-341,-345])c("w",80,X,242.9,.9,1.5);t.add("dark",new Ai(.55,12),new Ht().makeRotationY(-Math.PI/2).setPosition(79.86,248.4,-323.8)),a("dark","w",80,-326.5,i(79.6,-326.5),1.3,2.7,.13,!0);const Y=[83.4,99.6,-363,-347],st=255.6;r("niche",Y,st),t.roof("coppi","niche",we(91.5,-347,0),[0,16,-8.1,8.1],st,259,{hip0:6.5,hip1:8,over:.5}),h(Y,st),s(Y,259,.6);for(const X of[241.2,245,249,252.4])l("w",83.4,-362.5,-347.5,X,3.7),l("n",-363,84,99,X,3.7);l("e",99.6,-362.8,-357.3,252.4,2.7);const ht=[83.4,99.9,-367.2,-363];r("plaster",ht,245.2),t.cap("flat",Ve(xe(ht),-.3),245.25),t.band("trim",xe(ht),244.9,245.4,.12),l("w",83.4,-367,-363.2,241.6,3),l("n",-367.2,84,99.5,241.6,3.6),s(ht,245.5);const ft=[99.6,145.4,-356.6,-343.4],j=256.6;r("plaster",ft,j),t.roof("coppi","plaster",we(99.6,-350,90),[-4,45.8,-6.6,6.6],j,259.1,{hip1:6,over:.45}),h(ft,j),s(ft,259.1);const nt=[99.6,145.4,-359.8,-356.6];r("plaster",nt,253.4),t.cap("flat",xe(nt),253.45),t.band("trim",xe(nt),253.1,253.6,.12),s(nt,253.7);for(const X of[244.6,248.6,253.6])l("s",-343.4,102,124,X,3.6),X<253&&l("n",-359.8,100,145,X,3.6);l("n",-356.6,100,142,254.2,3.6,1,1.5),l("e",145.4,-359.5,-357,250.5,2.4),l("e",145.4,-356,-351,252.6,2.4);const St=[125.6,142.3,-343.4,-310.2],it=257.6;r("plaster",St,it),t.roof("coppi","plaster",we(134,-310.2,0),[.45,39.8,-8.4,8.3],it,260,{hip1:5,over:.45}),h(St,it),s([125.6,142.3,-350,-310.2],260);for(const X of[249.2,254])l("w",125.6,-343,-318,X,3.8),l("e",142.3,-343,-309.5,X,3.8),l("s",-310.2,127.5,141,X,3.6);const et=[99.4,102.3,-343.4,-322],ut=[102.3,125.6,-322.4,-317];r("plaster",et,251.2),t.roof("coppi","plaster",we(99.4,-322,0),[.4,21,0,2.9],251.3,252.7,{ridgeV:0,over:.3}),s(et,252.9,.4),r("plaster",ut,251),t.roof("coppi","plaster",we(102.3,-317,90),[.4,22.9,-5.4,0],251.1,252.9,{ridgeV:0,over:.3}),s(ut,253);const xt=[102.3,109.6,-341,-324.5];r("plaster",xt,249.4),t.cap("flat",xe(xt),249.45),t.band("trim",xe(xt),249.15,249.6,.12),s(xt,249.7,.3);for(let X=110.8;X<124.5;X+=2.8)a("dark","s",-343.4,X,i(X,-343),2,3.2,.12,!0),a("dark","n",-322.4,X,i(X,-323),2,3.2,.12,!0);for(let X=-340.5;X<-324;X+=2.9)a("dark","w",125.6,X,i(125,X),2,3.2,.12,!0);l("e",109.6,-340.5,-325,246.3,3,1,1.6);const F=[99.4,105.2,-322,-317],ot=i(102.2,-316.6);r("niche",F,254.6),t.band("trim",xe(F),254.3,254.65,.12),a("trim","s",-317,102.2,ot,3.3,5.4,.07,!0),a("dark","s",-317,102.2,ot,2.4,4.9,.13,!0),c("s",-317,102.2,ot+7.2,1.2,2),s(F,254.8,.3);const J=[105.2,126,-317,-308.2],rt=255.2;r("plaster",J,rt),t.roof("coppi","plaster",we(105.2,-312.6,90),[0,20.8,-4.4,4.4],rt,257.9,{over:.4}),h(J,rt),s(J,257.9,.6);const dt=i(104.6,-312.6);a("trim","w",105.2,-312.6,dt,4,5.6,.08,!0),a("dark","w",105.2,-312.6,dt,2.2,4.2,.15,!0),a("trim","w",105.2,-312.6,dt+5.6,4.6,.4,.3),c("w",105.2,-312.6,dt+6.6,1.6,2.2,!0);for(const X of[-314.7,-310.5])c("w",105.2,X,252.2,.8,1.6,!0);return l("s",-308.2,106,125,251.9,3.1,1,1.7),l("s",-308.2,106,125,248.3,3.1,1,1.4),l("n",-317,106,125,253,3.6,1,1.4),{object:t.build({stone:Yt(15324074,"stone"),trim:Yt(15523004),niche:Yt(13216640),white:Yt(15326658),plaster:Yt(14864558),coppi:Yt(13347988,"roof"),dark:Yt(4866104,"smooth"),dome:Yt(11181188),iron:Yt(4011826,"smooth"),flat:Yt(11184534)}),obstacles:e}}const gx={name:"san-francesco-paola",replace:["9ad9ec5d3f2445cb-1","9ad9ec5d3f2445cb-2","9ad9ec5d3f2445cb-3"],build:mx},Ke=we(450.2,-13.7,62.6),vc=we(450.2,-13.7,-27.4),vx=248.8,Qt=i=>vx+i,ne={u1:25.2,v0:-12.3,eave:12.2,ridge:14.4},Ee={u0:4.5,u1:17.5,v0:5.3,v1:16},Sn={eave:11.4,ridge:13.2},_x=[[0,0],[0,3.6],[-4.7,3.6],[-4.7,16.2],[-.9,16.2],[-.9,25.7],[35.1,25.7],[35.1,14.3],[30.4,14.3],[29.2,16.7],[25.2,16.7],[25.2,0]],Su=(i,t,e)=>typeof i=="number"?i:i(t,e),Dn=(i,t)=>(e,n=0)=>Ke.p2(e,i+t*n),mi=(i,t)=>(e,n=0)=>Ke.p2(i+t*n,e),Fo=i=>{const t=i(0),e=i(0,1);return[e[0]-t[0],e[1]-t[1]]},Oo=i=>i.map(([t,e])=>Ke.p2(t,e));function xx(i,t,e){const n=(A,I)=>t(A,I)-1.2,s=(A,I,L,U,V,Y)=>{const st=Math.max(1,Math.ceil(Math.abs(U-L)/4)),ht=Fo(I);for(let ft=0;ft<st;ft++){const j=I(L+(U-L)*ft/st),nt=I(L+(U-L)*(ft+1)/st);i.face(A,[ht[0],0,ht[1]],[j[0],Su(V,...j),j[1]],[nt[0],Su(V,...nt),nt[1]],[nt[0],Y,nt[1]],[j[0],Y,j[1]])}},r=(A,I,L,U,V,Y,st=.06,ht=0)=>i.panel(A,I(L-U/2),I(L+U/2),Qt(V),Qt(Y),Fo(I),st,ht),o=(A,I,L,U,V,Y,st)=>{const ht=[I(L,-.05),I(U,-.05),I(U,st),I(L,st)];i.walls(A,ht,typeof V=="number"?Qt(V):V,Qt(Y)),i.cap(A,ht,Qt(Y))},a=(A,I,L,U,V,Y=!0,st=!1)=>{r("stone",A,I,U+.5,L-.15,L+V+.2,.05,st?(U+.5)/2:0),r("glass",A,I,U,L,L+V,.1,st?U/2:0),Y&&!st&&o("stone",A,I-U/2-.35,I+U/2+.35,L-.14,L,.18)},c=(A,I,L)=>e.push({ring:A,top:Qt(I),...L&&{holes:L}}),l=(A,I,L,U,V,Y,st,ht=.62)=>{const ft=U*ht,j=[[L-U/2,V],[L-U/2,V+Y]],nt=Math.acos((U/2-ft)/ft),St=6;for(let ut=1;ut<=St;ut++){const xt=Math.PI-(Math.PI-nt)*ut/St;j.push([L-U/2+ft+ft*Math.cos(xt),V+Y+ft*Math.sin(xt)])}for(let ut=St-1;ut>=1;ut--){const xt=Math.PI-(Math.PI-nt)*ut/St;j.push([L+U/2-ft-ft*Math.cos(xt),V+Y+ft*Math.sin(xt)])}j.push([L+U/2,V+Y],[L+U/2,V]);const it=Fo(I),et=Math.hypot(...it);i.face(A,[it[0],0,it[1]],...j.map(([ut,xt])=>{const[F,ot]=I(ut);return[F+it[0]/et*st,Qt(xt),ot+it[1]/et*st]}))},h=mi(0,-1);s("plaster",h,ne.v0,0,n,Qt(ne.eave));for(const[A,I]of[[ne.v0,ne.v0+.9],[-.9,0]])o("stone",h,A,I,n,ne.eave+.9,.12);o("stone",h,ne.v0,0,ne.eave-.25,ne.eave,.3);const u=-6.15;for(let A=0;A<5;A++){const I=.5+(4-A)*.45,L=Qt(.2*(A+1)),U=[h(u-5.9,I),h(u+5.9,I),h(u+5.9,-.05),h(u-5.9,-.05)];i.walls("stone",U,n,L),i.cap("stone",U,L)}l("stone",h,u,4.2,1,2.9,.06),l("glass",h,u,2.6,1,2.5,.12);for(const A of[-1,1])o("stone",h,u+A*2.45-.3,u+A*2.45+.3,n,4,.3);a(h,u,8.7,2.1,3.1,!0),r("stone",h,u,.7,13,13.7,.07,.35);for(const A of[-9.3,-3.1])r("stone",h,A,.9,5.5,8.6,.06);const d=A=>{const I=h(A*6.15+u,0),L=Fo(h),U=[L[0],0,L[1]],V=h(u,0),Y=(st,ht,ft)=>[st[0]+L[0]*ft,ht,st[1]+L[1]*ft];i.face("stone",[0,1,0],Y(I,Qt(ne.eave),.05),Y(V,Qt(ne.ridge),.05),Y(V,Qt(ne.ridge+.4),.05),Y(I,Qt(ne.eave+.4),.05)),i.face("stone",U,Y(I,Qt(ne.eave),.3),Y(V,Qt(ne.ridge),.3),Y(V,Qt(ne.ridge+.4),.3),Y(I,Qt(ne.eave+.4),.3))};d(-1),d(1);const f=Dn(ne.v0,-1),p=Dn(0,1);s("plaster",f,0,ne.u1,n,Qt(ne.eave)),s("plaster",p,0,ne.u1,Qt(8.5),Qt(ne.eave));for(const A of[4.5,9.5,14.5,19.5])a(f,A,8.4,.9,2.2,!1,!0),a(p,A,9.4,.9,1.9,!1,!0);o("stone",f,0,ne.u1,ne.eave-.3,ne.eave,.3),o("stone",p,0,ne.u1,ne.eave-.3,ne.eave,.3),i.roof("roof","plaster",Ke,[0,ne.u1,ne.v0,0],Qt(ne.eave),Qt(ne.ridge),{over:.3});const v=ne.u1,m=ne.v0/2,g=6.1,M=Ke.p2(v,m),x=Ke.p3(v,Qt(11.6),m),_=Array.from({length:7},(A,I)=>{const L=-Math.PI/2+Math.PI*I/6;return[v+g*Math.cos(L),m+g*Math.sin(L)]});_.slice(0,-1).forEach((A,I)=>{const L=Ke.p2(...A),U=Ke.p2(..._[I+1]),V=Qt(8.6);i.face("plaster",[(L[0]+U[0])/2-M[0],0,(L[1]+U[1])/2-M[1]],[L[0],n(...L),L[1]],[U[0],n(...U),U[1]],[U[0],V,U[1]],[L[0],V,L[1]]);const Y=st=>[M[0]+(st[0]-M[0])*1.08,V-.3,M[1]+(st[1]-M[1])*1.08];i.face("roof",[0,1,0],Y(L),Y(U),x)}),c(Oo([[ne.u1,ne.v0],..._.slice(1,-1),[ne.u1,0]]),11.6),c(Oo([[0,ne.v0],[ne.u1,ne.v0],[ne.u1,0],[0,0]]),ne.ridge);const w=Ke.rect(5.6,9.8,-17.6,-13.4);i.walls("stone",w,n,Qt(11.4)),i.band("stone",w,Qt(11.4),Qt(11.8),.25);for(const[A,I]of[[mi(5.6,-1),-15.5],[mi(9.8,1),-15.5],[Dn(-17.6,-1),7.7],[Dn(-13.4,1),7.7]])r("glass",A,I,1.5,8.2,10.6,.1,.75),r("stone",A,I,2,8,10.9,.06,1);const E=Ke.p3(7.7,Qt(14),-15.5),C=[Ke.p3(5.4,Qt(11.8),-17.8),Ke.p3(10,Qt(11.8),-17.8),Ke.p3(10,Qt(11.8),-13.2),Ke.p3(5.4,Qt(11.8),-13.2)];C.forEach((A,I)=>i.face("roof",[0,1,0],A,C[(I+1)%4],E)),c(w,14);const D=(A,I,L,U,V,Y,st,ht="house")=>{const ft=Ke.rect(A,I,L,U);return i.walls(ht,ft,n,Qt(V)),i.roof("roof",ht,st==="u"?Ke:vc,st==="u"?[A,I,L,U]:[-U,-L,A,I],Qt(V),Qt(Y),{over:.35}),c(ft,Y),ft};D(-1.2,10.5,-21.6,-12.3,7.2,9,"v"),D(10.5,21,-21.6,-12.3,7.8,9.6,"v"),D(2,26,-28.4,-21.6,6.6,8.4,"u");const T=mi(-1.2,-1);for(const A of[-19.6,-14.2])a(T,A,4.3,1,1.7,!0),a(T,A,1,1,1.9,!1);a(Dn(-12.3,-1),14.5,4.3,.9,1.5,!1);const y=Oo(_x),O=Oo([[Ee.u0,Ee.v0],[Ee.u1,Ee.v0],[Ee.u1,Ee.v1],[Ee.u0,Ee.v1]]);i.walls("ochre",y,n,Qt(Sn.eave)),i.band("stone",y,Qt(5.2),Qt(5.5),.12),i.band("stone",y,Qt(Sn.eave-.4),Qt(Sn.eave),.4),c(y,Sn.ridge,[O]),i.cap("roof",y,Qt(Sn.eave-.6),[O]);const R=(A,I,L,U,V=[[1.3,2.2,!0],[6.6,2.2,!1]])=>{for(let Y=I+U/2;Y<L;Y+=U)for(const[st,ht,ft]of V)a(A,Y,st,1,ht,!1,ft)},N=mi(-4.7,-1);R(N,3.6,16.2,3.3),R(mi(-.9,-1),16.2,25.7,3.2),R(Dn(25.7,1),-.9,35.1,3.6),R(mi(35.1,1),14.3,25.7,3.6),R(Dn(3.6,-1),-4.7,0,3),R(Dn(16.2,1),-4.7,-.9,3.8),R(Dn(14.3,-1),30.4,35.1,4);const H=(A,I,L,U)=>{const V=(L-I)/U,Y=V-.8;for(let st=0;st<U;st++){const ht=I+(st+.5)*V;r("glass",A,ht,Y,.2,3.8,.1,Y/2),r("glass",A,ht,Y,6,9.6,.1,Y/2)}for(let st=0;st<=U;st++){const ht=I+st*V;o("stone",A,ht-.35,ht+.35,n,5.9,.15),o("stone",A,ht-.3,ht+.3,5.9,9.6,.12)}o("stone",A,I,L,5.6,5.95,.2),o("stone",A,I,L,9.5,9.9,.3)},z=[Dn(Ee.v0,1),mi(Ee.u1,-1),Dn(Ee.v1,-1),mi(Ee.u0,1)];i.walls("cream",O,n,Qt(Sn.eave-.4),!0),H(z[0],Ee.u0,Ee.u1,4),H(z[2],Ee.u0,Ee.u1,4),H(z[1],Ee.v0,Ee.v1,3),H(z[3],Ee.v0,Ee.v1,3);const b=(A,I,L,U,V={})=>i.roof("roof","ochre",A,I,Qt(L),Qt(U),{over:.4,...V});b(Ke,[Ee.u0,25.2,0,Ee.v0],Sn.eave-.4,Sn.ridge-.7),b(Ke,[-.9,35.1,Ee.v1,25.7],Sn.eave,Sn.ridge,{hip0:0,hip1:0}),b(vc,[-16,-5.3,Ee.u1,25.2],Sn.eave-.4,Sn.ridge-.7),b(vc,[-16.2,-3.6,-4.7,4.5],12.4,14.4)}function Mx(i){const t=new ws,e=[];xx(t,i,e);const n=t.build({plaster:Yt(15129792),ochre:Yt(14667952),house:Yt(15324848),cream:Yt(15721152),stone:Yt(13481614,"stone"),roof:Yt(13019797,"roof"),glass:Yt(4865846,"smooth")});return n.children.filter(s=>s.name==="stone").forEach(s=>{const r=s.geometry.getAttribute("uv");for(let o=0;o<r.array.length;o++)r.array[o]*=.6}),{object:n,obstacles:e}}const yx={name:"sant-agostino",replace:["ccb03441614c4674-1","ccb03441614c4674-2","ccb03441614c4674-3","ccb03441614c4674-4"],build:Mx};function Sx(i,t,e,n=Object.assign({"./places/cappuccinelle.place.ts":ex,"./places/palazzo-arnone.place.ts":sx,"./places/rendano.place.ts":lx,"./places/san-domenico.place.ts":ux,"./places/san-francesco-assisi.place.ts":px,"./places/san-francesco-paola.place.ts":gx,"./places/sant-agostino.place.ts":yx})){const s=c=>c.split(":")[0],r=new Set(t.flatMap(c=>[c.id,s(c.id)])),o=new Set,a=[];for(const[c,l]of Object.entries(n)){const h=l.replace.find(d=>!r.has(d)||o.has(d));if(h){console.warn("Sostituzione non applicata",c,h);continue}const u=l.build(e,t);if(!u.object||!u.obstacles.length||u.obstacles.some(d=>!Number.isFinite(d.top)||d.ring.length<3||!d.ring.flat().every(Number.isFinite))){console.warn("Modello incompleto",c);continue}u.object.name=l.name,i.add(u.object),a.push(...u.obstacles),l.replace.forEach(d=>o.add(d))}return{buildings:t.filter(c=>!o.has(c.id)&&!o.has(s(c.id))),obstacles:a}}function $s(i,t,e,n,s){const r=new zt(t),o=i.getAttribute("position").count,a=new Float32Array(o*3);for(let c=0;c<o;c++)r.toArray(a,3*c);return i.setAttribute("color",new Ge(a,3)),i.translate(e,n,s)}function xi(i,t,e,n,s,r,o=0){return $s(new Re(i,t,e),n,s,r,o)}function ul(i,t,e,n,s=!1){if(!n.length)return;const r=new El(Rf(e),new of({vertexColors:!0,shininess:35}),n.length);r.name=t;const o=new zt;n.forEach(({matrix:a,paint:c},l)=>{r.setMatrixAt(l,a),s&&c&&r.setColorAt(l,o.setHex(c))}),r.castShadow=r.receiveShadow=!0,i.add(r)}function bx(i,t){const e=new Re(3.12,.62,1.66),n=e.getAttribute("position");for(let o=0;o<n.count;o++)n.getY(o)>0&&n.setXYZ(o,n.getX(o)*.61-.23,n.getY(o),n.getZ(o)*.85);e.computeVertexNormals();const s=[$s(e,3490890,-.17,1.15,0),xi(3.93,.16,1.68,2434601,0,.26),xi(.04,.17,.82,2237219,2.035,.52)],r=[xi(4.06,.57,1.77,16777215,0,.615),xi(1.95,.09,1.44,16777215,-.4,1.46)];for(const o of[-1,1]){r.push($s(new Re(.09,.58,.06).rotateX(-o*.215),16777215,-.31,1.17,o*.77)),s.push(xi(.05,.18,.38,15197913,2.03,.754,o*.59),xi(.05,.23,.34,10560532,-2.03,.73,o*.62));for(const a of[-1.28,1.28])s.push($s(new Ue(.335,.335,.21,8).rotateX(Math.PI/2),2171168,a,.315,o*.822)),s.push($s(new Ai(.197,8).rotateY(o===1?0:Math.PI),10658719,a,.315,o*.93))}ul(i,"Carrozzerie",r,t,!0),ul(i,"Vetri e ruote",s,t)}const zo=[13881285,16118762,8489361,2895923,3427425,11482411,9344143,4277579,15067110];function Ex(i,t,e,n,s=gn){const r=An(810273),o=[],a=[],c=[];if(s===ln)for(const[l,h,u,d,f,p]of[[-1360,-2267,106,22,2.77,.17],[-1369,-2272,88,3,2.75,0],[-2244,-2191,69,14,2.9,0],[-2475,-2060,69,12,2.9,0],[-2436,-2046,69,11,2.9,0]]){const v=we(l,h,u);for(let m=0;m<d;m++){const g=m*f,M=v.p2(g,0);if(r()<.22||c.some(w=>Ei(w,M)<2.6)||[-2,0,2].some(w=>n(...v.p2(g,w))!==-1/0))continue;const x=v.matrix(g,e(...M)+p,0),_=(e(...v.p2(g,2))-e(...v.p2(g,-2)))/4;x.multiply(new Ht().makeRotationZ(Math.atan(_))),r()<.4&&x.multiply(new Ht().makeRotationY(Math.PI)),a.push({matrix:x,paint:zo[Math.floor(r()*zo.length)]}),c.push(M)}}for(const[l,h]of t.roads){if(s===ln&&h===11||h<7.5&&h!==5.1)continue;const u=h>=7.5;let d=u?9+11*r():1/0,f=6+r()*(u?12:32);const p=r()<.5?1:-1;for(let v=1;v<l.length;v++){const m=l[v-1],g=l[v],M=Ei(m,g);if(!M)continue;const x=(g[0]-m[0])/M,_=(g[1]-m[1])/M,w=(C,D)=>[m[0]+C*x-D*_,m[1]+C*_+D*x],E=([C,D],T)=>Ki(s,C,D,10)&&(s!==ln||Math.hypot(C+1381,D+2259)>32&&Math.hypot(C+1810,D+2340)>22&&Math.hypot(C+2285,D+2155)>23)&&n(C,D)===-1/0&&c.every(y=>Ei(y,[C,D])>T);for(;d<M;d+=35){const C=w(d,p*(h/2+.34));if(!E(C,3))continue;const D=new Ht().makeRotationY(Math.atan2(x*p,_*p));o.push({matrix:D.setPosition(C[0],e(...C),C[1])}),c.push(C)}for(d-=M;f<M;f+=r()<(u?.6:.23)?6.1+r()*1.7:18+r()*38){if(M<5||f<1||f>M-1)continue;const C=r()<.67?p:-p,D=(h/2-1.11)*C,T=w(f,D);if(!E(T,4.8)||!E(w(f-1.6,D),1.2)||!E(w(f+1.6,D),1.2))continue;const y=e(...T),O=(I,L)=>e(...w(f+I,D+L))-y,R=(O(1.3,0)-O(-1.3,0))/2.6,N=(O(0,.82)-O(0,-.82))/1.64;if(Math.abs(R)>.205||Math.abs(N)>.208)continue;const H=new W(x,R,_).normalize().multiplyScalar(C),z=new W(-_,N,x).multiplyScalar(C),b=new W().crossVectors(z,H).normalize(),A=new Ht().makeBasis(H,b,z.crossVectors(H,b));A.scale(new W(.88+r()*.23,.9+r()*.17,.95+r()*.08)),a.push({matrix:A.setPosition(T[0],y,T[1]),paint:zo[Math.floor(r()*zo.length)]}),c.push(T)}f-=M}}ul(i,"Lampioni",[$s(new Ue(.055,.107,5.5,6),4343622,0,2.53,0),xi(1.27,.09,.09,4474950,.6,5.21),xi(.58,.14,.29,5593171,1.14,5.21),xi(.49,.08,.23,14868428,1.14,5.12)],o),bx(i,a)}const Ws=new URLSearchParams(location.search);async function zf(i){const t=await fetch("./data/"+i);if(!t.ok)throw new Error("Dati mancanti · "+i);return t}async function Bo(i){return(await zf(i)).json()}async function _c(i){return new Int16Array(await(await zf(i)).arrayBuffer())}async function wx(){const i=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=i||innerWidth<700,e=le("rotate"),n=matchMedia("(orientation:portrait)");let s=0,r=!0,o=()=>{};function a(){const J=i&&n.matches;J&&!e.open?(o(),e.showModal()):!J&&e.open&&e.close(),s=0}e.addEventListener("cancel",J=>J.preventDefault()),n.addEventListener("change",a),window.addEventListener("resize",a),a();const c=new Q2({canvas:le("view"),alpha:!1,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!0,c.shadowMap.type=Eu;const l=new Sp,h=new bn(59,1,.4,11e3);function u(){c.setPixelRatio(Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)))),c.setSize(innerWidth,innerHeight,!1),h.aspect=innerWidth/innerHeight,h.fov=He(59/Math.min(1,h.aspect)**.35,59,80),h.updateProjectionMatrix()}window.addEventListener("resize",u),u();const d=new l0,[f,p,v,m,g,M,x,_,w,E]=await Promise.all([_c("terrain.bin"),_c("valley.bin"),Bo("buildings.json"),Bo("context.json"),Bo("network.json"),d.loadAsync("./data/city.webp"),d.loadAsync("./data/valley.webp"),d.loadAsync("./data/sky.webp"),d.loadAsync("./data/branches.webp"),sv(d,t)]),{ground:C,valley:D,water:T,floor:y}=iv(f,p,g.rivers),O=jv(l,t,_);Z_(l,C,M,x,E);const R=j_(l,T),N=Qv(c,h,t,R),H=mv(l,T,C),z=Vv(l,g.bridges,C),b=K_(l,C),A=Sx(l,v,C);Nv(l,A.buildings,C,t),Zv(l,m,C),pv(l,g.trees,C,t,w,Tf(z));const I=A.buildings.map(J=>({ring:J.ring,holes:J.holes,top:Lv(J,C)})),L=new e_(y,[...I,...b,...A.obstacles,...z,...H]);Ex(l,g,C,L.obstacle);const U={scene:l,sky:O,area:gn,floor:y,obstacle:L.obstacle,drawMap:s_(g,v,m)};let V=U,Y,st;async function ht(){const[{buildWest:J},rt,dt,X]=await Promise.all([$f(()=>import("./west-B6hu97zK.js"),[],import.meta.url),Bo("ovest.json"),_c("ovest.bin"),d.loadAsync("./data/ovest.webp")]);Y=J(rt,dt,D,t,X,x,_,w,E)}function ft(){return st??=ht().catch(J=>{throw st=void 0,J})}function j(J){if(J===gn)return U;if(!Y)throw new Error("Dati della zona ovest non ancora caricati");return Y}const nt=J=>typeof J!="number"&&Ki(ln,J.x,J.z)?ln:gn;function St(J){const rt=j(nt(J));V!==rt&&(V=rt,L.airspace=V,c.shadowMap.needsUpdate=!0,s=0),L.reset(J)}async function it(J){nt(J)===ln&&await ft(),St(J)}const et=u_(L,h,J=>j(J).drawMap,ft,St),ut=Ws.get("view")?.split(",").map(Number),xt=Number(Ws.get("t")),F=Wr.find(J=>J.id===Ws.get("luogo"));if(Ws.has("tour"))L.elapsed=0;else if(ut?.length===5&&ut.every(Number.isFinite)){const[J,rt,dt,X,at]=ut,B=Ki(ln,J,dt)?ln:gn;await it({x:He(J,B.x-B.width/2,B.x+B.width/2),y:He(rt,180,550),z:He(dt,B.z-B.depth/2,B.z+B.depth/2),heading:X,pitch:He(at,-90,90)})}else F?await it(F.pose):Number.isFinite(xt)&&St(He(xt,0,yi));Ws.has("check")&&Object.assign(window,{sim:{flight:L,renderer:c,get scene(){return V.scene},visit:it}}),o=et.input.clear;const ot=c.domElement;ot.addEventListener("webglcontextlost",()=>Bf("Grafica sospesa. Ricarica la scena per riprendere il volo.")),ot.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{et.input.clear(),s=0}),c.setAnimationLoop(J=>{const rt=s?(J-s)*.001:0;if(s=J,e.open||et.paused()||document.hidden){s=0;return}rt>0&&L.step(L.elapsed===null?Math.min(rt,.1):rt,et.input.read());const{x:dt,y:X,z:at,heading:B,pitch:K}=L.pose;h.position.set(dt,X,at),h.rotation.set(K*bs,-B*bs,0,"YXZ"),V.sky.position.copy(h.position),R.value+=Math.min(.1,rt),N(V.scene),r&&(r=!1,le("loading").hidden=!0,le("hud").hidden=Ws.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),s=0),et.update(J,rt)})}function Bf(i){const t=le("loading");if(t.hidden=!1,t.querySelector("span").textContent=i,!t.querySelector("button")){const e=document.createElement("button");e.className="primary",e.textContent="Riprova",e.onclick=()=>location.reload(),t.appendChild(e)}}wx().catch(i=>{console.error(i),Bf("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});export{wl as C,en as D,Hi as G,ca as I,ws as K,Pe as M,qr as P,Xe as S,Tt as V,Gn as a,Ue as b,nn as c,Ei as d,bs as e,we as f,Sp as g,jv as h,ln as i,ev as j,Sx as k,Nv as l,Zv as m,Vv as n,Ve as o,Yt as p,Lv as q,An as r,Tf as s,Z_ as t,Ex as u,pv as v,Tx as w,s_ as x};
