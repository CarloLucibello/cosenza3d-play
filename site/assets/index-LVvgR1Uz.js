(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const sl="180",Hf=0,Fl=1,Vf=2,_u=1,xu=2,di=3,Wi=0,ln=1,en=2,Bi=0,Ws=1,Ol=2,zl=3,Bl=4,Mu=5,cs=100,Gf=101,Wf=102,Xf=103,qf=104,yu=200,Yf=201,$f=202,Kf=203,Ho=204,Cr=205,Zf=206,jf=207,Jf=208,Qf=209,td=210,ed=211,nd=212,id=213,sd=214,lc=0,hc=1,uc=2,qs=3,fc=4,dc=5,pc=6,mc=7,Ko=0,rd=1,od=2,ki=0,ad=1,cd=2,ld=3,hd=4,ud=5,fd=6,dd=7,Su=300,Ys=301,$s=302,gc=303,vc=304,Zo=306,Si=1e3,us=1001,_c=1002,mn=1003,pd=1004,Xr=1005,Zn=1006,ia=1007,fs=1008,Bn=1009,bu=1010,Eu=1011,Pr=1012,rl=1013,vs=1014,jn=1015,Js=1016,ol=1017,al=1018,Lr=1020,wu=35902,Tu=35899,Au=1021,Ru=1022,Fn=1023,Ir=1026,Dr=1027,cl=1028,ll=1029,Cu=1030,hl=1031,ul=1033,Do=33776,Uo=33777,No=33778,Fo=33779,xc=35840,Mc=35841,yc=35842,Sc=35843,bc=36196,Ec=37492,wc=37496,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Lc=37813,Ic=37814,Dc=37815,Uc=37816,Nc=37817,Fc=37818,Oc=37819,zc=37820,Bc=37821,kc=36492,Hc=36494,Vc=36495,Gc=36283,Wc=36284,Xc=36285,qc=36286,md=3200,Pu=3201,fl=0,gd=1,Fi="",We="srgb",_s="srgb-linear",Vo="linear",ge="srgb",Es=7680,kl=519,vd=512,_d=513,xd=514,Lu=515,Md=516,yd=517,Sd=518,bd=519,Yc=35044,Ed=35048,Hl="300 es",Jn=2e3,Go=2001;class Qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vl=1234567;const xr=Math.PI/180,Ur=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function dl(i,t){return(i%t+t)%t}function wd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Td(i,t,e){return i!==t?(e-i)/(t-i):0}function Mr(i,t,e){return(1-e)*i+e*t}function Ad(i,t,e,n){return Mr(i,t,1-Math.exp(-e*n))}function Rd(i,t=1){return t-Math.abs(dl(i,t*2)-t)}function Cd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ld(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Id(i,t){return i+Math.random()*(t-i)}function Dd(i){return i*(.5-Math.random())}function Ud(i){i!==void 0&&(Vl=i);let t=Vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nd(i){return i*xr}function Fd(i){return i*Ur}function Od(i){return(i&i-1)===0&&i!==0}function zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Iu={DEG2RAD:xr,RAD2DEG:Ur,generateUUID:Qn,clamp:oe,euclideanModulo:dl,mapLinear:wd,inverseLerp:Td,lerp:Mr,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Ld,randFloat:Id,randFloatSpread:Dd,seededRandom:Ud,degToRad:Nd,radToDeg:Fd,isPowerOfTwo:Od,ceilPowerOfTwo:zd,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:kd,normalize:de,denormalize:Un};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ei{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let g=1-a;const m=l*f+c*d+h*p+u*v,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const T=Math.sqrt(M),E=Math.atan2(T,m*x);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}const _=a*x;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+v*_,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,n=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new V,Gl=new Ei;class ie{constructor(t,e,n,s,r,o,a,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],M=s[4],_=s[7],T=s[2],E=s[5],I=s[8];return r[0]=o*v+a*x+l*T,r[3]=o*g+a*M+l*E,r[6]=o*m+a*_+l*I,r[1]=c*v+h*x+u*T,r[4]=c*g+h*M+u*E,r[7]=c*m+h*_+u*I,r[2]=f*v+d*x+p*T,r[5]=f*g+d*M+p*E,r[8]=f*m+d*_+p*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new ie;function Du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){const i=Nr("canvas");return i.style.display="block",i}const Wl={};function Fr(i){i in Wl||(Wl[i]=!0,console.warn(i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Xl=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){const i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}const ue=Gd();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ws;class Wd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Nr("canvas")),ws.width=t.width,ws.height=t.height;const s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xd=0;class pl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oa(s[o].image)):r.push(oa(s[o]))}else r=oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;const aa=new V;class Je extends Qs{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=us,s=us,r=Zn,o=fs,a=Fn,l=Bn,c=Je.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Qn(),this.name="",this.source=new pl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Su;Je.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(d+1)/2,T=(m+1)/2,E=(h+f)/4,I=(u+v)/4,D=(p+g)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=I/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=D/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=D/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yd extends Qs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Je(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new pl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends Yd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uu extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $d extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Yr.subVectors(this.max,sr),Ts.subVectors(t.a,sr),As.subVectors(t.b,sr),Rs.subVectors(t.c,sr),Ti.subVectors(As,Ts),Ai.subVectors(Rs,As),Ki.subVectors(Ts,Rs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Ki.z,Ki.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Ki.z,0,-Ki.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Ki.y,Ki.x,0];return!ca(e,Ts,As,Rs,Yr)||(e=[1,0,0,0,1,0,0,0,1],!ca(e,Ts,As,Rs,Yr))?!1:($r.crossVectors(Ti,Ai),e=[$r.x,$r.y,$r.z],ca(e,Ts,As,Rs,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new V,new V,new V,new V,new V,new V,new V,new V],wn=new V,qr=new qi,Ts=new V,As=new V,Rs=new V,Ti=new V,Ai=new V,Ki=new V,sr=new V,Yr=new V,$r=new V,Zi=new V;function ca(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Kd=new qi,rr=new V,la=new V;class tr{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(la)),this.expandByPoint(rr.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const si=new V,ha=new V,Kr=new V,Ri=new V,ua=new V,Zr=new V,fa=new V;class Zd{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ha.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(ha);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=Ri.dot(this.direction),l=-Ri.dot(Kr),c=Ri.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ha).addScaledVector(Kr,f),d}intersectSphere(t,e){si.subVectors(t.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){ua.subVectors(e,t),Zr.subVectors(n,t),fa.crossVectors(ua,Zr);let o=this.direction.dot(fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);const l=a*this.direction.dot(Zr.crossVectors(Ri,Zr));if(l<0)return null;const c=a*this.direction.dot(ua.cross(Ri));if(c<0||l+c>o)return null;const h=-a*Ri.dot(fa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Jd)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ci.crossVectors(n,dn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ci.crossVectors(n,dn)),Ci.normalize(),jr.crossVectors(dn,Ci),s[0]=Ci.x,s[4]=jr.x,s[8]=dn.x,s[1]=Ci.y,s[5]=jr.y,s[9]=dn.y,s[2]=Ci.z,s[6]=jr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],M=n[7],_=n[11],T=n[15],E=s[0],I=s[4],D=s[8],y=s[12],S=s[1],N=s[5],R=s[9],U=s[13],X=s[2],z=s[6],w=s[10],A=s[14],P=s[3],L=s[7],F=s[11],H=s[15];return r[0]=o*E+a*S+l*X+c*P,r[4]=o*I+a*N+l*z+c*L,r[8]=o*D+a*R+l*w+c*F,r[12]=o*y+a*U+l*A+c*H,r[1]=h*E+u*S+f*X+d*P,r[5]=h*I+u*N+f*z+d*L,r[9]=h*D+u*R+f*w+d*F,r[13]=h*y+u*U+f*A+d*H,r[2]=p*E+v*S+g*X+m*P,r[6]=p*I+v*N+g*z+m*L,r[10]=p*D+v*R+g*w+m*F,r[14]=p*y+v*U+g*A+m*H,r[3]=x*E+M*S+_*X+T*P,r[7]=x*I+M*N+_*z+T*L,r[11]=x*D+M*R+_*w+T*F,r[15]=x*y+M*U+_*A+T*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=u*g*c-v*f*c+v*l*d-a*g*d-u*l*m+a*f*m,M=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,_=h*v*c-p*u*c+p*a*d-o*v*d-h*a*m+o*u*m,T=p*u*l-h*v*l-p*a*f+o*v*f+h*a*g-o*u*g,E=e*x+n*M+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/E;return t[0]=x*I,t[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*m-n*f*m)*I,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*I,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*I,t[4]=M*I,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*I,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*I,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*I,t[8]=_*I,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*m-e*u*m)*I,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*I,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*I,t[12]=T*I,t[13]=(h*v*s-p*u*s+p*n*f-e*v*f-h*n*g+e*u*g)*I,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*I,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,x=l*c,M=l*h,_=l*u,T=n.x,E=n.y,I=n.z;return s[0]=(1-(v+m))*T,s[1]=(d+_)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+m))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(p+M)*I,s[9]=(g-x)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Cs.set(s[0],s[1],s[2]).length();const o=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const c=1/r,h=1/o,u=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Jn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Go)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Jn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Go)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Cs=new V,Tn=new Gt,jd=new V(0,0,0),Jd=new V(1,1,1),Ci=new V,jr=new V,dn=new V,Yl=new Gt,$l=new Ei;class kn{constructor(t=0,e=0,n=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qd=0;const Kl=new V,Ps=new Ei,ri=new Gt,Jr=new V,or=new V,tp=new V,ep=new Ei,Zl=new V(1,0,0),jl=new V(0,1,0),Jl=new V(0,0,1),Ql={type:"added"},np={type:"removed"},Ls={type:"childadded",child:null},da={type:"childremoved",child:null};class Ze extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new V,e=new kn,n=new Ei,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ie}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(or,Jr,this.up):ri.lookAt(Jr,or,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ri),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ze.DEFAULT_UP=new V(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new V,oi=new V,pa=new V,ai=new V,Is=new V,Ds=new V,th=new V,ma=new V,ga=new V,va=new V,_a=new Ue,xa=new Ue,Ma=new Ue;class Nn{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),oi.subVectors(n,e),pa.subVectors(t,e);const o=An.dot(An),a=An.dot(oi),l=An.dot(pa),c=oi.dot(oi),h=oi.dot(pa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return _a.setScalar(0),xa.setScalar(0),Ma.setScalar(0),_a.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),Ma.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(xa,r.y),o.addScaledVector(Ma,r.z),o}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),oi.subVectors(t,e),An.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),An.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Is.subVectors(s,n),Ds.subVectors(r,n),ma.subVectors(t,n);const l=Is.dot(ma),c=Ds.dot(ma);if(l<=0&&c<=0)return e.copy(n);ga.subVectors(t,s);const h=Is.dot(ga),u=Ds.dot(ga);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Is,o);va.subVectors(t,r);const d=Is.dot(va),p=Ds.dot(va);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ds,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return th.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(th,a);const m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Is,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=dl(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ya(o,r,t+1/3),this.g=ya(o,r,t),this.b=ya(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=Fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ue.workingToColorSpace(tn.copy(this),t),Math.round(oe(tn.r*255,0,255))*65536+Math.round(oe(tn.g*255,0,255))*256+Math.round(oe(tn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=We){ue.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Qr);const n=Mr(Pi.h,Qr.h,e),s=Mr(Pi.s,Qr.s,e),r=Mr(Pi.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ot;Ot.NAMES=Fu;let ip=0;class er extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Ws,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Cr,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Cr&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ou extends er{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new V,to=new wt;let sp=0;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}}class zu extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bu extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let rp=0;const _n=new Gt,Sa=new Ze,Us=new V,pn=new qi,ar=new qi,Ye=new V;class ye extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Du(t)?Bu:zu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(pn.min,ar.min),pn.expandByPoint(Ye),Ye.addVectors(pn.max,ar.max),pn.expandByPoint(Ye)):(pn.expandByPoint(ar.min),pn.expandByPoint(ar.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),Ye.add(Us)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new V,l[D]=new V;const c=new V,h=new V,u=new V,f=new wt,d=new wt,p=new wt,v=new V,g=new V;function m(D,y,S){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(N),a[D].add(v),a[y].add(v),a[S].add(v),l[D].add(g),l[y].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,y=x.length;D<y;++D){const S=x[D],N=S.start,R=S.count;for(let U=N,X=N+R;U<X;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new V,_=new V,T=new V,E=new V;function I(D){T.fromBufferAttribute(s,D),E.copy(T);const y=a[D];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(E,y);const N=_.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,N)}for(let D=0,y=x.length;D<y;++D){const S=x[D],N=S.start,R=S.count;for(let U=N,X=N+R;U<X;U+=3)I(t.getX(U+0)),I(t.getX(U+1)),I(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new Gt,ji=new Zd,eo=new tr,nh=new V,no=new V,io=new V,so=new V,ba=new V,ro=new V,ih=new V,oo=new V;class Pe extends Ze{constructor(t=new ye,e=new Ou){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ba.fromBufferAttribute(u,t),o?ro.addScaledVector(ba,h):ro.addScaledVector(ba.sub(e),h))}e.add(ro)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(eo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(eo,nh)===null||ji.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(eh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(eh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,T=M;_<T;_+=3){const E=a.getX(_),I=a.getX(_+1),D=a.getX(_+2);s=ao(this,m,t,n,c,h,u,E,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=ao(this,o,t,n,c,h,u,x,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,T=M;_<T;_+=3){const E=_,I=_+1,D=_+2;s=ao(this,m,t,n,c,h,u,E,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=g,M=g+1,_=g+2;s=ao(this,o,t,n,c,h,u,x,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function op(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:i}}function ao(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);const h=op(i,t,e,n,no,io,so,ih);if(h){const u=new V;Nn.getBarycoord(ih,no,io,so,u),s&&(h.uv=Nn.getInterpolatedAttribute(s,a,l,c,u,new wt)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,a,l,c,u,new wt)),o&&(h.normal=Nn.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new V,materialIndex:0};Nn.getNormal(no,io,so,f.normal),h.face=f,h.barycoord=u}return h}class Re extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(v,g,m,x,M,_,T,E,I,D,y){const S=_/I,N=T/D,R=_/2,U=T/2,X=E/2,z=I+1,w=D+1;let A=0,P=0;const L=new V;for(let F=0;F<w;F++){const H=F*N-U;for(let Y=0;Y<z;Y++){const tt=Y*S-R;L[v]=tt*x,L[g]=H*M,L[m]=X,c.push(L.x,L.y,L.z),L[v]=0,L[g]=0,L[m]=E>0?1:-1,h.push(L.x,L.y,L.z),u.push(Y/I),u.push(1-F/D),A+=1}}for(let F=0;F<D;F++)for(let H=0;H<I;H++){const Y=f+H+z*F,tt=f+H+z*(F+1),at=f+(H+1)+z*(F+1),pt=f+(H+1)+z*F;l.push(Y,tt,pt),l.push(tt,at,pt),P+=6}a.addGroup(d,P,y),d+=P,f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){const t={};for(let e=0;e<i.length;e++){const n=Ks(i[e]);for(const s in n)t[s]=n[s]}return t}function ap(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const cp={clone:Ks,merge:cn};var lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends er{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ml extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new V,sh=new wt,rh=new wt;class yn extends ml{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,sh,rh),e.subVectors(rh,sh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ns=-90,Fs=1;class up extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Ns,Fs,t,e);s.layers=this.layers,this.add(s);const r=new yn(Ns,Fs,t,e);r.layers=this.layers,this.add(r);const o=new yn(Ns,Fs,t,e);o.layers=this.layers,this.add(o);const a=new yn(Ns,Fs,t,e);a.layers=this.layers,this.add(a);const l=new yn(Ns,Fs,t,e);l.layers=this.layers,this.add(l);const c=new yn(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Hu extends Je{constructor(t=[],e=Ys,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fp extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Bi});r.uniforms.tEquirect.value=e;const o=new Pe(s,r),a=e.minFilter;return e.minFilter===fs&&(e.minFilter=Zn),new up(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class zi extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dp={type:"move"};class Ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pp extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new V;class yr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gp extends Je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=mn,h=mn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oh extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Os=new Gt,ah=new Gt,co=[],ch=new qi,vp=new Gt,cr=new Pe,lr=new tr;class gl extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),ch.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(ch)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),lr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),ah.multiplyMatrices(n,Os),cr.matrixWorld=ah,cr.raycast(t,co);for(let o=0,a=co.length;o<a;o++){const l=co[o];l.instanceId=r,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gp(new Float32Array(s*this.count),s,this.count,cl,jn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wa=new V,_p=new V,xp=new ie;class os{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wa.subVectors(n,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xp.getNormalMatrix(t),s=this.coplanarPoint(wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new tr,Mp=new wt(.5,.5),lo=new V;class jo{constructor(t=new os,e=new os,n=new os,s=new os,r=new os,o=new os){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],M=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,m-p,T-x).normalize(),s[1].setComponents(c+o,d+h,m+p,T+x).normalize(),s[2].setComponents(c+a,d+u,m+v,T+M).normalize(),s[3].setComponents(c-a,d-u,m-v,T-M).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,m-g,T-_).normalize();else if(s[4].setComponents(c-l,d-f,m-g,T-_).normalize(),e===Jn)s[5].setComponents(c+l,d+f,m+g,T+_).normalize();else if(e===Go)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);const e=Mp.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vl extends Je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _l extends Je{constructor(t,e,n=vs,s,r,o,a=mn,l=mn,c,h=Ir,u=1){if(h!==Ir&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Vu extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class bi extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new V,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function x(){const _=new V,T=new V;let E=0;const I=(e-t)/n;for(let D=0;D<=r;D++){const y=[],S=D/r,N=S*(e-t)+t;for(let R=0;R<=s;R++){const U=R/s,X=U*l+a,z=Math.sin(X),w=Math.cos(X);T.x=N*z,T.y=-S*n+g,T.z=N*w,u.push(T.x,T.y,T.z),_.set(z,I,w).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-S),y.push(p++)}v.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){const S=v[y][D],N=v[y+1][D],R=v[y+1][D+1],U=v[y][D+1];(t>0||y!==0)&&(h.push(S,N,U),E+=3),(e>0||y!==r-1)&&(h.push(N,R,U),E+=3)}c.addGroup(m,E,0),m+=E}function M(_){const T=p,E=new wt,I=new V;let D=0;const y=_===!0?t:e,S=_===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;const N=p;for(let R=0;R<=s;R++){const X=R/s*l+a,z=Math.cos(X),w=Math.sin(X);I.x=y*w,I.y=g*S,I.z=y*z,u.push(I.x,I.y,I.z),f.push(0,S,0),E.x=z*.5+.5,E.y=w*.5*S+.5,d.push(E.x,E.y),p++}for(let R=0;R<s;R++){const U=T+R,X=N+R;_===!0?h.push(X,X+1,U):h.push(X+1,X,U),D+=3}c.addGroup(m,D,_===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xl extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ml extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new V,_=new V,T=new V;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],_),d(e[E+2],T),l(M,_,T,x)}function l(x,M,_,T){const E=T+1,I=[];for(let D=0;D<=E;D++){I[D]=[];const y=x.clone().lerp(_,D/E),S=M.clone().lerp(_,D/E),N=E-D;for(let R=0;R<=N;R++)R===0&&D===E?I[D][R]=y:I[D][R]=y.clone().lerp(S,R/N)}for(let D=0;D<E;D++)for(let y=0;y<2*(E-D)-1;y++){const S=Math.floor(y/2);y%2===0?(f(I[D][S+1]),f(I[D+1][S]),f(I[D][S])):(f(I[D][S+1]),f(I[D+1][S+1]),f(I[D+1][S]))}}function c(x){const M=new V;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(x),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const x=new V;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const _=g(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;o.push(_,1-T)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){const M=o[x+0],_=o[x+2],T=o[x+4],E=Math.max(M,_,T),I=Math.min(M,_,T);E>.9&&I<.1&&(M<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){const _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){const x=new V,M=new V,_=new V,T=new V,E=new wt,I=new wt,D=new wt;for(let y=0,S=0;y<r.length;y+=9,S+=6){x.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),E.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),T.copy(x).add(M).add(_).divideScalar(3);const N=g(T);v(E,S+0,x,N),v(I,S+2,M,N),v(D,S+4,_,N)}}function v(x,M,_,T){T<0&&x.x===1&&(o[M]=x.x-1),_.x===0&&_.z===0&&(o[M]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.vertices,t.indices,t.radius,t.details)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new V,s=[],r=[],o=[],a=new V,l=new Gt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yl extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yp extends yl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ho=new V,Ta=new Sl,Aa=new Sl,Ra=new Sl;class Gu extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ho.subVectors(s[0],s[1]).add(s[0]),c=ho);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ho),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ta.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,g),Aa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,g),Ra.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Ta.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Aa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ra.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ta.calc(l),Aa.calc(l),Ra.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Sp(i,t){const e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function Ep(i,t){return i*i*t}function Sr(i,t,e,n){return Sp(i,t)+bp(i,e)+Ep(i,n)}function wp(i,t){const e=1-i;return e*e*e*t}function Tp(i,t){const e=1-i;return 3*e*e*i*t}function Ap(i,t){return 3*(1-i)*i*i*t}function Rp(i,t){return i*i*i*t}function br(i,t,e,n,s){return wp(i,t)+Tp(i,e)+Ap(i,n)+Rp(i,s)}class Wu extends ei{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cp extends ei{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xu extends ei{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends ei{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends ei{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Sr(t,s.x,r.x,o.x),Sr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $u extends ei{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Sr(t,s.x,r.x,o.x),Sr(t,s.y,r.y,o.y),Sr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lh(a,l.x,c.x,h.x,u.x),lh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var Wo=Object.freeze({__proto__:null,ArcCurve:yp,CatmullRomCurve3:Gu,CubicBezierCurve:Wu,CubicBezierCurve3:Cp,EllipseCurve:yl,LineCurve:Xu,LineCurve3:qu,QuadraticBezierCurve:Yu,QuadraticBezierCurve3:$u,SplineCurve:Ku});class Pp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wo[s.type]().fromJSON(s))}return this}}class Or extends Pp{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Xu(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Yu(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Wu(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ku(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new yl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ms extends Or{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Or().fromJSON(s))}return this}}function Lp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Zu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return zr(r,o,e,a,l,c,0),o}function Zu(i,t,e,n,s){let r;if(s===Yp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hh(o/n|0,i[o],i[o+1],r);return r&&Zs(r,r.next)&&(kr(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Dp(i,n,s,r):Ip(i)){t.push(l.i,i.i,c.i),kr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Up(xs(i),t),zr(i,t,e,n,s,r,2)):o===2&&Np(i,t,e,n,s,r):zr(xs(i),t,e,n,s,r,1);break}}}function Ip(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&dr(s,a,r,l,o,c,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),m=$c(d,p,t,e,n),x=$c(v,g,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&dr(a,h,l,u,c,f,M.x,M.y)&&Ce(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&dr(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&dr(a,h,l,u,c,f,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&dr(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Up(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Zs(n,s)&&Ju(n,e,e.next,s)&&Br(n,s)&&Br(s,n)&&(t.push(n.i,e.i,s.i),kr(e),kr(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function Np(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wp(o,a)){let l=Qu(o,a);o=xs(o,o.next),l=xs(l,l.next),zr(o,t,e,n,s,r,0),zr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Zu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Op);for(let r=0;r<s.length;r++)e=zp(s[r],e);return e}function Op(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zp(i,t){const e=Bp(i,t);if(!e)return t;const n=Qu(e,i);return xs(n,n.next),xs(e,e.next)}function Bp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ju(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Br(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&kp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function kp(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Hp(i,t,e,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function $c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ju(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function dr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ju(i,t,e,n,s,r,o,a)}function Wp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xp(i,t)&&(Br(i,t)&&Br(t,i)&&qp(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||Zs(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function Ju(i,t,e,n){const s=fo(Ce(i,t,e)),r=fo(Ce(i,t,n)),o=fo(Ce(e,n,i)),a=fo(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&uo(i,e,t)||r===0&&uo(i,n,t)||o===0&&uo(e,i,n)||a===0&&uo(e,t,n))}function uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function Xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ju(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Br(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function qp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qu(i,t){const e=Kc(i.i,i.x,i.y),n=Kc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hh(i,t,e,n){const s=Kc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class $p{static triangulate(t,e,n=2){return Lp(t,e,n)}}class nn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return nn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];uh(t),fh(n,t);let o=t.length;e.forEach(uh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,fh(n,e[l]);const a=$p.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function uh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Hi extends ye{constructor(t=new ms([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Kp;let M,_=!1,T,E,I,D;m&&(M=m.getSpacedPoints(h),_=!0,f=!1,T=m.computeFrenetFrames(h,!1),E=new V,I=new V,D=new V),f||(g=0,d=0,p=0,v=0);const y=a.extractPoints(c);let S=y.shape;const N=y.holes;if(!nn.isClockWise(S)){S=S.reverse();for(let lt=0,st=N.length;lt<st;lt++){const ht=N[lt];nn.isClockWise(ht)&&(N[lt]=ht.reverse())}}function U(lt){const ht=10000000000000001e-36;let ft=lt[0];for(let q=1;q<=lt.length;q++){const ot=q%lt.length,O=lt[ot],G=O.x-ft.x,et=O.y-ft.y,C=G*G+et*et,b=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(ft.x),Math.abs(ft.y)),W=ht*b*b;if(C<=W){lt.splice(ot,1),q--;continue}ft=O}}U(S),N.forEach(U);const X=N.length,z=S;for(let lt=0;lt<X;lt++){const st=N[lt];S=S.concat(st)}function w(lt,st,ht){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(st,ht)}const A=S.length;function P(lt,st,ht){let ft,q,ot;const O=lt.x-st.x,G=lt.y-st.y,et=ht.x-lt.x,C=ht.y-lt.y,b=O*O+G*G,W=O*C-G*et;if(Math.abs(W)>Number.EPSILON){const K=Math.sqrt(b),Q=Math.sqrt(et*et+C*C),$=st.x-G/K,mt=st.y+O/K,gt=ht.x-C/Q,Mt=ht.y+et/Q,Et=((gt-$)*C-(Mt-mt)*et)/(O*C-G*et);ft=$+O*Et-lt.x,q=mt+G*Et-lt.y;const xt=ft*ft+q*q;if(xt<=2)return new wt(ft,q);ot=Math.sqrt(xt/2)}else{let K=!1;O>Number.EPSILON?et>Number.EPSILON&&(K=!0):O<-Number.EPSILON?et<-Number.EPSILON&&(K=!0):Math.sign(G)===Math.sign(C)&&(K=!0),K?(ft=-G,q=O,ot=Math.sqrt(b)):(ft=O,q=G,ot=Math.sqrt(b/2))}return new wt(ft/ot,q/ot)}const L=[];for(let lt=0,st=z.length,ht=st-1,ft=lt+1;lt<st;lt++,ht++,ft++)ht===st&&(ht=0),ft===st&&(ft=0),L[lt]=P(z[lt],z[ht],z[ft]);const F=[];let H,Y=L.concat();for(let lt=0,st=X;lt<st;lt++){const ht=N[lt];H=[];for(let ft=0,q=ht.length,ot=q-1,O=ft+1;ft<q;ft++,ot++,O++)ot===q&&(ot=0),O===q&&(O=0),H[ft]=P(ht[ft],ht[ot],ht[O]);F.push(H),Y=Y.concat(H)}let tt;if(g===0)tt=nn.triangulateShape(z,N);else{const lt=[],st=[];for(let ht=0;ht<g;ht++){const ft=ht/g,q=d*Math.cos(ft*Math.PI/2),ot=p*Math.sin(ft*Math.PI/2)+v;for(let O=0,G=z.length;O<G;O++){const et=w(z[O],L[O],ot);Z(et.x,et.y,-q),ft===0&&lt.push(et)}for(let O=0,G=X;O<G;O++){const et=N[O];H=F[O];const C=[];for(let b=0,W=et.length;b<W;b++){const K=w(et[b],H[b],ot);Z(K.x,K.y,-q),ft===0&&C.push(K)}ft===0&&st.push(C)}}tt=nn.triangulateShape(lt,st)}const at=tt.length,pt=p+v;for(let lt=0;lt<A;lt++){const st=f?w(S[lt],Y[lt],pt):S[lt];_?(I.copy(T.normals[0]).multiplyScalar(st.x),E.copy(T.binormals[0]).multiplyScalar(st.y),D.copy(M[0]).add(I).add(E),Z(D.x,D.y,D.z)):Z(st.x,st.y,0)}for(let lt=1;lt<=h;lt++)for(let st=0;st<A;st++){const ht=f?w(S[st],Y[st],pt):S[st];_?(I.copy(T.normals[lt]).multiplyScalar(ht.x),E.copy(T.binormals[lt]).multiplyScalar(ht.y),D.copy(M[lt]).add(I).add(E),Z(D.x,D.y,D.z)):Z(ht.x,ht.y,u/h*lt)}for(let lt=g-1;lt>=0;lt--){const st=lt/g,ht=d*Math.cos(st*Math.PI/2),ft=p*Math.sin(st*Math.PI/2)+v;for(let q=0,ot=z.length;q<ot;q++){const O=w(z[q],L[q],ft);Z(O.x,O.y,u+ht)}for(let q=0,ot=N.length;q<ot;q++){const O=N[q];H=F[q];for(let G=0,et=O.length;G<et;G++){const C=w(O[G],H[G],ft);_?Z(C.x,C.y+M[h-1].y,M[h-1].x+ht):Z(C.x,C.y,u+ht)}}}J(),nt();function J(){const lt=s.length/3;if(f){let st=0,ht=A*st;for(let ft=0;ft<at;ft++){const q=tt[ft];it(q[2]+ht,q[1]+ht,q[0]+ht)}st=h+g*2,ht=A*st;for(let ft=0;ft<at;ft++){const q=tt[ft];it(q[0]+ht,q[1]+ht,q[2]+ht)}}else{for(let st=0;st<at;st++){const ht=tt[st];it(ht[2],ht[1],ht[0])}for(let st=0;st<at;st++){const ht=tt[st];it(ht[0]+A*h,ht[1]+A*h,ht[2]+A*h)}}n.addGroup(lt,s.length/3-lt,0)}function nt(){const lt=s.length/3;let st=0;St(z,st),st+=z.length;for(let ht=0,ft=N.length;ht<ft;ht++){const q=N[ht];St(q,st),st+=q.length}n.addGroup(lt,s.length/3-lt,1)}function St(lt,st){let ht=lt.length;for(;--ht>=0;){const ft=ht;let q=ht-1;q<0&&(q=lt.length-1);for(let ot=0,O=h+g*2;ot<O;ot++){const G=A*ot,et=A*(ot+1),C=st+ft+G,b=st+q+G,W=st+q+et,K=st+ft+et;dt(C,b,W,K)}}}function Z(lt,st,ht){l.push(lt),l.push(st),l.push(ht)}function it(lt,st,ht){ut(lt),ut(st),ut(ht);const ft=s.length/3,q=x.generateTopUV(n,s,ft-3,ft-2,ft-1);k(q[0]),k(q[1]),k(q[2])}function dt(lt,st,ht,ft){ut(lt),ut(st),ut(ft),ut(st),ut(ht),ut(ft);const q=s.length/3,ot=x.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);k(ot[0]),k(ot[1]),k(ot[3]),k(ot[1]),k(ot[2]),k(ot[3])}function ut(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function k(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wo[s.type]().fromJSON(s)),new Hi(n,t.options)}}const Kp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,o),new wt(a,l),new wt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-u),new wt(f,1-p),new wt(v,1-m)]:[new wt(a,1-l),new wt(h,1-u),new wt(d,1-p),new wt(g,1-m)]}};function Zp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jo extends Ml{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jo(t.radius,t.detail)}}class Xo extends ye{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new V,f=new wt,d=new V,p=new V,v=new V;let g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=e;x++){const M=n+x*h*s,_=Math.sin(M),T=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);const I=l[3*E+0]*_,D=l[3*E+1],y=l[3*E+0]*T;c.push(I,D,y)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const _=M+x*t.length,T=_,E=_+t.length,I=_+t.length+1,D=_+1;r.push(T,E,D),r.push(I,D,E)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.points,t.segments,t.phiStart,t.phiLength)}}class Vr extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const x=m*f-o;for(let M=0;M<c;M++){const _=M*u-r;p.push(_,-x,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const M=x+c*m,_=x+c*(m+1),T=x+1+c*(m+1),E=x+1+c*m;d.push(M,_,E),d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vi extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new V,f=new V,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],M=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(E+_,1-M),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const M=h[m][x+1],_=h[m][x],T=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&d.push(M,_,E),(m!==n-1||l<Math.PI)&&d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class js extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new V,u=new V,f=new V;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,x=(s+1)*d+p;o.push(v,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qo extends ye{constructor(t=new $u(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new V,l=new V,c=new wt;let h=new V;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),x(),m()}function g(M){h=t.getPointAt(M/e,h);const _=o.normals[M],T=o.binormals[M];for(let E=0;E<=s;E++){const I=E/s*Math.PI*2,D=Math.sin(I),y=-Math.cos(I);l.x=y*_.x+D*T.x,l.y=y*_.y+D*T.y,l.z=y*_.z+D*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){const T=(s+1)*(M-1)+(_-1),E=(s+1)*M+(_-1),I=(s+1)*M+_,D=(s+1)*(M-1)+_;p.push(T,E,D),p.push(E,I,D)}}function x(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qo(new Wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class tf extends er{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hn extends er{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ef extends er{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jp extends er{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ca={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Jp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Qp=new Jp;class bl{constructor(t){this.manager=t!==void 0?t:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}bl.DEFAULT_MATERIAL_NAME="__DEFAULT";const zs=new WeakMap;class t0 extends bl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ca.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=zs.get(o);u===void 0&&(u=[],zs.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Nr("img");function l(){h(),e&&e(this);const u=zs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ca.remove(`image:${t}`);const f=zs.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ca.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class e0 extends bl{constructor(t){super(t)}load(t,e,n,s){const r=new Je,o=new t0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class nf extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class n0 extends nf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pa=new Gt,dh=new V,ph=new V;class i0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sf extends ml{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class s0 extends i0{constructor(){super(new sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class r0 extends nf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new s0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class o0 extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class a0 extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class c0 extends mp{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}function mh(i,t,e,n){const s=l0(n);switch(e){case Au:return i*t;case cl:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case Ru:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kc:case Hc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l0(i){switch(i){case Bn:case bu:return{byteLength:1,components:1};case Pr:case Eu:case Js:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case vs:case rl:case jn:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);function rf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function h0(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,lm=`struct PhysicalMaterial {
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
}`,hm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,_1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#define LAMBERT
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
}`,A1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,L1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,U1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,F1=`#define TOON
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
}`,O1=`#define TOON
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
}`,z1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,G1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:u0,alphahash_pars_fragment:f0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:v0,aomap_pars_fragment:_0,batching_pars_vertex:x0,batching_vertex:M0,begin_vertex:y0,beginnormal_vertex:S0,bsdfs:b0,iridescence_fragment:E0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:C0,color_fragment:P0,color_pars_fragment:L0,color_pars_vertex:I0,color_vertex:D0,common:U0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:z0,emissivemap_fragment:B0,emissivemap_pars_fragment:k0,colorspace_fragment:H0,colorspace_pars_fragment:V0,envmap_fragment:G0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:im,envmap_vertex:Y0,fog_vertex:$0,fog_pars_vertex:K0,fog_fragment:Z0,fog_pars_fragment:j0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:Q0,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:om,lights_phong_pars_fragment:am,lights_physical_fragment:cm,lights_physical_pars_fragment:lm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:fm,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:vm,map_pars_fragment:_m,map_particle_fragment:xm,map_particle_pars_fragment:Mm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:Sm,morphinstance_vertex:bm,morphcolor_vertex:Em,morphnormal_vertex:wm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Rm,normal_fragment_maps:Cm,normal_pars_fragment:Pm,normal_pars_vertex:Lm,normal_vertex:Im,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Om,opaque_fragment:zm,packing:Bm,premultiplied_alpha_fragment:km,project_vertex:Hm,dithering_fragment:Vm,dithering_pars_fragment:Gm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Ym,shadowmap_vertex:$m,shadowmask_pars_fragment:Km,skinbase_vertex:Zm,skinning_pars_vertex:jm,skinning_vertex:Jm,skinnormal_vertex:Qm,specularmap_fragment:t1,specularmap_pars_fragment:e1,tonemapping_fragment:n1,tonemapping_pars_fragment:i1,transmission_fragment:s1,transmission_pars_fragment:r1,uv_pars_fragment:o1,uv_pars_vertex:a1,uv_vertex:c1,worldpos_vertex:l1,background_vert:h1,background_frag:u1,backgroundCube_vert:f1,backgroundCube_frag:d1,cube_vert:p1,cube_frag:m1,depth_vert:g1,depth_frag:v1,distanceRGBA_vert:_1,distanceRGBA_frag:x1,equirect_vert:M1,equirect_frag:y1,linedashed_vert:S1,linedashed_frag:b1,meshbasic_vert:E1,meshbasic_frag:w1,meshlambert_vert:T1,meshlambert_frag:A1,meshmatcap_vert:R1,meshmatcap_frag:C1,meshnormal_vert:P1,meshnormal_frag:L1,meshphong_vert:I1,meshphong_frag:D1,meshphysical_vert:U1,meshphysical_frag:N1,meshtoon_vert:F1,meshtoon_frag:O1,points_vert:z1,points_frag:B1,shadow_vert:k1,shadow_frag:H1,sprite_vert:V1,sprite_frag:G1},Ut={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Kn={basic:{uniforms:cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:cn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:cn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ot(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:cn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:cn([Ut.points,Ut.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:cn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:cn([Ut.common,Ut.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:cn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:cn([Ut.sprite,Ut.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:cn([Ut.common,Ut.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:cn([Ut.lights,Ut.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Kn.physical={uniforms:cn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const po={r:0,b:0,g:0},Qi=new kn,W1=new Gt;function X1(i,t,e,n,s,r,o){const a=new Ot(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const T=p(M);T===null?m(a,l):T&&T.isColor&&(m(T,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,_){const T=p(_);T&&(T.isCubeTexture||T.mapping===Zo)?(h===void 0&&(h=new Pe(new Re(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ks(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(_.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(Qi)),h.material.toneMapped=ue.getTransfer(T.colorSpace)!==ge,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Pe(new Vr(2,2),new ti({name:"BackgroundMaterial",uniforms:Ks(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ue.getTransfer(T.colorSpace)!==ge,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(po,ku(i)),n.buffers.color.setClear(po.r,po.g,po.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:v,addToRenderList:g,dispose:x}}function q1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,N,R,U,X){let z=!1;const w=u(U,R,N);r!==w&&(r=w,c(r.object)),z=d(S,U,R,X),z&&p(S,U,R,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(S,N,R,U),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,N,R){const U=R.wireframe===!0;let X=n[S.id];X===void 0&&(X={},n[S.id]=X);let z=X[N.id];z===void 0&&(z={},X[N.id]=z);let w=z[U];return w===void 0&&(w=f(l()),z[U]=w),w}function f(S){const N=[],R=[],U=[];for(let X=0;X<e;X++)N[X]=0,R[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,N,R,U){const X=r.attributes,z=N.attributes;let w=0;const A=R.getAttributes();for(const P in A)if(A[P].location>=0){const F=X[P];let H=z[P];if(H===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),F===void 0||F.attribute!==H||H&&F.data!==H.data)return!0;w++}return r.attributesNum!==w||r.index!==U}function p(S,N,R,U){const X={},z=N.attributes;let w=0;const A=R.getAttributes();for(const P in A)if(A[P].location>=0){let F=z[P];F===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(F=S.instanceColor));const H={};H.attribute=F,F&&F.data&&(H.data=F.data),X[P]=H,w++}r.attributes=X,r.attributesNum=w,r.index=U}function v(){const S=r.newAttributes;for(let N=0,R=S.length;N<R;N++)S[N]=0}function g(S){m(S,0)}function m(S,N){const R=r.newAttributes,U=r.enabledAttributes,X=r.attributeDivisors;R[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),X[S]!==N&&(i.vertexAttribDivisor(S,N),X[S]=N)}function x(){const S=r.newAttributes,N=r.enabledAttributes;for(let R=0,U=N.length;R<U;R++)N[R]!==S[R]&&(i.disableVertexAttribArray(R),N[R]=0)}function M(S,N,R,U,X,z,w){w===!0?i.vertexAttribIPointer(S,N,R,X,z):i.vertexAttribPointer(S,N,R,U,X,z)}function _(S,N,R,U){v();const X=U.attributes,z=R.getAttributes(),w=N.defaultAttributeValues;for(const A in z){const P=z[A];if(P.location>=0){let L=X[A];if(L===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(L=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(L=S.instanceColor)),L!==void 0){const F=L.normalized,H=L.itemSize,Y=t.get(L);if(Y===void 0)continue;const tt=Y.buffer,at=Y.type,pt=Y.bytesPerElement,J=at===i.INT||at===i.UNSIGNED_INT||L.gpuType===rl;if(L.isInterleavedBufferAttribute){const nt=L.data,St=nt.stride,Z=L.offset;if(nt.isInstancedInterleavedBuffer){for(let it=0;it<P.locationSize;it++)m(P.location+it,nt.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<P.locationSize;it++)g(P.location+it);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let it=0;it<P.locationSize;it++)M(P.location+it,H/P.locationSize,at,F,St*pt,(Z+H/P.locationSize*it)*pt,J)}else{if(L.isInstancedBufferAttribute){for(let nt=0;nt<P.locationSize;nt++)m(P.location+nt,L.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let nt=0;nt<P.locationSize;nt++)g(P.location+nt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let nt=0;nt<P.locationSize;nt++)M(P.location+nt,H/P.locationSize,at,F,H*pt,H/P.locationSize*nt*pt,J)}}else if(w!==void 0){const F=w[A];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(P.location,F);break;case 3:i.vertexAttrib3fv(P.location,F);break;case 4:i.vertexAttrib4fv(P.location,F);break;default:i.vertexAttrib1fv(P.location,F)}}}}x()}function T(){D();for(const S in n){const N=n[S];for(const R in N){const U=N[R];for(const X in U)h(U[X].object),delete U[X];delete N[R]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const N=n[S.id];for(const R in N){const U=N[R];for(const X in U)h(U[X].object),delete U[X];delete N[R]}delete n[S.id]}function I(S){for(const N in n){const R=n[N];if(R[S.id]===void 0)continue;const U=R[S.id];for(const X in U)h(U[X].object),delete U[X];delete R[S.id]}}function D(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Y1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Fn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const D=I===Js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Bn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==jn&&!D)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function K1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new os,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const x=r?0:n,M=x*4;let _=m.clippingState||null;l.value=_,_=h(p,f,M,d);for(let T=0;T!==M;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=d;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Z1(i){let t=new WeakMap;function e(o,a){return a===gc?o.mapping=Ys:a===vc&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===gc||a===vc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new fp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Vs=4,gh=[.125,.215,.35,.446,.526,.582],ls=20,La=new sf,vh=new Ot;let Ia=null,Da=0,Ua=0,Na=!1;const as=(1+Math.sqrt(5))/2,Bs=1/as,_h=[new V(-as,Bs,0),new V(as,Bs,0),new V(-Bs,0,as),new V(Bs,0,as),new V(0,as,-Bs),new V(0,as,Bs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],j1=new V;class xh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=j1}=r;Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Da,Ua),this._renderer.xr.enabled=Na,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Js,format:Fn,colorSpace:_s,depthBuffer:!1},s=Mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(r)),this._blurMaterial=Q1(r,t,e)}return s}_compileMaterial(t){const e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,n,s,r){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(vh),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Ou({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Pe(new Re,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(vh),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const T=this._cubeSize;mo(s,_*T,M>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ys||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,La)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_h[(s-r-1)%_h.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Pe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ls-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);const m=[];let x=0;for(let I=0;I<ls;++I){const D=I/v,y=Math.exp(-D*D/2);m.push(y),I===0?x+=y:I<g&&(x+=2*y)}for(let I=0;I<m.length;I++)m[I]=m[I]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const _=this._sizeLods[s],T=3*_*(s>M-Vs?s-M+Vs:0),E=4*(this._cubeSize-_);mo(e,T,E,3*_,2*_),l.setRenderTarget(e),l.render(u,La)}}function J1(i){const t=[],e=[],n=[];let s=i;const r=i-Vs+1+gh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Vs?l=gh[o-i+Vs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*d),M=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let E=0;E<d;E++){const I=E%3*2/3-1,D=E>2?0:-1,y=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];x.set(y,v*p*E),M.set(f,g*p*E);const S=[E,E,E,E,E,E];_.set(S,m*p*E)}const T=new ye;T.setAttribute("position",new Ve(x,v)),T.setAttribute("uv",new Ve(M,g)),T.setAttribute("faceIndex",new Ve(_,m)),t.push(T),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mh(i,t,e){const n=new Xi(i,t,e);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Q1(i,t,e){const n=new Float32Array(ls),s=new V(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:El(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function yh(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Sh(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function tg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===gc||l===vc,h=l===Ys||l===$s;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new xh(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xh(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function eg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ng(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let M=0,_=x.length;M<_;M+=3){const T=x[M+0],E=x[M+1],I=x[M+2];f.push(T,E,E,I,I,T)}}else if(p!==void 0){const x=p.array;v=p.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const T=M+0,E=M+1,I=M+2;f.push(T,E,E,I,I,T)}}else return;const g=new(Du(f)?Bu:zu)(f,1);g.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ig(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*v[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rg(i,t,e){const n=new WeakMap,s=new Ue;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let T=a.attributes.position.count*_,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const I=new Float32Array(T*E*4*u),D=new Uu(I,T,E,u);D.type=jn,D.needsUpdate=!0;const y=_*4;for(let N=0;N<u;N++){const R=m[N],U=x[N],X=M[N],z=T*E*4*N;for(let w=0;w<R.count;w++){const A=w*y;p===!0&&(s.fromBufferAttribute(R,w),I[z+A+0]=s.x,I[z+A+1]=s.y,I[z+A+2]=s.z,I[z+A+3]=0),v===!0&&(s.fromBufferAttribute(U,w),I[z+A+4]=s.x,I[z+A+5]=s.y,I[z+A+6]=s.z,I[z+A+7]=0),g===!0&&(s.fromBufferAttribute(X,w),I[z+A+8]=s.x,I[z+A+9]=s.y,I[z+A+10]=s.z,I[z+A+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new wt(T,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function og(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const of=new Je,bh=new _l(1,1),af=new Uu,cf=new $d,lf=new Hu,Eh=[],wh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function nr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ta(i,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),qe(e,n)}}function fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),qe(e,n)}}function dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),qe(e,n)}}function pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=Lu,r=bh):r=of,e.setTexture2D(t||r,s)}function bg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cf,s)}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lf,s)}function wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||af,s)}function Tg(i){switch(i){case 5126:return ag;case 35664:return cg;case 35665:return lg;case 35666:return hg;case 35674:return ug;case 35675:return fg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return xg;case 36295:return Mg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ag(i,t){i.uniform1fv(this.addr,t)}function Rg(i,t){const e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){const e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function Pg(i,t){const e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Lg(i,t){const e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ig(i,t){const e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dg(i,t){const e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ug(i,t){i.uniform1iv(this.addr,t)}function Ng(i,t){i.uniform2iv(this.addr,t)}function Fg(i,t){i.uniform3iv(this.addr,t)}function Og(i,t){i.uniform4iv(this.addr,t)}function zg(i,t){i.uniform1uiv(this.addr,t)}function Bg(i,t){i.uniform2uiv(this.addr,t)}function kg(i,t){i.uniform3uiv(this.addr,t)}function Hg(i,t){i.uniform4uiv(this.addr,t)}function Vg(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||of,r[o])}function Gg(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cf,r[o])}function Wg(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lf,r[o])}function Xg(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||af,r[o])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Lg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return zg;case 36294:return Bg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}class Yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tg(e.type)}}class $g{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qg(e.type)}}class Kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Fa=/(\w+)(\])?(\[|\.)?/g;function Ch(i,t){i.seq.push(t),i.map[t.id]=t}function Zg(i,t,e){const n=i.name,s=n.length;for(Fa.lastIndex=0;;){const r=Fa.exec(n),o=Fa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ch(e,c===void 0?new Yg(a,i,t):new $g(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Kg(a),Ch(e,u)),e=u}}}class Oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Zg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ph(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jg=37297;let Jg=0;function Qg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Lh=new ie;function tv(i){ue._getMatrix(Lh,ue.workingColorSpace,i);const t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ih(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qg(i.getShaderSource(t),a)}else return r}function ev(i,t){const e=tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nv(i,t){let e;switch(t){case ad:e="Linear";break;case cd:e="Reinhard";break;case ld:e="Cineon";break;case hd:e="ACESFilmic";break;case fd:e="AgX";break;case dd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const go=new V;function iv(){ue.getLuminanceCoefficients(go);const i=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function rv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pr(i){return i!==""}function Dh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(av,lv)}const cv=new Map;function lv(i,t){let e=se[t];if(e===void 0){const n=cv.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(hv,uv)}function uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case $s:t="ENVMAP_TYPE_CUBE";break;case Zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $s:t="ENVMAP_MODE_REFRACTION";break}return t}function mv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ko:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case od:t="ENVMAP_BLENDING_ADD";break}return t}function gv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=fv(e),c=dv(e),h=pv(e),u=mv(e),f=gv(e),d=sv(e),p=rv(r),v=s.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(g=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?se.tonemapping_pars_fragment:"",e.toneMapping!==ki?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=Zc(o),o=Dh(o,e),o=Uh(o,e),a=Zc(a),a=Dh(a,e),a=Uh(a,e),o=Nh(o),a=Nh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+g+o,_=x+m+a,T=Ph(s,s.VERTEX_SHADER,M),E=Ph(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(N){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(T)||"",X=s.getShaderInfoLog(E)||"",z=R.trim(),w=U.trim(),A=X.trim();let P=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,E);else{const F=Ih(s,T,"vertex"),H=Ih(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+F+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(w===""||A==="")&&(L=!1);L&&(N.diagnostics={runnable:P,programLog:z,vertexShader:{log:w,prefix:g},fragmentShader:{log:A,prefix:m}})}s.deleteShader(T),s.deleteShader(E),D=new Oo(s,v),y=ov(s,v)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,jg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let _v=0;class xv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Mv(t),e.set(t,n)),n}}class Mv{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}}function yv(i,t,e,n,s,r,o){const a=new Nu,l=new xv,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,N,R,U){const X=R.fog,z=U.geometry,w=y.isMeshStandardMaterial?R.environment:null,A=(y.isMeshStandardMaterial?e:t).get(y.envMap||w),P=A&&A.mapping===Zo?A.image.height:null,L=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const F=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,H=F!==void 0?F.length:0;let Y=0;z.morphAttributes.position!==void 0&&(Y=1),z.morphAttributes.normal!==void 0&&(Y=2),z.morphAttributes.color!==void 0&&(Y=3);let tt,at,pt,J;if(L){const fe=Kn[L];tt=fe.vertexShader,at=fe.fragmentShader}else tt=y.vertexShader,at=y.fragmentShader,l.update(y),pt=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);const nt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Z=U.isInstancedMesh===!0,it=U.isBatchedMesh===!0,dt=!!y.map,ut=!!y.matcap,k=!!A,lt=!!y.aoMap,st=!!y.lightMap,ht=!!y.bumpMap,ft=!!y.normalMap,q=!!y.displacementMap,ot=!!y.emissiveMap,O=!!y.metalnessMap,G=!!y.roughnessMap,et=y.anisotropy>0,C=y.clearcoat>0,b=y.dispersion>0,W=y.iridescence>0,K=y.sheen>0,Q=y.transmission>0,$=et&&!!y.anisotropyMap,mt=C&&!!y.clearcoatMap,gt=C&&!!y.clearcoatNormalMap,Mt=C&&!!y.clearcoatRoughnessMap,Et=W&&!!y.iridescenceMap,xt=W&&!!y.iridescenceThicknessMap,Tt=K&&!!y.sheenColorMap,kt=K&&!!y.sheenRoughnessMap,It=!!y.specularMap,yt=!!y.specularColorMap,Ft=!!y.specularIntensityMap,j=Q&&!!y.transmissionMap,At=Q&&!!y.thicknessMap,Lt=!!y.gradientMap,Wt=!!y.alphaMap,Rt=y.alphaTest>0,bt=!!y.alphaHash,qt=!!y.extensions;let te=ki;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(te=i.toneMapping);const Se={shaderID:L,shaderType:y.type,shaderName:y.name,vertexShader:tt,fragmentShader:at,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:it,batchingColor:it&&U._colorsTexture!==null,instancing:Z,instancingColor:Z&&U.instanceColor!==null,instancingMorph:Z&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:_s,alphaToCoverage:!!y.alphaToCoverage,map:dt,matcap:ut,envMap:k,envMapMode:k&&A.mapping,envMapCubeUVHeight:P,aoMap:lt,lightMap:st,bumpMap:ht,normalMap:ft,displacementMap:f&&q,emissiveMap:ot,normalMapObjectSpace:ft&&y.normalMapType===gd,normalMapTangentSpace:ft&&y.normalMapType===fl,metalnessMap:O,roughnessMap:G,anisotropy:et,anisotropyMap:$,clearcoat:C,clearcoatMap:mt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Mt,dispersion:b,iridescence:W,iridescenceMap:Et,iridescenceThicknessMap:xt,sheen:K,sheenColorMap:Tt,sheenRoughnessMap:kt,specularMap:It,specularColorMap:yt,specularIntensityMap:Ft,transmission:Q,transmissionMap:j,thicknessMap:At,gradientMap:Lt,opaque:y.transparent===!1&&y.blending===Ws&&y.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Rt,alphaHash:bt,combine:y.combine,mapUv:dt&&v(y.map.channel),aoMapUv:lt&&v(y.aoMap.channel),lightMapUv:st&&v(y.lightMap.channel),bumpMapUv:ht&&v(y.bumpMap.channel),normalMapUv:ft&&v(y.normalMap.channel),displacementMapUv:q&&v(y.displacementMap.channel),emissiveMapUv:ot&&v(y.emissiveMap.channel),metalnessMapUv:O&&v(y.metalnessMap.channel),roughnessMapUv:G&&v(y.roughnessMap.channel),anisotropyMapUv:$&&v(y.anisotropyMap.channel),clearcoatMapUv:mt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(y.sheenRoughnessMap.channel),specularMapUv:It&&v(y.specularMap.channel),specularColorMapUv:yt&&v(y.specularColorMap.channel),specularIntensityMapUv:Ft&&v(y.specularIntensityMap.channel),transmissionMapUv:j&&v(y.transmissionMap.channel),thicknessMapUv:At&&v(y.thicknessMap.channel),alphaMapUv:Wt&&v(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ft||et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(dt||Wt),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:dt&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===ge,decodeVideoTextureEmissive:ot&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===en,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&y.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function m(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const S=p[y.type];let N;if(S){const R=Kn[S];N=cp.clone(R.uniforms)}else N=y.uniforms;return N}function T(y,S){let N;for(let R=0,U=h.length;R<U;R++){const X=h[R];if(X.cacheKey===S){N=X,++N.usedTimes;break}}return N===void 0&&(N=new vv(i,S,y,r),h.push(N)),N}function E(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function I(y){l.remove(y)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:D}}function Sv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,v,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||bv),n.length>1&&n.sort(f||Oh),s.length>1&&s.sort(f||Oh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ev(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new zh,i.set(n,[o])):s>=r.length?(o=new zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Ot};break;case"SpotLight":e={position:new V,direction:new V,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Tv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Av=0;function Rv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){const t=new wv,e=Tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);const s=new V,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,x=0,M=0,_=0,T=0,E=0,I=0;c.sort(Rv);for(let y=0,S=c.length;y<S;y++){const N=c[y],R=N.color,U=N.intensity,X=N.distance,z=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=R.r*U,u+=R.g*U,f+=R.b*U;else if(N.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(N.sh.coefficients[w],U);I++}else if(N.isDirectionalLight){const w=t.get(N);if(w.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const A=N.shadow,P=e.get(N);P.shadowIntensity=A.intensity,P.shadowBias=A.bias,P.shadowNormalBias=A.normalBias,P.shadowRadius=A.radius,P.shadowMapSize=A.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=N.shadow.matrix,x++}n.directional[d]=w,d++}else if(N.isSpotLight){const w=t.get(N);w.position.setFromMatrixPosition(N.matrixWorld),w.color.copy(R).multiplyScalar(U),w.distance=X,w.coneCos=Math.cos(N.angle),w.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),w.decay=N.decay,n.spot[v]=w;const A=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,A.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[v]=A.matrix,N.castShadow){const P=e.get(N);P.shadowIntensity=A.intensity,P.shadowBias=A.bias,P.shadowNormalBias=A.normalBias,P.shadowRadius=A.radius,P.shadowMapSize=A.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=z,_++}v++}else if(N.isRectAreaLight){const w=t.get(N);w.color.copy(R).multiplyScalar(U),w.halfWidth.set(N.width*.5,0,0),w.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=w,g++}else if(N.isPointLight){const w=t.get(N);if(w.color.copy(N.color).multiplyScalar(N.intensity),w.distance=N.distance,w.decay=N.decay,N.castShadow){const A=N.shadow,P=e.get(N);P.shadowIntensity=A.intensity,P.shadowBias=A.bias,P.shadowNormalBias=A.normalBias,P.shadowRadius=A.radius,P.shadowMapSize=A.mapSize,P.shadowCameraNear=A.camera.near,P.shadowCameraFar=A.camera.far,n.pointShadow[p]=P,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=N.shadow.matrix,M++}n.point[p]=w,p++}else if(N.isHemisphereLight){const w=t.get(N);w.skyColor.copy(N.color).multiplyScalar(U),w.groundColor.copy(N.groundColor).multiplyScalar(U),n.hemi[m]=w,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==x||D.numPointShadows!==M||D.numSpotShadows!==_||D.numSpotMaps!==T||D.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,D.directionalLength=d,D.pointLength=p,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=x,D.numPointShadows=M,D.numSpotShadows=_,D.numSpotMaps=T,D.numLightProbes=I,n.version=Av++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Bh(i){const t=new Cv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Bh(i),t.set(s,[a])):r>=o.length?(a=new Bh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Dv(i,t,e){let n=new jo;const s=new wt,r=new wt,o=new Ue,a=new ef({depthPacking:Pu}),l=new jp,c={},h=e.maxTextureSize,u={[Wi]:ln,[ln]:Wi,[en]:en},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Lv,fragmentShader:Iv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ye;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let m=this.type;this.render=function(E,I,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Bi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const U=m!==di&&this.type===di,X=m===di&&this.type!==di;for(let z=0,w=E.length;z<w;z++){const A=E[z],P=A.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const L=P.getFrameExtents();if(s.multiply(L),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,P.mapSize.y=r.y)),P.map===null||U===!0||X===!0){const H=this.type!==di?{minFilter:mn,magFilter:mn}:{};P.map!==null&&P.map.dispose(),P.map=new Xi(s.x,s.y,H),P.map.texture.name=A.name+".shadowMap",P.camera.updateProjectionMatrix()}i.setRenderTarget(P.map),i.clear();const F=P.getViewportCount();for(let H=0;H<F;H++){const Y=P.getViewport(H);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),R.viewport(o),P.updateMatrices(A,H),n=P.getFrustum(),_(I,D,P.camera,A,this.type)}P.isPointLightShadow!==!0&&this.type===di&&x(P,D),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,N)};function x(E,I){const D=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,D,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,D,d,v,null)}function M(E,I,D,y){let S=null;const N=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)S=N;else if(S=D.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const R=S.uuid,U=I.uuid;let X=c[R];X===void 0&&(X={},c[R]=X);let z=X[U];z===void 0&&(z=S.clone(),X[U]=z,I.addEventListener("dispose",T)),S=z}if(S.visible=I.visible,S.wireframe=I.wireframe,y===di?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:u[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const R=i.properties.get(S);R.light=D}return S}function _(E,I,D,y,S){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===di)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);const U=t.update(E),X=E.material;if(Array.isArray(X)){const z=U.groups;for(let w=0,A=z.length;w<A;w++){const P=z[w],L=X[P.materialIndex];if(L&&L.visible){const F=M(E,L,y,S);E.onBeforeShadow(i,E,I,D,U,F,P),i.renderBufferDirect(D,null,U,F,E,P),E.onAfterShadow(i,E,I,D,U,F,P)}}}else if(X.visible){const z=M(E,X,y,S);E.onBeforeShadow(i,E,I,D,U,z,null),i.renderBufferDirect(D,null,U,z,E,null),E.onAfterShadow(i,E,I,D,U,z,null)}}const R=E.children;for(let U=0,X=R.length;U<X;U++)_(R[U],I,D,y,S)}function T(E){E.target.removeEventListener("dispose",T);for(const D in c){const y=c[D],S=E.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Uv={[lc]:hc,[uc]:pc,[fc]:mc,[qs]:dc,[hc]:lc,[pc]:uc,[mc]:fc,[dc]:qs};function Nv(i,t){function e(){let j=!1;const At=new Ue;let Lt=null;const Wt=new Ue(0,0,0,0);return{setMask:function(Rt){Lt!==Rt&&!j&&(i.colorMask(Rt,Rt,Rt,Rt),Lt=Rt)},setLocked:function(Rt){j=Rt},setClear:function(Rt,bt,qt,te,Se){Se===!0&&(Rt*=te,bt*=te,qt*=te),At.set(Rt,bt,qt,te),Wt.equals(At)===!1&&(i.clearColor(Rt,bt,qt,te),Wt.copy(At))},reset:function(){j=!1,Lt=null,Wt.set(-1,0,0,0)}}}function n(){let j=!1,At=!1,Lt=null,Wt=null,Rt=null;return{setReversed:function(bt){if(At!==bt){const qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),At=bt;const te=Rt;Rt=null,this.setClear(te)}},getReversed:function(){return At},setTest:function(bt){bt?nt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(bt){Lt!==bt&&!j&&(i.depthMask(bt),Lt=bt)},setFunc:function(bt){if(At&&(bt=Uv[bt]),Wt!==bt){switch(bt){case lc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case fc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=bt}},setLocked:function(bt){j=bt},setClear:function(bt){Rt!==bt&&(At&&(bt=1-bt),i.clearDepth(bt),Rt=bt)},reset:function(){j=!1,Lt=null,Wt=null,Rt=null,At=!1}}}function s(){let j=!1,At=null,Lt=null,Wt=null,Rt=null,bt=null,qt=null,te=null,Se=null;return{setTest:function(fe){j||(fe?nt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(fe){At!==fe&&!j&&(i.stencilMask(fe),At=fe)},setFunc:function(fe,ni,Vn){(Lt!==fe||Wt!==ni||Rt!==Vn)&&(i.stencilFunc(fe,ni,Vn),Lt=fe,Wt=ni,Rt=Vn)},setOp:function(fe,ni,Vn){(bt!==fe||qt!==ni||te!==Vn)&&(i.stencilOp(fe,ni,Vn),bt=fe,qt=ni,te=Vn)},setLocked:function(fe){j=fe},setClear:function(fe){Se!==fe&&(i.clearStencil(fe),Se=fe)},reset:function(){j=!1,At=null,Lt=null,Wt=null,Rt=null,bt=null,qt=null,te=null,Se=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,M=null,_=null,T=null,E=null,I=new Ot(0,0,0),D=0,y=!1,S=null,N=null,R=null,U=null,X=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let w=!1,A=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(P)[1]),w=A>=1):P.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),w=A>=2);let L=null,F={};const H=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),tt=new Ue().fromArray(H),at=new Ue().fromArray(Y);function pt(j,At,Lt,Wt){const Rt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(j,bt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Lt;qt++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(At+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return bt}const J={};J[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(qs),ht(!1),ft(Fl),nt(i.CULL_FACE),lt(Bi);function nt(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function St(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function Z(j,At){return u[j]!==At?(i.bindFramebuffer(j,At),u[j]=At,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function it(j,At){let Lt=d,Wt=!1;if(j){Lt=f.get(At),Lt===void 0&&(Lt=[],f.set(At,Lt));const Rt=j.textures;if(Lt.length!==Rt.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,qt=Rt.length;bt<qt;bt++)Lt[bt]=i.COLOR_ATTACHMENT0+bt;Lt.length=Rt.length,Wt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(Lt)}function dt(j){return p!==j?(i.useProgram(j),p=j,!0):!1}const ut={[cs]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};ut[Xf]=i.MIN,ut[qf]=i.MAX;const k={[yu]:i.ZERO,[Yf]:i.ONE,[$f]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Cr]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(j,At,Lt,Wt,Rt,bt,qt,te,Se,fe){if(j===Bi){v===!0&&(St(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),j!==Mu){if(j!==g||fe!==y){if((m!==cs||_!==cs)&&(i.blendEquation(i.FUNC_ADD),m=cs,_=cs),fe)switch(j){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}x=null,M=null,T=null,E=null,I.set(0,0,0),D=0,g=j,y=fe}return}Rt=Rt||At,bt=bt||Lt,qt=qt||Wt,(At!==m||Rt!==_)&&(i.blendEquationSeparate(ut[At],ut[Rt]),m=At,_=Rt),(Lt!==x||Wt!==M||bt!==T||qt!==E)&&(i.blendFuncSeparate(k[Lt],k[Wt],k[bt],k[qt]),x=Lt,M=Wt,T=bt,E=qt),(te.equals(I)===!1||Se!==D)&&(i.blendColor(te.r,te.g,te.b,Se),I.copy(te),D=Se),g=j,y=!1}function st(j,At){j.side===en?St(i.CULL_FACE):nt(i.CULL_FACE);let Lt=j.side===ln;At&&(Lt=!Lt),ht(Lt),j.blending===Ws&&j.transparent===!1?lt(Bi):lt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);const Wt=j.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ot(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(j){S!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),S=j)}function ft(j){j!==Hf?(nt(i.CULL_FACE),j!==N&&(j===Fl?i.cullFace(i.BACK):j===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),N=j}function q(j){j!==R&&(w&&i.lineWidth(j),R=j)}function ot(j,At,Lt){j?(nt(i.POLYGON_OFFSET_FILL),(U!==At||X!==Lt)&&(i.polygonOffset(At,Lt),U=At,X=Lt)):St(i.POLYGON_OFFSET_FILL)}function O(j){j?nt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function G(j){j===void 0&&(j=i.TEXTURE0+z-1),L!==j&&(i.activeTexture(j),L=j)}function et(j,At,Lt){Lt===void 0&&(L===null?Lt=i.TEXTURE0+z-1:Lt=L);let Wt=F[Lt];Wt===void 0&&(Wt={type:void 0,texture:void 0},F[Lt]=Wt),(Wt.type!==j||Wt.texture!==At)&&(L!==Lt&&(i.activeTexture(Lt),L=Lt),i.bindTexture(j,At||J[j]),Wt.type=j,Wt.texture=At)}function C(){const j=F[L];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function K(){try{i.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{i.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{i.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{i.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{i.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xt(){try{i.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Tt(j){tt.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),tt.copy(j))}function kt(j){at.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),at.copy(j))}function It(j,At){let Lt=c.get(At);Lt===void 0&&(Lt=new WeakMap,c.set(At,Lt));let Wt=Lt.get(j);Wt===void 0&&(Wt=i.getUniformBlockIndex(At,j.name),Lt.set(j,Wt))}function yt(j,At){const Wt=c.get(At).get(j);l.get(At)!==Wt&&(i.uniformBlockBinding(At,Wt,j.__bindingPointIndex),l.set(At,Wt))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,F={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,M=null,_=null,T=null,E=null,I=new Ot(0,0,0),D=0,y=!1,S=null,N=null,R=null,U=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:St,bindFramebuffer:Z,drawBuffers:it,useProgram:dt,setBlending:lt,setMaterial:st,setFlipSided:ht,setCullFace:ft,setLineWidth:q,setPolygonOffset:ot,setScissorTest:O,activeTexture:G,bindTexture:et,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Et,texImage3D:xt,updateUBOMapping:It,uniformBlockBinding:yt,texStorage2D:gt,texStorage3D:Mt,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:mt,scissor:Tt,viewport:kt,reset:Ft}}function Fv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return d?new OffscreenCanvas(C,b):Nr("canvas")}function v(C,b,W){let K=1;const Q=et(C);if((Q.width>W||Q.height>W)&&(K=W/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(K*Q.width),mt=Math.floor(K*Q.height);u===void 0&&(u=p($,mt));const gt=b?p($,mt):u;return gt.width=$,gt.height=mt,gt.getContext("2d").drawImage(C,0,0,$,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+mt+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,W,K,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=b;if(b===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),b===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){const mt=Q?Vo:ue.getTransfer(K);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=mt===ge?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,b){let W;return C?b===null||b===vs||b===Lr?W=i.DEPTH24_STENCIL8:b===jn?W=i.DEPTH32F_STENCIL8:b===Pr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vs||b===Lr?W=i.DEPTH_COMPONENT24:b===jn?W=i.DEPTH_COMPONENT32F:b===Pr&&(W=i.DEPTH_COMPONENT16),W}function T(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==Zn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){const b=C.target;b.removeEventListener("dispose",E),D(b),b.isVideoTexture&&h.delete(b)}function I(C){const b=C.target;b.removeEventListener("dispose",I),S(b)}function D(C){const b=n.get(C);if(b.__webglInit===void 0)return;const W=C.source,K=f.get(W);if(K){const Q=K[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(C),Object.keys(K).length===0&&f.delete(W)}n.remove(C)}function y(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const W=C.source,K=f.get(W);delete K[b.__cacheKey],o.memory.textures--}function S(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let Q=0;Q<b.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=C.textures;for(let K=0,Q=W.length;K<Q;K++){const $=n.get(W[K]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(W[K])}n.remove(C)}let N=0;function R(){N=0}function U(){const C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function X(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function z(C,b){const W=n.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function w(C,b){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){J(W,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function A(C,b){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){J(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function P(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){nt(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const L={[Si]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},F={[mn]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},H={[vd]:i.NEVER,[bd]:i.ALWAYS,[_d]:i.LESS,[Lu]:i.LEQUAL,[xd]:i.EQUAL,[Sd]:i.GEQUAL,[Md]:i.GREATER,[yd]:i.NOTEQUAL};function Y(C,b){if(b.type===jn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Zn||b.magFilter===ia||b.magFilter===Xr||b.magFilter===fs||b.minFilter===Zn||b.minFilter===ia||b.minFilter===Xr||b.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,L[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,L[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,L[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,F[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,F[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,H[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==Xr&&b.minFilter!==fs||b.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function tt(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));const K=b.source;let Q=f.get(K);Q===void 0&&(Q={},f.set(K,Q));const $=X(b);if($!==C.__cacheKey){Q[$]===void 0&&(Q[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[$].usedTimes++;const mt=Q[C.__cacheKey];mt!==void 0&&(Q[C.__cacheKey].usedTimes--,mt.usedTimes===0&&y(b)),C.__cacheKey=$,C.__webglTexture=Q[$].texture}return W}function at(C,b,W){return Math.floor(Math.floor(C/W)/b)}function pt(C,b,W,K){const $=C.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,K,b.data);else{$.sort((xt,Tt)=>xt.start-Tt.start);let mt=0;for(let xt=1;xt<$.length;xt++){const Tt=$[mt],kt=$[xt],It=Tt.start+Tt.count,yt=at(kt.start,b.width,4),Ft=at(Tt.start,b.width,4);kt.start<=It+1&&yt===Ft&&at(kt.start+kt.count-1,b.width,4)===yt?Tt.count=Math.max(Tt.count,kt.start+kt.count-Tt.start):(++mt,$[mt]=kt)}$.length=mt+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let xt=0,Tt=$.length;xt<Tt;xt++){const kt=$[xt],It=Math.floor(kt.start/4),yt=Math.ceil(kt.count/4),Ft=It%b.width,j=Math.floor(It/b.width),At=yt,Lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),e.texSubImage2D(i.TEXTURE_2D,0,Ft,j,At,Lt,W,K,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function J(C,b,W){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);const Q=tt(C,b),$=b.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+W);const mt=n.get($);if($.version!==mt.__version||Q===!0){e.activeTexture(i.TEXTURE0+W);const gt=ue.getPrimaries(ue.workingColorSpace),Mt=b.colorSpace===Fi?null:ue.getPrimaries(b.colorSpace),Et=b.colorSpace===Fi||gt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let xt=v(b.image,!1,s.maxTextureSize);xt=G(b,xt);const Tt=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let It=M(b.internalFormat,Tt,kt,b.colorSpace,b.isVideoTexture);Y(K,b);let yt;const Ft=b.mipmaps,j=b.isVideoTexture!==!0,At=mt.__version===void 0||Q===!0,Lt=$.dataReady,Wt=T(b,xt);if(b.isDepthTexture)It=_(b.format===Dr,b.type),At&&(j?e.texStorage2D(i.TEXTURE_2D,1,It,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,It,xt.width,xt.height,0,Tt,kt,null));else if(b.isDataTexture)if(Ft.length>0){j&&At&&e.texStorage2D(i.TEXTURE_2D,Wt,It,Ft[0].width,Ft[0].height);for(let Rt=0,bt=Ft.length;Rt<bt;Rt++)yt=Ft[Rt],j?Lt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,Tt,kt,yt.data):e.texImage2D(i.TEXTURE_2D,Rt,It,yt.width,yt.height,0,Tt,kt,yt.data);b.generateMipmaps=!1}else j?(At&&e.texStorage2D(i.TEXTURE_2D,Wt,It,xt.width,xt.height),Lt&&pt(b,xt,Tt,kt)):e.texImage2D(i.TEXTURE_2D,0,It,xt.width,xt.height,0,Tt,kt,xt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){j&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,It,Ft[0].width,Ft[0].height,xt.depth);for(let Rt=0,bt=Ft.length;Rt<bt;Rt++)if(yt=Ft[Rt],b.format!==Fn)if(Tt!==null)if(j){if(Lt)if(b.layerUpdates.size>0){const qt=mh(yt.width,yt.height,b.format,b.type);for(const te of b.layerUpdates){const Se=yt.data.subarray(te*qt/yt.data.BYTES_PER_ELEMENT,(te+1)*qt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,te,yt.width,yt.height,1,Tt,Se)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,yt.width,yt.height,xt.depth,Tt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,It,yt.width,yt.height,xt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,yt.width,yt.height,xt.depth,Tt,kt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,It,yt.width,yt.height,xt.depth,0,Tt,kt,yt.data)}else{j&&At&&e.texStorage2D(i.TEXTURE_2D,Wt,It,Ft[0].width,Ft[0].height);for(let Rt=0,bt=Ft.length;Rt<bt;Rt++)yt=Ft[Rt],b.format!==Fn?Tt!==null?j?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,Tt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,It,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Lt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,yt.width,yt.height,Tt,kt,yt.data):e.texImage2D(i.TEXTURE_2D,Rt,It,yt.width,yt.height,0,Tt,kt,yt.data)}else if(b.isDataArrayTexture)if(j){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,It,xt.width,xt.height,xt.depth),Lt)if(b.layerUpdates.size>0){const Rt=mh(xt.width,xt.height,b.format,b.type);for(const bt of b.layerUpdates){const qt=xt.data.subarray(bt*Rt/xt.data.BYTES_PER_ELEMENT,(bt+1)*Rt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,xt.width,xt.height,1,Tt,kt,qt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Tt,kt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,xt.width,xt.height,xt.depth,0,Tt,kt,xt.data);else if(b.isData3DTexture)j?(At&&e.texStorage3D(i.TEXTURE_3D,Wt,It,xt.width,xt.height,xt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Tt,kt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,It,xt.width,xt.height,xt.depth,0,Tt,kt,xt.data);else if(b.isFramebufferTexture){if(At)if(j)e.texStorage2D(i.TEXTURE_2D,Wt,It,xt.width,xt.height);else{let Rt=xt.width,bt=xt.height;for(let qt=0;qt<Wt;qt++)e.texImage2D(i.TEXTURE_2D,qt,It,Rt,bt,0,Tt,kt,null),Rt>>=1,bt>>=1}}else if(Ft.length>0){if(j&&At){const Rt=et(Ft[0]);e.texStorage2D(i.TEXTURE_2D,Wt,It,Rt.width,Rt.height)}for(let Rt=0,bt=Ft.length;Rt<bt;Rt++)yt=Ft[Rt],j?Lt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Tt,kt,yt):e.texImage2D(i.TEXTURE_2D,Rt,It,Tt,kt,yt);b.generateMipmaps=!1}else if(j){if(At){const Rt=et(xt);e.texStorage2D(i.TEXTURE_2D,Wt,It,Rt.width,Rt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,xt)}else e.texImage2D(i.TEXTURE_2D,0,It,Tt,kt,xt);g(b)&&m(K),mt.__version=$.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function nt(C,b,W){if(b.image.length!==6)return;const K=tt(C,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const $=n.get(Q);if(Q.version!==$.__version||K===!0){e.activeTexture(i.TEXTURE0+W);const mt=ue.getPrimaries(ue.workingColorSpace),gt=b.colorSpace===Fi?null:ue.getPrimaries(b.colorSpace),Mt=b.colorSpace===Fi||mt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Et=b.isCompressedTexture||b.image[0].isCompressedTexture,xt=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let bt=0;bt<6;bt++)!Et&&!xt?Tt[bt]=v(b.image[bt],!0,s.maxCubemapSize):Tt[bt]=xt?b.image[bt].image:b.image[bt],Tt[bt]=G(b,Tt[bt]);const kt=Tt[0],It=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Ft=M(b.internalFormat,It,yt,b.colorSpace),j=b.isVideoTexture!==!0,At=$.__version===void 0||K===!0,Lt=Q.dataReady;let Wt=T(b,kt);Y(i.TEXTURE_CUBE_MAP,b);let Rt;if(Et){j&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Ft,kt.width,kt.height);for(let bt=0;bt<6;bt++){Rt=Tt[bt].mipmaps;for(let qt=0;qt<Rt.length;qt++){const te=Rt[qt];b.format!==Fn?It!==null?j?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,0,0,te.width,te.height,It,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,Ft,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,0,0,te.width,te.height,It,yt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,Ft,te.width,te.height,0,It,yt,te.data)}}}else{if(Rt=b.mipmaps,j&&At){Rt.length>0&&Wt++;const bt=et(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Ft,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(xt){j?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Tt[bt].width,Tt[bt].height,It,yt,Tt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Ft,Tt[bt].width,Tt[bt].height,0,It,yt,Tt[bt].data);for(let qt=0;qt<Rt.length;qt++){const Se=Rt[qt].image[bt].image;j?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,0,0,Se.width,Se.height,It,yt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,Ft,Se.width,Se.height,0,It,yt,Se.data)}}else{j?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,It,yt,Tt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Ft,It,yt,Tt[bt]);for(let qt=0;qt<Rt.length;qt++){const te=Rt[qt];j?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,0,0,It,yt,te.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,Ft,It,yt,te.image[bt])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),$.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function St(C,b,W,K,Q,$){const mt=r.convert(W.format,W.colorSpace),gt=r.convert(W.type),Mt=M(W.internalFormat,mt,gt,W.colorSpace),Et=n.get(b),xt=n.get(W);if(xt.__renderTarget=b,!Et.__hasExternalTextures){const Tt=Math.max(1,b.width>>$),kt=Math.max(1,b.height>>$);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,Mt,Tt,kt,b.depth,0,mt,gt,null):e.texImage2D(Q,$,Mt,Tt,kt,0,mt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,xt.__webglTexture,0,q(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,xt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const K=b.depthTexture,Q=K&&K.isDepthTexture?K.type:null,$=_(b.stencilBuffer,Q),mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=q(b);ot(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,$,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,C)}else{const K=b.textures;for(let Q=0;Q<K.length;Q++){const $=K[Q],mt=r.convert($.format,$.colorSpace),gt=r.convert($.type),Mt=M($.internalFormat,mt,gt,$.colorSpace),Et=q(b);W&&ot(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,Mt,b.width,b.height):ot(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const Q=K.__webglTexture,$=q(b);if(b.depthTexture.format===Ir)ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Dr)ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function dt(C){const b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?it(b.__webglFramebuffer[0],C):it(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),Z(b.__webglDepthbuffer[K],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Z(b.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,b,W){const K=n.get(C);b!==void 0&&St(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&dt(C)}function k(C){const b=C.texture,W=n.get(C),K=n.get(b);C.addEventListener("dispose",I);const Q=C.textures,$=C.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),$){W.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[gt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)W.__webglFramebuffer[gt][Mt]=i.createFramebuffer()}else W.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)W.__webglFramebuffer[gt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(mt)for(let gt=0,Mt=Q.length;gt<Mt;gt++){const Et=n.get(Q[gt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ot(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let gt=0;gt<Q.length;gt++){const Mt=Q[gt];W.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[gt]);const Et=r.convert(Mt.format,Mt.colorSpace),xt=r.convert(Mt.type),Tt=M(Mt.internalFormat,Et,xt,Mt.colorSpace,C.isXRRenderTarget===!0),kt=q(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,W.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Y(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)St(W.__webglFramebuffer[gt][Mt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Mt);else St(W.__webglFramebuffer[gt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let gt=0,Mt=Q.length;gt<Mt;gt++){const Et=Q[gt],xt=n.get(Et);let Tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,xt.__webglTexture),Y(Tt,Et),St(W.__webglFramebuffer,C,Et,i.COLOR_ATTACHMENT0+gt,Tt,0),g(Et)&&m(Tt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,K.__webglTexture),Y(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)St(W.__webglFramebuffer[Mt],C,b,i.COLOR_ATTACHMENT0,gt,Mt);else St(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,gt,0);g(b)&&m(gt),e.unbindTexture()}C.depthBuffer&&dt(C)}function lt(C){const b=C.textures;for(let W=0,K=b.length;W<K;W++){const Q=b[W];if(g(Q)){const $=x(C),mt=n.get(Q).__webglTexture;e.bindTexture($,mt),m($),e.unbindTexture()}}}const st=[],ht=[];function ft(C){if(C.samples>0){if(ot(C)===!1){const b=C.textures,W=C.width,K=C.height;let Q=i.COLOR_BUFFER_BIT;const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(C),gt=b.length>1;if(gt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);const Mt=C.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Et]);const xt=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,Q,i.NEAREST),l===!0&&(st.length=0,ht.length=0,st.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push($),ht.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Et]);const xt=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function q(C){return Math.min(s.maxSamples,C.samples)}function ot(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function O(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function G(C,b){const W=C.colorSpace,K=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==_s&&W!==Fi&&(ue.getTransfer(W)===ge?(K!==Fn||Q!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=R,this.setTexture2D=z,this.setTexture2DArray=w,this.setTexture3D=A,this.setTextureCube=P,this.rebindTextures=ut,this.setupRenderTarget=k,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ot}function Ov(i,t){function e(n,s=Fi){let r;const o=ue.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Js)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===Fn)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Dr)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Cu)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===No||n===Fo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===Mc||n===yc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Ec||n===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Ec)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===zc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Hc||n===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Vu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ti({vertexShader:zv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends Qs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new kv,m={},x=e.getContextAttributes();let M=null,_=null;const T=[],E=[],I=new wt;let D=null;const y=new yn;y.viewport=new Ue;const S=new yn;S.viewport=new Ue;const N=[y,S],R=new a0;let U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=T[J];return nt===void 0&&(nt=new Ea,T[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=T[J];return nt===void 0&&(nt=new Ea,T[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=T[J];return nt===void 0&&(nt=new Ea,T[J]=nt),nt.getHandSpace()};function z(J){const nt=E.indexOf(J.inputSource);if(nt===-1)return;const St=T[nt];St!==void 0&&(St.update(J.inputSource,J.frame,c||o),St.dispatchEvent({type:J.type,data:J.inputSource}))}function w(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",A);for(let J=0;J<T.length;J++){const nt=E[J];nt!==null&&(E[J]=null,T[J].disconnect(nt))}U=null,X=null,g.reset();for(const J in m)delete m[J];t.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",w),s.addEventListener("inputsourceschange",A),x.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Z=null,it=null;x.depth&&(it=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?Dr:Ir,Z=x.stencil?Lr:vs);const dt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Xi(f.textureWidth,f.textureHeight,{format:Fn,type:Bn,depthTexture:new _l(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Xi(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function A(J){for(let nt=0;nt<J.removed.length;nt++){const St=J.removed[nt],Z=E.indexOf(St);Z>=0&&(E[Z]=null,T[Z].disconnect(St))}for(let nt=0;nt<J.added.length;nt++){const St=J.added[nt];let Z=E.indexOf(St);if(Z===-1){for(let dt=0;dt<T.length;dt++)if(dt>=E.length){E.push(St),Z=dt;break}else if(E[dt]===null){E[dt]=St,Z=dt;break}if(Z===-1)break}const it=T[Z];it&&it.connect(St)}}const P=new V,L=new V;function F(J,nt,St){P.setFromMatrixPosition(nt.matrixWorld),L.setFromMatrixPosition(St.matrixWorld);const Z=P.distanceTo(L),it=nt.projectionMatrix.elements,dt=St.projectionMatrix.elements,ut=it[14]/(it[10]-1),k=it[14]/(it[10]+1),lt=(it[9]+1)/it[5],st=(it[9]-1)/it[5],ht=(it[8]-1)/it[0],ft=(dt[8]+1)/dt[0],q=ut*ht,ot=ut*ft,O=Z/(-ht+ft),G=O*-ht;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(G),J.translateZ(O),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),it[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const et=ut+O,C=k+O,b=q-G,W=ot+(Z-G),K=lt*k/C*et,Q=st*k/C*et;J.projectionMatrix.makePerspective(b,W,K,Q,et,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function H(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let nt=J.near,St=J.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),R.near=S.near=y.near=nt,R.far=S.far=y.far=St,(U!==R.near||X!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,X=R.far),R.layers.mask=J.layers.mask|6,y.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;const Z=J.parent,it=R.cameras;H(R,Z);for(let dt=0;dt<it.length;dt++)H(it[dt],Z);it.length===2?F(R,y,S):R.projectionMatrix.copy(y.projectionMatrix),Y(J,R,Z)};function Y(J,nt,St){St===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ur*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(J){return m[J]};let tt=null;function at(J,nt){if(h=nt.getViewerPose(c||o),p=nt,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Z=!1;St.length!==R.cameras.length&&(R.cameras.length=0,Z=!0);for(let k=0;k<St.length;k++){const lt=St[k];let st=null;if(d!==null)st=d.getViewport(lt);else{const ft=u.getViewSubImage(f,lt);st=ft.viewport,k===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let ht=N[k];ht===void 0&&(ht=new yn,ht.layers.enable(k),ht.viewport=new Ue,N[k]=ht),ht.matrix.fromArray(lt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(lt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(st.x,st.y,st.width,st.height),k===0&&(R.matrix.copy(ht.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Z===!0&&R.cameras.push(ht)}const it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const k=u.getDepthInformation(St[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let k=0;k<St.length;k++){const lt=St[k].camera;if(lt){let st=m[lt];st||(st=new Vu,m[lt]=st);const ht=u.getCameraImage(lt);st.sourceTexture=ht}}}}for(let St=0;St<T.length;St++){const Z=E[St],it=T[St];Z!==null&&it!==void 0&&it.update(Z,nt,c||o)}tt&&tt(J,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}const pt=new rf;pt.setAnimationLoop(at),this.setAnimationLoop=function(J){tt=J},this.dispose=function(){}}}const ts=new kn,Vv=new Gt;function Gv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ku(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),M=x.envMap,_=x.envMapRotation;M&&(g.envMap.value=M,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(ts)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const _=M.program;n.uniformBlockBinding(x,_)}function c(x,M){let _=s[x.id];_===void 0&&(p(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",g));const T=M.program;n.updateUBOMapping(x,T);const E=t.render.frame;r[x.id]!==E&&(f(x),r[x.id]=E)}function h(x){const M=u();x.__bindingPointIndex=M;const _=i.createBuffer(),T=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=s[x.id],_=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,I=_.length;E<I;E++){const D=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,S=D.length;y<S;y++){const N=D[y];if(d(N,E,y,T)===!0){const R=N.__offset,U=Array.isArray(N.value)?N.value:[N.value];let X=0;for(let z=0;z<U.length;z++){const w=U[z],A=v(w);typeof w=="number"||typeof w=="boolean"?(N.__data[0]=w,i.bufferSubData(i.UNIFORM_BUFFER,R+X,N.__data)):w.isMatrix3?(N.__data[0]=w.elements[0],N.__data[1]=w.elements[1],N.__data[2]=w.elements[2],N.__data[3]=0,N.__data[4]=w.elements[3],N.__data[5]=w.elements[4],N.__data[6]=w.elements[5],N.__data[7]=0,N.__data[8]=w.elements[6],N.__data[9]=w.elements[7],N.__data[10]=w.elements[8],N.__data[11]=0):(w.toArray(N.__data,X),X+=A.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,_,T){const E=x.value,I=M+"_"+_;if(T[I]===void 0)return typeof E=="number"||typeof E=="boolean"?T[I]=E:T[I]=E.clone(),!0;{const D=T[I];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return T[I]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function p(x){const M=x.uniforms;let _=0;const T=16;for(let I=0,D=M.length;I<D;I++){const y=Array.isArray(M[I])?M[I]:[M[I]];for(let S=0,N=y.length;S<N;S++){const R=y[S],U=Array.isArray(R.value)?R.value:[R.value];for(let X=0,z=U.length;X<z;X++){const w=U[X],A=v(w),P=_%T,L=P%A.boundary,F=P+L;_+=L,F!==0&&T-F<A.storage&&(_+=T-F),R.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=A.storage}}}const E=_%T;return E>0&&(_+=T-E),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Xv{constructor(t={}){const{canvas:e=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=We;let E=0,I=0,D=null,y=-1,S=null;const N=new Ue,R=new Ue;let U=null;const X=new Ot(0);let z=0,w=e.width,A=e.height,P=1,L=null,F=null;const H=new Ue(0,0,w,A),Y=new Ue(0,0,w,A);let tt=!1;const at=new jo;let pt=!1,J=!1;const nt=new Gt,St=new V,Z=new Ue,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function ut(){return D===null?P:1}let k=n;function lt(B,rt){return e.getContext(B,rt)}try{const B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sl}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),k===null){const rt="webgl2";if(k=lt(rt,B),k===null)throw lt(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let st,ht,ft,q,ot,O,G,et,C,b,W,K,Q,$,mt,gt,Mt,Et,xt,Tt,kt,It,yt,Ft;function j(){st=new eg(k),st.init(),It=new Ov(k,st),ht=new $1(k,st,t,It),ft=new Nv(k,st),ht.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),q=new sg(k),ot=new Sv,O=new Fv(k,st,ft,ot,ht,It,q),G=new Z1(_),et=new tg(_),C=new h0(k),yt=new q1(k,C),b=new ng(k,C,q,yt),W=new og(k,b,C,q),xt=new rg(k,ht,O),gt=new K1(ot),K=new yv(_,G,et,st,ht,yt,gt),Q=new Gv(_,ot),$=new Ev,mt=new Pv(st),Et=new X1(_,G,et,ft,W,d,l),Mt=new Dv(_,W,ht),Ft=new Wv(k,q,ht,ft),Tt=new Y1(k,st,q),kt=new ig(k,st,q),q.programs=K.programs,_.capabilities=ht,_.extensions=st,_.properties=ot,_.renderLists=$,_.shadowMap=Mt,_.state=ft,_.info=q}j();const At=new Hv(_,k);this.xr=At,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const B=st.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=st.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(B){B!==void 0&&(P=B,this.setSize(w,A,!1))},this.getSize=function(B){return B.set(w,A)},this.setSize=function(B,rt,vt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=B,A=rt,e.width=Math.floor(B*P),e.height=Math.floor(rt*P),vt===!0&&(e.style.width=B+"px",e.style.height=rt+"px"),this.setViewport(0,0,B,rt)},this.getDrawingBufferSize=function(B){return B.set(w*P,A*P).floor()},this.setDrawingBufferSize=function(B,rt,vt){w=B,A=rt,P=vt,e.width=Math.floor(B*vt),e.height=Math.floor(rt*vt),this.setViewport(0,0,B,rt)},this.getCurrentViewport=function(B){return B.copy(N)},this.getViewport=function(B){return B.copy(H)},this.setViewport=function(B,rt,vt,_t){B.isVector4?H.set(B.x,B.y,B.z,B.w):H.set(B,rt,vt,_t),ft.viewport(N.copy(H).multiplyScalar(P).round())},this.getScissor=function(B){return B.copy(Y)},this.setScissor=function(B,rt,vt,_t){B.isVector4?Y.set(B.x,B.y,B.z,B.w):Y.set(B,rt,vt,_t),ft.scissor(R.copy(Y).multiplyScalar(P).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(B){ft.setScissorTest(tt=B)},this.setOpaqueSort=function(B){L=B},this.setTransparentSort=function(B){F=B},this.getClearColor=function(B){return B.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(B=!0,rt=!0,vt=!0){let _t=0;if(B){let ct=!1;if(D!==null){const Pt=D.texture.format;ct=Pt===ul||Pt===hl||Pt===ll}if(ct){const Pt=D.texture.type,Nt=Pt===Bn||Pt===vs||Pt===Pr||Pt===Lr||Pt===ol||Pt===al,Xt=Et.getClearColor(),Ht=Et.getClearAlpha(),jt=Xt.r,Jt=Xt.g,Kt=Xt.b;Nt?(p[0]=jt,p[1]=Jt,p[2]=Kt,p[3]=Ht,k.clearBufferuiv(k.COLOR,0,p)):(v[0]=jt,v[1]=Jt,v[2]=Kt,v[3]=Ht,k.clearBufferiv(k.COLOR,0,v))}else _t|=k.COLOR_BUFFER_BIT}rt&&(_t|=k.DEPTH_BUFFER_BIT),vt&&(_t|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Et.dispose(),$.dispose(),mt.dispose(),ot.dispose(),G.dispose(),et.dispose(),W.dispose(),yt.dispose(),Ft.dispose(),K.dispose(),At.dispose(),At.removeEventListener("sessionstart",Vn),At.removeEventListener("sessionend",Pl),Yi.stop()};function Lt(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const B=q.autoReset,rt=Mt.enabled,vt=Mt.autoUpdate,_t=Mt.needsUpdate,ct=Mt.type;j(),q.autoReset=B,Mt.enabled=rt,Mt.autoUpdate=vt,Mt.needsUpdate=_t,Mt.type=ct}function Rt(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function bt(B){const rt=B.target;rt.removeEventListener("dispose",bt),qt(rt)}function qt(B){te(B),ot.remove(B)}function te(B){const rt=ot.get(B).programs;rt!==void 0&&(rt.forEach(function(vt){K.releaseProgram(vt)}),B.isShaderMaterial&&K.releaseShaderCache(B))}this.renderBufferDirect=function(B,rt,vt,_t,ct,Pt){rt===null&&(rt=it);const Nt=ct.isMesh&&ct.matrixWorld.determinant()<0,Xt=Nf(B,rt,vt,_t,ct);ft.setMaterial(_t,Nt);let Ht=vt.index,jt=1;if(_t.wireframe===!0){if(Ht=b.getWireframeAttribute(vt),Ht===void 0)return;jt=2}const Jt=vt.drawRange,Kt=vt.attributes.position;let ae=Jt.start*jt,pe=(Jt.start+Jt.count)*jt;Pt!==null&&(ae=Math.max(ae,Pt.start*jt),pe=Math.min(pe,(Pt.start+Pt.count)*jt)),Ht!==null?(ae=Math.max(ae,0),pe=Math.min(pe,Ht.count)):Kt!=null&&(ae=Math.max(ae,0),pe=Math.min(pe,Kt.count));const Le=pe-ae;if(Le<0||Le===1/0)return;yt.setup(ct,_t,Xt,vt,Ht);let be,ve=Tt;if(Ht!==null&&(be=C.get(Ht),ve=kt,ve.setIndex(be)),ct.isMesh)_t.wireframe===!0?(ft.setLineWidth(_t.wireframeLinewidth*ut()),ve.setMode(k.LINES)):ve.setMode(k.TRIANGLES);else if(ct.isLine){let Zt=_t.linewidth;Zt===void 0&&(Zt=1),ft.setLineWidth(Zt*ut()),ct.isLineSegments?ve.setMode(k.LINES):ct.isLineLoop?ve.setMode(k.LINE_LOOP):ve.setMode(k.LINE_STRIP)}else ct.isPoints?ve.setMode(k.POINTS):ct.isSprite&&ve.setMode(k.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ve.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const Zt=ct._multiDrawStarts,we=ct._multiDrawCounts,le=ct._multiDrawCount,un=Ht?C.get(Ht).bytesPerElement:1,bs=ot.get(_t).currentProgram.getUniforms();for(let fn=0;fn<le;fn++)bs.setValue(k,"_gl_DrawID",fn),ve.render(Zt[fn]/un,we[fn])}else if(ct.isInstancedMesh)ve.renderInstances(ae,Le,ct.count);else if(vt.isInstancedBufferGeometry){const Zt=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,we=Math.min(vt.instanceCount,Zt);ve.renderInstances(ae,Le,we)}else ve.render(ae,Le)};function Se(B,rt,vt){B.transparent===!0&&B.side===en&&B.forceSinglePass===!1?(B.side=ln,B.needsUpdate=!0,Wr(B,rt,vt),B.side=Wi,B.needsUpdate=!0,Wr(B,rt,vt),B.side=en):Wr(B,rt,vt)}this.compile=function(B,rt,vt=null){vt===null&&(vt=B),m=mt.get(vt),m.init(rt),M.push(m),vt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),B!==vt&&B.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),m.setupLights();const _t=new Set;return B.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Pt=ct.material;if(Pt)if(Array.isArray(Pt))for(let Nt=0;Nt<Pt.length;Nt++){const Xt=Pt[Nt];Se(Xt,vt,ct),_t.add(Xt)}else Se(Pt,vt,ct),_t.add(Pt)}),m=M.pop(),_t},this.compileAsync=function(B,rt,vt=null){const _t=this.compile(B,rt,vt);return new Promise(ct=>{function Pt(){if(_t.forEach(function(Nt){ot.get(Nt).currentProgram.isReady()&&_t.delete(Nt)}),_t.size===0){ct(B);return}setTimeout(Pt,10)}st.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let fe=null;function ni(B){fe&&fe(B)}function Vn(){Yi.stop()}function Pl(){Yi.start()}const Yi=new rf;Yi.setAnimationLoop(ni),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(B){fe=B,At.setAnimationLoop(B),B===null?Yi.stop():Yi.start()},At.addEventListener("sessionstart",Vn),At.addEventListener("sessionend",Pl),this.render=function(B,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(rt),rt=At.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,rt,D),m=mt.get(B,M.length),m.init(rt),M.push(m),nt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),at.setFromProjectionMatrix(nt,Jn,rt.reversedDepth),J=this.localClippingEnabled,pt=gt.init(this.clippingPlanes,J),g=$.get(B,x.length),g.init(),x.push(g),At.enabled===!0&&At.isPresenting===!0){const Pt=_.xr.getDepthSensingMesh();Pt!==null&&ea(Pt,rt,-1/0,_.sortObjects)}ea(B,rt,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(L,F),dt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,dt&&Et.addToRenderList(g,B),this.info.render.frame++,pt===!0&&gt.beginShadows();const vt=m.state.shadowsArray;Mt.render(vt,B,rt),pt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const _t=g.opaque,ct=g.transmissive;if(m.setupLights(),rt.isArrayCamera){const Pt=rt.cameras;if(ct.length>0)for(let Nt=0,Xt=Pt.length;Nt<Xt;Nt++){const Ht=Pt[Nt];Il(_t,ct,B,Ht)}dt&&Et.render(B);for(let Nt=0,Xt=Pt.length;Nt<Xt;Nt++){const Ht=Pt[Nt];Ll(g,B,Ht,Ht.viewport)}}else ct.length>0&&Il(_t,ct,B,rt),dt&&Et.render(B),Ll(g,B,rt);D!==null&&I===0&&(O.updateMultisampleRenderTarget(D),O.updateRenderTargetMipmap(D)),B.isScene===!0&&B.onAfterRender(_,B,rt),yt.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],pt===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ea(B,rt,vt,_t){if(B.visible===!1)return;if(B.layers.test(rt.layers)){if(B.isGroup)vt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(rt);else if(B.isLight)m.pushLight(B),B.castShadow&&m.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||at.intersectsSprite(B)){_t&&Z.setFromMatrixPosition(B.matrixWorld).applyMatrix4(nt);const Nt=W.update(B),Xt=B.material;Xt.visible&&g.push(B,Nt,Xt,vt,Z.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||at.intersectsObject(B))){const Nt=W.update(B),Xt=B.material;if(_t&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Z.copy(B.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Z.copy(Nt.boundingSphere.center)),Z.applyMatrix4(B.matrixWorld).applyMatrix4(nt)),Array.isArray(Xt)){const Ht=Nt.groups;for(let jt=0,Jt=Ht.length;jt<Jt;jt++){const Kt=Ht[jt],ae=Xt[Kt.materialIndex];ae&&ae.visible&&g.push(B,Nt,ae,vt,Z.z,Kt)}}else Xt.visible&&g.push(B,Nt,Xt,vt,Z.z,null)}}const Pt=B.children;for(let Nt=0,Xt=Pt.length;Nt<Xt;Nt++)ea(Pt[Nt],rt,vt,_t)}function Ll(B,rt,vt,_t){const ct=B.opaque,Pt=B.transmissive,Nt=B.transparent;m.setupLightsView(vt),pt===!0&&gt.setGlobalState(_.clippingPlanes,vt),_t&&ft.viewport(N.copy(_t)),ct.length>0&&Gr(ct,rt,vt),Pt.length>0&&Gr(Pt,rt,vt),Nt.length>0&&Gr(Nt,rt,vt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Il(B,rt,vt,_t){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_t.id]===void 0&&(m.state.transmissionRenderTarget[_t.id]=new Xi(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Js:Bn,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const Pt=m.state.transmissionRenderTarget[_t.id],Nt=_t.viewport||N;Pt.setSize(Nt.z*_.transmissionResolutionScale,Nt.w*_.transmissionResolutionScale);const Xt=_.getRenderTarget(),Ht=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(Pt),_.getClearColor(X),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),dt&&Et.render(vt);const Jt=_.toneMapping;_.toneMapping=ki;const Kt=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),m.setupLightsView(_t),pt===!0&&gt.setGlobalState(_.clippingPlanes,_t),Gr(B,vt,_t),O.updateMultisampleRenderTarget(Pt),O.updateRenderTargetMipmap(Pt),st.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let pe=0,Le=rt.length;pe<Le;pe++){const be=rt[pe],ve=be.object,Zt=be.geometry,we=be.material,le=be.group;if(we.side===en&&ve.layers.test(_t.layers)){const un=we.side;we.side=ln,we.needsUpdate=!0,Dl(ve,vt,_t,Zt,we,le),we.side=un,we.needsUpdate=!0,ae=!0}}ae===!0&&(O.updateMultisampleRenderTarget(Pt),O.updateRenderTargetMipmap(Pt))}_.setRenderTarget(Xt,Ht,jt),_.setClearColor(X,z),Kt!==void 0&&(_t.viewport=Kt),_.toneMapping=Jt}function Gr(B,rt,vt){const _t=rt.isScene===!0?rt.overrideMaterial:null;for(let ct=0,Pt=B.length;ct<Pt;ct++){const Nt=B[ct],Xt=Nt.object,Ht=Nt.geometry,jt=Nt.group;let Jt=Nt.material;Jt.allowOverride===!0&&_t!==null&&(Jt=_t),Xt.layers.test(vt.layers)&&Dl(Xt,rt,vt,Ht,Jt,jt)}}function Dl(B,rt,vt,_t,ct,Pt){B.onBeforeRender(_,rt,vt,_t,ct,Pt),B.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ct.onBeforeRender(_,rt,vt,_t,B,Pt),ct.transparent===!0&&ct.side===en&&ct.forceSinglePass===!1?(ct.side=ln,ct.needsUpdate=!0,_.renderBufferDirect(vt,rt,_t,ct,B,Pt),ct.side=Wi,ct.needsUpdate=!0,_.renderBufferDirect(vt,rt,_t,ct,B,Pt),ct.side=en):_.renderBufferDirect(vt,rt,_t,ct,B,Pt),B.onAfterRender(_,rt,vt,_t,ct,Pt)}function Wr(B,rt,vt){rt.isScene!==!0&&(rt=it);const _t=ot.get(B),ct=m.state.lights,Pt=m.state.shadowsArray,Nt=ct.state.version,Xt=K.getParameters(B,ct.state,Pt,rt,vt),Ht=K.getProgramCacheKey(Xt);let jt=_t.programs;_t.environment=B.isMeshStandardMaterial?rt.environment:null,_t.fog=rt.fog,_t.envMap=(B.isMeshStandardMaterial?et:G).get(B.envMap||_t.environment),_t.envMapRotation=_t.environment!==null&&B.envMap===null?rt.environmentRotation:B.envMapRotation,jt===void 0&&(B.addEventListener("dispose",bt),jt=new Map,_t.programs=jt);let Jt=jt.get(Ht);if(Jt!==void 0){if(_t.currentProgram===Jt&&_t.lightsStateVersion===Nt)return Nl(B,Xt),Jt}else Xt.uniforms=K.getUniforms(B),B.onBeforeCompile(Xt,_),Jt=K.acquireProgram(Xt,Ht),jt.set(Ht,Jt),_t.uniforms=Xt.uniforms;const Kt=_t.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Kt.clippingPlanes=gt.uniform),Nl(B,Xt),_t.needsLights=Of(B),_t.lightsStateVersion=Nt,_t.needsLights&&(Kt.ambientLightColor.value=ct.state.ambient,Kt.lightProbe.value=ct.state.probe,Kt.directionalLights.value=ct.state.directional,Kt.directionalLightShadows.value=ct.state.directionalShadow,Kt.spotLights.value=ct.state.spot,Kt.spotLightShadows.value=ct.state.spotShadow,Kt.rectAreaLights.value=ct.state.rectArea,Kt.ltc_1.value=ct.state.rectAreaLTC1,Kt.ltc_2.value=ct.state.rectAreaLTC2,Kt.pointLights.value=ct.state.point,Kt.pointLightShadows.value=ct.state.pointShadow,Kt.hemisphereLights.value=ct.state.hemi,Kt.directionalShadowMap.value=ct.state.directionalShadowMap,Kt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Kt.spotShadowMap.value=ct.state.spotShadowMap,Kt.spotLightMatrix.value=ct.state.spotLightMatrix,Kt.spotLightMap.value=ct.state.spotLightMap,Kt.pointShadowMap.value=ct.state.pointShadowMap,Kt.pointShadowMatrix.value=ct.state.pointShadowMatrix),_t.currentProgram=Jt,_t.uniformsList=null,Jt}function Ul(B){if(B.uniformsList===null){const rt=B.currentProgram.getUniforms();B.uniformsList=Oo.seqWithValue(rt.seq,B.uniforms)}return B.uniformsList}function Nl(B,rt){const vt=ot.get(B);vt.outputColorSpace=rt.outputColorSpace,vt.batching=rt.batching,vt.batchingColor=rt.batchingColor,vt.instancing=rt.instancing,vt.instancingColor=rt.instancingColor,vt.instancingMorph=rt.instancingMorph,vt.skinning=rt.skinning,vt.morphTargets=rt.morphTargets,vt.morphNormals=rt.morphNormals,vt.morphColors=rt.morphColors,vt.morphTargetsCount=rt.morphTargetsCount,vt.numClippingPlanes=rt.numClippingPlanes,vt.numIntersection=rt.numClipIntersection,vt.vertexAlphas=rt.vertexAlphas,vt.vertexTangents=rt.vertexTangents,vt.toneMapping=rt.toneMapping}function Nf(B,rt,vt,_t,ct){rt.isScene!==!0&&(rt=it),O.resetTextureUnits();const Pt=rt.fog,Nt=_t.isMeshStandardMaterial?rt.environment:null,Xt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:_s,Ht=(_t.isMeshStandardMaterial?et:G).get(_t.envMap||Nt),jt=_t.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Jt=!!vt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),Kt=!!vt.morphAttributes.position,ae=!!vt.morphAttributes.normal,pe=!!vt.morphAttributes.color;let Le=ki;_t.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Le=_.toneMapping);const be=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,ve=be!==void 0?be.length:0,Zt=ot.get(_t),we=m.state.lights;if(pt===!0&&(J===!0||B!==S)){const sn=B===S&&_t.id===y;gt.setState(_t,B,sn)}let le=!1;_t.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==we.state.version||Zt.outputColorSpace!==Xt||ct.isBatchedMesh&&Zt.batching===!1||!ct.isBatchedMesh&&Zt.batching===!0||ct.isBatchedMesh&&Zt.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Zt.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Zt.instancing===!1||!ct.isInstancedMesh&&Zt.instancing===!0||ct.isSkinnedMesh&&Zt.skinning===!1||!ct.isSkinnedMesh&&Zt.skinning===!0||ct.isInstancedMesh&&Zt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Zt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Zt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Zt.instancingMorph===!1&&ct.morphTexture!==null||Zt.envMap!==Ht||_t.fog===!0&&Zt.fog!==Pt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==gt.numPlanes||Zt.numIntersection!==gt.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==Jt||Zt.morphTargets!==Kt||Zt.morphNormals!==ae||Zt.morphColors!==pe||Zt.toneMapping!==Le||Zt.morphTargetsCount!==ve)&&(le=!0):(le=!0,Zt.__version=_t.version);let un=Zt.currentProgram;le===!0&&(un=Wr(_t,rt,ct));let bs=!1,fn=!1,ir=!1;const Te=un.getUniforms(),gn=Zt.uniforms;if(ft.useProgram(un.program)&&(bs=!0,fn=!0,ir=!0),_t.id!==y&&(y=_t.id,fn=!0),bs||S!==B){ft.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Te.setValue(k,"projectionMatrix",B.projectionMatrix),Te.setValue(k,"viewMatrix",B.matrixWorldInverse);const hn=Te.map.cameraPosition;hn!==void 0&&hn.setValue(k,St.setFromMatrixPosition(B.matrixWorld)),ht.logarithmicDepthBuffer&&Te.setValue(k,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Te.setValue(k,"isOrthographic",B.isOrthographicCamera===!0),S!==B&&(S=B,fn=!0,ir=!0)}if(ct.isSkinnedMesh){Te.setOptional(k,ct,"bindMatrix"),Te.setOptional(k,ct,"bindMatrixInverse");const sn=ct.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Te.setValue(k,"boneTexture",sn.boneTexture,O))}ct.isBatchedMesh&&(Te.setOptional(k,ct,"batchingTexture"),Te.setValue(k,"batchingTexture",ct._matricesTexture,O),Te.setOptional(k,ct,"batchingIdTexture"),Te.setValue(k,"batchingIdTexture",ct._indirectTexture,O),Te.setOptional(k,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Te.setValue(k,"batchingColorTexture",ct._colorsTexture,O));const vn=vt.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&xt.update(ct,vt,un),(fn||Zt.receiveShadow!==ct.receiveShadow)&&(Zt.receiveShadow=ct.receiveShadow,Te.setValue(k,"receiveShadow",ct.receiveShadow)),_t.isMeshGouraudMaterial&&_t.envMap!==null&&(gn.envMap.value=Ht,gn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),_t.isMeshStandardMaterial&&_t.envMap===null&&rt.environment!==null&&(gn.envMapIntensity.value=rt.environmentIntensity),fn&&(Te.setValue(k,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&Ff(gn,ir),Pt&&_t.fog===!0&&Q.refreshFogUniforms(gn,Pt),Q.refreshMaterialUniforms(gn,_t,P,A,m.state.transmissionRenderTarget[B.id]),Oo.upload(k,Ul(Zt),gn,O)),_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(Oo.upload(k,Ul(Zt),gn,O),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Te.setValue(k,"center",ct.center),Te.setValue(k,"modelViewMatrix",ct.modelViewMatrix),Te.setValue(k,"normalMatrix",ct.normalMatrix),Te.setValue(k,"modelMatrix",ct.matrixWorld),_t.isShaderMaterial||_t.isRawShaderMaterial){const sn=_t.uniformsGroups;for(let hn=0,na=sn.length;hn<na;hn++){const $i=sn[hn];Ft.update($i,un),Ft.bind($i,un)}}return un}function Ff(B,rt){B.ambientLightColor.needsUpdate=rt,B.lightProbe.needsUpdate=rt,B.directionalLights.needsUpdate=rt,B.directionalLightShadows.needsUpdate=rt,B.pointLights.needsUpdate=rt,B.pointLightShadows.needsUpdate=rt,B.spotLights.needsUpdate=rt,B.spotLightShadows.needsUpdate=rt,B.rectAreaLights.needsUpdate=rt,B.hemisphereLights.needsUpdate=rt}function Of(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(B,rt,vt){const _t=ot.get(B);_t.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),ot.get(B.texture).__webglTexture=rt,ot.get(B.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:vt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,rt){const vt=ot.get(B);vt.__webglFramebuffer=rt,vt.__useDefaultFramebuffer=rt===void 0};const zf=k.createFramebuffer();this.setRenderTarget=function(B,rt=0,vt=0){D=B,E=rt,I=vt;let _t=!0,ct=null,Pt=!1,Nt=!1;if(B){const Ht=ot.get(B);if(Ht.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(k.FRAMEBUFFER,null),_t=!1;else if(Ht.__webglFramebuffer===void 0)O.setupRenderTarget(B);else if(Ht.__hasExternalTextures)O.rebindTextures(B,ot.get(B.texture).__webglTexture,ot.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const Kt=B.depthTexture;if(Ht.__boundDepthTexture!==Kt){if(Kt!==null&&ot.has(Kt)&&(B.width!==Kt.image.width||B.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(B)}}const jt=B.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Nt=!0);const Jt=ot.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Jt[rt])?ct=Jt[rt][vt]:ct=Jt[rt],Pt=!0):B.samples>0&&O.useMultisampledRTT(B)===!1?ct=ot.get(B).__webglMultisampledFramebuffer:Array.isArray(Jt)?ct=Jt[vt]:ct=Jt,N.copy(B.viewport),R.copy(B.scissor),U=B.scissorTest}else N.copy(H).multiplyScalar(P).floor(),R.copy(Y).multiplyScalar(P).floor(),U=tt;if(vt!==0&&(ct=zf),ft.bindFramebuffer(k.FRAMEBUFFER,ct)&&_t&&ft.drawBuffers(B,ct),ft.viewport(N),ft.scissor(R),ft.setScissorTest(U),Pt){const Ht=ot.get(B.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht.__webglTexture,vt)}else if(Nt){const Ht=rt;for(let jt=0;jt<B.textures.length;jt++){const Jt=ot.get(B.textures[jt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+jt,Jt.__webglTexture,vt,Ht)}}else if(B!==null&&vt!==0){const Ht=ot.get(B.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ht.__webglTexture,vt)}y=-1},this.readRenderTargetPixels=function(B,rt,vt,_t,ct,Pt,Nt,Xt=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ot.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht){ft.bindFramebuffer(k.FRAMEBUFFER,Ht);try{const jt=B.textures[Xt],Jt=jt.format,Kt=jt.type;if(!ht.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=B.width-_t&&vt>=0&&vt<=B.height-ct&&(B.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Xt),k.readPixels(rt,vt,_t,ct,It.convert(Jt),It.convert(Kt),Pt))}finally{const jt=D!==null?ot.get(D).__webglFramebuffer:null;ft.bindFramebuffer(k.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(B,rt,vt,_t,ct,Pt,Nt,Xt=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ot.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht)if(rt>=0&&rt<=B.width-_t&&vt>=0&&vt<=B.height-ct){ft.bindFramebuffer(k.FRAMEBUFFER,Ht);const jt=B.textures[Xt],Jt=jt.format,Kt=jt.type;if(!ht.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ae),k.bufferData(k.PIXEL_PACK_BUFFER,Pt.byteLength,k.STREAM_READ),B.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Xt),k.readPixels(rt,vt,_t,ct,It.convert(Jt),It.convert(Kt),0);const pe=D!==null?ot.get(D).__webglFramebuffer:null;ft.bindFramebuffer(k.FRAMEBUFFER,pe);const Le=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Vd(k,Le,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ae),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Pt),k.deleteBuffer(ae),k.deleteSync(Le),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,rt=null,vt=0){const _t=Math.pow(2,-vt),ct=Math.floor(B.image.width*_t),Pt=Math.floor(B.image.height*_t),Nt=rt!==null?rt.x:0,Xt=rt!==null?rt.y:0;O.setTexture2D(B,0),k.copyTexSubImage2D(k.TEXTURE_2D,vt,0,0,Nt,Xt,ct,Pt),ft.unbindTexture()};const Bf=k.createFramebuffer(),kf=k.createFramebuffer();this.copyTextureToTexture=function(B,rt,vt=null,_t=null,ct=0,Pt=null){Pt===null&&(ct!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=ct,ct=0):Pt=0);let Nt,Xt,Ht,jt,Jt,Kt,ae,pe,Le;const be=B.isCompressedTexture?B.mipmaps[Pt]:B.image;if(vt!==null)Nt=vt.max.x-vt.min.x,Xt=vt.max.y-vt.min.y,Ht=vt.isBox3?vt.max.z-vt.min.z:1,jt=vt.min.x,Jt=vt.min.y,Kt=vt.isBox3?vt.min.z:0;else{const vn=Math.pow(2,-ct);Nt=Math.floor(be.width*vn),Xt=Math.floor(be.height*vn),B.isDataArrayTexture?Ht=be.depth:B.isData3DTexture?Ht=Math.floor(be.depth*vn):Ht=1,jt=0,Jt=0,Kt=0}_t!==null?(ae=_t.x,pe=_t.y,Le=_t.z):(ae=0,pe=0,Le=0);const ve=It.convert(rt.format),Zt=It.convert(rt.type);let we;rt.isData3DTexture?(O.setTexture3D(rt,0),we=k.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(O.setTexture2DArray(rt,0),we=k.TEXTURE_2D_ARRAY):(O.setTexture2D(rt,0),we=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,rt.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,rt.unpackAlignment);const le=k.getParameter(k.UNPACK_ROW_LENGTH),un=k.getParameter(k.UNPACK_IMAGE_HEIGHT),bs=k.getParameter(k.UNPACK_SKIP_PIXELS),fn=k.getParameter(k.UNPACK_SKIP_ROWS),ir=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,be.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,jt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);const Te=B.isDataArrayTexture||B.isData3DTexture,gn=rt.isDataArrayTexture||rt.isData3DTexture;if(B.isDepthTexture){const vn=ot.get(B),sn=ot.get(rt),hn=ot.get(vn.__renderTarget),na=ot.get(sn.__renderTarget);ft.bindFramebuffer(k.READ_FRAMEBUFFER,hn.__webglFramebuffer),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let $i=0;$i<Ht;$i++)Te&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.get(B).__webglTexture,ct,Kt+$i),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.get(rt).__webglTexture,Pt,Le+$i)),k.blitFramebuffer(jt,Jt,Nt,Xt,ae,pe,Nt,Xt,k.DEPTH_BUFFER_BIT,k.NEAREST);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ct!==0||B.isRenderTargetTexture||ot.has(B)){const vn=ot.get(B),sn=ot.get(rt);ft.bindFramebuffer(k.READ_FRAMEBUFFER,Bf),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,kf);for(let hn=0;hn<Ht;hn++)Te?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vn.__webglTexture,ct,Kt+hn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vn.__webglTexture,ct),gn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,Pt,Le+hn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,Pt),ct!==0?k.blitFramebuffer(jt,Jt,Nt,Xt,ae,pe,Nt,Xt,k.COLOR_BUFFER_BIT,k.NEAREST):gn?k.copyTexSubImage3D(we,Pt,ae,pe,Le+hn,jt,Jt,Nt,Xt):k.copyTexSubImage2D(we,Pt,ae,pe,jt,Jt,Nt,Xt);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gn?B.isDataTexture||B.isData3DTexture?k.texSubImage3D(we,Pt,ae,pe,Le,Nt,Xt,Ht,ve,Zt,be.data):rt.isCompressedArrayTexture?k.compressedTexSubImage3D(we,Pt,ae,pe,Le,Nt,Xt,Ht,ve,be.data):k.texSubImage3D(we,Pt,ae,pe,Le,Nt,Xt,Ht,ve,Zt,be):B.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Pt,ae,pe,Nt,Xt,ve,Zt,be.data):B.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Pt,ae,pe,be.width,be.height,ve,be.data):k.texSubImage2D(k.TEXTURE_2D,Pt,ae,pe,Nt,Xt,ve,Zt,be);k.pixelStorei(k.UNPACK_ROW_LENGTH,le),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,un),k.pixelStorei(k.UNPACK_SKIP_PIXELS,bs),k.pixelStorei(k.UNPACK_SKIP_ROWS,fn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ir),Pt===0&&rt.generateMipmaps&&k.generateMipmap(we),ft.unbindTexture()},this.initRenderTarget=function(B){ot.get(B).__webglFramebuffer===void 0&&O.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?O.setTextureCube(B,0):B.isData3DTexture?O.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?O.setTexture2DArray(B,0):O.setTexture2D(B,0),ft.unbindTexture()},this.resetState=function(){E=0,I=0,D=null,ft.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const He=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),zn=(i,t,e)=>i+(t-i)*e,jc=i=>He(i)**2*(3-2*He(i)),Ms=Math.PI/180,Gi=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function En(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Oa(i,t,e){return(n,s)=>{const r=He(n/e+(t-1)/2,0,t-1),o=He(s/e+(t-1)/2,0,t-1),a=Math.min(Math.floor(r),t-2),l=Math.min(Math.floor(o),t-2),c=l*t+a,h=r-a,u=o-l;return h+u<=1?i[c]*(1-h-u)+i[c+1]*h+i[c+t]*u:i[c+t+1]*(h+u-1)+i[c+1]*(1-u)+i[c+t]*(1-h)}}const Hs=-25;function qv(i){return i.flatMap(({name:t,p:e,w:n})=>{const s=e.findIndex(([l,c])=>Math.hypot(l-30.3,c+343.6)<.3);if(s===-1)return[];const r=t==="Busento",o=[0];for(let l=1;l<e.length;l++)o.push(o[l-1]+Gi(e[l-1],e[l]));const a=[];for(let l=1;l<e.length;l++){const c=o[l]-o[l-1],h=Math.ceil(c/3),u=Array.from({length:h},(f,d)=>(d+1)/h);if(l===1&&u.unshift(0),!r&&l===s+1){for(const f of[Hs+.55,Hs,Hs-.6,Hs-1.6])-f<c&&u.push(-f/c);u.sort((f,d)=>f-d)}for(const f of u){const d=zn(e[l-1][0],e[l][0],f),p=zn(e[l-1][1],e[l][1],f);if(Math.max(Math.abs(d),Math.abs(p))>780)continue;const v=o[s]-zn(o[l-1],o[l],f),g=225.4+(v<0?v*.006-.88*jc((Hs-v)/.6):r?13.4*(1-Math.exp(-v/174))+v*.004:9*(1-Math.exp(-v/239))+v*.0115),m=n/2+Math.sin(v/25)*.46+Math.sin(v/7)*.22+(v<0?2:0);a.push({x:d,z:p,y:g,half:m,along:v})}}return[a]})}function Yv(i,t,e){if(i.length!==301**2||t.length!==401**2)throw new Error("Dati altimetrici incompleti");const n=Float32Array.from(i,f=>f/10),s=Oa(Float32Array.from(t,f=>f/10),401,30),r=qv(e);if(r.length!==2)throw new Error("Confluenza mancante");const o=new Float32Array(n.length).fill(1/0),a=new Float32Array(n.length);for(const f of r)for(const{x:d,z:p,y:v,half:g}of f){const m=Math.round(p/5)+150,x=Math.round(d/5)+150;for(let M=Math.max(0,m-6);M<=Math.min(300,m+6);M++)for(let _=Math.max(0,x-6);_<=Math.min(300,x+6);_++){const T=M*301+_,E=Math.hypot(_*5-750-d,M*5-750-p)-g;E>=o[T]||(o[T]=E,a[T]=v)}}for(let f=0;f<n.length;f++){const d=(f%301-150)*5,p=(Math.floor(f/301)-150)*5,v=o[f];if(v<16){const m=a[f]+He(v*.52-.52,-2.4,4.2);n[f]=zn(m,n[f],jc((v-2)/14))}const g=Math.max(Math.abs(d),Math.abs(p));g>685&&(n[f]=zn(n[f],s(d,p),jc((g-685)/65)))}const l=Oa(n,301,5),c=(f,d)=>Math.max(Math.abs(f),Math.abs(d))<=750?l(f,d):s(f,d),h=Oa(a,301,5);return{ground:c,valley:s,water:r,floor:(f,d)=>Math.max(c(f,d),h(f,d))}}const yi=new Map;async function $v(i,t){async function e(s,r){const o=await i.loadAsync("./data/"+r+".webp");return o.wrapS=o.wrapT=Si,o.anisotropy=t?2:4,(s==="roof"||s==="roof-normal")&&o.repeat.set(2,2),s.endsWith("-normal")||(o.colorSpace=We),yi.set(s,o),o}const[n]=await Promise.all([e("soil","soil"),e("patina","patina"),e("roof","tiles"),e("masonry","masonry"),t?null:e("roof-normal","tiles-normal"),t?null:e("masonry-normal","masonry-normal")]);return n}const hf=(i,t)=>(i*3+t*5)%13===0,uf=(i,t)=>!hf(i,t)&&(i*5+t*3)%8<3,Kv=`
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
`,Zv={tiles:`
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
    #endif`};function On(i,t){return t==="tiles"&&yi.has("roof-normal")&&(i.normalMap=yi.get("roof-normal"),i.normalScale.set(.85,.85)),i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(e.uniforms.patina={value:yi.get("patina")}),e.fragmentShader=`uniform sampler2D patina;
`+Kv+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Zv[t])},i.customProgramCacheKey=()=>"weather-"+t,i}function ff(){const i=new Hn({vertexColors:!0,side:en,map:yi.get("masonry")??null,normalMap:yi.get("masonry-normal")??null});return i.color.setRGB(3.45,3.98,4.52),i.normalScale.set(.83,.83),On(i,"plaster")}function ys(i){if(typeof document>"u")return null;if(yi.has(i))return yi.get(i);if(i==="roof"||i==="soil")return null;const t=En(84744),e=document.createElement("canvas");e.width=e.height=i==="plaster"?1024:512;const n=e.getContext("2d"),s=(l,c,h,u,f)=>{n.fillStyle=l,n.fillRect(c,h,u,f)};if(s("#faf9f7",0,0,e.width,e.height),i==="stone"){s("#bcb7b1",0,0,512,512);for(let l=0;l<20;l++){const c=l*25.6;for(let h=-t()*40;h<512;){const u=30+t()*53,f=Math.round(204+t()*50);s("rgb("+f+","+(f-3)+","+(f-6)+")",h+.6,c+.7,u-1.2,24.3),s("#ffffff65",h+1,c+1,u-2,1.3),h+=u}}}else{const l=i==="modern",c=e.width/8;for(let h=0;h<8;h++)for(let u=0;u<8;u++){n.save(),n.translate(u*c,h*c),n.scale(c/128,c/128);const f=!l&&uf(u,h),d=l?58:38+t()*6,p=64-d/2,v=t()<(l?.22:.3),g=l?28:30,m=l?63:f?86:58+t()*6,x=(l?["#4a624f","#486860","#746252","#56544a","#576c59"]:["#5d5f4c","#6b5644","#7a6652","#5a5148","#6f6a58","#4f5b50"])[Math.floor(t()*(l?5:6))];if(l)h%3===0&&(s("#a79a9170",0,6,128,4),s("#ffffff",0,0,128,5));else{for(let M=0;M<3;M++){const _=n.createLinearGradient(0,20,0,128);_.addColorStop(0,"rgba(92,80,64,"+(.05+t()*.12)+")"),_.addColorStop(1,"rgba(92,80,64,0)"),n.fillStyle=_,n.fillRect(t()*116,g+m*t(),4+t()*16,128)}if(h%4===1&&(s("#8a7d6c55",0,5,128,3),s("#ffffff66",0,0,128,5)),hf(u,h)){n.restore();continue}}if(s("#75675e9c",p-6,g-7,d+12,m+15),s(l?"#f2eee5":t()<.55?"#d8cbb8":"#c4b39d",p-5,g-6,d+10,m+10),s("#a99a86",p-2,g-3,d+4,m+5),s("#292725",p,g,d,m),s(x,p+3,g+5,d-6,m-8),!v){const M=t(),_=n.createLinearGradient(0,g,0,g+m);_.addColorStop(0,M<.64?"#72888d":"#364046"),_.addColorStop(.55,M<.27?"#a4a8a4":"#393936"),_.addColorStop(1,M<.27?"#70706c":"#231f1c"),n.fillStyle=_,n.fillRect(p+3,g+5,d-6,m-8),M>.83&&s("#e2d9bfaa",p+4,g+7,d*.3,m-10),s("#cdc1ac",63,g+4,2,m-6),s("#c1bbad",p+2,g+24,d-4,2),s("#d5e0e62e",p+5,g+6,d/2-9,15)}if(s("#1f2020a8",p,g,d,9),s("#16141677",p,g,6,m),!l&&!v&&t()<.58)for(const M of[p-20,p+d+3]){s("#53443b66",M+2,g+3,17,m),s(x,M,g,17,m);for(let _=3;_<m-1;_+=5)s("#282c2d80",M+2,g+_,13,1.3)}if(v)for(let M=5;M<m;M+=6)s("#2e3332",p+2,g+M,d-4,1.4);s("#66584b",p-8,g+m+3,d+16,8),s("#d6c6ad",p-8,g+m,d+16,6),s("#f1e7d4",p-6,g+m,d+12,3),l&&h%2===0&&(s("#82878b",9,79,110,24),s("#edecea",7,102,114,9)),n.restore()}}const r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let l=0;l<o.length;l+=4){const c=(t()-.5)*(i==="stone"?39:19);for(let h=0;h<3;h++)o[l+h]+=c}n.putImageData(r,0,0);const a=new vl(e);return a.wrapS=a.wrapT=Si,a.colorSpace=We,a.anisotropy=4,yi.set(i,a),a}function jv(i,t){const e=i.getAttribute("position"),n=i.getAttribute("normal"),s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=e.getX(r),a=e.getY(r),l=e.getZ(r),c=Math.abs(n.getY(r))>.65;s[r*2]=(c||Math.abs(n.getX(r))<.7?o:l)/t,s[r*2+1]=(c?l:a)/t}i.setAttribute("uv",new Ve(s,2))}const qo={shrub:6,reed:7},kh=[["#46593a","#3f5233","#4f6338","#38492e","#586b3a","#4a5f3c","#5f6a3a","#2f4129"],["#2f4430","#364d34","#2a3d2c"],["#21352a","#293f2e","#1e2f26"],["#76825f","#7f8a66","#6c7a58","#868f6e"],["#76893f","#6d8238","#819547"],["#889a48","#7f9342","#92a44f"],["#52633a","#626b37","#4a5a33","#726f3f"],["#8a9450","#9b9757","#7a8847"]],Jv=[.4,.34,.09,.5,.13,.4,.8,.28],Ni=10,Jc=[];function Yo(i,t,e,n,s,r,o=1){const a=s/10,l=new Ot(kh[n][Math.floor(r()*kh[n].length)]).multiplyScalar(.82+r()*.36);return[i,t,e,n,a,a*Jv[n]*o*(.82+r()*.4),r(),l.r,l.g,l.b]}function df(i){Jc.push(...i)}const pf=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,Qv=`
attribute vec3 offset;
attribute vec4 shape;
attribute vec3 tint;
attribute float part;
varying vec4 vTree;
varying vec3 vLocal;
varying vec3 vTint;
${pf}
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
`;function Hh(i,t,e){i.onBeforeCompile=n=>{e&&(n.uniforms.foliageMask={value:e});const s=e?"varying vec2 vMaskUv; varying float vMaskPart;":"",r=e?"vMaskUv=foliageUv; vMaskPart=part;":"",o="float tv; vec3 treeP=treeLocal(position,part,shape,tv);",a="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+r;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Qv+"attribute vec2 foliageUv;"+s),e&&(n.fragmentShader="uniform sampler2D foliageMask;"+s+`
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
          ${pf}`).replace("#include <color_fragment>",`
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
          }`:""}`))},i.customProgramCacheKey=()=>(t?"d":"l")+(e?"1":"0")}function t2(i){const t=(1+Math.sqrt(5))/2,e=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<i;s++){const r=new Map,o=[],a=(l,c)=>{const h=l<c?l+"_"+c:c+"_"+l;return r.has(h)||(r.set(h,e.length),e.push(e[l].map((u,f)=>(u+e[c][f])/2))),r.get(h)};for(const[l,c,h]of n){const u=a(l,c),f=a(c,h),d=a(h,l);o.push([l,u,d],[c,f,u],[h,d,f],[u,f,d])}n=o}return{pos:e,faces:n}}const e2=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],n2={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function i2(i,t){const e=[],n=[],s=[],r=[],o=[],a=i==="near"?e2:[[0,0,0,1,0]];for(const[u,f,d,p,v]of a){const{pos:g,faces:m}=t<0?n2:t2(i==="near"?v??0:t),x=e.length/3;for(const M of g){const _=Math.hypot(...M),T=[M[0]/_,M[1]/_,M[2]/_],E=[u+T[0]*p,f+T[1]*p,d+T[2]*p],I=Math.hypot(...E)||1;e.push(...E),s.push(0,0);const D=T[0]*.55+E[0]/I*.45,y=T[1]*.55+E[1]/I*.45,S=T[2]*.55+E[2]/I*.45,N=Math.hypot(D,y,S);n.push(D/N,y/N,S/N),r.push(1)}for(const M of m)o.push(M[0]+x,M[1]+x,M[2]+x)}if(i!=="far"){const u=En(i==="near"?827:t<1?431:973),f=i==="near"?42:t<1?9:16;for(let d=0;d<f;d++){const p=u()*Math.PI*2,v=(u()-.49)*1.68,g=.86*Math.sqrt(1-v*v),m=[Math.cos(p)*g,v,Math.sin(p)*g],x=new V(...m).normalize();let M=new V().crossVectors(x,new V(0,1,0));M.lengthSq()<.01&&M.set(1,0,0),M.normalize();const _=new V().crossVectors(x,M).normalize(),T=Math.floor(u()*4),E=T%2,I=Math.floor(T/2),D=e.length/3,y=.21+u()*.1,S=.24+u()*.11;for(let N=0;N<2;N++){const R=N*Math.PI*.56+u()*.35,U=M.clone().multiplyScalar(Math.cos(R)).addScaledVector(_,Math.sin(R)),X=new V().crossVectors(x,U).addScaledVector(x,N===0?.85:-1.6).normalize(),z=new V(...m),w=[z.clone().addScaledVector(U,-y).addScaledVector(X,-S),z.clone().addScaledVector(U,y).addScaledVector(X,-S),z.clone().addScaledVector(U,y).addScaledVector(X,S),z.clone().addScaledVector(U,-y).addScaledVector(X,S)];for(const[A,P]of w.entries()){e.push(P.x,P.y,P.z),n.push(x.x,x.y,x.z),r.push(2);const L=A===1||A===2?1:0,F=A>=2?1:0;s.push((E+.02+L*.96)/2,(I+.02+F*.96)/2)}o.push(D+4*N,D+4*N+1,D+4*N+2,D+4*N,D+4*N+2,D+4*N+3)}}}const l=e.length/3,c=(u,f,d,p,v)=>{e.push(u,f,d),n.push(p,0,v),s.push(.125,.125),r.push(0)};if(i==="near"){for(const u of[0,1])for(let f=0;f<4;f++){const d=f*Math.PI/2+Math.PI/4;c(Math.cos(d),u,Math.sin(d),Math.cos(d),Math.sin(d))}for(let u=0;u<4;u++){const f=(u+1)%4;o.push(l+u,l+f,l+4+u,l+f,l+4+f,l+4+u)}}else if(i==="mid"){for(const u of[0,Math.PI/2])for(const f of[0,1])for(const d of[-1,1])c(Math.cos(u)*d,f,Math.sin(u)*d,Math.cos(u)*d,Math.sin(u)*d);for(const u of[0,4])o.push(l+u,l+u+1,l+u+3,l+u,l+u+3,l+u+2)}const h=new o0;return h.setAttribute("position",new $t(e,3)),h.setAttribute("normal",new $t(n,3)),h.setAttribute("foliageUv",new $t(s,2)),h.setAttribute("part",new $t(r,1)),h.setIndex(o),h}function za(i,t,e,n){const s=i2(i,e),r=new c0(new Float32Array(t*Ni),Ni);r.setUsage(Ed),s.setAttribute("offset",new yr(r,3,0)),s.setAttribute("shape",new yr(r,4,3)),s.setAttribute("tint",new yr(r,3,7)),s.instanceCount=0;const o=i==="far"?{FAR:1,VFAR:1}:i==="mid"&&e<1?{FAR:1}:void 0,a=new Hn,l=new ef({depthPacking:Pu,side:en});if(n)for(const h of[a,l])h.alphaTest=.31,h.side=en;if(o)for(const h of[a,l])Object.assign(h,{defines:o});Hh(a,!1,n),Hh(l,!0,n);const c=new Pe(s,a);return c.customDepthMaterial=l,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,{mesh:c,buffer:r,geometry:s,array:r.array,count:0,capacity:t}}function s2(i,t,e,n,s,r){s.wrapS=s.wrapT=Si;const o=En(6631),a=[...Jc];Jc.length=0;for(const[R,U,X]of t){const z=Math.floor(X/1e3);if(Math.abs(R+88)<12&&Math.abs(U-284)<26||n&&(z===qo.shrub||o()<(Math.max(Math.abs(R),Math.abs(U))>470?.6:.45)))continue;const w=Yo(R,e(R,U)-.1,U,z,X%1e3,o,n?1.22:1),A=w[5]*.73;r(R,U)>-1/0||r(R-A,U)>-1/0||r(R+A,U)>-1/0||r(R,U-A)>-1/0||r(R,U+A)>-1/0||a.push(w)}const l=a.length,c=new Float32Array(l*Ni);a.forEach((R,U)=>c.set(R,U*Ni));const h=n?0:230,u=n?330:480,f={near:za("near",n?1:4200,0,s),mid:za("mid",l,n?0:1,s),far:za("far",l,n?-1:0)},d=new zi;d.name="Alberi",d.userData.sets=f;for(const R of Object.values(f))d.add(R.mesh);i.add(d);const p=new jo,v=new Gt,g=new V(1/0,0,0),m=new V,x=new V,M=new V;let _=0,T=!0,E=!1;const I=Math.cos((n?3:1.4)*Math.PI/180),D=n?9:4,y=n?.05:.025;function S(R){const U=R.projectionMatrix.elements,X=U[0]+U[5]*7.3;R.getWorldDirection(m);const{x:z,y:w,z:A}=R.getWorldPosition(M);if(!T&&!E&&X===_&&m.dot(x)>I&&(z-g.x)**2+(w-g.y)**2+(A-g.z)**2<D*D)return;g.set(z,w,A),x.copy(m),_=X,p.setFromProjectionMatrix(v.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));const P=p.planes.map(L=>[L.normal.x,L.normal.y,L.normal.z,L.constant]);for(const L of Object.values(f))L.count=0;for(let L=0;L<l;L++){const F=L*Ni,H=c[F],Y=c[F+1],tt=c[F+2],at=H-z,pt=Y-w,J=tt-A,nt=Math.sqrt(at*at+pt*pt+J*J);let St=f.far;if(!T){const dt=Math.max(c[F+4],c[F+5])+3+nt*y;let ut=!0;for(let k=0;k<6;k++){const lt=P[k];if(lt[0]*H+lt[1]*(Y+c[F+4]*.5)+lt[2]*tt+lt[3]<-dt){ut=!1;break}}if(!ut)continue;St=nt<h&&f.near.count<f.near.capacity?f.near:nt<u?f.mid:f.far}const Z=St.count++*Ni,it=St.array;for(let dt=0;dt<Ni;dt++)it[Z+dt]=c[F+dt]}E=T,T=!1;for(const L of Object.values(f))L.geometry.instanceCount=L.count,L.buffer.clearUpdateRanges(),L.buffer.addUpdateRange(0,Math.max(1,L.count)*Ni),L.buffer.needsUpdate=!0}const N=i.onBeforeRender;i.onBeforeRender=function(...R){N.apply(this,R),S(R[2])}}const vo=[12236197,13287850,9733494,11564117,13736819,10383446,12826531,13550767,9799797],Vh=[12236200,12827042,14933715,13945785,11249048,9734520];function r2(i,t,e){const n=En(3557),s=[],r=[],o=[],a=[],l=[],c=new Ot,h=new Ze,u=(g,m,x,M,_)=>{s.push(...g,...m,...x,...g,...x,...M),c.setHex(_).multiplyScalar(.93+n()*.14);for(let T=0;T<6;T++)r.push(c.r,c.g,c.b)},f=g=>{u(g[0],g[1],g[8],g[9],vo[1]),u(g[1],g[4],g[5],g[7],vo[3])};for(const g of t)for(const m of[-1,1]){const x=g.at(-1).along===0,M=x?m===1:m===-1;let _;for(let T=1;T<g.length-1;T++){const{x:E,z:I,half:D,y,along:S}=g[T];if(Math.max(Math.abs(E),Math.abs(I))>560)continue;const N=g[Math.max(0,T-3)],R=g[Math.min(g.length-1,T+3)],U=Math.atan2(R.z-N.z,R.x-N.x),X=-Math.sin(U)*m,z=Math.cos(U)*m,w=(F,H)=>[E+X*F,H,I+z*F],A=F=>e(E+X*F,I+z*F),P=M&&S>-11&&S<40,L=!P&&S>-136&&S<(x?245:418)&&A(D+3)>y;if(L){const F=D+(x?3.5:4.2),H=Math.min(y+6.5,Math.max(y+2.4,A(F+3.7)+.21)),Y=[w(F-.45,y-.48),w(F,H-.38),w(F-.06,H-.38),w(F-.06,H+.27),w(F-.11,H+.27),w(F+.51,H+.27),w(F+.51,H+.11),w(F+.43,H-.44),w(F+3.65,H-.44),w(F+3.65,y-.55)];if(_){for(let at=0;at<vo.length;at++)u(_[at],_[at+1],Y[at+1],Y[at],vo[at]);const tt=[_[0],_[9],Y[9],Y[0]].map(([at,,pt])=>[at,pt]);o.push({ring:tt,top:Math.max(_[4][1],Y[4][1])})}else f(Y);_=Y}else _&&(f(_),_=void 0);if(!(P||A(D+2.6)<y-.1)){if(Math.abs(E)<285&&I<180){const F=L?5:1;for(let H=0;H<F;H++){const Y=D+.65+n()**2*1.6,tt=(H+n())/F,at=zn(E,g[T+1].x,tt)+X*Y,pt=zn(I,g[T+1].z,tt)+z*Y,J=e(at,pt);if(J<y-.56)continue;const nt=.2+n()**.85*.67;h.position.set(at,J+.02,pt),h.rotation.set(n()*.7,U+n(),n()*.8),h.scale.set(nt*1.2,nt*(.58+n()*.43),nt*.9),h.updateMatrix(),l.push(h.matrix.clone())}}if(n()<.36){const F=D+.2+n()*1.65,H=E+X*F,Y=I+z*F;for(let tt=0;tt<3;tt++){const at=H+(n()-.5)*1.4,pt=Y+(n()-.5)*1.4;a.push(Yo(at,e(at,pt)-.1,pt,qo.reed,8+Math.floor(n()*15),n))}}if(n()<(L?.22:.42)){const F=D+.9+n()*(L?2:5),H=E+X*F+n()-.5,Y=I+z*F+n()-.5;e(H,Y)>=y-.3&&a.push(Yo(H,e(H,Y)-.1,Y,qo.shrub,10+Math.floor(n()*22),n,1.1))}}}_&&f(_)}const d=new ye;d.setAttribute("position",new $t(s,3)),d.setAttribute("color",new $t(r,3)),d.computeVertexNormals(),jv(d,5.4);const p=new Pe(d,ff());p.castShadow=p.receiveShadow=!0,i.add(p),df(a);const v=new gl(new Jo(1),new Hn({flatShading:!0}),l.length);return l.forEach((g,m)=>{v.setMatrixAt(m,g),v.setColorAt(m,c.setHex(Vh[Math.floor(n()*Vh.length)]))}),v.receiveShadow=v.castShadow=!0,i.add(v),o}const je=([i,t,e],[n,s])=>i*n+t*s+e,gs=(i,t)=>Math.min(...i.map(e=>je(e,t))),Gh=(i,t)=>i[0]*t[0]+i[1]*t[1];function o2(i){let t,e=1/0;return i.forEach((n,s)=>{const r=i[(s+1)%i.length],o=Math.hypot(r[0]-n[0],r[1]-n[1]);if(o<.8)return;const a=[(r[0]-n[0])/o,(r[1]-n[1])/o],l=[-a[1],a[0]],c=i.map(d=>Gh(d,a)),h=i.map(d=>Gh(d,l)),u={u:a,v:l,u0:Math.min(...c),u1:Math.max(...c),v0:Math.min(...h),v1:Math.max(...h)},f=(u.u1-u.u0)*(u.v1-u.v0);f<e-.01&&(e=f,t=u)}),t}function wl(i,t,e,n){if(t==="flat")return{planes:[[0,0,0]],rise:0};let{u:s,v:r,u0:o,u1:a,v0:l,v1:c}=o2(i);c-l>(a-o)*(n()<.5?1:1.25)&&([s,r,o,a,l,c]=[r,s,l,c,o,a]);const h=c-l,u=(v,g,m)=>[v[0]*m,v[1]*m,-g*m],f=(v,g,m)=>[-v[0]*m,-v[1]*m,g*m];if(t==="mono"){const v=Math.min(e*.8,2.6/h);return{planes:[n()<.5?u(r,l,v):f(r,c,v)],rise:v*h}}const d=Math.min(e,3.6/(h/2)),p=[u(r,l,d),f(r,c,d)];return t==="hip"&&p.push(u(s,o,d*1.15),f(s,a,d*1.15)),{planes:p,rise:d*h/2}}function a2(i,t){const e=[];return i.forEach((n,s)=>{const r=i[(s+1)%i.length],o=t(n),a=t(r);if(o>=0&&e.push(n),o*a<0){const l=o/(o-a);e.push([n[0]+(r[0]-n[0])*l,n[1]+(r[1]-n[1])*l])}}),e}function Tl(i,t,e){const n=i.map(o=>new wt(...o)),s=t.map(o=>o.map(a=>new wt(...a))),r=[...n,...s.flat()].map(o=>[o.x,o.y]);return nn.triangulateShape(n,s).flatMap(o=>e.flatMap(a=>{let l=o.map(c=>r[c]);for(const c of e)c!==a&&l.length&&(l=a2(l,h=>je(c,h)-je(a,h)));return Array.from({length:Math.max(0,l.length-2)},(c,h)=>({plane:a,triangle:[l[0],l[h+1],l[h+2]]}))}))}function mf(i,t,e){const n=[0,1];return e.forEach((s,r)=>e.slice(r+1).forEach(o=>{const a=je(s,i)-je(o,i),l=je(s,t)-je(o,t);if(a*l>=0)return;const c=a/(a-l),h=[i[0]+(t[0]-i[0])*c,i[1]+(t[1]-i[1])*c];je(s,h)<gs(e,h)+.001&&n.push(c)})),n.sort((s,r)=>s-r)}const c2=(i,t)=>i.reduce((e,n)=>je(n,t)<je(e,t)?n:e),wi=(...i)=>i.map(t=>new Ot(t)),l2=wi("#d9ccb3","#cfc0a4","#e4dac6","#c4b8a3","#bcb3a4","#d8c598","#e6dab4","#d3b27c","#dcc3a6","#d7ab8e","#c9b79c","#e9e3d6","#b5a78f","#dfcfb4","#ad9f89","#cda78a"),h2=wi("#ead9b0","#e5c98f","#e9e4da","#dcb79a","#d9d3c8","#e3c7a8","#cf9f86","#efe3c4"),u2=wi("#cbb7a3","#bfa995","#d3c3b0","#c0a08a","#b7a596","#c9b09b","#d1baa5","#b29f8f","#c4a591","#cab4a0"),f2=wi("#cf9076","#c5836a","#d29c80"),d2=wi("#b9b1a4","#a8a49b","#c1a996","#b5a08d"),p2=wi("#4d5b48","#5d4a3b","#6b5846"),Er=new Ot("#3b3936"),m2=new Ot("#5a4334"),Wh=wi("#eee2cb","#d8c6a9","#c9b99f","#f3e8d2"),Xh=wi("#a06852","#ede1c4","#d4b87b","#6f8274","#eeeada"),g2=new Ot("#914e33"),v2=new Ot("#465664"),_2=new Ot("#c3b5a0"),Qc=new Ot("#cfc2ac"),x2=wi("#8d7a68","#77695c","#b8a88f","#6d6660");function wr(i){return i.reduce((t,[e,n],s)=>{const[r,o]=i[(s+1)%i.length];return t+e*o-r*n},0)/2}function zo(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return En(t)}function M2(i,t){return i.y??i.ring.reduce((e,[n,s])=>e+t(n,s),0)/i.ring.length}const qh=new WeakMap;function gf(i,t){const e=qh.get(i);if(e)return e;const n=zo(i.id+":roof"),s=Math.abs(wr(i.ring)),r=Iu.clamp(i.h,3.2,42),o=n(),a=(i.party?.length??0)>1,l=i.modern&&o<.42?"flat":s<62||o>.84?"mono":(a?o<.3:o<.62)?"hip":"gable",{planes:c,rise:h}=wl(i.ring,l,i.y===void 0?.27+n()*.11:.31,n),u=i.ring.map(([p,v])=>t(p,v)),f=Math.max(M2(i,t)+r-h,Math.max(...u)+2.3),d={bottom:Math.min(...u)-1.2,eave:f,top:f+h,kind:l,planes:c};return qh.set(i,d),d}function y2(i,t){return gf(i,t).top+.95}const _o=()=>({positions:[],colors:[],uv:[]});function Tr(i,[t,e,n],s,r,o){const a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=(a[1]*l[2]-a[2]*l[1])*r[0]+(a[2]*l[0]-a[0]*l[2])*r[1]+(a[0]*l[1]-a[1]*l[0])*r[2];i.positions.push(...t,...c<0?[...n,...e]:[...e,...n]);for(let h=0;h<3;h++)i.colors.push(s.r,s.g,s.b);o&&i.uv.push(...o[0],...c<0?[...o[2],...o[1]]:[...o[1],...o[2]])}function Ke(i,t,e,n,s,r,o){Tr(i,[t,e,n],r,o),Tr(i,[t,n,s],r,o)}const hs=[0,1,0],S2=[0,-1,0];function Yh(i,[t,e,n],[s,r,o],a,l){const c=Math.cos(a),h=Math.sin(a),u=(d,p,v)=>[t+d*s*c-p*o*h,e+v*r,n+d*s*h+p*o*c],f=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];f.forEach(([d,p],v)=>{const[g,m]=f[(v+1)%4],x=u((d+g)/2,(p+m)/2,0);Ke(i,u(d,p,0),u(g,m,0),u(g,m,1),u(d,p,1),l,[x[0]-t,0,x[2]-n])}),Ke(i,u(-.5,-.5,1),u(.5,-.5,1),u(.5,.5,1),u(-.5,.5,1),l,hs)}const xo=4.8;function $h([i,t],[e,n]){const s=Math.hypot(e,n);return s<.001?[i/xo,t/xo]:[(i*n-t*e)/s/xo,(i*e+t*n)/s*Math.hypot(1,s)/xo]}function b2(i,t,e){const n=(Math.sign(wr(i))||1)*(t?-1:1);return i.map((s,r)=>{const o=i[(r+1)%i.length],a=Math.hypot(o[0]-s[0],o[1]-s[1])||1;return{a:s,b:o,normal:[(o[1]-s[1])/a*n,-(o[0]-s[0])/a*n],shared:!t&&e.includes(r)}})}function E2(i,t,e,n,s,r,o){const a=n-r/e,l=n+r/e,c=.78,h=(f,d,p,v,g)=>Ke(i,t(f,p,c),t(d,p,c),t(d,v,c),t(f,v,c),g,o);Ke(i,t(a,s,.02),t(l,s,.02),t(l,s,c),t(a,s,c),Qc,hs),h(a,l,s-.13,s,Qc),h(a,l,s+.86,s+.93,Er);for(const f of[a,l])Ke(i,t(f,s+.86,0),t(f,s+.86,c),t(f,s+.93,c),t(f,s+.93,0),Er,[(f===l?1:-1)*-o[2],0,(f===l?1:-1)*o[0]]);const u=Math.max(3,Math.round(r*2/.42));for(let f=0;f<=u;f++){const d=a+(l-a)*f/u;h(d-.018/e,d+.018/e,s,s+.88,Er)}}function w2(i,t,e,n=!1){const s=new Map;for(const c of t){if(c.ring.length<3||Math.abs(wr(c.ring))<3||c.h<2)continue;const h=zo(c.id),u=c.y===void 0?h:zo(c.id.split(":")[0]),[f,d]=c.ring[0],p=Math.floor(f/250)+10*Math.floor(d/250);s.has(p)||s.set(p,{walls:_o(),roofs:_o(),eaves:_o(),details:_o()});const{walls:v,roofs:g,eaves:m,details:x}=s.get(p),{bottom:M,eave:_,kind:T,planes:E}=gf(c,e),I=c.holes??[],D=Math.abs(f)<(n?195:378)&&Math.abs(d)<495,y=H=>H[Math.floor(u()*H.length)].clone(),S=y(c.modern||u()<.13?h2:l2).multiplyScalar(.93+u()*.12),N=y(T==="flat"?d2:u()<(c.modern?.4:.1)?f2:u2).multiplyScalar(.93+u()*.12),R=S.clone().lerp(_2,.72),U=y(x2),X=y(p2),z=3.15+u()*.35,w=T==="flat"?.8:0,A=Math.floor(h()*8),P=N.clone().lerp(g2,.62),L=Tl(c.ring,I,E);for(const{plane:H,triangle:Y}of L){const tt=Y.map(at=>[at[0],_+je(H,at),at[1]]);Tr(g,tt,N,hs,Y.map(at=>$h(at,H)));for(let at=0;at<E.indexOf(H);at++){const pt=k=>Math.abs(je(E[at],k)-je(H,k))<1e-4,J=Y.filter(pt);if(J.length!==2)continue;const[nt,St]=J,Z=St[0]-nt[0],it=St[1]-nt[1],dt=Math.hypot(Z,it);if(dt<1.6)continue;const ut=([k,lt],st)=>{const ht=[k-it/dt*st,lt+Z/dt*st];return[ht[0],_+gs(E,ht)+(st?.022:.115),ht[1]]};for(const k of[-.135,.135])Ke(x,ut(nt,0),ut(St,0),ut(St,k),ut(nt,k),P,hs)}}const F=zo(c.id+":fixtures");if(T!=="flat"&&D&&F()<.37)for(const{plane:H,triangle:[Y,tt,at]}of L){const pt=Gi(Y,tt),J=Gi(tt,at),nt=Gi(at,Y),St=pt+J+nt;if(!(Math.abs((tt[0]-Y[0])*(at[1]-Y[1])-(tt[1]-Y[1])*(at[0]-Y[0]))/St>.89))continue;const it=ft=>(Y[ft]*J+tt[ft]*nt+at[ft]*pt)/St,dt=it(0),ut=it(1),k=Math.atan2(H[1],H[0]),lt=Math.cos(k),st=Math.sin(k),ht=(ft,q,ot,O)=>{const G=(et,C)=>{const b=[dt+lt*C-st*et,ut+st*C+lt*et];return[b[0],_+je(H,b)+ot,b[1]]};Ke(x,G(-ft,-q),G(ft,-q),G(ft,q),G(-ft,q),O,hs)};ht(.51,.66,.055,Er),ht(.44,.59,.085,v2),ht(.026,.59,.106,Er);break}for(const[H,Y]of[[c.ring,!1],...I.map(tt=>[tt,!0])]){const tt=b2(H,Y,c.party??[]);tt.forEach(({a:at,b:pt,normal:J,shared:nt},St)=>{const Z=Math.hypot(pt[0]-at[0],pt[1]-at[1]);if(Z<.02)return;const it=[J[0],0,J[1]],dt=G=>[at[0]+(pt[0]-at[0])*G,at[1]+(pt[1]-at[1])*G],ut=(G,et,C=0)=>{const[b,W]=dt(G);return[b+J[0]*C,et,W+J[1]*C]},k=mf(at,pt,E),lt=k.map(G=>_+gs(E,dt(G))+w),st=Math.min(...lt),ht=nt||Z<2;for(let G=1;G<k.length;G++)Math.max(lt[G-1],lt[G])<st+.02||Ke(x,ut(k[G-1],st),ut(k[G],st),ut(k[G],lt[G]),ut(k[G-1],lt[G-1]),nt?R:S,it);if(ht)Ke(x,ut(0,M),ut(1,M),ut(1,st),ut(0,st),nt?R:S,it);else{const G=Math.max(1,Math.round(Z/(c.modern?3.9:3.3))),et=Math.floor(h()*8),C=Math.min(e(...at),e(...pt),e(...dt(.5)))-1.2,b=(K,Q)=>[(et+K*G)/8,1-(A+(st-w-Q)/z)/8],W=[[0,C],[1,C],[1,st],[0,st]];for(const K of[[0,1,2],[0,2,3]]){Tr(v,K.map(Q=>ut(...W[Q])),S,it,K.map(Q=>b(...W[Q])));for(let Q=1;Q<=3;Q++)if(v.positions.at(-3*Q+1)<st-.01)for(let $=1;$<=3;$++)v.colors[v.colors.length-3*Q+3-$]*=.76}if(D&&!Y){const K=(Math.floor(h()*G)+.5)/G,Q=Math.min(.75,Z/G*.3)/Z,$=e(...dt(K))-.3,mt=Q+.14/Z;if(Ke(x,ut(K-mt,$,.04),ut(K+mt,$,.04),ut(K+mt,$+2.91,.04),ut(K-mt,$+2.91,.04),Qc,it),Ke(x,ut(K-Q,$,.08),ut(K+Q,$,.08),ut(K+Q,$+2.75,.08),ut(K-Q,$+2.75,.08),h()<.5?m2:X,it),Z>2.6)for(let gt=0;gt<9;gt++){const Mt=st-w-(gt+1)*z+z*.1;if(Mt<$+2.9)break;for(let Et=0;Et<G;Et++){if(!uf((et+Et)%8,(A+gt)%8)||h()<.22)continue;const xt=(Et+.5)/G,Tt=Math.min(.59,Z/G*.22)/Z,kt=Mt+.14,It=Mt+z*.67;if(h()<.72){const yt=Wh[Math.floor(u()*Wh.length)].clone().multiplyScalar(.92+u()*.12);Ke(x,ut(xt-Tt-.035/Z,It,.06),ut(xt+Tt+.035/Z,It,.06),ut(xt+Tt+.035/Z,It+.075,.06),ut(xt-Tt-.035/Z,It+.075,.06),yt,it),Ke(x,ut(xt-Tt-.05/Z,kt-.035,.13),ut(xt+Tt+.05/Z,kt-.035,.13),ut(xt+Tt+.05/Z,kt+.04,.13),ut(xt-Tt-.05/Z,kt+.04,.13),yt,it)}if(E2(x,ut,Z,(Et+.5)/G,Mt,Math.min(.95,Z/G*.42),it),F()<.13){const yt=Xh[Math.floor(F()*Xh.length)],Ft=xt-Tt*1.48,j=xt+Tt*1.48,At=ut(Ft,It-.33,.96),Lt=ut(j,It-.33,.96);Ke(x,ut(Ft,It+.21),ut(j,It+.21),Lt,At,yt,hs),Ke(x,At,Lt,ut(j,It-.48,.96),ut(Ft,It-.48,.96),yt,it)}}}h()<.35&&Ke(x,ut(.12/Z,C,.1),ut(.24/Z,C,.1),ut(.24/Z,st,.1),ut(.12/Z,st,.1),U,it)}}if(nt||T==="flat")return;const ft=Y?.25:.42,q=(G,et)=>{const C=1+J[0]*et.normal[0]+J[1]*et.normal[1],b=et.shared||C<.45?[J[0],J[1]]:[(J[0]+et.normal[0])/C,(J[1]+et.normal[1])/C];return[G[0]+b[0]*ft,G[1]+b[1]*ft]},ot=k.map(dt),O=ot.map(([G,et])=>[G+J[0]*ft,et+J[1]*ft]);O[0]=q(at,tt[(St+tt.length-1)%tt.length]),O[O.length-1]=q(pt,tt[(St+1)%tt.length]);for(let G=1;G<k.length;G++){const et=c2(E,dt((k[G-1]+k[G])/2)),C=.03,b=(K,Q=0)=>[K[0],_+je(et,K)+C-Q,K[1]],W=[ot[G-1],ot[G],O[G],O[G-1]];for(const K of[[0,1,2],[0,2,3]])Tr(m,K.map(Q=>b(W[Q])),N,hs,K.map(Q=>$h(W[Q],et)));Ke(x,b(O[G-1]),b(O[G]),b(O[G],.17),b(O[G-1],.17),U,it),Ke(x,b(O[G-1],.17),b(O[G],.17),b(ot[G],.17),b(ot[G-1],.17),U,S2)}})}if(T!=="flat"&&Math.abs(wr(c.ring))>55&&h()<.5){const H=L.find(({triangle:pt})=>Math.abs(wr(pt))>6);if(!H)continue;const Y=H.triangle.reduce((pt,J)=>pt+J[0],0)/3,tt=H.triangle.reduce((pt,J)=>pt+J[1],0)/3,at=gs(E,[Y,tt]);if(at>.5){const pt=Math.atan2(E[0][1],E[0][0]);Yh(x,[Y,_+at-.3,tt],[.55,1.05,.42],pt,S),Yh(x,[Y,_+at+.75,tt],[.7,.12,.56],pt,N)}}}const r=(c,h)=>On(new Hn({vertexColors:!0,side:en,map:c}),h),o=r(ys("plaster"),"plaster"),a=r(ys("roof"),"tiles"),l=r(null,"plaster");for(const{walls:c,roofs:h,eaves:u,details:f}of s.values()){const d=h.positions.length/3;for(const p of["positions","colors","uv"])for(const v of u[p])h[p].push(v);for(const[p,v,g]of[["Facciate",c,o],["Tetti",h,a],["Dettagli",f,l]]){if(!v.positions.length)continue;const m=new ye;m.setAttribute("position",new $t(v.positions,3)),m.setAttribute("color",new $t(v.colors,3)),v.uv.length&&m.setAttribute("uv",new $t(v.uv,2)),m.computeVertexNormals(),p==="Tetti"&&(m.userData.covered=d);const x=new Pe(m,g);x.name=p,x.castShadow=!0,x.receiveShadow=!0,i.add(x)}}}const T2=()=>({positions:[],colors:[],indices:[]});function Dn(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function vi(i,t,e){const n=Dn(i,t[0],e),s=Dn(i,t[1],e),r=Dn(i,t[2],e),o=Dn(i,t[3],e);i.indices.push(n,s,o,s,r,o)}function Ln(i,t,e,n,s,r){const o=new V(...t),l=new V(...e).sub(o),c=l.length();if(c<.001)return;l.normalize();let h=new V(-l.z,0,l.x);h.lengthSq()<1e-8&&h.set(0,0,1),h.normalize();const u=h.clone().cross(l).normalize(),f=o.addScaledVector(l,c*.5),d=l.multiplyScalar(c*.5),p=u.multiplyScalar(s*.5),v=h.multiplyScalar(n*.5),g=[];for(const[x,M,_]of[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])g.push([f.x+x*d.x+M*p.x+_*v.x,f.y+x*d.y+M*p.y+_*v.y,f.z+x*d.z+M*p.z+_*v.z]);const m=i.positions.length/3;for(const x of g)Dn(i,x,r);for(const x of[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){const[M,_,T,E]=x.map(I=>m+I);i.indices.push(M,_,E,_,T,E)}}function A2(i){const t=new ye;return t.setAttribute("position",new $t(i.positions,3)),t.setAttribute("color",new $t(i.colors,3)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Ar(i){const t=[0];for(let n=1;n<i.length;n++)t.push(t[n-1]+Gi(i[n-1],i[n]));const e=t.at(-1)??0;return{length:e,at(n,s=0){n=Math.max(0,Math.min(e,n));let r=1;for(;r<t.length-1&&t[r]<n;)r++;const o=Math.max(1,r),a=i[o-1],l=i[o],c=Math.max(.001,t[o]-t[o-1]),h=(n-t[o-1])/c,u=(l[0]-a[0])/c,f=(l[1]-a[1])/c;return{x:a[0]+(l[0]-a[0])*h-f*s,z:a[1]+(l[1]-a[1])*h+u*s,tx:u,tz:f}}}}function vf(i,t,e,n=0){const s=Array.from({length:21},(l,c)=>c/20-.5),r=l=>Math.max(...s.map(c=>{const h=i.at(l,c*n);return t(h.x,h.z)})),o=r(0)+.3,a=r(i.length)+.3;return l=>Math.max(o+(a-o)*l/i.length,r(l)+.3)}function re(i,t,e,n){const s=i.at(t,e);return[s.x,n,s.z]}function _f(i,t,e,n,s,r,o=.68){const a=vf(t,e,n,s),l=Math.ceil(t.length/1);for(let c=0;c<l;c++){const h=t.length*c/l,u=t.length*(c+1)/l,f=re(t,h,-s/2,a(h)),d=re(t,h,s/2,a(h)),p=re(t,u,-s/2,a(u)),v=re(t,u,s/2,a(u)),g=[f[0],f[1]-o,f[2]],m=[d[0],d[1]-o,d[2]],x=[p[0],p[1]-o,p[2]],M=[v[0],v[1]-o,v[2]];vi(i,[f,d,v,p],r),vi(i,[f,p,x,g],r),vi(i,[v,d,m,M],r),vi(i,[g,x,M,m],r)}return a}function xf(i,t,e,n,s,r,o,a,l=16){const c=t.at(e),h=[],u=[];let f=0;for(let m=0;m<l;m++){const x=2*Math.PI*m/l,M=Math.cos(x)*r,_=Math.sin(x)*o,T=c.x+c.tx*M-c.tz*_,E=c.z+c.tz*M+c.tx*_,I=n(T,E);h.push([T,I,E]),u.push([T,s,E]),f+=I}f/=l,s=Math.max(s,...h.map(m=>m[1]))+.12;const d=[c.x,f,c.z],p=[c.x,s,c.z],v=a.clone().multiplyScalar(1.055),g=a.clone().multiplyScalar(.9);for(let m=0;m<l;m++){const x=(m+1)%l,M=m%3===0?v:m%4===0?g:a;vi(i,[h[m],h[x],u[x],u[m]],M);const _=Dn(i,d,a),T=Dn(i,h[m],a),E=Dn(i,h[x],a);i.indices.push(_,T,E);const I=Dn(i,p,v),D=Dn(i,u[m],v),y=Dn(i,u[x],v);i.indices.push(I,y,D)}return s}function R2(i,t){const e=Math.max(2,Math.ceil(i.length/5)),n=[],s=[];for(let r=0;r<=e;r++){const o=i.at(i.length*r/e,-t);n.push([o.x,o.z]);const a=i.at(i.length*r/e,t);s.push([a.x,a.z])}return[...n,...s.reverse()]}function Mf(i,t,e,n,s,r){let o=-1/0;const a=vf(i,t,e,n),l=Math.ceil(i.length/.5);for(let c=0;c<=l;c++)o=Math.max(o,a(i.length*c/l));return{ring:R2(i,s/2+.65),top:o+r}}function C2(i,t,e,n){const s=Ar(t),r=Math.max(4.1,e+1),o=_f(i,s,n,t,r,new Ot("#66584b")),a=new Ot("#b5b0a6"),l=new Ot("#7b5442"),c=[new Ot("#8d7263"),new Ot("#a09283"),new Ot("#774f3e")],h=new Ot("#645142"),u=new Ot("#3f4444"),f=new Ot("#aaa69a"),d=r/2-.18,p=s.length;for(let _=0;_<p;_+=.72){const T=o(_)+.13;Ln(i,re(s,_,-d,T),re(s,_,d,T),.14,.12,h)}for(const _ of[-.71,.71])Ln(i,re(s,0,_,o(0)+.23),re(s,p,_,o(p)+.23),.12,.22,u);const v=Math.round(p/1.7),g=p/v,m=2.2,x=-.62,M=1.72;for(const _ of[-m,m])for(let T=0;T<=v;T++){const E=T*g,I=E+g,D=o(E),y=o(I);(T%5===0||T===v)&&Ln(i,re(s,E,_,D+x),re(s,E,_,D+M),.2,.3,a),T!==v&&(Ln(i,re(s,E,_,D+x),re(s,I,_,y+x),.32,.26,l),Ln(i,re(s,E,_,D+M),re(s,I,_,y+M),.34,.36,a),Ln(i,re(s,E,_,D+x),re(s,I,_,y+M),.08,.15,c[T%3]),Ln(i,re(s,E,_,D+M),re(s,I,_,y+x),.08,.15,c[(T+1)%3]))}for(const _ of[s.length/3,2*s.length/3]){const T=o(_)-.58;xf(i,s,_,n,T,3,2.25,f,20),Ln(i,re(s,_,-2.35,T+.03),re(s,_,2.35,T+.03),4.8,.32,new Ot("#969187"))}return Mf(s,n,t,r,r,M+.4)}function Kh(i,t,e,n,s){const r=Ar(t),o=_f(i,r,n,t,e,new Ot("#9c988e")),a=new Ot("#b9b1a2"),l=new Ot("#cec4b3"),c=new Ot("#918a7f"),h=.68,u=e*.48,f=[];for(let d=0;d<=s;d++){const p=r.length*d/s;if(d===0||d===s)f.push(o(p)-.78);else{const v=xf(i,r,p,n,o(p)-1,Math.min(3.1,r.length/s*.13),e*.38+.25,a,18);f.push(v-.82)}}for(let d=0;d<s;d++){const p=r.length*d/s,v=r.length*(d+1)/s,g=Math.ceil((v-p)/1.9),m=f[d],x=f[d+1];let _=Math.min(3.7,(v-p)*.12);for(const I of[.2,.35,.5,.65,.8]){const D=p+(v-p)*I,y=m+(x-m)*I,S=Math.sin(Math.PI*I);_=Math.min(_,(o(D)-1.15-y)/S)}_=Math.max(.35,_);const T=I=>m+(x-m)*(I-p)/(v-p)+_*Math.sin(Math.PI*(I-p)/(v-p)),E=I=>T(I)+1;for(let I=0;I<g;I++){const D=p+(v-p)*I/g,y=p+(v-p)*(I+1)/g;for(const P of[-1,1]){const L=P*u,F=re(r,D,L,T(D)),H=re(r,y,L,T(y)),Y=re(r,D,L,E(D)),tt=re(r,y,L,E(y)),at=re(r,D,L,o(D)-h),pt=re(r,y,L,o(y)-h);vi(i,[F,H,tt,Y],I%4===0?l:a),o(D)-h>E(D)+.03&&o(y)-h>E(y)+.03&&vi(i,[Y,tt,pt,at],I%3===0?c:a)}const S=re(r,D,-u,E(D)),N=re(r,D,u,E(D)),R=re(r,y,-u,E(y)),U=re(r,y,u,E(y)),X=re(r,D,-u,T(D)),z=re(r,D,u,T(D)),w=re(r,y,-u,T(y)),A=re(r,y,u,T(y));vi(i,[S,N,U,R],l),vi(i,[w,A,z,X],c)}}for(const d of[-1,1]){const p=d*(e/2-.22),v=g=>o(g)+.72;Ln(i,re(r,0,p,o(0)+.24),re(r,r.length,p,o(r.length)+.24),.45,.42,c),Ln(i,re(r,0,p,v(0)),re(r,r.length,p,v(r.length)),.34,.32,l);for(let g=0;g<=r.length;g+=3.8){const m=o(g);Ln(i,re(r,g,p,m+.32),re(r,g,p,m+.72),.3,.55,a)}}return Mf(r,n,t,e,e,1.35)}function P2(i,t,e,n,s,r,o){const a=e[0],l=e[e.length-1],c=Gi(a,l);if(c<3)return;const h=s==="narrow_gauge"||s==="rail",u=(l[0]-a[0])/c,f=(l[1]-a[1])/c,d=(y,S)=>[a[0]+y*u-S*f,a[1]+y*f+S*u];let p=Math.max(o(...a),o(...l))+.35;for(let y=1;y<c;y+=1.8)for(const S of[-1,0,1])p=Math.max(p,o(...d(y,S*n*.5))+.28);const v=Math.max(1,Math.round(c/29)),g=c/v,m=(y,S,N)=>{const[R,U]=d(y,S);return[R,p+N,U]};function x(y,S,N,R,U){const X=new V(...y),z=new V(...S),w=z.clone().sub(X),A=w.length();if(A<.001)return;w.normalize();const P=Math.abs(w.y)>.999?new V(0,0,1):w.clone().cross(new V(0,1,0)).normalize(),L=P.clone().cross(w),F=new Gt().makeBasis(w.multiplyScalar(A),L.multiplyScalar(R),P.multiplyScalar(N));F.setPosition(X.lerp(z,.5)),i.push([F,U])}const M=(y,S,N,R,U,X,z)=>x(m(y,N,R),m(S,N,R),U,X,z),_=(y,S,N,R,U,X,z)=>M(y-X/2,y+X/2,S,(N+R)/2,U,R-N,z),T=10260609,E=12891293,I=5261890,D=8932145;M(0,c,0,-.55,n,1.05,h?I:T),M(0,c,0,0,n-.2,.09,h?6311488:8486521);for(let y=0;y<=v;y++){const S=y*g,N=Math.min(o(...d(S,0)),o(...d(S,-n*.5)),o(...d(S,n*.5)))-p-3;if(_(S,0,N,-.9,n*.87,2,T),_(S,0,-1.7,-.85,n+1,3.3,E),!(y===v||h||g<13))for(const R of[-1,1])for(let U=0;U<12;U++){const X=z=>m(S+g*z/12,R*n*.385,-1.15-3*(2*z/12-1)**2);x(X(U),X(U+1),1.1,.94,E)}}for(const y of[-1,1])if(h)M(0,c,y*.475,.17,.1,.17,3156518),M(0,c,y*n*.47,.49,.11,.15,D);else{const S=y*(n/2-.16),N=n>6?1.18:.43;M(0,c,y*(n-N)/2,.115,N,.23,E),M(0,c,y*n/2,-.55,.25,.49,E);for(const R of[.65,1.21])M(0,c,S,R,.1,.1,I);for(let R=0;R<c;R+=2.2)_(R,S,.2,1.26,.105,.115,I);if(n>7)for(let R=6;R<c-3;R+=20)_(R,S,.18,4.8,.135,.145,I),_(R,S,.19,1.14,.28,.28,I),x(m(R,S,4.74),m(R,S-y*.8,5.15),.13,.14,I),_(R,S-y*.81,4.93,5.19,.51,.5,16245943),_(R,S-y*.81,5.19,5.28,.6,.55,I)}if(h)for(let y=.5;y<c;y+=.9)x(m(y,-.9,.09),m(y,.9,.09),.2,.11,10255711);else if(n>=7)for(let y=2;y<c-3;y+=6)M(y,y+3,0,.056,.14,.026,15194296);for(const y of[-1,1]){const S=y<0?0:c,N=Math.min(28,Math.max(3,(p-(y<0?o(...a):o(...l)))*2.3)),[R,U]=d(S+y*N,0),X=o(R,U)-p;x(m(S,0,-.37),m(S+y*N,0,X-.33),n,.76,h?I:9538434),t.push({ring:[d(S,-n/2),d(S,n/2),d(S+y*N,n/2),d(S+y*N,-n/2)],top:p+Math.max(0,X)})}t.push({ring:[d(0,-n/2-.5),d(0,n/2+.5),d(c,n/2+.5),d(c,-n/2-.5)],top:p+1.28})}function L2(i,t,e){const n=[],s=[],r=T2();for(const{p:o,w:a,kind:l,id:c}of t)if(!(o.length<2))if(c===112628063){if(Ar(o).length<3)continue;s.push(C2(r,o,a,e))}else if(c===36913600){if(Ar(o).length<3)continue;s.push(Kh(r,o,a,e,4))}else if(c===120661967){if(Ar(o).length<3)continue;s.push(Kh(r,o,a,e,2))}else P2(n,s,o,a,l,c,e);if(r.indices.length){const o=new Pe(A2(r),On(new Hn({vertexColors:!0,side:en}),"plaster"));o.castShadow=o.receiveShadow=!0,i.add(o)}if(n.length){const o=new gl(new Re,new Hn,n.length),a=new Ot;n.forEach(([l,c],h)=>{o.setMatrixAt(h,l),o.setColorAt(h,a.setHex(c))}),o.castShadow=o.receiveShadow=!0,i.add(o)}return s}const I2=()=>({positions:[],colors:[],indices:[],uv:[]});function D2(i){let t=(i^2654435769)>>>0;return()=>(t=Math.imul(t^t>>>16,569420461),t=Math.imul(t^t>>>15,1935289751),t^=t>>>15,(t>>>0)/4294967296)}function U2(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return Math.abs(t)*.5}function mr(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function N2(i,t,e){const n=mr(i,t[0],e),s=mr(i,t[1],e),r=mr(i,t[2],e),o=mr(i,t[3],e);i.indices.push(n,s,o,s,r,o)}const Zh=["#ebe6dc","#e2dbcd","#f0ece4","#d9d3c7","#efe6d2","#d6d5d0","#e6cfae","#e3c39a","#dfb9a0","#eadcc6","#cfcac0","#f3efe8","#d9c2a0","#ead6a8","#cf9f82","#e4ddd0","#dedbd4","#c9b7a2"].map(i=>new Ot(i)),F2=["#b9b7b1","#c9c7c1","#d8d6d0","#c4bcae","#aaa9a5","#dcdad6","#cfc6b8"].map(i=>new Ot(i)),O2=["#b8755a","#c08469","#a96c55","#c79378","#b98a73"].map(i=>new Ot(i));function z2(i,t,e,n,s){const r=t.map(([p,v])=>n(p,v));if(r.some(p=>!Number.isFinite(p)))return;const o=Math.max(4,Math.min(38,e)),a=r.reduce((p,v)=>p+v,0)/r.length+o,l=Zh[Math.floor(s()*Zh.length)].clone().multiplyScalar(.94+s()*.12),c=s()<(e<14?.62:.3)?O2:F2,h=c[Math.floor(s()*c.length)].clone().multiplyScalar(.63+s()*.32),u=Math.min(...r)-1.4;for(let p=0;p<t.length;p++){const v=t[p],g=t[(p+1)%t.length],m=g[0]-v[0],x=g[1]-v[1],M=Math.hypot(m,x);if(M<.2)continue;N2(i,[[v[0],u,v[1]],[g[0],u,g[1]],[g[0],a,g[1]],[v[0],a,v[1]]],l);for(let E=i.colors.length-12;E<i.colors.length-6;E++)i.colors[E]*=.52;const _=M>2?Math.max(1,Math.round(M/3.5))/8:0,T=Math.max(1,Math.round((a-u)/3.35))/8;i.uv.push(0,0,_,0,_,T,0,T)}const f=t.map(([p,v])=>new wt(p,v)),d=i.positions.length/3;for(const[p,v]of t)mr(i,[p,a,v],h),i.uv.push(0,0);for(const p of nn.triangulateShape(f,[]))i.indices.push(d+p[0],d+p[1],d+p[2])}function B2(i){const t=new ye;return t.setAttribute("position",new $t(i.positions,3)),t.setAttribute("color",new $t(i.colors,3)),t.setAttribute("uv",new $t(i.uv,2)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function k2(i,t,e){const n=new Map;for(let r=0;r<t.length;r++){const[o,a]=t[r];if(o.length<3||!Number.isFinite(a)||a<3)continue;const l=o.length>3&&o[0][0]===o.at(-1)[0]&&o[0][1]===o.at(-1)[1]?o.slice(0,-1):o;if(l.length<3||U2(l)<4)continue;const c=l.reduce((d,p)=>d+p[0],0)/l.length,h=l.reduce((d,p)=>d+p[1],0)/l.length;if(Math.hypot(c,h)>3200)continue;const u=`${Math.floor(c/1e3)},${Math.floor(h/1e3)}`;let f=n.get(u);f||n.set(u,f=I2()),z2(f,l,a,e,D2(r+1))}const s=On(new Hn({vertexColors:!0,map:ys("modern"),side:en}),"plaster");for(const r of n.values()){if(!r.indices.length)continue;const o=new Pe(B2(r),s);o.castShadow=!1,o.receiveShadow=!0,i.add(o)}}const Ba=47.86*Ms,jh=246*Ms,gr=new V(Math.sin(jh)*Math.cos(Ba),Math.sin(Ba),-Math.cos(jh)*Math.cos(Ba));function H2(i,t,e){const n=new r0(16772046,3.98);n.target.position.set(0,276,0),n.position.copy(n.target.position).addScaledVector(gr,1100),n.castShadow=!0;const s=t?1536:4096;n.shadow.mapSize.set(s,s),Object.assign(n.shadow.camera,{near:40,far:2200,left:-685,right:685,top:650,bottom:-650}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=t?.38:.19,n.shadow.bias=-47e-6,i.add(n,n.target,new n0(12836605,15912109,1.19)),e.wrapS=Si,e.colorSpace=We;const r=.59509+.5-Math.atan2(gr.z,gr.x)/(2*Math.PI),o=new Pe(new Vi(9400,96,48),new ti({side:ln,depthWrite:!1,uniforms:{clouds:{value:e},offset:{value:r},sun:{value:gr}},vertexShader:`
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
      }`}));return o.renderOrder=-5,o.frustumCulled=!1,i.add(o),o}const V2=`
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
`;function G2(i,t,e,n,s){const r=!n&&i.extensions.has("EXT_color_buffer_float"),o=i.getContext(),a=o.getInternalformatParameter(o.RENDERBUFFER,r?o.RGBA16F:o.SRGB8_ALPHA8,o.SAMPLES),l=new Xi(1,1,{type:r?Js:Bn,colorSpace:r?_s:We,depthTexture:new _l(1,1),samples:n?0:Math.max(0,...a.filter(p=>p<=4))}),c=new wt,h=new wt,u=new ti({depthWrite:!1,depthTest:!1,uniforms:{frame:{value:l.texture},depths:{value:l.depthTexture},clip:{value:new wt(e.near,e.far)},pixel:{value:c},inverseLens:{value:h},viewToWorld:{value:e.matrixWorld},sun:{value:gr},seconds:s},defines:n?{TAPS:6}:{TAPS:24,REFLECTIONS:1},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:V2}),f=new Pe(new Vr(2,2),u);f.frustumCulled=!1;const d=new ml;return i.info.autoReset=!1,()=>{i.getDrawingBufferSize(c),l.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const p=e.projectionMatrix.elements;h.set(1/p[0],1/p[5]),i.info.reset(),i.setRenderTarget(l),i.render(t,e),i.setRenderTarget(null),i.render(f,d)}}const W2=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),_i=90,Ii=[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]];function Bo(i){const t=He(i,0,_i);let e=0;for(;e<Ii.length-2&&t>Ii[e+1][0];)e++;const n=Ii[Math.max(e-1,0)],s=Ii[e],r=Ii[e+1],o=Ii[Math.min(e+2,Ii.length-1)],a=r[0]-s[0],l=(t-s[0])/a,c=h=>{const u=e===0?0:a*(r[h]-n[h])/(r[0]-n[0]),f=e===Ii.length-2?0:a*(o[h]-s[h])/(o[0]-s[0]);return zn(s[h],r[h],l*l*(3-2*l))+u*l*(1-l)**2-f*l*l*(1-l)};return{x:c(1),y:c(2),z:c(3),heading:c(4),pitch:c(5)}}function Jh(i,t,e,n){let s=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){const[a,l]=e[o],[c,h]=e[r];l>t!=h>t&&i<(c-a)*(t-l)/(h-l)+a&&(s=!s);const u=c-a,f=h-l,d=He(((i-a)*u+(t-l)*f)/(u*u+f*f||1));if((i-a-d*u)**2+(t-l-d*f)**2<n**2)return n>0}return s}function yf(i){const t=new Map,e=n=>Math.floor(n/32);for(const n of i){const s=n.ring.map(o=>o[0]),r=n.ring.map(o=>o[1]);for(let o=e(Math.min(...s)-2);o<=e(Math.max(...s)+2);o++)for(let a=e(Math.min(...r)-2);a<=e(Math.max(...r)+2);a++){const l=o+128*a;t.has(l)||t.set(l,[]),t.get(l).push(n)}}return(n,s)=>{let r=-1/0;const o=t.get(e(n)+128*e(s));if(o)for(const{ring:a,top:l,holes:c}of o)l>r&&Jh(n,s,a,1.3)&&!c?.some(h=>Jh(n,s,h,-1.3))&&(r=l);return r}}class X2{pose=Bo(0);speed=0;elapsed=null;completed=!1;warning="";vx=0;vy=0;vz=0;floor;obstacle;constructor(t,e){this.floor=t,this.obstacle=yf(e)}reset(t=0){this.pose=typeof t=="number"?Bo(t):{...t};const e=this.pose;e.y=Math.max(e.y,this.floor(e.x,e.z)+3,this.obstacle(e.x,e.z)+2),this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}look(t,e){this.elapsed=null,this.pose.heading+=t,this.pose.pitch=He(this.pose.pitch+e,-88,75)}step(t,e){if(this.warning="",this.completed=!1,(e.forward||e.right||e.climb||e.turn||e.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(_i,this.elapsed+t);const u=Bo(this.elapsed);u.y=Math.max(u.y,this.floor(u.x,u.z)+3,this.obstacle(u.x,u.z)+2),this.speed=Math.hypot(u.x-this.pose.x,u.z-this.pose.z,u.y-this.pose.y)/t,this.pose=u,this.elapsed>=_i&&(this.completed=!0,this.elapsed=null);return}this.look(e.turn*t*78,e.tilt*t*57);const n=this.pose,s=n.heading*Ms,r=(e.boost?35:18)/Math.max(1,Math.hypot(e.forward,e.right)),o=r*(e.forward*Math.sin(s)+e.right*Math.cos(s)),a=r*(-e.forward*Math.cos(s)+e.right*Math.sin(s)),l=1-Math.exp(-t*5.6);this.vx=zn(this.vx,o,l),this.vz=zn(this.vz,a,l),this.vy=zn(this.vy,e.climb*(e.boost?21:11),l);const c=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),h=t/c;for(let u=0;u<c;u++){let f=n.x+this.vx*h,d=n.z+this.vz*h;Math.abs(f)>500&&(this.warning="Limite dell’area di volo",this.vx=0),Math.abs(d)>500&&(this.warning="Limite dell’area di volo",this.vz=0),f=He(f,-500,500),d=He(d,-500,500);const p=(m,x)=>this.obstacle(m,x)+1.5<=n.y+.001;p(f,n.z)?n.x=f:(this.vx=0,this.warning="Ostacolo · Prendi quota"),p(n.x,d)?n.z=d:(this.vz=0,this.warning="Ostacolo · Prendi quota");const v=Math.max(this.floor(n.x,n.z)+2.5,this.obstacle(n.x,n.z)+1.5),g=n.y+this.vy*h;n.y=He(g,v,550),(g<v||g>550)&&(this.vy=0,e.climb&&(this.warning=g>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function q2(i,t,e){const n=new Set,s=[{x:0,y:0},{x:0,y:0}],r="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let o;window.addEventListener("keydown",h=>{h.altKey||h.ctrlKey||h.metaKey||e()||!r.includes(h.code)||h.code==="Space"&&h.target instanceof HTMLButtonElement||(h.preventDefault(),n.add(h.code))}),window.addEventListener("keyup",h=>n.delete(h.code));const a=[...document.querySelectorAll(".stick")];function l(){n.clear(),o=void 0,a.forEach((h,u)=>{s[u].x=s[u].y=0,h.querySelector(".knob").style.transform="",delete h.dataset.active})}window.addEventListener("blur",l),a.forEach((h,u)=>{const f=h.querySelector(".knob");function d(p){if(h.dataset.active!==String(p.pointerId))return;const v=h.getBoundingClientRect(),g=v.width*.31,m=p.clientX-v.x-v.width*.5,x=p.clientY-v.y-v.height*.5,M=Math.max(g,Math.hypot(m,x));s[u].x=m/M,s[u].y=x/M,f.style.transform="translate("+m*g/M+"px,"+x*g/M+"px)"}h.onpointerdown=p=>{h.dataset.active||e()||(h.dataset.active=String(p.pointerId),h.setPointerCapture(p.pointerId),d(p))},h.onpointermove=d,h.onlostpointercapture=h.onpointercancel=h.onpointerup=p=>{h.dataset.active===String(p.pointerId)&&(delete h.dataset.active,s[u].x=s[u].y=0,f.style.transform="")}});for(const h of[i,...a])h.addEventListener("touchstart",u=>u.preventDefault(),{passive:!1});i.onpointerdown=h=>{o||e()||h.button!==0||(i.setPointerCapture(h.pointerId),o={id:h.pointerId,x:h.clientX,y:h.clientY})},i.onpointermove=h=>{if(e()||!o||o.id!==h.pointerId)return;const u=h.pointerType==="touch"?.21:.145;t.look((h.clientX-o.x)*u,(o.y-h.clientY)*u),o.x=h.clientX,o.y=h.clientY},i.onlostpointercapture=i.onpointerup=i.onpointercancel=h=>{o?.id===h.pointerId&&(o=void 0)},i.addEventListener("wheel",h=>{e()||h.ctrlKey||(h.preventDefault(),t.look(0,-h.deltaY*.052))},{passive:!1});const c=(...h)=>Number(h.some(u=>n.has(u)));return{clear:l,read:()=>e()?W2():{forward:c("KeyW")-c("KeyS")-s[0].y,right:c("KeyD")-c("KeyA")+s[0].x,climb:c("KeyE","Space")-c("KeyQ","KeyC")-s[1].y,turn:c("ArrowRight")-c("ArrowLeft")+s[1].x,tilt:c("ArrowUp")-c("ArrowDown"),boost:!!c("ShiftLeft","ShiftRight")}}}const tl=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],Al=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}];function Y2(i){const t=Al.find(e=>Math.hypot(i.x-e.x,i.z-e.z)<85);return t?t.name:Math.hypot(i.x-30,i.z+344)<175?"Confluenza":Math.hypot(i.x+77,i.z-346)<174?"Castello":Math.hypot(i.x-130,i.z-71)<125?"Piazza Duomo":"Centro storico"}function $2(i,t,e){const n=document.createElement("canvas");n.width=n.height=2e3;const s=n.getContext("2d");s.fillStyle="#243b41",s.fillRect(0,0,2e3,2e3),s.translate(1e3,1e3),s.scale(1.25,1.25);function r(o){s.beginPath();for(const[a,l]of o)s.lineTo(a,l)}s.fillStyle="#294a44";for(const[o,a]of i.trees)s.beginPath(),s.arc(o,a,10,0,Math.PI*2),s.fill();s.fillStyle="#435660";for(const o of[...t.map(a=>a.ring),...e.map(([a])=>a)])Math.max(Math.abs(o[0][0]),Math.abs(o[0][1]))>850||(r(o),s.fill());s.lineCap="round",s.lineJoin="round";for(const{p:o,w:a}of i.rivers)r(o),s.strokeStyle="#52a7b6",s.lineWidth=a+4,s.stroke();for(const[o,a]of i.roads)r(o),s.strokeStyle=a>=6?"#91a1a1":"#6d8184",s.lineWidth=a*.85+1.15,s.stroke();s.strokeStyle="#ffda65",s.lineWidth=3.6,s.setLineDash([6,9]),s.beginPath();for(let o=0;o<=_i;o++){const a=Bo(o);s.lineTo(a.x,a.z)}return s.stroke(),(o,a,l=!1)=>{const c=o.getContext("2d"),h=o.width,u=o.height,f=h/(l?1120:544),d=l?0:He(a.x,-480,480),p=l?0:He(a.z+24,-480,480);c.save(),c.translate(h/2-d*f,u/2-p*f),c.scale(f,f),c.drawImage(n,-800,-800,1600,1600),l&&(c.lineWidth=2,c.strokeStyle="#a1b5b69a",c.strokeRect(-500,-500,1e3,1e3));for(const{x:g,z:m,label:[x,M,_,T]}of[...tl,...Al])c.beginPath(),c.arc(g,m,l?10:8,0,Math.PI*2),c.fillStyle="#ffcf54",c.fill(),c.lineWidth=l?4:3,c.strokeStyle="#192e36",c.stroke(),l&&(c.font="800 38px Manrope",c.textAlign=T??"center",c.strokeStyle="#16252f",c.lineWidth=8,c.strokeText(x,g+M,m+_),c.fillStyle="#fff",c.fillText(x,g+M,m+_));c.translate(a.x,a.z),c.rotate(a.heading*Ms);const v=c.createRadialGradient(0,0,1,0,0,112);v.addColorStop(0,"#ffdc76a6"),v.addColorStop(1,"#ffdc7600"),c.fillStyle=v,c.beginPath(),c.moveTo(0,0),c.arc(0,0,112,-2.16,-.98),c.fill(),c.beginPath(),c.moveTo(0,-24),c.lineTo(17,17),c.lineTo(0,9),c.lineTo(-17,17),c.closePath(),c.fillStyle="#ffcb40",c.strokeStyle="#fff",c.lineWidth=4,c.shadowColor="#12212b",c.shadowBlur=6,c.fill(),c.stroke(),c.restore()}}const ce=i=>document.getElementById(i),ka=i=>'<svg><use href="#i-'+i+'"/></svg>',K2=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0");function pi(i,t){const e=ce(i);e.textContent!==t&&(e.textContent=t)}function Z2(i){const t=(i%360+360)%360,e=["N","NE","E","SE","S","SO","O","NO"],n=ce("compass").getContext("2d");n.clearRect(0,0,720,104),n.textAlign="center",n.font="bold 25px Plex, monospace";for(let s=Math.floor((t-56)/5)*5;s<=t+56;s+=5){const r=360+(s-t)*6.8;n.fillStyle=s%90===0?"#ffda6f":"#fff",s%45===0&&n.fillText(e[(s/45+8)%8],r,27);const o=s%15===0;n.fillRect(r-1,39,o?3:2,o?15:8)}pi("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const j2=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera","Maiusc"],["Ritorna al punto di partenza","R"],["Mappa e punti di partenza","M"],["Etichette dei luoghi","L"],["Volo guidato","G"],["Pausa","P"]],J2="<p>Muovi la leva sinistra per volare. Con la destra sali, scendi e ruoti. Trascina un dito sul paesaggio per orientare la visuale.</p><p>Rilascia le leve per fermarti in aria. Tocca la mappa per cambiare punto di partenza o la casa per tornare alla confluenza.</p>",Q2="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera. Rilascia i comandi per restare in volo stazionario.</p>"+j2.map(([i,t])=>'<div class="line"><span>'+i+"</span><span>"+t.split(" ").map(e=>"<kbd>"+e+"</kbd>").join("")+"</span></div>").join(""),t_=`
  <p>Prima area esplorabile di 1 km² intorno al centro storico di Cosenza. Quote in metri sopra il suolo, edifici e monumenti ricostruiti con altezze stimate.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo riproiettato, ricampionato e adattato agli alvei. Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function e_(i,t,e,n,s){const r=ce("panel"),o=ce("hud"),a=ce("rotate"),l=q2(ce("view"),i,()=>r.open||a.open),c=$2(e,n,s),h=ce("map");let u=!0,f=!1,d=-1/0,p=-1/0,v=null;const g=tl.map((y,S)=>{const N=document.createElement("button");N.className=S===0?"mark river":"mark",N.innerHTML="<span>"+y.name+"<em></em></span>",N.title="Vai a "+y.name,N.onclick=()=>m(y.t),ce("marks").append(N);const R=new V(y.x,i.floor(y.x,y.z)+y.lift,y.z);return{button:N,distance:N.querySelector("em"),target:R,width:[152,110,239][S],river:S===0}});function m(y=0){l.clear(),v=null,i.reset(y),r.open&&r.close(),p=d=-1/0}function x(){l.clear(),v=null,i.elapsed===null?(m(),i.elapsed=0):i.elapsed=null}function M(){m(),i.elapsed=0,v=[],d=-1/0}function _(){u=!u,ce("pins").setAttribute("aria-pressed",String(u)),ce("marks").hidden=!u}async function T(){document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()}document.addEventListener("fullscreenchange",()=>{ce("full").innerHTML=ka(document.fullscreenElement?"small":"full")}),document.fullscreenEnabled||(ce("full").hidden=!0);function E(y){l.clear(),pi("title",{pause:"Volo in pausa",help:"Comandi di volo",map:"Punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"}[y]);const N=ce("content");r.classList.toggle("atlas",y==="map"),N.replaceChildren();const R=(U,X,z,w="")=>{const A=document.createElement("button");A.className="link",A.innerHTML=ka(U)+X+"<small>"+w+"</small>",A.onclick=z,N.appendChild(A)};if(y==="pause")R("home","Torna alla partenza",()=>m(),"R"),R("map","Mappa e punti di partenza",()=>E("map"),"M"),R("keys","Comandi di volo",()=>E("help"),"?"),R("speed","Prova prestazioni",M,_i+" s"),R("info","Fonti e crediti",()=>E("info"));else if(y==="results"&&v?.length){v.sort((P,L)=>P-L);const U=v,X=P=>U[Math.ceil(P*U.length)-1],z=P=>P.toFixed(1).replace(".",","),w=ce("view"),A=(P,L)=>'<div class="line"><span>'+P+"</span><strong>"+L+"</strong></div>";N.innerHTML=A("FPS mediani",z(1e3/X(.5)))+A("Tempo per fotogramma · p95",z(X(.95))+" ms")+A("Fotogrammi oltre 100 ms",String(U.filter(P=>P>100).length))+A("Risoluzione",w.width+" × "+w.height)+"<p>"+U.length+" fotogrammi in "+_i+" secondi di volo. Il 95% ha richiesto al massimo "+z(X(.95))+" ms.</p>",R("speed","Ripeti la prova",M,_i+" s")}else if(y==="map"){N.innerHTML='<canvas id="atlas" width="880" height="880"></canvas>',c(ce("atlas"),i.pose,!0);for(const{t:U,name:X}of tl)R("goto",X,()=>m(U),"↗");for(const{pose:U,name:X}of Al)R("goto",X,()=>m(U),"↗");R("goto","Panorama sulla città moderna",()=>m(_i),"↗")}else N.innerHTML=y==="help"?matchMedia("(pointer:coarse)").matches?J2:Q2:t_,N.querySelectorAll("a").forEach(U=>{U.target="_blank",U.rel="noopener"});r.open||r.showModal(),r.scrollTop=0}ce("pause").onclick=()=>E("pause"),ce("help").onclick=()=>E("help"),ce("info").onclick=()=>E("info"),ce("mini").onclick=()=>E("map"),ce("pins").onclick=_,ce("full").onclick=T,ce("guide").onclick=x,ce("home").onclick=()=>m(),ce("close").onclick=ce("resume").onclick=()=>r.close(),r.onclick=y=>{y.target===r&&r.close()},r.onclose=()=>{l.clear(),document.activeElement?.blur()},document.addEventListener("pointerup",y=>{y.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",y=>{if(!(a.open||y.altKey||y.ctrlKey||y.metaKey||y.repeat)){if(r.open){(y.code==="KeyP"||y.code==="KeyM"||y.key==="?")&&r.close();return}(y.code==="KeyP"||y.code==="Escape")&&(y.preventDefault(),E("pause")),y.key==="?"&&E("help"),y.code==="KeyM"&&E("map"),y.code==="KeyL"&&_(),y.code==="KeyR"&&m(),y.code==="KeyG"&&x(),y.code==="KeyF"&&T()}});const I=new V;function D(y,S){if(o.hidden)return;v&&(S>0&&v.push(S*1e3),i.elapsed===null&&(i.completed&&E("results"),v=null)),f!==(i.elapsed!==null)&&(f=!f,o.classList.toggle("guiding",f),pi("mode",f?"Volo guidato":"Volo libero"),ce("guide").innerHTML=ka(f?"stop":"play")+"<span>"+(f?"Interrompi":"Volo guidato")+"</span>",ce("route").hidden=!f);const N=i.pose;if(u){const R=[];for(const{button:U,target:X,distance:z,width:w,river:A}of g){I.copy(X).project(t);const P=(I.x+1)*innerWidth/2,L=(1-I.y)*innerHeight/2,F=t.position.distanceTo(X),H=w*(innerWidth<740?.44:.51);if(U.hidden=I.z>=1||I.z<=-1||P<H+8||P>innerWidth-H-8||L<(innerWidth<620?180:125)||L>innerHeight-(A?140:100)||F<(A?45:109)||f&&L<210&&Math.abs(P-innerWidth/2)<185||R.some(([tt,at,pt])=>Math.abs(P-tt)<pt+H+10&&Math.abs(L-at)<47),U.hidden)continue;R.push([P,L,H]),U.style.left=P.toFixed(1)+"px",U.style.top=L.toFixed(1)+"px";const Y=Math.round(F)+" m";z.textContent!==Y&&(z.textContent=Y)}}if(!(y-d<40)){if(d=y,pi("height",String(Math.round(N.y-i.floor(N.x,N.z)))),pi("speed",String(Math.round(i.speed*3.6))),pi("notice",i.warning),Z2(N.heading),i.elapsed!==null){const R=i.elapsed;pi("leg",v?"Prova prestazioni":R<16?"Crati e Busento":R<46?"Verso il Duomo":R<75?"Salita al Castello":"Panorama sulla valle"),pi("timer",K2(R)+" / 1:30"),ce("progress").value=R}y-p<95||(p=y,pi("location",Y2(N)),c(h,N))}}return{update:D,input:l,paused:()=>r.open}}const me=512;function n_(i){if(typeof document>"u")return null;const t=En({ashlar:9013,banded:2207,cobble:6151}[i]),e=f=>f[Math.floor(t()*f.length)],n=document.createElement("canvas");n.width=n.height=me;const s=n.getContext("2d"),r=(f,d,p,v,g)=>{for(const m of[-me,0,me])for(const x of[-me,0,me])f+m<me&&f+m+p>0&&d+x<me&&d+x+v>0&&g(m,x)},o=(f,d,p,v,g,m,x=.3,M=.35)=>{const _=()=>(t()-.5)*g,T=[[f+_(),d+_()],[f+p/2+_(),d+_()*.5],[f+p+_(),d+_()],[f+p+_()*.5,d+v/2+_()],[f+p+_(),d+v+_()],[f+p/2+_(),d+v+_()*.5],[f+_(),d+v+_()],[f+_()*.5,d+v/2+_()]];r(f-2,d-2,p+4,v+4,(E,I)=>{s.beginPath(),T.forEach(([D,y],S)=>S?s.lineTo(D+E,y+I):s.moveTo(D+E,y+I)),s.closePath(),s.fillStyle=m,s.fill(),s.strokeStyle="rgba(255,247,225,"+x+")",s.lineWidth=1.4,s.beginPath(),s.moveTo(T[0][0]+E,T[0][1]+I+.8),s.lineTo(T[2][0]+E,T[2][1]+I+.8),s.stroke(),s.strokeStyle="rgba(28,22,16,"+M+")",s.beginPath(),s.moveTo(T[6][0]+E,T[6][1]+I-.8),s.lineTo(T[4][0]+E,T[4][1]+I-.8),s.stroke()})},a=(f,d)=>{const p=parseInt(f.slice(1),16);return"rgb("+[p>>16,p>>8&255,p&255].map(g=>Math.max(0,Math.min(255,Math.round(g*d)))).join(",")+")"},l=["#d9d2c3","#ccc5b5","#dfd9ca","#c0baab","#d3ccbc","#e3ddcf","#b6b1a3","#cac0ab","#d6cdb9","#c1b9a8"],c=(f,d,p,v,g)=>{let m=f;for(;m<d-4;){const x=Math.min(d-m,p+t()*(v-p));for(let M=-t()*50;M<me;){const _=16+t()*38,T=t()<.015?"#a8795f":t()<.06?"#9c998f":e(l);o(M+1,m+1+(t()-.5)*3,_-2.2,x-2.2+(t()-.5)*3,3.2,a(T,.93+t()*.14),.2,.3),M+=_}m+=x}};if(s.fillStyle="#9b9383",s.fillRect(0,0,me,me),i==="banded"){for(let d=0;d<me/128;d++){const p=d*128;c(p,p+84,18,30),s.fillStyle="#cfc2a8",s.fillRect(0,p+84,me,44);for(let v=0;v<4;v++)for(let g=-t()*30;g<me;g+=32+t()*5){const m=29+t()*4;o(g,p+85.5+v*11,m,9,1.6,a(e(["#a8644a","#9a5a42","#b0705a","#8f5440","#b57a62"]),.88+t()*.22),.18,.3)}}for(let d=0;d<30;d++){const p=t()*me,v=t()*me,g=14+t()*34;s.fillStyle="rgba(222,212,190,"+(.12+t()*.16)+")",s.beginPath(),s.ellipse(p,v,g,g*.7,t()*3,0,7),s.fill()}}else if(i==="ashlar"){const f=me/10;for(let d=0;d<10;d++)for(let p=-t()*90;p<me;){const v=78+t()*70,g=e(["#e0d6bf","#d8cdb4","#e4dbc6","#cfc3a8","#dcd1ba","#d3c8af","#ddd3bd"]);o(p+1.2,d*f+1.2,v-2.4,f-2.4,1.3,a(g,.93+t()*.12),.38,.3);for(let m=0;m<14;m++)s.fillStyle="rgba(90,70,45,"+t()*.12+")",s.fillRect(p+t()*v,d*f+t()*f,1+t()*2,1+t()*2);p+=v}}else{s.fillStyle="#8a8272",s.fillRect(0,0,me,me);const f=27;for(let d=0;d<me/f+1;d++)for(let p=0;p<me/f+1;p++){const v=(p+d%2*.5)*f+(t()-.5)*6,g=d*f+(t()-.5)*6,m=10+t()*4,x=8+t()*4,M=t()*3,_=a(e(["#bcb5a6","#aaa294","#cdc5b4","#968f82","#c3b9a5","#a39b8b","#d3cab8"]),.9+t()*.2);r(v-m,g-m,2*m,2*m,(T,E)=>{s.fillStyle=_,s.beginPath(),s.ellipse(v+T,g+E,m,x,M,0,7),s.fill(),s.strokeStyle="rgba(255,248,230,.22)",s.lineWidth=1.3,s.beginPath(),s.ellipse(v+T,g+E-.8,m-1.2,x-1.2,M,3.4,5.6),s.stroke()})}}if(i!=="cobble"){const f=(d,p,v,g)=>r(d,0,p,me,(m,x)=>{const M=t()*me,_=s.createLinearGradient(0,M+x,0,M+x+v);_.addColorStop(0,"rgba(48,38,28,0)"),_.addColorStop(.25,"rgba(48,38,28,"+g+")"),_.addColorStop(1,"rgba(48,38,28,0)"),s.fillStyle=_,s.fillRect(d+m,M+x,p,v)});for(let d=0;d<34;d++)f(t()*me,2+t()*9,60+t()*180,.07+t()*.12);for(let d=0;d<16;d++){const p=t()*me,v=t()*me,g=10+t()*30;s.fillStyle=t()<.5?"rgba(110,118,84,.07)":"rgba(236,228,206,.08)",s.beginPath(),s.ellipse(p,v,g,g*.7,t()*3,0,7),s.fill()}}const h=s.getImageData(0,0,me,me),u=h.data;for(let f=0;f<u.length;f+=4){const d=(t()-.5)*14;for(let p=0;p<3;p++)u[f+p]+=d}return s.putImageData(h,0,0),n}const Sf={rubble:5,ashlar:3.2,banded:5,cobble:3.2,roof:4.8,plain:1,soil:6},Ha=Object.keys(Sf),Va=new Map;function i_(i){if(!Va.has(i)){const t=n_(i);let e=null;t&&(e=new vl(t),e.wrapS=e.wrapT=Si,e.colorSpace=We,e.anisotropy=4),Va.set(i,e)}return Va.get(i)}const Mo=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Ga=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Wa=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];class s_{pos=new Map(Ha.map(t=>[t,[]]));col=new Map(Ha.map(t=>[t,[]]));tint=new Ot;light;constructor(t=()=>1){this.light=t}get triangles(){return[...this.pos.values()].reduce((t,e)=>t+e.length/9,0)}tri(t,e,n,s,r){const o=this.pos.get(t),a=this.col.get(t);[n,s,r].forEach((l,c)=>{o.push(...l),this.tint.setHex(Array.isArray(e)?e[c]:e);const h=this.light(l[1]);a.push(this.tint.r*h,this.tint.g*h,this.tint.b*h)})}quad(t,e,n,s,r,o){const a=Array.isArray(e);this.tri(t,a?[e[0],e[1],e[2]]:e,n,s,r),this.tri(t,a?[e[0],e[2],e[3]]:e,n,r,o)}face(t,e,n,...s){const r=Wa(Ga(Mo(s[1],s[0]),Mo(s[2],s[0])),n)<0,o=r?[...s].reverse():s,a=Array.isArray(e)?r?[...e].reverse():e:null;for(let l=1;l<o.length-1;l++)this.tri(t,a?[a[0],a[l],a[l+1]]:e,o[0],o[l],o[l+1])}mesh(t,e,n){const s=n.getAttribute("position"),r=n.index,o=l=>[s.getX(l),s.getY(l),s.getZ(l)],a=r?r.count:s.count;for(let l=0;l<a;l+=3){const c=[0,1,2].map(h=>o(r?r.getX(l+h):l+h));this.tri(t,e,c[0],c[1],c[2])}n.dispose()}flush(){const t=new zi;for(const e of Ha){const n=this.pos.get(e),s=this.col.get(e);if(!n.length)continue;const r=new Float32Array(n.length),o=new Float32Array(n.length/3*2),a=Sf[e];for(let f=0;f<n.length;f+=9){const d=[n[f],n[f+1],n[f+2]],p=[n[f+3],n[f+4],n[f+5]],v=[n[f+6],n[f+7],n[f+8]],g=Ga(Mo(p,d),Mo(v,d)),m=Math.hypot(...g)||1,x=[g[0]/m,g[1]/m,g[2]/m],M=Math.abs(x[1])>.985,_=M?[1,0,0]:(()=>{const E=Math.hypot(x[2],x[0])||1;return[x[2]/E,0,-x[0]/E]})(),T=M?[0,0,1]:Ga(x,_);for(let E=0;E<3;E++){r.set(x,f+E*3);const I=[n[f+E*3],n[f+E*3+1],n[f+E*3+2]];o[(f/3+E)*2]=Wa(I,_)/a,o[(f/3+E)*2+1]=Wa(I,T)/a}}const l=new ye;l.setAttribute("position",new $t(n,3)),l.setAttribute("normal",new Ve(r,3)),l.setAttribute("color",new $t(s,3)),l.setAttribute("uv",new Ve(o,2));const c=e==="roof"||e==="soil"?ys(e):e==="plain"||e==="rubble"?null:i_(e),h=e==="rubble"?ff():new Hn({vertexColors:!0,map:c,side:en});e==="roof"&&On(h,"tiles"),(e==="ashlar"||e==="banded")&&On(h,"plaster"),e==="soil"&&h.color.setRGB(3.25,4.3,4.65);const u=new Pe(l,h);u.name="castello-"+e,u.castShadow=u.receiveShadow=!0,t.add(u)}return t}}const Rl=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,Ne=(i,t,e,n)=>[[i,e],[t,e],[t,n],[i,n]],ci=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],yo=(i,t)=>typeof i=="number"?i:i(t),Rn=(i,t)=>({a:i,n:t,d:[t[1],-t[0]]}),Qh=(i,t,e,n=0)=>[i.a[0]+i.d[0]*t+i.n[0]*n,e,i.a[1]+i.d[1]*t+i.n[1]*n];function Xa(i,t){const e=Math.sign(Rl(i)),n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,-(o[0]-r[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),l=s(r,i[(o+1)%n]),c=t/Math.max(.35,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*c,r[1]+(a[1]+l[1])*c]})}function Gn(i,t,e,n,s=!1,r=7){if(n<=0)return[[i-e/2,t],[i+e/2,t]];if(!s){const c=t+n-e/2,h=[[i-e/2,t],[i-e/2,c]];for(let u=1;u<r;u++){const f=Math.PI*(1-u/r);h.push([i+Math.cos(f)*e/2,c+Math.sin(f)*e/2])}return[...h,[i+e/2,c],[i+e/2,t]]}const o=t+n-e*.866,a=[[i-e/2,t],[i-e/2,o]],l=Math.PI/3;for(let c=1;c<=r;c++){const h=Math.PI-l*c/r;a.push([i+e/2+Math.cos(h)*e,o+Math.sin(h)*e])}for(let c=1;c<r;c++){const h=l*(1-c/r);a.push([i-e/2+Math.cos(h)*e,o+Math.sin(h)*e])}return[...a,[i+e/2,o],[i+e/2,t]]}function r_(i){const t=(l,c,h,u,f)=>{const d=Math.sign(Rl(h));h.forEach((p,v)=>{const g=h[(v+1)%h.length];i.face(l,c,[(g[1]-p[1])*d,0,-(g[0]-p[0])*d],[p[0],yo(u,p),p[1]],[g[0],yo(u,g),g[1]],[g[0],yo(f,g),g[1]],[p[0],yo(f,p),p[1]])})},e=(l,c,h,u,f=[])=>{const d=v=>v.map(g=>new wt(...g)),p=[...h,...f.flat()];for(const v of nn.triangulateShape(d(h),f.map(d))){const g=v.map(m=>p[m]);i.face(l,typeof c=="number"?c:g.map(c),[0,1,0],...g.map(m=>[m[0],u,m[1]]))}},n=(l,c,h,u,f,d)=>{t(l,c,h,u,f),e(d?.key??l,d?.color??c,h,f)};return{walls:t,cap:e,prism:n,box:(l,c,h,u,f,d,p,v,g)=>n(l,c,Ne(h,u,p,v),f,d,g),fbox:(l,c,h,u,f,d,p,v,g)=>{const m=(_,T,E)=>Qh(l,_,T,E),x=[l.n[0],0,l.n[1]],M=[l.d[0],0,l.d[1]];i.face(c,h,x,m(u,d,g),m(f,d,g),m(f,p,g),m(u,p,g)),i.face(c,h,[-M[0],0,-M[2]],m(u,d,v),m(u,d,g),m(u,p,g),m(u,p,v)),i.face(c,h,M,m(f,d,v),m(f,d,g),m(f,p,g),m(f,p,v)),i.face(c,h,[0,1,0],m(u,p,v),m(f,p,v),m(f,p,g),m(u,p,g))},flat:(l,c,h,u,f)=>i.face(c,h,[l.n[0],0,l.n[1]],...u.map(([d,p])=>Qh(l,d,p,f))),slab:(l,c,h,u,f,d)=>{const p=new ms(u.map(([m,x])=>new wt(m,x)));for(const m of f)p.holes.push(new Or(m.map(([x,M])=>new wt(x,M))));const v=new Hi(p,{depth:d,bevelEnabled:!1,curveSegments:1}),g=new Gt().makeBasis(new V(h.d[0],0,h.d[1]),new V(0,1,0),new V(h.n[0],0,h.n[1]));g.setPosition(h.a[0]-h.n[0]*d,0,h.a[1]-h.n[1]*d),v.applyMatrix4(g),i.mesh(l,c,v)}}}const Ct={wall:16381421,light:16775922,talus:14999248,ash:15986397,tower:16249050,dark:2959652,glass:3885652,iron:7501167,wood:9270101,grey:10461343,grass:8031307,path:12103064,brick:11036235,lift:14931639,tile:13413267,tileOld:12755853,moss:7503952};function o_(i,t){const e=[-77,346],n=11*Ms,s=t(...e)+4.8,r=([O,G])=>[e[0]+O*Math.cos(n)+G*Math.sin(n),e[1]-O*Math.sin(n)+G*Math.cos(n)],o=(O,G)=>t(...r([O,G]))-s,a=new s_(O=>.86+.14*Iu.smoothstep(O,-7,7)),{walls:l,cap:c,prism:h,box:u,fbox:f,flat:d,slab:p}=r_(a),v=[],g=(O,G)=>v.push({ring:O.map(r),top:s+G}),m=En(1953),x=O=>(m()-.5)*O,M=(O,G,et)=>{const C=Math.hypot(G[0]-O[0],G[1]-O[1]),b=[-(G[1]-O[1])/C*et/2,(G[0]-O[0])/C*et/2];return[[O[0]+b[0],O[1]+b[1]],[G[0]+b[0],G[1]+b[1]],[G[0]-b[0],G[1]-b[1]],[O[0]-b[0],O[1]-b[1]]]},_=(O,G,et)=>{const C=Math.hypot(G[0]-O[0],G[1]-O[1]);let b=[(G[1]-O[1])/C,-(G[0]-O[0])/C];(O[0]+G[0]-2*et[0])*b[0]+(O[1]+G[1]-2*et[1])*b[1]<0&&(b=[-b[0],-b[1]]);const W=Rn(O,b);return W.d[0]*(G[0]-O[0])+W.d[1]*(G[1]-O[1])>0?{F:W,len:C}:{F:Rn(G,b),len:C}};function T(O,G,et,C,b,W={}){const K=W.arch??0,Q=W.rim??.2,$=(mt,gt,Mt)=>K?Gn(G,Mt,mt,gt,K===2):[[G-mt/2,Mt],[G+mt/2,Mt],[G+mt/2,Mt+gt],[G-mt/2,Mt+gt]];K?d(O,"ashlar",W.frame??Ct.ash,$(C+2*Q,b+Q,et-.1),.08):f(O,"ashlar",W.frame??Ct.ash,G-C/2-Q,G+C/2+Q,et-Q,et+b+Q,-.05,.1),d(O,"plain",W.glass??Ct.dark,$(C,b,et),.115)}function E(O,G,et,C,b){d(O,"ashlar",Ct.ash,Gn(G,et,C+.7,b+.35,!1),.05),d(O,"rubble",12168858,Gn(G,et+.05,C,b,!1),.08)}function I(O,G,et,C,b,W,K=!1){const Q=Gn(G,et,C,b,K),$=Gn(G,et,C+2*W,b+W,K);for(let mt=0;mt<Q.length-1;mt++)d(O,"ashlar",Ct.ash,[Q[mt],Q[mt+1],$[mt+1],$[mt]],.05)}const D=(O,G,et,C,b=.8)=>f(O,"ashlar",Ct.ash,G-b/2,G+b/2,et,C,0,.1),y=(O,G,et,C,b,W,K=1,Q=Ct.wall,$="rubble")=>{for(let mt=G;mt+.95<=et;mt+=1.8){if(m()<.18)continue;const gt=C(mt+.45);f(O,$,Q,mt,mt+.95,gt-.3,gt+K-m()*.25,b,W)}};function S(O,G,et=.035){const C=new V(G[0]-O[0],G[1]-O[1],G[2]-O[2]).normalize(),b=new V().crossVectors(C,new V(0,1,0)).normalize().multiplyScalar(et),W=new V().crossVectors(b,C).normalize().multiplyScalar(et),K=(Q,$)=>{const mt=[[1,1],[-1,1],[-1,-1],[1,-1]][$];return[Q[0]+b.x*mt[0]+W.x*mt[1],Q[1]+b.y*mt[0]+W.y*mt[1],Q[2]+b.z*mt[0]+W.z*mt[1]]};for(let Q=0;Q<4;Q++){const $=(Q+1)%4,mt=[(K(O,Q)[0]+K(O,$)[0])/2-O[0],(K(O,Q)[1]+K(O,$)[1])/2-O[1],(K(O,Q)[2]+K(O,$)[2])/2-O[2]];a.face("plain",Ct.iron,mt,K(O,Q),K(O,$),K(G,$),K(G,Q))}}function N(O,G,et,C=1,b=3,W=et){const K=Math.max(1,Math.round(Math.hypot(G[0]-O[0],G[1]-O[1])/b));for(let Q=0;Q<=K;Q++){const $=ci(O,G,Q/K),mt=et+(W-et)*Q/K;S([$[0],mt,$[1]],[$[0],mt+C,$[1]],.04)}for(const Q of[.45,1])S([O[0],et+C*Q,O[1]],[G[0],W+C*Q,G[1]],.035)}const R=[[-24.2,-34.6],[-.3,-34.6],[-.3,-36.3],[19.2,-36.3],[19.2,-20.2],[16.7,-20.2],[15.7,30.5],[19.5,30.9],[22.9,33.7],[22.8,38.9],[19.4,41.5],[15.1,41.2],[12.7,39.3],[12.4,35],[-22.8,34.6],[-22.8,19.1],[-23.7,-12.3],[-24.1,-28.6]],U=-.15,X=[];{const O=Math.sign(Rl(R)),G=R.length,et=R.map(($,mt)=>{const gt=R[(mt+1)%G],Mt=Math.hypot(gt[0]-$[0],gt[1]-$[1]);return[(gt[1]-$[1])/Mt*O,-(gt[0]-$[0])/Mt*O]}),C=[];R.forEach(($,mt)=>{const gt=R[(mt+1)%G],Mt=et[(mt+G-1)%G],Et=et[mt],xt=Math.max(1,Math.ceil(Math.hypot(gt[0]-$[0],gt[1]-$[1])/1.7));for(let Tt=0;Tt<xt;Tt++){const kt=ci($,gt,Tt/xt),It=Tt?Et:(()=>{const j=1/Math.max(.45,1+Mt[0]*Et[0]+Mt[1]*Et[1]);return[(Mt[0]+Et[0])*j,(Mt[1]+Et[1])*j]})();let yt=2,Ft=kt;for(let j=0;j<4;j++)Ft=[kt[0]+It[0]*yt,kt[1]+It[1]*yt],yt=Math.min(13,Math.max(.7,(U-o(...Ft))*.78));Ft=[kt[0]+It[0]*yt,kt[1]+It[1]*yt],C.push({top:kt,bottom:Ft,floor:o(...Ft)-.7,dir:It})}});const b=Math.max(3,Math.ceil(Math.max(...C.map($=>U-$.floor))/1.8)),W=($,mt)=>{const gt=mt/b,Mt=mt===0||mt===b,Et=ci($.top,$.bottom,gt),xt=Mt?0:x(.3),Tt=U+($.floor-U)*gt+(Mt?0:x(.22)),kt=new Ot(15920091).lerp(new Ot(11774872),gt).lerp(new Ot(Ct.moss),mt>=b-1?m()*.4:m()*.06);return{at:[Et[0]+$.dir[0]*xt,Tt,Et[1]+$.dir[1]*xt],color:kt.getHex()}},K=C.map($=>Array.from({length:b+1},(mt,gt)=>W($,gt)));K.forEach(($,mt)=>{const gt=K[(mt+1)%K.length];for(let Mt=0;Mt<b;Mt++){const Et=[$[Mt],gt[Mt],gt[Mt+1],$[Mt+1]],xt=[C[mt].dir[0],.9,C[mt].dir[1]];a.face("rubble",Et.map(Tt=>Tt.color),xt,...Et.map(Tt=>Tt.at))}}),C.forEach($=>X.push(ci($.top,$.bottom,.5)));const Q=Xa(R,.22);l("ashlar",Ct.ash,Q,U-.25,U+.55);for(let $=0;$<Q.length;$++){const mt=($+1)%Q.length;a.face("ashlar",Ct.ash,[0,1,0],[R[$][0],U+.55,R[$][1]],[R[mt][0],U+.55,R[mt][1]],[Q[mt][0],U+.55,Q[mt][1]],[Q[$][0],U+.55,Q[$][1]])}}g(X,.6);const z=[[-23.3,-12.3],[3.4,-12.3],[3.4,19.1],[-22.8,19.1]];c("soil",Ct.grass,z,0),c("ashlar",Ct.path,Ne(.9,3.4,-12.3,19.1),.04);for(const O of[-11.6,18.4])u("ashlar",Ct.ash,-22.6,.9,0,.4,O-.2,O+.2);u("ashlar",Ct.ash,.6,1,0,.4,-11.8,18.6),u("ashlar",Ct.ash,-22.9,-22.5,0,.4,-12,19),u("plain",6969925,-1.9,-1.5,0,2.4,-9.4,-9),a.mesh("plain",7309884,new Jo(1.9,0).scale(1,.85,1).translate(-1.7,3.6,-9.2));const w=.35;function A(O,G,et,C,b,W,K){const Q=(et+C)/2,$=w*(W-b)/(Q-et),mt=b-$;a.face("roof",K,[0,1,.4],[O-w,mt,et-w],[G+w,mt,et-w],[G+w,W,Q],[O-w,W,Q]),a.face("roof",K,[0,1,-.4],[O-w,mt,C+w],[G+w,mt,C+w],[G+w,W,Q],[O-w,W,Q]);for(const[gt,Mt]of[[O,-1],[G,1]])a.face("rubble",Ct.wall,[Mt,0,0],[gt,b,et],[gt,b,C],[gt,W,Q]);u("roof",11902345,O-w,G+w,W-.05,W+.22,Q-.2,Q+.2)}function P(O,G,et,C,b,W,K){const Q=w*(W-b)/(G-O);a.face("roof",K,[-.3,1,0],[O-w,b-Q,et-w],[O-w,b-Q,C+w],[G,W,C+w],[G,W,et-w]);for(const[$,mt]of[[et,-1],[C,1]])a.face("rubble",Ct.wall,[0,0,mt],[O,b,$],[G,b,$],[G,W,$])}const L=-34.6;h("rubble",Ct.wall,Ne(-24.2,-12.3,L,-12.3),-.6,9.3),P(-24.2,-12.3,L,-12.3,9.3,12.3,Ct.tileOld);const F=Rn([-.3,L],[0,-1]),H=O=>Gn(O,0,2.9,5.25);p("rubble",Ct.wall,F,[[0,-.6],[12,-.6],[12,10.4],[0,10.4]],[2.05,5.85,9.65].map(H),3.1),h("rubble",Ct.wall,Ne(-12.3,-.3,L+3.1,-12.3),-.6,10.4),A(-12.3,-.3,L,-12.3,10.4,13.4,Ct.tile);for(const O of[2.05,5.85,9.65])d(F,"plain",9076073,Gn(O,0,2.9,3.85),-3.05),f(F,"plain",Ct.brick,O-.7,O+.7,6.2,8.9,-.02,.1),d(F,"plain",Ct.glass,[[O-.5,6.4],[O+.5,6.4],[O+.5,8.7],[O-.5,8.7]],.11),f(F,"ashlar",Ct.ash,O-.85,O+.85,8.9,9.15,-.02,.14);for(const O of[0,12])f(F,"ashlar",Ct.ash,O-.45,O+.45,-.3,10.4,0,.1);for(const O of[3.95,7.75])D(F,O,-.3,3.9,.9),f(F,"ashlar",Ct.ash,O-.6,O+.6,3.8,4.15,0,.14);for(const O of[2.05,5.85,9.65])I(F,O,0,2.9,5.25,.32);for(const O of[-12.3,-.3])f(Rn([O,L],[0,-1]),"ashlar",Ct.ash,-.5,.5,-.3,10.4,0,.12);const Y=Ne(-.3,19.2,-36.3,-20.2);h("rubble",Ct.wall,Y,-.6,11.8,{key:"ashlar",color:Ct.grey}),h("rubble",Ct.wall,Ne(-.3,3.4,-20.2,-12.3),-.6,10.4,{key:"ashlar",color:Ct.grey}),A(-.3,11.4,-36.3,-20.2,11.8,14,Ct.tile);for(const[O,G]of[[[11.4,-35.85],[18.75,-35.85]],[[18.75,-35.85],[18.75,-20.65]]])h("rubble",Ct.wall,M(O,G,.9),11.7,12.7,{key:"ashlar",color:Ct.ash});const tt=_([-.3,-36.3],[19.2,-36.3],[9,-28]);for(const O of[4.3,11.3])T(tt.F,O,6.6,1.9,2.4,{glass:Ct.glass,rim:.14}),T(tt.F,O,2.4,1.2,3.1,{arch:2});const at=_([19.2,-36.3],[19.2,-20.2],[9,-28]);for(const O of[3.5,9.5])T(at.F,O,6.6,1.8,2.4,{glass:Ct.glass,rim:.14});T(at.F,6.5,2.4,1.1,3,{arch:2}),f(Rn([19.2,-36.3],[1,0]),"ashlar",Ct.ash,-.5,.5,-.3,11.8,0,.14),f(Rn([-.3,-36.3],[0,-1]),"ashlar",Ct.ash,-.9,.9,-.3,11.8,0,.14);const pt=_([-24.1,-34.6],[-24.1,-12.3],[-10,-22]);for(const O of[5,14.5])T(pt.F,O,5.6,.9,1.9,{rim:.16});const J=_([-24.2,L],[-12.3,L],[-18,-22]);for(const O of[3.4,8.9])T(J.F,O,5.6,.9,1.9,{rim:.16});f(Rn([-24.2,L],[0,-1]),"ashlar",Ct.ash,-.5,.5,-.3,9.9,0,.14);const nt=_([-23.3,-12.3],[3.4,-12.3],[-10,-24]);T(nt.F,7.5,.1,1.5,3.4,{arch:2,rim:.22}),T(nt.F,13.1,2.4,1.1,3.2,{arch:2,rim:.22}),T(nt.F,22.2,.1,2.4,3.6,{arch:2,rim:.3}),T(nt.F,18.4,6,.9,2,{rim:.16}),g(Ne(-24.2,-20.2,L,-12.3),10.4),g(Ne(-20.2,-12.3,L,-12.3),12.3),g(Ne(-12.3,-.3,L,-12.3),13.4),g(Ne(-.3,11.4,-36.3,-20.2),14.3),g([[11.4,-36.3],[19.2,-36.3],[19.2,-20.2],[3.4,-20.2],[3.4,-12.3],[-.3,-12.3],[-.3,-20.2],[11.4,-20.2]],12.8);const St=[[3.4,-20.2],[16.7,-20.2],[15.7,30.5],[3.4,30.5]];h("rubble",Ct.wall,St,-.6,8.7,{key:"ashlar",color:Ct.grey});const Z=_([15.7,30.5],[16.7,-20.2],[8,5]);for(const[O,G]of[[[16.7,-20.2],[15.7,30.5]],[[3.4,-20.2],[3.4,30.5]]]){const et=Math.sign(O[0]-8),C=[O[0]-et*.45,O[1]],b=[G[0]-et*.45,G[1]];h("rubble",Ct.wall,M(C,b,.9),8.6,9.7,{key:"ashlar",color:Ct.ash}),N([C[0],C[1]+.2],[b[0],b[1]-.2],9.7,1)}for(const[O,G,et]of[[2.3,2.6,6.1],[8.4,2.3,6.6],[13.2,2.4,5.8],[20.7,2.7,6.6],[27.3,2.4,6.2],[32.3,2.3,5.9],[39.6,2.6,6.4],[45.3,2.4,6]])E(Z.F,O,1.5,G,et),(O<40||O>44)&&T(Z.F,O,1.5+et-1.9,.55,1.6,{rim:.14});for(const[O,G,et,C]of[[5.4,2,2.4,2.8],[17,.5,3,2.2],[24,4.5,2.2,2.6],[35.6,3.2,2.6,2.4],[42.6,.6,2.8,2],[48.2,5.5,2,1.8]])d(Z.F,"banded",Ct.light,[[O-et/2,G],[O+et/2,G],[O+et/2,G+C],[O-et/2,G+C]],.04);const it=_([3.4,-12.3],[3.4,19.1],[8,5]);for(const O of[3,10,17,25.5])T(it.F,O,2.6,1.2,3.3,{arch:2,rim:.22});for(const O of[6.5,21.5])T(it.F,O,.1,1.6,3.3,{arch:1,rim:.25});g(St,10.7),a.face("plain",Ct.glass,[0,1,0],[7.8,8.95,4],[12.4,8.95,4],[12.4,8.95,16],[7.8,8.95,16]);for(let O=0;O<5;O++)u("plain",Ct.iron,7.8,12.4,8.95,9.07,3.94+3*O,4.06+3*O);for(const[O,G]of[[[7.8,4],[12.4,16]],[[12.4,4],[7.8,16]]])h("plain",12039852,M(O,G,.14),9.06,9.18);u("plain",Ct.iron,7.6,7.8,8.7,9.1,4,16),u("plain",Ct.iron,12.4,12.6,8.7,9.1,4,16),u("plain",Ct.grey,5.4,6.6,8.7,9.6,-3,-1.6);const dt=Ne(-22.8,12.4,19.1,34.6);h("rubble",Ct.wall,dt,-.6,9.2,{key:"ashlar",color:Ct.grey});const ut=_([-22.8,34.6],[12.4,35],[-5,26]);for(const O of[6,12.6,19,25.5,31.5])T(ut.F,O,5.5,.8,1.8,{rim:.16});for(const O of[10,24])T(ut.F,O,2.2,.7,1.7,{rim:.16});D(ut.F,.45,-.3,9.2,.9);const k=_([-22.8,19.1],[-22.8,34.6],[-5,26]);for(const O of[5,11])T(k.F,O,4.5,.8,1.8,{rim:.16});D(k.F,k.len-.45,-.3,9.2,.9);for(const[O,G]of[[[-22.3,19.6],[12,19.6]],[[-22.3,34.1],[12,34.5]],[[-22.3,19.6],[-22.3,34.1]]])h("rubble",Ct.wall,M(O,G,.9),9.1,10.1,{key:"ashlar",color:Ct.ash});g(dt,10.3),u("plain",Ct.lift,-5.6,-1.8,-.6,14.4,19.1,22.9,{color:Ct.grey});const lt=Rn([-1.8,19.1],[0,-1]);d(lt,"plain",Ct.glass,[[.9,1.8],[2.1,1.8],[2.1,12.4],[.9,12.4]],.04),f(lt,"plain",Ct.grey,-.1,3.9,14.2,14.7,-.1,.1),u("ashlar",Ct.ash,-5.7,-1.7,14.3,14.63,19,23),u("plain",Ct.grey,-5.5,-1.9,14.63,14.69,19.2,22.8),u("plain",Ct.dark,-4.47,-2.97,9.18,11.55,22.89,22.96),u("plain",Ct.iron,-3.75,-3.69,9.18,11.55,22.95,22.98),g(Ne(-5.7,-1.7,19,23),14.7);{const O=Rn([3.2,15.8],[0,-1]),G=[];for(let C=17;C>=0;C-=.9)G.push([C,C<4.6||C>13.6?4.2+m()*1.8:6+m()*2.4]);const et=[Gn(4.8,0,3,4.9),Gn(10.8,0,2.6,3.8),[[7.3,4.2],[8.2,4.2],[8.2,5.6],[7.3,5.6]]];p("banded",Ct.light,O,[[0,-.6],[17,-.6],...G,[0,5.4]],et,1.15);for(const C of et)d(O,"plain",5063479,C,-1.1);g(Ne(-13.8,3.2,15.8,17),8.5)}const st=[[15.7,30.5],[19.5,30.9],[22.9,33.7],[22.8,38.9],[19.4,41.5],[15.1,41.2],[12.7,39.3],[12.4,35]];h("ashlar",Ct.tower,st,-.6,11.4,{key:"ashlar",color:Ct.tower}),h("ashlar",Ct.tower,Xa(st,.28),10.95,11.8,{key:"ashlar",color:Ct.tower}),h("ashlar",Ct.tower,Xa(st,.02),11.8,12.35,{key:"ashlar",color:Ct.grey});for(const O of[2,4,5]){const G=_(st[O],st[(O+1)%8],[17.7,36]);T(G.F,G.len/2,6.4,.4,1.5,{rim:.1})}g(st,12.4);{const O=[-23.3,-12.3],G=[-22.8,19.1],et=Math.hypot(G[0]-O[0],G[1]-O[1]),C=Math.ceil(et/1.5);for(let b=0;b<C;b++){const W=ci(O,G,b/C),K=ci(O,G,(b+1)/C);h("rubble",Ct.light,M(W,K,.95),-.6,2.5+m()*.7)}g(M(O,G,1),3.2)}{const et=o(-6.2,-50),C=-44,b=-.12,W=Math.ceil((b-et)/.17),K=.32;u("rubble",Ct.wall,-8-.4,-4.4+.4,et-1,b,C,-41.6,{key:"ashlar",color:Ct.grey});for(let Q=0;Q<W-1;Q++){const $=b-(Q+1)*.17;u("ashlar",Ct.ash,-8,-4.4,et-1,$,C-(Q+1)*K,C-Q*K)}u("plain",Ct.wood,-8,-4.4,b-.22,b,-41.6,-34.6);for(const Q of[-8,-4.4])N([Q,-41.6],[Q,-34.9],b,1,1.8),N([Q,C],[Q,C-W*K],b,1,1.8,b-W*.17);g(Ne(-8-.6,-4.4+.6,C,-34.6),b),g(Ne(-8-.6,-4.4+.6,C-W*K,C),-1.2)}const ht=(O,G,et=10)=>Math.min(...Array.from({length:et+1},(C,b)=>o(...ci(O,G,b/et)))),ft=Ne(7.7,18.8,-59.6,-46.9);{h("rubble",Ct.wall,ft,ht([7.7,-59.6],[18.8,-46.9])-1.6,-1.3,{key:"ashlar",color:Ct.grey});for(const[et,C,b,W]of[[7.7,8.3,-59.6,-46.9],[18.2,18.8,-59.6,-46.9],[8.3,18.2,-59.6,-59],[8.3,18.2,-47.5,-46.9]])u("rubble",Ct.wall,et,C,-1.3,-.65,b,W,{key:"ashlar",color:Ct.ash});u("plain",Ct.grey,9.5,13.5,-1.3,-.7,-57.8,-55.4);const O=_([18.8,-59.6],[18.8,-46.9],[13,-53]);T(O.F,6.4,o(18.8,-53)+.1,1.4,2.9,{arch:2,rim:.22});for(const et of[2.4,10.4])T(O.F,et,-3.6,.45,1.5,{rim:.12});for(const et of[.4,12.3])D(O.F,et,o(18.8,-53)-.5,-1.3,.7);const G=_([7.7,-59.6],[18.8,-59.6],[13,-53]);for(const et of[3.2,8])T(G.F,et,o(13,-59.6)+2.6,.45,1.5,{rim:.12});for(const et of[.4,10.7])D(G.F,et,o(13,-59.6)-.5,-1.3,.7);u("rubble",Ct.wall,15.7,18.3,ht([17,-46.9],[17,-38.7])-1.6,-.6,-46.9,-38.7,{key:"ashlar",color:Ct.grey}),g(ft,-.6),g(Ne(15.7,18.3,-46.9,-38.7),-.6)}{const G=o(-7.7,-59.6),et=29.7,C=7.7- -7.7,b=Rn([7.7,-59.6],[0,-1]),W=[];for(let yt=0;yt<et;yt+=1.2)W.push(yt);W.push(et);const K=W.map(yt=>{const Ft=7.7-yt;return Math.abs(yt-C)<3.6?G+5:o(Ft,-59.6)+3.5-(m()<.25?.25+m()*.7:m()*.15)-Math.max(0,yt-24)*.3}),Q=yt=>{const Ft=Math.min(W.length-2,Math.max(0,W.findIndex(j=>j>yt)-1));return K[Ft]+(K[Ft+1]-K[Ft])*(yt-W[Ft])/(W[Ft+1]-W[Ft])},$=ht([7.7,-59.6],[-22,-59.6],20)-1.6;p("rubble",Ct.light,b,[[0,$],[et,$],...W.map((yt,Ft)=>[yt,K[Ft]]).reverse()],[Gn(C,G,3.2,3.9,!0)],1),f(b,"ashlar",Ct.ash,C-2.1,C-1.4,G,G+3.7,-.1,.14),f(b,"ashlar",Ct.ash,C+1.4,C+2.1,G,G+3.7,-.1,.14),y(b,0,et-2.5,Q,-.65,0,1);const mt=(yt,Ft)=>Math.max(...W.map((j,At)=>j>=yt&&j<=Ft?K[At]:-99))+1;g(Ne(-22,-9.3,-60.3,-58.5),mt(et-12.7,et)),g(Ne(-6,7.7,-60.3,-58.5),mt(0,13.7));const gt=Rn([-22,-59.6],[-1,0]),Mt=22.1,Et=[];for(let yt=0;yt<Mt;yt+=1.3)Et.push(yt);Et.push(Mt);const xt=Et.map(yt=>o(-22,-59.6+yt)+2.9-(m()<.3?.3+m()*.8:m()*.2)-yt*.03),Tt=ht([-22,-59.6],[-22,-37.5])-1.4;p("rubble",Ct.light,gt,[[0,Tt],[Mt,Tt],...Et.map((yt,Ft)=>[yt,xt[Ft]]).reverse()],[],1),y(gt,1,Mt-3,yt=>{const Ft=Math.min(Et.length-2,Math.max(0,Et.findIndex(j=>j>yt)-1));return xt[Ft]},-.65,0,1),g(Ne(-22.6,-21,-59.6,-37.5),Math.max(...xt)+1);const kt=ht([-24.2,-61.6],[-19.8,-57.6])-1.6,It=o(-22,-59.6);u("rubble",Ct.wall,-24.2,-22,kt,It+4.4,-61.6,-57.6),u("rubble",Ct.wall,-22,-19.8,kt,It+3.4,-61.6,-57.6);for(const[yt,Ft]of[[-24.2,-61.6],[-23.4,-58.4],[-22.2,-61.6]])u("rubble",Ct.wall,yt,yt+.9,It+4.4,It+5.3-m()*.4,Ft,Ft+.9);g(Ne(-24.2,-19.8,-61.6,-57.6),It+5.3)}function q(O,G,et,C,b=()=>!1){const W=[];O.forEach(($,mt)=>{if(!mt)return W.push($);const gt=O[mt-1],Mt=Math.max(1,Math.ceil(Math.hypot($[0]-gt[0],$[1]-gt[1])/2.8));for(let Et=1;Et<=Mt;Et++)W.push(ci(gt,$,Et/Mt))});const K=($,mt)=>{const gt=W[Math.max(0,$-1)],Mt=W[Math.min(W.length-1,$+1)],Et=Math.hypot(Mt[0]-gt[0],Mt[1]-gt[1]);return[W[$][0]-(Mt[1]-gt[1])/Et*mt,W[$][1]+(Mt[0]-gt[0])/Et*mt]},Q=($,mt,gt,Mt)=>{for(let Et=0;Et<W.length-1;Et++){const xt=[K(Et,$),K(Et,mt),K(Et+1,mt),K(Et+1,$)];a.face("cobble",Mt,[0,1,0],...xt.map(Tt=>[Tt[0],o(...Tt)+gt,Tt[1]]))}};Q(-G/2,G/2,.1,16773852);for(const $ of[-et,et])Q($-.25,$+.25,.13,11774875);for(const $ of C){const mt=$<0?1.1:.7;for(let gt=0;gt<W.length-1;gt++){const Mt=K(gt,$*(G/2+.55)),Et=K(gt+1,$*(G/2+.55));if(b(Mt)||b(Et))continue;const xt=Math.min(o(...Mt),o(...Et));h("rubble",Ct.talus,M(Mt,Et,.8),xt-.8,o(...ci(Mt,Et,.5))+mt+m()*.15,{key:"rubble",color:Ct.talus})}}}q([[46.5,55.8],[41.4,47.5],[36.4,-9.6],[33.4,-49.7],[23.7,-65.9],[10,-76.3],[3.6,-86.7],[-.5,-89.4],[-3.6,-89.6],[-6.8,-87.5]],4.9,.95,[-1]),q([[-6.8,-87.5],[-7.9,-54.5],[-7.9,-48.4]],3.5,.7,[-1,1],O=>O[1]>-61);const ot=a.flush();return ot.name="Castello normanno-svevo",ot.position.set(e[0],s,e[1]),ot.rotation.y=n,i.add(ot),v}function bf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=tu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function tu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ve(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ef=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,So=(i,t,e)=>typeof i=="number"?i:i(t,e);function Ae(i,t,e){const n=e*Math.PI/180,s=Math.sin(n),r=Math.cos(n),o=(h,u)=>[i+s*h+r*u,t-r*h+s*u],a=(h,u,f)=>{const[d,p]=o(h,f);return[d,u,p]};return{p2:o,p3:a,rect:(h,u,f,d)=>[o(h,f),o(u,f),o(u,d),o(h,d)],matrix:(h,u,f)=>new Gt().makeRotationY(-n).setPosition(...a(h,u,f))}}function Yt(i,t="plaster"){const e=t==="stone"||t==="roof"?ys(t):null,n=new Hn({color:i,map:e});return t==="smooth"?n:On(n,t==="roof"?"tiles":"plaster")}class Ss{parts=new Map;loose=new Map;tri(t,e,n,s){this.loose.has(t)||this.loose.set(t,[]),this.loose.get(t).push(...e,...n,...s)}quad(t,e,n,s,r){this.tri(t,e,n,s),this.tri(t,e,s,r)}face(t,e,...n){const[s,r,o]=n.map(c=>new V(...c)),l=r.sub(s).cross(o.sub(s)).dot(new V(...e))<0?[...n].reverse():n;for(let c=1;c<l.length-1;c++)this.tri(t,l[0],l[c],l[c+1])}add(t,e,n){const s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}walls(t,e,n,s,r=!1){const o=(Ef(e)>0?1:-1)*(r?-1:1);e.forEach((a,l)=>{const c=e[(l+1)%e.length],h=[(c[1]-a[1])*o,0,(a[0]-c[0])*o];this.face(t,h,[a[0],So(n,...a),a[1]],[c[0],So(n,...c),c[1]],[c[0],So(s,...c),c[1]],[a[0],So(s,...a),a[1]])})}cap(t,e,n,s=[],r=!1){const o=l=>l.map(c=>new wt(...c)),a=[...e,...s.flat()];for(const l of nn.triangulateShape(o(e),s.map(o)))this.face(t,[0,r?-1:1,0],...l.map(c=>[a[c][0],n,a[c][1]]))}prism(t,e,n,s,r=t){this.walls(t,e,n,s),this.cap(r,e,s)}band(t,e,n,s,r){const o=ke(e,r);this.walls(t,o,n,s),this.cap(t,o,s,[e]),this.cap(t,o,n,[e],!0)}roof(t,e,n,[s,r,o,a],l,c,{hip0:h=0,hip1:u=0,over:f=.35,ridgeV:d=(o+a)/2}={}){const p=(c-l)/Math.max(d-o,a-d),v=p*f,g=s-f,m=r+f,x=o-f,M=a+f,_=l-v,T=n.p3(h?s+h:g,c,d),E=n.p3(u?r-u:m,c,d),I=[n.p3(g,_,x),n.p3(m,_,x),n.p3(m,_,M),n.p3(g,_,M)],D=[0,1,0];this.face(t,D,I[0],I[1],E,T),this.face(t,D,I[3],I[2],E,T);const y=(N,R,U,X,z,w)=>{if(N)return this.face(t,D,U,X,z);const A=n.p3(w,0,0),P=n.p3(0,0,0);this.face(e,[A[0]-P[0],0,A[2]-P[2]],n.p3(R,l,o),n.p3(R,l,a),n.p3(R,c,d))};y(h,s,I[0],I[3],T,-1),y(u,r,I[1],I[2],E,1);const S=[0,-1,0];this.face(t,S,I[0],I[1],E,T),this.face(t,S,I[3],I[2],E,T)}panel(t,e,n,s,r,o,a=.06,l=0){const c=Math.hypot(...o),h=[o[0]/c*a,o[1]/c*a],u=(d,p)=>[e[0]+(n[0]-e[0])*d+h[0],p,e[1]+(n[1]-e[1])*d+h[1]],f=l?Array.from({length:9},(d,p)=>{const v=Math.PI*p/8;return u((1+Math.cos(v))/2,r-l+l*Math.sin(v))}):[u(1,r),u(0,r)];this.face(t,[o[0],0,o[1]],u(0,s),u(1,s),...f)}build(t){const e=new zi;for(const n of new Set([...this.parts.keys(),...this.loose.keys()])){const s=this.parts.get(n)??[],r=this.loose.get(n);if(r){const a=new ye;a.setAttribute("position",new $t(r,3)),a.computeVertexNormals(),s.push(a)}if(!t[n])throw new Error(`Materiale mancante: ${n}`);const o=new Pe(a_(bf(s)),t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}}function a_(i,t=4.8){const e=i.getAttribute("position"),n=new Float32Array(e.count*2),[s,r,o]=[new V,new V,new V],a=new V,l=new V,c=new V(0,1,0);for(let h=0;h<e.count;h+=3){const u=[s,r,o].map((f,d)=>f.fromBufferAttribute(e,h+d));a.subVectors(r,s).cross(l.subVectors(o,s)).normalize(),l.crossVectors(c,a),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),a.cross(l),u.forEach((f,d)=>{n[2*(h+d)]=f.dot(l)/t,n[2*(h+d)+1]=f.dot(a)/t})}return i.setAttribute("uv",new Ve(n,2))}function ke(i,t){const e=Ef(i)>0?1:-1,n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,(r[0]-o[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),l=s(r,i[(o+1)%n]),c=t/Math.max(.35,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*c,r[1]+(a[1]+l[1])*c]})}const Rr=[130.4,70.7],vr=57.1194*Math.PI/180,ko=(i,t)=>[Rr[0]+Math.cos(vr)*i+Math.sin(vr)*t,Rr[1]-Math.sin(vr)*i+Math.cos(vr)*t],c_=[[41.62,35.36],[40.49,44.74],[26.05,43.54],[25.45,47.84],[19.05,46.79],[14.17,75.75],[12.43,76.69],[5.42,75.7],[3.02,70.31],[1.91,65.11],[9.2,66.12],[9.34,66.78],[12.22,66.67],[15.32,48.39],[7.51,45.97],[7.94,44.25],[9.05,44.13],[10.21,33.87],[25.9,34.6],[26.98,22.32],[15.44,21.93],[15.63,13.44],[27.78,14.02],[27.84,3.58],[40.23,1.75],[41.74,14.85]],bn={u:-.085,v:-30.325,turn:Math.atan2(1.67,23.37)},_r=i=>bn.v+(i-bn.u)*Math.tan(bn.turn);function bo(i,t,e,n){const s=o=>n?o[t]>=e:o[t]<=e,r=[];return i.forEach((o,a)=>{const l=i[(a+1)%i.length];if(s(o)&&r.push(o),s(o)!==s(l)){const c=(e-o[t])/(l[t]-o[t]);r.push([o[0]+(l[0]-o[0])*c,o[1]+(l[1]-o[1])*c])}}),r}function ks(i,t,e,n,s){let r=i;return r=bo(r,0,t,!0),r=bo(r,0,e,!1),r=bo(r,1,n,!0),r=bo(r,1,s,!1),r}const eu=[15983300,14929846,15058318,15785929,14394498,15258555,14469549,15325632],nu=3.4;function l_(i,t,{ring:e,h:n,kind:s,seed:r}){const o=En(r),a=e.map(E=>t(...E)),l=Math.min(...a),c=a.reduce((E,I)=>E+I,0)/a.length+n,{planes:h,rise:u}=wl(e,s,.3,o),f=new Ot(eu[Math.floor(o()*eu.length)]).multiplyScalar(.94+o()*.12),d=[f.r,f.g,f.b],p=l-1,v=1-Math.floor(o()*8)/8,g=Math.floor(o()*8)/8,m=nn.isClockWise(e.map(E=>new wt(...E)))?-1:1;e.forEach((E,I)=>{const D=e[(I+1)%e.length],y=Math.hypot(D[0]-E[0],D[1]-E[1]);if(y<.5)return;const S=Math.max(1,Math.round(y/nu)),N=[(D[1]-E[1])*-m,0,(E[0]-D[0])*-m],R=mf(E,D,h);for(let U=0;U<R.length-1;U++){const X=R[U],z=R[U+1];if(z-X<.001)continue;const w=Y=>[E[0]+(D[0]-E[0])*Y,E[1]+(D[1]-E[1])*Y],[A,P]=[w(X),w(z)],L=c+gs(h,w(X+(z-X)*.001)),F=c+gs(h,w(z-(z-X)*.001)),H=Y=>v-(c-Y)/(nu*1.03*8);i.poly("plaster",N,[[A[0],p,A[1]],[P[0],p,P[1]],[P[0],F,P[1]],[A[0],L,A[1]]],d,[[g+S*X/8,H(p)],[g+S*z/8,H(p)],[g+S*z/8,H(F)],[g+S*X/8,H(L)]])}});const x=.85+o()*.2;for(const{plane:E,triangle:I}of Tl(e,[],h))i.poly("roof",[0,1,0],I.map(([D,y])=>[D,c+je(E,[D,y]),y]),[x,x*.98,x*.96]);const[M,_]=[e.reduce((E,I)=>E+I[0],0)/e.length,e.reduce((E,I)=>E+I[1],0)/e.length],T=[M+(o()-.5)*2,_+(o()-.5)*3];if(o()<.75){const E=c+gs(h,T)-.25;i.box("wall",[T[0]-.3,T[0]+.3],[E,E+1.5],[T[1]-.3,T[1]+.3],14272171),i.box("dark",[T[0]-.34,T[0]+.34],[E+1.5,E+1.62],[T[1]-.34,T[1]+.34],4864819)}return{ring:e,top:c+u+1.7}}function qa(i,t,[e,n,s,r],o,a=1.8){const l=(f,d)=>Math.hypot(f[0]-d[0],f[1]-d[1]),c=Math.max(1,Math.ceil(Math.max(l(e,n),l(r,s))/a)),h=Math.max(1,Math.ceil(Math.max(l(n,s),l(e,r))/a)),u=(f,d)=>{const p=(1-d)*((1-f)*e[0]+f*n[0])+d*((1-f)*r[0]+f*s[0]),v=(1-d)*((1-f)*e[1]+f*n[1])+d*((1-f)*r[1]+f*s[1]);return[p,t(p,v)+.05,v]};for(let f=0;f<c;f++)for(let d=0;d<h;d++){const p=[u(f/c,d/h),u((f+1)/c,d/h),u((f+1)/c,(d+1)/h),u(f/c,(d+1)/h)];i.poly("paving",[0,1,0],p,o,p.map(([v,,g])=>[v/6.4,g/6.4]))}}function h_(i,t,e,n){const s=ke(e,-.9),r=(a,l)=>t(a,l)+3.2+2*(.5+.5*Math.sin(a*.55+l*.9)),o=[.66,.6,.54];for(const a of n){const l=e[a],c=e[(a+1)%e.length],h=s[a],u=s[(a+1)%e.length];i.poly("stone",[c[1]-l[1],0,-(c[0]-l[0])],[[l[0],t(...l)-.8,l[1]],[c[0],t(...c)-.8,c[1]],[c[0],r(...c),c[1]],[l[0],r(...l),l[1]]],o),i.poly("stone",[-(c[1]-l[1]),0,c[0]-l[0]],[[h[0],t(...h)-.8,h[1]],[u[0],t(...u)-.8,u[1]],[u[0],r(...u),u[1]],[h[0],r(...h),h[1]]],[o[0]*.9,o[1]*.9,o[2]*.9]),i.poly("stone",[0,1,0],[[l[0],r(...l),l[1]],[c[0],r(...c),c[1]],[u[0],r(...u),u[1]],[h[0],r(...h),h[1]]],[o[0]*1.1,o[1]*1.08,o[2]*1.05])}return{ring:e,top:Math.max(...e.map(a=>r(...a)))+.6}}function u_(i,t){const e=c_,s=[{ring:ks(e,27.8,45,1,24),h:8.2,kind:"gable",seed:11},{ring:ks(e,27.8,45,24,50),h:7.6,kind:"gable",seed:12},{ring:ks(e,15.5,27.9,13,22.3),h:7.4,kind:"hip",seed:13},{ring:ks(e,7,27,34.2,49),h:8,kind:"gable",seed:14},{ring:ks(e,0,20,49,66.5),h:7,kind:"gable",seed:15},{ring:ks(e,0,20,66.5,80),h:7.4,kind:"hip",seed:16},{ring:[[13.6,-2.2],[28.3,-2.2],[27.78,14.02],[15.63,13.44],[15.63,9.3],[13.5,9.3]],h:8.2,kind:"hip",seed:17}].map(a=>l_(i,t,a)),o=h_(i,t,[[13.56,-17.67],[24.66,-16.77],[24.97,-8.73],[28.59,-8.63],[28.3,-2.2],[13.6,-2.2]],[0,1,2,3]);return s.push({...o,holes:[[[14.5,-16.6],[24,-15.8],[24.1,-9],[27.7,-9],[27.5,-2.2],[14.5,-2.2]]]}),qa(i,t,[[14.4,-16.3],[24,-15.5],[24.1,-9.4],[14.4,-9.4]],[.55,.5,.45]),qa(i,t,[[14.4,-9.4],[27.7,-9.4],[27.5,-3.1],[14.4,-3.1]],[.55,.5,.45]),qa(i,t,[[12.7,22.1],[26.8,22.4],[25.8,34.4],[11.9,33.9]],[.8,.76,.7]),s}const f_={stone:8,roof:4.8,plaster:6,wall:6,dark:6,paving:6.4};class wf{o;ea;ed;constructor(t,e,n){this.o=t,this.ea=e,this.ed=n}p([t,e,n]){return[this.o[0]+t*this.ea[0]+n*this.ed[0],e,this.o[1]+t*this.ea[1]+n*this.ed[1]]}d([t,e,n]){return[t*this.ea[0]+n*this.ed[0],e,t*this.ea[1]+n*this.ed[1]]}}const Eo=new Ot,d_=(i,t=1)=>typeof i!="number"?[i[0]*t,i[1]*t,i[2]*t]:(Eo.setHex(i),[Eo.r*t,Eo.g*t,Eo.b*t]);class p_{frame=null;data=new Map;bucket(t){return this.data.has(t)||this.data.set(t,{p:[],n:[],c:[],uv:[]}),this.data.get(t)}get triangles(){let t=0;for(const e of this.data.values())t+=e.p.length/9;return t}poly(t,e,n,s,r){const o=this.frame;let a=o?n.map(g=>o.p(g)):n;const l=o?o.d(e):e,c=[0,0,0];for(let g=0;g<a.length;g++){const m=a[g],x=a[(g+1)%a.length];c[0]+=(m[1]-x[1])*(m[2]+x[2]),c[1]+=(m[2]-x[2])*(m[0]+x[0]),c[2]+=(m[0]-x[0])*(m[1]+x[1])}const h=Math.hypot(...c);if(h<1e-9)return;let u=a.map((g,m)=>m);c[0]*l[0]+c[1]*l[1]+c[2]*l[2]<0&&(u=u.reverse(),c[0]=-c[0],c[1]=-c[1],c[2]=-c[2]);const f=[c[0]/h,c[1]/h,c[2]/h];a=u.map(g=>a[g]);const d=r?u.map(g=>r[g]):this.drape(t,f,a),p=this.bucket(t),v=d_(s);for(let g=1;g<a.length-1;g++)for(const m of[0,g,g+1])p.p.push(...a[m]),p.n.push(...f),p.c.push(...v),p.uv.push(...d[m])}drape(t,e,n){const s=f_[t];let r=[e[2],0,-e[0]];const o=Math.hypot(r[0],r[2]);o<.001?r=[1,0,0]:r=[r[0]/o,0,r[2]/o];const a=[e[1]*r[2]-e[2]*r[1],e[2]*r[0]-e[0]*r[2],e[0]*r[1]-e[1]*r[0]];return n.map(l=>[(l[0]*r[0]+l[1]*r[1]+l[2]*r[2])/s,(l[0]*a[0]+l[1]*a[1]+l[2]*a[2])/s])}quad(t,e,n,s,r,o,a,l){this.poly(t,e,[n,s,r,o],a,l)}box(t,[e,n],[s,r],[o,a],l,c={}){const h=(u,f,d)=>[u,f,d];this.poly(t,[1,0,0],[h(n,s,o),h(n,s,a),h(n,r,a),h(n,r,o)],l),this.poly(t,[-1,0,0],[h(e,s,o),h(e,s,a),h(e,r,a),h(e,r,o)],l),this.poly(t,[0,1,0],[h(e,r,o),h(n,r,o),h(n,r,a),h(e,r,a)],l),this.poly(t,[0,0,1],[h(e,s,a),h(n,s,a),h(n,r,a),h(e,r,a)],l),c.back!==!1&&this.poly(t,[0,0,-1],[h(e,s,o),h(n,s,o),h(n,r,o),h(e,r,o)],l),c.bottom&&this.poly(t,[0,-1,0],[h(e,s,o),h(n,s,o),h(n,s,a),h(e,s,a)],l)}walls(t,e,n,s,r,o={}){const a=o.closed??!0,l=a?m_(e)>0?1:-1:o.side??1,c=a?e.length:e.length-1;for(let h=0;h<c;h++){const u=e[h],f=e[(h+1)%e.length],d=Math.hypot(f[0]-u[0],f[1]-u[1]);if(d<.001)continue;const p=[(f[1]-u[1])*l,0,(u[0]-f[0])*l],v=[[u[0],n(...u),u[1]],[f[0],n(...f),f[1]],[f[0],s(...f),f[1]],[u[0],s(...u),u[1]]];this.poly(t,p,v,r,o.uvOf?.(h,d,Math.min(v[0][1],v[1][1]),Math.max(v[2][1],v[3][1])))}}cap(t,e,n,s,r=!1){const o=e.map(([a,l])=>new wt(a,l));for(const[a,l,c]of nn.triangulateShape(o,[]))this.poly(t,[0,r?-1:1,0],[[e[a][0],n,e[a][1]],[e[l][0],n,e[l][1]],[e[c][0],n,e[c][1]]],s)}meshes(t){const e=new zi;for(const[n,s]of this.data){const r=new ye;r.setAttribute("position",new $t(s.p,3)),r.setAttribute("normal",new $t(s.n,3)),r.setAttribute("color",new $t(s.c,3)),r.setAttribute("uv",new $t(s.uv,2));const o=new Pe(r,t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}}const m_=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;function Tf(i,t,e){if(typeof document>"u")return null;const n=En(t),s=document.createElement("canvas");s.width=s.height=i;const r=s.getContext("2d");r.fillStyle=e.mortar,r.fillRect(0,0,i,i);const o=e.palette.reduce((d,[p])=>d+p,0),a=()=>{let d=n()*o;for(const[p,v]of e.palette)if(d-=p,d<=0)return v;return e.palette[0][1]},l=[];for(let d=0;d<i;){const p=e.courses[Math.floor(n()*e.courses.length)];l.push(i-d-p<e.courses[0]*.6?i-d:p),d+=l[l.length-1]}let c=0;for(const d of l){const p=[];for(let g=0;g<i;){const m=e.blocks[0]+n()*(e.blocks[1]-e.blocks[0]);p.push(i-g-m<e.blocks[0]*.6?i-g:m),g+=p[p.length-1]}let v=0;for(const g of p){const[m,x,M]=a(),_=(n()-.5)*11,T=r.createLinearGradient(0,c,0,c+d);T.addColorStop(0,`rgb(${m+_+10},${x+_+9},${M+_+8})`),T.addColorStop(1,`rgb(${m+_-8},${x+_-8},${M+_-8})`),r.fillStyle=T,r.fillRect(v+1.5,c+1.5,g-3,d-3),v+=g}c+=d}for(let d=0;d<e.stains;d++){const p=n()*i,v=6+n()*26,g=60+n()*260,m=n()*i,x=r.createLinearGradient(0,m,0,m+g);x.addColorStop(0,"rgba(70,60,50,0)"),x.addColorStop(.3,`rgba(70,60,50,${.05+n()*.1})`),x.addColorStop(1,"rgba(70,60,50,0)"),r.fillStyle=x,r.fillRect(p,m,v,g),m+g>i&&r.fillRect(p,m-i,v,g)}const h=r.getImageData(0,0,i,i),u=h.data;for(let d=0;d<u.length;d+=4){const p=(n()-.5)*e.grain;u[d]+=p,u[d+1]+=p,u[d+2]+=p}r.putImageData(h,0,0);const f=new vl(s);return f.wrapS=f.wrapT=Si,f.colorSpace=We,f.anisotropy=4,f}const g_=()=>Tf(1024,4417,{mortar:"#a69c8b",courses:[38,44,50,56],blocks:[75,190],grain:14,stains:44,palette:[[60,[208,198,181]],[16,[196,189,175]],[12,[216,197,174]],[3,[178,171,159]],[2,[206,174,146]],[9,[222,214,198]]]}),v_=()=>Tf(1024,8821,{mortar:"#8d857a",courses:[86,104,120,138],blocks:[96,230],grain:16,stains:0,palette:[[60,[204,197,184]],[20,[192,187,176]],[10,[212,204,189]],[6,[178,171,160]],[4,[198,184,164]]]});function __(){const i=(t,e=16777215)=>new Hn({color:e,map:t,vertexColors:!0});return{stone:On(i(g_(),16183788),"plaster"),roof:On(i(ys("roof"),13413267),"tiles"),plaster:On(i(ys("plaster")),"plaster"),wall:On(i(null),"plaster"),dark:i(null),paving:i(v_())}}const Be={half:11.85,nave:5.35,aisle:12.7,eave:16.4,apex:18.1,cornice:9.2,outerEave:9.97,thick:1.6},he=i=>[i*1.34,i*1.31,i*1.26],ds=[.42,.41,.4],iu=[1.06,1.05,1.03],Af=2498848,x_=4073248,M_=5466249,el=2763312,su=2300180;function Ya(i,t,e,n,s=6){const r=n-e,o=(r*r+i*i)/(2*i),a=Math.acos((o-i)/o),l=[],c=[];for(let h=0;h<=s;h++){const u=a*h/s,f=i-o+o*Math.cos(u),d=e+o*Math.sin(u);c.push([f,d]),l.push([-f,d])}return[[-i,t],...l,...c.reverse().slice(1),[i,t]]}function y_(i,t,e,n,s){for(let r=0;r<t.length-1;r++)i.quad("stone",[0,0,1],[t[r][0],t[r][1],n],[t[r+1][0],t[r+1][1],n],[e[r+1][0],e[r+1][1],n],[e[r][0],e[r][1],n],s)}function S_(i,t,e,n,s,r,o){for(let a=0;a<t.length-1;a++){const[l,c]=[t[a],t[a+1]],h=r?-1:1,u=[h*((l[0]+c[0])/2-s[0]),h*((l[1]+c[1])/2-s[1]),0];i.quad("stone",u,[l[0],l[1],e],[c[0],c[1],e],[c[0],c[1],n],[l[0],l[1],n],o)}}function ru(i,t,e,n,s){const r=p=>p.map(([v,g])=>[v+t,g]),o=[...e.map(p=>r(Ya(p.hw,0,p.spring,p.apex))),r(Ya(n.hw,0,n.spring,n.apex))],a=[t,n.spring*.8],l=[0,...e.map(p=>p.depth),.04];e.forEach((p,v)=>y_(i,o[v],o[v+1],p.depth,he(p.tint))),o.forEach((p,v)=>S_(i,p,l[v],l[v+1],a,l[v+1]<l[v],he(v?.82:.92)));const c=o[o.length-1];i.poly("dark",[0,0,1],c.map(([p,v])=>[p,v,.05]),Af);const h=r(Ya(n.hw*.93,.05,n.spring,n.apex-.12));i.poly("dark",[0,0,1],h.map(([p,v])=>[p,v,.1]),x_);const u=n.spring;i.box("dark",[t-.025,t+.025],[.05,u],[.1,.13],el);const f=s,d=Math.floor((u-.4)/.6);for(let p=1;p<f;p++){const v=t-n.hw*.93+n.hw*1.86*p/f;Math.abs(v-t)>.06&&i.box("dark",[v-.014,v+.014],[.2,u],[.1,.12],su)}for(let p=0;p<=d;p++)i.box("dark",[t-n.hw*.93,t+n.hw*.93],[.3+p*.6-.014,.3+p*.6+.014],[.1,.12],su);for(const p of[t-.18,t+.18])Cl(i,p,1.24,.085,.14,"dark",9728071,12),i.box("dark",[p-.023,p+.023],[1.01,1.26],[.14,.21],11637600);for(const p of[-1,1])e.slice(0,3).forEach((v,g)=>{if(g===1)return;const m=(e[g].hw+e[g+1].hw)/2,x=t+p*m;i.box("stone",[x-.1,x+.1],[.15,v.spring-.22],[0,v.depth+.05],he(1.1)),i.box("stone",[x-.17,x+.17],[v.spring-.22,v.spring+.08],[0,v.depth+.1],he(1.04))})}function Cl(i,t,e,n,s,r,o,a=24){i.poly(r,[0,0,1],Array.from({length:a},(l,c)=>[t+n*Math.cos(c*2*Math.PI/a),e+n*Math.sin(c*2*Math.PI/a),s]),o)}function Oi(i,t,e,n,s,r,o,a=32){for(let l=0;l<a;l++){const c=l*2*Math.PI/a,h=(l+1)*2*Math.PI/a,u=(f,d)=>[t+f*Math.cos(d),e+f*Math.sin(d),r];i.quad("stone",[0,0,1],u(s,c),u(s,h),u(n,h),u(n,c),o),i.quad("stone",[Math.cos((c+h)/2),Math.sin((c+h)/2),0],[t+s*Math.cos(c),e+s*Math.sin(c),0],[t+s*Math.cos(h),e+s*Math.sin(h),0],u(s,h),u(s,c),he(.9))}}function b_(i,t){Cl(i,0,t,1.9,.06,"dark",M_,32);for(let n=-1;n<=1;n++){const s=n*1.9/2,r=Math.sqrt(1.9*1.9-s*s);i.box("dark",[s-.028,s+.028],[t-r,t+r],[.06,.09],el),i.box("dark",[-r,r],[t+s-.028,t+s+.028],[.06,.09],el)}Oi(i,0,t,1.9,1.9+.2,.1,he(.62)),Oi(i,0,t,1.9+.2,1.9+.75,.12,he(1.32)),Oi(i,0,t,1.9+.75,1.9+.87,.1,he(.7)),Oi(i,0,t,1.9+.87,1.9+1.4,.2,he(1.24)),Oi(i,0,t,1.9+1.4,1.9+1.62,.26,he(.86)),E_(i,t,1.9+1.62,1.9+1.95,.5)}function E_(i,t,e,n,s){const o=(a,l)=>[a*Math.cos(l*Math.PI/18),t+a*Math.sin(l*Math.PI/18)];for(let a=0;a<18;a++){const[l,c,h,u]=[o(e,a),o(e,a+1),o(n,a+1),o(n,a)],f=(a+.5)*Math.PI/18,d=([p,v],g)=>[p,v,g];i.quad("stone",[0,0,1],d(l,s),d(c,s),d(h,s),d(u,s),he(.74)),i.quad("stone",[Math.cos(f),Math.sin(f),0],d(u,0),d(h,0),d(h,s),d(u,s),ds),i.quad("stone",[-Math.cos(f),-Math.sin(f),0],d(l,0),d(c,0),d(c,s),d(l,s),he(.8))}}function w_(i,t,e){Cl(i,t,e,.73,.06,"dark",Af,32);const n=(s,r)=>{const o=s*Math.PI/32,a=r?.42+Math.sqrt(Math.abs(Math.cos(4*o)))*.18:.74;return[t+a*Math.cos(o),e+a*Math.sin(o),.15]};for(let s=0;s<64;s++)i.quad("stone",[0,0,1],n(s,!0),n(s+1,!0),n(s+1,!1),n(s,!1),he(.61));Oi(i,t,e,.72,1.12,.12,he(1.3),20),Oi(i,t,e,1.12,1.24,.1,he(.66),20),Oi(i,t,e,1.24,1.62,.28,he(1.12),20)}function ou(i,t,e,n){const s=[[0,-.4],[.78,-.4],[.78,n-.5],[0,n]],r=(o,a,l)=>{const c=[0,-(a[0]-o[0]),a[1]-o[1]];i.quad("stone",c,[t,o[1],o[0]],[e,o[1],o[0]],[e,a[1],a[0]],[t,a[1],a[0]],l)};s.forEach((o,a)=>{const l=s[(a+1)%s.length];a!==3&&r(o,l,a===2?ds:he(.98))});for(const[o,a]of[[t,-1],[e,1]])i.poly("stone",[a,0,0],s.map(([l,c])=>[o,c,l]),he(.88));i.box("stone",[t-.06,e+.06],[-.4,.6],[0,.9],he(.84)),i.box("stone",[t-.08,e+.08],[5.5,5.66],[0,.92],ds)}function T_(i,t,e,n){const s=[[t-.3,e+.45,.8],[t+.3,e+.45,.8],[t+.3,e-.1,.8],[t,e-.5,.8],[t-.3,e-.1,.8]];i.poly("dark",[0,0,1],s,n?9058864:4153228),i.poly("dark",[0,0,1],s.map(([r,o,a])=>[t+(r-t)*.62,e+(o-e)*.62-.02,a+.01]),n?12888674:13618621)}function A_(i){const t=Math.cos(bn.turn),e=Math.sin(bn.turn),n=Be;i.frame=new wf([bn.u,bn.v],[t,e],[e,-t]);const s=n.half,r=n.nave;i.box("stone",[-s,s],[-.4,n.cornice],[-1.6,0],he(1),{back:!1});for(const a of[-1,1]){const l=(c,h,u)=>[a*c,h,u];i.poly("stone",[0,0,1],[l(r,n.cornice,0),l(s,n.cornice,0),l(s,n.outerEave,0),l(r,n.aisle,0)],he(1)),i.poly("stone",[a,0,0],[l(s,n.cornice,-1.6),l(s,n.cornice,0),l(s,n.outerEave,0),l(s,n.outerEave,-1.6)],he(.95)),i.poly("stone",[0,1,0],[l(r,n.aisle+.06,.15),l(s,n.outerEave+.06,.15),l(s,n.outerEave+.06,-1.6),l(r,n.aisle+.06,-1.6)],he(.8)),i.poly("stone",[0,0,1],[l(r,n.aisle-.02,.15),l(s,n.outerEave-.02,.15),l(s,n.outerEave+.2,.3),l(r,n.aisle+.2,.3)],ds)}i.box("stone",[-r,r],[n.cornice,12.6],[-1.6,0],he(1),{back:!1}),i.box("stone",[-r,r],[12.6,n.eave],[-1.6,0],iu,{back:!1});const o=(a,l,c)=>[a,l,c];i.poly("stone",[0,0,1],[o(-r,n.eave,0),o(r,n.eave,0),o(0,n.apex,0)],iu);for(const a of[-1,1]){const l=o(a*r,n.eave,0),c=o(0,n.apex,0);i.poly("stone",[a,1,0],[[l[0]+a*.12,l[1]-.02,.18],[0,n.apex+.22,.18],[0,n.apex+.22,-1.6],[l[0]+a*.12,l[1]-.02,-1.6]],he(.72)),i.poly("stone",[0,0,1],[[l[0]+a*.12,l[1]-.02,.18],[0,n.apex+.22,.18],[c[0],c[1],.18],[l[0],l[1]-.26,.18]],ds)}for(const a of[-1,1])ou(i,a*9.25,a*s,8.1),ou(i,a*4.55,a*5.95,8.1),T_(i,a*5.25,4.4,a>0),i.box("stone",[a*3.55-.1,a*3.55+.1],[n.cornice+.2,12.6],[0,.22],he(1.08)),i.box("stone",[a*3.55-.15,a*3.55+.15],[10.8,11],[0,.26],he(1.1)),w_(i,a*7.45,7.3);i.box("stone",[-s,s],[n.cornice-.35,n.cornice-.1],[0,.24],he(1.12)),i.box("stone",[-s,s],[n.cornice-.1,n.cornice+.06],[0,.36],ds);for(const a of[-1,1])i.box("stone",a<0?[-4.5,-2.6]:[2.6,4.5],[6.9,7.06],[0,.22],ds);i.box("stone",[-s,s],[3.95,4.05],[0,.1],he(1.04)),i.box("stone",[-s,s],[-.4,.6],[0,.12],he(.86)),b_(i,12.2),ru(i,0,[{hw:2.9,spring:3.9,apex:6.9,depth:.36,tint:1.22},{hw:2.55,spring:3.7,apex:6.55,depth:.22,tint:.9},{hw:2.25,spring:3.5,apex:6.25,depth:.36,tint:1.25},{hw:1.95,spring:3.3,apex:5.95,depth:.14,tint:.85}],{hw:1.7,spring:3.1,apex:5.6},6);for(const a of[-1,1])ru(i,a*7.75,[{hw:1.7,spring:2.8,apex:4.65,depth:.3,tint:1.22},{hw:1.5,spring:2.65,apex:4.45,depth:.18,tint:.9},{hw:1.32,spring:2.5,apex:4.25,depth:.3,tint:1.25},{hw:1.15,spring:2.4,apex:4.1,depth:.12,tint:.85}],{hw:1,spring:2.3,apex:3.95},2);i.box("stone",[-.1,.1],[n.apex+.2,n.apex+2],[-.1,.1],he(.9)),i.box("stone",[-.5,.5],[n.apex+1.35,n.apex+1.55],[-.1,.1],he(.9)),i.frame=null}const Yn=Be.nave,Wn=i=>_r(i)+Be.thick/Math.cos(bn.turn),hr=i=>Be.aisle-.42*(Math.abs(i)-Yn),Sn=i=>[i,i*.97,i*.94],In={half:7.1,cv:15.3},Ge={nave:15126961,trim:15786440,tiburio:14467750,tiburioTrim:15718581,cornice:13872514,window:3814192};function xi(i,t,e,n,s,r,o,a,l,c,h,u){const f=(p,v)=>[e[0]+n[0]*(r+p)+s[0]*h,v,e[1]+n[1]*(r+p)+s[1]*h],d=[f(-o,a),f(o,a)];if(c>0)for(let p=0;p<=8;p++){const v=Math.PI*p/8;d.push(f(o*Math.cos(v),l-c+c*Math.sin(v)))}else d.push(f(o,l),f(-o,l));i.poly(t,[s[0],0,s[1]],d,u)}const Rf=(i,t,e,n,s,r,o,a)=>{xi(i,"wall",t,e,n,s,r+.14,o-.12,a+.14,r+.14,.02,Ge.trim),xi(i,"dark",t,e,n,s,r,o,a,r,.05,Ge.window)};function Hr(i,[t,e,n,s],r,o,a,l){const c=(t+e)/2,h=(n+s)/2,u=(e-t)/2,f=(s-n)/2,d=Math.min(u,f),p=o/d,v=r-p*a,g=r+o,m=u+a,x=f+a,M=[[c-m,v,h-x],[c+m,v,h-x],[c+m,v,h+x],[c-m,v,h+x]],_=u>f,T=_?[c-(u-d),g,h]:[c,g,h-(f-d)],E=_?[c+(u-d),g,h]:[c,g,h+(f-d)],I=[0,1,0],D=Math.abs(u-f)<1e-6,y=(...S)=>i.poly("roof",I,S,l);if(D){for(let S=0;S<4;S++)y(M[S],M[(S+1)%4],T);return}_?(y(M[0],M[1],E,T),y(M[3],M[2],E,T),y(M[0],M[3],T),y(M[1],M[2],E)):(y(M[0],M[3],E,T),y(M[1],M[2],E,T),y(M[0],M[1],T),y(M[3],M[2],E))}function R_(i,[t,e,n,s],r,o,a,l,c,h=[!0,!0]){const u=(t+e)/2,f=(o-r)/((e-t)/2),d=r-f*a,p=(e-t)/2+a,v=[0,1,0];for(const g of[-1,1])i.poly("roof",v,[[u+g*p,d,n-a],[u,o,n-a],[u,o,s+a],[u+g*p,d,s+a]],l);h.forEach((g,m)=>{g&&i.poly("wall",[0,0,m?1:-1],[[t,r,m?s:n],[e,r,m?s:n],[u,o,m?s:n]],c)})}function C_(i,t){const e=In.cv-In.half,n=(Be.apex-Be.eave)/Yn,s=(o,a)=>t(o,a)-.8;i.walls("stone",[[11.6,-29.49],[11.68,-24.48],[13.22,-24.21],[13.56,-17.67],[13.5,9.3]],s,hr,Sn(.74),{closed:!1}),i.walls("stone",[[-12.24,9.3],[-11.77,-31.16]],s,hr,Sn(.78),{closed:!1});for(const o of[-10,2]){const a=13.56-.06*(o+17.67)/26.97;xi(i,"stone",[a,0],[0,1],[1,0],o,.95,4.4,8.3,.95,.03,11034435),xi(i,"dark",[a,0],[0,1],[1,0],o,.55,4.9,8,.55,.06,Ge.window)}const r=o=>{const a=o>0?[[12.1,Wn(12.1)],[12.18,-24.48],[13.72,-24.21],[14.06,-17.67],[14,9.3]]:[[-12.74,9.3],[-12.29,Wn(-12.29)]],l=o>0?[[Yn,Wn(Yn)],...a,[Yn,9.3]]:[[-Yn,Wn(-Yn)],[-Yn,9.3],...a],c=l.map(([h,u])=>new wt(h,u));for(const[h,u,f]of nn.triangulateShape(c,[]))i.poly("roof",[0,1,0],[h,u,f].map(d=>[l[d][0],hr(l[d][0]),l[d][1]]),Sn(.86));i.walls("wall",a,h=>hr(h)-.24,hr,Ge.trim,{closed:!1})};r(1),r(-1),i.box("roof",[-.2,.2],[Be.apex-.12,Be.apex+.2],[Wn(0),e],Sn(.78));for(let o=-25;o<=3;o+=5.6){const a=-11.77-.0116*(o+31.16);xi(i,"wall",[a,0],[0,1],[-1,0],o,.66,3.9,8.5,.66,.03,Ge.trim),xi(i,"dark",[a,0],[0,1],[-1,0],o,.46,4.3,8.2,.46,.06,Ge.window)}for(const o of[-1,1]){const a=o*Yn,l=Wn(a),c=e;i.poly("wall",[o,0,0],[[a,12.3,l],[a,12.3,c],[a,Be.eave,c],[a,Be.eave,l]],Ge.nave);const h=11,u=l+.9,f=c-.9;for(let v=0;v<=h;v++){const g=u+(f-u)*v/h;i.box("wall",o>0?[a,a+.16]:[a-.16,a],[12.6,Be.eave-.55],[g-.24,g+.24],Ge.trim)}for(let v=0;v<h;v++)Rf(i,[a,0],[0,1],[o,0],u+(f-u)*(v+.5)/h,.4,13.6,14.9);i.box("wall",o>0?[a,a+.3]:[a-.3,a],[Be.eave-.65,Be.eave-.1],[l,c],Ge.trim);for(let v=l+.5;v<c-.3;v+=.72)i.box("dark",o>0?[a+.3,a+.31]:[a-.31,a-.3],[Be.eave-.55,Be.eave-.25],[v,v+.34],Ge.cornice);const d=o*(Yn+.6),p=Be.eave-.6*n;i.poly("wall",[o,0,0],[[d,p-.26,Wn(d)],[d,p-.26,c],[d,p,c],[d,p,Wn(d)]],Ge.trim),i.poly("roof",[0,1,0],[[d,p,Wn(d)],[0,Be.apex,Wn(0)],[0,Be.apex,c],[d,p,c]],Sn(1))}}function P_(i,t){const{half:e,cv:n}=In,s=9,r=25,o=n-e,a=n+e,l=[{at:[-e,0],t:[0,1],n:[-1,0]},{at:[e,0],t:[0,1],n:[1,0]},{at:[0,o],t:[1,0],n:[0,-1]},{at:[0,a],t:[1,0],n:[0,1]}];i.walls("wall",[[-e,o],[e,o],[e,a],[-e,a]],(c,h)=>Math.min(s,t(c,h)-.5),()=>r,Ge.tiburio);for(const{at:c,t:h,n:u}of l){const f=u[0]?n:0;xi(i,"wall",c,h,u,f,4.7,20.1,23.4,0,.04,Ge.tiburioTrim);for(let d=0;d<4;d++)xi(i,"dark",c,h,u,f+(d-1.5)*2.15,.68,20.5,23.1,.68,.09,Ge.window);for(let d=0;d<5;d++){const p=c[0]+h[0]*(f+(d-2)*2.15)+u[0]*.1,v=c[1]+h[1]*(f+(d-2)*2.15)+u[1]*.1,g=u[0]?[.09,.11]:[.11,.09];i.box("wall",[p-g[0],p+g[0]],[20.2,23.3],[v-g[1],v+g[1]],Ge.tiburioTrim)}for(let d=0;d<26;d++)xi(i,"dark",c,h,u,f+(d-12.5)*.52,.13,23.95,24.35,0,.51,Ge.window)}for(const[c,h,u,f]of[[19.85,20.1,.16,Ge.tiburioTrim],[23.85,24.45,.5,Ge.cornice]])for(const d of[-1,1])i.box("wall",d>0?[e,e+u]:[-e-u,-e],[c,h],[o-u,a+u],f),i.box("wall",[-e,e],[c,h],d>0?[a,a+u]:[o-u,o],f);Hr(i,[-e-.1,e+.1,o-.1,a+.1],r,3.4,.9,[1,1,1])}function L_(i,t){const n=(a,l)=>t(a,l)-.8,s=In.half,r=[[-13.21,9.29],[-s,9.3],[-s,21.6],[-9.15,21.25],[-13.79,21.02]],o=[[s,9.3],[15.63,9.3],[15.63,13.44],[15.44,21.93],[s,21.6]];for(const a of[r,o])i.walls("stone",a,n,()=>11,Sn(.8));Hr(i,[-13.6,-s,9.3,21.5],11,2.7,.45,Sn(.92)),Hr(i,[s,15.6,9.3,21.6],11,2.8,.45,Sn(.92)),Rf(i,[-13.5,0],[0,1],[-1,0],15.3,.75,6.4,9.5)}function I_(i,t){const e=(s,r)=>t(s,r)-.8,n=[[12.85,21.78],[11.77,33.95],[10.21,33.87],[9.05,44.13],[-9.32,43.33],[-8.71,37.26],[-.07,37.92],[.24,33.06],[-6.7,32.69],[-9.16,26.47],[-9.15,21.25]];i.walls("stone",n,e,()=>10.4,Sn(.8)),R_(i,[-9.15,12.3,21.6,33.4],10.4,14.3,.45,Sn(.9),Ge.nave,[!1,!0]),Hr(i,[.2,10.4,33.4,37.6],9.8,1.8,.4,Sn(.88)),Hr(i,[-9.3,9.6,37.5,44.1],10.2,2.8,.45,Sn(.9))}function D_(i,t){C_(i,t),L_(i,t),P_(i,t),I_(i,t);const e=In.half+1,n=Be.aisle+.2;return[{ring:[[-6,_r(-6)],[6,_r(6)],[6,9.3],[-6,9.3]],top:Be.apex+.3},{ring:[[-11.77,-31.16],[-6,_r(-6)],[-6,9.3],[-12.24,9.3]],top:n},{ring:[[6,_r(6)],[11.6,-29.49],[11.68,-24.48],[13.22,-24.21],[13.56,-17.67],[13.5,9.3],[6,9.3]],top:n},{ring:[[-13.21,9.29],[-7.1,9.3],[-7.1,21.6],[-9.15,21.25],[-13.79,21.02]],top:14},{ring:[[In.half,9.3],[15.63,9.3],[15.63,13.44],[15.44,21.93],[In.half,21.6]],top:14.1},{ring:[[-e,In.cv-e],[e,In.cv-e],[e,In.cv+e],[-e,In.cv+e]],top:28.5},{ring:[[12.85,21.78],[12.2,33.4],[.2,33.4],[-6.7,32.69],[-9.16,26.47],[-9.15,21.25]],top:14.6},{ring:[[.24,33.06],[11.77,33.95],[10.21,33.87],[9.05,44.13],[-9.32,43.33],[-8.71,37.26],[-.07,37.92]],top:13.3}]}function U_(){const i=[{d0:0,d1:1.3,y:0}];let t=1.3;for(let e=1;e<=9;e++)i.push({d0:t,d1:t+.42,y:-.16*e}),t+=.42;i[i.length-1].d1=t=8.8;for(let e=1;e<=12;e++)i.push({d0:t,d1:t+.55,y:-1.44-.17*e}),t+=.55;return{levels:i,end:t}}const N_=[.5,.49,.46],F_=[.2,.195,.185],au=[.92,.91,.89],$a=i=>{const t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};function O_(i,t,e){const n=Math.cos(bn.turn),s=Math.sin(bn.turn),r=new wf([bn.u,bn.v],[n,s],[s,-n]);i.frame=r;const o=(R,U)=>{const[X,,z]=r.p([R,0,U]);return t(X,z)},{levels:a,end:l}=U_(),c=13.2,h=-13.2,u=.05,f=Array.from({length:49},(R,U)=>h+(c-h)*U/48),d=(R,U)=>{const X=Math.max(0,Math.abs(R)-10.7);return U-$a((U-5)/3.8)*(2.5-Math.sqrt(Math.max(0,6.25-X*X)))},p=(R,U,X)=>Math.max(R,o(U,X)+u),v=(R,U)=>{for(let X=0;X<f.length-1;X++){const[z,w]=[f[X],f[X+1]],A=(P,L)=>[P,p(R.y,P,d(P,L)),d(P,L)];i.poly("paving",[0,1,0],[A(z,R.d0),A(w,R.d0),A(w,R.d1),A(z,R.d1)],U,[[z/6.4,R.d0/6.4],[w/6.4,R.d0/6.4],[w/6.4,R.d1/6.4],[z/6.4,R.d1/6.4]])}},g=(R,U)=>{const X=R.d1;for(let z=0;z<f.length-1;z++){const[w,A]=[f[z],f[z+1]],P=d(w,X),L=d(A,X),F=p(R.y,w,P),H=p(R.y,A,L),Y=p(U.y,w,P),tt=p(U.y,A,L);F-Y<.004&&H-tt<.004||i.poly("paving",[0,0,1],[[w,Y,P],[A,tt,L],[A,H,L],[w,F,P]],F_)}},m=(R,U,X)=>{R={...R,d0:d(U,R.d0),d1:d(U,R.d1)};const z=p(R.y,U,R.d0),w=p(R.y,U,R.d1),A=o(U,R.d0)-.6,P=o(U,R.d1)-.6;z-A<.6&&w-P<.6||i.poly("stone",[X,0,0],[[U,A,R.d0],[U,P,R.d1],[U,w,R.d1],[U,z,R.d0]],[.66,.63,.59])};a.forEach((R,U)=>{v(R,U===0?au:N_),U+1<a.length&&g(R,a[U+1]),m(R,c,1),m(R,h,-1)});const x=a[a.length-1];g(x,{y:-99});const M=h,_=17,T=24,E=Math.round((T-l)/1.5),I=Array.from({length:E+1},(R,U)=>l+U*(T-l)/E),D=Array.from({length:Math.round((_-M)/1.5)+1},(R,U)=>M+U*(_-M)/Math.round((_-M)/1.5)),y=(R,U)=>$a(Math.min(R-M,_-R,T-U)/1.8),S=(R,U)=>o(R,U)+.04+.04*y(R,U);for(let R=0;R<I.length-1;R++)for(let U=0;U<D.length-1;U++){const X=(L,F)=>{const H=L<=c?d(L,F):F-2.5*(1-$a((L-c)/3));return[L,S(L,H),H]},[z,w,A,P]=[D[U],D[U+1],I[R],I[R+1]];i.poly("paving",[0,1,0],[X(z,A),X(w,A),X(w,P),X(z,P)],au,[[z/6.4,A/6.4],[w/6.4,A/6.4],[w/6.4,P/6.4],[z/6.4,P/6.4]])}const N=En(593);for(const R of[-9.1,9.1]){const X=p(-1.44,R,7.18),z=(F,H,Y)=>[R+F*Math.cos(Y*Math.PI/8),X+H,7.18+F*Math.sin(Y*Math.PI/8)];for(let F=0;F<16;F++){const H=[Math.cos(F*Math.PI/8),0,Math.sin(F*Math.PI/8)];i.quad("dark",H,z(.4,-.17,F),z(.4,-.17,F+1),z(.64,.59,F+1),z(.64,.59,F),8605495),i.quad("dark",H,z(.68,.53,F),z(.68,.53,F+1),z(.68,.7,F+1),z(.68,.7,F),11627336)}i.poly("dark",[0,1,0],Array.from({length:16},(F,H)=>z(.68,.69,H)),4666150);const[w,,A]=r.p([R,0,7.18]),[P,L]=ko(w,A);df([Yo(P,e+X+.54,L,qo.shrub,10,N,.88)])}i.frame=null}function z_(i,t){const e=t(...Rr)+2.35,n=(a,l)=>t(...ko(a,l))-e,s=new p_;A_(s);const r=[...D_(s,n),...u_(s,n)];O_(s,n,e);const o=s.meshes(__());return o.name="Duomo di Cosenza",o.position.set(Rr[0],e,Rr[1]),o.rotation.y=vr,i.add(o),r.map(({ring:a,top:l,holes:c})=>({ring:a.map(([h,u])=>ko(h,u)),top:e+l,holes:c?.map(h=>h.map(([u,f])=>ko(u,f)))}))}function B_(i,t){return[...z_(i,t),...o_(i,t)]}function k_(i,t,e,n,s){for(const r of[!1,!0]){const o=r?750:6e3,a=r?e:n,l=[];for(let v=-o;v<=o;v+=r?5:v<-1500||v>=1500?60:30)l.push(v);const c=l.length,h=new Float32Array(c*c*3),u=new Float32Array(c*c*2),f=new ye,d=new Map;for(let v=0;v<c;v++)for(let g=0;g<c;g++){const m=v*c+g,x=l[g],M=l[v];if(h[3*m]=x,h[3*m+1]=t(x,M),h[3*m+2]=M,u[2*m]=.5+x/(2*o),u[2*m+1]=.5-M/(2*o),v===c-1||g===c-1||!r&&Math.max(Math.abs(x+15),Math.abs(M+15))<750)continue;const _=Math.floor(v/50)*10+Math.floor(g/50);d.has(_)||d.set(_,[]),d.get(_).push(m,m+c,m+1,m+1,m+c,m+c+1)}f.setAttribute("position",new Ve(h,3)),f.setAttribute("uv",new Ve(u,2)),f.setIndex([...d.values()].flat()),f.computeVertexNormals(),a.colorSpace=We,a.anisotropy=4;const p=new Hn({map:a});p.onBeforeCompile=v=>{v.vertexShader=`varying vec2 vGround;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = position.xz;`),v.uniforms.soil={value:s},v.fragmentShader=`varying vec2 vGround;
        uniform sampler2D soil;
        float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
        `+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        }`)};for(const v of d.values()){const g=new ye;for(const[_,T]of Object.entries(f.attributes))g.setAttribute(_,T);g.setIndex(v);const m=new qi,x=new V;for(const _ of v)m.expandByPoint(x.fromArray(h,3*_));g.boundingSphere=m.getBoundingSphere(new tr);const M=new Pe(g,p);M.receiveShadow=M.castShadow=r,i.add(M)}}}function H_(i,t){const e=[],n=[],s=[],r=[],o=[],a=(d,p)=>.07-He((Math.abs(d)-p)*.52-.52,-2.4,4.2);for(const d of t){const p=t.filter(v=>v!==d).flat().filter(v=>Math.abs(v.along)<42);d.forEach(({x:v,z:g,y:m,half:x,along:M},_)=>{const T=d[Math.max(0,_-1)],E=d[Math.min(_+1,d.length-1)],I=Math.atan2(E.z-T.z,E.x-T.x),D=Math.cos(I),y=Math.sin(I),S=e.length/3,N=[-x-2.1,-x-1.2,-x-.5,-x+.6,-.55*x,0,.55*x,x-.6,x+.5,x+1.2,x+2.1];for(const U of N){const X=v-y*U,z=g+D*U;let w=a(U,x);if(Math.abs(M)<30)for(const A of p)w=Math.max(w,a(Math.hypot(X-A.x,z-A.z),A.half));e.push(X,m+.07,z),n.push(U,M),s.push(D,y),r.push(w)}if(!_)return;const R=N.length;for(let U=0;U<R-1;U++)o.push(S-R+U,S-R+U+1,S+U,S-R+U+1,S+U+1,S+U)})}const l=new ye;l.setAttribute("position",new $t(e,3)),l.setAttribute("uv",new $t(n,2)),l.setAttribute("flow",new $t(s,2)),l.setAttribute("depth",new $t(r,1)),l.setIndex(o);const c=new tf({color:16777215,specular:14279910,shininess:135,transparent:!0,blending:Mu,blendSrc:Ho,blendDst:Cr,blendSrcAlpha:yu,blendDstAlpha:Cr}),h={value:0},u=d=>({value:new Ot(d)});c.onBeforeCompile=d=>{Object.assign(d.uniforms,{seconds:h,lip:{value:Hs},deep:u("#424637"),shallow:u("#958264"),horizon:u("#deebef"),zenith:u("#779ac1"),foamColor:u("#e4ebe5")}),d.vertexShader=`varying vec2 river; varying vec2 vFlow; varying float vDepth; varying vec3 vWater;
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
        #include <opaque_fragment>`)};const f=new Pe(l,c);return f.receiveShadow=!0,i.add(f),h}const li=[[-122.19,3.27],[-121.13,4.19],[-125.63,11.15],[-116.82,18.76],[-113.69,14.43],[-104.15,21.77],[-107.67,26.66],[-87.65,43.93],[-78.4,38.79],[-86.81,23.67],[-93.29,15.3],[-113.78,-4.86],[-114.81,-4.11]],Di=[[-114.81,-4.11],[-115.83,-3.36],[-126.28,-12.21],[-131.77,-5.02],[-122.19,3.27]],wo=[[-87.65,43.93],[-81,49.67],[-77.31,48.24],[-78.4,38.79]],V_=[[-105.79,30.42],[-113.1,41.47],[-139.73,25.22],[-133.8,16.42],[-130.64,18.9],[-125.63,11.15],[-116.82,18.76],[-119.24,22.1],[-109.34,28.98]],Ka=[[-81,49.67],[-82.5,50.25],[-105.79,30.42],[-109.34,28.98],[-107.67,26.66]],ur=[[-141,20.15],[-177.38,30.38],[-180.42,20.45],[-143.97,10.33]],To=[[-114.81,-4.11],[-113.78,-4.86],[-93.29,15.3],[-86.81,23.67],[-78.4,38.79]],Xn=Ae(-109.45,35.95,301.4),cu=Ae(-141,20.15,254.4),nl=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function lu(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const $n=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function Za(i,t,e,n,s,r,{arched:o=!1,shutters:a=!1}={}){const l=(c,h,u,f,d,p,v=0)=>i.panel(c,$n(t,h/t.len),$n(t,u/t.len),f,d,t.out,p,v);if(l("trim",e-s/2-.2,e+s/2+.2,n-.2,n+r+.2,.06,o?s/2+.2:0),l("dark",e-s/2,e+s/2,n,n+r,.14,o?s/2:0),a)for(const c of[-1,1])l("wood",e+c*(s/2+.2),e+c*(s/2+.2+.5),n-.1,n+r+.1,.18)}function ja(i,t,e,n,s,r,o){const a=Math.hypot(...e.out),[l,c]=$n(e,n/e.len),h=new Ei().setFromUnitVectors(new V(0,0,1),new V(e.out[0]/a,0,e.out[1]/a));i.add(t,new bi(r,16),new Gt().compose(new V(l+e.out[0]/a*o,s,c+e.out[1]/a*o),h,new V(1,1,1)))}function G_(i,t,e){const n=(o,a)=>{const l=Math.hypot(a[0]-o[0],a[1]-o[1]);return[(a[0]-o[0])/l,(a[1]-o[1])/l]},s=i.map((o,a)=>{const l=a===i.length-1,c=l?n(i[a-1],o):n(o,i[a+1]),h=a?n(i[a-1],o):c,u=[-(h[1]+c[1]),h[0]+c[0]],f=Math.hypot(...u);return[u[0]/f,u[1]/f]}),r=i.reduce((o,a,l)=>o+(nl([a[0]+s[l][0]*2,a[1]+s[l][1]*2],t)?1:-1),0);return i.map((o,a)=>{const l=r>=0?s[a]:[-s[a][0],-s[a][1]];let c=e;return t.forEach((h,u)=>{const f=t[(u+1)%t.length],d=[f[0]-h[0],f[1]-h[1]],p=l[0]*d[1]-l[1]*d[0];if(Math.abs(p)<1e-9)return;const v=((h[0]-o[0])*d[1]-(h[1]-o[1])*d[0])/p,g=((h[0]-o[0])*l[1]-(h[1]-o[1])*l[0])/p;v>.5&&g>1e-6&&g<1-1e-6&&(c=Math.min(c,v))}),[o[0]+l[0]*c,o[1]+l[1]*c]})}function W_(i,t,e,n,s,r,o=.3){const a=[0,1,0],l=(r-s)/6,c=l*o,h=(v,g)=>{const m=Math.hypot(v[0]-g[0],v[1]-g[1]);return[v[0]+(v[0]-g[0])/m*o,s-c,v[1]+(v[1]-g[1])/m*o]},u=e.map((v,g)=>h(v,n[g])),f=n.map((v,g)=>h(v,e[g])),d=e.map((v,g)=>[(v[0]+n[g][0])/2,r,(v[1]+n[g][1])/2]);for(let v=0;v<e.length-1;v++)i.face(t,a,u[v],u[v+1],d[v+1],d[v]),i.face(t,a,f[v],f[v+1],d[v+1],d[v]);const p=e.length-1;i.face(t,a,u[0],f[0],d[0]),i.face(t,a,u[p],f[p],d[p])}const X_={name:"cappuccinelle",replace:["73a4df1d34af4aa9-0","1a12edde3ea84c88-0"],build(i){const t=new Ss,e=(R,U)=>i(R,U)-1.5,n=[],s=[],r=(R,U)=>{n.push({ring:R,top:U}),s.push({ring:R,top:U})},o=(R,U,X)=>s.some(z=>z.ring!==X&&z.top>U&&nl(R,z.ring)),a=(R,U,X,{pitch:z=3.3,width:w=1.15,height:A=1.9,shutters:P=!0,only:L=H=>!0,courtyard:F=!1}={})=>{const H=Math.sign(nn.area(R.map(Y=>new wt(...Y))))*(F?-1:1);R.forEach((Y,tt)=>{if(!L(tt))return;const at=R[(tt+1)%R.length],pt=Math.hypot(at[0]-Y[0],at[1]-Y[1]),J=[(at[1]-Y[1])/pt*H,(Y[0]-at[0])/pt*H],nt=Math.floor((pt-1.2)/z),St={a:Y,b:at,out:J,len:pt};for(let Z=0;Z<nt;Z++){const it=pt/2+(Z-(nt-1)/2)*z,[dt,ut]=$n(St,it/pt),k=[dt+J[0]*.8,ut+J[1]*.8];X.forEach((lt,st)=>{const ht=U-lt;ht>i(...k)+.8&&!o(k,ht,R)&&Za(t,St,it,ht,w,st===0?A-.4:A,{shutters:P})})}})},l=320,c=l+2.9,h=l-3.6;t.walls("wall",li,e,l),t.cap("tiles",li,l),t.band("trim",li,l-.7,l-.2,.3),t.band("trim",li,l-5.2,l-4.95,.1),W_(t,"tiles",To.slice(1),G_(To.slice(1),li,13),l,c),r(li,c+.2);const u=(R,U,X,z,w=1.6)=>{const A=Math.hypot(U[0]-R[0],U[1]-R[1]),P=Math.max(1,Math.round(A/3.3)),L=[(U[1]-R[1])/A,(R[0]-U[0])/A],F=nl([(R[0]+U[0])/2+L[0]*.5,(R[1]+U[1])/2+L[1]*.5],X)?-1:1;for(let H=0;H<P;H++){const Y=[R[0]+(U[0]-R[0])*H/P,R[1]+(U[1]-R[1])*H/P],tt=[R[0]+(U[0]-R[0])*(H+1)/P,R[1]+(U[1]-R[1])*(H+1)/P],at=i((Y[0]+tt[0])/2,(Y[1]+tt[1])/2);t.panel("stone",Y,tt,at-1.2,Math.min(Math.max(at+w,z-14.4),z),[L[0]*F,L[1]*F],.12)}};To.slice(1).forEach((R,U)=>U<3&&u(R,To.slice(1)[U+1],li,l)),a(li,l,[2.5,7.2,10.8,14.4],{only:R=>R>=8&&R<=10}),a(li,l,[3,6.6],{only:R=>R===6,pitch:3.4});const f=h-.8,d=f+4.4,p=Ae(...Di[2],220.3);t.walls("wall",Di,e,f),t.roof("tiles","wall",p,[0,10.2,-13.7,0],f,d,{hip1:3.5,over:.3}),t.band("trim",Di,f-.6,f-.2,.25),u(Di[2],Di[1],Di,f,5);const v=lu(p,[0,-13.7],[0,0],[-1,0]);t.panel("dark",$n(v,.32),$n(v,.4),i(...$n(v,.36))-.1,i(...$n(v,.36))+3.4,v.out,.16,1.4),a(Di,f,[2.6,6.2],{only:R=>R>=1&&R<=3}),ja(t,"dark",v,v.len/2,d-1.6,.6,.14),r(Di,d+.2),t.prism("wall",wo,e,h,"tiles"),t.band("trim",wo,h-.6,h-.2,.2),r(wo,h+.2),a(wo,h,[2.6,6.2],{only:R=>R===2||R===3});const g=Math.max(...Ka.map(R=>i(...R)))+4.4;t.prism("wall",Ka,e,g,"tiles"),r(Ka,g+.1);const m=i(...Xn.p2(0,0)),x=m+9.3,M=m+13,_=Xn.rect(0,27,-6.6,6.6),T=Xn.rect(27,31.4,-6.6,3.8),E=[[15.4,6.6],[15.2,10.8],[26.7,12.7],[26.9,6.6]].map(([R,U])=>Xn.p2(R,U));t.walls("wall",_,e,x),t.roof("tiles","wall",Xn,[0,27,-6.6,6.6],x,M,{hip1:5,over:.12}),t.band("trim",_,x-.6,x-.25,.2),t.prism("wall",T,e,x-1.4,"tiles"),t.roof("tiles","wall",Xn,[27,31.4,-6.6,3.8],x-1.4,x+.4,{hip1:1.8,ridgeV:-1.4,hip0:.1}),t.prism("wall",E,e,x-2.6,"tiles");const I=lu(Xn,[0,-6.6],[0,6.6],[-1,0]),D=I.len/2;for(const R of[-6.4,6.4])t.add("trim",new Re(.7,x-m+1,.5),Xn.matrix(-.05,m+(x-m+1)/2-.5,R));t.band("trim",Xn.rect(-.05,.05,-6.6,6.6),x-.5,x-.2,.1),t.panel("stone",$n(I,(D-1.9)/I.len),$n(I,(D+1.9)/I.len),m-.2,m+5.2,I.out,.04,1.9),Za(t,I,D,m,2.2,3.8,{arched:!0});const y=m+7.2;ja(t,"stone",I,D,y,1.55,.06),ja(t,"dark",I,D,y,1.05,.14),t.add("trim",new js(1.3,.16,5,24),Xn.matrix(-.1,y,0));for(const R of[-3.9,3.9])Za(t,I,D+R,m+3.6,.8,1.7,{arched:!0});a(_,x,[4.2],{pitch:4.6,width:1.3,height:2.3,shutters:!1,only:R=>R===0||R===2}),r(V_,M+.2);const S=Math.round(i(...cu.p2(19,10))+10.8);return t.walls("light",ur,e,S),t.cap("tiles",ur,S),t.roof("tiles","light",cu,[0,37.8,0,10.3],S,S+2.1,{hip0:3,hip1:3,over:.25}),t.band("trim",ur,S-.6,S-.2,.2),r(ur,S+2.3),a(ur,S,[2.4,6,9.6],{pitch:3,width:1.2,height:1.7,shutters:!1}),{object:t.build({wall:Yt(15783055),trim:Yt(16116434),light:Yt(15852214),stone:Yt(13482389,"stone"),tiles:Yt(13413267,"roof"),dark:Yt(4866105,"smooth"),wood:Yt(11038016,"smooth")}),obstacles:n}}},Cf=[237.4,-170.9],Fe=Ae(...Cf,128),Ja=Ae(...Cf,38),Pf=260.4,Vt=i=>Pf+i,ze=89.8,xn=14.6,_e={u0:78.6,out:3},Ie={u0:54,u1:69,v:-29},zt={eave:17.9,ridge:19.7,attic:20.6,atticRidge:25.2,deep:21.8,plinth:2.7,sc1:7.1,sc2:12.6,rearB:16.9,rearC:15.4,spine:19.5,block:21.5,blockRidge:25.5},es=29,hu=(i,t,e)=>typeof i=="number"?i:i(t,e),on=(i,t)=>(e,n=0)=>Fe.p2(e,i+t*n),Cn=(i,t)=>(e,n=0)=>Fe.p2(i+t*n,e),Qa=i=>{const t=i(0),e=i(0,1);return[e[0]-t[0],e[1]-t[1]]};function q_(i,t,e){const n=(z,w)=>t(z,w)-1.2,s=(z,w,A)=>{const P=Fe.p2(0,0),L=Fe.p2(1,0),F=Fe.p2(0,1),H=Fe.p2(z,A);return new Gt().makeBasis(new V(L[0]-P[0],0,L[1]-P[1]),new V(0,1,0),new V(F[0]-P[0],0,F[1]-P[1])).setPosition(H[0],w,H[1])},r=(z,w,A,P,L,F)=>{const H=Math.max(1,Math.ceil(Math.abs(P-A)/4)),Y=Qa(w);for(let tt=0;tt<H;tt++){const at=w(A+(P-A)*tt/H),pt=w(A+(P-A)*(tt+1)/H);i.face(z,[Y[0],0,Y[1]],[at[0],hu(L,...at),at[1]],[pt[0],hu(L,...pt),pt[1]],[pt[0],F,pt[1]],[at[0],F,at[1]])}},o=(z,w,A,P,L,F,H=.06,Y=0)=>i.panel(z,w(A-P/2),w(A+P/2),Vt(L),Vt(F),Qa(w),H,Y),a=(z,w,A,P,L,F,H)=>{const Y=[w(A,-.05),w(P,-.05),w(P,H),w(A,H)];i.walls(z,Y,typeof L=="number"?Vt(L):L,Vt(F)),i.cap(z,Y,Vt(F))},l=(z,w,A,P,L,F=!0)=>{o("stone",z,w,P+.5,A-.15,A+L+.2,.05),o("glass",z,w,P,A,A+L,.1),F&&(o("stone",z,w,.07,A,A+L,.13),a("stone",z,w-P/2-.4,w+P/2+.4,A-.14,A,.2),a("stone",z,w-P/2-.45,w+P/2+.45,A+L+.22,A+L+.5,.3))},c=[[3.1,1.8],[7.7,2.4],[12.9,2.5]],h=(z,w,A,P,L,F,H,Y="brick")=>o(Y,z,w,P,A,A+L,H,F),u=(z,w)=>e.push({ring:z,top:Vt(w)}),f=on(0,1);r("plaster",f,0,_e.u0,n,Vt(zt.eave)),r("stone",on(.12,1),0,_e.u0,n,Vt(zt.plinth)),i.cap("stone",Fe.rect(0,_e.u0,0,.12),Vt(zt.plinth));const d=[[0,2.7],[15.6,17.9],[29.2,31.5],[41,43.3],[53.9,56.4],[66.4,69.1]];for(const[z,w]of d)a("stone",f,z,w,n,zt.eave-.6,.3);for(const z of[zt.sc1,zt.sc2])a("stone",f,0,_e.u0,z-.18,z+.18,.12);a("stone",f,0,_e.u0,zt.eave-.75,zt.eave-.3,.45),a("stone",f,0,_e.u0,zt.eave-.3,zt.eave,.8);const p=[7.7,14.2,20.9,27.8,34.4,39.9,45.4,52,58.1,64.8,70.8,77.3];for(const z of p)c.forEach(([w,A],P)=>{(P||z!==58.1&&z!==64.8)&&l(f,z,w,1.45,A)});const v=61.5,g=t(...f(v));for(const z of[-1,1]){const w=(A,P)=>[v+z*Math.min(A,P),v+z*Math.max(A,P)];a("stone",f,...w(1.55,2.25),n,5,.45),a("stone",f,...w(2.25,2.7),n,5,.3)}o("stone",f,v,3.1,g-Pf,4.9,.08,1.55),i.panel("glass",f(v-1.3),f(v+1.3),g+.05,Vt(4.5),Qa(f),.16,1.3),a("stone",f,v-2.9,v+2.9,5,6.1,.6),a("stone",f,v-3.1,v+3.1,6.1,6.4,.85),o("stone",f,v,1.1,5.2,5.9,.64),r("stone",f,Ie.u0,Ie.u1,Vt(zt.eave),Vt(zt.attic)),a("stone",f,Ie.u0-.2,Ie.u1+.2,zt.attic-.3,zt.attic+.2,.3);const m=on(_e.out,1),x=Cn(_e.u0,-1),M=Cn(ze,1);r("stone",m,_e.u0,ze,n,Vt(zt.sc1)),r("plaster",m,_e.u0,ze,Vt(zt.sc1),Vt(18.3)),r("stone",x,0,_e.out,n,Vt(zt.sc1)),r("plaster",x,0,_e.out,Vt(zt.sc1),Vt(18.3)),r("stone",M,0,_e.out,n,Vt(zt.sc1)),r("plaster",M,0,_e.out,Vt(zt.sc1),Vt(18.3));for(const[z,w]of[[_e.u0,_e.u0+1.1],[ze-1.1,ze]])a("stone",m,z,w,n,18.3,.2);for(const z of[zt.sc1,zt.sc2])a("stone",m,_e.u0,ze,z-.18,z+.18,.15);a("stone",m,_e.u0,ze,17.5,17.9,.5),a("stone",m,_e.u0,ze,17.9,18.3,.85);for(const z of[82.4,86])l(m,z,c[1][0],1.15,c[1][1]),l(m,z,c[2][0],1.15,c[2][1]),h(m,z,8.3,3,2.6,1.3,.04),h(m,z,8.55,2.5,2.35,1.1,.07,"plaster");i.cap("roof",Fe.rect(_e.u0,ze,0,_e.out),Vt(18.3));const _=Fe.rect(_e.u0,ze,1.9,_e.out-.1);i.walls("plaster",_,Vt(18.3),Vt(20.5)),i.cap("plaster",_,Vt(20.5)),a("stone",m,_e.u0-.1,ze+.1,20.5,20.8,.1);const T=(_e.u0+ze)/2,E=new ms;E.moveTo(-3.3,0),E.lineTo(3.3,0),E.absarc(0,0,3.3,0,Math.PI,!1),i.add("plaster",new Hi(E,{depth:.9,bevelEnabled:!1,curveSegments:12}),s(T,Vt(20.5),1.95)),i.add("stone",new js(3.3,.14,4,16,Math.PI),s(T,Vt(20.5),2.9));const I=s(T,Vt(21.8),2.9+.02);i.add("stone",new bi(1.1,18),I.clone().multiply(new Gt().makeTranslation(0,0,.02))),i.add("white",new bi(.95,18),I.clone().multiply(new Gt().makeTranslation(0,0,.05))),o("glass",on(2.95,1),T+.2,.09,21.7,22.55,.08),o("glass",on(2.95,1),T-.3,.1,21.65,21.8,.08),o("glass",on(2.95,1),T,.9,24.3,24.7,.06),o("glass",on(2.95,1),T,.12,23.5,24.4,.06);const D=Cn(0,-1),y=Cn(ze,1);for(const[z,w,A]of[[D,-xn,[-10.3,-4.3]],[y,-es,[-4.3,-10.3,-16.3,-22.3]]]){r("plaster",z,w,0,n,Vt(zt.eave)),r("stone",z,w,0,n,Vt(zt.plinth));for(const[P,L]of[[w,w+1.1],[-1.1,0]])a("stone",z,P,L,n,zt.eave-.6,.2);for(const P of[zt.sc1,zt.sc2])a("stone",z,w,0,P-.18,P+.18,.1);a("stone",z,w,0,zt.eave-.75,zt.eave,.6);for(const P of A)c.forEach(([L,F])=>l(z,P,L,1.3,F,!1))}const S=on(-xn,-1),N=Cn(39.2,-1),R=on(-42.6,1);r("cream",S,0,39.2,n,Vt(zt.eave)),r("cream",S,39.2,54,Vt(14),Vt(zt.eave)),r("cream",N,-42.6,-xn,n,Vt(zt.spine)),r("cream",R,-1,39.2,n,Vt(zt.rearB)),a("stone",S,0,39.2,zt.eave-.5,zt.eave,.5);for(const z of[4,10.5,17,23.5,30,36])c.forEach(([w,A])=>l(S,z,w,1.2,A));for(const z of[-39,-33,-27,-21])c.slice(1).forEach(([w,A])=>l(N,z,w+.5,1.1,A-.3,!1));for(const z of[4,11,18,25,32])c.slice(0,2).forEach(([w,A])=>l(R,z,w+3,1.1,A-.4,!1));const U=on(-54.6,-1);r("cream",U,-1,39.2,n,Vt(zt.rearB)),r("cream",U,39.2,54,n,Vt(zt.spine)),r("cream",U,69,ze,n,Vt(zt.rearC)),r("cream",Cn(-1,-1),-54.6,-42.6,n,Vt(zt.rearB)),r("cream",Cn(Ie.u0,1),-54.6,Ie.v,n,Vt(zt.spine)),r("cream",Cn(Ie.u1,-1),-54.6,Ie.v,n,Vt(zt.rearC)),r("cream",on(Ie.v,-1),Ie.u0,Ie.u1,n,Vt(zt.attic)),r("cream",y,-54.6,-es,n,Vt(zt.rearC)),r("cream",on(-es,-1),69,ze,Vt(12),Vt(zt.eave)),r("cream",on(-xn,1),39.2,46.5,Vt(17),Vt(zt.block));for(const[z,w,A]of[[Cn(46.5,1),-24,-xn],[Cn(39.2,-1),-24,-xn],[on(-24,-1),39.2,46.5]])r("cream",z,w,A,Vt(zt.spine-1),Vt(zt.block));for(const z of[-1,1]){const w=Cn(z<0?Ie.u0:Ie.u1,z);r("cream",w,Ie.v,0,Vt(14),Vt(zt.attic)),l(w,Ie.v/2,21.3,1,1.7,!1)}for(const z of[57.4,61.5,65.6])c.forEach(([w,A])=>l(on(Ie.v,-1),z,w+3,1.2,A-.4,!1));for(const z of[6,14,22,30,38])c.slice(0,2).forEach(([w,A])=>l(U,z,w+4,1.1,A-.4,!1));for(const z of[72,78,84])l(U,z,9,1.1,1.9,!1);for(const z of[-50,-44,-38,-33])l(y,z,9,1.1,1.9,!1);const X=(z,w,A,P,L={})=>i.roof("roof","cream",z,w,A,P,L);X(Fe,[0,54,-xn,0],Vt(zt.eave),Vt(zt.ridge),{hip0:7.3,over:.4}),X(Fe,[69,ze,-es,0],Vt(zt.eave),Vt(zt.deep),{hip1:9,over:.4}),X(Fe,[Ie.u0,Ie.u1,Ie.v,0],Vt(zt.attic),Vt(zt.atticRidge),{over:0}),X(Fe,[-1,39.2,-54.6,-42.6],Vt(zt.rearB),Vt(zt.rearB+2.2),{hip0:5.5,over:.4}),X(Ja,[xn,54.6,39.2,54],Vt(zt.spine),Vt(zt.spine+2.8),{hip1:7.3,over:.4}),X(Ja,[es,54.6,69,ze],Vt(zt.rearC),Vt(zt.rearC+2.7),{hip1:8,over:.4}),X(Ja,[xn,24,39.2,46.5],Vt(zt.block),Vt(zt.blockRidge),{hip0:3.5,hip1:3.5,over:.3}),u(Fe.rect(0,54,-xn,.5),zt.ridge),u(Fe.rect(Ie.u0,Ie.u1,Ie.v,.5),zt.atticRidge),u(Fe.rect(69,ze,-es,.5),zt.deep),u(Fe.rect(_e.u0,ze,0,_e.out),24),u(Fe.rect(-1,39.2,-54.6,-42.6),zt.rearB+2.2),u(Fe.rect(39.2,54,-54.6,-xn),zt.spine+2.8),u(Fe.rect(69,ze,-54.6,-es),zt.rearC+2.7),u(Fe.rect(39.2,46.5,-24,-xn),zt.blockRidge)}function Y_(i){const t=new Ss,e=[];q_(t,i,e);const n=t.build({plaster:Yt(13868168),cream:Yt(15524040),stone:Yt(14930868,"stone"),roof:Yt(12887954,"roof"),glass:Yt(5260346,"smooth"),white:Yt(15986918,"smooth"),brick:Yt(11758156,"smooth")});return n.children.filter(s=>s.name==="stone").forEach(s=>{const r=s.geometry.getAttribute("uv");for(let o=0;o<r.array.length;o++)r.array[o]*=.6}),{object:n,obstacles:e}}const $_={name:"palazzo-arnone",replace:["45d2860920194665-0"],build:Y_};function K_(i,t,e){const n=(c,h)=>t(c,h)-1,s=(c,h,u,f=8)=>Array.from({length:f},(d,p)=>{const v=2*Math.PI*(p+.5)/f;return[c+u*Math.cos(v),h+u*Math.sin(v)]}),r=(c,h,u,f,d,p,v,g)=>{const m=h.rect(u-d/2,u+d/2,f-p/2,f+p/2);i.walls(c,m,v,g),i.cap(c,m,g),i.cap(c,m,v,[],!0)},o=(c,h,u,f,d,p=d)=>{const v=new V(...h.p3(...u)),g=new V(...h.p3(...f)),m=g.clone().sub(v),x=new De(p,d,m.length(),7);x.applyQuaternion(new Ei().setFromUnitVectors(new V(0,1,0),m.normalize())),i.add(c,x.translate(...v.add(g).multiplyScalar(.5).toArray()))},a=(c,h,u,f)=>i.add(c,new Vi(f,8,6).translate(...h.p3(...u))),l=(c,h,u)=>{const f=s(c,h,u,16),d=(p,v)=>t(p,v)+.35;i.walls("stone",f,n,d),f.forEach((p,v)=>{const g=f[(v+1)%16];i.face("stone",[0,1,0],[p[0],d(...p),p[1]],[g[0],d(...g),g[1]],[c,d(c,h),h])})};{const u=Ae(280.7,325.1,52),f=u.rect(-3,3,-3,3).map(p=>t(...p));l(280.7,325.1,4.7);let d=Math.max(...f)+.1;r("stone",u,0,0,6,6,Math.min(...f)-1,d);for(const p of[5,4])r("stone",u,0,0,p,p,d,d+.35),d+=.35;r("stone",u,0,0,2.9,2.6,d,d+.5),r("stone",u,0,0,2.4,2.1,d+.5,d+2.8),r("stone",u,0,0,2.8,2.5,d+2.8,d+3.15),r("bronze",u,1.21,0,.05,1.4,d+1.1,d+2.1),d+=3.15,r("bronze",u,-.25,0,1.4,1.5,d,d+.25),r("bronze",u,-.55,0,.7,1.2,d+.25,d+1.15),r("bronze",u,-.95,0,.2,1.3,d+1.15,d+2.1),o("bronze",u,[-.45,d+1.1,0],[-.3,d+2.3,0],.55,.4);for(const p of[-.33,.33])o("bronze",u,[-.3,d+1.25,p],[.5,d+1.25,p],.3,.24),o("bronze",u,[.5,d+1.3,p],[.65,d+.2,p],.3,.2),o("bronze",u,[-.3,d+2.1,p*1.6],[.25,d+1.6,p*1.3],.19,.13);r("bronze",u,.45,0,.45,.75,d+1.55,d+1.68),a("bronze",u,[-.2,d+2.65,0],.34),e.push({ring:s(280.7,325.1,4.9,16),top:d+3})}{const u=Ae(296.2,348.2,52),f=Math.max(...s(296.2,348.2,3.3).map(v=>t(...v)))+.15;i.prism("stone",s(296.2,348.2,3.3),n,f);for(let v=0;v<12;v++){const g=s(296.2,348.2,3.1,6)[v%6],m=s(296.2,348.2,3.1,6)[(v+1)%6],x=v<6?0:.5,M=g[0]+(m[0]-g[0])*x,_=g[1]+(m[1]-g[1])*x;r("slate",Ae(M,_,0),0,0,.12,.12,f,f+1.1)}const d=s(296.2,348.2,3.1,6);d.forEach((v,g)=>{const m=d[(g+1)%6];i.add("slate",new Qo(new qu(new V(v[0],f+1.05,v[1]),new V(m[0],f+1.05,m[1])),1,.07,4))});let p=f;for(const v of[2.3,1.85,1.4])i.prism("stone",s(296.2,348.2,v),p-.05,p+.3),p+=.3;r("white",u,0,0,1.7,1.7,p,p+.4),r("white",u,0,0,1.35,1.35,p+.4,p+2.6),r("white",u,0,0,1.6,1.6,p+2.6,p+2.85),r("white",u,0,0,.9,.9,p+2.85,p+3.7),p+=3.7,o("white",u,[0,p,0],[0,p+1.45,0],.55,.28),o("white",u,[0,p+1.3,0],[0,p+1.95,0],.3,.26),a("white",u,[0,p+2.25,0],.26),o("white",u,[0,p+1.8,-.25],[.35,p+2.1,-.6],.12),o("slate",u,[.35,p+.4,-.6],[.35,p+3.3,-.6],.06),o("white",u,[.3,p+3.2,-.6],[.05,p+1.9,-.75],.08,.28),e.push({ring:s(296.2,348.2,3.6),top:p+3.35})}}const ee=Ae(260.5,341.4,52),Z_=265.3,Lf=1.06,Bt=i=>Z_+(i>0?i*Lf:i);function j_(i,t,e){const n=(w,A)=>t(w,A)-1.2,s=w=>w.flatMap((A,P)=>{const L=w[(P+1)%w.length],F=Math.ceil(Math.hypot(L[0]-A[0],L[1]-A[1])/4);return Array.from({length:F},(H,Y)=>[A[0]+(L[0]-A[0])*Y/F,A[1]+(L[1]-A[1])*Y/F])}),r=(...w)=>w.map(([A,P])=>ee.p2(A,P)),o=(w,A,P,L,F,H,Y)=>{const tt=ee.rect(A,P,L,F);i.walls(w,tt,Bt(H),Bt(Y)),i.cap(w,tt,Bt(Y)),i.cap(w,tt,Bt(H),[],!0)},a=(w,A,P,L=w)=>{i.walls(w,s(A),n,Bt(P)),i.cap(L,A,Bt(P))},l=(w,A)=>e.push({ring:w,top:Bt(A)}),c=w=>(A,P=0)=>ee.p2(w+P,A),h=w=>(A,P=0)=>ee.p2(A,w+Math.sign(w)*P),u=w=>{const A=w(0),P=w(0,1);return[P[0]-A[0],P[1]-A[1]]},f=(w,A,P,L,F,H,Y=.06,tt=0)=>i.panel(w,A(P-L/2),A(P+L/2),Bt(F),Bt(H),u(A),Y,tt),d=(w,A,P,L,F,H,Y)=>{const tt=[A(P-L/2,-.05),A(P+L/2,-.05),A(P+L/2,Y),A(P-L/2,Y)];i.walls(w,tt,Bt(F),Bt(H)),i.cap(w,tt,Bt(H)),i.cap(w,tt,Bt(F),[],!0)},p=(w,A,P,L,F)=>{f("cream",w,A,L+.5,P-.25,P+F+.25,.08),f("glass",w,A,L,P,P+F,.14),f("white",w,A,.14,P,P+F,.2),d("cream",w,A,L+.9,P+F+.35,P+F+.65,.3)},v=(w,A,P,L,F)=>{const H=new ms([[w,-.3],[A,-.3],[A,P],[w,P]].map(Y=>new wt(Y[0],Y[1])));for(const{c:Y,w:tt,top:at}of L){const pt=tt/2,J=new Or;J.moveTo(Y-pt,-.1),J.lineTo(Y-pt,at-pt),J.absarc(Y,at-pt,pt,Math.PI,0,!0),J.lineTo(Y+pt,-.1),J.closePath(),H.holes.push(J)}return new Hi(H,{depth:F,bevelEnabled:!1,curveSegments:14})},g=(w,A,P,L,F,H=[])=>{for(let Y=L+.75;Y<F-.2;Y+=.75){let tt=A;for(const at of[...H].sort((pt,J)=>pt.c-J.c)){const pt=at.w/2+.95,J=Y-(at.top-at.w/2),nt=Y<at.top-at.w/2?at.w/2:J<pt?Math.sqrt(pt*pt-J*J):0;nt&&(at.c-nt>tt&&f("tan",w,(tt+at.c-nt)/2,at.c-nt-tt,Y,Y+.09,.05),tt=at.c+nt)}P>tt&&f("tan",w,(tt+P)/2,P-tt,Y,Y+.09,.05)}for(const Y of H){const tt=Y.w/2,at=Y.top-tt;for(let pt=0;pt<=8;pt++){const J=Math.PI*pt/8,nt=(Z,it)=>{const[dt,ut]=w(Y.c+Z*Math.cos(J+it),.06);return[dt,Bt(at+Z*Math.sin(J+it)),ut]},St=u(w);i.face("tan",[St[0],0,St[1]],nt(tt+.05,-.012),nt(tt+.95,-.008),nt(tt+.95,.008),nt(tt+.05,.012))}}},m=[-6.1,0,6.1].map(w=>({c:w,w:3.5,top:6.9})),x=[{c:-3,w:3,top:6.6}],M=ee.matrix(0,Bt(0),0).scale(new V(1,Lf,1));i.add("cream",v(-10.6,10.6,8,m,1.1),M);for(const w of[-10.6,9.5]){const A=new Gt().makeRotationY(Math.PI/2).setPosition(w,0,0);i.add("cream",v(-7,-1.1,8,x,1.1).applyMatrix4(A),M)}g(c(0),-10.6,10.6,0,8,m);for(const w of[-10.6,10.6])g(h(w),-7,0,0,8,x);for(const w of[-9.15,-3.05,3.05,9.15])d("cream",c(0),w,2.9,4.95,5.25,.15);const _=ee.rect(-7,0,-10.6,10.6);i.walls("cream",s(_),n,Bt(-.02)),i.cap("stone",_,Bt(-.02)),i.cap("tan",ee.rect(-4.8,-1.1,-9.5,9.5),Bt(7.6),[],!0),o("shade",-7,-4.8,-9.5,9.5,-.02,7.6);for(const w of[-6.1,0,6.1])f("cream",c(-4.8),w,2.4,0,4.2,.06),f("glass",c(-4.8),w,1.6,0,3.6,.12),f("glass",c(-4.8),w,1.8,4.6,5.9,.12,.8);const T=ee.rect(-20,0,-10.6,10.6);i.walls("cream",T,Bt(8),Bt(17.4)),i.cap("cream",T,Bt(8),[],!0),i.walls("salmon",s(ee.rect(-20,-7,-10.6,10.6)),n,Bt(8)),i.band("cream",T,Bt(8),Bt(8.55),.35),i.band("cream",T,Bt(16.1),Bt(16.4),.2),i.band("cream",T,Bt(17.4),Bt(17.75),.45),i.band("cream",T,Bt(17.75),Bt(18.1),.75);for(const w of[-9.15,-3.05,3.05,9.15]){for(const A of[-.62,.62])d("white",c(0),w+A,.72,8.55,9.7,.45),d("white",c(0),w+A,.55,9.7,15.75,.28),d("white",c(0),w+A,.85,15.75,16.1,.42);f("salmon",c(0),w,.5,9.8,15.7)}for(const w of[-6.1,0,6.1]){f("tan",c(0),w,3.1,9.6,15,.05,1.55),f("cream",c(0),w,2.55,9.7,14.6,.1,1.27),f("glass",c(0),w,1.95,9.9,14.2,.15,.97);for(const A of[-.33,.33])f("white",c(0),w+A,.1,9.9,13.1,.2);f("white",c(0),w,2,13.05,13.25,.21);for(let A=-3;A<=3;A++)d("white",c(0),w+A*.3,.14,8.6,9.5,.3);d("white",c(0),w,2.3,9.5,9.75,.4);for(const A of[-1.3,1.3])f("salmon",c(0),w+A,1.1,14.8,16);f("tan",c(0),w,.9,14.85,15.95,.12,.45)}let E=-4.6;for(const w of[6,8,2,7]){for(let A=0;A<w;A++,E+=.36)f("slate",c(0),E,.2,16.62,16.98,.07);E+=.32}for(const w of[-1,1]){const A=w<0?ee.rect(-20,-7,-16.4,-10.6):ee.rect(-20,-7,10.6,16.4);i.walls("cream",s(A),n,Bt(8)),i.walls("salmon",A,Bt(8),Bt(16)),i.band("cream",A,Bt(8),Bt(8.5),.3),i.band("cream",A,Bt(15.2),Bt(15.7),.25),i.band("cream",A,Bt(15.9),Bt(16.45),.65);const P=c(-7),L=h(w*16.4),F=w*13.3;g(P,w<0?-16.4:10.6,w<0?-10.6:16.4,0,8),g(L,-20,-7,0,8),p(P,F,9.6,1.5,2.9),p(P,F,4.6,1.2,2.2),f("glass",P,F,1.5,-.3,2.9,.1);for(const H of[-18,-13.5,-9])p(L,H,9.6,1.4,2.9),p(L,H,4.4,1.2,2.2);for(const H of[w*11.05,w*15.95])d("cream",P,H,.65,8.5,15.2,.2);for(const H of[-19.6,-7.4])d("cream",L,H,.65,8.5,15.2,.2)}for(const w of[-10.6,10.6])f("salmon",h(w),-3.5,5.6,9,15.7,.05),p(h(w),-3.5,9.6,1.4,2.9);const I=(w,A,P,L)=>{d("cream",w,(A+P)/2,P-A,L,L+1.25,-.4),d("white",w,(A+P)/2,P-A+.1,L+1.25,L+1.45,.1);const F=Math.floor((P-A)/1.1);for(let H=0;H<F;H++){const Y=A+(H+.5)*(P-A)/F,tt=pt=>{const[J,nt]=w(Y+.42*Math.cos(pt),.06);return[J,Bt(L+.65+.42*Math.sin(pt)),nt]},at=u(w);i.face("salmon",[at[0],0,at[1]],...Array.from({length:8},(pt,J)=>tt(J*Math.PI/4)))}};I(c(0),-10.6,10.6,18.1);for(const w of[-10.6,10.6])I(h(w),-20,-.4,18.1);for(const w of[-1,1])I(c(-7),w<0?-16.4:11,w<0?-11:16.4,16.45),I(h(w*16.4),-20,-7.4,16.45);const D=new ms;D.moveTo(-7.8,0),D.lineTo(7.8,0),D.quadraticCurveTo(5,.1,4.6,1.3),D.lineTo(-4.6,1.3),D.quadraticCurveTo(-5,.1,-7.8,0),i.add("cream",new Hi(D,{depth:.35,bevelEnabled:!1,curveSegments:6}),ee.matrix(.02,Bt(19.3),0));for(const w of[-3.4,3.4])f("salmon",c(.02),w,1,19.5,20.45,.06,.5);const y=new ms;y.moveTo(-5,0),y.lineTo(5,0),y.quadraticCurveTo(3,.15,2.5,1.1),y.quadraticCurveTo(2.2,2.15,0,2.2),y.quadraticCurveTo(-2.2,2.15,-2.5,1.1),y.quadraticCurveTo(-3,.15,-5,0),i.add("salmon",new Hi(y,{depth:.55,bevelEnabled:!1,curveSegments:6}),ee.matrix(.08,Bt(19.3),0)),f("cream",c(.08),0,1.5,19.6,21.15,.07,.3),f("bronze",c(.08),0,1.1,19.75,20.5,.12,.4);for(const w of[-.6,-.2,.2,.6])o("bronze",-.4,0,w-.13,w+.13,21.3,w*w>.2?21.85:22.05);o("bronze",-.45,.05,-.8,.8,21.25,21.55),i.roof("coppi","tan",ee,[-20,-.6,-10.2,10.2],Bt(17.6),Bt(19.9),{hip1:7,over:0});for(const w of[-1,1])i.roof("coppi","tan",ee,w<0?[-20,-7.4,-16,-10.6]:[-20,-7.4,10.6,16],Bt(16.2),Bt(17.8),{hip1:3,over:0});const S=[[-16.4,16.45],[-13.3,17.9],[-10.7,16.5],[-10.6,17.7],[0,20],[10.6,17.7],[10.7,16.5],[13.3,17.9],[16.4,16.45]];for(let w=1;w<S.length;w++){const[A,P]=[S[w-1],S[w]],L=(H,Y,tt)=>ee.p3(Y,Bt(H[1]+tt),H[0]),F=[-u(c(0))[0],0,-u(c(0))[1]];i.face("slate",F,L(A,-20.05,-.4),L(P,-20.05,-.4),L(P,-20.05,.35),L(A,-20.05,.35)),i.face("slate",[0,1,0],L(A,-20.05,.35),L(P,-20.05,.35),L(P,-19.5,.35),L(A,-19.5,.35)),i.face("slate",[-F[0],0,-F[2]],L(A,-19.5,-.4),L(P,-19.5,-.4),L(P,-19.5,.35),L(A,-19.5,.35))}const N=(w,A=0)=>ee.p2(-20-A,w);f("tan",N,0,21.2,8,17.35,.03);for(const w of[-13.5,13.5])f("tan",N,w,5.8,8,15.95,.03);l(ee.rect(-20.7,.8,-11.4,11.4),20.4),l(ee.rect(-1,.8,-5.2,5.2),22.1);for(const w of[-1,1])l(w<0?ee.rect(-20.7,-6.3,-17.1,-11.4):ee.rect(-20.7,-6.3,11.4,17.1),18);const R=[ee.p2(-44,-12.6),ee.p2(-32,-12.6),...Array.from({length:15},(w,A)=>{const P=-Math.PI/2+Math.PI*(A+1)/16;return ee.p2(-32+12.4*Math.cos(P),12.6*Math.sin(P))}),ee.p2(-32,12.6),ee.p2(-44,12.6)];a("white",R,15.6),i.band("slate",R,Bt(15.45),Bt(15.85),.3);const U=ee.p3(-32,Bt(17),0);R.forEach((w,A)=>{const P=R[(A+1)%R.length];i.face("slate",[0,1,0],[w[0],Bt(15.85),w[1]],[P[0],Bt(15.85),P[1]],U)}),l(ke(R,.4),17);for(const w of[-1,1]){const A=w*9,P=w*(w<0?16.4:17),L=r([-20,A],[-20,P],[-44,P],[-44,A]);i.walls(w<0?"white":"tan",s(L),n,(F,H)=>{const Y=(F-ee.p2(0,0)[0])*Math.cos(52*Math.PI/180)+(H-ee.p2(0,0)[1])*Math.sin(52*Math.PI/180);return Bt(Math.abs(Y-P)<.1?9.3:Math.abs(Y-A)<.1?11:9.3+1.7*(P-Y)/(P-A))}),i.face("slate",[0,1,0],ee.p3(-20,Bt(11),A),ee.p3(-44,Bt(11),A),ee.p3(-44,Bt(9.3),P),ee.p3(-20,Bt(9.3),P));for(const F of[-23,-27.5,-32,-36.5])f("glass",h(P),F,1.2,6.2,8.2,.07);l(r([-20.7,w*8.9],[-20.7,P+w*.2],[-44,P+w*.2],[-44,w*8.9]),11)}const X=ee.rect(-60.5,-44,-13.7,12);i.walls("tan",s(X),n,Bt(21)),i.band("white",X,Bt(20.7),Bt(21.2),.3),i.roof("slate","tan",Ae(...ee.p2(-52.25,-.85),142),[-12.85,12.85,-8.25,8.25],Bt(21.2),Bt(22.7),{over:.3});for(const w of[-7,0,6])f("glass",(A,P=0)=>ee.p2(-60.5-P,A),w,1.6,16.8,18.8,.07);for(const w of[-57,-49])f("glass",h(-13.7),w,1.4,15.8,18.3,.07);l(ke(X,.4),22.8);const z=ee.rect(-60.5,-44,12,20.5);a("white",z,13.8,"slate"),i.band("slate",z,Bt(13.8),Bt(14.15),.15);for(const w of[-56,-49])f("glass",h(20.5),w,1.2,11.4,13,.07);l(ke(z,.2),14.2);for(let w=0;w<9;w++)a("stone",ee.rect(w*.42,(w+1)*.42,-8.9,8.9),-.02-w*.24);for(const w of[-10.1,10.1])a("salmon",ee.rect(.05,3.9,w-1.2,w+1.2),-.5,"stone");l(ee.rect(.8,4,-11.4,11.4),0);for(const[w,A,P]of[[-9,-29,-16.4],[-7.9,16.4,27]]){const L=ee.rect(w-.6,w,A,P);a("cream",L,4.6),i.band("white",L,Bt(4.6),Bt(4.9),.2);const F=c(w),H=4,Y=(P-A)/H;for(let tt=0;tt<H;tt++){const at=A+(tt+.5)*Y;tt===(A<0?H-1:0)?f("glass",F,at,1.7,-.6,3,.07,.85):f("salmon",F,at,Y-.8,.9,3.9)}for(let tt=A+.3;tt<P;tt+=.55)d("white",F,tt,.2,4.9,5.6,-.3);d("white",F,(A+P)/2,P-A,5.6,5.85,-.45),l(ee.rect(w-.8,w+.2,A-.3,P+.3),5.9)}}function J_(i){const t=new Ss,e=[];return j_(t,i,e),K_(t,i,e),{object:t.build({cream:Yt(15786952),salmon:Yt(15044458),coppi:Yt(13413267,"roof"),slate:Yt(7432802),shade:Yt(11890518),tan:Yt(14467481),white:Yt(15723488),stone:Yt(12564649),glass:Yt(5398636,"smooth"),bronze:Yt(6126185,"smooth")}),obstacles:e}}const Q_={name:"rendano",replace:["ab7965ad4c674ad8-1","e4d789a1a0674007-0","1e56d489a69349ab-0"],build:J_},If=[-88.2,-305.7],Dt=Ae(...If,75),ns=Ae(...If,165),is=[[-97.1,-356.5],[-59.9,-366.7],[-48.8,-324.7],[-60.9,-321.7],[-69.2,-351],[-97.1,-343],[-89,-312.7],[-99.4,-309.4],[-107,-336.9],[-109.3,-336.2],[-113,-349.9]],ss=[[-117.9,-400.2],[-113.4,-388.4],[-121.2,-385.4],[-120.3,-382.4],[-86.5,-393.2],[-83.6,-384.4],[-86.4,-383.5],[-83.9,-376.6],[-89,-374.6],[-91.3,-382.1],[-104.6,-378],[-103.2,-375.5],[-101.5,-376],[-97.1,-356.5],[-113,-349.9],[-122.7,-345.2],[-127.1,-353.6],[-141.7,-391.8],[-127.2,-397.4],[-126.8,-396.5]],tc=[[-129.5,-388.9],[-127.8,-384.9],[-122.2,-387],[-124.4,-391]],hi=[[-30.9,-317.4],[-37.4,-315.3],[-42.6,-331.4],[-39.1,-332.8],[-34.2,-327.7]],Ui=[[-43.7,-299.7],[-49.9,-297.8],[-51.4,-303.2],[-45.3,-304.9]],ec=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function qn(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const ps=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function an(i,t,e,n,s,r,o=!1,a="trim"){const l=(c,h,u,f,d)=>i.panel(c,ps(t,(e-h)/t.len),ps(t,(e+h)/t.len),u,f,t.out,d,o?h:0);l(a,s/2+.22,n-.22,n+r+.22,.06),l("dark",s/2,n,n+r,.11)}function $o(i,t,e,n,s,r,o){const a=Math.hypot(...e.out),[l,c]=ps(e,n/e.len),h=new Ei().setFromUnitVectors(new V(0,0,1),new V(e.out[0]/a,0,e.out[1]/a));i.add(t,new bi(r,16),new Gt().compose(new V(l+e.out[0]/a*o,s,c+e.out[1]/a*o),h,new V(1,1,1)))}function nc(i,t,e,n,s){$o(i,"trim",t,e,n,s+.22,.07),$o(i,"dark",t,e,n,s,.11)}function tx(i,t,e,n,s,r,o,a,l){const c=[[s,o],[r,o],[r,a],[(s+r)/2,l],[s,a]],h=m=>c.map(([x,M])=>Dt.p3(m,M,x)),u=h(e),f=h(n),d=Dt.p3(-1,0,0),p=Dt.p3(0,0,0),v=[d[0]-p[0],0,d[2]-p[2]];i.face(t,v,...u),i.face(t,[-v[0],0,-v[2]],...f);const g=Dt.p3((e+n)/2,(o+a)/2,(s+r)/2);u.forEach((m,x)=>{const M=(x+1)%u.length,_=[(m[0]+u[M][0])/2-g[0],(m[1]+u[M][1])/2-g[1],(m[2]+u[M][2])/2-g[2]];i.face(t,_,m,u[M],f[M],f[x])})}function uu(i,t,e,n){const s=t*1.5,r=8,o=Math.acos((s-t)/s);i.moveTo(-t,e),i.lineTo(t,e);for(let a=0;a<=r;a++)i.lineTo(t-s+s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));for(let a=r-1;a>=0;a--)i.lineTo(s-t-s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));return i}const ex={name:"san-domenico",replace:["25dc88463fea4fdc-3","25dc88463fea4fdc-1","25dc88463fea4fdc-2","25dc88463fea4fdc-4"],build(i){const t=new Ss,e=(Z,it)=>i(Z,it)-1.5,n=i(...Dt.p2(-2,0)),s=[],r=(Z,it,dt)=>s.push({ring:Z,top:it,...dt?{holes:dt}:{}}),o=(Z,it,dt)=>t.prism(Z,Dt.rect(...it),e,dt,"tiles"),a=-.4,l=n+14,c=n+17.3;t.walls("church",Dt.rect(.3,26.5,-7,6.2),e,l),t.roof("tiles","church",Dt,[.7,26.5,-7,6.2],l,c),t.band("trim",Dt.rect(.3,26.5,-7,6.2),l-.75,l-.35,.18);for(const[Z,it]of[[6.2,1],[-7,-1]]){const dt=qn(Dt,[0,Z],[26.5,Z],[0,it]);for(const ut of[9.5,15.7,21.9])an(t,dt,ut,l-5.2,1.9,3.1)}tx(t,"church",-.05,.75,-7.05,6.25,n-1.5,l+.5,c+.65);for(const Z of[-1,1]){const it=Dt.p3(-.2,l+.5,a+Z*6.75),dt=Dt.p3(-.2,c+.65,a),ut=Dt.p3(.9,c+.65,a),k=Dt.p3(.9,l+.5,a+Z*6.75),lt=st=>[st[0],st[1]+.12,st[2]];t.face("trim",[0,1,0],lt(it),lt(dt),lt(ut),lt(k))}const h=qn(Dt,[0,-7],[0,6.2],[-1,0]),u=a+7;t.add("trim",new Re(.12,1.1,.12),Dt.matrix(.3,c+1.3,a)),t.add("trim",new Re(.6,.12,.12),Dt.matrix(.3,c+1.5,a));const f=(Z,it,dt,ut,k,lt,st)=>{const ht=uu(new ms,it,0,dt);ut&&ht.holes.push(uu(new Or,ut,.02,k)),t.add(Z,new Hi(ht,{depth:lt,bevelEnabled:!1}),Dt.matrix(st,n-.05,a))};f("trim",3.1,4.9,2.5,4.8,.65,-.02),f("church",2.5,4.8,2,4.6,.4,-.02),f("trim",2,4.6,1.55,4.3,.25,-.02),f("wood",1.55,4.3,0,0,.1,-.02);const d=n+11.7;$o(t,"dark",h,u,d,2.45,.1);for(const[Z,it,dt]of[[3,.27,32],[2.5,.17,32],[.55,.14,12]])t.add("trim",new js(Z,it,6,dt),Dt.matrix(-.3,d,a));for(let Z=0;Z<16;Z++){const it=Z*Math.PI/8,dt=new Re(1.9,.13,.12).translate(1.5,0,0).rotateZ(it);t.add("trim",dt,Dt.matrix(-.25,d,a)),t.add("trim",new js(.4,.07,4,8).translate(Math.cos(it)*2.1,Math.sin(it)*2.1,0),Dt.matrix(-.25,d,a))}for(const[Z,it]of[[-6.95,a-3.25],[a+3.25,6.15]]){t.walls("church",Dt.rect(-1.15,.1,Z,it),e,n+6),t.face("tiles",[0,1,0],Dt.p3(-1.45,n+6,Z),Dt.p3(-1.45,n+6,it),Dt.p3(0,n+6.9,it),Dt.p3(0,n+6.9,Z));for(const k of[Z,it])t.face("church",Dt.p3(0,0,k===Z?-1:1).map((lt,st)=>lt-Dt.p3(0,0,0)[st]),Dt.p3(-1.15,n+6,k),Dt.p3(0,n+6,k),Dt.p3(0,n+6.72,k));t.band("trim",Dt.rect(-1.15,-.05,Z+.02,it-.02),n+4.5,n+4.75,.12);const dt=qn(Dt,[-1.15,Z],[-1.15,it],[-1,0]);for(const k of[.28,.72])nc(t,dt,dt.len*k,n+3.2,.25);const ut=(k,lt)=>{const[st,ht]=ps(dt,k);return[st+dt.out[0]*.08,lt,ht+dt.out[1]*.08]};t.face("trim",[dt.out[0],0,dt.out[1]],ut(.08,n+4.75),ut(.92,n+4.75),ut(.5,n+5.85))}r(Dt.rect(-1.6,26.5,-7.4,6.6),c+2),o("church",[6.6,24,6.2,12.55],n+4.6),t.face("tiles",[0,1,0],Dt.p3(6.3,n+4.5,12.75),Dt.p3(24,n+4.5,12.75),Dt.p3(24,n+6.3,6.25),Dt.p3(6.3,n+6.3,6.25)),t.face("church",Dt.p3(-1,0,0).map((Z,it)=>Z-Dt.p3(0,0,0)[it]),Dt.p3(6.6,n+4.6,6.2),Dt.p3(6.6,n+4.6,12.55),Dt.p3(6.6,n+6.3,6.2)),r(Dt.rect(7.6,24,6.6,12.6),n+6.3);const p=32.5,v=.2,g=n+14.2;t.walls("church",Dt.rect(26.4,39,-7,7),e,g),t.band("trim",Dt.rect(26.4,39,-7,7),g-.6,g-.2,.18);const m=ke(Dt.rect(26.4,39,-7,7),.4),x=Dt.rect(p-4.6,p+4.6,v-4.6,v+4.6);m.forEach((Z,it)=>{const dt=(it+1)%4;t.face("tiles",[0,1,0],[Z[0],g-.1,Z[1]],[m[dt][0],g-.1,m[dt][1]],[x[dt][0],n+16.4,x[dt][1]],[x[it][0],n+16.4,x[it][1]])});for(const[Z,it,dt]of[[[26.4,7],[39,7],[0,1]],[[39,7],[39,-7],[1,0]]]){const ut=qn(Dt,Z,it,dt);an(t,ut,ut.len/2,n+10,1.7,2.6,!0)}const[M,_]=Dt.p2(p,v),T=-75*Math.PI/180,E=(Z,it,dt,ut,k,lt=!1)=>{const st=1/Math.cos(Math.PI/8),ht=new De(dt/2*st,it/2*st,k-ut,8,1,lt).rotateY(Math.PI/8+T);return t.add(Z,ht.toNonIndexed(),new Gt().makeTranslation(M,(ut+k)/2,_)),ht},I=(Z,it)=>{const dt=it*Math.PI/4,ut=Z/2,k=ut*Math.tan(Math.PI/8),lt=[Math.cos(dt),Math.sin(dt)],st=[-lt[1],lt[0]];return qn(Dt,[p+lt[0]*ut-st[0]*k,v+lt[1]*ut-st[1]*k],[p+lt[0]*ut+st[0]*k,v+lt[1]*ut+st[1]*k],lt)};E("church",10.8,10.8,n+13.8,n+20.8),E("trim",11.3,11.3,n+16.4,n+17),E("trim",11.2,11.2,n+20.4,n+20.9),E("tiles",11.9,11.9,n+20.9,n+21.35),E("church",9.9,9.9,n+21.3,n+23.2),E("trim",10.4,10.4,n+23.1,n+23.5);for(let Z=0;Z<8;Z++){const it=I(10.8,Z);an(t,it,it.len/2,n+17.2,Z%2?.9:1.4,Z%2?2:2.9,!0),nc(t,I(9.9,Z),it.len*.46,n+22.2,.55);const dt=(Z+.5)*Math.PI/4;for(const[lt,st,ht,ft]of[[5.85,"trim",n+17,3.9],[5.55,"trim",n+21.3,2.2]])t.add(st,new Re(.55,ft,.55).rotateY(-dt),Dt.matrix(p+Math.cos(dt)*lt,ht+ft/2,v+Math.sin(dt)*lt));const[ut,k]=Dt.p2(p+Math.cos(dt)*5.55,v+Math.sin(dt)*5.55);t.add("trim",new Xo([[0,0],[.25,0],[.14,.25],[.36,.65],[.12,.95],[0,1.25]].map(lt=>new wt(...lt)),6),new Gt().makeTranslation(ut,n+23.45,k))}const D=n+23.4,y=6.1,S=4.8,N=Array.from({length:9},(Z,it)=>{const dt=it/8*1.33;return new wt(S*Math.cos(dt),y*Math.sin(dt)/Math.sin(1.33))}),R=new Xo(N,16,T).toNonIndexed();R.computeVertexNormals(),t.add("copper",R,new Gt().makeTranslation(M,D,_));for(let Z=0;Z<16;Z++){const it=T+Z*Math.PI/8,dt=new Gu(N.map(ut=>new V(Math.sin(it)*ut.x,ut.y,Math.cos(it)*ut.x)));t.add("copper",new Qo(dt,8,Z%2?.05:.08,3),new Gt().makeTranslation(M,D,_))}const U=D+y;E("trim",3.5,3.3,U-.35,U+.25),E("church",2.4,2.4,U+.2,U+2.5),E("trim",3.1,3.1,U+2.4,U+2.75);for(let Z=0;Z<8;Z++){const it=I(2.4,Z);an(t,it,it.len/2,U+.6,.45,1.4,!0)}t.add("copper",new Vi(1.35,12,5,0,Math.PI*2,0,Math.PI/2),new Gt().makeTranslation(M,U+2.7,_)),t.add("copper",new De(.15,.3,.9,6),new Gt().makeTranslation(M,U+4.4,_)),t.add("copper",new Vi(.4,8,6),new Gt().makeTranslation(M,U+5.1,_)),t.add("lead",new Re(.1,1.3,.1),Dt.matrix(p,U+6,v)),t.add("lead",new Re(.65,.1,.1),Dt.matrix(p,U+6.25,v)),r(Dt.rect(26.5,39.4,-7.4,7.4),n+16.6);for(const[Z,it]of[[6.2,n+24.7],[5,D+3.6],[3.9,U+.3],[1.8,U+6.7]])r(Array.from({length:12},(dt,ut)=>Dt.p2(p+Z*Math.cos(ut*Math.PI/6),v+Z*Math.sin(ut*Math.PI/6))),it);const X=ke(Ui,.05),z=ke(Ui,-.4),w=ke(Ui,-.55);t.walls("brick",X,e,n+11.4),t.cap("trim",X,n+11.4),t.walls("brick",z,n+11.2,n+16),t.band("trim",z,n+15.6,n+16.05,.25),t.cap("trim",z,n+16),t.walls("brick",w,n+15.8,n+21),t.band("trim",w,n+20.6,n+21.2,.45);const A=ke(Ui,-.95);t.walls("brick",A,n+21,n+22.4),t.band("trim",A,n+22.2,n+22.5,.35);const P=ke(Ui,-.65),L=[Ui.reduce((Z,it)=>Z+it[0],0)/4,Ui.reduce((Z,it)=>Z+it[1],0)/4];P.forEach((Z,it)=>{const dt=P[(it+1)%4];t.face("lead",[(Z[0]+dt[0])/2-L[0],1,(Z[1]+dt[1])/2-L[1]],[Z[0],n+22.5,Z[1]],[dt[0],n+22.5,dt[1]],[L[0],n+24.1,L[1]]);for(const[ut,k,lt,st]of[[w,n+17,1.3,2.9],[z,n+12.3,.8,1.7]]){const ht=ut[it],ft=ut[(it+1)%4],q=[(ht[0]+ft[0])/2-L[0],(ht[1]+ft[1])/2-L[1]],ot=Math.hypot(ft[0]-ht[0],ft[1]-ht[1]);an(t,{a:ht,b:ft,out:q,len:ot},ot/2,k,lt,st,!0),ut===w&&$o(t,"dark",{a:A[it],b:A[(it+1)%4],out:q,len:ot-1.1},(ot-1.1)/2,n+21.7,.35,.07)}}),t.add("lead",new De(.07,.07,1.9,5),new Gt().makeTranslation(L[0],n+24.9,L[1])),t.add("lead",new Vi(.32,8,6),new Gt().makeTranslation(L[0],n+24.6,L[1])),r(ke(Ui,.5),n+26),t.prism("stone",[Dt.p2(24.4,7),Dt.p2(34.6,7),Dt.p2(34.6,22.6),[-59.2,-289.9],[-61.4,-299.9]],e,n+11.5,"tiles"),t.roof("tiles","stone",ns,[7,22.6,-34.6,-24.2],n+11.5,n+14.3);const F=qn(Dt,[24,22.6],[34.6,22.6],[0,1]);an(t,F,5.3,n+8.6,1.3,2.1,!0),an(t,F,5.3,n+3.6,1.4,2);const H=qn(Dt,[34.6,22.6],[34.6,7],[1,0]);for(const Z of[3,7.5])for(const it of[3,7.5])an(t,H,Z,n+it,1.1,1.8);r(Dt.rect(23.7,35,7.4,23),n+14.4);for(const[Z,it,dt]of[[[39,47,.2,8.6],n+10.8,n+13.6],[[39,50,-8.1,.2],n+11.3,n+14.3]]){o("white",Z,it),t.roof("tiles","white",Dt,Z,it,dt,{over:.3});const ut=qn(Dt,[Z[1],Z[3]],[Z[1],Z[2]],[1,0]);nc(t,ut,ut.len/2,it+.2,.55),an(t,ut,ut.len/2,n+5.2,1.3,2.8,!0);for(const k of[.2,.8])an(t,ut,ut.len*k,n+1.6,.8,1.3);t.band("trim",Dt.rect(...Z),it-.3,it-.05,.12),r(Dt.rect(Z[0],Z[1]+.35,Z[2]-.3,Z[3]+.3),dt)}o("white",[41.3,47.3,8.6,12.4],n+5.6),t.roof("tiles","white",Dt,[41.3,47.3,8.6,12.4],n+5.6,n+8,{hip0:2.2,hip1:2.2}),an(t,qn(Dt,[47.3,12.4],[47.3,8.6],[1,0]),1.9,n+1.5,.9,2.2,!0),r(Dt.rect(41,47.7,9,12.8),n+8);const Y=i(-33,-318)+5.8;for(const[Z,it,dt]of[[hi[0],hi[4],[.95,.31]],[hi[4],hi[3],[.72,-.69]]]){const ut={a:Z,b:it,out:dt,len:Math.hypot(it[0]-Z[0],it[1]-Z[1])};for(const k of[.3,.7])for(const lt of[1.2,3.8])an(t,ut,ut.len*k,i(...ps(ut,k))+lt,.9,1.3)}t.prism("white",hi,e,Y,"tiles"),t.band("trim",hi,Y-.3,Y-.05,.15),t.roof("tiles","white",ns,[-12,3,-57.2,-51],Y,Y+2.1,{hip0:2.5,hip1:2.5,over:.1});const tt={a:hi[1],b:hi[0],out:[2.1,6.5],len:6.8};an(t,tt,3.4,i(-34,-316)+.1,1.2,2.3,!0),r(ke(hi,.4),Y+2.2);const at=(Z,it)=>s.some(dt=>dt.top>it&&ec(Z,dt.ring)&&!(dt.holes??[]).some(ut=>ec(Z,ut))),pt=(Z,it,dt,ut,k=!1)=>{const lt=Math.sign(nn.area(Z.map(st=>new wt(...st))))*(k?-1:1);Z.forEach((st,ht)=>{const ft=Z[(ht+1)%Z.length],q=Math.hypot(ft[0]-st[0],ft[1]-st[1]),ot=[(ft[1]-st[1])/q*lt,(st[0]-ft[0])/q*lt],O=Math.floor((q-1)/3.6),G={a:st,b:ft,out:ot,len:q};for(let et=0;et<O;et++){const C=q/2+(et-(O-1)/2)*3.6,[b,W]=ps(G,C/q),K=[b+ot[0]*.8,W+ot[1]*.8];for(const Q of ut){const $=it-Q;$>i(...K)+.7&&!at(K,$)&&!dt.some(mt=>ec(K,mt))&&an(t,G,C,$,1.15,1.85)}}})},J=i(...Dt.p2(15,-24))+12;t.walls("white",is,e,J),t.cap("tiles",is,J),t.band("trim",is,J-.45,J-.15,.2),t.roof("tiles","white",Dt,[-12.3,43,-51.5,-38.4],J,J+3.2,{hip0:6,hip1:6.5}),t.roof("tiles","white",ns,[-45,-8.3,-43,-30.3],J,J+3.2),t.roof("tiles","white",ns,[-45,-6.8,-1.1,10],J,J+2.8,{hip1:4}),pt(is,J,[ss],[2.9,6.5]),pt(is,J,[ss,Dt.rect(0,31,-39.5,-6)],[10]);for(const[Z,it,dt]of[[[30.3,-8.2],[30.3,-38.5],[-1,0]],[[30.3,-38.5],[1,-38.5],[0,1]],[[1,-38.5],[1,-7],[1,0]]]){const ut=qn(Dt,Z,it,dt),k=Math.floor(ut.len/3.7);for(let lt=0;lt<k;lt++){const st=(lt+.5)*ut.len/k,ht=i(...ps(ut,st/ut.len));an(t,ut,st,ht-.1,2.6,4,!0)}}const nt=i(...Dt.p2(-12,-75))+13.5;return t.walls("church",ss,e,nt),t.walls("church",tc,e,nt,!0),t.cap("tiles",ss,nt,[tc]),t.band("trim",ss,nt-.45,nt-.15,.2),t.roof("tiles","church",ns,[-96,-50,12.2,23.3],nt,nt+3,{hip0:5,hip1:5}),t.roof("tiles","church",Dt,[-12.2,24,-83.2,-74.6],nt,nt+2.5,{hip1:4}),t.roof("tiles","church",ns,[-75,-51.5,-4.3,12.2],nt,nt+2.8,{hip1:6}),t.roof("tiles","church",ns,[-97,-83.2,4.6,13.4],nt,nt+2.2,{hip0:4}),t.roof("tiles","church",Dt,[17,22.3,-74.6,-67.3],nt,nt+1.4,{hip1:2}),pt(ss,nt,[is],[2.8,6.3,9.8]),r(ke(is,.4),J+3.3),r(ke(ss,.4),nt+3.1,[tc]),{object:t.build({church:Yt(14928038),white:Yt(15786176),stone:Yt(14732200,"stone"),brick:Yt(14263428,"stone"),tiles:Yt(13217433,"roof"),copper:Yt(8822161),trim:Yt(15720902),dark:Yt(4867135,"smooth"),wood:Yt(9066038,"smooth"),lead:Yt(11841700,"roof")}),obstacles:s}}},Me=Ae(-37.9,-15.5,310.2),ic=[[-40.84,-12.05],[-43.77,-8.58],[-70.63,-31.26],[-53.21,-52.39],[-54.74,-53.71],[-52.08,-57.71],[-41.9,-49.88],[-51.09,-38.02],[-32,-22.5]],ui=[[-53.21,-52.39],[-57.39,-47.58],[-62.95,-52.02],[-59.17,-56.94]],fu=[[-30.64,-38.37],[-33.34,-34.35],[-27.6,-29.95],[-32.5,-22.9],[-51.09,-38.02],[-45.94,-44.66]],du=[[-88.26,-62.08],[-75.12,-82.4],[-52.3,-68.58],[-36.59,-57.83],[-37.6,-56.54],[-25.22,-44.64],[-24.51,-40.78],[-27.45,-37.54],[-29.75,-39.7],[-30.64,-38.37],[-45.94,-44.66],[-41.9,-49.88],[-52.08,-57.71],[-54.74,-53.71],[-68.75,-63.11],[-73.48,-55.99]],Ao=[[-72.52,-49.28],[-65.91,-44.4],[-63.53,-47.57],[-58.22,-46.55],[-70.63,-31.26],[-110.08,-56.45]],Ro=[[-63.53,-47.57],[-61.23,-50.64],[-57.39,-47.58],[-58.22,-46.55]],Co=[[-119.19,-74.8],[-93.85,-59.44],[-92.47,-61.26],[-89.78,-59.74],[-88.26,-62.08],[-73.48,-55.99],[-76.16,-51.97],[-72.52,-49.28],[-110.08,-56.45],[-135.3,-72.55],[-133.17,-80.55]],Po=[[-118.62,-88.35],[-120.92,-80.63],[-122.35,-81.3],[-124.18,-77.83],[-119.19,-74.8],[-133.17,-80.55],[-130.58,-90.29]],nx=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function sc(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const mi=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function rs(i,t,e,n,s,r,o=!1,a="trim"){const l=(c,h,u,f,d)=>i.panel(c,mi(t,(e-h)/t.len),mi(t,(e+h)/t.len),u,f,t.out,d,o?h:0);l(a,s/2+.2,n-.2,n+r+.2,.06),l("dark",s/2,n,n+r,.14)}function ix(i,t,e,n,s){const r=f=>s.map(([d,p])=>Me.p3(f,p,d)),o=r(e),a=r(n),l=Me.p3(0,0,0),c=Me.p3(-1,0,0),h=[c[0]-l[0],0,c[2]-l[2]];i.face(t,h,...o),i.face(t,[-h[0],0,-h[2]],...a);const u=Me.p3((e+n)/2,s.reduce((f,d)=>f+d[1],0)/s.length,0);o.forEach((f,d)=>{const p=(d+1)%o.length;i.face(t,[(f[0]+o[p][0])/2-u[0],(f[1]+o[p][1])/2-u[1],(f[2]+o[p][2])/2-u[2]],f,o[p],a[p],a[d])})}const sx={name:"san-francesco-assisi",replace:["73eb9917fa60403b-0","73eb9917fa60403b-2","73eb9917fa60403b-3"],build(i){const t=new Ss,e=(L,F)=>i(L,F)-1.5,n=[],s=[],r=(L,F)=>{n.push({ring:L,top:F}),s.push({ring:L,top:F})},o=(L,F,H)=>s.some(Y=>Y.ring!==H&&Y.top>F&&nx(L,Y.ring)),a=En(7319),l=(L,F,H,{pitch:Y=3.4,width:tt=1.1,height:at=1.8,arch:pt=[],only:J=nt=>!0}={})=>{const nt=Math.sign(nn.area(L.map(St=>new wt(...St))));L.forEach((St,Z)=>{if(!J(Z))return;const it=L[(Z+1)%L.length],dt=Math.hypot(it[0]-St[0],it[1]-St[1]),ut=[(it[1]-St[1])/dt*nt,(St[0]-it[0])/dt*nt],k=Math.floor((dt-1.2)/Y),lt={a:St,b:it,out:ut,len:dt};for(let st=0;st<k;st++){const ht=dt/2+(st-(k-1)/2)*Y,[ft,q]=mi(lt,ht/dt),ot=[ft+ut[0]*.8,q+ut[1]*.8];H.forEach((O,G)=>{const et=F-O;et>i(...ot)+.8&&!o(ot,et,L)&&rs(t,lt,ht,et,tt,at,pt.includes(G))})}})},c=(L,F,H,Y,tt={})=>{t.walls("conv",L,e,F),t.band("trim",L,F-.6,F-.2,.2);const{planes:at}=wl(L,H,.3,a);for(const{plane:pt,triangle:J}of Tl(L,[],at))t.face("tiles",[0,1,0],...J.map(([nt,St])=>[nt,F+je(pt,[nt,St]),St]));t.cap("tiles",L,F-.05),l(L,F,Y,tt)},h=(L,F)=>Math.max(...L.map(H=>i(...H)))+F,u=i(...Me.p2(0,0)),f=u+7.4,d=u+14.4,p=u+18.4,v=Me.rect(24.6,38,9.2,23.4);t.walls("wall",ic,e,f),t.cap("tiles",ic,f),t.band("trim",ic,f-.6,f-.25,.2);for(const[L,F,H]of[[-9.1,-5.1,-9.5],[5.1,9.2,9.6]]){const Y=F>0?24.6:35.3;t.face("tiles",[0,1,0],Me.p3(.4,f-.3,H),Me.p3(Y,f-.3,H),Me.p3(Y,u+9,L>0?5.1:-5.1),Me.p3(.4,u+9,L>0?5.1:-5.1))}const g=Me.rect(.1,35.3,-5.1,5.1);t.walls("wall",g,u+6,d),t.band("trim",g,d-.6,d-.25,.2),t.roof("tiles","wall",Me,[.7,35.3,-5.1,5.1],d,p,{hip1:4,over:.3});for(const L of[-1,1]){const F=sc(Me,[1.5,L*5.1],[24,L*5.1],[0,L]);for(const H of[4.4,11.4,18.4])rs(t,F,H,d-4.6,1.4,3,!0)}for(const[L,F]of[[5.4,-9.1],[13,-9.1],[20.6,-9.1]]){const H=sc(Me,[L-1,F],[L+1,F],[0,-1]);rs(t,H,1,f-4.6,1.4,2.6,!0)}const m=u+13;t.walls("wall",v,f-1,m),t.band("trim",v,m-.6,m-.25,.2),t.roof("tiles","wall",Me,[24.6,38,9.2,23.4],m,m+5,{hip0:6,hip1:6,over:.3}),l(v,m,[3.6],{pitch:4,width:1.3,height:2.4,arch:[0],only:L=>L===1||L===2});const x=sc(Me,[0,-9.1],[0,9.2],[-1,0]);ix(t,"wall",-.1,.65,[[-9.2,u-1.5],[9.3,u-1.5],[9.3,u+8.3],[5.2,u+9.3],[5.2,u+13.2],[0,u+16],[-5.2,u+13.2],[-5.2,u+9.3],[-9.2,u+8.3]]),t.band("ochre",Me.rect(-.12,.1,-9.3,9.4),u+6.7,u+7.6,.12);for(const[L,F]of[[-9.2,8.3],[-5.2,13.2],[-2,13],[2,13],[5.2,13.2],[9.3,8.3]])Math.abs(L)<3||t.add("trim",new Re(.9,F+1.4,.55),Me.matrix(-.3,u-.8+(F+1.4)/2,L+(L>0?-.45:.45)));for(const L of[-1,1])t.face("ochre",[-1,.4,0],Me.p3(-.2,u+13.2,5.2*L),Me.p3(-.2,u+16.1,0),Me.p3(-.4,u+16.1,0),Me.p3(-.4,u+13.2,5.2*L));const M=x.len/2+.05;t.panel("ochre",mi(x,(M-2.2)/x.len),mi(x,(M+2.2)/x.len),u-.2,u+5.6,x.out,.04,2.2),rs(t,x,M,u,3,4.4,!0),rs(t,x,M,u+9.3,2,2.8);for(const L of[-3.5,3.5]){const F=M+L,H=u+9.2;t.panel("trim",mi(x,(F-.9)/x.len),mi(x,(F+.9)/x.len),H,H+3.2,x.out,.1,.9),t.panel("ochre",mi(x,(F-.6)/x.len),mi(x,(F+.6)/x.len),H+.2,H+3,x.out,.15,.6)}r(Me.rect(0,35.3,-5.1,5.1),p+.2),r(Me.rect(0,35.3,-9.1,-5.1),f+2.2),r(Me.rect(0,24.6,5.1,9.2),f+2.2),r(v,m+5.2),r(Me.rect(35.3,38,9.2,18.3),f+.3);const[_,T]=Me.p2(40.3,-3.4),E=7.3,I=u+9.4;t.add("wall",new De(E,E,I-u+1.6,16,1,!0).toNonIndexed(),new Gt().makeTranslation(_,(I+u-1.6)/2,T)),t.add("trim",new De(E+.3,E+.3,.35,16),new Gt().makeTranslation(_,I-.2,T));const D=8,y=.95;for(let L=0;L<D;L++){const F=E-(E-1.9)*L/D,H=E-(E-1.9)*(L+.75)/D,Y=I+L*y;t.add("tiles",new De(H,F,y,16).toNonIndexed(),new Gt().makeTranslation(_,Y+y/2,T))}const S=I+D*y;t.add("wall",new De(1.5,1.7,2.1,10).toNonIndexed(),new Gt().makeTranslation(_,S+1,T)),t.add("dark",new De(.62,.62,1.3,8,1,!1,0,Math.PI).toNonIndexed(),new Gt().makeTranslation(_,S+1.1,T).multiply(new Gt().makeRotationY(-.5)));for(let L=0;L<5;L++)t.add("tiles",new De(1.7-L*.3-.3,1.7-L*.3,.45,10).toNonIndexed(),new Gt().makeTranslation(_,S+2.3+L*.4,T));t.add("trim",new De(.05,.05,1.1,4),new Gt().makeTranslation(_,S+4.8,T)),r(Array.from({length:16},(L,F)=>[_+E*Math.cos(F*Math.PI/8),T+E*Math.sin(F*Math.PI/8)]),S+5.5);const N=[ui.reduce((L,F)=>L+F[0],0)/4,ui.reduce((L,F)=>L+F[1],0)/4],R=i(...N),U=R+19.5,X=R+23.8;t.walls("wall",ui,e,U),t.band("trim",ui,R+9.8,R+10.2,.15),t.band("trim",ui,U-.5,U,.25);const z=ke(ui,-.2);t.walls("wall",z,U,X),t.band("trim",z,X-.5,X,.3),ui.forEach((L,F)=>{const H=ui[(F+1)%4],Y=Math.hypot(H[0]-L[0],H[1]-L[1]),tt=[(L[0]+H[0])/2-N[0],(L[1]+H[1])/2-N[1]],at={a:L,b:H,out:tt,len:Y};rs(t,at,Y/2,U+.5,1.6,3.2,!0),rs(t,at,Y/2,R+11.8,.7,1.6,!0),t.face("tiles",[tt[0],1,tt[1]],[L[0],X,L[1]],[H[0],X,H[1]],[N[0],X+3.6,N[1]])}),t.add("trim",new De(.06,.06,1.6,4),new Gt().makeTranslation(N[0],X+4.2,N[1])),r(ke(ui,.3),X+5.1);const w=[2.8,6.4,10,13.6],A=i(-55,-62)+11;return c(du,A,"hip",w,{arch:[0]}),r(du,A+3.7),c(fu,u+9.4,"mono",w),r(fu,u+11.9),c(Ao,h(Ao,5.5),"hip",w),r(Ao,h(Ao,5.5)+3.7),t.prism("conv",Ro,e,h(Ro,4),"tiles"),r(Ro,h(Ro,4)+.1),c(Co,h(Co,7),"gable",w),r(Co,h(Co,7)+3.7),c(Po,h(Po,8),"hip",w),r(Po,h(Po,8)+3.7),{object:t.build({wall:Yt(15391406),conv:Yt(14998208),trim:Yt(15984847),ochre:Yt(13147244),tiles:Yt(13413267,"roof"),dark:Yt(4866105,"smooth")}),obstacles:n}}},xe=([i,t,e,n])=>[[i,e],[t,e],[t,n],[i,n]],rc=i=>i.flatMap((t,e)=>{const n=i[(e+1)%i.length],s=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3);return Array.from({length:s},(r,o)=>[t[0]+(n[0]-t[0])*o/s,t[1]+(n[1]-t[1])*o/s])}),pu={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]},oc=(i,t,e)=>i==="n"||i==="s"?[e,t]:[t,e];function rx(i){const t=new Ss,e=[],n=(q,ot)=>i(q,ot)-1.3,s=(q,ot,O=.5)=>e.push({ring:ke(xe(q),O),top:ot}),r=(q,ot,O)=>{t.walls(q,rc(xe(ot)),n,O),t.cap(q,xe(ot),O)},o=(q,ot,O,G,et,C,b)=>{t.walls(q,xe([ot,O,C,b]),G,et),t.cap(q,xe([ot,O,C,b]),et),t.cap(q,xe([ot,O,C,b]),G,[],!0)},a=(q,ot,O,G,et,C,b,W,K=!1)=>t.panel(q,oc(ot,O,G-C/2),oc(ot,O,G+C/2),et,et+b,pu[ot],W,K?C/2:0),l=(q,ot,O,G,et,C,b=!1,W="trim")=>{a(W,q,ot,O,G-.2,et+.45,C+.45,.07,b),a("dark",q,ot,O,G,et,C,.13,b)},c=(q,ot,O,G,et,C,b=1.1,W=1.8)=>{const K=Math.max(1,Math.floor((G-O)/C)),Q=(G-O-K*C)/2;for(let $=0;$<K;$++){const mt=O+Q+C*($+.5),gt=oc(q,ot,mt),Mt=pu[q];et>i(gt[0]+Mt[0],gt[1]+Mt[1])+.6&&l(q,ot,mt,et,b,W)}},h=(q,ot,O="trim")=>t.band(O,xe(q),ot-.32,ot-.04,.22),u=[80,85.4,-321.6,-315.8],f=82.7,d=-318.7,p=248.3,v=256.9,g=258.4,m=262.9,x=263.7,M=q=>[u[0]+q,u[1]-q,u[2]+q,u[3]-q];r("stone",u,v),t.walls("stone",xe(M(.3)),v,m),t.cap("stone",xe(M(.3)),m),t.band("trim",rc(xe(u)),242.3,242.9,.2),t.band("trim",xe(u),p-.5,p+.2,.32),t.band("trim",xe(u),v-.6,v+.15,.42),t.band("trim",xe(M(.3)),g-.35,g,.28),t.band("trim",xe(M(.3)),m-.55,m,.3),t.band("trim",xe(M(.3)),m+.3,x,.5),t.walls("stone",xe(M(.3)),m,x);const _=[["s",u[3],f,1],["n",u[2],f,-1],["w",u[0],d,-1],["e",u[1],d,1]];for(const[q,ot,O,G]of _){const et=ot-G*.3;for(const C of[-2.3,2.3])a("trim",q,ot,O+C,242.9,.65,p-.5-242.9,.09),a("trim",q,ot,O+C,p+.2,.65,v-.6-p-.2,.09),a("trim",q,et,O+C*.84,g,.45,m-.55-g,.16);q!=="e"&&(l(q,ot,O,251,1.45,2.9,!0),a("trim",q,ot,O,253.95,2.3,.22,.2)),(q==="s"||q==="w")&&(l(q,ot,O,244.3,1.1,2.2,!0),a("trim",q,ot,O,242.95,2,.95,.11)),l(q,et,O,g+.25,1.65,3.4,!0)}for(const[q,ot]of xe(M(.3))){const O=new De(.22,.26,m-.55-g,8);t.add("trim",O,new Gt().makeTranslation(q+Math.sign(f-q)*.05,(g+m-.55)/2,ot+Math.sign(d-ot)*.05))}const T=ke(xe(M(.3)),.3);T.forEach((q,ot)=>{const O=T[(ot+1)%4],G=et=>t.add("iron",new Re(Math.abs(O[0]-q[0])+.08,.08,Math.abs(O[1]-q[1])+.08),new Gt().makeTranslation((q[0]+O[0])/2,et,(q[1]+O[1])/2));G(x+1.05),G(x+.55);for(let et=1;et<8;et++)t.add("iron",new Re(.07,1.05,.07),new Gt().makeTranslation(q[0]+(O[0]-q[0])*et/8,x+.52,q[1]+(O[1]-q[1])*et/8));t.add("trim",new Re(.45,.7,.45),new Gt().makeTranslation(q[0],x+.35,q[1])),t.add("iron",new xl(.22,.9,6),new Gt().makeTranslation(q[0],x+1.15,q[1]))});const E=[[2.3,0],[2.3,.45],[2.15,1.1],[1.75,1.75],[1.15,2.2],[.5,2.45]],I=24,D=([q,ot])=>Array.from({length:I},(O,G)=>{const et=G/I*2*Math.PI,C=Math.cos(et),b=Math.sin(et),W=q/(Math.abs(C)**3.2+Math.abs(b)**3.2)**(1/3.2);return[f+W*C,x+ot,d+W*b]});for(let q=0;q+1<E.length;q++){const ot=D(E[q]),O=D(E[q+1]);for(let G=0;G<I;G++){const et=(G+1)%I,C=(G+.5)/I*2*Math.PI;t.face("dome",[Math.cos(C),.35,Math.sin(C)],ot[G],ot[et],O[et],O[G])}}for(const q of[0,1,2,3].map(ot=>ot*Math.PI/2))E.slice(0,-1).forEach(([ot,O],G)=>{const[et,C]=E[G+1],b=new V(f+ot*Math.cos(q),x+O,d+ot*Math.sin(q)),W=new V(f+et*Math.cos(q),x+C,d+et*Math.sin(q)),K=W.clone().sub(b),Q=new Ei().setFromUnitVectors(new V(0,1,0),K.clone().normalize());t.add("iron",new De(.07,.07,K.length(),5),new Gt().compose(b.add(W).multiplyScalar(.5),Q,new V(1,1,1)))});const y=(q,ot,O,G=0)=>t.add(ot,q,new Gt().makeTranslation(f+G,O,d));y(new De(.45,.6,.7,8),"trim",x+2.65),y(new De(.68,.5,.2,8),"trim",x+3.1),y(new De(.16,.34,.65,8),"trim",x+3.5),y(new Vi(.4,10,8),"dome",x+4.15),y(new Re(.1,1.8,.1),"iron",x+5.35),y(new Re(.8,.1,.1),"iron",x+5.8),y(new Re(.7,.35,.05),"iron",x+4.95,-.38),s(u,x+1.6,.8),e.push({ring:xe(M(1.6)),top:x+6.3});const S=-315.8,N=92.4,R=i(N,S+.6),U=[85.4,99.4,-317.2,S];r("stone",U,260.2),s(U,261,.9);const X=(q,ot,O)=>o("trim",85.4,99.4+O,q,ot,S-.2,S+O);X(248.3,248.65,.45),X(249.6,250.15,.7),X(258.3,258.6,.35),X(259.7,260.1,.55),o("trim",85.4,100.1,260.1,260.55,-317.4,S+.75),o("stone",85.6,99.2,260.55,261,-317,S+.1);for(let q=85.9;q<99.3;q+=1.25)o("trim",q,q+.3,248.65,249.6,S-.1,S+.16);for(const q of[86.05,89.7,95.1,98.75])o("trim",q-.6,q+.6,i(q,S+.5)-1,R+.9,S-.2,S+.48),o("trim",q-.45,q+.45,R+.9,247.85,S-.2,S+.3),o("trim",q-.6,q+.6,247.85,248.3,S-.2,S+.42),o("trim",q-.55,q+.55,250.15,250.9,S-.2,S+.36),o("trim",q-.36,q+.36,250.9,257.85,S-.2,S+.22),o("trim",q-.55,q+.55,257.85,258.3,S-.2,S+.32);for(const q of[87.9,96.9])l("s",S,q,244,1.45,2.7,!0),a("niche","s",S,q,244,1.45,2.7,.16,!0),a("trim","s",S,q,251.8,2.2,4.8,.07,!0),a("niche","s",S,q,252.1,1.6,4.15,.13,!0);a("trim","s",S,N,R,3.2,248.2-R,.07,!0),a("dark","s",S,N,R,2.5,4.1,.13),a("niche","s",S,N,R+4.55,2.4,1.35,.13,!0),l("s",S,N,251.9,2.15,4.3),a("trim","s",S,N,256.65,2.9,.25,.22);const z=(q,ot,O)=>t.add(ot,new bi(q,14),new Gt().makeTranslation(N,257.6,O));z(.72,"trim",S+.1),z(.42,"niche",S+.16);for(let q=0;q<3;q++)o("flat",80-q*.35,85.4,n(80,S+1),i(82.7,S+1)+.55-q*.18,S,S+.7+q*.4);s([80,85.4,S+.5,S+1.6],i(86.2,S+2.4)+.3,.8);const w=[85.4,99.4,-347,-317.2],A=257.2,P=259.9;r("white",w,A),t.roof("coppi","white",Ae(N,S,0),[1.2,31.2,-7,7],A,P,{over:.45}),h([85.4,99.4,-347,-317.2],A),s(w,P);for(const q of[-326,-331.8,-337.6,-343.4])l("w",85.4,q,253.1,1.5,2.9,!0),l("e",99.4,q,253.1,1.5,2.9,!0);const L=[80,85.4,-347,-321.6],F=249.9,H=252.2;t.walls("plaster",rc(xe(L)),n,F),t.roof("coppi","plaster",Ae(85.4,-321.6,0),[.35,25.05,-5.4,0],F,H,{ridgeV:0,over:.35}),t.face("plaster",[0,0,1],[80,F,-321.6],[85.4,F,-321.6],[85.4,H,-321.6]),t.face("plaster",[0,0,-1],[80,F,-347],[85.4,F,-347],[85.4,H,-347]),t.face("plaster",[1,0,0],[85.4,F,-347],[85.4,H,-347],[85.4,H,-321.6],[85.4,F,-321.6]),s(L,H);for(const q of[-323.5,-329.5,-333])a("trim","w",80,q,n(80,q)+1.3,.55,F-n(80,q)-1.6,.09);h(L,F);for(const q of[-326.5,-337,-341,-345])l("w",80,q,246.6,.9,1.5);for(const q of[-331.2,-337,-341,-345])l("w",80,q,242.9,.9,1.5);t.add("dark",new bi(.55,12),new Gt().makeRotationY(-Math.PI/2).setPosition(79.86,248.4,-323.8)),a("dark","w",80,-326.5,i(79.6,-326.5),1.3,2.7,.13,!0);const Y=[83.4,99.6,-363,-347],tt=255.6;r("niche",Y,tt),t.roof("coppi","niche",Ae(91.5,-347,0),[0,16,-8.1,8.1],tt,259,{hip0:6.5,hip1:8,over:.5}),h(Y,tt),s(Y,259,.6);for(const q of[241.2,245,249,252.4])c("w",83.4,-362.5,-347.5,q,3.7),c("n",-363,84,99,q,3.7);c("e",99.6,-362.8,-357.3,252.4,2.7);const at=[83.4,99.9,-367.2,-363];r("plaster",at,245.2),t.cap("flat",ke(xe(at),-.3),245.25),t.band("trim",xe(at),244.9,245.4,.12),c("w",83.4,-367,-363.2,241.6,3),c("n",-367.2,84,99.5,241.6,3.6),s(at,245.5);const pt=[99.6,145.4,-356.6,-343.4],J=256.6;r("plaster",pt,J),t.roof("coppi","plaster",Ae(99.6,-350,90),[-4,45.8,-6.6,6.6],J,259.1,{hip1:6,over:.45}),h(pt,J),s(pt,259.1);const nt=[99.6,145.4,-359.8,-356.6];r("plaster",nt,253.4),t.cap("flat",xe(nt),253.45),t.band("trim",xe(nt),253.1,253.6,.12),s(nt,253.7);for(const q of[244.6,248.6,253.6])c("s",-343.4,102,124,q,3.6),q<253&&c("n",-359.8,100,145,q,3.6);c("n",-356.6,100,142,254.2,3.6,1,1.5),c("e",145.4,-359.5,-357,250.5,2.4),c("e",145.4,-356,-351,252.6,2.4);const St=[125.6,142.3,-343.4,-310.2],Z=257.6;r("plaster",St,Z),t.roof("coppi","plaster",Ae(134,-310.2,0),[.45,39.8,-8.4,8.3],Z,260,{hip1:5,over:.45}),h(St,Z),s([125.6,142.3,-350,-310.2],260);for(const q of[249.2,254])c("w",125.6,-343,-318,q,3.8),c("e",142.3,-343,-309.5,q,3.8),c("s",-310.2,127.5,141,q,3.6);const it=[99.4,102.3,-343.4,-322],dt=[102.3,125.6,-322.4,-317];r("plaster",it,251.2),t.roof("coppi","plaster",Ae(99.4,-322,0),[.4,21,0,2.9],251.3,252.7,{ridgeV:0,over:.3}),s(it,252.9,.4),r("plaster",dt,251),t.roof("coppi","plaster",Ae(102.3,-317,90),[.4,22.9,-5.4,0],251.1,252.9,{ridgeV:0,over:.3}),s(dt,253);const ut=[102.3,109.6,-341,-324.5];r("plaster",ut,249.4),t.cap("flat",xe(ut),249.45),t.band("trim",xe(ut),249.15,249.6,.12),s(ut,249.7,.3);for(let q=110.8;q<124.5;q+=2.8)a("dark","s",-343.4,q,i(q,-343),2,3.2,.12,!0),a("dark","n",-322.4,q,i(q,-323),2,3.2,.12,!0);for(let q=-340.5;q<-324;q+=2.9)a("dark","w",125.6,q,i(125,q),2,3.2,.12,!0);c("e",109.6,-340.5,-325,246.3,3,1,1.6);const k=[99.4,105.2,-322,-317],lt=i(102.2,-316.6);r("niche",k,254.6),t.band("trim",xe(k),254.3,254.65,.12),a("trim","s",-317,102.2,lt,3.3,5.4,.07,!0),a("dark","s",-317,102.2,lt,2.4,4.9,.13,!0),l("s",-317,102.2,lt+7.2,1.2,2),s(k,254.8,.3);const st=[105.2,126,-317,-308.2],ht=255.2;r("plaster",st,ht),t.roof("coppi","plaster",Ae(105.2,-312.6,90),[0,20.8,-4.4,4.4],ht,257.9,{over:.4}),h(st,ht),s(st,257.9,.6);const ft=i(104.6,-312.6);a("trim","w",105.2,-312.6,ft,4,5.6,.08,!0),a("dark","w",105.2,-312.6,ft,2.2,4.2,.15,!0),a("trim","w",105.2,-312.6,ft+5.6,4.6,.4,.3),l("w",105.2,-312.6,ft+6.6,1.6,2.2,!0);for(const q of[-314.7,-310.5])l("w",105.2,q,252.2,.8,1.6,!0);return c("s",-308.2,106,125,251.9,3.1,1,1.7),c("s",-308.2,106,125,248.3,3.1,1,1.4),c("n",-317,106,125,253,3.6,1,1.4),{object:t.build({stone:Yt(15324074,"stone"),trim:Yt(15523004),niche:Yt(13216640),white:Yt(15326658),plaster:Yt(14864558),coppi:Yt(13347988,"roof"),dark:Yt(4866104,"smooth"),dome:Yt(11181188),iron:Yt(4011826,"smooth"),flat:Yt(11184534)}),obstacles:e}}const ox={name:"san-francesco-paola",replace:["9ad9ec5d3f2445cb-1","9ad9ec5d3f2445cb-2","9ad9ec5d3f2445cb-3"],build:rx},$e=Ae(450.2,-13.7,62.6),ac=Ae(450.2,-13.7,-27.4),ax=248.8,Qt=i=>ax+i,ne={u1:25.2,v0:-12.3,eave:12.2,ridge:14.4},Ee={u0:4.5,u1:17.5,v0:5.3,v1:16},Mn={eave:11.4,ridge:13.2},cx=[[0,0],[0,3.6],[-4.7,3.6],[-4.7,16.2],[-.9,16.2],[-.9,25.7],[35.1,25.7],[35.1,14.3],[30.4,14.3],[29.2,16.7],[25.2,16.7],[25.2,0]],mu=(i,t,e)=>typeof i=="number"?i:i(t,e),Pn=(i,t)=>(e,n=0)=>$e.p2(e,i+t*n),fi=(i,t)=>(e,n=0)=>$e.p2(i+t*n,e),Lo=i=>{const t=i(0),e=i(0,1);return[e[0]-t[0],e[1]-t[1]]},Io=i=>i.map(([t,e])=>$e.p2(t,e));function lx(i,t,e){const n=(A,P)=>t(A,P)-1.2,s=(A,P,L,F,H,Y)=>{const tt=Math.max(1,Math.ceil(Math.abs(F-L)/4)),at=Lo(P);for(let pt=0;pt<tt;pt++){const J=P(L+(F-L)*pt/tt),nt=P(L+(F-L)*(pt+1)/tt);i.face(A,[at[0],0,at[1]],[J[0],mu(H,...J),J[1]],[nt[0],mu(H,...nt),nt[1]],[nt[0],Y,nt[1]],[J[0],Y,J[1]])}},r=(A,P,L,F,H,Y,tt=.06,at=0)=>i.panel(A,P(L-F/2),P(L+F/2),Qt(H),Qt(Y),Lo(P),tt,at),o=(A,P,L,F,H,Y,tt)=>{const at=[P(L,-.05),P(F,-.05),P(F,tt),P(L,tt)];i.walls(A,at,typeof H=="number"?Qt(H):H,Qt(Y)),i.cap(A,at,Qt(Y))},a=(A,P,L,F,H,Y=!0,tt=!1)=>{r("stone",A,P,F+.5,L-.15,L+H+.2,.05,tt?(F+.5)/2:0),r("glass",A,P,F,L,L+H,.1,tt?F/2:0),Y&&!tt&&o("stone",A,P-F/2-.35,P+F/2+.35,L-.14,L,.18)},l=(A,P,L)=>e.push({ring:A,top:Qt(P),...L&&{holes:L}}),c=(A,P,L,F,H,Y,tt,at=.62)=>{const pt=F*at,J=[[L-F/2,H],[L-F/2,H+Y]],nt=Math.acos((F/2-pt)/pt),St=6;for(let dt=1;dt<=St;dt++){const ut=Math.PI-(Math.PI-nt)*dt/St;J.push([L-F/2+pt+pt*Math.cos(ut),H+Y+pt*Math.sin(ut)])}for(let dt=St-1;dt>=1;dt--){const ut=Math.PI-(Math.PI-nt)*dt/St;J.push([L+F/2-pt-pt*Math.cos(ut),H+Y+pt*Math.sin(ut)])}J.push([L+F/2,H+Y],[L+F/2,H]);const Z=Lo(P),it=Math.hypot(...Z);i.face(A,[Z[0],0,Z[1]],...J.map(([dt,ut])=>{const[k,lt]=P(dt);return[k+Z[0]/it*tt,Qt(ut),lt+Z[1]/it*tt]}))},h=fi(0,-1);s("plaster",h,ne.v0,0,n,Qt(ne.eave));for(const[A,P]of[[ne.v0,ne.v0+.9],[-.9,0]])o("stone",h,A,P,n,ne.eave+.9,.12);o("stone",h,ne.v0,0,ne.eave-.25,ne.eave,.3);const u=-6.15;for(let A=0;A<5;A++){const P=.5+(4-A)*.45,L=Qt(.2*(A+1)),F=[h(u-5.9,P),h(u+5.9,P),h(u+5.9,-.05),h(u-5.9,-.05)];i.walls("stone",F,n,L),i.cap("stone",F,L)}c("stone",h,u,4.2,1,2.9,.06),c("glass",h,u,2.6,1,2.5,.12);for(const A of[-1,1])o("stone",h,u+A*2.45-.3,u+A*2.45+.3,n,4,.3);a(h,u,8.7,2.1,3.1,!0),r("stone",h,u,.7,13,13.7,.07,.35);for(const A of[-9.3,-3.1])r("stone",h,A,.9,5.5,8.6,.06);const f=A=>{const P=h(A*6.15+u,0),L=Lo(h),F=[L[0],0,L[1]],H=h(u,0),Y=(tt,at,pt)=>[tt[0]+L[0]*pt,at,tt[1]+L[1]*pt];i.face("stone",[0,1,0],Y(P,Qt(ne.eave),.05),Y(H,Qt(ne.ridge),.05),Y(H,Qt(ne.ridge+.4),.05),Y(P,Qt(ne.eave+.4),.05)),i.face("stone",F,Y(P,Qt(ne.eave),.3),Y(H,Qt(ne.ridge),.3),Y(H,Qt(ne.ridge+.4),.3),Y(P,Qt(ne.eave+.4),.3))};f(-1),f(1);const d=Pn(ne.v0,-1),p=Pn(0,1);s("plaster",d,0,ne.u1,n,Qt(ne.eave)),s("plaster",p,0,ne.u1,Qt(8.5),Qt(ne.eave));for(const A of[4.5,9.5,14.5,19.5])a(d,A,8.4,.9,2.2,!1,!0),a(p,A,9.4,.9,1.9,!1,!0);o("stone",d,0,ne.u1,ne.eave-.3,ne.eave,.3),o("stone",p,0,ne.u1,ne.eave-.3,ne.eave,.3),i.roof("roof","plaster",$e,[0,ne.u1,ne.v0,0],Qt(ne.eave),Qt(ne.ridge),{over:.3});const v=ne.u1,g=ne.v0/2,m=6.1,x=$e.p2(v,g),M=$e.p3(v,Qt(11.6),g),_=Array.from({length:7},(A,P)=>{const L=-Math.PI/2+Math.PI*P/6;return[v+m*Math.cos(L),g+m*Math.sin(L)]});_.slice(0,-1).forEach((A,P)=>{const L=$e.p2(...A),F=$e.p2(..._[P+1]),H=Qt(8.6);i.face("plaster",[(L[0]+F[0])/2-x[0],0,(L[1]+F[1])/2-x[1]],[L[0],n(...L),L[1]],[F[0],n(...F),F[1]],[F[0],H,F[1]],[L[0],H,L[1]]);const Y=tt=>[x[0]+(tt[0]-x[0])*1.08,H-.3,x[1]+(tt[1]-x[1])*1.08];i.face("roof",[0,1,0],Y(L),Y(F),M)}),l(Io([[ne.u1,ne.v0],..._.slice(1,-1),[ne.u1,0]]),11.6),l(Io([[0,ne.v0],[ne.u1,ne.v0],[ne.u1,0],[0,0]]),ne.ridge);const T=$e.rect(5.6,9.8,-17.6,-13.4);i.walls("stone",T,n,Qt(11.4)),i.band("stone",T,Qt(11.4),Qt(11.8),.25);for(const[A,P]of[[fi(5.6,-1),-15.5],[fi(9.8,1),-15.5],[Pn(-17.6,-1),7.7],[Pn(-13.4,1),7.7]])r("glass",A,P,1.5,8.2,10.6,.1,.75),r("stone",A,P,2,8,10.9,.06,1);const E=$e.p3(7.7,Qt(14),-15.5),I=[$e.p3(5.4,Qt(11.8),-17.8),$e.p3(10,Qt(11.8),-17.8),$e.p3(10,Qt(11.8),-13.2),$e.p3(5.4,Qt(11.8),-13.2)];I.forEach((A,P)=>i.face("roof",[0,1,0],A,I[(P+1)%4],E)),l(T,14);const D=(A,P,L,F,H,Y,tt,at="house")=>{const pt=$e.rect(A,P,L,F);return i.walls(at,pt,n,Qt(H)),i.roof("roof",at,tt==="u"?$e:ac,tt==="u"?[A,P,L,F]:[-F,-L,A,P],Qt(H),Qt(Y),{over:.35}),l(pt,Y),pt};D(-1.2,10.5,-21.6,-12.3,7.2,9,"v"),D(10.5,21,-21.6,-12.3,7.8,9.6,"v"),D(2,26,-28.4,-21.6,6.6,8.4,"u");const y=fi(-1.2,-1);for(const A of[-19.6,-14.2])a(y,A,4.3,1,1.7,!0),a(y,A,1,1,1.9,!1);a(Pn(-12.3,-1),14.5,4.3,.9,1.5,!1);const S=Io(cx),N=Io([[Ee.u0,Ee.v0],[Ee.u1,Ee.v0],[Ee.u1,Ee.v1],[Ee.u0,Ee.v1]]);i.walls("ochre",S,n,Qt(Mn.eave)),i.band("stone",S,Qt(5.2),Qt(5.5),.12),i.band("stone",S,Qt(Mn.eave-.4),Qt(Mn.eave),.4),l(S,Mn.ridge,[N]),i.cap("roof",S,Qt(Mn.eave-.6),[N]);const R=(A,P,L,F,H=[[1.3,2.2,!0],[6.6,2.2,!1]])=>{for(let Y=P+F/2;Y<L;Y+=F)for(const[tt,at,pt]of H)a(A,Y,tt,1,at,!1,pt)},U=fi(-4.7,-1);R(U,3.6,16.2,3.3),R(fi(-.9,-1),16.2,25.7,3.2),R(Pn(25.7,1),-.9,35.1,3.6),R(fi(35.1,1),14.3,25.7,3.6),R(Pn(3.6,-1),-4.7,0,3),R(Pn(16.2,1),-4.7,-.9,3.8),R(Pn(14.3,-1),30.4,35.1,4);const X=(A,P,L,F)=>{const H=(L-P)/F,Y=H-.8;for(let tt=0;tt<F;tt++){const at=P+(tt+.5)*H;r("glass",A,at,Y,.2,3.8,.1,Y/2),r("glass",A,at,Y,6,9.6,.1,Y/2)}for(let tt=0;tt<=F;tt++){const at=P+tt*H;o("stone",A,at-.35,at+.35,n,5.9,.15),o("stone",A,at-.3,at+.3,5.9,9.6,.12)}o("stone",A,P,L,5.6,5.95,.2),o("stone",A,P,L,9.5,9.9,.3)},z=[Pn(Ee.v0,1),fi(Ee.u1,-1),Pn(Ee.v1,-1),fi(Ee.u0,1)];i.walls("cream",N,n,Qt(Mn.eave-.4),!0),X(z[0],Ee.u0,Ee.u1,4),X(z[2],Ee.u0,Ee.u1,4),X(z[1],Ee.v0,Ee.v1,3),X(z[3],Ee.v0,Ee.v1,3);const w=(A,P,L,F,H={})=>i.roof("roof","ochre",A,P,Qt(L),Qt(F),{over:.4,...H});w($e,[Ee.u0,25.2,0,Ee.v0],Mn.eave-.4,Mn.ridge-.7),w($e,[-.9,35.1,Ee.v1,25.7],Mn.eave,Mn.ridge,{hip0:0,hip1:0}),w(ac,[-16,-5.3,Ee.u1,25.2],Mn.eave-.4,Mn.ridge-.7),w(ac,[-16.2,-3.6,-4.7,4.5],12.4,14.4)}function hx(i){const t=new Ss,e=[];lx(t,i,e);const n=t.build({plaster:Yt(15129792),ochre:Yt(14667952),house:Yt(15324848),cream:Yt(15721152),stone:Yt(13481614,"stone"),roof:Yt(13019797,"roof"),glass:Yt(4865846,"smooth")});return n.children.filter(s=>s.name==="stone").forEach(s=>{const r=s.geometry.getAttribute("uv");for(let o=0;o<r.array.length;o++)r.array[o]*=.6}),{object:n,obstacles:e}}const ux={name:"sant-agostino",replace:["ccb03441614c4674-1","ccb03441614c4674-2","ccb03441614c4674-3","ccb03441614c4674-4"],build:hx};function fx(i,t,e,n=Object.assign({"./places/cappuccinelle.place.ts":X_,"./places/palazzo-arnone.place.ts":$_,"./places/rendano.place.ts":Q_,"./places/san-domenico.place.ts":ex,"./places/san-francesco-assisi.place.ts":sx,"./places/san-francesco-paola.place.ts":ox,"./places/sant-agostino.place.ts":ux})){const s=l=>l.split(":")[0],r=new Set(t.flatMap(l=>[l.id,s(l.id)])),o=new Set,a=[];for(const[l,c]of Object.entries(n)){const h=c.replace.find(f=>!r.has(f)||o.has(f));if(h){console.warn("Sostituzione non applicata",l,h);continue}const u=c.build(e);if(!u.object||!u.obstacles.length||u.obstacles.some(f=>!Number.isFinite(f.top)||f.ring.length<3||!f.ring.flat().every(Number.isFinite))){console.warn("Modello incompleto",l);continue}u.object.name=c.name,i.add(u.object),a.push(...u.obstacles),c.replace.forEach(f=>o.add(f))}return{buildings:t.filter(l=>!o.has(l.id)&&!o.has(s(l.id))),obstacles:a}}function Gs(i,t,e,n,s){const r=new Ot(t),o=i.getAttribute("position").count,a=new Float32Array(o*3);for(let l=0;l<o;l++)r.toArray(a,3*l);return i.setAttribute("color",new Ve(a,3)),i.translate(e,n,s)}function gi(i,t,e,n,s,r,o=0){return Gs(new Re(i,t,e),n,s,r,o)}function il(i,t,e,n,s=!1){if(!n.length)return;const r=new gl(bf(e),new tf({vertexColors:!0,shininess:35}),n.length);r.name=t;const o=new Ot;n.forEach(({matrix:a,paint:l},c)=>{r.setMatrixAt(c,a),s&&l&&r.setColorAt(c,o.setHex(l))}),r.castShadow=r.receiveShadow=!0,i.add(r)}function dx(i,t){const e=new Re(3.12,.62,1.66),n=e.getAttribute("position");for(let o=0;o<n.count;o++)n.getY(o)>0&&n.setXYZ(o,n.getX(o)*.61-.23,n.getY(o),n.getZ(o)*.85);e.computeVertexNormals();const s=[Gs(e,3490890,-.17,1.15,0),gi(3.93,.16,1.68,2434601,0,.26),gi(.04,.17,.82,2237219,2.035,.52)],r=[gi(4.06,.57,1.77,16777215,0,.615),gi(1.95,.09,1.44,16777215,-.4,1.46)];for(const o of[-1,1]){r.push(Gs(new Re(.09,.58,.06).rotateX(-o*.215),16777215,-.31,1.17,o*.77)),s.push(gi(.05,.18,.38,15197913,2.03,.754,o*.59),gi(.05,.23,.34,10560532,-2.03,.73,o*.62));for(const a of[-1.28,1.28])s.push(Gs(new De(.335,.335,.21,8).rotateX(Math.PI/2),2171168,a,.315,o*.822)),s.push(Gs(new bi(.197,8).rotateY(o===1?0:Math.PI),10658719,a,.315,o*.93))}il(i,"Carrozzerie",r,t,!0),il(i,"Vetri e ruote",s,t)}const gu=[13881285,16118762,8489361,2895923,3427425,11482411,9344143,4277579,15067110];function px(i,t,e,n){const s=En(810273),r=[],o=[],a=[];for(const[l,c]of t.roads){if(c<7.5&&c!==5.1)continue;const h=c>=7.5;let u=h?9+11*s():1/0,f=6+s()*(h?12:32);const d=s()<.5?1:-1;for(let p=1;p<l.length;p++){const v=l[p-1],g=l[p],m=Gi(v,g);if(!m)continue;const x=(g[0]-v[0])/m,M=(g[1]-v[1])/m,_=(E,I)=>[v[0]+E*x-I*M,v[1]+E*M+I*x],T=([E,I],D)=>Math.max(Math.abs(E),Math.abs(I))<510&&n(E,I)===-1/0&&a.every(y=>Gi(y,[E,I])>D);for(;u<m;u+=35){const E=_(u,d*(c/2+.34));if(!T(E,3))continue;const I=new Gt().makeRotationY(Math.atan2(x*d,M*d));r.push({matrix:I.setPosition(E[0],e(...E),E[1])}),a.push(E)}for(u-=m;f<m;f+=s()<(h?.6:.23)?6.1+s()*1.7:18+s()*38){if(m<5||f<1||f>m-1)continue;const E=s()<.67?d:-d,I=(c/2-1.11)*E,D=_(f,I);if(!T(D,4.8)||!T(_(f-1.6,I),1.2)||!T(_(f+1.6,I),1.2))continue;const y=e(...D),S=(A,P)=>e(..._(f+A,I+P))-y,N=(S(1.3,0)-S(-1.3,0))/2.6,R=(S(0,.82)-S(0,-.82))/1.64;if(Math.abs(N)>.205||Math.abs(R)>.208)continue;const U=new V(x,N,M).normalize().multiplyScalar(E),X=new V(-M,R,x).multiplyScalar(E),z=new V().crossVectors(X,U).normalize(),w=new Gt().makeBasis(U,z,X.crossVectors(U,z));w.scale(new V(.88+s()*.23,.9+s()*.17,.95+s()*.08)),o.push({matrix:w.setPosition(D[0],y,D[1]),paint:gu[Math.floor(s()*gu.length)]}),a.push(D)}f-=m}}il(i,"Lampioni",[Gs(new De(.055,.107,5.5,6),4343622,0,2.53,0),gi(1.27,.09,.09,4474950,.6,5.21),gi(.58,.14,.29,5593171,1.14,5.21),gi(.49,.08,.23,14868428,1.14,5.12)],r),dx(i,o)}const fr=new URLSearchParams(location.search);async function Df(i){const t=await fetch("./data/"+i);if(!t.ok)throw new Error("Dati mancanti · "+i);return t}async function cc(i){return(await Df(i)).json()}async function vu(i){return new Int16Array(await(await Df(i)).arrayBuffer())}async function mx(){const i=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=i||innerWidth<700,e=ce("rotate"),n=matchMedia("(orientation:portrait)");let s=0,r=!0,o=()=>{};function a(){const tt=i&&n.matches;tt&&!e.open?(o(),e.showModal()):!tt&&e.open&&e.close(),s=0}e.addEventListener("cancel",tt=>tt.preventDefault()),n.addEventListener("change",a),window.addEventListener("resize",a),a();const l=new Xv({canvas:ce("view"),alpha:!1,powerPreference:"high-performance"});l.shadowMap.enabled=!0,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.shadowMap.type=xu;const c=new pp,h=new yn(59,1,.4,11e3);function u(){l.setPixelRatio(Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)))),l.setSize(innerWidth,innerHeight,!1),h.aspect=innerWidth/innerHeight,h.fov=He(59/Math.min(1,h.aspect)**.35,59,80),h.updateProjectionMatrix()}window.addEventListener("resize",u),u();const f=new e0,[d,p,v,g,m,x,M,_,T,E]=await Promise.all([vu("terrain.bin"),vu("valley.bin"),cc("buildings.json"),cc("context.json"),cc("network.json"),f.loadAsync("./data/city.webp"),f.loadAsync("./data/valley.webp"),f.loadAsync("./data/sky.webp"),f.loadAsync("./data/branches.webp"),$v(f,t)]),{ground:I,water:D,floor:y}=Yv(d,p,m.rivers),S=H2(c,t,_);k_(c,I,x,M,E);const N=H_(c,D),R=G2(l,c,h,t,N),U=r2(c,D,I),X=L2(c,m.bridges,I),z=B_(c,I),w=fx(c,v,I);w2(c,w.buildings,I,t),k2(c,g,I),s2(c,m.trees,I,t,T,yf(X));const A=w.buildings.map(tt=>({ring:tt.ring,holes:tt.holes,top:y2(tt,I)})),P=new X2(y,[...A,...z,...w.obstacles,...X,...U]);px(c,m,I,P.obstacle);const L=e_(P,h,m,v,g),F=fr.get("view")?.split(",").map(Number),H=Number(fr.get("t"));if(Number.isFinite(H)&&P.reset(He(H,0,_i)),F?.length===5&&F.every(Number.isFinite)){const[tt,at,pt,J,nt]=F;P.pose={x:He(tt,-500,500),y:He(at,180,550),z:He(pt,-500,500),heading:J,pitch:He(nt,-90,90)}}fr.has("tour")&&(P.elapsed=0),fr.has("check")&&Object.assign(window,{sim:{flight:P,renderer:l,scene:c}}),o=L.input.clear;const Y=l.domElement;Y.addEventListener("webglcontextlost",()=>Uf("Grafica sospesa. Ricarica la scena per riprendere il volo.")),Y.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{L.input.clear(),s=0}),l.setAnimationLoop(tt=>{const at=s?(tt-s)*.001:0;if(s=tt,e.open||L.paused()||document.hidden){s=0;return}at>0&&P.step(P.elapsed===null?Math.min(at,.1):at,L.input.read());const{x:pt,y:J,z:nt,heading:St,pitch:Z}=P.pose;h.position.set(pt,J,nt),h.rotation.set(Z*Ms,-St*Ms,0,"YXZ"),S.position.copy(h.position),N.value+=Math.min(.1,at),R(),r&&(r=!1,ce("loading").hidden=!0,ce("hud").hidden=fr.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),s=0),L.update(tt,at)})}function Uf(i){const t=ce("loading");if(t.hidden=!1,t.querySelector("span").textContent=i,!t.querySelector("button")){const e=document.createElement("button");e.className="primary",e.textContent="Riprova",e.onclick=()=>location.reload(),t.appendChild(e)}}mx().catch(i=>{console.error(i),Uf("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});
