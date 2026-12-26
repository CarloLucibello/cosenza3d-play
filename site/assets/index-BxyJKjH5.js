(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const La="180",Ph=0,rc=1,Lh=2,El=1,bl=2,Cn=3,Qn=0,Be=1,Me=2,$n=0,qi=1,oc=2,ac=3,cc=4,Ih=5,gi=100,Dh=101,Uh=102,Nh=103,Fh=104,Oh=200,Bh=201,zh=202,Hh=203,Oo=204,Bo=205,Vh=206,Gh=207,kh=208,Wh=209,Xh=210,qh=211,Yh=212,Kh=213,$h=214,zo=0,Ho=1,Vo=2,Ki=3,Go=4,ko=5,Wo=6,Xo=7,Fr=0,Jh=1,Zh=2,Jn=0,jh=1,Qh=2,tu=3,eu=4,nu=5,iu=6,su=7,wl=300,$i=301,Ji=302,qo=303,Yo=304,Or=306,Rr=1e3,vi=1001,Ko=1002,Ye=1003,ru=1004,ks=1005,gn=1006,Xr=1007,xi=1008,xn=1009,Tl=1010,Al=1011,bs=1012,Ia=1013,Si=1014,_n=1015,Fs=1016,Da=1017,Ua=1018,ws=1020,Rl=35902,Cl=35899,Pl=1021,Ll=1022,cn=1023,Ts=1026,As=1027,Na=1028,Fa=1029,Il=1030,Oa=1031,Ba=1033,Mr=33776,Sr=33777,yr=33778,Er=33779,$o=35840,Jo=35841,Zo=35842,jo=35843,Qo=36196,ta=37492,ea=37496,na=37808,ia=37809,sa=37810,ra=37811,oa=37812,aa=37813,ca=37814,la=37815,ha=37816,ua=37817,fa=37818,da=37819,pa=37820,ma=37821,ga=36492,_a=36494,va=36495,xa=36283,Ma=36284,Sa=36285,ya=36286,ou=3200,au=3201,Br=0,cu=1,Kn="",Ve="srgb",Zi="srgb-linear",Cr="linear",le="srgb",Ai=7680,lc=519,lu=512,hu=513,uu=514,Dl=515,fu=516,du=517,pu=518,mu=519,hc=35044,uc="300 es",vn=2e3,Pr=2001;class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const vs=Math.PI/180,Rs=180/Math.PI;function bi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function za(i,t){return(i%t+t)%t}function gu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _u(i,t,e){return i!==t?(e-i)/(t-i):0}function xs(i,t,e){return(1-e)*i+e*t}function vu(i,t,e,n){return xs(i,t,1-Math.exp(-e*n))}function xu(i,t=1){return t-Math.abs(za(i,t*2)-t)}function Mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Su(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Eu(i,t){return i+Math.random()*(t-i)}function bu(i){return i*(.5-Math.random())}function wu(i){i!==void 0&&(fc=i);let t=fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tu(i){return i*vs}function Au(i){return i*Rs}function Ru(i){return(i&i-1)===0&&i!==0}function Cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ea={DEG2RAD:vs,RAD2DEG:Rs,generateUUID:bi,clamp:te,euclideanModulo:za,mapLinear:gu,inverseLerp:_u,lerp:xs,damp:vu,pingpong:xu,smoothstep:Mu,smootherstep:Su,randInt:yu,randFloat:Eu,randFloatSpread:bu,seededRandom:wu,degToRad:Tu,radToDeg:Au,isPowerOfTwo:Ru,ceilPowerOfTwo:Cu,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Lu,normalize:Ne,denormalize:ki};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ei{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==p){let g=1-a;const m=l*f+c*d+h*p+u*_,y=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const A=Math.sqrt(S),b=Math.atan2(A,m*y);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A}const v=a*y;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+_*v,g===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new B,dc=new ei;class jt{constructor(t,e,n,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],y=s[1],S=s[4],v=s[7],A=s[2],b=s[5],T=s[8];return r[0]=o*_+a*y+l*A,r[3]=o*g+a*S+l*b,r[6]=o*m+a*v+l*T,r[1]=c*_+h*y+u*A,r[4]=c*g+h*S+u*b,r[7]=c*m+h*v+u*T,r[2]=f*_+d*y+p*A,r[5]=f*g+d*S+p*b,r[8]=f*m+d*v+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yr.makeScale(t,e)),this}rotate(t){return this.premultiply(Yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new jt;function Ul(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){const i=Cs("canvas");return i.style.display="block",i}const pc={};function Ps(i){i in pc||(pc[i]=!0,console.warn(i))}function Du(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const mc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uu(){const i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:le,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const se=Uu();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ri;class Nu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=Cs("canvas")),Ri.width=t.width,Ri.height=t.height;const s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fu=0;class Ha{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kr(s[o].image)):r.push(Kr(s[o]))}else r=Kr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ou=0;const $r=new B;class Ce extends es{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=vi,s=vi,r=gn,o=xi,a=cn,l=xn,c=Ce.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=bi(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($r).x}get height(){return this.source.getSize($r).y}get depth(){return this.source.getSize($r).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=wl;Ce.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(d+1)/2,A=(m+1)/2,b=(h+f)/4,T=(u+_)/4,U=(p+g)/4;return S>v&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=T/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=U/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bu extends es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ce(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ha(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Bu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nl extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zu extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),Xs.subVectors(this.max,rs),Ci.subVectors(t.a,rs),Pi.subVectors(t.b,rs),Li.subVectors(t.c,rs),zn.subVectors(Pi,Ci),Hn.subVectors(Li,Pi),ri.subVectors(Ci,Li);let e=[0,-zn.z,zn.y,0,-Hn.z,Hn.y,0,-ri.z,ri.y,zn.z,0,-zn.x,Hn.z,0,-Hn.x,ri.z,0,-ri.x,-zn.y,zn.x,0,-Hn.y,Hn.x,0,-ri.y,ri.x,0];return!Jr(e,Ci,Pi,Li,Xs)||(e=[1,0,0,0,1,0,0,0,1],!Jr(e,Ci,Pi,Li,Xs))?!1:(qs.crossVectors(zn,Hn),e=[qs.x,qs.y,qs.z],Jr(e,Ci,Pi,Li,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const En=[new B,new B,new B,new B,new B,new B,new B,new B],tn=new B,Ws=new ni,Ci=new B,Pi=new B,Li=new B,zn=new B,Hn=new B,ri=new B,rs=new B,Xs=new B,qs=new B,oi=new B;function Jr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){oi.fromArray(i,r);const a=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Hu=new ni,os=new B,Zr=new B;class ns{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);const e=os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Zr)),this.expandByPoint(os.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const bn=new B,jr=new B,Ys=new B,Vn=new B,Qr=new B,Ks=new B,to=new B;class Vu{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jr.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(jr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ys),a=Vn.dot(this.direction),l=-Vn.dot(Ys),c=Vn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jr).addScaledVector(Ys,f),d}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){Qr.subVectors(e,t),Ks.subVectors(n,t),to.crossVectors(Qr,Ks);let o=this.direction.dot(to),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Ks.crossVectors(Vn,Ks));if(l<0)return null;const c=a*this.direction.dot(Qr.cross(Vn));if(c<0||l+c>o)return null;const h=-a*Vn.dot(to);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,g){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gu,t,ku)}lookAt(t,e,n){const s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Gn.crossVectors(n,Xe),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Gn.crossVectors(n,Xe)),Gn.normalize(),$s.crossVectors(Xe,Gn),s[0]=Gn.x,s[4]=$s.x,s[8]=Xe.x,s[1]=Gn.y,s[5]=$s.y,s[9]=Xe.y,s[2]=Gn.z,s[6]=$s.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],S=n[7],v=n[11],A=n[15],b=s[0],T=s[4],U=s[8],M=s[12],x=s[1],L=s[5],F=s[9],C=s[13],O=s[2],z=s[6],w=s[10],I=s[14],R=s[3],V=s[7],q=s[11],k=s[15];return r[0]=o*b+a*x+l*O+c*R,r[4]=o*T+a*L+l*z+c*V,r[8]=o*U+a*F+l*w+c*q,r[12]=o*M+a*C+l*I+c*k,r[1]=h*b+u*x+f*O+d*R,r[5]=h*T+u*L+f*z+d*V,r[9]=h*U+u*F+f*w+d*q,r[13]=h*M+u*C+f*I+d*k,r[2]=p*b+_*x+g*O+m*R,r[6]=p*T+_*L+g*z+m*V,r[10]=p*U+_*F+g*w+m*q,r[14]=p*M+_*C+g*I+m*k,r[3]=y*b+S*x+v*O+A*R,r[7]=y*T+S*L+v*z+A*V,r[11]=y*U+S*F+v*w+A*q,r[15]=y*M+S*C+v*I+A*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=u*g*c-_*f*c+_*l*d-a*g*d-u*l*m+a*f*m,S=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,v=h*_*c-p*u*c+p*a*d-o*_*d-h*a*m+o*u*m,A=p*u*l-h*_*l-p*a*f+o*_*f+h*a*g-o*u*g,b=e*y+n*S+s*v+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=y*T,t[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*m-n*f*m)*T,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*m+n*l*m)*T,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,t[4]=S*T,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=v*T,t[9]=(p*u*r-h*_*r-p*n*d+e*_*d+h*n*m-e*u*m)*T,t[10]=(o*_*r-p*a*r+p*n*c-e*_*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=A*T,t[13]=(h*_*s-p*u*s+p*n*f-e*_*f-h*n*g+e*u*g)*T,t[14]=(p*a*s-o*_*s-p*n*l+e*_*l+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,g=o*u,m=a*u,y=l*c,S=l*h,v=l*u,A=n.x,b=n.y,T=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+v)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+S)*T,s[9]=(g-y)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ii.set(s[0],s[1],s[2]).length();const o=Ii.set(s[4],s[5],s[6]).length(),a=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);const c=1/r,h=1/o,u=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,e.setFromRotationMatrix(en),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===vn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Pr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===vn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Pr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new B,en=new Xt,Gu=new B(0,0,0),ku=new B(1,1,1),Gn=new B,$s=new B,Xe=new B,_c=new Xt,vc=new ei;class Qe{constructor(t=0,e=0,n=0,s=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class Fl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wu=0;const xc=new B,Di=new ei,wn=new Xt,Js=new B,as=new B,Xu=new B,qu=new ei,Mc=new B(1,0,0),Sc=new B(0,1,0),yc=new B(0,0,1),Ec={type:"added"},Yu={type:"removed"},Ui={type:"childadded",child:null},eo={type:"childremoved",child:null};class we extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new B,e=new Qe,n=new ei,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new jt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(as,Js,this.up):wn.lookAt(Js,as,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(wn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ec),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu),eo.child=t,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ec),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new B(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new B,Tn=new B,no=new B,An=new B,Ni=new B,Fi=new B,bc=new B,io=new B,so=new B,ro=new B,oo=new Se,ao=new Se,co=new Se;class an{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),Tn.subVectors(n,e),no.subVectors(t,e);const o=nn.dot(nn),a=nn.dot(Tn),l=nn.dot(no),c=Tn.dot(Tn),h=Tn.dot(no),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oo.setScalar(0),ao.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(t,e),ao.fromBufferAttribute(t,n),co.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oo,r.x),o.addScaledVector(ao,r.y),o.addScaledVector(co,r.z),o}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),Tn.subVectors(t,e),nn.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),nn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),io.subVectors(t,n);const l=Ni.dot(io),c=Fi.dot(io);if(l<=0&&c<=0)return e.copy(n);so.subVectors(t,s);const h=Ni.dot(so),u=Fi.dot(so);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ni,o);ro.subVectors(t,r);const d=Ni.dot(ro),p=Fi.dot(ro);if(p>=0&&d<=p)return e.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Fi,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return bc.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(bc,a);const m=1/(g+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=za(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lo(o,r,t+1/3),this.g=lo(o,r,t),this.b=lo(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Ol[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return se.workingToColorSpace(Le.copy(this),t),Math.round(te(Le.r*255,0,255))*65536+Math.round(te(Le.g*255,0,255))*256+Math.round(te(Le.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Le.copy(this),e);const n=Le.r,s=Le.g,r=Le.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ve){se.workingToColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,s=Le.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Zs);const n=xs(kn.h,Zs.h,e),s=xs(kn.s,Zs.s,e),r=xs(kn.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Ut;Ut.NAMES=Ol;let Ku=0;class wi extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=qi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Bl extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new B,js=new dt;let $u=0;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}}class zl extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hl extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Gt extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ju=0;const Je=new Xt,ho=new we,Oi=new B,qe=new ni,cs=new ni,Re=new B;class oe extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ul(t)?Hl:zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return ho.lookAt(t),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(qe.min,cs.min),qe.expandByPoint(Re),Re.addVectors(qe.max,cs.max),qe.expandByPoint(Re)):(qe.expandByPoint(cs.min),qe.expandByPoint(cs.max))}qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Re.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(t,c),Re.add(Oi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new B,l[U]=new B;const c=new B,h=new B,u=new B,f=new dt,d=new dt,p=new dt,_=new B,g=new B;function m(U,M,x){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),a[U].add(_),a[M].add(_),a[x].add(_),l[U].add(g),l[M].add(g),l[x].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,M=y.length;U<M;++U){const x=y[U],L=x.start,F=x.count;for(let C=L,O=L+F;C<O;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const S=new B,v=new B,A=new B,b=new B;function T(U){A.fromBufferAttribute(s,U),b.copy(A);const M=a[U];S.copy(M),S.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(b,M);const L=v.dot(l[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,L)}for(let U=0,M=y.length;U<M;++U){const x=y[U],L=x.start,F=x.count;for(let C=L,O=L+F;C<O;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new Xt,ai=new Vu,Qs=new ns,Tc=new B,tr=new B,er=new B,nr=new B,uo=new B,ir=new B,Ac=new B,sr=new B;class ve extends we{constructor(t=new oe,e=new Bl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(uo.fromBufferAttribute(u,t),o?ir.addScaledVector(uo,h):ir.addScaledVector(uo.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(Qs.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Qs,Tc)===null||ai.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(wc.copy(r).invert(),ai.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,A=S;v<A;v+=3){const b=a.getX(v),T=a.getX(v+1),U=a.getX(v+2);s=rr(this,m,t,n,c,h,u,b,T,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=rr(this,o,t,n,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,A=S;v<A;v+=3){const b=v,T=v+1,U=v+2;s=rr(this,m,t,n,c,h,u,b,T,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=g,S=g+1,v=g+2;s=rr(this,o,t,n,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Zu(i,t,e,n,s,r,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qn,a),l===null)return null;sr.copy(a),sr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:i}}function rr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,tr),i.getVertexPosition(l,er),i.getVertexPosition(c,nr);const h=Zu(i,t,e,n,tr,er,nr,Ac);if(h){const u=new B;an.getBarycoord(Ac,tr,er,nr,u),s&&(h.uv=an.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=an.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=an.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new B,materialIndex:0};an.getNormal(tr,er,nr,f.normal),h.face=f,h.barycoord=u}return h}class pe extends oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function p(_,g,m,y,S,v,A,b,T,U,M){const x=v/T,L=A/U,F=v/2,C=A/2,O=b/2,z=T+1,w=U+1;let I=0,R=0;const V=new B;for(let q=0;q<w;q++){const k=q*L-C;for(let J=0;J<z;J++){const lt=J*x-F;V[_]=lt*y,V[g]=k*S,V[m]=O,c.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[m]=b>0?1:-1,h.push(V.x,V.y,V.z),u.push(J/T),u.push(1-q/U),I+=1}}for(let q=0;q<U;q++)for(let k=0;k<T;k++){const J=f+k+z*q,lt=f+k+z*(q+1),Mt=f+(k+1)+z*(q+1),pt=f+(k+1)+z*q;l.push(J,lt,pt),l.push(lt,Mt,pt),R+=6}a.addGroup(d,R,M),d+=R,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){const t={};for(let e=0;e<i.length;e++){const n=ji(i[e]);for(const s in n)t[s]=n[s]}return t}function ju(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Qu={clone:ji,merge:Fe};var tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=ju(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gl extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new B,Rc=new dt,Cc=new dt;class je extends Gl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,zi=1;class nf extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(Bi,zi,t,e);s.layers=this.layers,this.add(s);const r=new je(Bi,zi,t,e);r.layers=this.layers,this.add(r);const o=new je(Bi,zi,t,e);o.layers=this.layers,this.add(o);const a=new je(Bi,zi,t,e);a.layers=this.layers,this.add(a);const l=new je(Bi,zi,t,e);l.layers=this.layers,this.add(l);const c=new je(Bi,zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class kl extends Ce{constructor(t=[],e=$i,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sf extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:$n});r.uniforms.tEquirect.value=e;const o=new ve(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=gn),new nf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class In extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Va{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Va(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class of extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class af extends Ce{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ye,h=Ye,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pc extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new Xt,Lc=new Xt,or=[],Ic=new ni,cf=new Xt,ls=new ve,hs=new ns;class Lr extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),Ic.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Ic)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),hs.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),t.ray.intersectsSphere(hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Lc.multiplyMatrices(n,Hi),ls.matrixWorld=Lc,ls.raycast(t,or);for(let o=0,a=or.length;o<a;o++){const l=or[o];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new af(new Float32Array(s*this.count),s,this.count,Na,_n));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const po=new B,lf=new B,hf=new jt;class pi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=po.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hf.getNormalMatrix(t),s=this.coplanarPoint(po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new ns,uf=new dt(.5,.5),ar=new B;class Ga{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,m-p,A-y).normalize(),s[1].setComponents(c+o,d+h,m+p,A+y).normalize(),s[2].setComponents(c+a,d+u,m+_,A+S).normalize(),s[3].setComponents(c-a,d-u,m-_,A-S).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,A-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,A-v).normalize(),e===vn)s[5].setComponents(c+l,d+f,m+g,A+v).normalize();else if(e===Pr)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);const e=uf.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ar.x=s.normal.x>0?t.max.x:t.min.x,ar.y=s.normal.y>0?t.max.y:t.min.y,ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ff extends Ce{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wl extends Ce{constructor(t,e,n=Si,s,r,o,a=Ye,l=Ye,c,h=Ts,u=1){if(h!==Ts&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xl extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ti extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new B,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ge extends oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function y(){const v=new B,A=new B;let b=0;const T=(e-t)/n;for(let U=0;U<=r;U++){const M=[],x=U/r,L=x*(e-t)+t;for(let F=0;F<=s;F++){const C=F/s,O=C*l+a,z=Math.sin(O),w=Math.cos(O);A.x=L*z,A.y=-x*n+g,A.z=L*w,u.push(A.x,A.y,A.z),v.set(z,T,w).normalize(),f.push(v.x,v.y,v.z),d.push(C,1-x),M.push(p++)}_.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){const x=_[M][U],L=_[M+1][U],F=_[M+1][U+1],C=_[M][U+1];(t>0||M!==0)&&(h.push(x,L,C),b+=3),(e>0||M!==r-1)&&(h.push(L,F,C),b+=3)}c.addGroup(m,b,0),m+=b}function S(v){const A=p,b=new dt,T=new B;let U=0;const M=v===!0?t:e,x=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*x,0),f.push(0,x,0),d.push(.5,.5),p++;const L=p;for(let F=0;F<=s;F++){const O=F/s*l+a,z=Math.cos(O),w=Math.sin(O);T.x=M*w,T.y=g*x,T.z=M*z,u.push(T.x,T.y,T.z),f.push(0,x,0),b.x=z*.5+.5,b.y=w*.5*x+.5,d.push(b.x,b.y),p++}for(let F=0;F<s;F++){const C=A+F,O=L+F;v===!0?h.push(O,O+1,C):h.push(O+1,O,C),U+=3}c.addGroup(m,U,v===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ka(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zr extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new B,v=new B,A=new B;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],v),d(e[b+2],A),l(S,v,A,y)}function l(y,S,v,A){const b=A+1,T=[];for(let U=0;U<=b;U++){T[U]=[];const M=y.clone().lerp(v,U/b),x=S.clone().lerp(v,U/b),L=b-U;for(let F=0;F<=L;F++)F===0&&U===b?T[U][F]=M:T[U][F]=M.clone().lerp(x,F/L)}for(let U=0;U<b;U++)for(let M=0;M<2*(b-U)-1;M++){const x=Math.floor(M/2);M%2===0?(f(T[U][x+1]),f(T[U+1][x]),f(T[U][x])):(f(T[U][x+1]),f(T[U+1][x+1]),f(T[U+1][x]))}}function c(y){const S=new B;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){const y=new B;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const v=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(v,1-A)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){const S=o[y+0],v=o[y+2],A=o[y+4],b=Math.max(S,v,A),T=Math.min(S,v,A);b>.9&&T<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){const v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){const y=new B,S=new B,v=new B,A=new B,b=new dt,T=new dt,U=new dt;for(let M=0,x=0;M<r.length;M+=9,x+=6){y.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),b.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),U.set(o[x+4],o[x+5]),A.copy(y).add(S).add(v).divideScalar(3);const L=g(A);_(b,x+0,y,L),_(T,x+2,S,L),_(U,x+4,v,L)}}function _(y,S,v,A){A<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.vertices,t.indices,t.radius,t.details)}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],o=[],a=new B,l=new Xt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wa extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class df extends Wa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const cr=new B,mo=new Xa,go=new Xa,_o=new Xa;class ql extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(cr.subVectors(s[0],s[1]).add(s[0]),c=cr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),mo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,g),go.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,g),_o.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),go.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_o.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(mo.calc(l),go.calc(l),_o.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function pf(i,t){const e=1-i;return e*e*t}function mf(i,t){return 2*(1-i)*i*t}function gf(i,t){return i*i*t}function Ms(i,t,e,n){return pf(i,t)+mf(i,e)+gf(i,n)}function _f(i,t){const e=1-i;return e*e*e*t}function vf(i,t){const e=1-i;return 3*e*e*i*t}function xf(i,t){return 3*(1-i)*i*i*t}function Mf(i,t){return i*i*i*t}function Ss(i,t,e,n,s){return _f(i,t)+vf(i,e)+xf(i,n)+Mf(i,s)}class Yl extends Sn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,s.x,r.x,o.x,a.x),Ss(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sf extends Sn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,s.x,r.x,o.x,a.x),Ss(t,s.y,r.y,o.y,a.y),Ss(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kl extends Sn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qa extends Sn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends Sn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,s.x,r.x,o.x),Ms(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends Sn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,s.x,r.x,o.x),Ms(t,s.y,r.y,o.y),Ms(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dc(a,l.x,c.x,h.x,u.x),Dc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Ir=Object.freeze({__proto__:null,ArcCurve:df,CatmullRomCurve3:ql,CubicBezierCurve:Yl,CubicBezierCurve3:Sf,EllipseCurve:Wa,LineCurve:Kl,LineCurve3:qa,QuadraticBezierCurve:$l,QuadraticBezierCurve3:Jl,SplineCurve:Zl});class yf extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ir[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ir[s.type]().fromJSON(s))}return this}}class Dr extends yf{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Kl(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new $l(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Yl(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Wa(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fn extends Dr{constructor(t){super(t),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Dr().fromJSON(s))}return this}}function Ef(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=jl(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rf(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ls(r,o,e,a,l,c,0),o}function jl(i,t,e,n,s){let r;if(s===zf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Uc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Uc(o/n|0,i[o],i[o+1],r);return r&&Qi(r,r.next)&&(Ds(r),r=r.next),r}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qi(e,e.next)||_e(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Df(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?wf(i,n,s,r):bf(i)){t.push(l.i,i.i,c.i),Ds(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tf(Ei(i),t),Ls(i,t,e,n,s,r,2)):o===2&&Af(i,t,e,n,s,r):Ls(Ei(i),t,e,n,s,r,1);break}}}function bf(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ds(s,a,r,l,o,c,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),g=Math.max(h,u,f),m=ba(d,p,t,e,n),y=ba(_,g,t,e,n);let S=i.prevZ,v=i.nextZ;for(;S&&S.z>=m&&v&&v.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&ds(a,h,l,u,c,f,S.x,S.y)&&_e(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ds(a,h,l,u,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&ds(a,h,l,u,c,f,S.x,S.y)&&_e(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ds(a,h,l,u,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tf(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Qi(n,s)&&th(n,e,e.next,s)&&Is(n,s)&&Is(s,n)&&(t.push(n.i,e.i,s.i),Ds(e),Ds(e.next),e=i=s),e=e.next}while(e!==i);return Ei(e)}function Af(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ff(o,a)){let l=eh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Ls(o,t,e,n,s,r,0),Ls(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rf(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jl(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nf(c))}s.sort(Cf);for(let r=0;r<s.length;r++)e=Pf(s[r],e);return e}function Cf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Pf(i,t){const e=Lf(i,t);if(!e)return t;const n=eh(e,i);return Ei(n,n.next),Ei(e,e.next)}function Lf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Qi(i,e))return e;do{if(Qi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ql(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Is(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&If(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function If(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Df(i,t,e,n){let s=i;do s.z===0&&(s.z=ba(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Uf(s)}function Uf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ba(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ql(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ds(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ql(i,t,e,n,s,r,o,a)}function Ff(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Of(i,t)&&(Is(i,t)&&Is(t,i)&&Bf(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Qi(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qi(i,t){return i.x===t.x&&i.y===t.y}function th(i,t,e,n){const s=hr(_e(i,t,e)),r=hr(_e(i,t,n)),o=hr(_e(e,n,i)),a=hr(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&lr(i,e,t)||r===0&&lr(i,n,t)||o===0&&lr(e,i,n)||a===0&&lr(e,t,n))}function lr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hr(i){return i>0?1:i<0?-1:0}function Of(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&th(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Is(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Bf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function eh(i,t){const e=wa(i.i,i.x,i.y),n=wa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uc(i,t,e,n){const s=wa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wa(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Hf{static triangulate(t,e,n=2){return Ef(t,e,n)}}class Ie{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ie.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Nc(t),Fc(n,t);let o=t.length;e.forEach(Nc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fc(n,e[l]);const a=Hf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Nc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Zn extends oe{constructor(t=new Fn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Vf;let S,v=!1,A,b,T,U;m&&(S=m.getSpacedPoints(h),v=!0,f=!1,A=m.computeFrenetFrames(h,!1),b=new B,T=new B,U=new B),f||(g=0,d=0,p=0,_=0);const M=a.extractPoints(c);let x=M.shape;const L=M.holes;if(!Ie.isClockWise(x)){x=x.reverse();for(let et=0,tt=L.length;et<tt;et++){const rt=L[et];Ie.isClockWise(rt)&&(L[et]=rt.reverse())}}function C(et){const rt=10000000000000001e-36;let it=et[0];for(let H=1;H<=et.length;H++){const Q=H%et.length,at=et[Q],Tt=at.x-it.x,Et=at.y-it.y,D=Tt*Tt+Et*Et,E=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(it.x),Math.abs(it.y)),W=rt*E*E;if(D<=W){et.splice(Q,1),H--;continue}it=at}}C(x),L.forEach(C);const O=L.length,z=x;for(let et=0;et<O;et++){const tt=L[et];x=x.concat(tt)}function w(et,tt,rt){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(tt,rt)}const I=x.length;function R(et,tt,rt){let it,H,Q;const at=et.x-tt.x,Tt=et.y-tt.y,Et=rt.x-et.x,D=rt.y-et.y,E=at*at+Tt*Tt,W=at*D-Tt*Et;if(Math.abs(W)>Number.EPSILON){const nt=Math.sqrt(E),ft=Math.sqrt(Et*Et+D*D),ct=tt.x-Tt/nt,Dt=tt.y+at/nt,St=rt.x-D/ft,Nt=rt.y+Et/ft,Bt=((St-ct)*D-(Nt-Dt)*Et)/(at*D-Tt*Et);it=ct+at*Bt-et.x,H=Dt+Tt*Bt-et.y;const gt=it*it+H*H;if(gt<=2)return new dt(it,H);Q=Math.sqrt(gt/2)}else{let nt=!1;at>Number.EPSILON?Et>Number.EPSILON&&(nt=!0):at<-Number.EPSILON?Et<-Number.EPSILON&&(nt=!0):Math.sign(Tt)===Math.sign(D)&&(nt=!0),nt?(it=-Tt,H=at,Q=Math.sqrt(E)):(it=at,H=Tt,Q=Math.sqrt(E/2))}return new dt(it/Q,H/Q)}const V=[];for(let et=0,tt=z.length,rt=tt-1,it=et+1;et<tt;et++,rt++,it++)rt===tt&&(rt=0),it===tt&&(it=0),V[et]=R(z[et],z[rt],z[it]);const q=[];let k,J=V.concat();for(let et=0,tt=O;et<tt;et++){const rt=L[et];k=[];for(let it=0,H=rt.length,Q=H-1,at=it+1;it<H;it++,Q++,at++)Q===H&&(Q=0),at===H&&(at=0),k[it]=R(rt[it],rt[Q],rt[at]);q.push(k),J=J.concat(k)}let lt;if(g===0)lt=Ie.triangulateShape(z,L);else{const et=[],tt=[];for(let rt=0;rt<g;rt++){const it=rt/g,H=d*Math.cos(it*Math.PI/2),Q=p*Math.sin(it*Math.PI/2)+_;for(let at=0,Tt=z.length;at<Tt;at++){const Et=w(z[at],V[at],Q);X(Et.x,Et.y,-H),it===0&&et.push(Et)}for(let at=0,Tt=O;at<Tt;at++){const Et=L[at];k=q[at];const D=[];for(let E=0,W=Et.length;E<W;E++){const nt=w(Et[E],k[E],Q);X(nt.x,nt.y,-H),it===0&&D.push(nt)}it===0&&tt.push(D)}}lt=Ie.triangulateShape(et,tt)}const Mt=lt.length,pt=p+_;for(let et=0;et<I;et++){const tt=f?w(x[et],J[et],pt):x[et];v?(T.copy(A.normals[0]).multiplyScalar(tt.x),b.copy(A.binormals[0]).multiplyScalar(tt.y),U.copy(S[0]).add(T).add(b),X(U.x,U.y,U.z)):X(tt.x,tt.y,0)}for(let et=1;et<=h;et++)for(let tt=0;tt<I;tt++){const rt=f?w(x[tt],J[tt],pt):x[tt];v?(T.copy(A.normals[et]).multiplyScalar(rt.x),b.copy(A.binormals[et]).multiplyScalar(rt.y),U.copy(S[et]).add(T).add(b),X(U.x,U.y,U.z)):X(rt.x,rt.y,u/h*et)}for(let et=g-1;et>=0;et--){const tt=et/g,rt=d*Math.cos(tt*Math.PI/2),it=p*Math.sin(tt*Math.PI/2)+_;for(let H=0,Q=z.length;H<Q;H++){const at=w(z[H],V[H],it);X(at.x,at.y,u+rt)}for(let H=0,Q=L.length;H<Q;H++){const at=L[H];k=q[H];for(let Tt=0,Et=at.length;Tt<Et;Tt++){const D=w(at[Tt],k[Tt],it);v?X(D.x,D.y+S[h-1].y,S[h-1].x+rt):X(D.x,D.y,u+rt)}}}K(),j();function K(){const et=s.length/3;if(f){let tt=0,rt=I*tt;for(let it=0;it<Mt;it++){const H=lt[it];Z(H[2]+rt,H[1]+rt,H[0]+rt)}tt=h+g*2,rt=I*tt;for(let it=0;it<Mt;it++){const H=lt[it];Z(H[0]+rt,H[1]+rt,H[2]+rt)}}else{for(let tt=0;tt<Mt;tt++){const rt=lt[tt];Z(rt[2],rt[1],rt[0])}for(let tt=0;tt<Mt;tt++){const rt=lt[tt];Z(rt[0]+I*h,rt[1]+I*h,rt[2]+I*h)}}n.addGroup(et,s.length/3-et,0)}function j(){const et=s.length/3;let tt=0;yt(z,tt),tt+=z.length;for(let rt=0,it=L.length;rt<it;rt++){const H=L[rt];yt(H,tt),tt+=H.length}n.addGroup(et,s.length/3-et,1)}function yt(et,tt){let rt=et.length;for(;--rt>=0;){const it=rt;let H=rt-1;H<0&&(H=et.length-1);for(let Q=0,at=h+g*2;Q<at;Q++){const Tt=I*Q,Et=I*(Q+1),D=tt+it+Tt,E=tt+H+Tt,W=tt+H+Et,nt=tt+it+Et;ht(D,E,W,nt)}}}function X(et,tt,rt){l.push(et),l.push(tt),l.push(rt)}function Z(et,tt,rt){mt(et),mt(tt),mt(rt);const it=s.length/3,H=y.generateTopUV(n,s,it-3,it-2,it-1);N(H[0]),N(H[1]),N(H[2])}function ht(et,tt,rt,it){mt(et),mt(tt),mt(it),mt(tt),mt(rt),mt(it);const H=s.length/3,Q=y.generateSideWallUV(n,s,H-6,H-3,H-2,H-1);N(Q[0]),N(Q[1]),N(Q[3]),N(Q[1]),N(Q[2]),N(Q[3])}function mt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function N(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ir[s.type]().fromJSON(s)),new Zn(n,t.options)}}const Vf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-u),new dt(f,1-p),new dt(_,1-m)]:[new dt(a,1-l),new dt(h,1-u),new dt(d,1-p),new dt(g,1-m)]}};function Gf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Os extends zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Os(t.radius,t.detail)}}class Ur extends oe{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,f=new dt,d=new B,p=new B,_=new B;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let y=0;y<=e;y++){const S=n+y*h*s,v=Math.sin(S),A=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*A,o.push(u.x,u.y,u.z),f.x=y/e,f.y=b/(t.length-1),a.push(f.x,f.y);const T=l[3*b+0]*v,U=l[3*b+1],M=l[3*b+0]*A;c.push(T,U,M)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){const v=S+y*t.length,A=v,b=v+t.length,T=v+t.length+1,U=v+1;r.push(A,b,U),r.push(T,U,b)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.points,t.segments,t.phiStart,t.phiLength)}}class Ya extends zr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ya(t.radius,t.detail)}}class Hr extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const y=m*f-o;for(let S=0;S<c;S++){const v=S*u-r;p.push(v,-y,0),_.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const S=y+c*m,v=y+c*(m+1),A=y+1+c*(m+1),b=y+1+c*m;d.push(S,v,b),d.push(v,A,b)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ka extends oe{constructor(t=new Fn([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(r,3)),this.setAttribute("uv",new Gt(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const p=f.holes;Ie.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const y=p[g];Ie.isClockWise(y)===!0&&(p[g]=y.reverse())}const _=Ie.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){const y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=_.length;g<m;g++){const y=_[g],S=y[0]+u,v=y[1]+u,A=y[2]+u;n.push(S,v,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return kf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Ka(n,t.curveSegments)}}function kf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class jn extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new B,f=new B,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const y=[],S=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const b=A/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(b+v,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const S=h[m][y+1],v=h[m][y],A=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&d.push(S,v,b),(m!==n-1||l<Math.PI)&&d.push(v,A,b)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ts extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(_,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bs extends oe{constructor(t=new Jl(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,l=new B,c=new dt;let h=new B;const u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function _(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),y(),m()}function g(S){h=t.getPointAt(S/e,h);const v=o.normals[S],A=o.binormals[S];for(let b=0;b<=s;b++){const T=b/s*Math.PI*2,U=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+U*A.x,l.y=M*v.y+U*A.y,l.z=M*v.z+U*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){const A=(s+1)*(S-1)+(v-1),b=(s+1)*S+(v-1),T=(s+1)*S+v,U=(s+1)*(S-1)+v;p.push(A,b,U),p.push(b,T,U)}}function y(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bs(new Ir[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class pn extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wf extends wi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ut(16777215),this.specular=new Ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mn extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xf extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qf extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Yf{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Kf=new Yf;class $a{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}$a.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vi=new WeakMap;class $f extends $a{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=vo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Vi.get(o);u===void 0&&(u=[],Vi.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Cs("img");function l(){h(),e&&e(this);const u=Vi.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Vi.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),vo.remove(`image:${t}`);const f=Vi.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Vi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vo.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Jf extends $a{constructor(t){super(t)}load(t,e,n,s){const r=new Ce,o=new $f(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class nh extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Zf extends nh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xo=new Xt,Oc=new B,Bc=new B;class jf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ih extends Gl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qf extends jf{constructor(){super(new ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class td extends nh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Qf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ed extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function zc(i,t,e,n){const s=nd(n);switch(e){case Pl:return i*t;case Na:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case Oa:return i*t*2/s.components*s.byteLength;case Ll:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case Ba:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case jo:return Math.max(i,16)*Math.max(t,8)/4;case $o:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case _a:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xa:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nd(i){switch(i){case xn:case Tl:return{byteLength:1,components:1};case bs:case Al:case Fs:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case Si:case Ia:case _n:return{byteLength:4,components:1};case Rl:case Cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:La}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=La);function sh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function id(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ad=`#define PI 3.141592653589793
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
} // validated`,Rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:sd,alphahash_pars_fragment:rd,alphamap_fragment:od,alphamap_pars_fragment:ad,alphatest_fragment:cd,alphatest_pars_fragment:ld,aomap_fragment:hd,aomap_pars_fragment:ud,batching_pars_vertex:fd,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:_d,bumpmap_pars_fragment:vd,clipping_planes_fragment:xd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:yd,color_fragment:Ed,color_pars_fragment:bd,color_pars_vertex:wd,color_vertex:Td,common:Ad,cube_uv_reflection_fragment:Rd,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Pd,displacementmap_vertex:Ld,emissivemap_fragment:Id,emissivemap_pars_fragment:Dd,colorspace_fragment:Ud,colorspace_pars_fragment:Nd,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Jd,envmap_vertex:Hd,fog_vertex:Vd,fog_pars_vertex:Gd,fog_fragment:kd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Kd,lights_pars_begin:$d,lights_toon_fragment:Zd,lights_toon_pars_fragment:jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:tp,lights_physical_fragment:ep,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:lp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:fp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:vp,morphtarget_pars_vertex:xp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:yp,normal_pars_fragment:Ep,normal_pars_vertex:bp,normal_vertex:wp,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Ip,premultiplied_alpha_fragment:Dp,project_vertex:Up,dithering_fragment:Np,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Gp,skinbase_vertex:kp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:Kp,tonemapping_fragment:$p,tonemapping_pars_fragment:Jp,transmission_fragment:Zp,transmission_pars_fragment:jp,uv_pars_fragment:Qp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:om,cube_vert:am,cube_frag:cm,depth_vert:lm,depth_frag:hm,distanceRGBA_vert:um,distanceRGBA_frag:fm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:_m,meshbasic_frag:vm,meshlambert_vert:xm,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:ym,meshnormal_vert:Em,meshnormal_frag:bm,meshphong_vert:wm,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Lm,points_frag:Im,shadow_vert:Dm,shadow_frag:Um,sprite_vert:Nm,sprite_frag:Fm},At={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},mn={basic:{uniforms:Fe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Fe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Fe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Fe([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Fe([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Fe([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Fe([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Fe([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Fe([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Fe([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Fe([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Fe([At.common,At.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Fe([At.lights,At.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};mn.physical={uniforms:Fe([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const ur={r:0,b:0,g:0},li=new Qe,Om=new Xt;function Bm(i,t,e,n,s,r,o){const a=new Ut(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function _(S){let v=!1;const A=p(S);A===null?m(a,l):A&&A.isColor&&(m(A,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,v){const A=p(v);A&&(A.isCubeTexture||A.mapping===Or)?(h===void 0&&(h=new ve(new pe(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:ji(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),li.copy(v.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(li)),h.material.toneMapped=se.getTransfer(A.colorSpace)!==le,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ve(new Hr(2,2),new Bn({name:"BackgroundMaterial",uniforms:ji(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=se.getTransfer(A.colorSpace)!==le,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,v){S.getRGB(ur,Vl(i)),n.buffers.color.setClear(ur.r,ur.g,ur.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:_,addToRenderList:g,dispose:y}}function zm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(x,L,F,C,O){let z=!1;const w=u(C,F,L);r!==w&&(r=w,c(r.object)),z=d(x,C,F,O),z&&p(x,C,F,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(x,L,F,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,L,F){const C=F.wireframe===!0;let O=n[x.id];O===void 0&&(O={},n[x.id]=O);let z=O[L.id];z===void 0&&(z={},O[L.id]=z);let w=z[C];return w===void 0&&(w=f(l()),z[C]=w),w}function f(x){const L=[],F=[],C=[];for(let O=0;O<e;O++)L[O]=0,F[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:C,object:x,attributes:{},index:null}}function d(x,L,F,C){const O=r.attributes,z=L.attributes;let w=0;const I=F.getAttributes();for(const R in I)if(I[R].location>=0){const q=O[R];let k=z[R];if(k===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(k=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(k=x.instanceColor)),q===void 0||q.attribute!==k||k&&q.data!==k.data)return!0;w++}return r.attributesNum!==w||r.index!==C}function p(x,L,F,C){const O={},z=L.attributes;let w=0;const I=F.getAttributes();for(const R in I)if(I[R].location>=0){let q=z[R];q===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(q=x.instanceColor));const k={};k.attribute=q,q&&q.data&&(k.data=q.data),O[R]=k,w++}r.attributes=O,r.attributesNum=w,r.index=C}function _(){const x=r.newAttributes;for(let L=0,F=x.length;L<F;L++)x[L]=0}function g(x){m(x,0)}function m(x,L){const F=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;F[x]=1,C[x]===0&&(i.enableVertexAttribArray(x),C[x]=1),O[x]!==L&&(i.vertexAttribDivisor(x,L),O[x]=L)}function y(){const x=r.newAttributes,L=r.enabledAttributes;for(let F=0,C=L.length;F<C;F++)L[F]!==x[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function S(x,L,F,C,O,z,w){w===!0?i.vertexAttribIPointer(x,L,F,O,z):i.vertexAttribPointer(x,L,F,C,O,z)}function v(x,L,F,C){_();const O=C.attributes,z=F.getAttributes(),w=L.defaultAttributeValues;for(const I in z){const R=z[I];if(R.location>=0){let V=O[I];if(V===void 0&&(I==="instanceMatrix"&&x.instanceMatrix&&(V=x.instanceMatrix),I==="instanceColor"&&x.instanceColor&&(V=x.instanceColor)),V!==void 0){const q=V.normalized,k=V.itemSize,J=t.get(V);if(J===void 0)continue;const lt=J.buffer,Mt=J.type,pt=J.bytesPerElement,K=Mt===i.INT||Mt===i.UNSIGNED_INT||V.gpuType===Ia;if(V.isInterleavedBufferAttribute){const j=V.data,yt=j.stride,X=V.offset;if(j.isInstancedInterleavedBuffer){for(let Z=0;Z<R.locationSize;Z++)m(R.location+Z,j.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Z=0;Z<R.locationSize;Z++)g(R.location+Z);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Z=0;Z<R.locationSize;Z++)S(R.location+Z,k/R.locationSize,Mt,q,yt*pt,(X+k/R.locationSize*Z)*pt,K)}else{if(V.isInstancedBufferAttribute){for(let j=0;j<R.locationSize;j++)m(R.location+j,V.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<R.locationSize;j++)g(R.location+j);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let j=0;j<R.locationSize;j++)S(R.location+j,k/R.locationSize,Mt,q,k*pt,k/R.locationSize*j*pt,K)}}else if(w!==void 0){const q=w[I];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(R.location,q);break;case 3:i.vertexAttrib3fv(R.location,q);break;case 4:i.vertexAttrib4fv(R.location,q);break;default:i.vertexAttrib1fv(R.location,q)}}}}y()}function A(){U();for(const x in n){const L=n[x];for(const F in L){const C=L[F];for(const O in C)h(C[O].object),delete C[O];delete L[F]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const F in L){const C=L[F];for(const O in C)h(C[O].object),delete C[O];delete L[F]}delete n[x.id]}function T(x){for(const L in n){const F=n[L];if(F[x.id]===void 0)continue;const C=F[x.id];for(const O in C)h(C[O].object),delete C[O];delete F[x.id]}}function U(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Hm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const U=T===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==xn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_n&&!U)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function Gm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new pi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,S=y*4;let v=m.clippingState||null;l.value=v,v=h(p,f,S,d);for(let A=0;A!==S;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=d;S!==_;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function km(i){let t=new WeakMap;function e(o,a){return a===qo?o.mapping=$i:a===Yo&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===qo||a===Yo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new sf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Xi=4,Hc=[.125,.215,.35,.446,.526,.582],_i=20,Mo=new ih,Vc=new Ut;let So=null,yo=0,Eo=0,bo=!1;const mi=(1+Math.sqrt(5))/2,Gi=1/mi,Gc=[new B(-mi,Gi,0),new B(mi,Gi,0),new B(-Gi,0,mi),new B(Gi,0,mi),new B(0,mi,-Gi),new B(0,mi,Gi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Wm=new B;class kc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Wm}=r;So=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(So,yo,Eo),this._renderer.xr.enabled=bo,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),So=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Fs,format:cn,colorSpace:Zi,depthBuffer:!1},s=Wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(r)),this._blurMaterial=qm(r,t,e)}return s}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,n,s,r){const l=new je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Vc),u.toneMapping=Jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Bl({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new ve(new pe,_);let m=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,m=!0):(_.color.copy(Vc),m=!0);for(let S=0;S<6;S++){const v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const A=this._cubeSize;fr(s,v*A,S>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$i||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;fr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gc[(s-r-1)%Gc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ve(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_i-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):_i;g>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_i}`);const m=[];let y=0;for(let T=0;T<_i;++T){const U=T/_,M=Math.exp(-U*U/2);m.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=p,f.mipInt.value=S-n;const v=this._sizeLods[s],A=3*v*(s>S-Xi?s-S+Xi:0),b=4*(this._cubeSize-v);fr(e,A,b,3*v,2*v),l.setRenderTarget(e),l.render(u,Mo)}}function Xm(i){const t=[],e=[],n=[];let s=i;const r=i-Xi+1+Hc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Xi?l=Hc[o-i+Xi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*d),S=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let b=0;b<d;b++){const T=b%3*2/3-1,U=b>2?0:-1,M=[T,U,0,T+2/3,U,0,T+2/3,U+1,0,T,U,0,T+2/3,U+1,0,T,U+1,0];y.set(M,_*p*b),S.set(f,g*p*b);const x=[b,b,b,b,b,b];v.set(x,m*p*b)}const A=new oe;A.setAttribute("position",new be(y,_)),A.setAttribute("uv",new be(S,g)),A.setAttribute("faceIndex",new be(v,m)),t.push(A),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wc(i,t,e){const n=new yi(i,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qm(i,t,e){const n=new Float32Array(_i),s=new B(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Xc(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function qc(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Ja(){return`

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
	`}function Ym(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===qo||l===Yo,h=l===$i||l===Ji;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new kc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new kc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Km(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let S=0,v=y.length;S<v;S+=3){const A=y[S+0],b=y[S+1],T=y[S+2];f.push(A,b,b,T,T,A)}}else if(p!==void 0){const y=p.array;_=p.version;for(let S=0,v=y.length/3-1;S<v;S+=3){const A=S+0,b=S+1,T=S+2;f.push(A,b,b,T,T,A)}}else return;const g=new(Ul(f)?Hl:zl)(f,1);g.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Jm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*_[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jm(i,t,e){const n=new WeakMap,s=new Se;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let A=a.attributes.position.count*v,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*b*4*u),U=new Nl(T,A,b,u);U.type=_n,U.needsUpdate=!0;const M=v*4;for(let L=0;L<u;L++){const F=m[L],C=y[L],O=S[L],z=A*b*4*L;for(let w=0;w<F.count;w++){const I=w*M;p===!0&&(s.fromBufferAttribute(F,w),T[z+I+0]=s.x,T[z+I+1]=s.y,T[z+I+2]=s.z,T[z+I+3]=0),_===!0&&(s.fromBufferAttribute(C,w),T[z+I+4]=s.x,T[z+I+5]=s.y,T[z+I+6]=s.z,T[z+I+7]=0),g===!0&&(s.fromBufferAttribute(O,w),T[z+I+8]=s.x,T[z+I+9]=s.y,T[z+I+10]=s.z,T[z+I+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new dt(A,b)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const rh=new Ce,Yc=new Wl(1,1),oh=new Nl,ah=new zu,ch=new kl,Kc=[],$c=[],Jc=new Float32Array(16),Zc=new Float32Array(9),jc=new Float32Array(4);function is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vr(i,t){let e=$c[t];e===void 0&&(e=new Int32Array(t),$c[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function t0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function n0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function s0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Ae(e,n)}}function r0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Zc.set(n),i.uniformMatrix3fv(this.addr,!1,Zc),Ae(e,n)}}function o0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Jc.set(n),i.uniformMatrix4fv(this.addr,!1,Jc),Ae(e,n)}}function a0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function u0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function m0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yc.compareFunction=Dl,r=Yc):r=rh,e.setTexture2D(t||r,s)}function g0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ah,s)}function _0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ch,s)}function v0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||oh,s)}function x0(i){switch(i){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return f0;case 36295:return d0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}function M0(i,t){i.uniform1fv(this.addr,t)}function S0(i,t){const e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function y0(i,t){const e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function E0(i,t){const e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function b0(i,t){const e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w0(i,t){const e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T0(i,t){const e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function A0(i,t){i.uniform1iv(this.addr,t)}function R0(i,t){i.uniform2iv(this.addr,t)}function C0(i,t){i.uniform3iv(this.addr,t)}function P0(i,t){i.uniform4iv(this.addr,t)}function L0(i,t){i.uniform1uiv(this.addr,t)}function I0(i,t){i.uniform2uiv(this.addr,t)}function D0(i,t){i.uniform3uiv(this.addr,t)}function U0(i,t){i.uniform4uiv(this.addr,t)}function N0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rh,r[o])}function F0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ah,r[o])}function O0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ch,r[o])}function B0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||oh,r[o])}function z0(i){switch(i){case 5126:return M0;case 35664:return S0;case 35665:return y0;case 35666:return E0;case 35674:return b0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return I0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}class H0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x0(e.type)}}class V0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z0(e.type)}}class G0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function Qc(i,t){i.seq.push(t),i.map[t.id]=t}function k0(i,t,e){const n=i.name,s=n.length;for(wo.lastIndex=0;;){const r=wo.exec(n),o=wo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qc(e,c===void 0?new H0(a,i,t):new V0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new G0(a),Qc(e,u)),e=u}}}class br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function tl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const W0=37297;let X0=0;function q0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const el=new jt;function Y0(i){se._getMatrix(el,se.workingColorSpace,i);const t=`mat3( ${el.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+q0(i.getShaderSource(t),a)}else return r}function K0(i,t){const e=Y0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $0(i,t){let e;switch(t){case jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="Cineon";break;case eu:e="ACESFilmic";break;case iu:e="AgX";break;case su:e="Neutral";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const dr=new B;function J0(){se.getLuminanceCoefficients(dr);const i=dr.x.toFixed(4),t=dr.y.toFixed(4),e=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function j0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ps(i){return i!==""}function il(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(i){return i.replace(tg,ng)}const eg=new Map;function ng(i,t){let e=Qt[t];if(e===void 0){const n=eg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ta(e)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(i){return i.replace(ig,sg)}function sg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function rg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function og(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ji:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ag(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function cg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fr:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case Zh:t="ENVMAP_BLENDING_ADD";break}return t}function lg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=rg(e),c=og(e),h=ag(e),u=cg(e),f=lg(e),d=Z0(e),p=j0(r),_=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ps).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ps).join(`
`),m.length>0&&(m+=`
`)):(g=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),m=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,K0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),o=Ta(o),o=il(o,e),o=sl(o,e),a=Ta(a),a=il(a,e),a=sl(a,e),o=rl(o),a=rl(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=y+g+o,v=y+m+a,A=tl(s,s.VERTEX_SHADER,S),b=tl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(L){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",C=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(b)||"",z=F.trim(),w=C.trim(),I=O.trim();let R=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,b);else{const q=nl(s,A,"vertex"),k=nl(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+q+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(w===""||I==="")&&(V=!1);V&&(L.diagnostics={runnable:R,programLog:z,vertexShader:{log:w,prefix:g},fragmentShader:{log:I,prefix:m}})}s.deleteShader(A),s.deleteShader(b),U=new br(s,_),M=Q0(s,_)}let U;this.getUniforms=function(){return U===void 0&&T(this),U};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,W0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let ug=0;class fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dg(t),e.set(t,n)),n}}class dg{constructor(t){this.id=ug++,this.code=t,this.usedTimes=0}}function pg(i,t,e,n,s,r,o){const a=new Fl,l=new fg,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,x,L,F,C){const O=F.fog,z=C.geometry,w=M.isMeshStandardMaterial?F.environment:null,I=(M.isMeshStandardMaterial?e:t).get(M.envMap||w),R=I&&I.mapping===Or?I.image.height:null,V=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,k=q!==void 0?q.length:0;let J=0;z.morphAttributes.position!==void 0&&(J=1),z.morphAttributes.normal!==void 0&&(J=2),z.morphAttributes.color!==void 0&&(J=3);let lt,Mt,pt,K;if(V){const ae=mn[V];lt=ae.vertexShader,Mt=ae.fragmentShader}else lt=M.vertexShader,Mt=M.fragmentShader,l.update(M),pt=l.getVertexShaderID(M),K=l.getFragmentShaderID(M);const j=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),X=C.isInstancedMesh===!0,Z=C.isBatchedMesh===!0,ht=!!M.map,mt=!!M.matcap,N=!!I,et=!!M.aoMap,tt=!!M.lightMap,rt=!!M.bumpMap,it=!!M.normalMap,H=!!M.displacementMap,Q=!!M.emissiveMap,at=!!M.metalnessMap,Tt=!!M.roughnessMap,Et=M.anisotropy>0,D=M.clearcoat>0,E=M.dispersion>0,W=M.iridescence>0,nt=M.sheen>0,ft=M.transmission>0,ct=Et&&!!M.anisotropyMap,Dt=D&&!!M.clearcoatMap,St=D&&!!M.clearcoatNormalMap,Nt=D&&!!M.clearcoatRoughnessMap,Bt=W&&!!M.iridescenceMap,gt=W&&!!M.iridescenceThicknessMap,Pt=nt&&!!M.sheenColorMap,qt=nt&&!!M.sheenRoughnessMap,Ht=!!M.specularMap,Rt=!!M.specularColorMap,Zt=!!M.specularIntensityMap,G=ft&&!!M.transmissionMap,xt=ft&&!!M.thicknessMap,bt=!!M.gradientMap,Ft=!!M.alphaMap,_t=M.alphaTest>0,ut=!!M.alphaHash,zt=!!M.extensions;let $t=Jn;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&($t=i.toneMapping);const fe={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:Mt,defines:M.defines,customVertexShaderID:pt,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Z,batchingColor:Z&&C._colorsTexture!==null,instancing:X,instancingColor:X&&C.instanceColor!==null,instancingMorph:X&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Zi,alphaToCoverage:!!M.alphaToCoverage,map:ht,matcap:mt,envMap:N,envMapMode:N&&I.mapping,envMapCubeUVHeight:R,aoMap:et,lightMap:tt,bumpMap:rt,normalMap:it,displacementMap:f&&H,emissiveMap:Q,normalMapObjectSpace:it&&M.normalMapType===cu,normalMapTangentSpace:it&&M.normalMapType===Br,metalnessMap:at,roughnessMap:Tt,anisotropy:Et,anisotropyMap:ct,clearcoat:D,clearcoatMap:Dt,clearcoatNormalMap:St,clearcoatRoughnessMap:Nt,dispersion:E,iridescence:W,iridescenceMap:Bt,iridescenceThicknessMap:gt,sheen:nt,sheenColorMap:Pt,sheenRoughnessMap:qt,specularMap:Ht,specularColorMap:Rt,specularIntensityMap:Zt,transmission:ft,transmissionMap:G,thicknessMap:xt,gradientMap:bt,opaque:M.transparent===!1&&M.blending===qi&&M.alphaToCoverage===!1,alphaMap:Ft,alphaTest:_t,alphaHash:ut,combine:M.combine,mapUv:ht&&_(M.map.channel),aoMapUv:et&&_(M.aoMap.channel),lightMapUv:tt&&_(M.lightMap.channel),bumpMapUv:rt&&_(M.bumpMap.channel),normalMapUv:it&&_(M.normalMap.channel),displacementMapUv:H&&_(M.displacementMap.channel),emissiveMapUv:Q&&_(M.emissiveMap.channel),metalnessMapUv:at&&_(M.metalnessMap.channel),roughnessMapUv:Tt&&_(M.roughnessMap.channel),anisotropyMapUv:ct&&_(M.anisotropyMap.channel),clearcoatMapUv:Dt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:St&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&_(M.sheenRoughnessMap.channel),specularMapUv:Ht&&_(M.specularMap.channel),specularColorMapUv:Rt&&_(M.specularColorMap.channel),specularIntensityMapUv:Zt&&_(M.specularIntensityMap.channel),transmissionMapUv:G&&_(M.transmissionMap.channel),thicknessMapUv:xt&&_(M.thicknessMap.channel),alphaMapUv:Ft&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||Et),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(ht||Ft),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:C.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:J,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:ht&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:Q&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Me,flipSided:M.side===Be,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function m(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)x.push(L),x.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(x,M),S(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const x=p[M.type];let L;if(x){const F=mn[x];L=Qu.clone(F.uniforms)}else L=M.uniforms;return L}function A(M,x){let L;for(let F=0,C=h.length;F<C;F++){const O=h[F];if(O.cacheKey===x){L=O,++L.usedTimes;break}}return L===void 0&&(L=new hg(i,x,M,r),h.push(L)),L}function b(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:U}}function mg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function al(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,_,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function a(u,f,d,p,_,g){const m=o(u,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,_,g){const m=o(u,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||gg),n.length>1&&n.sort(f||al),s.length>1&&s.sort(f||al)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function _g(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new cl,i.set(n,[o])):s>=r.length?(o=new cl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Ut};break;case"SpotLight":e={position:new B,direction:new B,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function xg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Mg=0;function Sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yg(i){const t=new vg,e=xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new Xt,o=new Xt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,y=0,S=0,v=0,A=0,b=0,T=0;c.sort(Sg);for(let M=0,x=c.length;M<x;M++){const L=c[M],F=L.color,C=L.intensity,O=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*C,u+=F.g*C,f+=F.b*C;else if(L.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(L.sh.coefficients[w],C);T++}else if(L.isDirectionalLight){const w=t.get(L);if(w.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const I=L.shadow,R=e.get(L);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=w,d++}else if(L.isSpotLight){const w=t.get(L);w.position.setFromMatrixPosition(L.matrixWorld),w.color.copy(F).multiplyScalar(C),w.distance=O,w.coneCos=Math.cos(L.angle),w.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),w.decay=L.decay,n.spot[_]=w;const I=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,I.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[_]=I.matrix,L.castShadow){const R=e.get(L);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,n.spotShadow[_]=R,n.spotShadowMap[_]=z,v++}_++}else if(L.isRectAreaLight){const w=t.get(L);w.color.copy(F).multiplyScalar(C),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=w,g++}else if(L.isPointLight){const w=t.get(L);if(w.color.copy(L.color).multiplyScalar(L.intensity),w.distance=L.distance,w.decay=L.decay,L.castShadow){const I=L.shadow,R=e.get(L);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,R.shadowCameraNear=I.camera.near,R.shadowCameraFar=I.camera.far,n.pointShadow[p]=R,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=w,p++}else if(L.isHemisphereLight){const w=t.get(L);w.skyColor.copy(L.color).multiplyScalar(C),w.groundColor.copy(L.groundColor).multiplyScalar(C),n.hemi[m]=w,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==p||U.spotLength!==_||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==y||U.numPointShadows!==S||U.numSpotShadows!==v||U.numSpotMaps!==A||U.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,U.directionalLength=d,U.pointLength=p,U.spotLength=_,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=y,U.numPointShadows=S,U.numSpotShadows=v,U.numSpotMaps=A,U.numLightProbes=T,n.version=Mg++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const S=c[m];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(S.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function ll(i){const t=new yg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Eg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ll(i),t.set(s,[a])):r>=o.length?(a=new ll(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
}`;function Tg(i,t,e){let n=new Ga;const s=new dt,r=new dt,o=new Se,a=new Xf({depthPacking:au}),l=new qf,c={},h=e.maxTextureSize,u={[Qn]:Be,[Be]:Qn,[Me]:Me},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:bg,fragmentShader:wg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new oe;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ve(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let m=this.type;this.render=function(b,T,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending($n),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const C=m!==Cn&&this.type===Cn,O=m===Cn&&this.type!==Cn;for(let z=0,w=b.length;z<w;z++){const I=b[z],R=I.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);const V=R.getFrameExtents();if(s.multiply(V),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,R.mapSize.y=r.y)),R.map===null||C===!0||O===!0){const k=this.type!==Cn?{minFilter:Ye,magFilter:Ye}:{};R.map!==null&&R.map.dispose(),R.map=new yi(s.x,s.y,k),R.map.texture.name=I.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const q=R.getViewportCount();for(let k=0;k<q;k++){const J=R.getViewport(k);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(o),R.updateMatrices(I,k),n=R.getFrustum(),v(T,U,R.camera,I,this.type)}R.isPointLightShadow!==!0&&this.type===Cn&&y(R,U),R.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,x,L)};function y(b,T){const U=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,U,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,U,d,_,null)}function S(b,T,U,M){let x=null;const L=U.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)x=L;else if(x=U.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const F=x.uuid,C=T.uuid;let O=c[F];O===void 0&&(O={},c[F]=O);let z=O[C];z===void 0&&(z=x.clone(),O[C]=z,T.addEventListener("dispose",A)),x=z}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Cn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,U.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=i.properties.get(x);F.light=U}return x}function v(b,T,U,M,x){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===Cn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,b.matrixWorld);const C=t.update(b),O=b.material;if(Array.isArray(O)){const z=C.groups;for(let w=0,I=z.length;w<I;w++){const R=z[w],V=O[R.materialIndex];if(V&&V.visible){const q=S(b,V,M,x);b.onBeforeShadow(i,b,T,U,C,q,R),i.renderBufferDirect(U,null,C,q,b,R),b.onAfterShadow(i,b,T,U,C,q,R)}}}else if(O.visible){const z=S(b,O,M,x);b.onBeforeShadow(i,b,T,U,C,z,null),i.renderBufferDirect(U,null,C,z,b,null),b.onAfterShadow(i,b,T,U,C,z,null)}}const F=b.children;for(let C=0,O=F.length;C<O;C++)v(F[C],T,U,M,x)}function A(b){b.target.removeEventListener("dispose",A);for(const U in c){const M=c[U],x=b.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Ag={[zo]:Ho,[Vo]:Wo,[Go]:Xo,[Ki]:ko,[Ho]:zo,[Wo]:Vo,[Xo]:Go,[ko]:Ki};function Rg(i,t){function e(){let G=!1;const xt=new Se;let bt=null;const Ft=new Se(0,0,0,0);return{setMask:function(_t){bt!==_t&&!G&&(i.colorMask(_t,_t,_t,_t),bt=_t)},setLocked:function(_t){G=_t},setClear:function(_t,ut,zt,$t,fe){fe===!0&&(_t*=$t,ut*=$t,zt*=$t),xt.set(_t,ut,zt,$t),Ft.equals(xt)===!1&&(i.clearColor(_t,ut,zt,$t),Ft.copy(xt))},reset:function(){G=!1,bt=null,Ft.set(-1,0,0,0)}}}function n(){let G=!1,xt=!1,bt=null,Ft=null,_t=null;return{setReversed:function(ut){if(xt!==ut){const zt=t.get("EXT_clip_control");ut?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),xt=ut;const $t=_t;_t=null,this.setClear($t)}},getReversed:function(){return xt},setTest:function(ut){ut?j(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(ut){bt!==ut&&!G&&(i.depthMask(ut),bt=ut)},setFunc:function(ut){if(xt&&(ut=Ag[ut]),Ft!==ut){switch(ut){case zo:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=ut}},setLocked:function(ut){G=ut},setClear:function(ut){_t!==ut&&(xt&&(ut=1-ut),i.clearDepth(ut),_t=ut)},reset:function(){G=!1,bt=null,Ft=null,_t=null,xt=!1}}}function s(){let G=!1,xt=null,bt=null,Ft=null,_t=null,ut=null,zt=null,$t=null,fe=null;return{setTest:function(ae){G||(ae?j(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(ae){xt!==ae&&!G&&(i.stencilMask(ae),xt=ae)},setFunc:function(ae,yn,hn){(bt!==ae||Ft!==yn||_t!==hn)&&(i.stencilFunc(ae,yn,hn),bt=ae,Ft=yn,_t=hn)},setOp:function(ae,yn,hn){(ut!==ae||zt!==yn||$t!==hn)&&(i.stencilOp(ae,yn,hn),ut=ae,zt=yn,$t=hn)},setLocked:function(ae){G=ae},setClear:function(ae){fe!==ae&&(i.clearStencil(ae),fe=ae)},reset:function(){G=!1,xt=null,bt=null,Ft=null,_t=null,ut=null,zt=null,$t=null,fe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,S=null,v=null,A=null,b=null,T=new Ut(0,0,0),U=0,M=!1,x=null,L=null,F=null,C=null,O=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let w=!1,I=0;const R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(R)[1]),w=I>=1):R.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),w=I>=2);let V=null,q={};const k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),lt=new Se().fromArray(k),Mt=new Se().fromArray(J);function pt(G,xt,bt,Ft){const _t=new Uint8Array(4),ut=i.createTexture();i.bindTexture(G,ut),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<bt;zt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(xt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return ut}const K={};K[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Ki),rt(!1),it(rc),j(i.CULL_FACE),et($n);function j(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function yt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function X(G,xt){return u[G]!==xt?(i.bindFramebuffer(G,xt),u[G]=xt,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Z(G,xt){let bt=d,Ft=!1;if(G){bt=f.get(xt),bt===void 0&&(bt=[],f.set(xt,bt));const _t=G.textures;if(bt.length!==_t.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,zt=_t.length;ut<zt;ut++)bt[ut]=i.COLOR_ATTACHMENT0+ut;bt.length=_t.length,Ft=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(bt)}function ht(G){return p!==G?(i.useProgram(G),p=G,!0):!1}const mt={[gi]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};mt[Nh]=i.MIN,mt[Fh]=i.MAX;const N={[Oh]:i.ZERO,[Bh]:i.ONE,[zh]:i.SRC_COLOR,[Oo]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function et(G,xt,bt,Ft,_t,ut,zt,$t,fe,ae){if(G===$n){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),G!==Ih){if(G!==g||ae!==M){if((m!==gi||v!==gi)&&(i.blendEquation(i.FUNC_ADD),m=gi,v=gi),ae)switch(G){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,S=null,A=null,b=null,T.set(0,0,0),U=0,g=G,M=ae}return}_t=_t||xt,ut=ut||bt,zt=zt||Ft,(xt!==m||_t!==v)&&(i.blendEquationSeparate(mt[xt],mt[_t]),m=xt,v=_t),(bt!==y||Ft!==S||ut!==A||zt!==b)&&(i.blendFuncSeparate(N[bt],N[Ft],N[ut],N[zt]),y=bt,S=Ft,A=ut,b=zt),($t.equals(T)===!1||fe!==U)&&(i.blendColor($t.r,$t.g,$t.b,fe),T.copy($t),U=fe),g=G,M=!1}function tt(G,xt){G.side===Me?yt(i.CULL_FACE):j(i.CULL_FACE);let bt=G.side===Be;xt&&(bt=!bt),rt(bt),G.blending===qi&&G.transparent===!1?et($n):et(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const Ft=G.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Q(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function it(G){G!==Ph?(j(i.CULL_FACE),G!==L&&(G===rc?i.cullFace(i.BACK):G===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),L=G}function H(G){G!==F&&(w&&i.lineWidth(G),F=G)}function Q(G,xt,bt){G?(j(i.POLYGON_OFFSET_FILL),(C!==xt||O!==bt)&&(i.polygonOffset(xt,bt),C=xt,O=bt)):yt(i.POLYGON_OFFSET_FILL)}function at(G){G?j(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function Tt(G){G===void 0&&(G=i.TEXTURE0+z-1),V!==G&&(i.activeTexture(G),V=G)}function Et(G,xt,bt){bt===void 0&&(V===null?bt=i.TEXTURE0+z-1:bt=V);let Ft=q[bt];Ft===void 0&&(Ft={type:void 0,texture:void 0},q[bt]=Ft),(Ft.type!==G||Ft.texture!==xt)&&(V!==bt&&(i.activeTexture(bt),V=bt),i.bindTexture(G,xt||K[G]),Ft.type=G,Ft.texture=xt)}function D(){const G=q[V];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(G){lt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),lt.copy(G))}function qt(G){Mt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Mt.copy(G))}function Ht(G,xt){let bt=c.get(xt);bt===void 0&&(bt=new WeakMap,c.set(xt,bt));let Ft=bt.get(G);Ft===void 0&&(Ft=i.getUniformBlockIndex(xt,G.name),bt.set(G,Ft))}function Rt(G,xt){const Ft=c.get(xt).get(G);l.get(xt)!==Ft&&(i.uniformBlockBinding(xt,Ft,G.__bindingPointIndex),l.set(xt,Ft))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,q={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,S=null,v=null,A=null,b=null,T=new Ut(0,0,0),U=0,M=!1,x=null,L=null,F=null,C=null,O=null,lt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:yt,bindFramebuffer:X,drawBuffers:Z,useProgram:ht,setBlending:et,setMaterial:tt,setFlipSided:rt,setCullFace:it,setLineWidth:H,setPolygonOffset:Q,setScissorTest:at,activeTexture:Tt,bindTexture:Et,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:Bt,texImage3D:gt,updateUBOMapping:Ht,uniformBlockBinding:Rt,texStorage2D:St,texStorage3D:Nt,texSubImage2D:nt,texSubImage3D:ft,compressedTexSubImage2D:ct,compressedTexSubImage3D:Dt,scissor:Pt,viewport:qt,reset:Zt}}function Cg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,E){return d?new OffscreenCanvas(D,E):Cs("canvas")}function _(D,E,W){let nt=1;const ft=Et(D);if((ft.width>W||ft.height>W)&&(nt=W/Math.max(ft.width,ft.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ct=Math.floor(nt*ft.width),Dt=Math.floor(nt*ft.height);u===void 0&&(u=p(ct,Dt));const St=E?p(ct,Dt):u;return St.width=ct,St.height=Dt,St.getContext("2d").drawImage(D,0,0,ct,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ct+"x"+Dt+")."),St}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,E,W,nt,ft=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ct=E;if(E===i.RED&&(W===i.FLOAT&&(ct=i.R32F),W===i.HALF_FLOAT&&(ct=i.R16F),W===i.UNSIGNED_BYTE&&(ct=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ct=i.R8UI),W===i.UNSIGNED_SHORT&&(ct=i.R16UI),W===i.UNSIGNED_INT&&(ct=i.R32UI),W===i.BYTE&&(ct=i.R8I),W===i.SHORT&&(ct=i.R16I),W===i.INT&&(ct=i.R32I)),E===i.RG&&(W===i.FLOAT&&(ct=i.RG32F),W===i.HALF_FLOAT&&(ct=i.RG16F),W===i.UNSIGNED_BYTE&&(ct=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ct=i.RG8UI),W===i.UNSIGNED_SHORT&&(ct=i.RG16UI),W===i.UNSIGNED_INT&&(ct=i.RG32UI),W===i.BYTE&&(ct=i.RG8I),W===i.SHORT&&(ct=i.RG16I),W===i.INT&&(ct=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),W===i.UNSIGNED_INT&&(ct=i.RGB32UI),W===i.BYTE&&(ct=i.RGB8I),W===i.SHORT&&(ct=i.RGB16I),W===i.INT&&(ct=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),W===i.UNSIGNED_INT&&(ct=i.RGBA32UI),W===i.BYTE&&(ct=i.RGBA8I),W===i.SHORT&&(ct=i.RGBA16I),W===i.INT&&(ct=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),E===i.RGBA){const Dt=ft?Cr:se.getTransfer(nt);W===i.FLOAT&&(ct=i.RGBA32F),W===i.HALF_FLOAT&&(ct=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ct=Dt===le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(D,E){let W;return D?E===null||E===Si||E===ws?W=i.DEPTH24_STENCIL8:E===_n?W=i.DEPTH32F_STENCIL8:E===bs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Si||E===ws?W=i.DEPTH_COMPONENT24:E===_n?W=i.DEPTH_COMPONENT32F:E===bs&&(W=i.DEPTH_COMPONENT16),W}function A(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ye&&D.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function b(D){const E=D.target;E.removeEventListener("dispose",b),U(E),E.isVideoTexture&&h.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),x(E)}function U(D){const E=n.get(D);if(E.__webglInit===void 0)return;const W=D.source,nt=f.get(W);if(nt){const ft=nt[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&M(D),Object.keys(nt).length===0&&f.delete(W)}n.remove(D)}function M(D){const E=n.get(D);i.deleteTexture(E.__webglTexture);const W=D.source,nt=f.get(W);delete nt[E.__cacheKey],o.memory.textures--}function x(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let ft=0;ft<E.__webglFramebuffer[nt].length;ft++)i.deleteFramebuffer(E.__webglFramebuffer[nt][ft]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=D.textures;for(let nt=0,ft=W.length;nt<ft;nt++){const ct=n.get(W[nt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(W[nt])}n.remove(D)}let L=0;function F(){L=0}function C(){const D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function O(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function z(D,E){const W=n.get(D);if(D.isVideoTexture&&at(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const nt=D.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,D,E);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function w(D,E){const W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function I(D,E){const W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function R(D,E){const W=n.get(D);if(D.version>0&&W.__version!==D.version){j(W,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const V={[Rr]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},q={[Ye]:i.NEAREST,[ru]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Xr]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},k={[lu]:i.NEVER,[mu]:i.ALWAYS,[hu]:i.LESS,[Dl]:i.LEQUAL,[uu]:i.EQUAL,[pu]:i.GEQUAL,[fu]:i.GREATER,[du]:i.NOTEQUAL};function J(D,E){if(E.type===_n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===gn||E.magFilter===Xr||E.magFilter===ks||E.magFilter===xi||E.minFilter===gn||E.minFilter===Xr||E.minFilter===ks||E.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,V[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,V[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,V[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,q[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,k[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ye||E.minFilter!==ks&&E.minFilter!==xi||E.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function lt(D,E){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",b));const nt=E.source;let ft=f.get(nt);ft===void 0&&(ft={},f.set(nt,ft));const ct=O(E);if(ct!==D.__cacheKey){ft[ct]===void 0&&(ft[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ft[ct].usedTimes++;const Dt=ft[D.__cacheKey];Dt!==void 0&&(ft[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&M(E)),D.__cacheKey=ct,D.__webglTexture=ft[ct].texture}return W}function Mt(D,E,W){return Math.floor(Math.floor(D/W)/E)}function pt(D,E,W,nt){const ct=D.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,nt,E.data);else{ct.sort((gt,Pt)=>gt.start-Pt.start);let Dt=0;for(let gt=1;gt<ct.length;gt++){const Pt=ct[Dt],qt=ct[gt],Ht=Pt.start+Pt.count,Rt=Mt(qt.start,E.width,4),Zt=Mt(Pt.start,E.width,4);qt.start<=Ht+1&&Rt===Zt&&Mt(qt.start+qt.count-1,E.width,4)===Rt?Pt.count=Math.max(Pt.count,qt.start+qt.count-Pt.start):(++Dt,ct[Dt]=qt)}ct.length=Dt+1;const St=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let gt=0,Pt=ct.length;gt<Pt;gt++){const qt=ct[gt],Ht=Math.floor(qt.start/4),Rt=Math.ceil(qt.count/4),Zt=Ht%E.width,G=Math.floor(Ht/E.width),xt=Rt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Zt,G,xt,bt,W,nt,E.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,St),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function K(D,E,W){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);const ft=lt(D,E),ct=E.source;e.bindTexture(nt,D.__webglTexture,i.TEXTURE0+W);const Dt=n.get(ct);if(ct.version!==Dt.__version||ft===!0){e.activeTexture(i.TEXTURE0+W);const St=se.getPrimaries(se.workingColorSpace),Nt=E.colorSpace===Kn?null:se.getPrimaries(E.colorSpace),Bt=E.colorSpace===Kn||St===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let gt=_(E.image,!1,s.maxTextureSize);gt=Tt(E,gt);const Pt=r.convert(E.format,E.colorSpace),qt=r.convert(E.type);let Ht=S(E.internalFormat,Pt,qt,E.colorSpace,E.isVideoTexture);J(nt,E);let Rt;const Zt=E.mipmaps,G=E.isVideoTexture!==!0,xt=Dt.__version===void 0||ft===!0,bt=ct.dataReady,Ft=A(E,gt);if(E.isDepthTexture)Ht=v(E.format===As,E.type),xt&&(G?e.texStorage2D(i.TEXTURE_2D,1,Ht,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,gt.width,gt.height,0,Pt,qt,null));else if(E.isDataTexture)if(Zt.length>0){G&&xt&&e.texStorage2D(i.TEXTURE_2D,Ft,Ht,Zt[0].width,Zt[0].height);for(let _t=0,ut=Zt.length;_t<ut;_t++)Rt=Zt[_t],G?bt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,Pt,qt,Rt.data):e.texImage2D(i.TEXTURE_2D,_t,Ht,Rt.width,Rt.height,0,Pt,qt,Rt.data);E.generateMipmaps=!1}else G?(xt&&e.texStorage2D(i.TEXTURE_2D,Ft,Ht,gt.width,gt.height),bt&&pt(E,gt,Pt,qt)):e.texImage2D(i.TEXTURE_2D,0,Ht,gt.width,gt.height,0,Pt,qt,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Ht,Zt[0].width,Zt[0].height,gt.depth);for(let _t=0,ut=Zt.length;_t<ut;_t++)if(Rt=Zt[_t],E.format!==cn)if(Pt!==null)if(G){if(bt)if(E.layerUpdates.size>0){const zt=zc(Rt.width,Rt.height,E.format,E.type);for(const $t of E.layerUpdates){const fe=Rt.data.subarray($t*zt/Rt.data.BYTES_PER_ELEMENT,($t+1)*zt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,$t,Rt.width,Rt.height,1,Pt,fe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Rt.width,Rt.height,gt.depth,Pt,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Ht,Rt.width,Rt.height,gt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Rt.width,Rt.height,gt.depth,Pt,qt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Ht,Rt.width,Rt.height,gt.depth,0,Pt,qt,Rt.data)}else{G&&xt&&e.texStorage2D(i.TEXTURE_2D,Ft,Ht,Zt[0].width,Zt[0].height);for(let _t=0,ut=Zt.length;_t<ut;_t++)Rt=Zt[_t],E.format!==cn?Pt!==null?G?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,Pt,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?bt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,Pt,qt,Rt.data):e.texImage2D(i.TEXTURE_2D,_t,Ht,Rt.width,Rt.height,0,Pt,qt,Rt.data)}else if(E.isDataArrayTexture)if(G){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Ht,gt.width,gt.height,gt.depth),bt)if(E.layerUpdates.size>0){const _t=zc(gt.width,gt.height,E.format,E.type);for(const ut of E.layerUpdates){const zt=gt.data.subarray(ut*_t/gt.data.BYTES_PER_ELEMENT,(ut+1)*_t/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,gt.width,gt.height,1,Pt,qt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Pt,qt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,gt.width,gt.height,gt.depth,0,Pt,qt,gt.data);else if(E.isData3DTexture)G?(xt&&e.texStorage3D(i.TEXTURE_3D,Ft,Ht,gt.width,gt.height,gt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Pt,qt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,gt.width,gt.height,gt.depth,0,Pt,qt,gt.data);else if(E.isFramebufferTexture){if(xt)if(G)e.texStorage2D(i.TEXTURE_2D,Ft,Ht,gt.width,gt.height);else{let _t=gt.width,ut=gt.height;for(let zt=0;zt<Ft;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ht,_t,ut,0,Pt,qt,null),_t>>=1,ut>>=1}}else if(Zt.length>0){if(G&&xt){const _t=Et(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Ht,_t.width,_t.height)}for(let _t=0,ut=Zt.length;_t<ut;_t++)Rt=Zt[_t],G?bt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Pt,qt,Rt):e.texImage2D(i.TEXTURE_2D,_t,Ht,Pt,qt,Rt);E.generateMipmaps=!1}else if(G){if(xt){const _t=Et(gt);e.texStorage2D(i.TEXTURE_2D,Ft,Ht,_t.width,_t.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,qt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Pt,qt,gt);g(E)&&m(nt),Dt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function j(D,E,W){if(E.image.length!==6)return;const nt=lt(D,E),ft=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+W);const ct=n.get(ft);if(ft.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);const Dt=se.getPrimaries(se.workingColorSpace),St=E.colorSpace===Kn?null:se.getPrimaries(E.colorSpace),Nt=E.colorSpace===Kn||Dt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Bt=E.isCompressedTexture||E.image[0].isCompressedTexture,gt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let ut=0;ut<6;ut++)!Bt&&!gt?Pt[ut]=_(E.image[ut],!0,s.maxCubemapSize):Pt[ut]=gt?E.image[ut].image:E.image[ut],Pt[ut]=Tt(E,Pt[ut]);const qt=Pt[0],Ht=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),Zt=S(E.internalFormat,Ht,Rt,E.colorSpace),G=E.isVideoTexture!==!0,xt=ct.__version===void 0||nt===!0,bt=ft.dataReady;let Ft=A(E,qt);J(i.TEXTURE_CUBE_MAP,E);let _t;if(Bt){G&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Zt,qt.width,qt.height);for(let ut=0;ut<6;ut++){_t=Pt[ut].mipmaps;for(let zt=0;zt<_t.length;zt++){const $t=_t[zt];E.format!==cn?Ht!==null?G?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,0,0,$t.width,$t.height,Ht,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,Zt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,0,0,$t.width,$t.height,Ht,Rt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,Zt,$t.width,$t.height,0,Ht,Rt,$t.data)}}}else{if(_t=E.mipmaps,G&&xt){_t.length>0&&Ft++;const ut=Et(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Zt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(gt){G?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Pt[ut].width,Pt[ut].height,Ht,Rt,Pt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Zt,Pt[ut].width,Pt[ut].height,0,Ht,Rt,Pt[ut].data);for(let zt=0;zt<_t.length;zt++){const fe=_t[zt].image[ut].image;G?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,0,0,fe.width,fe.height,Ht,Rt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,Zt,fe.width,fe.height,0,Ht,Rt,fe.data)}}else{G?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Ht,Rt,Pt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Zt,Ht,Rt,Pt[ut]);for(let zt=0;zt<_t.length;zt++){const $t=_t[zt];G?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,0,0,Ht,Rt,$t.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,Zt,Ht,Rt,$t.image[ut])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),ct.__version=ft.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function yt(D,E,W,nt,ft,ct){const Dt=r.convert(W.format,W.colorSpace),St=r.convert(W.type),Nt=S(W.internalFormat,Dt,St,W.colorSpace),Bt=n.get(E),gt=n.get(W);if(gt.__renderTarget=E,!Bt.__hasExternalTextures){const Pt=Math.max(1,E.width>>ct),qt=Math.max(1,E.height>>ct);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ct,Nt,Pt,qt,E.depth,0,Dt,St,null):e.texImage2D(ft,ct,Nt,Pt,qt,0,Dt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ft,gt.__webglTexture,0,H(E)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ft,gt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(D,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){const nt=E.depthTexture,ft=nt&&nt.isDepthTexture?nt.type:null,ct=v(E.stencilBuffer,ft),Dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=H(E);Q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ct,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,D)}else{const nt=E.textures;for(let ft=0;ft<nt.length;ft++){const ct=nt[ft],Dt=r.convert(ct.format,ct.colorSpace),St=r.convert(ct.type),Nt=S(ct.internalFormat,Dt,St,ct.colorSpace),Bt=H(E);W&&Q(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Nt,E.width,E.height):Q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const ft=nt.__webglTexture,ct=H(E);if(E.depthTexture.format===Ts)Q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(E.depthTexture.format===As)Q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function ht(D){const E=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const nt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",ft)};nt.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=nt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const nt=D.texture.mipmaps;nt&&nt.length>0?Z(E.__webglFramebuffer[0],D):Z(E.__webglFramebuffer,D)}else if(W){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),X(E.__webglDepthbuffer[nt],D,!1);else{const ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ct)}}else{const nt=D.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),X(E.__webglDepthbuffer,D,!1);else{const ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,E,W){const nt=n.get(D);E!==void 0&&yt(nt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ht(D)}function N(D){const E=D.texture,W=n.get(D),nt=n.get(E);D.addEventListener("dispose",T);const ft=D.textures,ct=D.isWebGLCubeRenderTarget===!0,Dt=ft.length>1;if(Dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,o.memory.textures++),ct){W.__webglFramebuffer=[];for(let St=0;St<6;St++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[St]=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)W.__webglFramebuffer[St][Nt]=i.createFramebuffer()}else W.__webglFramebuffer[St]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let St=0;St<E.mipmaps.length;St++)W.__webglFramebuffer[St]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let St=0,Nt=ft.length;St<Nt;St++){const Bt=n.get(ft[St]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Q(D)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let St=0;St<ft.length;St++){const Nt=ft[St];W.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[St]);const Bt=r.convert(Nt.format,Nt.colorSpace),gt=r.convert(Nt.type),Pt=S(Nt.internalFormat,Bt,gt,Nt.colorSpace,D.isXRRenderTarget===!0),qt=H(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Pt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,W.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),X(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let St=0;St<6;St++)if(E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)yt(W.__webglFramebuffer[St][Nt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt);else yt(W.__webglFramebuffer[St],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let St=0,Nt=ft.length;St<Nt;St++){const Bt=ft[St],gt=n.get(Bt);let Pt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,gt.__webglTexture),J(Pt,Bt),yt(W.__webglFramebuffer,D,Bt,i.COLOR_ATTACHMENT0+St,Pt,0),g(Bt)&&m(Pt)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(St=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,nt.__webglTexture),J(St,E),E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)yt(W.__webglFramebuffer[Nt],D,E,i.COLOR_ATTACHMENT0,St,Nt);else yt(W.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,St,0);g(E)&&m(St),e.unbindTexture()}D.depthBuffer&&ht(D)}function et(D){const E=D.textures;for(let W=0,nt=E.length;W<nt;W++){const ft=E[W];if(g(ft)){const ct=y(D),Dt=n.get(ft).__webglTexture;e.bindTexture(ct,Dt),m(ct),e.unbindTexture()}}}const tt=[],rt=[];function it(D){if(D.samples>0){if(Q(D)===!1){const E=D.textures,W=D.width,nt=D.height;let ft=i.COLOR_BUFFER_BIT;const ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(D),St=E.length>1;if(St)for(let Bt=0;Bt<E.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Nt=D.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Bt=0;Bt<E.length;Bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);const gt=n.get(E[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,ft,i.NEAREST),l===!0&&(tt.length=0,rt.length=0,tt.push(i.COLOR_ATTACHMENT0+Bt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(tt.push(ct),rt.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Bt=0;Bt<E.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);const gt=n.get(E[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function H(D){return Math.min(s.maxSamples,D.samples)}function Q(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function at(D){const E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Tt(D,E){const W=D.colorSpace,nt=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Zi&&W!==Kn&&(se.getTransfer(W)===le?(nt!==cn||ft!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Et(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=w,this.setTexture3D=I,this.setTextureCube=R,this.rebindTextures=mt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Q}function Pg(i,t){function e(n,s=Kn){let r;const o=se.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===Al)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Ll)return i.RGB;if(n===cn)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Il)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===yr||n===Er)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Jo||n===Zo||n===jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===ta)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===la)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===_a||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===Ma||n===Sa||n===ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Xl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:Lg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends es{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Dg,m={},y=e.getContextAttributes();let S=null,v=null;const A=[],b=[],T=new dt;let U=null;const M=new je;M.viewport=new Se;const x=new je;x.viewport=new Se;const L=[M,x],F=new ed;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=A[K];return j===void 0&&(j=new fo,A[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=A[K];return j===void 0&&(j=new fo,A[K]=j),j.getGripSpace()},this.getHand=function(K){let j=A[K];return j===void 0&&(j=new fo,A[K]=j),j.getHandSpace()};function z(K){const j=b.indexOf(K.inputSource);if(j===-1)return;const yt=A[j];yt!==void 0&&(yt.update(K.inputSource,K.frame,c||o),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function w(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",I);for(let K=0;K<A.length;K++){const j=b[K];j!==null&&(b[K]=null,A[K].disconnect(j))}C=null,O=null,g.reset();for(const K in m)delete m[K];t.setRenderTarget(S),d=null,f=null,u=null,s=null,v=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",w),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,X=null,Z=null;y.depth&&(Z=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?As:Ts,X=y.stencil?ws:Si);const ht={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new yi(f.textureWidth,f.textureHeight,{format:cn,type:xn,depthTexture:new Wl(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new yi(d.framebufferWidth,d.framebufferHeight,{format:cn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(K){for(let j=0;j<K.removed.length;j++){const yt=K.removed[j],X=b.indexOf(yt);X>=0&&(b[X]=null,A[X].disconnect(yt))}for(let j=0;j<K.added.length;j++){const yt=K.added[j];let X=b.indexOf(yt);if(X===-1){for(let ht=0;ht<A.length;ht++)if(ht>=b.length){b.push(yt),X=ht;break}else if(b[ht]===null){b[ht]=yt,X=ht;break}if(X===-1)break}const Z=A[X];Z&&Z.connect(yt)}}const R=new B,V=new B;function q(K,j,yt){R.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(yt.matrixWorld);const X=R.distanceTo(V),Z=j.projectionMatrix.elements,ht=yt.projectionMatrix.elements,mt=Z[14]/(Z[10]-1),N=Z[14]/(Z[10]+1),et=(Z[9]+1)/Z[5],tt=(Z[9]-1)/Z[5],rt=(Z[8]-1)/Z[0],it=(ht[8]+1)/ht[0],H=mt*rt,Q=mt*it,at=X/(-rt+it),Tt=at*-rt;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Tt),K.translateZ(at),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Z[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Et=mt+at,D=N+at,E=H-Tt,W=Q+(X-Tt),nt=et*N/D*Et,ft=tt*N/D*Et;K.projectionMatrix.makePerspective(E,W,nt,ft,Et,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function k(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let j=K.near,yt=K.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),F.near=x.near=M.near=j,F.far=x.far=M.far=yt,(C!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,O=F.far),F.layers.mask=K.layers.mask|6,M.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;const X=K.parent,Z=F.cameras;k(F,X);for(let ht=0;ht<Z.length;ht++)k(Z[ht],X);Z.length===2?q(F,M,x):F.projectionMatrix.copy(M.projectionMatrix),J(K,F,X)};function J(K,j,yt){yt===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(K){return m[K]};let lt=null;function Mt(K,j){if(h=j.getViewerPose(c||o),p=j,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let X=!1;yt.length!==F.cameras.length&&(F.cameras.length=0,X=!0);for(let N=0;N<yt.length;N++){const et=yt[N];let tt=null;if(d!==null)tt=d.getViewport(et);else{const it=u.getViewSubImage(f,et);tt=it.viewport,N===0&&(t.setRenderTargetTextures(v,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(v))}let rt=L[N];rt===void 0&&(rt=new je,rt.layers.enable(N),rt.viewport=new Se,L[N]=rt),rt.matrix.fromArray(et.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(et.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(tt.x,tt.y,tt.width,tt.height),N===0&&(F.matrix.copy(rt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),X===!0&&F.cameras.push(rt)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const N=u.getDepthInformation(yt[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Z&&Z.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let N=0;N<yt.length;N++){const et=yt[N].camera;if(et){let tt=m[et];tt||(tt=new Xl,m[et]=tt);const rt=u.getCameraImage(et);tt.sourceTexture=rt}}}}for(let yt=0;yt<A.length;yt++){const X=b[yt],Z=A[yt];X!==null&&Z!==void 0&&Z.update(X,j,c||o)}lt&&lt(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}const pt=new sh;pt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}}const hi=new Qe,Ng=new Xt;function Fg(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Vl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Be&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Be&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,hi.copy(v),hi.x*=-1,hi.y*=-1,hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(hi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Be&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Og(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const v=S.program;n.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));const A=S.program;n.updateUBOMapping(y,A);const b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){const S=u();y.__bindingPointIndex=S;const v=i.createBuffer(),A=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const S=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,T=v.length;b<T;b++){const U=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,x=U.length;M<x;M++){const L=U[M];if(d(L,b,M,A)===!0){const F=L.__offset,C=Array.isArray(L.value)?L.value:[L.value];let O=0;for(let z=0;z<C.length;z++){const w=C[z],I=_(w);typeof w=="number"||typeof w=="boolean"?(L.__data[0]=w,i.bufferSubData(i.UNIFORM_BUFFER,F+O,L.__data)):w.isMatrix3?(L.__data[0]=w.elements[0],L.__data[1]=w.elements[1],L.__data[2]=w.elements[2],L.__data[3]=0,L.__data[4]=w.elements[3],L.__data[5]=w.elements[4],L.__data[6]=w.elements[5],L.__data[7]=0,L.__data[8]=w.elements[6],L.__data[9]=w.elements[7],L.__data[10]=w.elements[8],L.__data[11]=0):(w.toArray(L.__data,O),O+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,S,v,A){const b=y.value,T=S+"_"+v;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{const U=A[T];if(typeof b=="number"||typeof b=="boolean"){if(U!==b)return A[T]=b,!0}else if(U.equals(b)===!1)return U.copy(b),!0}return!1}function p(y){const S=y.uniforms;let v=0;const A=16;for(let T=0,U=S.length;T<U;T++){const M=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,L=M.length;x<L;x++){const F=M[x],C=Array.isArray(F.value)?F.value:[F.value];for(let O=0,z=C.length;O<z;O++){const w=C[O],I=_(w),R=v%A,V=R%I.boundary,q=R+V;v+=V,q!==0&&A-q<I.storage&&(v+=A-q),F.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=I.storage}}}const b=v%A;return b>0&&(v+=A-b),y.__size=v,y.__cache={},this}function _(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){const S=y.target;S.removeEventListener("dispose",g);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Bg{constructor(t={}){const{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Ve;let b=0,T=0,U=null,M=-1,x=null;const L=new Se,F=new Se;let C=null;const O=new Ut(0);let z=0,w=e.width,I=e.height,R=1,V=null,q=null;const k=new Se(0,0,w,I),J=new Se(0,0,w,I);let lt=!1;const Mt=new Ga;let pt=!1,K=!1;const j=new Xt,yt=new B,X=new Se,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function mt(){return U===null?R:1}let N=n;function et(P,Y){return e.getContext(P,Y)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${La}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){const Y="webgl2";if(N=et(Y,P),N===null)throw et(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let tt,rt,it,H,Q,at,Tt,Et,D,E,W,nt,ft,ct,Dt,St,Nt,Bt,gt,Pt,qt,Ht,Rt,Zt;function G(){tt=new Km(N),tt.init(),Ht=new Pg(N,tt),rt=new Vm(N,tt,t,Ht),it=new Rg(N,tt),rt.reversedDepthBuffer&&f&&it.buffers.depth.setReversed(!0),H=new Zm(N),Q=new mg,at=new Cg(N,tt,it,Q,rt,Ht,H),Tt=new km(v),Et=new Ym(v),D=new id(N),Rt=new zm(N,D),E=new $m(N,D,H,Rt),W=new Qm(N,E,D,H),gt=new jm(N,rt,at),St=new Gm(Q),nt=new pg(v,Tt,Et,tt,rt,Rt,St),ft=new Fg(v,Q),ct=new _g,Dt=new Eg(tt),Bt=new Bm(v,Tt,Et,it,W,d,l),Nt=new Tg(v,W,rt),Zt=new Og(N,H,rt,it),Pt=new Hm(N,tt,H),qt=new Jm(N,tt,H),H.programs=nt.programs,v.capabilities=rt,v.extensions=tt,v.properties=Q,v.renderLists=ct,v.shadowMap=Nt,v.state=it,v.info=H}G();const xt=new Ug(v,N);this.xr=xt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(P){P!==void 0&&(R=P,this.setSize(w,I,!1))},this.getSize=function(P){return P.set(w,I)},this.setSize=function(P,Y,st=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=P,I=Y,e.width=Math.floor(P*R),e.height=Math.floor(Y*R),st===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(w*R,I*R).floor()},this.setDrawingBufferSize=function(P,Y,st){w=P,I=Y,R=st,e.width=Math.floor(P*st),e.height=Math.floor(Y*st),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,Y,st,ot){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,Y,st,ot),it.viewport(L.copy(k).multiplyScalar(R).round())},this.getScissor=function(P){return P.copy(J)},this.setScissor=function(P,Y,st,ot){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,Y,st,ot),it.scissor(F.copy(J).multiplyScalar(R).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(P){it.setScissorTest(lt=P)},this.setOpaqueSort=function(P){V=P},this.setTransparentSort=function(P){q=P},this.getClearColor=function(P){return P.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,st=!0){let ot=0;if(P){let $=!1;if(U!==null){const vt=U.texture.format;$=vt===Ba||vt===Oa||vt===Fa}if($){const vt=U.texture.type,Ct=vt===xn||vt===Si||vt===bs||vt===ws||vt===Da||vt===Ua,Ot=Bt.getClearColor(),It=Bt.getClearAlpha(),Wt=Ot.r,Yt=Ot.g,Vt=Ot.b;Ct?(p[0]=Wt,p[1]=Yt,p[2]=Vt,p[3]=It,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=Wt,_[1]=Yt,_[2]=Vt,_[3]=It,N.clearBufferiv(N.COLOR,0,_))}else ot|=N.COLOR_BUFFER_BIT}Y&&(ot|=N.DEPTH_BUFFER_BIT),st&&(ot|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Bt.dispose(),ct.dispose(),Dt.dispose(),Q.dispose(),Tt.dispose(),Et.dispose(),W.dispose(),Rt.dispose(),Zt.dispose(),nt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",hn),xt.removeEventListener("sessionend",Qa),ii.stop()};function bt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=H.autoReset,Y=Nt.enabled,st=Nt.autoUpdate,ot=Nt.needsUpdate,$=Nt.type;G(),H.autoReset=P,Nt.enabled=Y,Nt.autoUpdate=st,Nt.needsUpdate=ot,Nt.type=$}function _t(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ut(P){const Y=P.target;Y.removeEventListener("dispose",ut),zt(Y)}function zt(P){$t(P),Q.remove(P)}function $t(P){const Y=Q.get(P).programs;Y!==void 0&&(Y.forEach(function(st){nt.releaseProgram(st)}),P.isShaderMaterial&&nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,st,ot,$,vt){Y===null&&(Y=Z);const Ct=$.isMesh&&$.matrixWorld.determinant()<0,Ot=bh(P,Y,st,ot,$);it.setMaterial(ot,Ct);let It=st.index,Wt=1;if(ot.wireframe===!0){if(It=E.getWireframeAttribute(st),It===void 0)return;Wt=2}const Yt=st.drawRange,Vt=st.attributes.position;let ee=Yt.start*Wt,ce=(Yt.start+Yt.count)*Wt;vt!==null&&(ee=Math.max(ee,vt.start*Wt),ce=Math.min(ce,(vt.start+vt.count)*Wt)),It!==null?(ee=Math.max(ee,0),ce=Math.min(ce,It.count)):Vt!=null&&(ee=Math.max(ee,0),ce=Math.min(ce,Vt.count));const xe=ce-ee;if(xe<0||xe===1/0)return;Rt.setup($,ot,Ot,st,It);let de,he=Pt;if(It!==null&&(de=D.get(It),he=qt,he.setIndex(de)),$.isMesh)ot.wireframe===!0?(it.setLineWidth(ot.wireframeLinewidth*mt()),he.setMode(N.LINES)):he.setMode(N.TRIANGLES);else if($.isLine){let kt=ot.linewidth;kt===void 0&&(kt=1),it.setLineWidth(kt*mt()),$.isLineSegments?he.setMode(N.LINES):$.isLineLoop?he.setMode(N.LINE_LOOP):he.setMode(N.LINE_STRIP)}else $.isPoints?he.setMode(N.POINTS):$.isSprite&&he.setMode(N.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))he.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const kt=$._multiDrawStarts,me=$._multiDrawCounts,ie=$._multiDrawCount,ke=It?D.get(It).bytesPerElement:1,Ti=Q.get(ot).currentProgram.getUniforms();for(let We=0;We<ie;We++)Ti.setValue(N,"_gl_DrawID",We),he.render(kt[We]/ke,me[We])}else if($.isInstancedMesh)he.renderInstances(ee,xe,$.count);else if(st.isInstancedBufferGeometry){const kt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,me=Math.min(st.instanceCount,kt);he.renderInstances(ee,xe,me)}else he.render(ee,xe)};function fe(P,Y,st){P.transparent===!0&&P.side===Me&&P.forceSinglePass===!1?(P.side=Be,P.needsUpdate=!0,Gs(P,Y,st),P.side=Qn,P.needsUpdate=!0,Gs(P,Y,st),P.side=Me):Gs(P,Y,st)}this.compile=function(P,Y,st=null){st===null&&(st=P),m=Dt.get(st),m.init(Y),S.push(m),st.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),P!==st&&P.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const ot=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const vt=$.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){const Ot=vt[Ct];fe(Ot,st,$),ot.add(Ot)}else fe(vt,st,$),ot.add(vt)}),m=S.pop(),ot},this.compileAsync=function(P,Y,st=null){const ot=this.compile(P,Y,st);return new Promise($=>{function vt(){if(ot.forEach(function(Ct){Q.get(Ct).currentProgram.isReady()&&ot.delete(Ct)}),ot.size===0){$(P);return}setTimeout(vt,10)}tt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ae=null;function yn(P){ae&&ae(P)}function hn(){ii.stop()}function Qa(){ii.start()}const ii=new sh;ii.setAnimationLoop(yn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(P){ae=P,xt.setAnimationLoop(P),P===null?ii.stop():ii.start()},xt.addEventListener("sessionstart",hn),xt.addEventListener("sessionend",Qa),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(Y),Y=xt.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,Y,U),m=Dt.get(P,S.length),m.init(Y),S.push(m),j.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Mt.setFromProjectionMatrix(j,vn,Y.reversedDepth),K=this.localClippingEnabled,pt=St.init(this.clippingPlanes,K),g=ct.get(P,y.length),g.init(),y.push(g),xt.enabled===!0&&xt.isPresenting===!0){const vt=v.xr.getDepthSensingMesh();vt!==null&&kr(vt,Y,-1/0,v.sortObjects)}kr(P,Y,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(V,q),ht=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ht&&Bt.addToRenderList(g,P),this.info.render.frame++,pt===!0&&St.beginShadows();const st=m.state.shadowsArray;Nt.render(st,P,Y),pt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=g.opaque,$=g.transmissive;if(m.setupLights(),Y.isArrayCamera){const vt=Y.cameras;if($.length>0)for(let Ct=0,Ot=vt.length;Ct<Ot;Ct++){const It=vt[Ct];ec(ot,$,P,It)}ht&&Bt.render(P);for(let Ct=0,Ot=vt.length;Ct<Ot;Ct++){const It=vt[Ct];tc(g,P,It,It.viewport)}}else $.length>0&&ec(ot,$,P,Y),ht&&Bt.render(P),tc(g,P,Y);U!==null&&T===0&&(at.updateMultisampleRenderTarget(U),at.updateRenderTargetMipmap(U)),P.isScene===!0&&P.onAfterRender(v,P,Y),Rt.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(m=S[S.length-1],pt===!0&&St.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function kr(P,Y,st,ot){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)st=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Mt.intersectsSprite(P)){ot&&X.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);const Ct=W.update(P),Ot=P.material;Ot.visible&&g.push(P,Ct,Ot,st,X.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Mt.intersectsObject(P))){const Ct=W.update(P),Ot=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),X.copy(P.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),X.copy(Ct.boundingSphere.center)),X.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray(Ot)){const It=Ct.groups;for(let Wt=0,Yt=It.length;Wt<Yt;Wt++){const Vt=It[Wt],ee=Ot[Vt.materialIndex];ee&&ee.visible&&g.push(P,Ct,ee,st,X.z,Vt)}}else Ot.visible&&g.push(P,Ct,Ot,st,X.z,null)}}const vt=P.children;for(let Ct=0,Ot=vt.length;Ct<Ot;Ct++)kr(vt[Ct],Y,st,ot)}function tc(P,Y,st,ot){const $=P.opaque,vt=P.transmissive,Ct=P.transparent;m.setupLightsView(st),pt===!0&&St.setGlobalState(v.clippingPlanes,st),ot&&it.viewport(L.copy(ot)),$.length>0&&Vs($,Y,st),vt.length>0&&Vs(vt,Y,st),Ct.length>0&&Vs(Ct,Y,st),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function ec(P,Y,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ot.id]===void 0&&(m.state.transmissionRenderTarget[ot.id]=new yi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Fs:xn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const vt=m.state.transmissionRenderTarget[ot.id],Ct=ot.viewport||L;vt.setSize(Ct.z*v.transmissionResolutionScale,Ct.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),It=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(vt),v.getClearColor(O),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),ht&&Bt.render(st);const Yt=v.toneMapping;v.toneMapping=Jn;const Vt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),m.setupLightsView(ot),pt===!0&&St.setGlobalState(v.clippingPlanes,ot),Vs(P,st,ot),at.updateMultisampleRenderTarget(vt),at.updateRenderTargetMipmap(vt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ce=0,xe=Y.length;ce<xe;ce++){const de=Y[ce],he=de.object,kt=de.geometry,me=de.material,ie=de.group;if(me.side===Me&&he.layers.test(ot.layers)){const ke=me.side;me.side=Be,me.needsUpdate=!0,nc(he,st,ot,kt,me,ie),me.side=ke,me.needsUpdate=!0,ee=!0}}ee===!0&&(at.updateMultisampleRenderTarget(vt),at.updateRenderTargetMipmap(vt))}v.setRenderTarget(Ot,It,Wt),v.setClearColor(O,z),Vt!==void 0&&(ot.viewport=Vt),v.toneMapping=Yt}function Vs(P,Y,st){const ot=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,vt=P.length;$<vt;$++){const Ct=P[$],Ot=Ct.object,It=Ct.geometry,Wt=Ct.group;let Yt=Ct.material;Yt.allowOverride===!0&&ot!==null&&(Yt=ot),Ot.layers.test(st.layers)&&nc(Ot,Y,st,It,Yt,Wt)}}function nc(P,Y,st,ot,$,vt){P.onBeforeRender(v,Y,st,ot,$,vt),P.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(v,Y,st,ot,P,vt),$.transparent===!0&&$.side===Me&&$.forceSinglePass===!1?($.side=Be,$.needsUpdate=!0,v.renderBufferDirect(st,Y,ot,$,P,vt),$.side=Qn,$.needsUpdate=!0,v.renderBufferDirect(st,Y,ot,$,P,vt),$.side=Me):v.renderBufferDirect(st,Y,ot,$,P,vt),P.onAfterRender(v,Y,st,ot,$,vt)}function Gs(P,Y,st){Y.isScene!==!0&&(Y=Z);const ot=Q.get(P),$=m.state.lights,vt=m.state.shadowsArray,Ct=$.state.version,Ot=nt.getParameters(P,$.state,vt,Y,st),It=nt.getProgramCacheKey(Ot);let Wt=ot.programs;ot.environment=P.isMeshStandardMaterial?Y.environment:null,ot.fog=Y.fog,ot.envMap=(P.isMeshStandardMaterial?Et:Tt).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",ut),Wt=new Map,ot.programs=Wt);let Yt=Wt.get(It);if(Yt!==void 0){if(ot.currentProgram===Yt&&ot.lightsStateVersion===Ct)return sc(P,Ot),Yt}else Ot.uniforms=nt.getUniforms(P),P.onBeforeCompile(Ot,v),Yt=nt.acquireProgram(Ot,It),Wt.set(It,Yt),ot.uniforms=Ot.uniforms;const Vt=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=St.uniform),sc(P,Ot),ot.needsLights=Th(P),ot.lightsStateVersion=Ct,ot.needsLights&&(Vt.ambientLightColor.value=$.state.ambient,Vt.lightProbe.value=$.state.probe,Vt.directionalLights.value=$.state.directional,Vt.directionalLightShadows.value=$.state.directionalShadow,Vt.spotLights.value=$.state.spot,Vt.spotLightShadows.value=$.state.spotShadow,Vt.rectAreaLights.value=$.state.rectArea,Vt.ltc_1.value=$.state.rectAreaLTC1,Vt.ltc_2.value=$.state.rectAreaLTC2,Vt.pointLights.value=$.state.point,Vt.pointLightShadows.value=$.state.pointShadow,Vt.hemisphereLights.value=$.state.hemi,Vt.directionalShadowMap.value=$.state.directionalShadowMap,Vt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Vt.spotShadowMap.value=$.state.spotShadowMap,Vt.spotLightMatrix.value=$.state.spotLightMatrix,Vt.spotLightMap.value=$.state.spotLightMap,Vt.pointShadowMap.value=$.state.pointShadowMap,Vt.pointShadowMatrix.value=$.state.pointShadowMatrix),ot.currentProgram=Yt,ot.uniformsList=null,Yt}function ic(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=br.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function sc(P,Y){const st=Q.get(P);st.outputColorSpace=Y.outputColorSpace,st.batching=Y.batching,st.batchingColor=Y.batchingColor,st.instancing=Y.instancing,st.instancingColor=Y.instancingColor,st.instancingMorph=Y.instancingMorph,st.skinning=Y.skinning,st.morphTargets=Y.morphTargets,st.morphNormals=Y.morphNormals,st.morphColors=Y.morphColors,st.morphTargetsCount=Y.morphTargetsCount,st.numClippingPlanes=Y.numClippingPlanes,st.numIntersection=Y.numClipIntersection,st.vertexAlphas=Y.vertexAlphas,st.vertexTangents=Y.vertexTangents,st.toneMapping=Y.toneMapping}function bh(P,Y,st,ot,$){Y.isScene!==!0&&(Y=Z),at.resetTextureUnits();const vt=Y.fog,Ct=ot.isMeshStandardMaterial?Y.environment:null,Ot=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Zi,It=(ot.isMeshStandardMaterial?Et:Tt).get(ot.envMap||Ct),Wt=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Yt=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Vt=!!st.morphAttributes.position,ee=!!st.morphAttributes.normal,ce=!!st.morphAttributes.color;let xe=Jn;ot.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(xe=v.toneMapping);const de=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,he=de!==void 0?de.length:0,kt=Q.get(ot),me=m.state.lights;if(pt===!0&&(K===!0||P!==x)){const De=P===x&&ot.id===M;St.setState(ot,P,De)}let ie=!1;ot.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==me.state.version||kt.outputColorSpace!==Ot||$.isBatchedMesh&&kt.batching===!1||!$.isBatchedMesh&&kt.batching===!0||$.isBatchedMesh&&kt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&kt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&kt.instancing===!1||!$.isInstancedMesh&&kt.instancing===!0||$.isSkinnedMesh&&kt.skinning===!1||!$.isSkinnedMesh&&kt.skinning===!0||$.isInstancedMesh&&kt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&kt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&kt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&kt.instancingMorph===!1&&$.morphTexture!==null||kt.envMap!==It||ot.fog===!0&&kt.fog!==vt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==St.numPlanes||kt.numIntersection!==St.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Yt||kt.morphTargets!==Vt||kt.morphNormals!==ee||kt.morphColors!==ce||kt.toneMapping!==xe||kt.morphTargetsCount!==he)&&(ie=!0):(ie=!0,kt.__version=ot.version);let ke=kt.currentProgram;ie===!0&&(ke=Gs(ot,Y,$));let Ti=!1,We=!1,ss=!1;const ge=ke.getUniforms(),Ke=kt.uniforms;if(it.useProgram(ke.program)&&(Ti=!0,We=!0,ss=!0),ot.id!==M&&(M=ot.id,We=!0),Ti||x!==P){it.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ge.setValue(N,"projectionMatrix",P.projectionMatrix),ge.setValue(N,"viewMatrix",P.matrixWorldInverse);const ze=ge.map.cameraPosition;ze!==void 0&&ze.setValue(N,yt.setFromMatrixPosition(P.matrixWorld)),rt.logarithmicDepthBuffer&&ge.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ge.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,We=!0,ss=!0)}if($.isSkinnedMesh){ge.setOptional(N,$,"bindMatrix"),ge.setOptional(N,$,"bindMatrixInverse");const De=$.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ge.setValue(N,"boneTexture",De.boneTexture,at))}$.isBatchedMesh&&(ge.setOptional(N,$,"batchingTexture"),ge.setValue(N,"batchingTexture",$._matricesTexture,at),ge.setOptional(N,$,"batchingIdTexture"),ge.setValue(N,"batchingIdTexture",$._indirectTexture,at),ge.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&ge.setValue(N,"batchingColorTexture",$._colorsTexture,at));const $e=st.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&gt.update($,st,ke),(We||kt.receiveShadow!==$.receiveShadow)&&(kt.receiveShadow=$.receiveShadow,ge.setValue(N,"receiveShadow",$.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Ke.envMap.value=It,Ke.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Y.environment!==null&&(Ke.envMapIntensity.value=Y.environmentIntensity),We&&(ge.setValue(N,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&wh(Ke,ss),vt&&ot.fog===!0&&ft.refreshFogUniforms(Ke,vt),ft.refreshMaterialUniforms(Ke,ot,R,I,m.state.transmissionRenderTarget[P.id]),br.upload(N,ic(kt),Ke,at)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(br.upload(N,ic(kt),Ke,at),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ge.setValue(N,"center",$.center),ge.setValue(N,"modelViewMatrix",$.modelViewMatrix),ge.setValue(N,"normalMatrix",$.normalMatrix),ge.setValue(N,"modelMatrix",$.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const De=ot.uniformsGroups;for(let ze=0,Wr=De.length;ze<Wr;ze++){const si=De[ze];Zt.update(si,ke),Zt.bind(si,ke)}}return ke}function wh(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Th(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,Y,st){const ot=Q.get(P);ot.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Q.get(P.texture).__webglTexture=Y,Q.get(P.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:st,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){const st=Q.get(P);st.__webglFramebuffer=Y,st.__useDefaultFramebuffer=Y===void 0};const Ah=N.createFramebuffer();this.setRenderTarget=function(P,Y=0,st=0){U=P,b=Y,T=st;let ot=!0,$=null,vt=!1,Ct=!1;if(P){const It=Q.get(P);if(It.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(N.FRAMEBUFFER,null),ot=!1;else if(It.__webglFramebuffer===void 0)at.setupRenderTarget(P);else if(It.__hasExternalTextures)at.rebindTextures(P,Q.get(P.texture).__webglTexture,Q.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Vt=P.depthTexture;if(It.__boundDepthTexture!==Vt){if(Vt!==null&&Q.has(Vt)&&(P.width!==Vt.image.width||P.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(P)}}const Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);const Yt=Q.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[Y])?$=Yt[Y][st]:$=Yt[Y],vt=!0):P.samples>0&&at.useMultisampledRTT(P)===!1?$=Q.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?$=Yt[st]:$=Yt,L.copy(P.viewport),F.copy(P.scissor),C=P.scissorTest}else L.copy(k).multiplyScalar(R).floor(),F.copy(J).multiplyScalar(R).floor(),C=lt;if(st!==0&&($=Ah),it.bindFramebuffer(N.FRAMEBUFFER,$)&&ot&&it.drawBuffers(P,$),it.viewport(L),it.scissor(F),it.setScissorTest(C),vt){const It=Q.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,It.__webglTexture,st)}else if(Ct){const It=Y;for(let Wt=0;Wt<P.textures.length;Wt++){const Yt=Q.get(P.textures[Wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,st,It)}}else if(P!==null&&st!==0){const It=Q.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,It.__webglTexture,st)}M=-1},this.readRenderTargetPixels=function(P,Y,st,ot,$,vt,Ct,Ot=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){it.bindFramebuffer(N.FRAMEBUFFER,It);try{const Wt=P.textures[Ot],Yt=Wt.format,Vt=Wt.type;if(!rt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-ot&&st>=0&&st<=P.height-$&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(Y,st,ot,$,Ht.convert(Yt),Ht.convert(Vt),vt))}finally{const Wt=U!==null?Q.get(U).__webglFramebuffer:null;it.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,Y,st,ot,$,vt,Ct,Ot=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It)if(Y>=0&&Y<=P.width-ot&&st>=0&&st<=P.height-$){it.bindFramebuffer(N.FRAMEBUFFER,It);const Wt=P.textures[Ot],Yt=Wt.format,Vt=Wt.type;if(!rt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(Y,st,ot,$,Ht.convert(Yt),Ht.convert(Vt),0);const ce=U!==null?Q.get(U).__webglFramebuffer:null;it.bindFramebuffer(N.FRAMEBUFFER,ce);const xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Du(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.deleteBuffer(ee),N.deleteSync(xe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,st=0){const ot=Math.pow(2,-st),$=Math.floor(P.image.width*ot),vt=Math.floor(P.image.height*ot),Ct=Y!==null?Y.x:0,Ot=Y!==null?Y.y:0;at.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,st,0,0,Ct,Ot,$,vt),it.unbindTexture()};const Rh=N.createFramebuffer(),Ch=N.createFramebuffer();this.copyTextureToTexture=function(P,Y,st=null,ot=null,$=0,vt=null){vt===null&&($!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=$,$=0):vt=0);let Ct,Ot,It,Wt,Yt,Vt,ee,ce,xe;const de=P.isCompressedTexture?P.mipmaps[vt]:P.image;if(st!==null)Ct=st.max.x-st.min.x,Ot=st.max.y-st.min.y,It=st.isBox3?st.max.z-st.min.z:1,Wt=st.min.x,Yt=st.min.y,Vt=st.isBox3?st.min.z:0;else{const $e=Math.pow(2,-$);Ct=Math.floor(de.width*$e),Ot=Math.floor(de.height*$e),P.isDataArrayTexture?It=de.depth:P.isData3DTexture?It=Math.floor(de.depth*$e):It=1,Wt=0,Yt=0,Vt=0}ot!==null?(ee=ot.x,ce=ot.y,xe=ot.z):(ee=0,ce=0,xe=0);const he=Ht.convert(Y.format),kt=Ht.convert(Y.type);let me;Y.isData3DTexture?(at.setTexture3D(Y,0),me=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(at.setTexture2DArray(Y,0),me=N.TEXTURE_2D_ARRAY):(at.setTexture2D(Y,0),me=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);const ie=N.getParameter(N.UNPACK_ROW_LENGTH),ke=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ti=N.getParameter(N.UNPACK_SKIP_PIXELS),We=N.getParameter(N.UNPACK_SKIP_ROWS),ss=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,de.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vt);const ge=P.isDataArrayTexture||P.isData3DTexture,Ke=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){const $e=Q.get(P),De=Q.get(Y),ze=Q.get($e.__renderTarget),Wr=Q.get(De.__renderTarget);it.bindFramebuffer(N.READ_FRAMEBUFFER,ze.__webglFramebuffer),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let si=0;si<It;si++)ge&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Q.get(P).__webglTexture,$,Vt+si),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Q.get(Y).__webglTexture,vt,xe+si)),N.blitFramebuffer(Wt,Yt,Ct,Ot,ee,ce,Ct,Ot,N.DEPTH_BUFFER_BIT,N.NEAREST);it.bindFramebuffer(N.READ_FRAMEBUFFER,null),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||Q.has(P)){const $e=Q.get(P),De=Q.get(Y);it.bindFramebuffer(N.READ_FRAMEBUFFER,Rh),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ch);for(let ze=0;ze<It;ze++)ge?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.__webglTexture,$,Vt+ze):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$e.__webglTexture,$),Ke?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.__webglTexture,vt,xe+ze):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,De.__webglTexture,vt),$!==0?N.blitFramebuffer(Wt,Yt,Ct,Ot,ee,ce,Ct,Ot,N.COLOR_BUFFER_BIT,N.NEAREST):Ke?N.copyTexSubImage3D(me,vt,ee,ce,xe+ze,Wt,Yt,Ct,Ot):N.copyTexSubImage2D(me,vt,ee,ce,Wt,Yt,Ct,Ot);it.bindFramebuffer(N.READ_FRAMEBUFFER,null),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ke?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(me,vt,ee,ce,xe,Ct,Ot,It,he,kt,de.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(me,vt,ee,ce,xe,Ct,Ot,It,he,de.data):N.texSubImage3D(me,vt,ee,ce,xe,Ct,Ot,It,he,kt,de):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,ee,ce,Ct,Ot,he,kt,de.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,ee,ce,de.width,de.height,he,de.data):N.texSubImage2D(N.TEXTURE_2D,vt,ee,ce,Ct,Ot,he,kt,de);N.pixelStorei(N.UNPACK_ROW_LENGTH,ie),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ke),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ti),N.pixelStorei(N.UNPACK_SKIP_ROWS,We),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ss),vt===0&&Y.generateMipmaps&&N.generateMipmap(me),it.unbindTexture()},this.initRenderTarget=function(P){Q.get(P).__webglFramebuffer===void 0&&at.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?at.setTextureCube(P,0):P.isData3DTexture?at.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?at.setTexture2DArray(P,0):at.setTexture2D(P,0),it.unbindTexture()},this.resetState=function(){b=0,T=0,U=null,it.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const Ee=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ln=(i,t,e)=>i+(t-i)*e,Aa=i=>Ee(i)**2*(3-2*Ee(i)),Us=Math.PI/180,Za=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function zs(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function To(i,t,e){return(n,s)=>{const r=Ee(n/e+(t-1)/2,0,t-1),o=Ee(s/e+(t-1)/2,0,t-1),a=Math.min(Math.floor(r),t-2),l=Math.min(Math.floor(o),t-2),c=l*t+a,h=r-a,u=o-l;return h+u<=1?i[c]*(1-h-u)+i[c+1]*h+i[c+t]*u:i[c+t+1]*(h+u-1)+i[c+1]*(1-u)+i[c+t]*(1-h)}}const Wi=-25;function zg(i){return i.flatMap(({name:t,p:e,w:n})=>{const s=e.findIndex(([l,c])=>Math.hypot(l-30.3,c+343.6)<.3);if(s===-1)return[];const r=t==="Busento",o=[0];for(let l=1;l<e.length;l++)o.push(o[l-1]+Za(e[l-1],e[l]));const a=[];for(let l=1;l<e.length;l++){const c=o[l]-o[l-1],h=Math.ceil(c/3),u=Array.from({length:h},(f,d)=>(d+1)/h);if(l===1&&u.unshift(0),!r&&l===s+1){for(const f of[Wi+.55,Wi,Wi-.6,Wi-1.6])-f<c&&u.push(-f/c);u.sort((f,d)=>f-d)}for(const f of u){const d=ln(e[l-1][0],e[l][0],f),p=ln(e[l-1][1],e[l][1],f);if(Math.max(Math.abs(d),Math.abs(p))>780)continue;const _=o[s]-ln(o[l-1],o[l],f),g=225.4+(_<0?_*.006-.88*Aa((Wi-_)/.6):r?13.4*(1-Math.exp(-_/174))+_*.004:9*(1-Math.exp(-_/239))+_*.0115),m=n/2+Math.sin(_/25)*.46+Math.sin(_/7)*.22+(_<0?2:0);a.push({x:d,z:p,y:g,half:m,along:_})}}return[a]})}function Hg(i,t,e){if(i.length!==301**2||t.length!==401**2)throw new Error("Dati altimetrici incompleti");const n=Float32Array.from(i,f=>f/10),s=To(Float32Array.from(t,f=>f/10),401,30),r=zg(e);if(r.length!==2)throw new Error("Confluenza mancante");const o=new Float32Array(n.length).fill(1/0),a=new Float32Array(n.length);for(const f of r)for(const{x:d,z:p,y:_,half:g}of f){const m=Math.round(p/5)+150,y=Math.round(d/5)+150;for(let S=Math.max(0,m-6);S<=Math.min(300,m+6);S++)for(let v=Math.max(0,y-6);v<=Math.min(300,y+6);v++){const A=S*301+v,b=Math.hypot(v*5-750-d,S*5-750-p)-g;b>=o[A]||(o[A]=b,a[A]=_)}}for(let f=0;f<n.length;f++){const d=(f%301-150)*5,p=(Math.floor(f/301)-150)*5,_=o[f];if(_<16){const m=a[f]+Ee(_*.52-.52,-2.4,4.2);n[f]=ln(m,n[f],Aa((_-2)/14))}const g=Math.max(Math.abs(d),Math.abs(p));g>685&&(n[f]=ln(n[f],s(d,p),Aa((g-685)/65)))}const l=To(n,301,5),c=(f,d)=>Math.max(Math.abs(f),Math.abs(d))<=750?l(f,d):s(f,d),h=To(a,301,5);return{ground:c,valley:s,water:r,floor:(f,d)=>Math.max(c(f,d),h(f,d))}}const Ao=new Map;function Oe(i){if(typeof document>"u")return null;if(Ao.has(i))return Ao.get(i);const t=zs(84744),e=document.createElement("canvas");e.width=e.height=i==="plaster"?1024:512;const n=e.getContext("2d"),s=(l,c,h,u,f)=>{n.fillStyle=l,n.fillRect(c,h,u,f)};if(s("#faf9f7",0,0,e.width,e.height),i==="stone"){s("#bcb7b1",0,0,512,512);for(let l=0;l<20;l++){const c=l*25.6;for(let h=-t()*40;h<512;){const u=30+t()*53,f=Math.round(204+t()*50);s("rgb("+f+","+(f-3)+","+(f-6)+")",h+.6,c+.7,u-1.2,24.3),s("#ffffff65",h+1,c+1,u-2,1.3),h+=u}}}else if(i==="roof")for(let l=0;l<12;l++)for(let c=0;c<20;c++){const h=c*25.6,u=l*512/12,f=n.createLinearGradient(h,0,h+25.6,0);f.addColorStop(0,"#b99987"),f.addColorStop(.4,"#e1cec1"),f.addColorStop(.6,"#fff9e9"),f.addColorStop(.94,"#d7c1af"),f.addColorStop(1,"#a89284"),n.fillStyle=f,n.fillRect(h,u,26,43),s("rgba(84,46,22,"+t()*.16+")",h,u,26,43),s("#fff5c872",h+3,u+1,19,1.5),s("#7842257a",h+2,u+41,23,2)}else{const l=i==="modern",c=e.width/8;for(let h=0;h<8;h++)for(let u=0;u<8;u++){n.save(),n.translate(u*c,h*c),n.scale(c/128,c/128);const f=l?58:42,d=64-f/2,p=t()<.22,_=l?28:27+h%2*4,g=l?63:68,m=["#4a624f","#486860","#746252","#56544a","#576c59"][Math.floor(t()*5)];if(h%3===0&&(s("#a79a9170",0,6,128,4),s("#ffffff",0,0,128,5)),!l&&t()<.06){n.restore();continue}if(s("#7b695b6b",d-4,_-5,f+10,g+12),s("#fffcf2",d-5,_-6,f+10,g+10),s("#322e2b",d,_,f,g),s(p?m:t()<.5?"#646e75":"#43515b",d+3,_+5,f-6,g-8),s("#2b292a71",d,_,f,6),p||(s("#cdc1ac",63,_+4,2,g-6),s("#c1bbad",d+2,_+24,f-4,2),s("#d5e0e62e",d+5,_+6,f/2-9,15)),!l&&!p&&t()<.83)for(const y of[d-20,d+f+3]){s("#53443b66",y+2,_+3,17,g),s(m,y,_,17,g);for(let S=3;S<g-1;S+=5)s("#282c2d80",y+2,_+S,13,1.3)}if(p)for(let y=5;y<g;y+=6)s("#2e3332",d+2,_+y,f-4,1.4);s("#86797088",d-7,_+g+4,f+14,6),s("#fff9ec",d-6,_+g,f+12,5),l&&h%2===0&&(s("#82878b",9,79,110,24),s("#edecea",7,102,114,9)),n.restore()}}const r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let l=0;l<o.length;l+=4){const c=(t()-.5)*(i==="stone"?39:19);for(let h=0;h<3;h++)o[l+h]+=c}n.putImageData(r,0,0);const a=new ff(e);return a.wrapS=a.wrapT=Rr,a.colorSpace=Ve,a.anisotropy=4,Ao.set(i,a),a}function Gr(i,t){const e=i.getAttribute("position"),n=i.getAttribute("normal"),s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=e.getX(r),a=e.getY(r),l=e.getZ(r),c=Math.abs(n.getY(r))>.65;s[r*2]=(c||Math.abs(n.getX(r))<.7?o:l)/t,s[r*2+1]=(c?l:a)/t}i.setAttribute("uv",new be(s,2))}function Vg(i,t,e){const n=zs(3557),s=[],r=[],o=[],a=[],l=new Ut,c=new we,h=(d,p,_,g,m)=>{s.push(...d,...p,..._,...d,..._,...g),l.setHex(m).multiplyScalar(.92+n()*.16);for(let y=0;y<6;y++)r.push(l.r,l.g,l.b)};for(const d of t)for(const p of[-1,1]){const _=d.at(-1).along===0;let g;for(let m=1;m<d.length-1;m++){const y=d[m],S=d[m-1],v=d[m+1],{x:A,z:b,half:T,y:U,along:M}=y;if(Math.max(Math.abs(A),Math.abs(b))>560)continue;const x=Math.atan2(v.z-S.z,v.x-S.x),L=-Math.sin(x)*p,F=Math.cos(x)*p,C=(I,R)=>[A+L*I,R,b+F*I];if(e(A+L*(T+2.6),b+F*(T+2.6))<U-.1){g=void 0;continue}const O=!_&&p===1&&M>49&&M<400,z=M>24&&M<175;if(O||z){const I=T+(O?3.9:1.55),R=O?U+2.9:U+.85,V=[C(I-.6,U-1),C(I,R),C(I+.85,R),C(I+1,U-.5)];if(g&&Math.abs(g[1][1]-R)<1)for(let q=0;q<3;q++)h(g[q],g[q+1],V[q+1],V[q],q===1?13287848:10853506);g=V}else g=void 0;if(Math.abs(A)>285||b>180)continue;const w=M<200?4:1;for(let I=0;I<w;I++){const R=T+n()*2.5+.2,V=ln(A,v.x,n())+L*R,q=ln(b,v.z,n())+F*R,k=e(V,q);if(k<U-.63)continue;const J=.22+n()**2*.63;c.position.set(V,k-.06,q),c.rotation.set(n()*.6,x+n(),n()*.61),c.scale.set(J*1.17,J*(.5+n()*.52),J*.86),c.updateMatrix(),a.push(c.matrix.clone())}if(!O&&n()<.58||n()<.2){const I=T+3+n()*2.8,R=.55+n()**2*1.35;for(let V=0;V<3;V++){const q=A+I*L+n()*1.9-.95,k=b+I*F+n()*1.9-.95,J=R*(.5+n()*.6);c.position.set(q,e(q,k)+J*.32,k),c.rotation.set(.19*n(),n()*6.28,n()*.55),c.scale.set(R*.77,J,R*.74),c.updateMatrix(),o.push(c.matrix.clone())}}}}const u=new oe;u.setAttribute("position",new Gt(s,3)),u.setAttribute("color",new Gt(r,3)),u.computeVertexNormals(),Gr(u,4.2);const f=new ve(u,new Mn({vertexColors:!0,map:Oe("stone"),side:Me}));f.castShadow=f.receiveShadow=!0,i.add(f);for(const[d,p]of[[o,[7897661,5463858,8878904,6059832]],[a,[9667953,8484971,12496789,12363929,7760993]]]){const _=d===o?new Os(1):new Ya(1),g=new Lr(_,new Mn,d.length);d.forEach((m,y)=>{g.setMatrixAt(y,m),g.setColorAt(y,l.setHex(p[Math.floor(n()*p.length)]))}),g.receiveShadow=g.castShadow=!0,i.add(g)}}function us(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t*.5}function lh(i,t){let e=0;for(const[n,s]of i.ring)e+=t(n,s);return e/Math.max(1,i.ring.length)}function Gg(i,t){const e=Math.max(3,Math.min(42,i.h));return lh(i,t)+e*.83+Math.min(3.2,e*.17)+Math.min(.65,Math.max(.22,e*.04))}function Ra(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return zs(t)}const Ro=()=>({positions:[],colors:[],indices:[],uv:[]});function rn(i,t,e,n,s){const r=i.positions.length/3;i.positions.push(...t,...e,...n);for(let o=0;o<3;o++)i.colors.push(s.r,s.g,s.b);i.indices.push(r,r+1,r+2)}function Ze(i,t,e,n,s,r){rn(i,t,e,s,r),rn(i,e,n,s,r)}function hl(i,t,e,n,s,r){const o=[];for(const[a,l,c]of[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])o.push([t[0]+a*e[0]+l*n[0]+c*s[0],t[1]+a*e[1]+l*n[1]+c*s[1],t[2]+a*e[2]+l*n[2]+c*s[2]]);for(const a of[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]])Ze(i,o[a[0]],o[a[1]],o[a[2]],o[a[3]],r)}function kg(i,t,e,n,s,r,o,a,l,c,h){const u=n[0]-e[0],f=n[1]-e[1],d=Math.hypot(u,f),p=(x,L,F=0)=>[e[0]+u*x+s[0]*F,L,e[1]+f*x+s[1]*F],_=Math.max(1,Math.round(d/(3.25+l()*.8))),g=o-r,m=Math.max(1,Math.round(g/3.5)),y=g/m,S=1-Math.floor(l()*8)/8,v=Math.floor(l()*8)/8;if(d<2.1){Ze(t,p(0,r),p(1,r),p(1,o),p(0,o),a);return}const A=3+Math.floor(l()*4);for(let x=0;x<_;x+=A){const L=Math.min(x+A,_),F=S-m/8,C=S,O=v+x/8,z=v+L/8,w=a.clone().multiplyScalar(.85+l()*.3);Ze(i,p(x/_,r),p(L/_,r),p(L/_,o),p(x/_,o),w);const I=i.colors.length-18;for(const R of[0,1,3])for(let V=0;V<3;V++)i.colors[I+3*R+V]*=.71;if(i.uv.push(O,F,z,F,O,C,z,F,z,C,O,C),x>0&&h){const R=x/_,V=.085/d;Ze(t,p(R-V,r,.08),p(R+V,r,.08),p(R+V,o,.08),p(R-V,o,.08),ms)}}const b=0,T=1;if(Ze(t,p(b,o-.18,.18),p(T,o-.18,.18),p(T,o,.18),p(b,o,.18),pr),Ze(t,p(b,o,0),p(T,o,0),p(T,o,.18),p(b,o,.18),pr),c||d<4.2)return;const U=(Math.floor(l()*_)+.5)/_,M=Math.min(.91,d/_*.36)/d;for(let x=0;x<m;x++){const L=r+x*y+y*.14;if(x===0){Ze(t,p(U-M,r,.08),p(U+M,r,.08),p(U+M,L+2.36,.08),p(U-M,L+2.36,.08),Wg);continue}if(!h||l()>.61)continue;const F=l()<.25&&_>2,C=Math.floor(l()*Math.min(_,3));for(let O=C;O<_;O+=F?6:3){const z=(O+.5)/_,w=z-1.08/d,I=z+1.08/d+(F&&O+1<_?1/_:0),R=(q,k,J,lt,Mt,pt)=>Ze(t,p(q,J,Mt),p(k,J,Mt),p(k,lt,Mt),p(q,lt,Mt),pt);Ze(t,p(w,L,.015),p(I,L,.015),p(I,L,.87),p(w,L,.87),pr),R(w,I,L-.14,L,.87,pr),R(w,I,L+.74,L+.82,.87,ms),R(w,I,L+.09,L+.15,.87,ms);const V=Math.ceil((I-w)*d/.36);for(let q=0;q<=V;q++){const k=w+(I-w)*q/V;R(k,k+.05/d,L,L+.78,.87,ms)}}}}const pr=new Ut("#ffe3bf"),ms=new Ut("#393733"),Wg=new Ut("#654434");function Xg(i){const t=new oe;return t.setAttribute("position",new Gt(i.positions,3)),t.setAttribute("color",new Gt(i.colors,3)),i.uv.length&&t.setAttribute("uv",new Gt(i.uv,2)),t.setIndex(i.indices),t.computeVertexNormals(),t}function ul(i,t,e){const n=.09+Ra(i+":roof")()*.05;return Math.min(3.2,e*.17,.35+Math.sqrt(t)*n)}function qg(i,[t,e,n]){const s=new B().fromArray(t).add(new B(...e)).add(new B(...n)).divideScalar(3),r=new B(...e).sub(new B(...t)),o=new B(...n).sub(new B(...t)),a=r.clone().cross(o).length()/(3*Math.max(r.length(),o.length(),r.distanceTo(o)));if(a<.52)return;const l=Math.min(a,.96);r.normalize(),o.addScaledVector(r,-o.dot(r)).normalize(),s.y+=.045;function c(h,u){const f=s.clone().addScaledVector(r,h*l*.72).addScaledVector(o,u*l*.54);return[f.x,f.y,f.z]}Ze(i,c(-1,-1),c(1,-1),c(1,1),c(-1,1),new Ut(4740444))}function Yg(i,t,e){const n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/r)):0;return Math.hypot(i[0]-t[0]-n*o,i[1]-t[1]-s*o)}function hh(i,t){let e=1/0;for(const n of t)for(let s=0;s<n.length;s++)e=Math.min(e,Yg(i,n[s],n[(s+1)%n.length]));return e}function Kg(i){const t=i.map(a=>[a[0],a[1]]);let e=!0;for(;e&&t.length>4;){e=!1;for(let a=0;a<t.length;a++){const l=t[(a+t.length-1)%t.length],c=t[a],h=t[(a+1)%t.length],u=c[0]-l[0],f=c[1]-l[1],d=h[0]-c[0],p=h[1]-c[1];if(Math.abs(u*p-f*d)<.015*Math.hypot(u,f)*Math.hypot(d,p)&&u*d+f*p>0){t.splice(a,1),e=!0;break}}}if(t.length!==4)return null;const n=t.map((a,l)=>[t[(l+1)%4][0]-a[0],t[(l+1)%4][1]-a[1]]),s=n.map(([a,l])=>Math.hypot(a,l)),r=Math.abs(n[0][0]*n[1][0]+n[0][1]*n[1][1])/(s[0]*s[1])<.08,o=Math.abs(s[0]-s[2])/Math.max(s[0],s[2])<.08&&Math.abs(s[1]-s[3])/Math.max(s[1],s[3])<.08;return r&&o?t:null}function $g(i,t,e,n,s){const o=t.map((A,b)=>[t[(b+1)%4][0]-A[0],t[(b+1)%4][1]-A[1]]).map(([A,b])=>Math.hypot(A,b));let a=t[0],l=t[1],c=t[2],h=t[3],u=o[0],f=o[1];o[1]>o[0]&&(a=t[1],l=t[2],c=t[3],h=t[0],u=o[1],f=o[0]);const d=(l[0]-a[0])/u,p=(l[1]-a[1])/u,_=[(a[0]+l[0]+c[0]+h[0])/4,(a[1]+l[1]+c[1]+h[1])/4],g=Math.min(f*.42,u*.22),m=[_[0]-d*(u/2-g),_[1]-p*(u/2-g)],y=[_[0]+d*(u/2-g),_[1]+p*(u/2-g)],S=A=>[A[0],e,A[1]],v=A=>[A[0],e+n,A[1]];return Ze(i,S(a),S(l),v(y),v(m),s),Ze(i,S(h),S(c),v(y),v(m),s),rn(i,S(a),S(h),v(m),s),rn(i,S(l),v(y),S(c),s),{anchor:[_[0],e+n,_[1]],panel:[S(a),S(l),v(m)]}}function Jg(i,t,e,n=!1){const s=new Map,r=["#fbecd4","#e0cdb8","#e7c68c","#ffead2","#dda582","#f0c2ae","#f5e3c9","#efe2d1","#cab899","#f6d897","#d6b38d","#c78769","#ded3c6","#ffe9b8"].map(c=>new Ut(c)),o=["#e59b75","#ebb58c","#cd7650","#e5905b","#d78152","#de8b64","#cfa28b","#d98360"].map(c=>new Ut(c)),a=new Ut("#c7a984");for(const c of t){if(c.ring.length<3||Math.abs(us(c.ring))<3||c.h<2)continue;const h=Ra(c.id),u=c.ring,f=Math.floor(u[0][0]/250)+10*Math.floor(u[0][1]/250);s.has(f)||s.set(f,[Ro(),Ro(),Ro()]);const[d,p,_]=s.get(f),g=c.holes??[],y=u.map(([k,J])=>e(k,J)).filter(Number.isFinite);if(!y.length)continue;const S=Math.min(...y),v=lh(c,e),A=S-1.1,b=Math.abs(u[0][0])<(n?195:378)&&Math.abs(u[0][1])<495,T=Math.max(3,Math.min(42,c.h)),U=v+T*(.78+h()*.05),M=r[Math.floor(h()*r.length)].clone().multiplyScalar(.94+h()*.12),x=o[Math.floor(h()*o.length)];for(const[k,J]of[[u,!1],...g.map(lt=>[lt,!0])]){const lt=Math.sign(us(k))||1;for(let Mt=0;Mt<k.length;Mt++){const pt=k[Mt],K=k[(Mt+1)%k.length],j=K[0]-pt[0],yt=K[1]-pt[1],X=Math.hypot(j,yt);if(X<1e-4)continue;const Z=[yt/X*lt,-j/X*lt],ht=J?[-Z[0],-Z[1]]:Z;kg(d,_,pt,K,ht,A,U,M,h,J,b)}}const L=u.map(([k,J])=>new dt(k,J)),F=g.map(k=>k.map(([J,lt])=>new dt(J,lt))),C=[...L,...F.flat()],O=Ie.triangulateShape(L,F),z=U,w=g.length===0?Kg(u):null;let I=null,R=null,V=null;if(w){const k=Math.abs(us(w)),J=ul(c.id,k,T),lt=$g(p,w,z,J,x);I=lt.anchor,V=lt.panel,R=null}else if(O.length===1){const k=O[0].map(Mt=>[C[Mt].x,C[Mt].y]),J=[(k[0][0]+k[1][0]+k[2][0])/3,(k[0][1]+k[1][1]+k[2][1])/3],lt=ul(c.id,Math.abs(us(k)),T);I=[J[0],z+lt,J[1]],rn(p,[k[0][0],z,k[0][1]],[k[1][0],z,k[1][1]],[J[0],z+lt,J[1]],x),rn(p,[k[1][0],z,k[1][1]],[k[2][0],z,k[2][1]],[J[0],z+lt,J[1]],x),rn(p,[k[2][0],z,k[2][1]],[k[0][0],z,k[0][1]],[J[0],z+lt,J[1]],x)}else{const k=new Map;for(const pt of O)for(const[K,j]of[[pt[0],pt[1]],[pt[1],pt[2]],[pt[2],pt[0]]]){const yt=K<j?`${K}:${j}`:`${j}:${K}`,X=k.get(yt);X?X.count++:k.set(yt,{a:Math.min(K,j),b:Math.max(K,j),count:1})}const J=new Map,lt=[];for(const[pt,K]of k){const j=C[K.a],yt=C[K.b],X=[(j.x+yt.x)/2,(j.y+yt.y)/2];let Z=0;if(K.count===2){const ht=hh(X,[u,...g]);Z=Math.min(3.2,T*.17,ht*(.3+Ra(c.id+":edge:"+pt)()*.12)),lt.push({rise:Z,point:[X[0],z+Z,X[1]]})}J.set(pt,[X[0],z+Z,X[1]])}lt.sort((pt,K)=>K.rise-pt.rise),I=lt[0]?.point??null,R=lt[1]?.point??null;let Mt=0;for(const pt of O){const K=C[pt[0]],j=C[pt[1]],yt=C[pt[2]],X=[[K.x,K.y],[j.x,j.y],[yt.x,yt.y]],ht=[[pt[0],pt[1]],[pt[1],pt[2]],[pt[2],pt[0]]].map(([it,H])=>it<H?`${it}:${H}`:`${H}:${it}`).map(it=>J.get(it)),mt=X.map(it=>[it[0],z,it[1]]),[N,et,tt]=ht;rn(p,mt[0],N,tt,x),rn(p,N,mt[1],et,x),rn(p,tt,et,mt[2],x),rn(p,N,et,tt,x);const rt=Math.abs((et[0]-N[0])*(tt[2]-N[2])-(et[2]-N[2])*(tt[0]-N[0]))*.5;rt>Mt&&Math.min(N[1],et[1],tt[1])>z+.04&&(Mt=rt,V=[N,et,tt])}}const q=Math.abs(us(u));if(I&&h()<.42&&q>28){const k=Math.min(.65,Math.max(.22,T*.04));hl(_,[I[0],I[1]+k/2,I[2]],[.19,0,0],[0,k/2,0],[0,0,.19],a)}if(V&&h()<.3&&q>75&&qg(_,V),R&&h()<.16&&q>90){const k=Math.min(.5,Math.max(.22,T*.015));hl(_,[R[0],R[1]+k/2,R[2]],[.035,0,0],[0,k/2,0],[0,0,.035],ms)}}const l=[Oe("plaster"),Oe("roof"),null].map(c=>new Mn({vertexColors:!0,side:Me,map:c}));for(const c of s.values())for(const[h,u]of c.entries()){if(!u.indices.length)continue;const f=Xg(u);h===1&&Gr(f,4.8);const d=new ve(f,l[h]);d.name=["Facciate","Tetti","Dettagli"][h],d.castShadow=h!==2,d.receiveShadow=!0,i.add(d)}}const Zg=()=>({positions:[],colors:[],indices:[]});function on(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function Dn(i,t,e){const n=on(i,t[0],e),s=on(i,t[1],e),r=on(i,t[2],e),o=on(i,t[3],e);i.indices.push(n,s,o,s,r,o)}function He(i,t,e,n,s,r){const o=new B(...t),l=new B(...e).sub(o),c=l.length();if(c<.001)return;l.normalize();let h=new B(-l.z,0,l.x);h.lengthSq()<1e-8&&h.set(0,0,1),h.normalize();const u=h.clone().cross(l).normalize(),f=o.addScaledVector(l,c*.5),d=l.multiplyScalar(c*.5),p=u.multiplyScalar(s*.5),_=h.multiplyScalar(n*.5),g=[];for(const[y,S,v]of[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])g.push([f.x+y*d.x+S*p.x+v*_.x,f.y+y*d.y+S*p.y+v*_.y,f.z+y*d.z+S*p.z+v*_.z]);const m=i.positions.length/3;for(const y of g)on(i,y,r);for(const y of[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){const[S,v,A,b]=y.map(T=>m+T);i.indices.push(S,v,b,v,A,b)}}function jg(i){const t=new oe;return t.setAttribute("position",new Gt(i.positions,3)),t.setAttribute("color",new Gt(i.colors,3)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function ys(i){const t=[0];for(let n=1;n<i.length;n++)t.push(t[n-1]+Za(i[n-1],i[n]));const e=t.at(-1)??0;return{length:e,at(n,s=0){n=Math.max(0,Math.min(e,n));let r=1;for(;r<t.length-1&&t[r]<n;)r++;const o=Math.max(1,r),a=i[o-1],l=i[o],c=Math.max(.001,t[o]-t[o-1]),h=(n-t[o-1])/c,u=(l[0]-a[0])/c,f=(l[1]-a[1])/c;return{x:a[0]+(l[0]-a[0])*h-f*s,z:a[1]+(l[1]-a[1])*h+u*s,tx:u,tz:f}}}}function uh(i,t,e,n=0){const s=Array.from({length:21},(l,c)=>c/20-.5),r=l=>Math.max(...s.map(c=>{const h=i.at(l,c*n);return t(h.x,h.z)})),o=r(0)+.3,a=r(i.length)+.3;return l=>Math.max(o+(a-o)*l/i.length,r(l)+.3)}function Kt(i,t,e,n){const s=i.at(t,e);return[s.x,n,s.z]}function fh(i,t,e,n,s,r,o=.68){const a=uh(t,e,n,s),l=Math.ceil(t.length/1);for(let c=0;c<l;c++){const h=t.length*c/l,u=t.length*(c+1)/l,f=Kt(t,h,-s/2,a(h)),d=Kt(t,h,s/2,a(h)),p=Kt(t,u,-s/2,a(u)),_=Kt(t,u,s/2,a(u)),g=[f[0],f[1]-o,f[2]],m=[d[0],d[1]-o,d[2]],y=[p[0],p[1]-o,p[2]],S=[_[0],_[1]-o,_[2]];Dn(i,[f,d,_,p],r),Dn(i,[f,p,y,g],r),Dn(i,[_,d,m,S],r),Dn(i,[g,y,S,m],r)}return a}function dh(i,t,e,n,s,r,o,a,l=16){const c=t.at(e),h=[],u=[];let f=0;for(let m=0;m<l;m++){const y=2*Math.PI*m/l,S=Math.cos(y)*r,v=Math.sin(y)*o,A=c.x+c.tx*S-c.tz*v,b=c.z+c.tz*S+c.tx*v,T=n(A,b);h.push([A,T,b]),u.push([A,s,b]),f+=T}f/=l,s=Math.max(s,...h.map(m=>m[1]))+.12;const d=[c.x,f,c.z],p=[c.x,s,c.z],_=a.clone().multiplyScalar(1.055),g=a.clone().multiplyScalar(.9);for(let m=0;m<l;m++){const y=(m+1)%l,S=m%3===0?_:m%4===0?g:a;Dn(i,[h[m],h[y],u[y],u[m]],S);const v=on(i,d,a),A=on(i,h[m],a),b=on(i,h[y],a);i.indices.push(v,A,b);const T=on(i,p,_),U=on(i,u[m],_),M=on(i,u[y],_);i.indices.push(T,M,U)}return s}function Qg(i,t){const e=Math.max(2,Math.ceil(i.length/5)),n=[],s=[];for(let r=0;r<=e;r++){const o=i.at(i.length*r/e,-t);n.push([o.x,o.z]);const a=i.at(i.length*r/e,t);s.push([a.x,a.z])}return[...n,...s.reverse()]}function ph(i,t,e,n,s,r){let o=-1/0;const a=uh(i,t,e,n),l=Math.ceil(i.length/.5);for(let c=0;c<=l;c++)o=Math.max(o,a(i.length*c/l));return{ring:Qg(i,s/2+.65),top:o+r}}function t1(i,t,e,n){const s=ys(t),r=Math.max(4.1,e+1),o=fh(i,s,n,t,r,new Ut("#66584b")),a=new Ut("#b8793c"),l=new Ut("#d09651"),c=new Ut("#795032"),h=new Ut("#645142"),u=new Ut("#3f4444"),f=new Ut("#aaa69a"),d=r/2-.18,p=s.length;for(let S=0;S<p;S+=.72){const v=o(S)+.13;He(i,Kt(s,S,-d,v),Kt(s,S,d,v),.14,.12,h)}for(const S of[-.71,.71])He(i,Kt(s,0,S,o(0)+.23),Kt(s,p,S,o(p)+.23),.12,.22,u);const _=4.5,g=2.2,m=.48,y=3.55;for(const S of[-g,g]){He(i,Kt(s,0,S,o(0)+m),Kt(s,p,S,o(p)+m),.27,.3,c),He(i,Kt(s,0,S,o(0)+y),Kt(s,p,S,o(p)+y),.29,.32,a);for(let v=0;v<p;v+=_){const A=Math.min(p,v+_),b=o(v),T=o(A);He(i,Kt(s,v,S,b+m),Kt(s,v,S,b+y),.23,.28,l),He(i,Kt(s,v,S,b+m),Kt(s,A,S,T+y),.17,.23,a),He(i,Kt(s,v,S,b+y),Kt(s,A,S,T+m),.16,.22,c),He(i,Kt(s,v,-g,b+.1),Kt(s,v,g,b+.1),.15,.16,c)}}He(i,Kt(s,p,-g,o(p)+m),Kt(s,p,-g,o(p)+y),.23,.28,l),He(i,Kt(s,p,g,o(p)+m),Kt(s,p,g,o(p)+y),.23,.28,l);for(const S of[s.length/3,2*s.length/3]){const v=o(S)-.58;dh(i,s,S,n,v,3,2.25,f,20),He(i,Kt(s,S,-2.35,v+.03),Kt(s,S,2.35,v+.03),4.8,.32,new Ut("#969187"))}return ph(s,n,t,r,r,y+.4)}function fl(i,t,e,n,s){const r=ys(t),o=fh(i,r,n,t,e,new Ut("#9c988e")),a=new Ut("#b9b1a2"),l=new Ut("#cec4b3"),c=new Ut("#918a7f"),h=.68,u=e*.48,f=[];for(let d=0;d<=s;d++){const p=r.length*d/s;if(d===0||d===s)f.push(o(p)-.78);else{const _=dh(i,r,p,n,o(p)-1,Math.min(3.1,r.length/s*.13),e*.38+.25,a,18);f.push(_-.82)}}for(let d=0;d<s;d++){const p=r.length*d/s,_=r.length*(d+1)/s,g=Math.ceil((_-p)/1.9),m=f[d],y=f[d+1];let v=Math.min(3.7,(_-p)*.12);for(const T of[.2,.35,.5,.65,.8]){const U=p+(_-p)*T,M=m+(y-m)*T,x=Math.sin(Math.PI*T);v=Math.min(v,(o(U)-1.15-M)/x)}v=Math.max(.35,v);const A=T=>m+(y-m)*(T-p)/(_-p)+v*Math.sin(Math.PI*(T-p)/(_-p)),b=T=>A(T)+1;for(let T=0;T<g;T++){const U=p+(_-p)*T/g,M=p+(_-p)*(T+1)/g;for(const R of[-1,1]){const V=R*u,q=Kt(r,U,V,A(U)),k=Kt(r,M,V,A(M)),J=Kt(r,U,V,b(U)),lt=Kt(r,M,V,b(M)),Mt=Kt(r,U,V,o(U)-h),pt=Kt(r,M,V,o(M)-h);Dn(i,[q,k,lt,J],T%4===0?l:a),o(U)-h>b(U)+.03&&o(M)-h>b(M)+.03&&Dn(i,[J,lt,pt,Mt],T%3===0?c:a)}const x=Kt(r,U,-u,b(U)),L=Kt(r,U,u,b(U)),F=Kt(r,M,-u,b(M)),C=Kt(r,M,u,b(M)),O=Kt(r,U,-u,A(U)),z=Kt(r,U,u,A(U)),w=Kt(r,M,-u,A(M)),I=Kt(r,M,u,A(M));Dn(i,[x,L,C,F],l),Dn(i,[w,I,z,O],c)}}for(const d of[-1,1]){const p=d*(e/2-.22),_=g=>o(g)+.72;He(i,Kt(r,0,p,o(0)+.24),Kt(r,r.length,p,o(r.length)+.24),.45,.42,c),He(i,Kt(r,0,p,_(0)),Kt(r,r.length,p,_(r.length)),.34,.32,l);for(let g=0;g<=r.length;g+=3.8){const m=o(g);He(i,Kt(r,g,p,m+.32),Kt(r,g,p,m+.72),.3,.55,a)}}return ph(r,n,t,e,e,1.35)}function e1(i,t,e,n,s,r,o){const a=e[0],l=e[e.length-1],c=Za(a,l);if(c<3)return;const h=s==="narrow_gauge"||s==="rail",u=(l[0]-a[0])/c,f=(l[1]-a[1])/c,d=(M,x)=>[a[0]+M*u-x*f,a[1]+M*f+x*u];let p=Math.max(o(...a),o(...l))+.35;for(let M=1;M<c;M+=1.8)for(const x of[-1,0,1])p=Math.max(p,o(...d(M,x*n*.5))+.28);const _=Math.max(1,Math.round(c/29)),g=c/_,m=(M,x,L)=>{const[F,C]=d(M,x);return[F,p+L,C]};function y(M,x,L,F,C){const O=new B(...M),z=new B(...x),w=z.clone().sub(O),I=w.length();if(I<.001)return;w.normalize();const R=Math.abs(w.y)>.999?new B(0,0,1):w.clone().cross(new B(0,1,0)).normalize(),V=R.clone().cross(w),q=new Xt().makeBasis(w.multiplyScalar(I),V.multiplyScalar(F),R.multiplyScalar(L));q.setPosition(O.lerp(z,.5)),i.push([q,C])}const S=(M,x,L,F,C,O,z)=>y(m(M,L,F),m(x,L,F),C,O,z),v=(M,x,L,F,C,O,z)=>S(M-O/2,M+O/2,x,(L+F)/2,C,F-L,z),A=10260609,b=12891293,T=5261890,U=8932145;S(0,c,0,-.55,n,1.05,h?T:A),S(0,c,0,0,n-.2,.09,h?6311488:8486521);for(let M=0;M<=_;M++){const x=M*g,L=Math.min(o(...d(x,0)),o(...d(x,-n*.5)),o(...d(x,n*.5)))-p-3;if(v(x,0,L,-.9,n*.87,2,A),v(x,0,-1.7,-.85,n+1,3.3,b),!(M===_||h||g<13))for(const F of[-1,1])for(let C=0;C<12;C++){const O=z=>m(x+g*z/12,F*n*.385,-1.15-3*(2*z/12-1)**2);y(O(C),O(C+1),1.1,.94,b)}}for(const M of[-1,1])if(h)S(0,c,M*.475,.17,.1,.17,3156518),S(0,c,M*n*.47,.49,.11,.15,U);else{const x=M*(n/2-.16),L=n>6?1.18:.43;S(0,c,M*(n-L)/2,.115,L,.23,b),S(0,c,M*n/2,-.55,.25,.49,b);for(const F of[.65,1.21])S(0,c,x,F,.1,.1,T);for(let F=0;F<c;F+=2.2)v(F,x,.2,1.26,.105,.115,T);if(n>7)for(let F=6;F<c-3;F+=20)v(F,x,.18,4.8,.135,.145,T),v(F,x,.19,1.14,.28,.28,T),y(m(F,x,4.74),m(F,x-M*.8,5.15),.13,.14,T),v(F,x-M*.81,4.93,5.19,.51,.5,16245943),v(F,x-M*.81,5.19,5.28,.6,.55,T)}if(h)for(let M=.5;M<c;M+=.9)y(m(M,-.9,.09),m(M,.9,.09),.2,.11,10255711);else if(n>=7)for(let M=2;M<c-3;M+=6)S(M,M+3,0,.056,.14,.026,15194296);for(const M of[-1,1]){const x=M<0?0:c,L=Math.min(28,Math.max(3,(p-(M<0?o(...a):o(...l)))*2.3)),[F,C]=d(x+M*L,0),O=o(F,C)-p;y(m(x,0,-.37),m(x+M*L,0,O-.33),n,.76,h?T:9538434),t.push({ring:[d(x,-n/2),d(x,n/2),d(x+M*L,n/2),d(x+M*L,-n/2)],top:p+Math.max(0,O)})}t.push({ring:[d(0,-n/2-.5),d(0,n/2+.5),d(c,n/2+.5),d(c,-n/2-.5)],top:p+1.28})}function n1(i,t,e){const n=[],s=[],r=Zg();for(const{p:o,w:a,kind:l,id:c}of t)if(!(o.length<2))if(c===112628063){if(ys(o).length<3)continue;s.push(t1(r,o,a,e))}else if(c===36913600){if(ys(o).length<3)continue;s.push(fl(r,o,a,e,4))}else if(c===120661967){if(ys(o).length<3)continue;s.push(fl(r,o,a,e,2))}else e1(n,s,o,a,l,c,e);if(r.indices.length){const o=new ve(jg(r),new Mn({vertexColors:!0,side:Me}));o.castShadow=o.receiveShadow=!0,i.add(o)}if(n.length){const o=new Lr(new pe,new Mn,n.length),a=new Ut;n.forEach(([l,c],h)=>{o.setMatrixAt(h,l),o.setColorAt(h,a.setHex(c))}),o.castShadow=o.receiveShadow=!0,i.add(o)}return s}const i1=()=>({positions:[],colors:[],indices:[],uv:[]});function s1(i){let t=(i^2654435769)>>>0;return()=>(t=Math.imul(t^t>>>16,569420461),t=Math.imul(t^t>>>15,1935289751),t^=t>>>15,(t>>>0)/4294967296)}function r1(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return Math.abs(t)*.5}function gs(i,t,e){const n=i.positions.length/3;return i.positions.push(t[0],t[1],t[2]),i.colors.push(e.r,e.g,e.b),n}function o1(i,t,e){const n=gs(i,t[0],e),s=gs(i,t[1],e),r=gs(i,t[2],e),o=gs(i,t[3],e);i.indices.push(n,s,o,s,r,o)}const dl=["#d8c6a9","#cbb89c","#dfc9ad","#bda88e","#e3d3bb","#c7bfad","#d2ba9f","#c3ada0","#d2b5a8","#d9c7bc","#b7b4ad","#e5dfd1","#c9a981","#d7bd91","#ba9873","#d8c7af","#ded4c3","#b99b80"].map(i=>new Ut(i)),a1=["#89877f","#97948b","#a6a195","#b2ab9e","#817f79","#aaa99f","#c0b9ab"].map(i=>new Ut(i)),c1=["#a8583c","#b96343","#95513b","#c1734d"].map(i=>new Ut(i));function l1(i,t,e,n,s){const r=t.map(([p,_])=>n(p,_));if(r.some(p=>!Number.isFinite(p)))return;const o=Math.max(4,Math.min(38,e)),a=r.reduce((p,_)=>p+_,0)/r.length+o,l=dl[Math.floor(s()*dl.length)].clone().multiplyScalar(.94+s()*.12),c=s()<.16?c1:a1,h=c[Math.floor(s()*c.length)].clone().multiplyScalar(.94+s()*.12),u=Math.min(...r)-1.4;for(let p=0;p<t.length;p++){const _=t[p],g=t[(p+1)%t.length],m=g[0]-_[0],y=g[1]-_[1],S=Math.hypot(m,y);if(S<.2)continue;o1(i,[[_[0],u,_[1]],[g[0],u,g[1]],[g[0],a,g[1]],[_[0],a,_[1]]],l);const v=S>2?Math.max(1,Math.round(S/3.5))/8:0,A=Math.max(1,Math.round((a-u)/3.35))/8;i.uv.push(0,0,v,0,v,A,0,A)}const f=t.map(([p,_])=>new dt(p,_)),d=i.positions.length/3;for(const[p,_]of t)gs(i,[p,a,_],h),i.uv.push(0,0);for(const p of Ie.triangulateShape(f,[]))i.indices.push(d+p[0],d+p[1],d+p[2])}function h1(i){const t=new oe;return t.setAttribute("position",new Gt(i.positions,3)),t.setAttribute("color",new Gt(i.colors,3)),t.setAttribute("uv",new Gt(i.uv,2)),t.setIndex(i.indices),t.computeVertexNormals(),t.computeBoundingSphere(),t}function u1(i,t,e){const n=new Map;for(let r=0;r<t.length;r++){const[o,a]=t[r];if(o.length<3||!Number.isFinite(a)||a<3)continue;const l=o.length>3&&o[0][0]===o.at(-1)[0]&&o[0][1]===o.at(-1)[1]?o.slice(0,-1):o;if(l.length<3||r1(l)<4)continue;const c=l.reduce((d,p)=>d+p[0],0)/l.length,h=l.reduce((d,p)=>d+p[1],0)/l.length;if(Math.hypot(c,h)>3200)continue;const u=`${Math.floor(c/1e3)},${Math.floor(h/1e3)}`;let f=n.get(u);f||n.set(u,f=i1()),l1(f,l,a,e,s1(r+1))}const s=new Mn({vertexColors:!0,map:Oe("modern"),side:Me});for(const r of n.values()){if(!r.indices.length)continue;const o=new ve(h1(r),s);o.castShadow=!1,o.receiveShadow=!0,i.add(o)}}const f1=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),Un=90,Xn=[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]];function wr(i){const t=Ee(i,0,Un);let e=0;for(;e<Xn.length-2&&t>Xn[e+1][0];)e++;const n=Xn[Math.max(e-1,0)],s=Xn[e],r=Xn[e+1],o=Xn[Math.min(e+2,Xn.length-1)],a=r[0]-s[0],l=(t-s[0])/a,c=h=>{const u=e===0?0:a*(r[h]-n[h])/(r[0]-n[0]),f=e===Xn.length-2?0:a*(o[h]-s[h])/(o[0]-s[0]);return ln(s[h],r[h],l*l*(3-2*l))+u*l*(1-l)**2-f*l*l*(1-l)};return{x:c(1),y:c(2),z:c(3),heading:c(4),pitch:c(5)}}function pl(i,t,e,n){let s=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){const[a,l]=e[o],[c,h]=e[r];l>t!=h>t&&i<(c-a)*(t-l)/(h-l)+a&&(s=!s);const u=c-a,f=h-l,d=Ee(((i-a)*u+(t-l)*f)/(u*u+f*f||1));if((i-a-d*u)**2+(t-l-d*f)**2<n**2)return n>0}return s}function d1(i){const t=new Map,e=n=>Math.floor(n/32);for(const n of i){const s=n.ring.map(o=>o[0]),r=n.ring.map(o=>o[1]);for(let o=e(Math.min(...s)-2);o<=e(Math.max(...s)+2);o++)for(let a=e(Math.min(...r)-2);a<=e(Math.max(...r)+2);a++){const l=o+128*a;t.has(l)||t.set(l,[]),t.get(l).push(n)}}return(n,s)=>{let r=-1/0;const o=t.get(e(n)+128*e(s));if(o)for(const{ring:a,top:l,holes:c}of o)l>r&&pl(n,s,a,1.3)&&!c?.some(h=>pl(n,s,h,-1.3))&&(r=l);return r}}class p1{pose=wr(0);speed=0;elapsed=null;completed=!1;warning="";vx=0;vy=0;vz=0;floor;obstacle;constructor(t,e){this.floor=t,this.obstacle=d1(e)}reset(t=0){this.pose=typeof t=="number"?wr(t):{...t};const e=this.pose;e.y=Math.max(e.y,this.floor(e.x,e.z)+3,this.obstacle(e.x,e.z)+2),this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}look(t,e){this.elapsed=null,this.pose.heading+=t,this.pose.pitch=Ee(this.pose.pitch+e,-88,75)}step(t,e){if(this.warning="",this.completed=!1,(e.forward||e.right||e.climb||e.turn||e.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(Un,this.elapsed+t);const u=wr(this.elapsed);u.y=Math.max(u.y,this.floor(u.x,u.z)+3,this.obstacle(u.x,u.z)+2),this.speed=Math.hypot(u.x-this.pose.x,u.z-this.pose.z,u.y-this.pose.y)/t,this.pose=u,this.elapsed>=Un&&(this.completed=!0,this.elapsed=null);return}this.look(e.turn*t*78,e.tilt*t*57);const n=this.pose,s=n.heading*Us,r=(e.boost?35:18)/Math.max(1,Math.hypot(e.forward,e.right)),o=r*(e.forward*Math.sin(s)+e.right*Math.cos(s)),a=r*(-e.forward*Math.cos(s)+e.right*Math.sin(s)),l=1-Math.exp(-t*5.6);this.vx=ln(this.vx,o,l),this.vz=ln(this.vz,a,l),this.vy=ln(this.vy,e.climb*(e.boost?21:11),l);const c=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),h=t/c;for(let u=0;u<c;u++){let f=n.x+this.vx*h,d=n.z+this.vz*h;Math.abs(f)>500&&(this.warning="Limite dell’area di volo",this.vx=0),Math.abs(d)>500&&(this.warning="Limite dell’area di volo",this.vz=0),f=Ee(f,-500,500),d=Ee(d,-500,500);const p=(m,y)=>this.obstacle(m,y)+1.5<=n.y+.001;p(f,n.z)?n.x=f:(this.vx=0,this.warning="Ostacolo · Prendi quota"),p(n.x,d)?n.z=d:(this.vz=0,this.warning="Ostacolo · Prendi quota");const _=Math.max(this.floor(n.x,n.z)+2.5,this.obstacle(n.x,n.z)+1.5),g=n.y+this.vy*h;n.y=Ee(g,_,550),(g<_||g>550)&&(this.vy=0,e.climb&&(this.warning=g>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function m1(i,t,e){const n=new Set,s=[{x:0,y:0},{x:0,y:0}],r="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let o;window.addEventListener("keydown",h=>{h.altKey||h.ctrlKey||h.metaKey||e()||!r.includes(h.code)||h.code==="Space"&&h.target instanceof HTMLButtonElement||(h.preventDefault(),n.add(h.code))}),window.addEventListener("keyup",h=>n.delete(h.code));const a=[...document.querySelectorAll(".stick")];function l(){n.clear(),o=void 0,a.forEach((h,u)=>{s[u].x=s[u].y=0,h.querySelector(".knob").style.transform="",delete h.dataset.active})}window.addEventListener("blur",l),a.forEach((h,u)=>{const f=h.querySelector(".knob");function d(p){if(h.dataset.active!==String(p.pointerId))return;const _=h.getBoundingClientRect(),g=_.width*.31,m=p.clientX-_.x-_.width*.5,y=p.clientY-_.y-_.height*.5,S=Math.max(g,Math.hypot(m,y));s[u].x=m/S,s[u].y=y/S,f.style.transform="translate("+m*g/S+"px,"+y*g/S+"px)"}h.onpointerdown=p=>{h.dataset.active||e()||(h.dataset.active=String(p.pointerId),h.setPointerCapture(p.pointerId),d(p))},h.onpointermove=d,h.onlostpointercapture=h.onpointercancel=h.onpointerup=p=>{h.dataset.active===String(p.pointerId)&&(delete h.dataset.active,s[u].x=s[u].y=0,f.style.transform="")}}),i.onpointerdown=h=>{o||e()||h.button!==0||(i.setPointerCapture(h.pointerId),o={id:h.pointerId,x:h.clientX,y:h.clientY})},i.onpointermove=h=>{if(e()||!o||o.id!==h.pointerId)return;const u=h.pointerType==="touch"?.21:.145;t.look((h.clientX-o.x)*u,(o.y-h.clientY)*u),o.x=h.clientX,o.y=h.clientY},i.onlostpointercapture=i.onpointerup=i.onpointercancel=h=>{o?.id===h.pointerId&&(o=void 0)},i.addEventListener("wheel",h=>{e()||h.ctrlKey||(h.preventDefault(),t.look(0,-h.deltaY*.052))},{passive:!1});const c=(...h)=>Number(h.some(u=>n.has(u)));return{clear:l,read:()=>e()?f1():{forward:c("KeyW")-c("KeyS")-s[0].y,right:c("KeyD")-c("KeyA")+s[0].x,climb:c("KeyE","Space")-c("KeyQ","KeyC")-s[1].y,turn:c("ArrowRight")-c("ArrowLeft")+s[1].x,tilt:c("ArrowUp")-c("ArrowDown"),boost:!!c("ShiftLeft","ShiftRight")}}}const Ca=[{name:"Confluenza",x:30,z:-344,lift:2,t:0},{name:"Duomo",x:130,z:71,lift:26,t:37},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63}],ja=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16}},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20}},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16}}];function g1(i){const t=ja.find(e=>Math.hypot(i.x-e.x,i.z-e.z)<85);return t?t.name:Math.hypot(i.x-30,i.z+344)<175?"Confluenza":Math.hypot(i.x+77,i.z-346)<174?"Castello":Math.hypot(i.x-130,i.z-71)<125?"Piazza Duomo":"Centro storico"}function _1(i,t,e){const n=document.createElement("canvas");n.width=n.height=2e3;const s=n.getContext("2d");s.fillStyle="#243b41",s.fillRect(0,0,2e3,2e3),s.translate(1e3,1e3),s.scale(1.25,1.25);function r(o){s.beginPath();for(const[a,l]of o)s.lineTo(a,l)}s.fillStyle="#294a44";for(const[o,a]of i.trees)s.beginPath(),s.arc(o,a,10,0,Math.PI*2),s.fill();s.fillStyle="#435660";for(const o of[...t.map(a=>a.ring),...e.map(([a])=>a)])Math.max(Math.abs(o[0][0]),Math.abs(o[0][1]))>850||(r(o),s.fill());s.lineCap="round",s.lineJoin="round";for(const{p:o,w:a}of i.rivers)r(o),s.strokeStyle="#52a7b6",s.lineWidth=a+4,s.stroke();for(const[o,a]of i.roads)r(o),s.strokeStyle=a>=6?"#91a1a1":"#6d8184",s.lineWidth=a*.85+1.15,s.stroke();s.strokeStyle="#ffda65",s.lineWidth=3.6,s.setLineDash([6,9]),s.beginPath();for(let o=0;o<=Un;o++){const a=wr(o);s.lineTo(a.x,a.z)}return s.stroke(),(o,a,l=!1)=>{const c=o.getContext("2d"),h=o.width,u=o.height,f=h/(l?1120:544),d=l?0:Ee(a.x,-480,480),p=l?0:Ee(a.z+24,-480,480);c.save(),c.translate(h/2-d*f,u/2-p*f),c.scale(f,f),c.drawImage(n,-800,-800,1600,1600),l&&(c.lineWidth=2,c.strokeStyle="#a1b5b69a",c.strokeRect(-500,-500,1e3,1e3));for(const[g,{x:m,z:y}]of[...Ca,...ja].entries())if(c.beginPath(),c.arc(m,y,l?10:8,0,Math.PI*2),c.fillStyle="#ffcf54",c.fill(),c.lineWidth=l?4:3,c.strokeStyle="#192e36",c.stroke(),l){const S=["Confluenza","Duomo","Castello","San Domenico","San Francesco","Rendano"][g],v=m+[0,0,0,-28,28,0][g],A=y+[-36,-24,-24,36,64,-24][g];c.font="800 38px Manrope",c.textAlign="center",g===3&&(c.textAlign="right"),g===4&&(c.textAlign="left"),c.strokeStyle="#16252f",c.lineWidth=8,c.strokeText(S,v,A),c.fillStyle="#fff",c.fillText(S,v,A)}c.translate(a.x,a.z),c.rotate(a.heading*Us);const _=c.createRadialGradient(0,0,1,0,0,112);_.addColorStop(0,"#ffdc76a6"),_.addColorStop(1,"#ffdc7600"),c.fillStyle=_,c.beginPath(),c.moveTo(0,0),c.arc(0,0,112,-2.16,-.98),c.fill(),c.beginPath(),c.moveTo(0,-24),c.lineTo(17,17),c.lineTo(0,9),c.lineTo(-17,17),c.closePath(),c.fillStyle="#ffcb40",c.strokeStyle="#fff",c.lineWidth=4,c.shadowColor="#12212b",c.shadowBlur=6,c.fill(),c.stroke(),c.restore()}}const ne=i=>document.getElementById(i),Co=i=>'<svg><use href="#i-'+i+'"/></svg>',v1=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0");function Pn(i,t){const e=ne(i);e.textContent!==t&&(e.textContent=t)}function x1(i){const t=(i%360+360)%360,e=["N","NE","E","SE","S","SO","O","NO"],n=ne("compass").getContext("2d");n.clearRect(0,0,720,104),n.textAlign="center",n.font="bold 25px Plex, monospace";for(let s=Math.floor((t-56)/5)*5;s<=t+56;s+=5){const r=360+(s-t)*6.8;n.fillStyle=s%90===0?"#ffda6f":"#fff",s%45===0&&n.fillText(e[(s/45+8)%8],r,27);const o=s%15===0;n.fillRect(r-1,39,o?3:2,o?15:8)}Pn("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const M1=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera","Maiusc"],["Ritorna al punto di partenza","R"],["Mappa e punti di partenza","M"],["Etichette dei luoghi","L"],["Volo guidato","G"],["Pausa","P"]],S1="<p>Muovi la leva sinistra per volare. Con la destra sali, scendi e ruoti. Trascina un dito sul paesaggio per orientare la visuale.</p><p>Rilascia le leve per fermarti in aria. Tocca la mappa per cambiare punto di partenza o la casa per tornare alla confluenza.</p>",y1="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera. Rilascia i comandi per restare in volo stazionario.</p>"+M1.map(([i,t])=>'<div class="line"><span>'+i+"</span><span>"+t.split(" ").map(e=>"<kbd>"+e+"</kbd>").join("")+"</span></div>").join(""),E1=`
  <p>Prima area esplorabile di 1 km² intorno al centro storico di Cosenza. Quote in metri sopra il suolo, edifici e monumenti ricostruiti con altezze stimate.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo riproiettato, ricampionato e adattato agli alvei. Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function b1(i,t,e,n,s){const r=ne("panel"),o=ne("hud"),a=ne("rotate"),l=m1(ne("view"),i,()=>r.open||a.open),c=_1(e,n,s),h=ne("map");let u=!0,f=!1,d=-1/0,p=-1/0,_=null;const g=Ca.map((M,x)=>{const L=document.createElement("button");L.className=x===0?"mark river":"mark",L.innerHTML="<span>"+M.name+"<em></em></span>",L.title="Vai a "+M.name,L.onclick=()=>m(M.t),ne("marks").append(L);const F=new B(M.x,i.floor(M.x,M.z)+M.lift,M.z);return{button:L,distance:L.querySelector("em"),target:F,width:[152,110,239][x],river:x===0}});function m(M=0){l.clear(),_=null,i.reset(M),r.open&&r.close(),p=d=-1/0}function y(){l.clear(),_=null,i.elapsed===null?(m(),i.elapsed=0):i.elapsed=null}function S(){m(),i.elapsed=0,_=[],d=-1/0}function v(){u=!u,ne("pins").setAttribute("aria-pressed",String(u)),ne("marks").hidden=!u}async function A(){document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()}document.addEventListener("fullscreenchange",()=>{ne("full").innerHTML=Co(document.fullscreenElement?"small":"full")}),document.fullscreenEnabled||(ne("full").hidden=!0);function b(M){l.clear(),Pn("title",{pause:"Volo in pausa",help:"Comandi di volo",map:"Punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"}[M]);const L=ne("content");r.classList.toggle("atlas",M==="map"),L.replaceChildren();const F=(C,O,z,w="")=>{const I=document.createElement("button");I.className="link",I.innerHTML=Co(C)+O+"<small>"+w+"</small>",I.onclick=z,L.appendChild(I)};if(M==="pause")F("home","Torna alla partenza",()=>m(),"R"),F("map","Mappa e punti di partenza",()=>b("map"),"M"),F("keys","Comandi di volo",()=>b("help"),"?"),F("speed","Prova prestazioni",S,Un+" s"),F("info","Fonti e crediti",()=>b("info"));else if(M==="results"&&_?.length){_.sort((R,V)=>R-V);const C=_,O=R=>C[Math.ceil(R*C.length)-1],z=R=>R.toFixed(1).replace(".",","),w=ne("view"),I=(R,V)=>'<div class="line"><span>'+R+"</span><strong>"+V+"</strong></div>";L.innerHTML=I("FPS mediani",z(1e3/O(.5)))+I("Tempo per fotogramma · p95",z(O(.95))+" ms")+I("Fotogrammi oltre 100 ms",String(C.filter(R=>R>100).length))+I("Risoluzione",w.width+" × "+w.height)+"<p>"+C.length+" fotogrammi in "+Un+" secondi di volo. Il 95% ha richiesto al massimo "+z(O(.95))+" ms.</p>",F("speed","Ripeti la prova",S,Un+" s")}else if(M==="map"){L.innerHTML='<canvas id="atlas" width="880" height="880"></canvas>',c(ne("atlas"),i.pose,!0);for(const{t:C,name:O}of Ca)F("goto",O,()=>m(C),"↗");for(const{pose:C,name:O}of ja)F("goto",O,()=>m(C),"↗");F("goto","Panorama sulla città moderna",()=>m(Un),"↗")}else L.innerHTML=M==="help"?matchMedia("(pointer:coarse)").matches?S1:y1:E1,L.querySelectorAll("a").forEach(C=>{C.target="_blank",C.rel="noopener"});r.open||r.showModal(),r.scrollTop=0}ne("pause").onclick=()=>b("pause"),ne("help").onclick=()=>b("help"),ne("info").onclick=()=>b("info"),ne("mini").onclick=()=>b("map"),ne("pins").onclick=v,ne("full").onclick=A,ne("guide").onclick=y,ne("home").onclick=()=>m(),ne("close").onclick=ne("resume").onclick=()=>r.close(),r.onclick=M=>{M.target===r&&r.close()},r.onclose=()=>{l.clear(),document.activeElement?.blur()},document.addEventListener("pointerup",M=>{M.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",M=>{if(!(a.open||M.altKey||M.ctrlKey||M.metaKey||M.repeat)){if(r.open){(M.code==="KeyP"||M.code==="KeyM"||M.key==="?")&&r.close();return}(M.code==="KeyP"||M.code==="Escape")&&(M.preventDefault(),b("pause")),M.key==="?"&&b("help"),M.code==="KeyM"&&b("map"),M.code==="KeyL"&&v(),M.code==="KeyR"&&m(),M.code==="KeyG"&&y(),M.code==="KeyF"&&A()}});const T=new B;function U(M,x){if(o.hidden)return;_&&(x>0&&_.push(x*1e3),i.elapsed===null&&(i.completed&&b("results"),_=null)),f!==(i.elapsed!==null)&&(f=!f,o.classList.toggle("guiding",f),Pn("mode",f?"Volo guidato":"Volo libero"),ne("guide").innerHTML=Co(f?"stop":"play")+"<span>"+(f?"Interrompi":"Volo guidato")+"</span>",ne("route").hidden=!f);const L=i.pose;if(u){const F=[];for(const{button:C,target:O,distance:z,width:w,river:I}of g){T.copy(O).project(t);const R=(T.x+1)*innerWidth/2,V=(1-T.y)*innerHeight/2,q=t.position.distanceTo(O),k=w*(innerWidth<740?.44:.51);if(C.hidden=T.z>=1||T.z<=-1||R<k+8||R>innerWidth-k-8||V<(innerWidth<620?180:125)||V>innerHeight-(I?140:100)||q<(I?45:109)||f&&V<210&&Math.abs(R-innerWidth/2)<185||F.some(([lt,Mt,pt])=>Math.abs(R-lt)<pt+k+10&&Math.abs(V-Mt)<47),C.hidden)continue;F.push([R,V,k]),C.style.left=R.toFixed(1)+"px",C.style.top=V.toFixed(1)+"px";const J=Math.round(q)+" m";z.textContent!==J&&(z.textContent=J)}}if(!(M-d<40)){if(d=M,Pn("height",String(Math.round(L.y-i.floor(L.x,L.z)))),Pn("speed",String(Math.round(i.speed*3.6))),Pn("notice",i.warning),x1(L.heading),i.elapsed!==null){const F=i.elapsed;Pn("leg",_?"Prova prestazioni":F<16?"Crati e Busento":F<46?"Verso il Duomo":F<75?"Salita al Castello":"Panorama sulla valle"),Pn("timer",v1(F)+" / 1:30"),ne("progress").value=F}M-p<95||(p=M,Pn("location",g1(L)),c(h,L))}}return{update:U,input:l,paused:()=>r.open}}function Hs(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new oe;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ml(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=ml(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function ml(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new be(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function w1(){const i={wall:[],roof:[],plain:[]},t=new Ut;function e(o,a,l="wall"){const c=o.index?o.toNonIndexed():o;c.getAttribute("normal")||c.computeVertexNormals();const h=c.getAttribute("position"),u=new Float32Array(h.count*3);t.setHex(a);for(let f=0;f<h.count;f++){const d=.84+.16*Ea.smoothstep(h.getY(f),-3,3);u[f*3]=t.r*d,u[f*3+1]=t.g*d,u[f*3+2]=t.b*d}c.setAttribute("color",new be(u,3)),Gr(c,l==="roof"?4.5:6.4),i[l].push(c),c!==o&&o.dispose()}function n(o,a,l,c,h,u,f,d="wall",p=0){e(new pe(c,h,u).rotateY(p).translate(o,a+h/2,l),f,d)}function s(o,a,l="wall"){const c=new oe,h=[];for(let u=1;u<o.length-1;u++)h.push(...o[0],...o[u],...o[u+1]);c.setAttribute("position",new Gt(h,3)),e(c,a,l)}function r(){const o=new In;for(const a of["wall","roof","plain"]){const l=i[a],c=Hs(l),h=a==="plain"?null:Oe(a==="roof"?"roof":"stone"),u=new ve(c,new Mn({vertexColors:!0,map:h,side:Me}));u.castShadow=u.receiveShadow=!0,o.add(u);for(const f of l)f.dispose()}return o}return{piece:e,box:n,face:s,flush:r}}function T1(i,t){const e=[-77,346],n=11*Us,s=t(...e)+4.8,r=([C,O])=>[e[0]+C*Math.cos(n)+O*Math.sin(n),e[1]-C*Math.sin(n)+O*Math.cos(n)],{piece:o,box:a,face:l,flush:c}=w1(),h=[],u=(C,O,z,w,I)=>{const R=[[C,O],[C,w],[z,w],[z,O]];h.push({ring:R.map(r),top:s+I})},f=zs(1953),d=14071688,p=11967351,_=15125150,g=3419944,m=13596755,y=13547927,S=5921622,v=3556170,A=[[-23.8,-37.4],[.2,-39.2],[20,-39.2],[20,-21],[17.6,-21],[17.6,27.7],[22.7,30],[22.7,37.3],[15.2,38],[12.5,33],[-22.7,33],[-23.7,14],[-25.2,-9]],b=A.map(([C,O])=>[C*1.22,O*1.1]),T=new Fn(A.map(([C,O])=>new dt(C,-O)));o(new Zn(T,{depth:.28,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,-.28,0),y);for(let C=0;C<A.length;C++){const O=(C+1)%A.length,z=A[C],w=A[O],I=b[O],R=b[C],V=J=>[J[0],Math.min(-8,t(...r(J))-s-4),J[1]],q=(J,lt)=>[J[0],lt,J[1]];l([q(z,0),q(w,0),V(I),V(R)],C%3?p:11244912);const k=Math.ceil(Math.hypot(w[0]-z[0],w[1]-z[1])/1.3);for(let J=0;J<k;J++){const lt=(J+f())/k,Mt=.12+f()*.49,pt=Ea.lerp(z[0],w[0],lt)*(1+Mt*.22),K=Ea.lerp(z[1],w[1],lt)*(1+Mt*.1);if(f()>.57)continue;const j=.28+f();o(new Os(1,0).scale(j,j*.65,j).translate(pt,-8*Mt,K),f()<.4?6714169:8815937,"plain")}}h.push({ring:b.map(r),top:s+.6}),a(-8.6,0,1.3,25.9,.05,30.2,12364429),a(-9,.055,1,18,.035,22,13285529);for(const C of[-18.15,.15])a(C,.08,1,.28,.05,22.5,_);for(const C of[-10.2,12.2])a(-9,.08,C,18.3,.05,.28,_);function U(C,O,z,w,I,R=0){const V=Mt=>[C+Math.sin(R)*Mt,z+Math.cos(R)*Mt];a(C,O,z,w+.32,I+.33,.12,_,"wall",R);const[q,k]=V(.09);a(q,O+.12,k,w,I,.09,g,"plain",R);const[J,lt]=V(.15);a(J,O+.2,lt,w*.86,I-.15,.05,v,"plain",R),a(J,O+.03,lt,w+.42,.15,.4,_,"wall",R),w>1&&a(J,O+.14,lt,.055,I,.1,S,"plain",R)}function M(C,O,z,w,I,R){const V=C-w/2,q=C+w/2,k=O-I/2,J=O+I/2;l([[V,z,k],[V,z,J],[C,z+R,J],[C,z+R,k]],m,"roof"),l([[C,z+R,k],[C,z+R,J],[q,z,J],[q,z,k]],m,"roof"),l([[V,z,k],[C,z+R,k],[q,z,k]],p),l([[V,z,J],[q,z,J],[C,z+R,J]],p),a(C,z+R-.06,O,.23,.17,I+.06,12085828,"plain");for(const lt of[V,q])a(lt,z-.19,O,.19,.2,I,9599313)}const x=-37.25;a(-17.05,-.8,-26.1,12.1,12.4,22.3,12098677),a(10.2,-1,-30.5,19,14.4,16.3,12692099),a(-5.3,-.4,-24.3,11.55,10.6,20.7,p),a(-5.3,5.55,-35.8,11.55,4.65,3,p);for(let C=0;C<=3;C++){const O=-11+C*3.86;if(a(O,0,x+1.3,.86,4.3,2.7,d),a(O,0,x+1.3,1.06,.36,2.9,_),a(O,3.8,x+1.3,1.06,.27,2.9,_),C===3)continue;const z=O+1.93,w=(I,R,V)=>[z+Math.cos(I*Math.PI/14)*R,4+Math.sin(I*Math.PI/14)*R,V];for(let I=0;I<14;I++){const R=w(I,1.5,x-.05),V=w(I+1,1.5,x-.05);l([R,V,[V[0],5.65,x],[R[0],5.65,x]],p),l([R,V,w(I+1,1.5,x+3),w(I,1.5,x+3)],9007186),l([w(I,1.49,x-.09),w(I+1,1.49,x-.09),w(I+1,1.8,x-.09),w(I,1.8,x-.09)],I%2?_:d)}a(z,0,x+2.56,2.1,3.45,.12,g,"plain"),U(z,6.45,x-.05,1.06,2.67,Math.PI)}for(const C of[6.8,12.9])for(const O of[2.4,8.15])U(C,O,-38.7,1.67,2.52,Math.PI);for(const C of[-33.5,-27.9])U(19.73,6.2,C,1.02,2.34,Math.PI/2);U(-15.1,6.3,-37.3,.45,2,Math.PI),M(-17.05,-26.1,11.6,12.25,22.6,1.65),M(10.2,-30.5,13.4,19.3,16.6,1.95),M(-5.3,-25.5,10.2,11.68,23.7,1.37),a(-17,.1,-14.3,12,10.4,1.15,p);for(const C of[-19.9,-14.5,-9,-3.6])U(C,4.5,C<-11?-13.7:-13.93,1.13,2.5);a(-5.2,.03,-41,3.75,.29,8,y);for(let C=0;C<30;C++){const O=-45.05-C*.35,z=s-t(...r([-5.2,O]))+1.5;if(a(-5.2,-z,O,4,Math.max(.15,z+.22-.18*C),.37,d),C%3===0)for(const w of[-7,-3.4])a(w,.21-.18*C,O,.07,1.13,.07,S,"plain")}for(const C of[-7,-3.4]){for(let O=0;O<6;O++)a(C,.22,-37.5-O*1.45,.07,1.1,.07,S,"plain");for(const O of[.53,.84,1.3])a(C,O,-41,.07,.07,7.44,S,"plain");for(const O of[-1.25,-1.7,-2.05])o(new pe(.08,.08,11.8).rotateX(-Math.atan(.18/.35)).translate(C,O,-50),S,"plain")}u(-23.3,-37.4,1,-13.5,13.35),u(.6,-39.1,20,-21.6,15.55),u(-7.3,-49.4,-3.1,-37.2,1.5),u(-7.3,-55.5,-3.1,-49.4,-.7),a(13.25,-9,-53.45,11.1,7.8,12.7,p),a(13.25,-1.2,-53.45,11.3,.28,12.9,d);for(const C of[7.9,18.55])a(C,-.92,-53.45,.46,.54,12.8,p);for(const C of[-59.55,-47.3])a(13.25,-.92,C,10.6,.54,.42,p);a(17,-9,-43,2.6,8.35,8.66,p),a(7.7,-5.75,-53.55,.14,3.2,2.35,g,"plain");for(const C of[10.5,15.9])U(C,-4.6,-59.86,.8,1.6,Math.PI);u(7.55,-60,19,-46.9,-.35),u(15.7,-47,18.3,-38.7,-.6),a(10.45,-1.05,3,13,9.65,51.3,13283466),a(10.45,8.61,3,12.6,.15,51.25,11376506);for(const C of[4.1,16.88])a(C,8.6,3,.67,1.08,51.5,p),a(C,9.65,3,.81,.19,51.6,d);for(let C=0;C<6;C++){const O=-17.5+C*7.9;U(17,4.6,O,.59,2.16,Math.PI/2),C!==0&&(a(3.88,.18,O,.22,4.86,2.7,d),a(3.73,.19,O,.14,4.22,2.21,g,"plain"),a(3.59,4.44,O,.38,.28,3.03,_))}for(let C=0;C<18;C++){const O=-21.8+C*2.7;a(17.09,7.7,O,.45,.48,.47,C%2?10717799:p)}for(const C of[5.1,14.9])for(let O=0;O<4;O++)a(C,8.72,-9+O*8,1.03,.22,2.7,7760214),a(C,8.95,-9+O*8,.89,.06,2.5,5399410,"plain");u(3.5,-22.9,17.6,29,10.1),a(-4.4,-1,24.3,35.6,10.4,15.6,11836283),a(-4.4,9.38,24.3,35.7,.32,15.7,d),a(-4.4,9.7,24.3,34.8,.11,14.8,9536113);for(const C of[16.8,31.8])a(-4.4,9.65,C,35.7,.56,.63,11573363);for(const C of[-17,-7,7.6])U(C,3.35,32.15,.78,3.82);for(const C of[-16,-9,-2])U(C,2.4,16.45,1.59,3.54,Math.PI);u(-22.3,16.2,13.6,32.7,10.3);const L=[];for(let C=0;C<8;C++){const O=Math.PI/8+C*Math.PI/4;L.push([18.48+Math.sin(O)*5.99,33.3+Math.cos(O)*5.99])}for(const[C,O,z,w,I]of[[-10,10,6,7.5,11441010],[0,10.4,5.95,6,14861203],[10.4,.43,6.11,6.11,_],[10.83,.08,5.48,5.48,11639934]])o(new Ge(z,w,O,8,1,!1,Math.PI/8).translate(18.48,C+O/2,33.3),I);for(const C of[0,2,3]){const O=C*Math.PI/4;U(18.48+Math.sin(O)*5.55,6.26,33.3+Math.cos(O)*5.55,.38,1.36,O)}h.push({ring:L.map(r),top:s+11});for(let C=0;C<33;C++){const O=-14.4+C*.95,z=1.35+f()*.59+(C<6?1.6:C>26?2.45:0);a(-22.66,-.1,O,1.25,z,1,p),a(-22.65,z-.1,O,1.35,.17,.99,d)}a(-21.75,0,3.8,5.8,4.7,7.96,p),a(-21.75,4.68,3.8,6,.25,8.1,d),a(-18.78,.11,3.8,.14,2.78,1.78,g,"plain");for(let C=0;C<14;C++)a(-17.55,0,8.1-C*.52,2.25,.25+C*.31,.53,p);u(-24,-14.6,-16.3,16.9,5.05);const F=c();return F.name="Castello normanno-svevo",F.position.set(e[0],s,e[1]),F.rotation.y=n,i.add(F),h}const Ns=[130.4,70.7],_s=57.1194*Math.PI/180,mr=[[24.66,-16.77],[24.97,-8.73],[28.59,-8.63],[27.78,14.02],[15.63,13.44],[15.44,21.93],[12.85,21.78],[11.77,33.95],[10.21,33.87],[9.05,44.13],[-9.32,43.33],[-8.71,37.26],[-.07,37.92],[.24,33.06],[-6.7,32.69],[-9.16,26.47],[-9.15,21.25],[-13.79,21.02],[-13.21,9.29],[-12.24,9.28],[-11.77,-31.16],[11.6,-29.49],[11.68,-24.48],[13.22,-24.21],[13.56,-17.67]],gr=[[41.62,35.36],[40.49,44.74],[26.05,43.54],[25.45,47.84],[19.05,46.79],[14.17,75.75],[12.43,76.69],[5.42,75.7],[3.02,70.31],[1.91,65.11],[9.2,66.12],[9.34,66.78],[12.22,66.67],[15.32,48.39],[7.51,45.97],[7.94,44.25],[9.05,44.13],[10.21,33.87],[25.9,34.6],[26.98,22.32],[15.44,21.93],[15.63,13.44],[27.78,14.02],[27.84,3.58],[40.23,1.75],[41.74,14.85]],A1={stone:new pn({color:15325110,map:Oe("stone"),roughness:.9,side:Me}),roof:new pn({color:14003603,map:Oe("roof"),roughness:.94,side:Me}),glass:new pn({color:4352902,roughness:.25,metalness:.12,emissive:1057585,emissiveIntensity:.24,side:Me}),glassWarm:new pn({color:10188880,roughness:.3,metalness:.08,emissive:2365193,emissiveIntensity:.2,side:Me}),wood:new pn({color:4797222,roughness:.86,side:Me}),shadow:new pn({color:2567217,roughness:.9,side:Me}),piazza:new pn({color:14997183,map:Oe("stone"),roughness:.98,side:Me})},On=(i,t)=>[Ns[0]+Math.cos(_s)*i+Math.sin(_s)*t,Ns[1]-Math.sin(_s)*i+Math.cos(_s)*t];function re(i,t,e,n,s,r,o,a){const l=new pe(r,o,a);l.translate(e,n+o/2,s),i.push({geometry:l,material:t})}function Ln(i,t,e,n,s){const r=new oe;r.setAttribute("position",new Gt([...e,...n,...s],3)),r.computeVertexNormals(),i.push({geometry:r,material:t})}function gl(i,t,e,n,s){const r=new Fn;r.moveTo(e[0][0],e[0][1]);for(const[a,l]of e.slice(1))r.lineTo(a,l);r.closePath();const o=new Zn(r,{depth:s,bevelEnabled:!1});o.scale(1,1,-1),o.rotateX(Math.PI/2),o.translate(0,n,0),i.push({geometry:o,material:t})}function _l(i,t,e,n){const s=t.map(([l,c])=>new dt(l,c)),r=[],o=6;for(const[l,c,h]of Ie.triangulateShape(s,[])){const u=(f,d)=>{const p=(t[l][0]*(o-f-d)+t[c][0]*f+t[h][0]*d)/o,_=(t[l][1]*(o-f-d)+t[c][1]*f+t[h][1]*d)/o,g=Math.min(n,hh([p,_],[t])*.38);r.push(p,e+g,_)};for(let f=0;f<o;f++)for(let d=0;d<o-f;d++)u(f,d),u(f,d+1),u(f+1,d),f+d+1<o&&(u(f+1,d),u(f,d+1),u(f+1,d+1))}const a=new oe;a.setAttribute("position",new Gt(r,3)),a.computeVertexNormals(),i.push({geometry:a,material:"roof"})}function vl(i,t,e,n){for(let s=0;s<t.length;s++){const r=t[s],o=t[(s+1)%t.length],[a,l]=On(r[0],r[1]),[c,h]=On(o[0],o[1]),u=Math.min(-.25,e(a,l)-n-.65),f=Math.min(-.25,e(c,h)-n-.65);Ln(i,"stone",[r[0],u,r[1]],[o[0],f,o[1]],[o[0],.2,o[1]]),Ln(i,"stone",[r[0],u,r[1]],[o[0],.2,o[1]],[r[0],.2,r[1]])}}function R1(i,t,e,n,s,r,o){const a=t-s,l=t+s;Ln(i,"roof",[a,e,r],[a,e,o],[t,n,o]),Ln(i,"roof",[a,e,r],[t,n,o],[t,n,r]),Ln(i,"roof",[t,n,r],[t,n,o],[l,e,o]),Ln(i,"roof",[t,n,r],[l,e,o],[l,e,r]),Ln(i,"stone",[a,e,r],[t,n,r],[l,e,r]),Ln(i,"stone",[a,e,o],[l,e,o],[t,n,o])}function Pa(i,t,e,n,s,r=8){const o=new Fn;o.moveTo(i-n/2,t),o.lineTo(i-n/2,t+s*.62),o.lineTo(i,t+s),o.lineTo(i+n/2,t+s*.62),o.lineTo(i+n/2,t),o.closePath();const a=new Ka(o,r);return a.translate(0,0,e),a}function mh(i,t,e,n,s,r,o=2){for(let a=0;a<o;a++){const l=s/2+a*.42,c=r+a*.42,h=[[t-l,e,n],[t-l,e+c*.62,n],[t,e+c,n],[t+l,e+c*.62,n],[t+l,e,n]];for(let u=0;u<h.length-1;u++){const f=new qa(new B(...h[u]),new B(...h[u+1]));i.push({geometry:new Bs(f,4,.12-a*.025,5,!1),material:"stone"})}re(i,"stone",t-l,e,n,.22,c*.62,.32),re(i,"stone",t+l,e,n,.22,c*.62,.32)}}function Po(i,t,e,n,s,r){const o=Pa(t,e,n-.12,s,r,10);i.push({geometry:o,material:"shadow"});const a=Pa(t,e+.12,n-.19,s*.78,r*.84,10);i.push({geometry:a,material:"wood"}),mh(i,t,e,n-.3,s,r,2),re(i,"wood",t,e+r*.13,n-.37,.055,r*.72,.08);for(const l of[-1,1])for(const c of[.28,.58])re(i,"wood",t+l*s*.2,e+r*c,n-.37,s*.14,.055,.08)}function C1(i,t,e,n,s){const r=new ti(s*.84,48);r.translate(t,e,n-.11),i.push({geometry:r,material:"glass"});for(let o=-2;o<=2;o++){const a=o*.31*s,l=2*Math.sqrt(Math.max(0,s*s*.7-a*a)),c=new pe(.105,l,.13);c.translate(t+a,e,n-.2),i.push({geometry:c,material:"stone"});const h=new pe(l,.105,.13);h.translate(t,e+a,n-.2),i.push({geometry:h,material:"stone"})}for(const o of[s*.91,s*1.1]){const a=new ts(o,.19,7,48);a.translate(t,e,n-.22),i.push({geometry:a,material:"stone"})}}function xl(i,t,e,n,s){const r=new ti(s*.9,16);r.translate(t,e,n-.12),i.push({geometry:r,material:"shadow"});const o=new ts(s*.94,.13,6,28);o.translate(t,e,n-.2),i.push({geometry:o,material:"stone"});for(let l=0;l<8;l++){const c=l*Math.PI/4,h=new pe(s*1.65,.12,.12);h.rotateZ(c),h.translate(t,e,n-.22),i.push({geometry:h,material:"stone"})}const a=new ti(s*.18,12);a.translate(t,e,n-.23),i.push({geometry:a,material:"stone"})}function P1(i,t,e){re(i,"stone",0,e,t,.28,2.1,.24),re(i,"stone",0,e+.38,t,.95,.25,.24),re(i,"stone",0,e+1.15,t,.55,.18,.22)}function L1(i,t,e){const a=Math.round(10),l=Math.round(30/2),c=[];for(let f=0;f<=a;f++)for(let d=0;d<=l;d++){const p=-15+d*2,_=-32-f*2,[g,m]=On(p,_);c.push(p,t(g,m)-e+.06,_)}const h=[];for(let f=0;f<a;f++)for(let d=0;d<l;d++){const p=f*(l+1)+d,_=p+1,g=p+l+1,m=g+1;h.push(p,g,_,_,g,m)}const u=new oe;u.setAttribute("position",new Gt(c,3)),u.setIndex(h),u.computeVertexNormals(),i.push({geometry:u,material:"piazza"});for(const f of[-15,15])for(let d=0;d<10;d++){const p=-32-d*1.8-1,[_,g]=On(f,p);re(i,"stone",f,t(_,g)-e+.05,p,.28,.22,1.7)}}function I1(i,t,e){const[l,c]=On(0,-46.875),h=t(l,c)-e+.17,u=.28;for(let p=0;p<10;p++){const _=(p+1)/10,g=u+(h-u)*_,m=-32.7-p*1.5,y=Math.min(...[-11,0,11].map(S=>t(...On(S,m))-e),g)-.8;re(i,"stone",0,y,m,22,g-y,1.5+.06),re(i,"stone",0,g-.02,m-1.5*.47,22,.07,.12)}const[f,d]=On(0,-46.2-1.5);re(i,"stone",0,t(f,d)-e+.08,-46.2-1.5-1.1,22,.16,2.2)}function D1(i){for(const t of[-1,1])for(const e of[-20,-10,0,10,20]){const n=t*10;re(i,"shadow",n,4,e,.12,2,1.15),re(i,"glass",n+t*.09,4.1,e,.08,1.75,.92),re(i,"stone",n+t*.13,3.94,e,.15,.13,1.35),re(i,"stone",n+t*.13,5.96,e,.15,.13,1.35),re(i,"stone",n+t*.13,4.15,e-.65,.15,1.7,.12),re(i,"stone",n+t*.13,4.15,e+.65,.15,1.7,.12)}for(const t of[16,24,32])re(i,"shadow",41.4,3.4,t,.13,1.7,1.15),re(i,"glass",41.5,3.5,t,.08,1.48,.9),re(i,"stone",41.57,3.34,t,.14,.12,1.35),re(i,"stone",41.57,5.08,t,.14,.12,1.35)}function U1(i,t,e){const n=new In;n.name="Duomo di Cosenza",n.position.set(Ns[0],e,Ns[1]),n.rotation.y=_s;const s=new Map;for(const r of t){const o=s.get(r.material)??[];o.push(r.geometry),s.set(r.material,o)}for(const[r,o]of s){const a=o.map(c=>{const h=c.index?c.toNonIndexed():c;return h.getAttribute("normal")||h.computeVertexNormals(),r==="stone"||r==="roof"||r==="piazza"?Gr(h,r==="roof"?4.5:8):h.getAttribute("uv")||h.setAttribute("uv",new be(new Float32Array(h.getAttribute("position").count*2),2)),h}),l=Hs(a,!1);if(l){const c=new ve(l,A1[r]);c.castShadow=!0,c.receiveShadow=!0,n.add(c)}a.forEach((c,h)=>{c!==o[h]&&c.dispose()}),o.forEach(c=>c.dispose())}i.add(n)}function N1(i,t){const e=t(...Ns)+2.35,n=[];vl(n,mr,t,e),vl(n,gr,t,e),gl(n,"stone",mr,.2,12.2),gl(n,"stone",gr,.2,10.6),_l(n,mr,12.403,2),_l(n,gr,10.803,2.6),re(n,"stone",0,-3.6,-30.45,23.76,16,2.52),re(n,"stone",0,12.25,5.15,11.8,5.6,73.7),R1(n,0,17.85,22,5.9,-31.7,43);const s=-31.28;for(const f of[-12.1,-4.75,4.75,12.1])re(n,"stone",f,.25,s-.22,.68,11.6,.65),re(n,"stone",f,0,s-.48,1.25,.45,1),re(n,"stone",f,10.9,s-.42,1.1,.7,.95);re(n,"stone",0,11.6,s-.38,24,.62,.85),re(n,"stone",0,7,s-.28,23.5,.4,.7),Po(n,-7.2,.25,s-.4,2.55,5),Po(n,0,.25,s-.4,4.05,6.8),Po(n,7.2,.25,s-.4,2.55,5),C1(n,0,15.25,s-.48,3.15),xl(n,-8.1,9.55,s-.5,1.05),xl(n,8.1,9.55,s-.5,1.05),P1(n,s-.41,21.85),D1(n),I1(n,t,e),L1(n,t,e);const r=0,o=14.5,a=15.3;re(n,"stone",r,a,o,8.4,6.3,8.4);for(const f of[-2,2]){const d=Pa(f,a+1.45,o-4.25,1.15,3.15);n.push({geometry:d,material:"glass"}),mh(n,f,a+1.45,o-4.35,1.15,3.15,1)}for(const f of[-1,1])for(const d of[-2,2])re(n,"shadow",r+f*4.25,a+1.8,o+d,.12,2.7,1),re(n,"glass",r+f*4.34,a+1.9,o+d,.08,2.4,.78);re(n,"stone",0,21.6,o,9.1,.6,9.1);const l=[0,25.1,o],c=[[-4.7,9.8],[4.7,9.8],[4.7,19.2],[-4.7,19.2]];for(let f=0;f<c.length;f++){const d=c[f],p=c[(f+1)%c.length];Ln(n,"roof",[d[0],22.2,d[1]],[p[0],22.2,p[1]],l)}U1(i,n,e);const h=e+25.1,u=e+14.4;return[{ring:mr.map(([f,d])=>On(f,d)),top:h},{ring:gr.map(([f,d])=>On(f,d)),top:u}]}function F1(i,t){return[...N1(i,t),...T1(i,t)]}function O1(i,t){const e=new td(16772563,2.59),n=new B(-.84,.94,.32).normalize();e.position.copy(n).multiplyScalar(1100),e.position.y+=276,e.target.position.set(0,276,0),e.castShadow=!0;const s=t?1536:4096;e.shadow.mapSize.set(s,s),Object.assign(e.shadow.camera,{near:40,far:2200,left:-685,right:685,top:650,bottom:-650}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.38,e.shadow.bias=-6e-5,e.shadow.radius=1.7,i.add(e,e.target,new Zf(15004159,16770771,1.76)),i.fog=new Va(12834785,426e-6);const r=new ve(new jn(9400,40,22),new Bn({side:Be,depthWrite:!1,uniforms:{lightDir:{value:n}},vertexShader:`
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
      }`}));return r.renderOrder=-5,r.frustumCulled=!1,i.add(r),r}function B1(i,t,e,n){for(const s of[!1,!0]){const r=s?750:6e3,o=s?e:n,a=[];for(let p=-r;p<=r;p+=s?5:p<-1500||p>=1500?60:30)a.push(p);const l=a.length,c=new Float32Array(l*l*3),h=new Float32Array(l*l*2),u=new oe,f=new Map;for(let p=0;p<l;p++)for(let _=0;_<l;_++){const g=p*l+_,m=a[_],y=a[p];if(c[3*g]=m,c[3*g+1]=t(m,y),c[3*g+2]=y,h[2*g]=.5+m/(2*r),h[2*g+1]=.5-y/(2*r),p===l-1||_===l-1||!s&&Math.max(Math.abs(m+15),Math.abs(y+15))<750)continue;const S=Math.floor(p/50)*10+Math.floor(_/50);f.has(S)||f.set(S,[]),f.get(S).push(g,g+l,g+1,g+1,g+l,g+l+1)}u.setAttribute("position",new be(c,3)),u.setAttribute("uv",new be(h,2)),u.setIndex([...f.values()].flat()),u.computeVertexNormals(),o.colorSpace=Ve,o.anisotropy=4;const d=new Mn({map:o});for(const p of f.values()){const _=new oe;for(const[S,v]of Object.entries(u.attributes))_.setAttribute(S,v);_.setIndex(p);const g=new ni,m=new B;for(const S of p)g.expandByPoint(m.fromArray(c,3*S));_.boundingSphere=g.getBoundingSphere(new ns);const y=new ve(_,d);y.receiveShadow=y.castShadow=s,i.add(y)}}}function z1(i,t){const e=[],n=[],s=[];for(const c of t)c.forEach(({x:h,z:u,y:f,half:d,along:p},_)=>{const g=c[Math.max(0,_-1)],m=c[Math.min(_+1,c.length-1)],y=Math.atan2(m.z-g.z,m.x-g.x),S=e.length/3;for(const v of[-1,0,1]){const A=(d+1.6)*v;e.push(h-Math.sin(y)*A,f+.07,u+Math.cos(y)*A),n.push(v,p)}if(_)for(const v of[S,S+1])s.push(v-3,v-2,v,v-2,v+1,v)});const r=new oe;r.setAttribute("position",new Gt(e,3)),r.setAttribute("uv",new Gt(n,2)),r.setIndex(s),r.computeVertexNormals();const o=new Wf({color:4094331,specular:10140342,shininess:31,side:Me}),a={value:0};o.onBeforeCompile=c=>{c.uniforms.seconds=a,c.uniforms.lip={value:Wi},c.vertexShader=`varying vec2 river;
`+c.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 river = uv;`),c.fragmentShader=`uniform float seconds, lip; varying vec2 river;
`+c.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float s=river.y+seconds*1.35, u=river.x;
      float w=sin(s*4.+sin(u*17.+s*.6)*1.3)+sin(s*6.6-u*13.)*.55;
      float wave=sin(s*3.1+u*52.)*.4+sin(u*115.-s*1.5)*.24;
      float edge=smoothstep(.42,.98,abs(river.x));
      diffuseColor.rgb*=1.+w*.095+wave*.075;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.32,.195),edge*.69);
      diffuseColor.rgb+=.17*smoothstep(1.38,1.64,w+wave*.35);
      float d=lip-river.y;
      float drop=smoothstep(-.2,.35,d)*(1.-smoothstep(.5,1.2,d));
      float foam=smoothstep(.23,.9,d)*(1.-smoothstep(1.1,4.6,d+wave+w*.53));
      float fizz=sin(u*159.+.76*sin(s*10.+u*67.))*.2+wave*.22;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.88,.84),clamp(drop*(.52+fizz)+foam*(.83+fizz),0.,1.));
    `)};const l=new ve(r,o);return l.receiveShadow=!0,i.add(l),a}function H1(){const i=new Os(1,0),t=i.getAttribute("position"),e=[];for(let n=0;n<t.count;n++){const s=Ee(.83+t.getY(n)*.39,.45,1.2);e.push(s,s,s*.97)}return i.setAttribute("color",new Gt(e,3)),i.computeVertexNormals(),i}function V1(i,t,e,n){const s=zs(6631),r=new we,o=new Ut,a=H1(),l=new Ge(.13,.21,1,5,1,!0),c=new Mn({vertexColors:!0}),h=new Mn({color:6967607}),u=["#688238","#677a38","#809142","#486c32","#6e833c","#538045","#678b48","#3c5a35","#788140"],f=new Map;for(const d of t){const[p,_]=d;if(Math.abs(p+92)<7&&Math.abs(_-295)<11||n&&Math.max(Math.abs(p),Math.abs(_))>470&&s()<.66)continue;const g=Math.floor((p+750)/375)+4*Math.floor((_+750)/375);f.has(g)||f.set(g,[]),f.get(g).push(d)}for(const d of f.values()){const p=new Lr(l,h,d.length),_=new Lr(a,c,d.length*3);let g=0;d.forEach(([m,y,S],v)=>{const A=S/10,b=e(m,y)-.35,T=s(),U=T<.14,M=T>.8,x=A*(U?.105:M?.39:.335)*(.84+.38*s()),L=A*(U?.49:M?.23:.39),F=A-L;r.position.set(m,b+F/2,y),r.rotation.set(0,s()*6.28,0),r.scale.set(A/9,F,A/9),r.updateMatrix(),p.setMatrixAt(v,r.matrix);const C=U?"#325537":u[Math.floor(s()*u.length)],O=U||n||Math.max(Math.abs(m),Math.abs(y))>520?1:3;for(let z=0;z<O;z++){const w=z===0?1:.49+s()*.28,I=s()*6.28,R=z===0?0:x*.65;r.position.set(m+Math.cos(I)*R,b+F-(z?s()*.12*A:0),y+Math.sin(I)*R),r.scale.set(x*w,L*w,x*w*(.9+s()*.23)),r.rotation.set(s()*.15,s()*6.28,s()*.15),r.updateMatrix(),_.setMatrixAt(g,r.matrix),_.setColorAt(g++,o.set(C).multiplyScalar(.79+s()*.4))}}),_.count=g,p.castShadow=_.castShadow=!0,_.receiveShadow=!0,i.add(_,p)}}const gh=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,_r=(i,t,e)=>typeof i=="number"?i:i(t,e);function Es(i,t,e){const n=e*Math.PI/180,s=Math.sin(n),r=Math.cos(n),o=(h,u)=>[i+s*h+r*u,t-r*h+s*u],a=(h,u,f)=>{const[d,p]=o(h,f);return[d,u,p]};return{p2:o,p3:a,rect:(h,u,f,d)=>[o(h,f),o(u,f),o(u,d),o(h,d)],matrix:(h,u,f)=>new Xt().makeRotationY(-n).setPosition(...a(h,u,f))}}let G1=class{parts=new Map;loose=new Map;tri(t,e,n,s){this.loose.has(t)||this.loose.set(t,[]),this.loose.get(t).push(...e,...n,...s)}quad(t,e,n,s,r){this.tri(t,e,n,s),this.tri(t,e,s,r)}face(t,e,...n){const[s,r,o]=n.map(c=>new B(...c)),l=r.sub(s).cross(o.sub(s)).dot(new B(...e))<0?[...n].reverse():n;for(let c=1;c<l.length-1;c++)this.tri(t,l[0],l[c],l[c+1])}add(t,e,n){const s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}walls(t,e,n,s,r=!1){const o=(gh(e)>0?1:-1)*(r?-1:1);e.forEach((a,l)=>{const c=e[(l+1)%e.length],h=[(c[1]-a[1])*o,0,(a[0]-c[0])*o];this.face(t,h,[a[0],_r(n,...a),a[1]],[c[0],_r(n,...c),c[1]],[c[0],_r(s,...c),c[1]],[a[0],_r(s,...a),a[1]])})}cap(t,e,n,s=[],r=!1){const o=l=>l.map(c=>new dt(...c)),a=[...e,...s.flat()];for(const l of Ie.triangulateShape(o(e),s.map(o)))this.face(t,[0,r?-1:1,0],...l.map(c=>[a[c][0],n,a[c][1]]))}prism(t,e,n,s,r=t){this.walls(t,e,n,s),this.cap(r,e,s)}band(t,e,n,s,r){const o=Tr(e,r);this.walls(t,o,n,s),this.cap(t,o,s,[e]),this.cap(t,o,n,[e],!0)}roof(t,e,n,[s,r,o,a],l,c,{hip0:h=0,hip1:u=0,over:f=.35,ridgeV:d=(o+a)/2}={}){const p=(c-l)/Math.max(d-o,a-d),_=p*f,g=s-f,m=r+f,y=o-f,S=a+f,v=l-_,A=n.p3(h?s+h:g,c,d),b=n.p3(u?r-u:m,c,d),T=[n.p3(g,v,y),n.p3(m,v,y),n.p3(m,v,S),n.p3(g,v,S)],U=[0,1,0];this.face(t,U,T[0],T[1],b,A),this.face(t,U,T[3],T[2],b,A);const M=(L,F,C,O,z,w)=>{if(L)return this.face(t,U,C,O,z);const I=n.p3(w,0,0),R=n.p3(0,0,0);this.face(e,[I[0]-R[0],0,I[2]-R[2]],n.p3(F,l,o),n.p3(F,l,a),n.p3(F,c,d))};M(h,s,T[0],T[3],A,-1),M(u,r,T[1],T[2],b,1);const x=[0,-1,0];this.face(t,x,T[0],T[1],b,A),this.face(t,x,T[3],T[2],b,A)}panel(t,e,n,s,r,o,a=.06,l=0){const c=Math.hypot(...o),h=[o[0]/c*a,o[1]/c*a],u=(d,p)=>[e[0]+(n[0]-e[0])*d+h[0],p,e[1]+(n[1]-e[1])*d+h[1]],f=l?Array.from({length:9},(d,p)=>{const _=Math.PI*p/8;return u((1+Math.cos(_))/2,r-l+l*Math.sin(_))}):[u(1,r),u(0,r)];this.face(t,[o[0],0,o[1]],u(0,s),u(1,s),...f)}build(t){const e=new In;for(const n of new Set([...this.parts.keys(),...this.loose.keys()])){const s=this.parts.get(n)??[],r=this.loose.get(n);if(r){const a=new oe;a.setAttribute("position",new Gt(r,3)),a.computeVertexNormals(),s.push(a)}if(!t[n])throw new Error(`Materiale mancante: ${n}`);const o=new ve(k1(Hs(s)),t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}};function k1(i,t=4.8){const e=i.getAttribute("position"),n=new Float32Array(e.count*2),[s,r,o]=[new B,new B,new B],a=new B,l=new B,c=new B(0,1,0);for(let h=0;h<e.count;h+=3){const u=[s,r,o].map((f,d)=>f.fromBufferAttribute(e,h+d));a.subVectors(r,s).cross(l.subVectors(o,s)).normalize(),l.crossVectors(c,a),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),a.cross(l),u.forEach((f,d)=>{n[2*(h+d)]=f.dot(l)/t,n[2*(h+d)+1]=f.dot(a)/t})}return i.setAttribute("uv",new be(n,2))}function Tr(i,t){const e=gh(i)>0?1:-1,n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,(r[0]-o[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),l=s(r,i[(o+1)%n]),c=t/Math.max(.35,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*c,r[1]+(a[1]+l[1])*c]})}function W1(i,t,e){const n=(c,h)=>t(c,h)-1,s=(c,h,u,f=8)=>Array.from({length:f},(d,p)=>{const _=2*Math.PI*(p+.5)/f;return[c+u*Math.cos(_),h+u*Math.sin(_)]}),r=(c,h,u,f,d,p,_,g)=>{const m=h.rect(u-d/2,u+d/2,f-p/2,f+p/2);i.walls(c,m,_,g),i.cap(c,m,g),i.cap(c,m,_,[],!0)},o=(c,h,u,f,d,p=d)=>{const _=new B(...h.p3(...u)),g=new B(...h.p3(...f)),m=g.clone().sub(_),y=new Ge(p,d,m.length(),7);y.applyQuaternion(new ei().setFromUnitVectors(new B(0,1,0),m.normalize())),i.add(c,y.translate(..._.add(g).multiplyScalar(.5).toArray()))},a=(c,h,u,f)=>i.add(c,new jn(f,8,6).translate(...h.p3(...u))),l=(c,h,u)=>{const f=s(c,h,u,16),d=(p,_)=>t(p,_)+.35;i.walls("stone",f,n,d),f.forEach((p,_)=>{const g=f[(_+1)%16];i.face("stone",[0,1,0],[p[0],d(...p),p[1]],[g[0],d(...g),g[1]],[c,d(c,h),h])})};{const u=Es(280.7,325.1,52),f=u.rect(-3,3,-3,3).map(p=>t(...p));l(280.7,325.1,4.7);let d=Math.max(...f)+.1;r("stone",u,0,0,6,6,Math.min(...f)-1,d);for(const p of[5,4])r("stone",u,0,0,p,p,d,d+.35),d+=.35;r("stone",u,0,0,2.9,2.6,d,d+.5),r("stone",u,0,0,2.4,2.1,d+.5,d+2.8),r("stone",u,0,0,2.8,2.5,d+2.8,d+3.15),r("bronze",u,1.21,0,.05,1.4,d+1.1,d+2.1),d+=3.15,r("bronze",u,-.25,0,1.4,1.5,d,d+.25),r("bronze",u,-.55,0,.7,1.2,d+.25,d+1.15),r("bronze",u,-.95,0,.2,1.3,d+1.15,d+2.1),o("bronze",u,[-.45,d+1.1,0],[-.3,d+2.3,0],.55,.4);for(const p of[-.33,.33])o("bronze",u,[-.3,d+1.25,p],[.5,d+1.25,p],.3,.24),o("bronze",u,[.5,d+1.3,p],[.65,d+.2,p],.3,.2),o("bronze",u,[-.3,d+2.1,p*1.6],[.25,d+1.6,p*1.3],.19,.13);r("bronze",u,.45,0,.45,.75,d+1.55,d+1.68),a("bronze",u,[-.2,d+2.65,0],.34),e.push({ring:s(280.7,325.1,4.9,16),top:d+3})}{const u=Es(296.2,348.2,52),f=Math.max(...s(296.2,348.2,3.3).map(_=>t(..._)))+.15;i.prism("stone",s(296.2,348.2,3.3),n,f);for(let _=0;_<12;_++){const g=s(296.2,348.2,3.1,6)[_%6],m=s(296.2,348.2,3.1,6)[(_+1)%6],y=_<6?0:.5,S=g[0]+(m[0]-g[0])*y,v=g[1]+(m[1]-g[1])*y;r("slate",Es(S,v,0),0,0,.12,.12,f,f+1.1)}const d=s(296.2,348.2,3.1,6);d.forEach((_,g)=>{const m=d[(g+1)%6];i.add("slate",new Bs(new qa(new B(_[0],f+1.05,_[1]),new B(m[0],f+1.05,m[1])),1,.07,4))});let p=f;for(const _ of[2.3,1.85,1.4])i.prism("stone",s(296.2,348.2,_),p-.05,p+.3),p+=.3;r("white",u,0,0,1.7,1.7,p,p+.4),r("white",u,0,0,1.35,1.35,p+.4,p+2.6),r("white",u,0,0,1.6,1.6,p+2.6,p+2.85),r("white",u,0,0,.9,.9,p+2.85,p+3.7),p+=3.7,o("white",u,[0,p,0],[0,p+1.45,0],.55,.28),o("white",u,[0,p+1.3,0],[0,p+1.95,0],.3,.26),a("white",u,[0,p+2.25,0],.26),o("white",u,[0,p+1.8,-.25],[.35,p+2.1,-.6],.12),o("slate",u,[.35,p+.4,-.6],[.35,p+3.3,-.6],.06),o("white",u,[.3,p+3.2,-.6],[.05,p+1.9,-.75],.08,.28),e.push({ring:s(296.2,348.2,3.6),top:p+3.35})}}const Jt=Es(260.5,341.4,52),X1=265.3,_h=1.06,Lt=i=>X1+(i>0?i*_h:i);function q1(i,t,e){const n=(w,I)=>t(w,I)-1.2,s=w=>w.flatMap((I,R)=>{const V=w[(R+1)%w.length],q=Math.ceil(Math.hypot(V[0]-I[0],V[1]-I[1])/4);return Array.from({length:q},(k,J)=>[I[0]+(V[0]-I[0])*J/q,I[1]+(V[1]-I[1])*J/q])}),r=(...w)=>w.map(([I,R])=>Jt.p2(I,R)),o=(w,I,R,V,q,k,J)=>{const lt=Jt.rect(I,R,V,q);i.walls(w,lt,Lt(k),Lt(J)),i.cap(w,lt,Lt(J)),i.cap(w,lt,Lt(k),[],!0)},a=(w,I,R,V=w)=>{i.walls(w,s(I),n,Lt(R)),i.cap(V,I,Lt(R))},l=(w,I)=>e.push({ring:w,top:Lt(I)}),c=w=>(I,R=0)=>Jt.p2(w+R,I),h=w=>(I,R=0)=>Jt.p2(I,w+Math.sign(w)*R),u=w=>{const I=w(0),R=w(0,1);return[R[0]-I[0],R[1]-I[1]]},f=(w,I,R,V,q,k,J=.06,lt=0)=>i.panel(w,I(R-V/2),I(R+V/2),Lt(q),Lt(k),u(I),J,lt),d=(w,I,R,V,q,k,J)=>{const lt=[I(R-V/2,-.05),I(R+V/2,-.05),I(R+V/2,J),I(R-V/2,J)];i.walls(w,lt,Lt(q),Lt(k)),i.cap(w,lt,Lt(k)),i.cap(w,lt,Lt(q),[],!0)},p=(w,I,R,V,q)=>{f("cream",w,I,V+.5,R-.25,R+q+.25,.08),f("glass",w,I,V,R,R+q,.14),f("white",w,I,.14,R,R+q,.2),d("cream",w,I,V+.9,R+q+.35,R+q+.65,.3)},_=(w,I,R,V,q)=>{const k=new Fn([[w,-.3],[I,-.3],[I,R],[w,R]].map(J=>new dt(J[0],J[1])));for(const{c:J,w:lt,top:Mt}of V){const pt=lt/2,K=new Dr;K.moveTo(J-pt,-.1),K.lineTo(J-pt,Mt-pt),K.absarc(J,Mt-pt,pt,Math.PI,0,!0),K.lineTo(J+pt,-.1),K.closePath(),k.holes.push(K)}return new Zn(k,{depth:q,bevelEnabled:!1,curveSegments:14})},g=(w,I,R,V,q,k=[])=>{for(let J=V+.75;J<q-.2;J+=.75){let lt=I;for(const Mt of[...k].sort((pt,K)=>pt.c-K.c)){const pt=Mt.w/2+.95,K=J-(Mt.top-Mt.w/2),j=J<Mt.top-Mt.w/2?Mt.w/2:K<pt?Math.sqrt(pt*pt-K*K):0;j&&(Mt.c-j>lt&&f("tan",w,(lt+Mt.c-j)/2,Mt.c-j-lt,J,J+.09,.05),lt=Mt.c+j)}R>lt&&f("tan",w,(lt+R)/2,R-lt,J,J+.09,.05)}for(const J of k){const lt=J.w/2,Mt=J.top-lt;for(let pt=0;pt<=8;pt++){const K=Math.PI*pt/8,j=(X,Z)=>{const[ht,mt]=w(J.c+X*Math.cos(K+Z),.06);return[ht,Lt(Mt+X*Math.sin(K+Z)),mt]},yt=u(w);i.face("tan",[yt[0],0,yt[1]],j(lt+.05,-.012),j(lt+.95,-.008),j(lt+.95,.008),j(lt+.05,.012))}}},m=[-6.1,0,6.1].map(w=>({c:w,w:3.5,top:6.9})),y=[{c:-3,w:3,top:6.6}],S=Jt.matrix(0,Lt(0),0).scale(new B(1,_h,1));i.add("cream",_(-10.6,10.6,8,m,1.1),S);for(const w of[-10.6,9.5]){const I=new Xt().makeRotationY(Math.PI/2).setPosition(w,0,0);i.add("cream",_(-7,-1.1,8,y,1.1).applyMatrix4(I),S)}g(c(0),-10.6,10.6,0,8,m);for(const w of[-10.6,10.6])g(h(w),-7,0,0,8,y);for(const w of[-9.15,-3.05,3.05,9.15])d("cream",c(0),w,2.9,4.95,5.25,.15);const v=Jt.rect(-7,0,-10.6,10.6);i.walls("cream",s(v),n,Lt(-.02)),i.cap("stone",v,Lt(-.02)),i.cap("tan",Jt.rect(-4.8,-1.1,-9.5,9.5),Lt(7.6),[],!0),o("shade",-7,-4.8,-9.5,9.5,-.02,7.6);for(const w of[-6.1,0,6.1])f("cream",c(-4.8),w,2.4,0,4.2,.06),f("glass",c(-4.8),w,1.6,0,3.6,.12),f("glass",c(-4.8),w,1.8,4.6,5.9,.12,.8);const A=Jt.rect(-20,0,-10.6,10.6);i.walls("cream",A,Lt(8),Lt(17.4)),i.cap("cream",A,Lt(8),[],!0),i.walls("salmon",s(Jt.rect(-20,-7,-10.6,10.6)),n,Lt(8)),i.band("cream",A,Lt(8),Lt(8.55),.35),i.band("cream",A,Lt(16.1),Lt(16.4),.2),i.band("cream",A,Lt(17.4),Lt(17.75),.45),i.band("cream",A,Lt(17.75),Lt(18.1),.75);for(const w of[-9.15,-3.05,3.05,9.15]){for(const I of[-.62,.62])d("white",c(0),w+I,.72,8.55,9.7,.45),d("white",c(0),w+I,.55,9.7,15.75,.28),d("white",c(0),w+I,.85,15.75,16.1,.42);f("salmon",c(0),w,.5,9.8,15.7)}for(const w of[-6.1,0,6.1]){f("tan",c(0),w,3.1,9.6,15,.05,1.55),f("cream",c(0),w,2.55,9.7,14.6,.1,1.27),f("glass",c(0),w,1.95,9.9,14.2,.15,.97);for(const I of[-.33,.33])f("white",c(0),w+I,.1,9.9,13.1,.2);f("white",c(0),w,2,13.05,13.25,.21);for(let I=-3;I<=3;I++)d("white",c(0),w+I*.3,.14,8.6,9.5,.3);d("white",c(0),w,2.3,9.5,9.75,.4);for(const I of[-1.3,1.3])f("salmon",c(0),w+I,1.1,14.8,16);f("tan",c(0),w,.9,14.85,15.95,.12,.45)}let b=-4.6;for(const w of[6,8,2,7]){for(let I=0;I<w;I++,b+=.36)f("slate",c(0),b,.2,16.62,16.98,.07);b+=.32}for(const w of[-1,1]){const I=w<0?Jt.rect(-20,-7,-16.4,-10.6):Jt.rect(-20,-7,10.6,16.4);i.walls("cream",s(I),n,Lt(8)),i.walls("salmon",I,Lt(8),Lt(16)),i.band("cream",I,Lt(8),Lt(8.5),.3),i.band("cream",I,Lt(15.2),Lt(15.7),.25),i.band("cream",I,Lt(15.9),Lt(16.45),.65);const R=c(-7),V=h(w*16.4),q=w*13.3;g(R,w<0?-16.4:10.6,w<0?-10.6:16.4,0,8),g(V,-20,-7,0,8),p(R,q,9.6,1.5,2.9),p(R,q,4.6,1.2,2.2),f("glass",R,q,1.5,-.3,2.9,.1);for(const k of[-18,-13.5,-9])p(V,k,9.6,1.4,2.9),p(V,k,4.4,1.2,2.2);for(const k of[w*11.05,w*15.95])d("cream",R,k,.65,8.5,15.2,.2);for(const k of[-19.6,-7.4])d("cream",V,k,.65,8.5,15.2,.2)}for(const w of[-10.6,10.6])f("salmon",h(w),-3.5,5.6,9,15.7,.05),p(h(w),-3.5,9.6,1.4,2.9);const T=(w,I,R,V)=>{d("cream",w,(I+R)/2,R-I,V,V+1.25,-.4),d("white",w,(I+R)/2,R-I+.1,V+1.25,V+1.45,.1);const q=Math.floor((R-I)/1.1);for(let k=0;k<q;k++){const J=I+(k+.5)*(R-I)/q,lt=pt=>{const[K,j]=w(J+.42*Math.cos(pt),.06);return[K,Lt(V+.65+.42*Math.sin(pt)),j]},Mt=u(w);i.face("salmon",[Mt[0],0,Mt[1]],...Array.from({length:8},(pt,K)=>lt(K*Math.PI/4)))}};T(c(0),-10.6,10.6,18.1);for(const w of[-10.6,10.6])T(h(w),-20,-.4,18.1);for(const w of[-1,1])T(c(-7),w<0?-16.4:11,w<0?-11:16.4,16.45),T(h(w*16.4),-20,-7.4,16.45);const U=new Fn;U.moveTo(-7.8,0),U.lineTo(7.8,0),U.quadraticCurveTo(5,.1,4.6,1.3),U.lineTo(-4.6,1.3),U.quadraticCurveTo(-5,.1,-7.8,0),i.add("cream",new Zn(U,{depth:.35,bevelEnabled:!1,curveSegments:6}),Jt.matrix(.02,Lt(19.3),0));for(const w of[-3.4,3.4])f("salmon",c(.02),w,1,19.5,20.45,.06,.5);const M=new Fn;M.moveTo(-5,0),M.lineTo(5,0),M.quadraticCurveTo(3,.15,2.5,1.1),M.quadraticCurveTo(2.2,2.15,0,2.2),M.quadraticCurveTo(-2.2,2.15,-2.5,1.1),M.quadraticCurveTo(-3,.15,-5,0),i.add("salmon",new Zn(M,{depth:.55,bevelEnabled:!1,curveSegments:6}),Jt.matrix(.08,Lt(19.3),0)),f("cream",c(.08),0,1.5,19.6,21.15,.07,.3),f("bronze",c(.08),0,1.1,19.75,20.5,.12,.4);for(const w of[-.6,-.2,.2,.6])o("bronze",-.4,0,w-.13,w+.13,21.3,w*w>.2?21.85:22.05);o("bronze",-.45,.05,-.8,.8,21.25,21.55),i.roof("coppi","tan",Jt,[-20,-.6,-10.2,10.2],Lt(17.6),Lt(19.9),{hip1:7,over:0});for(const w of[-1,1])i.roof("coppi","tan",Jt,w<0?[-20,-7.4,-16,-10.6]:[-20,-7.4,10.6,16],Lt(16.2),Lt(17.8),{hip1:3,over:0});const x=[[-16.4,16.45],[-13.3,17.9],[-10.7,16.5],[-10.6,17.7],[0,20],[10.6,17.7],[10.7,16.5],[13.3,17.9],[16.4,16.45]];for(let w=1;w<x.length;w++){const[I,R]=[x[w-1],x[w]],V=(k,J,lt)=>Jt.p3(J,Lt(k[1]+lt),k[0]),q=[-u(c(0))[0],0,-u(c(0))[1]];i.face("slate",q,V(I,-20.05,-.4),V(R,-20.05,-.4),V(R,-20.05,.35),V(I,-20.05,.35)),i.face("slate",[0,1,0],V(I,-20.05,.35),V(R,-20.05,.35),V(R,-19.5,.35),V(I,-19.5,.35)),i.face("slate",[-q[0],0,-q[2]],V(I,-19.5,-.4),V(R,-19.5,-.4),V(R,-19.5,.35),V(I,-19.5,.35))}const L=(w,I=0)=>Jt.p2(-20-I,w);f("tan",L,0,21.2,8,17.35,.03);for(const w of[-13.5,13.5])f("tan",L,w,5.8,8,15.95,.03);l(Jt.rect(-20.7,.8,-11.4,11.4),20.4),l(Jt.rect(-1,.8,-5.2,5.2),22.1);for(const w of[-1,1])l(w<0?Jt.rect(-20.7,-6.3,-17.1,-11.4):Jt.rect(-20.7,-6.3,11.4,17.1),18);const F=[Jt.p2(-44,-12.6),Jt.p2(-32,-12.6),...Array.from({length:15},(w,I)=>{const R=-Math.PI/2+Math.PI*(I+1)/16;return Jt.p2(-32+12.4*Math.cos(R),12.6*Math.sin(R))}),Jt.p2(-32,12.6),Jt.p2(-44,12.6)];a("white",F,15.6),i.band("slate",F,Lt(15.45),Lt(15.85),.3);const C=Jt.p3(-32,Lt(17),0);F.forEach((w,I)=>{const R=F[(I+1)%F.length];i.face("slate",[0,1,0],[w[0],Lt(15.85),w[1]],[R[0],Lt(15.85),R[1]],C)}),l(Tr(F,.4),17);for(const w of[-1,1]){const I=w*9,R=w*(w<0?16.4:17),V=r([-20,I],[-20,R],[-44,R],[-44,I]);i.walls(w<0?"white":"tan",s(V),n,(q,k)=>{const J=(q-Jt.p2(0,0)[0])*Math.cos(52*Math.PI/180)+(k-Jt.p2(0,0)[1])*Math.sin(52*Math.PI/180);return Lt(Math.abs(J-R)<.1?9.3:Math.abs(J-I)<.1?11:9.3+1.7*(R-J)/(R-I))}),i.face("slate",[0,1,0],Jt.p3(-20,Lt(11),I),Jt.p3(-44,Lt(11),I),Jt.p3(-44,Lt(9.3),R),Jt.p3(-20,Lt(9.3),R));for(const q of[-23,-27.5,-32,-36.5])f("glass",h(R),q,1.2,6.2,8.2,.07);l(r([-20.7,w*8.9],[-20.7,R+w*.2],[-44,R+w*.2],[-44,w*8.9]),11)}const O=Jt.rect(-60.5,-44,-13.7,12);i.walls("tan",s(O),n,Lt(21)),i.band("white",O,Lt(20.7),Lt(21.2),.3),i.roof("slate","tan",Es(...Jt.p2(-52.25,-.85),142),[-12.85,12.85,-8.25,8.25],Lt(21.2),Lt(22.7),{over:.3});for(const w of[-7,0,6])f("glass",(I,R=0)=>Jt.p2(-60.5-R,I),w,1.6,16.8,18.8,.07);for(const w of[-57,-49])f("glass",h(-13.7),w,1.4,15.8,18.3,.07);l(Tr(O,.4),22.8);const z=Jt.rect(-60.5,-44,12,20.5);a("white",z,13.8,"slate"),i.band("slate",z,Lt(13.8),Lt(14.15),.15);for(const w of[-56,-49])f("glass",h(20.5),w,1.2,11.4,13,.07);l(Tr(z,.2),14.2);for(let w=0;w<9;w++)a("stone",Jt.rect(w*.42,(w+1)*.42,-8.9,8.9),-.02-w*.24);for(const w of[-10.1,10.1])a("salmon",Jt.rect(.05,3.9,w-1.2,w+1.2),-.5,"stone");l(Jt.rect(.8,4,-11.4,11.4),0);for(const[w,I,R]of[[-9,-29,-16.4],[-7.9,16.4,27]]){const V=Jt.rect(w-.6,w,I,R);a("cream",V,4.6),i.band("white",V,Lt(4.6),Lt(4.9),.2);const q=c(w),k=4,J=(R-I)/k;for(let lt=0;lt<k;lt++){const Mt=I+(lt+.5)*J;lt===(I<0?k-1:0)?f("glass",q,Mt,1.7,-.6,3,.07,.85):f("salmon",q,Mt,J-.8,.9,3.9)}for(let lt=I+.3;lt<R;lt+=.55)d("white",q,lt,.2,4.9,5.6,-.3);d("white",q,(I+R)/2,R-I,5.6,5.85,-.45),l(Jt.rect(w-.8,w+.2,I-.3,R+.3),5.9)}}function Y1(i){const t=new G1,e=[];q1(t,i,e),W1(t,i,e);const n=(r,o=.9,a=null)=>new pn({color:r,roughness:o,metalness:0,map:a});return{object:t.build({cream:n(16049862),salmon:n(15764064),coppi:n(15313016,.9,Oe("roof")),slate:n(7432802),shade:n(12413518),tan:n(14861203),white:n(15723488),stone:n(12564649),glass:n(5398636,.85),bronze:n(6126185)}),obstacles:e}}const K1={name:"rendano",replace:["ab7965ad4c674ad8-1","e4d789a1a0674007-0","1e56d489a69349ab-0"],build:Y1},vh=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,vr=(i,t,e)=>typeof i=="number"?i:i(t,e);function xh(i,t,e){const n=e*Math.PI/180,s=Math.sin(n),r=Math.cos(n),o=(h,u)=>[i+s*h+r*u,t-r*h+s*u],a=(h,u,f)=>{const[d,p]=o(h,f);return[d,u,p]};return{p2:o,p3:a,rect:(h,u,f,d)=>[o(h,f),o(u,f),o(u,d),o(h,d)],matrix:(h,u,f)=>new Xt().makeRotationY(-n).setPosition(...a(h,u,f))}}let $1=class{parts=new Map;loose=new Map;tri(t,e,n,s){this.loose.has(t)||this.loose.set(t,[]),this.loose.get(t).push(...e,...n,...s)}quad(t,e,n,s,r){this.tri(t,e,n,s),this.tri(t,e,s,r)}face(t,e,...n){const[s,r,o]=n.map(c=>new B(...c)),l=r.sub(s).cross(o.sub(s)).dot(new B(...e))<0?[...n].reverse():n;for(let c=1;c<l.length-1;c++)this.tri(t,l[0],l[c],l[c+1])}add(t,e,n){const s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}walls(t,e,n,s,r=!1){const o=(vh(e)>0?1:-1)*(r?-1:1);e.forEach((a,l)=>{const c=e[(l+1)%e.length],h=[(c[1]-a[1])*o,0,(a[0]-c[0])*o];this.face(t,h,[a[0],vr(n,...a),a[1]],[c[0],vr(n,...c),c[1]],[c[0],vr(s,...c),c[1]],[a[0],vr(s,...a),a[1]])})}cap(t,e,n,s=[],r=!1){const o=l=>l.map(c=>new dt(...c)),a=[...e,...s.flat()];for(const l of Ie.triangulateShape(o(e),s.map(o)))this.face(t,[0,r?-1:1,0],...l.map(c=>[a[c][0],n,a[c][1]]))}prism(t,e,n,s,r=t){this.walls(t,e,n,s),this.cap(r,e,s)}band(t,e,n,s,r){const o=sn(e,r);this.walls(t,o,n,s),this.cap(t,o,s,[e]),this.cap(t,o,n,[e],!0)}roof(t,e,n,[s,r,o,a],l,c,{hip0:h=0,hip1:u=0,over:f=.35,ridgeV:d=(o+a)/2}={}){const p=(c-l)/Math.max(d-o,a-d),_=p*f,g=s-f,m=r+f,y=o-f,S=a+f,v=l-_,A=n.p3(h?s+h:g,c,d),b=n.p3(u?r-u:m,c,d),T=[n.p3(g,v,y),n.p3(m,v,y),n.p3(m,v,S),n.p3(g,v,S)],U=[0,1,0];this.face(t,U,T[0],T[1],b,A),this.face(t,U,T[3],T[2],b,A);const M=(L,F,C,O,z,w)=>{if(L)return this.face(t,U,C,O,z);const I=n.p3(w,0,0),R=n.p3(0,0,0);this.face(e,[I[0]-R[0],0,I[2]-R[2]],n.p3(F,l,o),n.p3(F,l,a),n.p3(F,c,d))};M(h,s,T[0],T[3],A,-1),M(u,r,T[1],T[2],b,1);const x=[0,-1,0];this.face(t,x,T[0],T[1],b,A),this.face(t,x,T[3],T[2],b,A)}panel(t,e,n,s,r,o,a=.06,l=0){const c=Math.hypot(...o),h=[o[0]/c*a,o[1]/c*a],u=(d,p)=>[e[0]+(n[0]-e[0])*d+h[0],p,e[1]+(n[1]-e[1])*d+h[1]],f=l?Array.from({length:9},(d,p)=>{const _=Math.PI*p/8;return u((1+Math.cos(_))/2,r-l+l*Math.sin(_))}):[u(1,r),u(0,r)];this.face(t,[o[0],0,o[1]],u(0,s),u(1,s),...f)}build(t){const e=new In;for(const n of new Set([...this.parts.keys(),...this.loose.keys()])){const s=this.parts.get(n)??[],r=this.loose.get(n);if(r){const a=new oe;a.setAttribute("position",new Gt(r,3)),a.computeVertexNormals(),s.push(a)}if(!t[n])throw new Error(`Materiale mancante: ${n}`);const o=new ve(J1(Hs(s)),t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}};function J1(i,t=4.8){const e=i.getAttribute("position"),n=new Float32Array(e.count*2),[s,r,o]=[new B,new B,new B],a=new B,l=new B,c=new B(0,1,0);for(let h=0;h<e.count;h+=3){const u=[s,r,o].map((f,d)=>f.fromBufferAttribute(e,h+d));a.subVectors(r,s).cross(l.subVectors(o,s)).normalize(),l.crossVectors(c,a),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),a.cross(l),u.forEach((f,d)=>{n[2*(h+d)]=f.dot(l)/t,n[2*(h+d)+1]=f.dot(a)/t})}return i.setAttribute("uv",new be(n,2))}function sn(i,t){const e=vh(i)>0?1:-1,n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,(r[0]-o[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),l=s(r,i[(o+1)%n]),c=t/Math.max(.35,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*c,r[1]+(a[1]+l[1])*c]})}const Mh=[-88.2,-305.7],wt=xh(...Mh,75),ui=xh(...Mh,165),fi=[[-97.1,-356.5],[-59.9,-366.7],[-48.8,-324.7],[-60.9,-321.7],[-69.2,-351],[-97.1,-343],[-89,-312.7],[-99.4,-309.4],[-107,-336.9],[-109.3,-336.2],[-113,-349.9]],di=[[-117.9,-400.2],[-113.4,-388.4],[-121.2,-385.4],[-120.3,-382.4],[-86.5,-393.2],[-83.6,-384.4],[-86.4,-383.5],[-83.9,-376.6],[-89,-374.6],[-91.3,-382.1],[-104.6,-378],[-103.2,-375.5],[-101.5,-376],[-97.1,-356.5],[-113,-349.9],[-122.7,-345.2],[-127.1,-353.6],[-141.7,-391.8],[-127.2,-397.4],[-126.8,-396.5]],Lo=[[-129.5,-388.9],[-127.8,-384.9],[-122.2,-387],[-124.4,-391]],Rn=[[-30.9,-317.4],[-37.4,-315.3],[-42.6,-331.4],[-39.1,-332.8],[-34.2,-327.7]],qn=[[-43.7,-299.7],[-49.9,-297.8],[-51.4,-303.2],[-45.3,-304.9]],un=(i,t=null,e=.92)=>new pn({color:i,map:t,roughness:e}),Io=([i,t],e)=>e.reduce((n,s,r)=>{const o=e[(r+1)%e.length];return s[1]>t!=o[1]>t&&i<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]?!n:n},!1);function fn(i,t,e,n){const s=i.p2(...t),r=i.p2(...e),o=i.p2(...n),a=i.p2(0,0);return{a:s,b:r,out:[o[0]-a[0],o[1]-a[1]],len:Math.hypot(r[0]-s[0],r[1]-s[1])}}const Mi=(i,t)=>[i.a[0]+(i.b[0]-i.a[0])*t,i.a[1]+(i.b[1]-i.a[1])*t];function Ue(i,t,e,n,s,r,o=!1,a="trim"){const l=(c,h,u,f,d)=>i.panel(c,Mi(t,(e-h)/t.len),Mi(t,(e+h)/t.len),u,f,t.out,d,o?h:0);l(a,s/2+.22,n-.22,n+r+.22,.06),l("dark",s/2,n,n+r,.11)}function Nr(i,t,e,n,s,r,o){const a=Math.hypot(...e.out),[l,c]=Mi(e,n/e.len),h=new ei().setFromUnitVectors(new B(0,0,1),new B(e.out[0]/a,0,e.out[1]/a));i.add(t,new ti(r,16),new Xt().compose(new B(l+e.out[0]/a*o,s,c+e.out[1]/a*o),h,new B(1,1,1)))}function Do(i,t,e,n,s){Nr(i,"trim",t,e,n,s+.22,.07),Nr(i,"dark",t,e,n,s,.11)}function Z1(i,t,e,n,s,r,o,a,l){const c=[[s,o],[r,o],[r,a],[(s+r)/2,l],[s,a]],h=m=>c.map(([y,S])=>wt.p3(m,S,y)),u=h(e),f=h(n),d=wt.p3(-1,0,0),p=wt.p3(0,0,0),_=[d[0]-p[0],0,d[2]-p[2]];i.face(t,_,...u),i.face(t,[-_[0],0,-_[2]],...f);const g=wt.p3((e+n)/2,(o+a)/2,(s+r)/2);u.forEach((m,y)=>{const S=(y+1)%u.length,v=[(m[0]+u[S][0])/2-g[0],(m[1]+u[S][1])/2-g[1],(m[2]+u[S][2])/2-g[2]];i.face(t,v,m,u[S],f[S],f[y])})}function Ml(i,t,e,n){const s=t*1.5,r=8,o=Math.acos((s-t)/s);i.moveTo(-t,e),i.lineTo(t,e);for(let a=0;a<=r;a++)i.lineTo(t-s+s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));for(let a=r-1;a>=0;a--)i.lineTo(s-t-s*Math.cos(o*a/r),n+s*Math.sin(o*a/r));return i}const j1={name:"san-domenico",replace:["25dc88463fea4fdc-3","25dc88463fea4fdc-1","25dc88463fea4fdc-2","25dc88463fea4fdc-4"],build(i){const t=new $1,e=(X,Z)=>i(X,Z)-1.5,n=i(...wt.p2(-2,0)),s=[],r=(X,Z,ht)=>s.push({ring:X,top:Z,...ht?{holes:ht}:{}}),o=(X,Z,ht)=>t.prism(X,wt.rect(...Z),e,ht,"tiles"),a=-.4,l=n+14,c=n+17.3;t.walls("church",wt.rect(.3,26.5,-7,6.2),e,l),t.roof("tiles","church",wt,[.7,26.5,-7,6.2],l,c),t.band("trim",wt.rect(.3,26.5,-7,6.2),l-.75,l-.35,.18);for(const[X,Z]of[[6.2,1],[-7,-1]]){const ht=fn(wt,[0,X],[26.5,X],[0,Z]);for(const mt of[9.5,15.7,21.9])Ue(t,ht,mt,l-5.2,1.9,3.1)}Z1(t,"church",-.05,.75,-7.05,6.25,n-1.5,l+.5,c+.65);for(const X of[-1,1]){const Z=wt.p3(-.2,l+.5,a+X*6.75),ht=wt.p3(-.2,c+.65,a),mt=wt.p3(.9,c+.65,a),N=wt.p3(.9,l+.5,a+X*6.75),et=tt=>[tt[0],tt[1]+.12,tt[2]];t.face("trim",[0,1,0],et(Z),et(ht),et(mt),et(N))}const h=fn(wt,[0,-7],[0,6.2],[-1,0]),u=a+7;t.add("trim",new pe(.12,1.1,.12),wt.matrix(.3,c+1.3,a)),t.add("trim",new pe(.6,.12,.12),wt.matrix(.3,c+1.5,a));const f=(X,Z,ht,mt,N,et,tt)=>{const rt=Ml(new Fn,Z,0,ht);mt&&rt.holes.push(Ml(new Dr,mt,.02,N)),t.add(X,new Zn(rt,{depth:et,bevelEnabled:!1}),wt.matrix(tt,n-.05,a))};f("trim",3.1,4.9,2.5,4.8,.65,-.02),f("church",2.5,4.8,2,4.6,.4,-.02),f("trim",2,4.6,1.55,4.3,.25,-.02),f("wood",1.55,4.3,0,0,.1,-.02);const d=n+11.7;Nr(t,"dark",h,u,d,2.45,.1);for(const[X,Z,ht]of[[3,.27,32],[2.5,.17,32],[.55,.14,12]])t.add("trim",new ts(X,Z,6,ht),wt.matrix(-.3,d,a));for(let X=0;X<16;X++){const Z=X*Math.PI/8,ht=new pe(1.9,.13,.12).translate(1.5,0,0).rotateZ(Z);t.add("trim",ht,wt.matrix(-.25,d,a)),t.add("trim",new ts(.4,.07,4,8).translate(Math.cos(Z)*2.1,Math.sin(Z)*2.1,0),wt.matrix(-.25,d,a))}for(const[X,Z]of[[-6.95,a-3.25],[a+3.25,6.15]]){t.walls("church",wt.rect(-1.15,.1,X,Z),e,n+6),t.face("tiles",[0,1,0],wt.p3(-1.45,n+6,X),wt.p3(-1.45,n+6,Z),wt.p3(0,n+6.9,Z),wt.p3(0,n+6.9,X));for(const N of[X,Z])t.face("church",wt.p3(0,0,N===X?-1:1).map((et,tt)=>et-wt.p3(0,0,0)[tt]),wt.p3(-1.15,n+6,N),wt.p3(0,n+6,N),wt.p3(0,n+6.72,N));t.band("trim",wt.rect(-1.15,-.05,X+.02,Z-.02),n+4.5,n+4.75,.12);const ht=fn(wt,[-1.15,X],[-1.15,Z],[-1,0]);for(const N of[.28,.72])Do(t,ht,ht.len*N,n+3.2,.25);const mt=(N,et)=>{const[tt,rt]=Mi(ht,N);return[tt+ht.out[0]*.08,et,rt+ht.out[1]*.08]};t.face("trim",[ht.out[0],0,ht.out[1]],mt(.08,n+4.75),mt(.92,n+4.75),mt(.5,n+5.85))}r(wt.rect(-1.6,26.5,-7.4,6.6),c+2),o("church",[6.6,24,6.2,12.55],n+4.6),t.face("tiles",[0,1,0],wt.p3(6.3,n+4.5,12.75),wt.p3(24,n+4.5,12.75),wt.p3(24,n+6.3,6.25),wt.p3(6.3,n+6.3,6.25)),t.face("church",wt.p3(-1,0,0).map((X,Z)=>X-wt.p3(0,0,0)[Z]),wt.p3(6.6,n+4.6,6.2),wt.p3(6.6,n+4.6,12.55),wt.p3(6.6,n+6.3,6.2)),r(wt.rect(7.6,24,6.6,12.6),n+6.3);const p=32.5,_=.2,g=n+14.2;t.walls("church",wt.rect(26.4,39,-7,7),e,g),t.band("trim",wt.rect(26.4,39,-7,7),g-.6,g-.2,.18);const m=sn(wt.rect(26.4,39,-7,7),.4),y=wt.rect(p-4.6,p+4.6,_-4.6,_+4.6);m.forEach((X,Z)=>{const ht=(Z+1)%4;t.face("tiles",[0,1,0],[X[0],g-.1,X[1]],[m[ht][0],g-.1,m[ht][1]],[y[ht][0],n+16.4,y[ht][1]],[y[Z][0],n+16.4,y[Z][1]])});for(const[X,Z,ht]of[[[26.4,7],[39,7],[0,1]],[[39,7],[39,-7],[1,0]]]){const mt=fn(wt,X,Z,ht);Ue(t,mt,mt.len/2,n+10,1.7,2.6,!0)}const[S,v]=wt.p2(p,_),A=-75*Math.PI/180,b=(X,Z,ht,mt,N,et=!1)=>{const tt=1/Math.cos(Math.PI/8),rt=new Ge(ht/2*tt,Z/2*tt,N-mt,8,1,et).rotateY(Math.PI/8+A);return t.add(X,rt.toNonIndexed(),new Xt().makeTranslation(S,(mt+N)/2,v)),rt},T=(X,Z)=>{const ht=Z*Math.PI/4,mt=X/2,N=mt*Math.tan(Math.PI/8),et=[Math.cos(ht),Math.sin(ht)],tt=[-et[1],et[0]];return fn(wt,[p+et[0]*mt-tt[0]*N,_+et[1]*mt-tt[1]*N],[p+et[0]*mt+tt[0]*N,_+et[1]*mt+tt[1]*N],et)};b("church",10.8,10.8,n+13.8,n+20.8),b("trim",11.3,11.3,n+16.4,n+17),b("trim",11.2,11.2,n+20.4,n+20.9),b("tiles",11.9,11.9,n+20.9,n+21.35),b("church",9.9,9.9,n+21.3,n+23.2),b("trim",10.4,10.4,n+23.1,n+23.5);for(let X=0;X<8;X++){const Z=T(10.8,X);Ue(t,Z,Z.len/2,n+17.2,X%2?.9:1.4,X%2?2:2.9,!0),Do(t,T(9.9,X),Z.len*.46,n+22.2,.55);const ht=(X+.5)*Math.PI/4;for(const[et,tt,rt,it]of[[5.85,"trim",n+17,3.9],[5.55,"trim",n+21.3,2.2]])t.add(tt,new pe(.55,it,.55).rotateY(-ht),wt.matrix(p+Math.cos(ht)*et,rt+it/2,_+Math.sin(ht)*et));const[mt,N]=wt.p2(p+Math.cos(ht)*5.55,_+Math.sin(ht)*5.55);t.add("trim",new Ur([[0,0],[.25,0],[.14,.25],[.36,.65],[.12,.95],[0,1.25]].map(et=>new dt(...et)),6),new Xt().makeTranslation(mt,n+23.45,N))}const U=n+23.4,M=6.1,x=4.8,L=Array.from({length:9},(X,Z)=>{const ht=Z/8*1.33;return new dt(x*Math.cos(ht),M*Math.sin(ht)/Math.sin(1.33))}),F=new Ur(L,16,A).toNonIndexed();F.computeVertexNormals(),t.add("copper",F,new Xt().makeTranslation(S,U,v));for(let X=0;X<16;X++){const Z=A+X*Math.PI/8,ht=new ql(L.map(mt=>new B(Math.sin(Z)*mt.x,mt.y,Math.cos(Z)*mt.x)));t.add("copper",new Bs(ht,8,X%2?.05:.08,3),new Xt().makeTranslation(S,U,v))}const C=U+M;b("trim",3.5,3.3,C-.35,C+.25),b("church",2.4,2.4,C+.2,C+2.5),b("trim",3.1,3.1,C+2.4,C+2.75);for(let X=0;X<8;X++){const Z=T(2.4,X);Ue(t,Z,Z.len/2,C+.6,.45,1.4,!0)}t.add("copper",new jn(1.35,12,5,0,Math.PI*2,0,Math.PI/2),new Xt().makeTranslation(S,C+2.7,v)),t.add("copper",new Ge(.15,.3,.9,6),new Xt().makeTranslation(S,C+4.4,v)),t.add("copper",new jn(.4,8,6),new Xt().makeTranslation(S,C+5.1,v)),t.add("lead",new pe(.1,1.3,.1),wt.matrix(p,C+6,_)),t.add("lead",new pe(.65,.1,.1),wt.matrix(p,C+6.25,_)),r(wt.rect(26.5,39.4,-7.4,7.4),n+16.6);for(const[X,Z]of[[6.2,n+24.7],[5,U+3.6],[3.9,C+.3],[1.8,C+6.7]])r(Array.from({length:12},(ht,mt)=>wt.p2(p+X*Math.cos(mt*Math.PI/6),_+X*Math.sin(mt*Math.PI/6))),Z);const O=sn(qn,.05),z=sn(qn,-.4),w=sn(qn,-.55);t.walls("brick",O,e,n+11.4),t.cap("trim",O,n+11.4),t.walls("brick",z,n+11.2,n+16),t.band("trim",z,n+15.6,n+16.05,.25),t.cap("trim",z,n+16),t.walls("brick",w,n+15.8,n+21),t.band("trim",w,n+20.6,n+21.2,.45);const I=sn(qn,-.95);t.walls("brick",I,n+21,n+22.4),t.band("trim",I,n+22.2,n+22.5,.35);const R=sn(qn,-.65),V=[qn.reduce((X,Z)=>X+Z[0],0)/4,qn.reduce((X,Z)=>X+Z[1],0)/4];R.forEach((X,Z)=>{const ht=R[(Z+1)%4];t.face("lead",[(X[0]+ht[0])/2-V[0],1,(X[1]+ht[1])/2-V[1]],[X[0],n+22.5,X[1]],[ht[0],n+22.5,ht[1]],[V[0],n+24.1,V[1]]);for(const[mt,N,et,tt]of[[w,n+17,1.3,2.9],[z,n+12.3,.8,1.7]]){const rt=mt[Z],it=mt[(Z+1)%4],H=[(rt[0]+it[0])/2-V[0],(rt[1]+it[1])/2-V[1]],Q=Math.hypot(it[0]-rt[0],it[1]-rt[1]);Ue(t,{a:rt,b:it,out:H,len:Q},Q/2,N,et,tt,!0),mt===w&&Nr(t,"dark",{a:I[Z],b:I[(Z+1)%4],out:H,len:Q-1.1},(Q-1.1)/2,n+21.7,.35,.07)}}),t.add("lead",new Ge(.07,.07,1.9,5),new Xt().makeTranslation(V[0],n+24.9,V[1])),t.add("lead",new jn(.32,8,6),new Xt().makeTranslation(V[0],n+24.6,V[1])),r(sn(qn,.5),n+26),t.prism("stone",[wt.p2(24.4,7),wt.p2(34.6,7),wt.p2(34.6,22.6),[-59.2,-289.9],[-61.4,-299.9]],e,n+11.5,"tiles"),t.roof("tiles","stone",ui,[7,22.6,-34.6,-24.2],n+11.5,n+14.3);const q=fn(wt,[24,22.6],[34.6,22.6],[0,1]);Ue(t,q,5.3,n+8.6,1.3,2.1,!0),Ue(t,q,5.3,n+3.6,1.4,2);const k=fn(wt,[34.6,22.6],[34.6,7],[1,0]);for(const X of[3,7.5])for(const Z of[3,7.5])Ue(t,k,X,n+Z,1.1,1.8);r(wt.rect(23.7,35,7.4,23),n+14.4);for(const[X,Z,ht]of[[[39,47,.2,8.6],n+10.8,n+13.6],[[39,50,-8.1,.2],n+11.3,n+14.3]]){o("white",X,Z),t.roof("tiles","white",wt,X,Z,ht,{over:.3});const mt=fn(wt,[X[1],X[3]],[X[1],X[2]],[1,0]);Do(t,mt,mt.len/2,Z+.2,.55),Ue(t,mt,mt.len/2,n+5.2,1.3,2.8,!0);for(const N of[.2,.8])Ue(t,mt,mt.len*N,n+1.6,.8,1.3);t.band("trim",wt.rect(...X),Z-.3,Z-.05,.12),r(wt.rect(X[0],X[1]+.35,X[2]-.3,X[3]+.3),ht)}o("white",[41.3,47.3,8.6,12.4],n+5.6),t.roof("tiles","white",wt,[41.3,47.3,8.6,12.4],n+5.6,n+8,{hip0:2.2,hip1:2.2}),Ue(t,fn(wt,[47.3,12.4],[47.3,8.6],[1,0]),1.9,n+1.5,.9,2.2,!0),r(wt.rect(41,47.7,9,12.8),n+8);const J=i(-33,-318)+5.8;for(const[X,Z,ht]of[[Rn[0],Rn[4],[.95,.31]],[Rn[4],Rn[3],[.72,-.69]]]){const mt={a:X,b:Z,out:ht,len:Math.hypot(Z[0]-X[0],Z[1]-X[1])};for(const N of[.3,.7])for(const et of[1.2,3.8])Ue(t,mt,mt.len*N,i(...Mi(mt,N))+et,.9,1.3)}t.prism("white",Rn,e,J,"tiles"),t.band("trim",Rn,J-.3,J-.05,.15),t.roof("tiles","white",ui,[-12,3,-57.2,-51],J,J+2.1,{hip0:2.5,hip1:2.5,over:.1});const lt={a:Rn[1],b:Rn[0],out:[2.1,6.5],len:6.8};Ue(t,lt,3.4,i(-34,-316)+.1,1.2,2.3,!0),r(sn(Rn,.4),J+2.2);const Mt=(X,Z)=>s.some(ht=>ht.top>Z&&Io(X,ht.ring)&&!(ht.holes??[]).some(mt=>Io(X,mt))),pt=(X,Z,ht,mt,N=!1)=>{const et=Math.sign(Ie.area(X.map(tt=>new dt(...tt))))*(N?-1:1);X.forEach((tt,rt)=>{const it=X[(rt+1)%X.length],H=Math.hypot(it[0]-tt[0],it[1]-tt[1]),Q=[(it[1]-tt[1])/H*et,(tt[0]-it[0])/H*et],at=Math.floor((H-1)/3.6),Tt={a:tt,b:it,out:Q,len:H};for(let Et=0;Et<at;Et++){const D=H/2+(Et-(at-1)/2)*3.6,[E,W]=Mi(Tt,D/H),nt=[E+Q[0]*.8,W+Q[1]*.8];for(const ft of mt){const ct=Z-ft;ct>i(...nt)+.7&&!Mt(nt,ct)&&!ht.some(Dt=>Io(nt,Dt))&&Ue(t,Tt,D,ct,1.15,1.85)}}})},K=i(...wt.p2(15,-24))+12;t.walls("white",fi,e,K),t.cap("tiles",fi,K),t.band("trim",fi,K-.45,K-.15,.2),t.roof("tiles","white",wt,[-12.3,43,-51.5,-38.4],K,K+3.2,{hip0:6,hip1:6.5}),t.roof("tiles","white",ui,[-45,-8.3,-43,-30.3],K,K+3.2),t.roof("tiles","white",ui,[-45,-6.8,-1.1,10],K,K+2.8,{hip1:4}),pt(fi,K,[di],[2.9,6.5]),pt(fi,K,[di,wt.rect(0,31,-39.5,-6)],[10]);for(const[X,Z,ht]of[[[30.3,-8.2],[30.3,-38.5],[-1,0]],[[30.3,-38.5],[1,-38.5],[0,1]],[[1,-38.5],[1,-7],[1,0]]]){const mt=fn(wt,X,Z,ht),N=Math.floor(mt.len/3.7);for(let et=0;et<N;et++){const tt=(et+.5)*mt.len/N,rt=i(...Mi(mt,tt/mt.len));Ue(t,mt,tt,rt-.1,2.6,4,!0)}}const j=i(...wt.p2(-12,-75))+13.5;return t.walls("church",di,e,j),t.walls("church",Lo,e,j,!0),t.cap("tiles",di,j,[Lo]),t.band("trim",di,j-.45,j-.15,.2),t.roof("tiles","church",ui,[-96,-50,12.2,23.3],j,j+3,{hip0:5,hip1:5}),t.roof("tiles","church",wt,[-12.2,24,-83.2,-74.6],j,j+2.5,{hip1:4}),t.roof("tiles","church",ui,[-75,-51.5,-4.3,12.2],j,j+2.8,{hip1:6}),t.roof("tiles","church",ui,[-97,-83.2,4.6,13.4],j,j+2.2,{hip0:4}),t.roof("tiles","church",wt,[17,22.3,-74.6,-67.3],j,j+1.4,{hip1:2}),pt(di,j,[fi],[2.8,6.3,9.8]),r(sn(fi,.4),K+3.3),r(sn(di,.4),j+3.1,[Lo]),{object:t.build({church:un(15255202),white:un(16048573),stone:un(15125668,Oe("stone")),brick:un(14919810,Oe("stone")),tiles:un(15313016,Oe("roof")),copper:un(8822161,null,.88),trim:un(15983556),dark:un(4867135),wood:un(9066038),lead:un(11841700,Oe("roof"))}),obstacles:s}}},Sh=i=>i.reduce((t,e,n)=>{const s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,xr=(i,t,e)=>typeof i=="number"?i:i(t,e);function Yn(i,t,e){const n=e*Math.PI/180,s=Math.sin(n),r=Math.cos(n),o=(h,u)=>[i+s*h+r*u,t-r*h+s*u],a=(h,u,f)=>{const[d,p]=o(h,f);return[d,u,p]};return{p2:o,p3:a,rect:(h,u,f,d)=>[o(h,f),o(u,f),o(u,d),o(h,d)],matrix:(h,u,f)=>new Xt().makeRotationY(-n).setPosition(...a(h,u,f))}}class Q1{parts=new Map;loose=new Map;tri(t,e,n,s){this.loose.has(t)||this.loose.set(t,[]),this.loose.get(t).push(...e,...n,...s)}quad(t,e,n,s,r){this.tri(t,e,n,s),this.tri(t,e,s,r)}face(t,e,...n){const[s,r,o]=n.map(c=>new B(...c)),l=r.sub(s).cross(o.sub(s)).dot(new B(...e))<0?[...n].reverse():n;for(let c=1;c<l.length-1;c++)this.tri(t,l[0],l[c],l[c+1])}add(t,e,n){const s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}walls(t,e,n,s,r=!1){const o=(Sh(e)>0?1:-1)*(r?-1:1);e.forEach((a,l)=>{const c=e[(l+1)%e.length],h=[(c[1]-a[1])*o,0,(a[0]-c[0])*o];this.face(t,h,[a[0],xr(n,...a),a[1]],[c[0],xr(n,...c),c[1]],[c[0],xr(s,...c),c[1]],[a[0],xr(s,...a),a[1]])})}cap(t,e,n,s=[],r=!1){const o=l=>l.map(c=>new dt(...c)),a=[...e,...s.flat()];for(const l of Ie.triangulateShape(o(e),s.map(o)))this.face(t,[0,r?-1:1,0],...l.map(c=>[a[c][0],n,a[c][1]]))}prism(t,e,n,s,r=t){this.walls(t,e,n,s),this.cap(r,e,s)}band(t,e,n,s,r){const o=Ar(e,r);this.walls(t,o,n,s),this.cap(t,o,s,[e]),this.cap(t,o,n,[e],!0)}roof(t,e,n,[s,r,o,a],l,c,{hip0:h=0,hip1:u=0,over:f=.35,ridgeV:d=(o+a)/2}={}){const p=(c-l)/Math.max(d-o,a-d),_=p*f,g=s-f,m=r+f,y=o-f,S=a+f,v=l-_,A=n.p3(h?s+h:g,c,d),b=n.p3(u?r-u:m,c,d),T=[n.p3(g,v,y),n.p3(m,v,y),n.p3(m,v,S),n.p3(g,v,S)],U=[0,1,0];this.face(t,U,T[0],T[1],b,A),this.face(t,U,T[3],T[2],b,A);const M=(L,F,C,O,z,w)=>{if(L)return this.face(t,U,C,O,z);const I=n.p3(w,0,0),R=n.p3(0,0,0);this.face(e,[I[0]-R[0],0,I[2]-R[2]],n.p3(F,l,o),n.p3(F,l,a),n.p3(F,c,d))};M(h,s,T[0],T[3],A,-1),M(u,r,T[1],T[2],b,1);const x=[0,-1,0];this.face(t,x,T[0],T[1],b,A),this.face(t,x,T[3],T[2],b,A)}panel(t,e,n,s,r,o,a=.06,l=0){const c=Math.hypot(...o),h=[o[0]/c*a,o[1]/c*a],u=(d,p)=>[e[0]+(n[0]-e[0])*d+h[0],p,e[1]+(n[1]-e[1])*d+h[1]],f=l?Array.from({length:9},(d,p)=>{const _=Math.PI*p/8;return u((1+Math.cos(_))/2,r-l+l*Math.sin(_))}):[u(1,r),u(0,r)];this.face(t,[o[0],0,o[1]],u(0,s),u(1,s),...f)}build(t){const e=new In;for(const n of new Set([...this.parts.keys(),...this.loose.keys()])){const s=this.parts.get(n)??[],r=this.loose.get(n);if(r){const a=new oe;a.setAttribute("position",new Gt(r,3)),a.computeVertexNormals(),s.push(a)}if(!t[n])throw new Error(`Materiale mancante: ${n}`);const o=new ve(t_(Hs(s)),t[n]);o.name=n,o.castShadow=o.receiveShadow=!0,e.add(o)}return e}}function t_(i,t=4.8){const e=i.getAttribute("position"),n=new Float32Array(e.count*2),[s,r,o]=[new B,new B,new B],a=new B,l=new B,c=new B(0,1,0);for(let h=0;h<e.count;h+=3){const u=[s,r,o].map((f,d)=>f.fromBufferAttribute(e,h+d));a.subVectors(r,s).cross(l.subVectors(o,s)).normalize(),l.crossVectors(c,a),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),a.cross(l),u.forEach((f,d)=>{n[2*(h+d)]=f.dot(l)/t,n[2*(h+d)+1]=f.dot(a)/t})}return i.setAttribute("uv",new be(n,2))}function Ar(i,t){const e=Sh(i)>0?1:-1,n=i.length,s=(r,o)=>{const a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*e,(r[0]-o[0])/a*e]};return i.map((r,o)=>{const a=s(i[(o+n-1)%n],r),l=s(r,i[(o+1)%n]),c=t/Math.max(.35,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*c,r[1]+(a[1]+l[1])*c]})}const dn=(i,t=.92,e=null)=>new pn({color:i,roughness:t,metalness:0,map:e}),ue=([i,t,e,n])=>[[i,e],[t,e],[t,n],[i,n]],Uo=i=>i.flatMap((t,e)=>{const n=i[(e+1)%i.length],s=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3);return Array.from({length:s},(r,o)=>[t[0]+(n[0]-t[0])*o/s,t[1]+(n[1]-t[1])*o/s])}),Sl={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]},No=(i,t,e)=>i==="n"||i==="s"?[e,t]:[t,e];function e_(i){const t=new Q1,e=[],n=(H,Q)=>i(H,Q)-1.3,s=(H,Q,at=.5)=>e.push({ring:Ar(ue(H),at),top:Q}),r=(H,Q,at)=>{t.walls(H,Uo(ue(Q)),n,at),t.cap(H,ue(Q),at)},o=(H,Q,at,Tt,Et,D,E)=>{t.walls(H,ue([Q,at,D,E]),Tt,Et),t.cap(H,ue([Q,at,D,E]),Et),t.cap(H,ue([Q,at,D,E]),Tt,[],!0)},a=(H,Q,at,Tt,Et,D,E,W,nt=!1)=>t.panel(H,No(Q,at,Tt-D/2),No(Q,at,Tt+D/2),Et,Et+E,Sl[Q],W,nt?D/2:0),l=(H,Q,at,Tt,Et,D,E=!1,W="trim")=>{a(W,H,Q,at,Tt-.2,Et+.45,D+.45,.07,E),a("dark",H,Q,at,Tt,Et,D,.13,E)},c=(H,Q,at,Tt,Et,D,E=1.1,W=1.8)=>{const nt=Math.max(1,Math.floor((Tt-at)/D)),ft=(Tt-at-nt*D)/2;for(let ct=0;ct<nt;ct++){const Dt=at+ft+D*(ct+.5),St=No(H,Q,Dt),Nt=Sl[H];Et>i(St[0]+Nt[0],St[1]+Nt[1])+.6&&l(H,Q,Dt,Et,E,W)}},h=(H,Q,at="trim")=>t.band(at,ue(H),Q-.32,Q-.04,.22),u=[80,85.4,-321.6,-315.8],f=82.7,d=-318.7,p=248.3,_=256.9,g=258.4,m=262.9,y=263.7,S=H=>[u[0]+H,u[1]-H,u[2]+H,u[3]-H];r("stone",u,_),t.walls("stone",ue(S(.3)),_,m),t.cap("stone",ue(S(.3)),m),t.band("trim",Uo(ue(u)),242.3,242.9,.2),t.band("trim",ue(u),p-.5,p+.2,.32),t.band("trim",ue(u),_-.6,_+.15,.42),t.band("trim",ue(S(.3)),g-.35,g,.28),t.band("trim",ue(S(.3)),m-.55,m,.3),t.band("trim",ue(S(.3)),m+.3,y,.5),t.walls("stone",ue(S(.3)),m,y);const v=[["s",u[3],f,1],["n",u[2],f,-1],["w",u[0],d,-1],["e",u[1],d,1]];for(const[H,Q,at,Tt]of v){const Et=Q-Tt*.3;for(const D of[-2.3,2.3])a("trim",H,Q,at+D,242.9,.65,p-.5-242.9,.09),a("trim",H,Q,at+D,p+.2,.65,_-.6-p-.2,.09),a("trim",H,Et,at+D*.84,g,.45,m-.55-g,.16);H!=="e"&&(l(H,Q,at,251,1.45,2.9,!0),a("trim",H,Q,at,253.95,2.3,.22,.2)),(H==="s"||H==="w")&&(l(H,Q,at,244.3,1.1,2.2,!0),a("trim",H,Q,at,242.95,2,.95,.11)),l(H,Et,at,g+.25,1.65,3.4,!0)}for(const[H,Q]of ue(S(.3))){const at=new Ge(.22,.26,m-.55-g,8);t.add("trim",at,new Xt().makeTranslation(H+Math.sign(f-H)*.05,(g+m-.55)/2,Q+Math.sign(d-Q)*.05))}const A=Ar(ue(S(.3)),.3);A.forEach((H,Q)=>{const at=A[(Q+1)%4],Tt=Et=>t.add("iron",new pe(Math.abs(at[0]-H[0])+.08,.08,Math.abs(at[1]-H[1])+.08),new Xt().makeTranslation((H[0]+at[0])/2,Et,(H[1]+at[1])/2));Tt(y+1.05),Tt(y+.55);for(let Et=1;Et<8;Et++)t.add("iron",new pe(.07,1.05,.07),new Xt().makeTranslation(H[0]+(at[0]-H[0])*Et/8,y+.52,H[1]+(at[1]-H[1])*Et/8));t.add("trim",new pe(.45,.7,.45),new Xt().makeTranslation(H[0],y+.35,H[1])),t.add("iron",new ka(.22,.9,6),new Xt().makeTranslation(H[0],y+1.15,H[1]))});const b=[[2.3,0],[2.3,.45],[2.15,1.1],[1.75,1.75],[1.15,2.2],[.5,2.45]],T=24,U=([H,Q])=>Array.from({length:T},(at,Tt)=>{const Et=Tt/T*2*Math.PI,D=Math.cos(Et),E=Math.sin(Et),W=H/(Math.abs(D)**3.2+Math.abs(E)**3.2)**(1/3.2);return[f+W*D,y+Q,d+W*E]});for(let H=0;H+1<b.length;H++){const Q=U(b[H]),at=U(b[H+1]);for(let Tt=0;Tt<T;Tt++){const Et=(Tt+1)%T,D=(Tt+.5)/T*2*Math.PI;t.face("dome",[Math.cos(D),.35,Math.sin(D)],Q[Tt],Q[Et],at[Et],at[Tt])}}for(const H of[0,1,2,3].map(Q=>Q*Math.PI/2))b.slice(0,-1).forEach(([Q,at],Tt)=>{const[Et,D]=b[Tt+1],E=new B(f+Q*Math.cos(H),y+at,d+Q*Math.sin(H)),W=new B(f+Et*Math.cos(H),y+D,d+Et*Math.sin(H)),nt=W.clone().sub(E),ft=new ei().setFromUnitVectors(new B(0,1,0),nt.clone().normalize());t.add("iron",new Ge(.07,.07,nt.length(),5),new Xt().compose(E.add(W).multiplyScalar(.5),ft,new B(1,1,1)))});const M=(H,Q,at,Tt=0)=>t.add(Q,H,new Xt().makeTranslation(f+Tt,at,d));M(new Ge(.45,.6,.7,8),"trim",y+2.65),M(new Ge(.68,.5,.2,8),"trim",y+3.1),M(new Ge(.16,.34,.65,8),"trim",y+3.5),M(new jn(.4,10,8),"dome",y+4.15),M(new pe(.1,1.8,.1),"iron",y+5.35),M(new pe(.8,.1,.1),"iron",y+5.8),M(new pe(.7,.35,.05),"iron",y+4.95,-.38),s(u,y+1.6,.8),e.push({ring:ue(S(1.6)),top:y+6.3});const x=-315.8,L=92.4,F=i(L,x+.6),C=[85.4,99.4,-317.2,x];r("stone",C,260.2),s(C,261,.9);const O=(H,Q,at)=>o("trim",85.4,99.4+at,H,Q,x-.2,x+at);O(248.3,248.65,.45),O(249.6,250.15,.7),O(258.3,258.6,.35),O(259.7,260.1,.55),o("trim",85.4,100.1,260.1,260.55,-317.4,x+.75),o("stone",85.6,99.2,260.55,261,-317,x+.1);for(let H=85.9;H<99.3;H+=1.25)o("trim",H,H+.3,248.65,249.6,x-.1,x+.16);for(const H of[86.05,89.7,95.1,98.75])o("trim",H-.6,H+.6,i(H,x+.5)-1,F+.9,x-.2,x+.48),o("trim",H-.45,H+.45,F+.9,247.85,x-.2,x+.3),o("trim",H-.6,H+.6,247.85,248.3,x-.2,x+.42),o("trim",H-.55,H+.55,250.15,250.9,x-.2,x+.36),o("trim",H-.36,H+.36,250.9,257.85,x-.2,x+.22),o("trim",H-.55,H+.55,257.85,258.3,x-.2,x+.32);for(const H of[87.9,96.9])l("s",x,H,244,1.45,2.7,!0),a("niche","s",x,H,244,1.45,2.7,.16,!0),a("trim","s",x,H,251.8,2.2,4.8,.07,!0),a("niche","s",x,H,252.1,1.6,4.15,.13,!0);a("trim","s",x,L,F,3.2,248.2-F,.07,!0),a("dark","s",x,L,F,2.5,4.1,.13),a("niche","s",x,L,F+4.55,2.4,1.35,.13,!0),l("s",x,L,251.9,2.15,4.3),a("trim","s",x,L,256.65,2.9,.25,.22);const z=(H,Q,at)=>t.add(Q,new ti(H,14),new Xt().makeTranslation(L,257.6,at));z(.72,"trim",x+.1),z(.42,"niche",x+.16);for(let H=0;H<3;H++)o("flat",80-H*.35,85.4,n(80,x+1),i(82.7,x+1)+.55-H*.18,x,x+.7+H*.4);s([80,85.4,x+.5,x+1.6],i(86.2,x+2.4)+.3,.8);const w=[85.4,99.4,-347,-317.2],I=257.2,R=259.9;r("white",w,I),t.roof("coppi","white",Yn(L,x,0),[1.2,31.2,-7,7],I,R,{over:.45}),h([85.4,99.4,-347,-317.2],I),s(w,R);for(const H of[-326,-331.8,-337.6,-343.4])l("w",85.4,H,253.1,1.5,2.9,!0),l("e",99.4,H,253.1,1.5,2.9,!0);const V=[80,85.4,-347,-321.6],q=249.9,k=252.2;t.walls("plaster",Uo(ue(V)),n,q),t.roof("coppi","plaster",Yn(85.4,-321.6,0),[.35,25.05,-5.4,0],q,k,{ridgeV:0,over:.35}),t.face("plaster",[0,0,1],[80,q,-321.6],[85.4,q,-321.6],[85.4,k,-321.6]),t.face("plaster",[0,0,-1],[80,q,-347],[85.4,q,-347],[85.4,k,-347]),t.face("plaster",[1,0,0],[85.4,q,-347],[85.4,k,-347],[85.4,k,-321.6],[85.4,q,-321.6]),s(V,k);for(const H of[-323.5,-329.5,-333])a("trim","w",80,H,n(80,H)+1.3,.55,q-n(80,H)-1.6,.09);h(V,q);for(const H of[-326.5,-337,-341,-345])l("w",80,H,246.6,.9,1.5);for(const H of[-331.2,-337,-341,-345])l("w",80,H,242.9,.9,1.5);t.add("dark",new ti(.55,12),new Xt().makeRotationY(-Math.PI/2).setPosition(79.86,248.4,-323.8)),a("dark","w",80,-326.5,i(79.6,-326.5),1.3,2.7,.13,!0);const J=[83.4,99.6,-363,-347],lt=255.6;r("niche",J,lt),t.roof("coppi","niche",Yn(91.5,-347,0),[0,16,-8.1,8.1],lt,259,{hip0:6.5,hip1:8,over:.5}),h(J,lt),s(J,259,.6);for(const H of[241.2,245,249,252.4])c("w",83.4,-362.5,-347.5,H,3.7),c("n",-363,84,99,H,3.7);c("e",99.6,-362.8,-357.3,252.4,2.7);const Mt=[83.4,99.9,-367.2,-363];r("plaster",Mt,245.2),t.cap("flat",Ar(ue(Mt),-.3),245.25),t.band("trim",ue(Mt),244.9,245.4,.12),c("w",83.4,-367,-363.2,241.6,3),c("n",-367.2,84,99.5,241.6,3.6),s(Mt,245.5);const pt=[99.6,145.4,-356.6,-343.4],K=256.6;r("plaster",pt,K),t.roof("coppi","plaster",Yn(99.6,-350,90),[-4,45.8,-6.6,6.6],K,259.1,{hip1:6,over:.45}),h(pt,K),s(pt,259.1);const j=[99.6,145.4,-359.8,-356.6];r("plaster",j,253.4),t.cap("flat",ue(j),253.45),t.band("trim",ue(j),253.1,253.6,.12),s(j,253.7);for(const H of[244.6,248.6,253.6])c("s",-343.4,102,124,H,3.6),H<253&&c("n",-359.8,100,145,H,3.6);c("n",-356.6,100,142,254.2,3.6,1,1.5),c("e",145.4,-359.5,-357,250.5,2.4),c("e",145.4,-356,-351,252.6,2.4);const yt=[125.6,142.3,-343.4,-310.2],X=257.6;r("plaster",yt,X),t.roof("coppi","plaster",Yn(134,-310.2,0),[.45,39.8,-8.4,8.3],X,260,{hip1:5,over:.45}),h(yt,X),s([125.6,142.3,-350,-310.2],260);for(const H of[249.2,254])c("w",125.6,-343,-318,H,3.8),c("e",142.3,-343,-309.5,H,3.8),c("s",-310.2,127.5,141,H,3.6);const Z=[99.4,102.3,-343.4,-322],ht=[102.3,125.6,-322.4,-317];r("plaster",Z,251.2),t.roof("coppi","plaster",Yn(99.4,-322,0),[.4,21,0,2.9],251.3,252.7,{ridgeV:0,over:.3}),s(Z,252.9,.4),r("plaster",ht,251),t.roof("coppi","plaster",Yn(102.3,-317,90),[.4,22.9,-5.4,0],251.1,252.9,{ridgeV:0,over:.3}),s(ht,253);const mt=[102.3,109.6,-341,-324.5];r("plaster",mt,249.4),t.cap("flat",ue(mt),249.45),t.band("trim",ue(mt),249.15,249.6,.12),s(mt,249.7,.3);for(let H=110.8;H<124.5;H+=2.8)a("dark","s",-343.4,H,i(H,-343),2,3.2,.12,!0),a("dark","n",-322.4,H,i(H,-323),2,3.2,.12,!0);for(let H=-340.5;H<-324;H+=2.9)a("dark","w",125.6,H,i(125,H),2,3.2,.12,!0);c("e",109.6,-340.5,-325,246.3,3,1,1.6);const N=[99.4,105.2,-322,-317],et=i(102.2,-316.6);r("niche",N,254.6),t.band("trim",ue(N),254.3,254.65,.12),a("trim","s",-317,102.2,et,3.3,5.4,.07,!0),a("dark","s",-317,102.2,et,2.4,4.9,.13,!0),l("s",-317,102.2,et+7.2,1.2,2),s(N,254.8,.3);const tt=[105.2,126,-317,-308.2],rt=255.2;r("plaster",tt,rt),t.roof("coppi","plaster",Yn(105.2,-312.6,90),[0,20.8,-4.4,4.4],rt,257.9,{over:.4}),h(tt,rt),s(tt,257.9,.6);const it=i(104.6,-312.6);a("trim","w",105.2,-312.6,it,4,5.6,.08,!0),a("dark","w",105.2,-312.6,it,2.2,4.2,.15,!0),a("trim","w",105.2,-312.6,it+5.6,4.6,.4,.3),l("w",105.2,-312.6,it+6.6,1.6,2.2,!0);for(const H of[-314.7,-310.5])l("w",105.2,H,252.2,.8,1.6,!0);return c("s",-308.2,106,125,251.9,3.1,1,1.7),c("s",-308.2,106,125,248.3,3.1,1,1.4),c("n",-317,106,125,253,3.6,1,1.4),{object:t.build({stone:dn(15980710,.92,Oe("stone")),trim:dn(15785400),niche:dn(13216640),white:dn(15326658),plaster:dn(15127212),coppi:dn(15313016,.92,Oe("roof")),dark:dn(4866104,.85),dome:dn(11181188,.85),iron:dn(4011826,.85),flat:dn(11184534)}),obstacles:e}}const n_={name:"san-francesco-paola",replace:["9ad9ec5d3f2445cb-1","9ad9ec5d3f2445cb-2","9ad9ec5d3f2445cb-3"],build:e_};function i_(i,t,e,n=Object.assign({"./places/rendano.place.ts":K1,"./places/san-domenico.place.ts":j1,"./places/san-francesco-paola.place.ts":n_})){const s=new Set(t.map(a=>a.id)),r=new Set,o=[];for(const[a,l]of Object.entries(n)){const c=l.replace.find(u=>!s.has(u)||r.has(u));if(c){console.warn("Sostituzione non applicata",a,c);continue}const h=l.build(e);if(!h.object||!h.obstacles.length||h.obstacles.some(u=>!Number.isFinite(u.top)||u.ring.length<3||!u.ring.flat().every(Number.isFinite))){console.warn("Modello incompleto",a);continue}h.object.name=l.name,i.add(h.object),o.push(...h.obstacles),l.replace.forEach(u=>r.add(u))}return{buildings:t.filter(a=>!r.has(a.id)),obstacles:o}}const fs=new URLSearchParams(location.search);async function yh(i){const t=await fetch("./data/"+i);if(!t.ok)throw new Error("Dati mancanti · "+i);return t}async function Fo(i){return(await yh(i)).json()}async function yl(i){return new Int16Array(await(await yh(i)).arrayBuffer())}async function s_(){const i=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=i||innerWidth<700,e=ne("rotate"),n=matchMedia("(orientation:portrait)");let s=0,r=!0,o=()=>{};function a(){const R=i&&n.matches;R&&!e.open?(o(),e.showModal()):!R&&e.open&&e.close(),s=0}e.addEventListener("cancel",R=>R.preventDefault()),n.addEventListener("change",a),window.addEventListener("resize",a),a();const l=new Bg({canvas:ne("view"),antialias:!t,alpha:!1,powerPreference:"high-performance"});l.shadowMap.enabled=!0,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.shadowMap.type=bl;const c=new of,h=new je(59,1,.4,11e3);function u(){l.setPixelRatio(Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)))),l.setSize(innerWidth,innerHeight,!1),h.aspect=innerWidth/innerHeight,h.fov=Ee(59/Math.min(1,h.aspect)**.35,59,80),h.updateProjectionMatrix()}window.addEventListener("resize",u),u();const f=new Jf,[d,p,_,g,m,y,S]=await Promise.all([yl("terrain.bin"),yl("valley.bin"),Fo("buildings.json"),Fo("context.json"),Fo("network.json"),f.loadAsync("./data/city.webp"),f.loadAsync("./data/valley.webp")]),{ground:v,water:A,floor:b}=Hg(d,p,m.rivers),T=O1(c,t);B1(c,v,y,S);const U=z1(c,A);Vg(c,A,v);const M=n1(c,m.bridges,v),x=F1(c,v),L=i_(c,_,v);Jg(c,L.buildings,v,t),u1(c,g,v),V1(c,m.trees,v,t);const F=L.buildings.map(R=>({ring:R.ring,holes:R.holes,top:Gg(R,v)})),C=new p1(b,[...F,...x,...L.obstacles,...M]),O=b1(C,h,m,_,g),z=fs.get("view")?.split(",").map(Number),w=Number(fs.get("t"));if(Number.isFinite(w)&&C.reset(Ee(w,0,Un)),z?.length===5&&z.every(Number.isFinite)){const[R,V,q,k,J]=z;C.pose={x:Ee(R,-500,500),y:Ee(V,180,550),z:Ee(q,-500,500),heading:k,pitch:Ee(J,-90,90)}}fs.has("tour")&&(C.elapsed=0),fs.has("check")&&Object.assign(window,{sim:{flight:C,renderer:l,scene:c}}),o=O.input.clear;const I=l.domElement;I.addEventListener("webglcontextlost",()=>Eh("Grafica sospesa. Ricarica la scena per riprendere il volo.")),I.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{O.input.clear(),s=0}),l.setAnimationLoop(R=>{const V=s?(R-s)*.001:0;if(s=R,e.open||O.paused()||document.hidden){s=0;return}V>0&&C.step(C.elapsed===null?Math.min(V,.1):V,O.input.read());const{x:q,y:k,z:J,heading:lt,pitch:Mt}=C.pose;h.position.set(q,k,J),h.rotation.set(Mt*Us,-lt*Us,0,"YXZ"),T.position.copy(h.position),U.value+=Math.min(.1,V),l.render(c,h),r&&(r=!1,ne("loading").hidden=!0,ne("hud").hidden=fs.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),s=0),O.update(R,V)})}function Eh(i){const t=ne("loading");if(t.hidden=!1,t.querySelector("span").textContent=i,!t.querySelector("button")){const e=document.createElement("button");e.className="primary",e.textContent="Riprova",e.onclick=()=>location.reload(),t.appendChild(e)}}s_().catch(i=>{console.error(i),Eh("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});
