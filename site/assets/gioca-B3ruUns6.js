const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-CXuI6Cxv.js","./three-BiNbasmO.js","./pagine-DPpZ0Y_a.js","./modulepreload-polyfill-B5Qt9EMX.js","./preload-helper-PPVm8Dsz.js","./links-D89TUpeR.js","./geo-BjWIKCOo.js","./gps-CEH0fPxO.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as Ka}from"./preload-helper-PPVm8Dsz.js";import{C as Ot,V as re,E as Nn,Q as On,M as Go,D as po,T as Ya,L as Bn,a as Vn,b as Hn,c as Ko,d as Pt,P as Gn,G as Xa,B as Qa,e as Yo,I as Xo,f as Za,g as Mt,h as _o,S as Do,i as Ja,j as Kn,k as Ze,l as Qo,m as Yn,n as en,o as Xn,U as Zo,R as Qn,H as tn,p as Jo,q as ea,r as Zn,F as Jn,W as la,s as ei,t as ti,u as Tt,v as oi,w as ai,x as on,y as ca,z as ni,A as to,J as an,K as ii,N as nn,O as si,X as ri,Y as sn,Z as rn,_ as Io,$ as uo,a0 as Ie,a1 as li,a2 as ci,a3 as di,a4 as ln,a5 as fi,a6 as hi,a7 as pi}from"./three-BiNbasmO.js";import{d as pe,o as kt,e as yt,f as zt,h as Ge,i as ta,j as ct,n as It,k as Wt,l as da,a as ui,m as Bt}from"./links-D89TUpeR.js";import{r as Pe,d as vi,c as mi,a as oo,l as go,o as Vt,s as cn,p as gi}from"./geo-BjWIKCOo.js";import{d as xi}from"./gps-CEH0fPxO.js";const oe=(e,t=0,o=1)=>Math.min(o,Math.max(t,e)),ke=(e,t,o)=>e+(t-e)*o,$t=e=>oe(e)**2*(3-2*oe(e));function Wo(e,{x:t,z:o,cols:a,rows:n,step:i}){return(s,d)=>{const c=oe((s-t)/i,0,a-1),r=oe((d-o)/i,0,n-1),l=Math.min(Math.floor(c),a-2),f=Math.min(Math.floor(r),n-2),h=f*a+l,p=c-l,v=r-f;return p+v<=1?e[h]*(1-p-v)+e[h+1]*p+e[h+a]*v:e[h+a+1]*(p+v-1)+e[h+1]*(1-v)+e[h+a]*(1-p)}}const fa=e=>oe(e*.52-.52,-1.2,4.2);function yi(e,t,o,a){let n=1/0,i;for(let s=Math.max(1,t-4);s<=Math.min(e.length-1,t+5);s++){const d=e[s-1],c=e[s],r=c.x-d.x,l=c.z-d.z,f=oe(((o-d.x)*r+(a-d.z)*l)/Math.max(.001,r*r+l*l)),h=o-d.x-f*r,p=a-d.z-f*l,v=Math.hypot(h,p);if(v>=n)continue;n=v;const u=p*r-h*l>0?1:0,g=e.at(-1).along===0?1:0,w=ke(d.along,c.along,f),k=u===g&&w>-11&&w<40,x=d.walls?.[u],m=c.walls?.[u];i={from:v,side:u,y:ke(d.y,c.y,f),half:ke(d.half,c.half,f),wall:!k&&x&&m?[ke(x[0],m[0],f),ke(x[1],m[1],f)]:void 0}}return i}function wi(e,t,o,a){const n=[];for(const[i,s]of t){const{from:d,y:c,half:r,wall:l}=yi(i,s,o,a),f=d-r,h=l?d-l[0]-1.5:-1;l&&h>=0?e=Math.max(e,ke(l[1]-.27,e,$t((h-1)/3))):n.push(l?Math.min(e,c+fa(f)):ke(Math.min(e,c+fa(f)),e,$t((f-3)/4)))}return Math.min(e,...n)}function bi(e,t,o){const{x:a,z:n,cols:i,rows:s,step:d,heights:c,waterAbove:r,banks:l,channels:f,owner:h,index:p}=e,v=Wo(c,e),u=Wo(r,e),g=(m,y)=>Math.min(s-2,Math.floor((y-n)/d))*i+Math.min(i-2,Math.floor((m-a)/d)),w=(m,y)=>l[g(m,y)]===1;return{ground:(m,y)=>{if(!o(m,y))return t(m,y);const S=v(m,y);if(!w(m,y))return S;const $=new Map,b=g(m,y);for(const T of[b,b+1,b+i,b+i+1])h[T]&&$.set(f[h[T]-1],p[T]);return wi(S,$,m,y)},floor:(m,y)=>{if(!o(m,y))return-1/0;const S=u(m,y);return S>0?v(m,y)+S:-1/0},bank:w}}const ki="indice-f37dc44d4e869d.json",zi="indice-7f433df0abec72.json",Mi=({zone:e,at:t})=>[t,...e].join(),Si=1,Ci=2,qi=4,Ai=8,$o=new Map,xo=new Map;function ne(e){return xo.has(e)||xo.set(e,{value:null}),xo.get(e)}function Te(e,t){if($o.has(e))throw new Error("Ricetta già presente · "+e);return $o.set(e,t),(o,...a)=>((o.userData.recipe??=[]).push([e,...a]),t(o,...a),o)}function Pi(e,t){for(const[o,...a]of t){const n=$o.get(o);if(!n)throw new Error("Ricetta sconosciuta · "+o);n(e,...a)}return e.userData.recipe=t,e}const Ti=e=>{const{r:t,g:o,b:a}=new Ot(e);return`vec3(${t.toFixed(4)},${o.toFixed(4)},${a.toFixed(4)})`},St=(e,t)=>`const vec3 ${e}[${t.length}]=vec3[${t.length}](${t.map(Ti).join(",")});`,Fi=["#4d5b48","#5d4a3b","#6a403a","#b9b6ae","#8c8a84","#d6d3ca","#a89c8a","#3d4247"],Li=["#f3f1ea","#e6dcc6","#6b4a34","#33363a"],_i=["#8c8a84","#6e7377","#c9c5bb","#5e5147","#4a5b4f","#a39a8c","#d3b979","#3f4347"],Di=["#4a3426","#33363a","#5a4a3a","#6d7378"],Ii=["#d8d6d0","#8d9094","#6d4d36","#3f5545","#b9b3a6","#7b7e80"],Wi=`
  attribute vec4 bay;
  flat varying vec4 vBay;
  varying vec2 vWall;
  varying vec3 vWorld;
`,$i=`
  vBay=bay;
  vWall=uv;
  vWorld=(modelMatrix*vec4(transformed,1.)).xyz;
`,Ri=`
uniform sampler2D panorama;
uniform float panoramaOffset;
vec3 clouds(vec3 ray) {
  float azimuth=atan(ray.z,ray.x);
  vec2 uv=vec2(panoramaOffset-.5+azimuth*.15915494,asin(clamp(ray.y,0.,1.))*.63661977);
  return textureLod(panorama,uv,1.5).rgb*vec3(.85,1.02,1.06);
}
`,Ei=`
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
uniform sampler2D signs;
flat varying vec4 vBay;
varying vec2 vWall;
varying vec3 vWorld;
${St("shutterPalette",Fi)}
${St("framePalette",Li)}
${St("rollerPalette",_i)}
${St("doorPalette",Di)}
${St("garagePalette",Ii)}
vec2 gF, gDx, gDy;
vec3 gV, gVw, gNw, gTw;
float gSunDirN, gPlinthH;
vec3 gCol, gEmit, gWall, gSkyHi, gSkyLo, gSunDir, gSunCol, gFrame, gShutter;
float gW, gSt, gSeed, gDepth, gSize, gSill, gHood, gDirt, gGd;
int gShutterKind, gFamily;
bool gFlip;
float gWx, gWy, gSunOn, gSunT;

float h2(float a,float b){ return speck(vec2(a,b)); }
float cov(float x,float a,float b,float f){
  f=max(f,.0001);
  return clamp((x-a)/f+.5,0.,1.)-clamp((x-b)/f+.5,0.,1.);
}
float rect(vec2 p,vec2 lo,vec2 hi){ return cov(p.x,lo.x,hi.x,gF.x)*cov(p.y,lo.y,hi.y,gF.y); }
float arch(vec2 p,vec2 lo,vec2 hi){
  float r=(hi.x-lo.x)*.5;
  vec2 c=vec2((lo.x+hi.x)*.5,hi.y-r);
  float body=rect(p,lo,vec2(hi.x,c.y));
  float round_=clamp((r-length(p-c))/max(gF.x,.0001)+.5,0.,1.)*step(c.y-.01,p.y);
  return max(body,round_);
}
void paint(vec3 c,float a){ gCol=mix(gCol,c,clamp(a,0.,1.)); }
vec3 slatted(vec3 c,float y,float pitch,float f){
  float s=abs(fract(y/pitch)-.5)*2.;
  return c*(1.-.36*smoothstep(.4,.95,s)*(1.-smoothstep(.2,1.,f/pitch)));
}

// Sky as the glass sees it. The sun shows as a glint only on the panes tilted the right way.
vec3 reflection(float seed,out vec3 glint){
  vec3 R=reflect(-gVw,gNw);
  vec2 tilt=(vec2(h2(seed,31.),h2(seed,32.))-.5)*vec2(.08,.05);
  R=normalize(R+gTw*tilt.x+vec3(0.,tilt.y,0.));
  float fres=.082+.84*pow(1.-clamp(dot(gVw,gNw),0.,1.),5.);
  vec3 sky=mix(gSkyLo,gSkyHi,smoothstep(-.05,.75,R.y));
  float clear=smoothstep(.03,.24,R.y)*(1.-smoothstep(.06,.18,max(gF.x,gF.y)));
  if (clear>0.) sky=mix(sky,clouds(R),clear*.95);
  vec3 street=gSkyLo*.32;
  vec3 seen=mix(street,sky,smoothstep(-.14,.1,R.y));
  glint=gSunCol*pow(max(dot(R,gSunDir),0.),90.)*.1;
  return seen*fres;
}

// The curtain sits behind the frame and moves relative to it as the viewer passes.
vec3 room(vec2 q,vec2 lo,vec2 hi,float seed){
  vec2 u=(q-lo-.15*gV.xy/max(gV.z,.12))/(hi-lo);
  u=clamp(u,0.,1.);
  float tone=h2(seed,17.);
  vec3 c=mix(vec3(.028,.025,.024),vec3(.085,.074,.062),tone)*(.55+.9*u.y);
  float kind=h2(seed,3.);
  if (kind<.34) {
    float width=.22+.4*h2(seed,5.), side=h2(seed,6.)<.5?0.:1.;
    float inside=side<.5 || kind<.12?1.-smoothstep(width-.03,width+.03,u.x):0.;
    if (side>.5 || kind<.12) inside=max(inside,smoothstep(1.-width-.03,1.-width+.03,u.x));
    vec3 cloth=mix(vec3(.5,.47,.41),vec3(.46,.45,.5),h2(seed,8.));
    float folds=cos((u.x+.02*u.y)*(hi.x-lo.x)*38.)*(1.-smoothstep(.03,.1,gF.x));
    c=mix(c,cloth*(.78+.21*folds),inside*.83);
  } else if (kind<.5) {
    c=mix(c,vec3(.3,.29,.27)*(.6+.5*u.y),.55);
  }
  return c;
}

// The leaf of a window: glass over a room, with a frame and bars. emit is the reflection.
vec3 pane(vec2 q,vec2 lo,vec2 hi,float seed,float shade,out vec3 emit){
  float ft=.05;
  float glass=rect(q,lo+ft,hi-ft);
  float w=hi.x-lo.x, h=hi.y-lo.y, mid=(lo.x+hi.x)*.5;
  float bars=0.;
  if (w>.85) bars+=cov(q.x,mid-.022,mid+.022,gF.x)*step(lo.y,q.y)*step(q.y,hi.y);
  if (h>1.6) bars+=cov(q.y,lo.y+h*.76-.02,lo.y+h*.76+.02,gF.y)*step(lo.x,q.x)*step(q.x,hi.x);
  bars=clamp(bars,0.,1.);
  float frameCov=clamp(1.-glass+bars,0.,1.);
  vec2 edge=min(q-lo,hi-q);
  float joint=1.-smoothstep(.002,.018+max(gF.x,gF.y),abs(min(edge.x,edge.y)-ft));
  vec3 frame=gFrame*(.69+.31*smoothstep(0.,.027,min(edge.x,edge.y))-.45*joint);
  vec3 glint;
  vec3 sky=reflection(seed+step(mid,q.x)*step(.85,w),glint);
  float clean=.72+.68*h2(seed,33.);
  emit=(sky+glint)*clean*(1.-frameCov);
  return mix(room(q,lo,hi,seed)*shade,frame,frameCov);
}

// A recessed opening in the wall: the reveals, the window deep inside, a roller blind in between. The sun shades the glass under the
// lintel and beside the jamb that it comes from. Returns how much of the pixel the outer edge covers.
float recess(vec2 p,vec2 lo,vec2 hi,float depth,float seed,float blind,vec3 blindColor){
  float outer=rect(p,lo,hi);
  paint(gWall*.5,max(rect(p,lo-vec2(.012),hi+vec2(.012))-outer,0.)*.8);
  if (outer<.003) return 0.;
  vec2 shift=gV.xy/max(gV.z,.12)*depth;
  vec2 q=p-shift;
  float sunN=max(gSunDirN,.2);
  float shTop=clamp(depth*gSunDir.y/sunN,0.,.6)*gSunOn, shSide=clamp(depth*abs(gSunT)/sunN,0.,.5)*gSunOn;
  vec3 seen;
  if (q.y<lo.y) seen=gWall*mix(.8,1.06,gSunOn);
  else if (q.y>hi.y) seen=gWall*.26;
  else {
    bool left=q.x<lo.x;
    float litSide=(left?gSunT>0.:gSunT<0.)?1.:.32;
    seen=gWall*mix(.5,litSide,gSunOn)*.85;
  }
  vec3 emit=vec3(0.);
  float inside=rect(q,lo,hi);
  if (inside>0.) {
    float shade=.7+.3*smoothstep(0.,.12,min(min(q.x-lo.x,hi.x-q.x),min(q.y-lo.y,hi.y-q.y)));
    shade*=1.-.7*step(.001,shTop)*smoothstep(hi.y-shTop-.04,hi.y-shTop+.04,q.y);
    shade*=gSunT>0.?1.-.7*step(.001,shSide)*smoothstep(hi.x-shSide-.04,hi.x-shSide+.04,q.x):1.-.7*step(.001,shSide)*(1.-smoothstep(lo.x+shSide-.04,lo.x+shSide+.04,q.x));
    vec3 e;
    vec3 c=pane(q,lo,hi,seed,shade,e);
    seen=mix(seen,c,inside);
    emit=e*inside;
  }
  if (blind>0.) {
    vec2 qb=p-shift*.35;
    float drop=blind*(hi.y-lo.y);
    float cover=rect(qb,vec2(lo.x,hi.y-drop),vec2(hi.x,hi.y+.02));
    vec3 c=slatted(blindColor,qb.y,.052,gF.y);
    // The bottom bar is a little lighter, and under a half-closed blind the room is dark.
    c*=1.+.18*cov(qb.y,hi.y-drop,hi.y-drop+.05,gF.y);
    float gap=rect(qb,vec2(lo.x,hi.y-drop-.3),vec2(hi.x,hi.y-drop))*step(blind,.97);
    seen*=1.-.6*gap*(1.-cover);
    emit*=1.-.6*gap;
    seen=mix(seen,c,cover);
    emit*=1.-cover;
  }
  paint(seen,outer);
  gEmit+=emit*outer;
  return outer;
}

// A two-leaf louvred shutter, folded back on the wall or shut.
void leaves(vec2 p,vec2 lo,vec2 hi,float state){
  float lw=(hi.x-lo.x)*.5;
  vec3 c=gShutter;
  if (state<.1) {
    paint(slatted(c,p.y,.046,gF.y)*.92,rect(p,lo-vec2(.02),hi+vec2(.02)));
  } else {
    float a=rect(p,vec2(lo.x-lw-.03,lo.y),vec2(lo.x-.02,hi.y));
    if (state>=.22) a+=rect(p,vec2(hi.x+.02,lo.y),vec2(hi.x+lw+.03,hi.y));
    else a+=rect(p,vec2(lo.x+lw*.04,lo.y),vec2(hi.x+.02,hi.y));
    paint(slatted(c,p.y,.046,gF.y),a);
  }
}

void streak(vec2 p,float x,float y,float length,float strength){
  float n=patches(vec2(x*40.+gSeed,p.y*.6));
  float width=.05+.07*n;
  float along=smoothstep(y-length,y,p.y)*step(p.y,y);
  float a=along*cov(p.x,x-width,x+width,gF.x)*strength;
  gCol*=1.-a*(.5+.5*patches(vec2(p.y*5.,x*9.)));
}

// One window of the upper floors, in the metres of its floor.
void upperOpening(vec2 p,int kind,float j,float top){
  if (kind==0 || kind==10) return;
  float seed=gSeed*1.37+j*11.1;
  float cx=gW*.5, sill=.98, head=2.28, ww=clamp(gW*.4*gSize,.78,1.5);
  float depth=gDepth, shutterOK=1.;
  if (kind==8) {
    ww=.62; sill=gSt*.5-.1+.25*(h2(gSeed,2.)-.5); head=sill+.96; shutterOK=0.;
  } else if (kind==6) {
    ww=gW-.2; sill=.95; head=2.15; shutterOK=0.;
  } else if (kind==9) {
    ww=gW*.84; sill=.12; head=2.3; shutterOK=0.; depth=.05;
  } else if (kind==5) {
    ww=gW*.7; sill=.05; head=2.5; depth=1.35; shutterOK=0.;
  } else if (kind==7) {
    ww=clamp(gW*.34,.8,1.1); sill=.62; head=2.5;
  } else if (kind>=2) {
    ww=clamp(gW*.36*gSize,.82,1.3); sill=.02; head=2.26;
  } else {
    float tall=h2(gSeed,4.);
    head=sill+(tall<.3?1.5:tall<.7?1.32:1.2);
  }
  if (top>.5 && kind<5) head=min(head,gSt-.68);
  if (gFamily==2 && kind!=6 && kind!=9 && kind!=5) {
    // Old houses: no window sits exactly on the axis or at the height of its neighbour.
    cx+=(h2(seed,5.)-.5)*.34*clamp((gW-ww)/.6,0.,1.);
    float dy=(h2(seed,6.)-.5)*.2*step(.3,sill);
    sill+=dy; head+=dy;
  }
  vec2 lo=vec2(cx-ww*.5,sill), hi=vec2(cx+ww*.5,head);
  if (kind!=6 && kind!=9 && kind!=5) {
    if (gFamily==2 && gHood>.5 && kind!=8) {
      float casing=rect(p,lo-vec2(.11,.1),hi+vec2(.11,.12));
      paint(gWall*.62,max(rect(p,lo-vec2(.118,.108),hi+vec2(.118,.128))-casing,0.)*.8);
      paint(gWall*vec3(1.1,1.08,1.03)+.04,casing);
    }
    if (gSill>.5) {
      float out_=gSill>1.5?.1:.06;
      paint(gWall*vec3(1.1,1.09,1.05)+.04,rect(p,vec2(lo.x-out_,lo.y-.06),vec2(hi.x+out_,lo.y)));
      paint(gWall*.62,rect(p,vec2(lo.x-out_,lo.y-.1),vec2(hi.x+out_,lo.y-.06)));
      gCol*=1.-.28*gSunOn*rect(p,vec2(lo.x-out_,lo.y-.4),vec2(hi.x+out_,lo.y-.1))*smoothstep(lo.y-.4,lo.y-.1,p.y);
    }
    if (gHood>.5) {
      float over=gHood>1.5?.12:.08;
      paint(gWall*vec3(1.08,1.07,1.03)+.03,rect(p,vec2(lo.x-over,hi.y),vec2(hi.x+over,hi.y+(gHood>1.5?.2:.12))));
      paint(gWall*.6,rect(p,vec2(lo.x-over,hi.y-.03),vec2(hi.x+over,hi.y)));
    }
    if (sill>.5) {
      streak(p,lo.x+.03,lo.y-.08,1.0*(.5+gDirt),.5*gDirt);
      streak(p,hi.x-.03,lo.y-.08,1.0*(.5+gDirt),.5*gDirt);
    }
  }
  // The windows of one flat on one floor share the habit: shut, half way or open.
  float centre=gWx+cx-p.x;
  float state=mix(h2(seed,9.),h2(floor(centre/7.)*1.7,j*3.1+7.),.7);
  float blind=0., leaf=1.;
  if (shutterOK>.5) {
    if (gShutterKind==2) blind=state<.17?1.:state<.5?.15+.55*h2(seed,10.):0.;
    else if (gShutterKind==1) leaf=state<.17?.05:state<.5?.15:1.;
  }
  if (gShutterKind==1 && shutterOK>.5 && leaf<.1) { leaves(p,lo,hi,leaf); return; }
  if (kind==7) {
    float a=arch(p,lo,hi);
    if (a>.003) {
      vec2 q=p-gV.xy/max(gV.z,.12)*depth;
      vec3 e; vec3 c=pane(q,lo,hi,seed,1.,e);
      paint(c,a); gEmit+=e*a;
    }
  } else recess(p,lo,hi,depth,seed,blind,gShutter);
  if (shutterOK>.5 && gShutterKind==1) leaves(p,lo,hi,leaf);
}

// Iron bars one hand apart, lit on one side, with a rail at a third and at two thirds of the height.
void grille(vec2 p,vec2 size,float gap,float inside){
  float x=(fract(p.x/gap)-.5)*gap, y=min(abs(p.y-size.y*.3),abs(p.y-size.y*.72));
  float bar=max(1.-smoothstep(.008,.008+gF.x,abs(x)),1.-smoothstep(.011,.011+gF.y,y))*min(1.,.03/max(gF.x,.001));
  paint(vec3(.15,.145,.14)*(.55+.9*step(0.,x)),bar*inside);
  gEmit*=1.-bar*inside;
}

// Goods on shelves, a step behind the glass.
vec3 goods(vec2 b,float seed){
  vec2 p=vec2(b.x/(.16+.12*h2(seed,53.)),(b.y-.71)/(.34+.14*h2(seed,54.))), cell=floor(p), f=fract(p);
  float key=cell.x*7.31+seed*3.7, tall=.3+.55*h2(key,cell.y+70.);
  float item=step(.22,h2(key,cell.y+60.))*step(.1,f.x)*step(f.x,.9)*step(.07,f.y)*step(f.y,tall);
  vec3 hue=.5+.5*cos(6.2832*(h2(key,cell.y+80.)+vec3(0.,.33,.67)));
  float label=step(.24,f.y)*step(f.y,.47)*step(.38,h2(key,cell.y+100.));
  float shade=.56+.44*smoothstep(.04,.27,f.x);
  vec3 shelf=vec3(.5,.45,.38)*step(f.y,.07);
  return (mix(vec3(.67),hue,.68-.44*label)*(.45+.55*h2(key,cell.y+90.))*item*shade+shelf)*step(0.,cell.y)*step(cell.y,3.5);
}

// Sign band of a shop, from the lettering atlas: its height and length differ, it is faded, some are gone.
void shopSign(vec2 p,float top,float bottom,float word,float seed){
  if (h2(seed,90.)<.14) return;
  float high=min(top-bottom-.15,.42+.26*h2(seed,91.)), full=gW-.28;
  if (high<.24) return;
  float len=full*(.62+.38*h2(seed,92.));
  float x0=.14+(full-len)*h2(seed,93.), x1=x0+len;
  float y1=top-.06*h2(seed,94.), y0=y1-high;
  float a=rect(p,vec2(x0,y0),vec2(x1,y1));
  if (a<.003) return;
  vec2 u=vec2((p.x-x0)/(x1-x0),(p.y-y0)/(y1-y0));
  float mirror=gFlip?-1.:1.;
  if (gFlip) u.x=1.-u.x;
  float col=mod(word,4.), row=floor(word/4.);
  vec2 at=vec2((col+u.x)*.25,1.-(row+1.-u.y)*.25);
  vec2 gx=vec2(mirror*gDx.x/(x1-x0)*.25,-gDx.y/(y1-y0)*.25), gy=vec2(mirror*gDy.x/(x1-x0)*.25,-gDy.y/(y1-y0)*.25);
  vec3 c=textureGrad(signs,at,gx,gy).rgb;
  float luma=dot(c,vec3(.3,.5,.2));
  c=mix(vec3(luma),c,.62)*(.72+.2*h2(seed,96.));
  // Weather: streaks down from the top and a dark rim.
  c*=1.-.3*gDirt*patches(vec2(p.x*9.+seed,p.y*.7))*smoothstep(0.,.8,1.-u.y+.3);
  c*=.8+.2*smoothstep(0.,.12,u.y)*smoothstep(0.,.05,u.x)*smoothstep(0.,.05,1.-u.x);
  paint(c,a);
  paint(gWall*.5,rect(p,vec2(x0-.03,y0-.04),vec2(x1+.03,y0))*.8);
}

// Looking into a shop or entrance hall, in metres from the lower left of the opening.
vec3 groundRoom(vec2 q,vec2 size,float seed,float word,bool portal){
  float farWall=portal?1.85:2.8+1.6*h2(seed,61.);
  vec2 slope=-gV.xy/max(gV.z,.08);
  vec2 hit=mix(q,size-q,step(vec2(0.),slope))/max(abs(slope),vec2(.0001));
  float z=min(farWall,min(hit.x,hit.y));
  vec2 p=q+slope*z;
  float detail=1.-smoothstep(.015,.07,max(gF.x,gF.y));
  vec3 wall=mix(vec3(.12,.115,.1),vec3(.09,.105,.11),h2(seed,58.));
  if (hit.y<min(farWall,hit.x)) {
    if (slope.y>0.) return wall*.48;
    vec2 joint=abs(fract(vec2(p.x,z)/(portal?.32:.46)+.5)-.5);
    float tile=smoothstep(.002,.016,min(joint.x,joint.y));
    if (portal) wall=vec3(.195,.18,.16)*(.59+.41*smoothstep(.0,.13,min(p.x,size.x-p.x)));
    return wall*(1.-detail*(portal?.42:.35)*(1.-tile))*(1.15-.8*z/farWall);
  }
  bool side=hit.x<farWall;
  float u=side?z:p.x;
  vec3 c=wall*(.5+.5*step(.14,p.y));
  if (portal) {
    // Warm walls over a stone dado, mailboxes just inside, glazed leaves across the back.
    c=mix(vec3(.12,.115,.104),mix(vec3(.25,.095,.052),vec3(.28,.225,.16),h2(seed,38.)),step(.96,p.y));
    c*=.88+.2*patches(vec2(u,p.y)*5.);
    c*=.52+.48*smoothstep(.0,.12,p.y);
    if (side && p.x<.01 && detail>0.) {
      float boxes=rect(vec2(u,p.y),vec2(.18,1.12),vec2(.94,1.74));
      vec2 f=fract((vec2(u,p.y)-vec2(.18,1.12))/vec2(.38,.155));
      vec3 box=vec3(.33,.31,.26)*(.36+.64*step(.06,min(f.x,f.y)));
      box*=1.-.86*step(.1,f.x)*step(f.x,.9)*step(.66,f.y)*step(f.y,.78);
      c=mix(c,box,boxes*detail);
    }
    if (!side) {
      float x=p.x-size.x*.5, halfDoor=min(.72,size.x*.5-.08);
      vec2 leaf=vec2(abs(x),p.y);
      float door=rect(leaf,vec2(-.1,0.),vec2(halfDoor,2.18));
      vec3 wood=vec3(.126,.072,.036)*(.71+.34*smoothstep(.05,.09,leaf.x));
      wood*=1.-.46*rect(leaf,vec2(.095,.12),vec2(halfDoor-.08,.77));
      vec3 pane=vec3(.36,.43,.45)*(.55+.55*p.y/2.1);
      pane*=1.-.6*cov(fract(leaf.x/.12),.37,.52,gF.x/.12)*detail;
      wood=mix(wood,pane,rect(leaf,vec2(.09,.85),vec2(halfDoor-.08,2.08)));
      wood+=vec3(.92,.67,.31)*rect(vec2(x,p.y),vec2(.035,.87),vec2(.077,1.21));
      c=mix(c,wood*1.35,door);
    }
  } else if (detail>0. && (!side || z>.35)) {
    // Closed counter below the display and a rail below the ceiling.
    c*=.53+.47*smoothstep(.66,.7,p.y);
    c+=vec3(.08,.069,.055)*cov(p.y,.62,.68,gF.y);
    if (word==14.) {
      vec2 drum=vec2(fract(u/.77)-.5,(p.y-.65)/.77);
      float rim=length(drum);
      vec3 panel=mix(vec3(.025,.037,.048)*(.7+.4*drum.y),vec3(.35),smoothstep(.24,.28,rim));
      panel*=1.-.7*cov(rim,.305,.34,gF.x);
      panel*=.6+.4*smoothstep(.0,.08,.5-abs(drum.x));
      panel*=1.-.86*cov(drum.x,-.34,.04,gF.x)*cov(p.y,1.,1.09,gF.y);
      panel*=1.-.6*cov(p.y,.962,.975,gF.y);
      c=mix(c,panel,cov(p.y,.08,1.24,gF.y));
    } else if (word==8. || word==3. || word==15.) {
      float item=floor(u/.42);
      float cloth=cov(p.y,.5+.34*h2(item,seed),1.85,gF.y)*cov(fract(u/.42),.04,.96,gF.x/.42);
      c=mix(c,vec3(.14,.11,.08)*(.7+.6*cos(item+seed+vec3(0.,2.,4.))),cloth);
    } else c+=goods(vec2(u,p.y),seed)*.38;
    c+=vec3(.12)*cov(p.y,size.y-.22,size.y-.2,gF.y);
  }
  float light=portal?1.-.46*z/farWall:(side?.8:1.)*(1.-.52*z/farWall)*(.55+.55*h2(seed,2.));
  return mix(wall*.35,c*light,detail);
}

vec3 shopFrame(float seed){
  float k=h2(seed,97.);
  return k<.45?vec3(.04,.042,.045):k<.8?vec3(.26,.27,.28):vec3(.65,.62,.55);
}

// The glass door reaches the threshold. Only the fixed pane has a kick panel.
void shopWindow(vec2 p,vec2 lo,vec2 hi,float seed,float word,float opening,bool portal){
  vec2 q=p-gV.xy/max(gV.z,.08)*.22-lo, size=hi-lo;
  float inside=rect(q,vec2(0.),size);
  vec3 metal=shopFrame(seed);
  paint(gWall*(q.y<0.?1.08:q.y>size.y?.24:.48),opening);
  if (inside<.003) return;
  vec3 roomLight=groundRoom(clamp(q,vec2(0.),size),size,seed,word,portal);
  if (h2(seed,47.)<.5) q.x=size.x-q.x;
  float door=portal?size.x*.5:min(1.,size.x*.64);
  float lower=portal?.14:mix(.14,.36,step(door,q.x));
  float glass=rect(q,vec2(.058,lower),size-.058);
  float bars=cov(q.x,door-.045,door+.045,gF.x)+cov(q.y,2.08,2.15,gF.y)*step(2.42,size.y);
  float pull=cov(q.x,door-.15,door-.123,gF.x)*cov(q.y,.86,1.37,gF.y);
  if (portal) pull+=cov(q.x,door+.123,door+.15,gF.x)*cov(q.y,.86,1.37,gF.y);
  glass*=1.-clamp(bars+pull,0.,1.);
  float bevel=cov(q.x,door-.045,door-.029,gF.x)+cov(q.y,lower-.018,lower,gF.y);
  float edge=min(min(q.x,size.x-q.x),min(q.y,size.y-q.y));
  vec3 frame=metal*(.38+.62*smoothstep(0.,.034,edge)+.68*bevel);
  paint(mix(frame,vec3(.018,.021,.023),glass),inside*opening);
  vec3 glint, sky=reflection(seed,glint);
  float fres=clamp(dot(gVw,gNw),0.,1.);
  float shine=.55+1.1*smoothstep(.18,.84,q.y/size.y);
  // Dust catches the reflection at the foot of the glass.
  shine+=.35*(1.-smoothstep(lower,lower+.18,q.y))*patches(q*17.);
  gEmit+=opening*inside*((roomLight*(.42+.58*fres)+sky*shine+glint)*glass+pull*.32);
}

float graffiti(vec2 p,float seed){
  vec2 c=floor(p*vec2(1.6,2.2)+seed);
  float on=step(.62,h2(seed,c.x*3.+c.y*7.));
  vec2 f=fract(p*vec2(1.6,2.2)+seed)-.5;
  float line=abs(sin(f.x*9.+h2(seed,c.x)*6.)*.18+f.y)-.035;
  return on*clamp(-line/max(gF.x*3.,.01)+.5,0.,1.);
}

void intercom(vec2 p,float left,float right,float seed){
  if (left<.25) return;
  float inset=min(.3,left-.2);
  float ix=h2(seed,52.)<.5?left-inset-.16:right+inset;
  vec2 b=p-vec2(ix,1.15);
  paint(vec3(.064),rect(b,vec2(-.008,-.01),vec2(.168,.48)));
  paint(vec3(.35,.36,.38)*(.72+.42*b.y),rect(b,vec2(0.),vec2(.16,.47)));
  paint(slatted(vec3(.08),b.y,.012,gF.y),rect(b,vec2(.024,.354),vec2(.136,.432)));
  float row=mod(b.y-.022,.078);
  float tag=cov(row,0.,.048,gF.y)*cov(b.y,.022,.33,gF.y);
  paint(vec3(.8,.8,.72),tag*cov(b.x,.018,.104,gF.x));
  paint(vec3(.058),tag*cov(b.x,.116,.144,gF.x));
}

void groundFloor(vec2 p,uint kind,float word,float seed){
  float gd=gGd;
  float x0=.2, x1=gW-.2;
  vec2 lo=vec2(.2,.07), hi=vec2(gW-.2,max(gd-.78,min(2.22,gd-.24)));
  if (kind==1u || kind==4u || kind==5u || kind==6u || kind==12u) {
    // Shop: a sign over a window, or a roller shutter, or a closed shop.
    float bandHi=gd-.12;
    float state=h2(seed,41.);
    if (kind==12u) {
      paint(gWall*.78,rect(p,vec2(.14,gd-.62),vec2(gW-.14,bandHi))*.7);
    } else shopSign(p,bandHi,hi.y,word,seed);
    // Stone surround, threshold and the two guides of the roller shutter.
    vec3 stone=mix(gWall,vec3(.43,.39,.33),.32);
    paint(stone,rect(p,lo-vec2(.09,.06),hi+vec2(.09,.06)));
    paint(stone*.57,rect(p,lo-.023,hi+.023));
    float opening=rect(p,lo,hi);
    if (opening>.003) {
      bool shutter=kind==5u || kind==6u;
      float drop=shutter?(state<.6?1.:.25+.6*h2(seed,44.)):0.;
      float low=mix(hi.y,lo.y,drop);
      float cover=shutter?cov(p.y,low,hi.y+.04,gF.y):0.;
      if (kind==12u) {
        vec2 q=p-gV.xy/max(gV.z,.12)*.18;
        paint(gWall*.45,opening);
        paint(shopFrame(seed),opening*rect(q,lo,hi));
        paint(vec3(.35,.33,.28),opening*rect(q,lo+.07,hi-.07));
        paint(vec3(.62,.34,.3),opening*rect(q,lo+vec2(.3,1.),lo+vec2(.9,1.45))*step(.5,h2(seed,46.)));
      } else if (cover<.999) shopWindow(p,lo,hi,seed,word,opening,false);
      if (shutter) {
        vec3 cl=rollerPalette[int(h2(seed,43.)*8.)];
        vec3 slats=slatted(cl,p.y-low,.078,gF.y);
        float g=graffiti(p,seed)*step(.6,h2(seed,45.));
        slats=mix(slats,vec3(.1,.1,.11)+.2*vec3(.5+.5*sin(seed*3.),.5,.5+.5*cos(seed*5.)),g*.5);
        float edge=min(p.x-lo.x,hi.x-p.x);
        slats*=.56+.44*smoothstep(.04,.17,edge);
        slats*=.62+.38*smoothstep(0.,.28,hi.y-p.y);
        slats*=1.-.16*gDirt*patches(vec2(p.x*7.,p.y*.45))*(1.-smoothstep(0.,.62,p.y-low));
        float bar=cov(p.y,low,low+.09,gF.y);
        slats=mix(slats,cl*.64,bar);
        float lock=cov(abs(p.x-gW*.5),.12,.27,gF.x)*cov(p.y,low+.13,low+.16,gF.y);
        paint(slats*(1.-.8*lock),cover*opening);
        float guide=1.-smoothstep(.04,.04+gF.x,edge);
        paint(cl*.45,guide*opening);
        gEmit*=(1.-cover)*(1.-guide)*(.52+.48*smoothstep(.0,.25,low-p.y));
      }
    }
    paint(stone*1.12,rect(p,vec2(x0-.06,0.),vec2(x1+.06,lo.y)));
  } else if (kind==2u || kind==3u) {
    // Main door, with a surround and an intercom.
    float dw=clamp(gW*.5,1.25,1.7), dh=min(2.55,gd-.35);
    vec2 dlo=vec2(gW*.5-dw*.5,.0), dhi=vec2(gW*.5+dw*.5,dh);
    vec2 left=dlo-vec2(.2,0.), right=dhi+vec2(.2,.22);
    paint(gWall*vec3(1.1,1.09,1.05)+.04,kind==3u?arch(p,left,right):rect(p,left,right));
    vec3 leaf=doorPalette[int(h2(seed,51.)*4.)];
    float o=kind==3u?arch(p,dlo,dhi):rect(p,dlo,dhi);
    vec2 q=p-gV.xy/max(gV.z,.12)*.2;
    paint(gWall*(q.y>dh?.24:.48),o);
    float panel=o*(kind==3u?arch(q,dlo,dhi):rect(q,dlo,dhi));
    float dx=abs(q.x-gW*.5);
    paint(leaf,panel);
    // Recessed lower leaf panels, brass handle and a single fanlight over the two leaves.
    float field=cov(dx,.076,dw*.5-.09,gF.x)*cov(q.y,.18,.76,gF.y);
    paint(leaf*.48,panel*field);
    paint(leaf*.83,panel*cov(dx,.095,dw*.5-.11,gF.x)*cov(q.y,.21,.735,gF.y));
    float glass=panel*rect(q,dlo+vec2(.105,.91),dhi-vec2(.105,.1));
    if (kind==3u) glass*=arch(q,dlo+vec2(.105,0.),dhi-.105);
    float transom=cov(q.y,2.,2.08,gF.y);
    glass*=1.-transom;
    vec3 glint, sky=reflection(seed,glint);
    paint(vec3(.032,.035,.038),glass);
    gEmit+=(sky+glint)*glass;
    grille(q-dlo,dhi-dlo,.12,glass);
    paint(leaf*.36,panel*cov(dx,-.01,.012,gF.x)*step(q.y,2.08));
    float handle=panel*cov(q.x-gW*.5,.051,.08,gF.x)*cov(q.y,.84,1.24,gF.y);
    paint(vec3(.6,.44,.22),handle);
    paint(gWall*.6,rect(p,vec2(dlo.x-.09,0.),vec2(dhi.x+.09,.07)));
    intercom(p,dlo.x,dhi.x,seed);
  } else if (kind==10u) {
    // Garage door.
    float gw=min(gW-.24,clamp(gW-.6,2.2,3.1));
    float gx=(gW-gw)*mix(.5,.2+.6*h2(seed,63.),step(3.9,gW));
    vec2 glo=vec2(gx,0.), ghi=vec2(gx+gw,min(2.4,gd-.4));
    vec3 cl=garagePalette[int(h2(seed,61.)*6.)];
    paint(gWall*.6,rect(p,glo-vec2(.06,0.),ghi+vec2(.06,.12)));
    float panel=rect(p,glo,ghi);
    vec2 q=p-gV.xy/max(gV.z,.12)*.17;
    paint(gWall*(q.y>ghi.y?.22:.47),panel);
    panel*=rect(q,glo,ghi);
    vec2 rim=min(q-glo,ghi-q);
    vec3 leaf=slatted(cl,q.y,.52,gF.y)*(.58+.42*smoothstep(.04,.23,min(rim.x,rim.y)));
    leaf*=1.-.46*cov(mod(q.y,.52),0.,.012,gF.y)*(1.-smoothstep(.01,.08,gF.y));
    leaf*=1.-.35*gDirt*(1.-smoothstep(.05,.48,q.y))*patches(vec2(q.x*8.,q.y*2.));
    paint(leaf,panel);
    if (h2(seed,62.)<.45) {
      float mid=(glo.x+ghi.x)*.5;
      float glass=rect(q,vec2(glo.x+.2,ghi.y-.5),vec2(ghi.x-.2,ghi.y-.3));
      paint(vec3(.05,.06,.07),glass*panel*(1.-cov(abs(q.x-mid),.4,.455,gF.x)));
    }
    paint(vec3(.1),rect(q,vec2((glo.x+ghi.x)*.5-.15,.9),vec2((glo.x+ghi.x)*.5+.15,.96))*panel);
  } else if (kind==11u || kind==7u) {
    // Open entrance hall.
    vec2 elo=vec2(gW*.5-.85,.08), ehi=vec2(gW*.5+.85,min(2.7,gd-.35));
    paint(gWall*vec3(1.08,1.07,1.03)+.03,rect(p,elo-vec2(.18,0.),ehi+vec2(.18,.2)));
    float a=rect(p,elo,ehi);
    if (a>.003) {
      vec2 size=ehi-elo;
      vec3 hall=groundRoom(clamp(p-elo,vec2(0.),size),size,seed,word,true);
      paint(hall,a);
      gEmit+=hall*.61*a;
    }
    paint(gWall*.59,rect(p,vec2(elo.x-.09,0.),vec2(ehi.x+.09,elo.y)));
    intercom(p,elo.x,ehi.x,seed);
  } else if (kind==8u) {
    // High window with a grate, over the plinth.
    float ww=clamp(gW*.34,.7,1.1);
    vec2 wlo=vec2(gW*.5-ww*.5,1.15), whi=vec2(gW*.5+ww*.5,2.25);
    recess(p,wlo,whi,.2,seed,0.,vec3(0.));
    float inside=rect(p,wlo,whi);
    grille(p-wlo,whi-wlo,.11,inside);
    paint(gWall*vec3(1.1,1.09,1.05)+.04,rect(p,vec2(wlo.x-.08,wlo.y-.06),vec2(whi.x+.08,wlo.y)));
  } else if (kind==9u) {
    // Portal with two glass doors.
    vec2 plo=vec2(.35,.08), phi=vec2(gW-.35,min(2.7,gd-.4));
    paint(gWall*vec3(1.1,1.09,1.05)+.04,rect(p,plo-vec2(.15,0.),phi+vec2(.15,.2)));
    float a=rect(p,plo,phi);
    shopWindow(p,plo,phi,seed,word,a,true);
    paint(gWall*.59,rect(p,vec2(plo.x-.09,0.),vec2(phi.x+.09,plo.y)));
    intercom(p,plo.x,phi.x,seed);
  } else {
    // Blank wall with a vent or two.
    float v=step(.45,h2(seed,71.));
    float vx=mix(.4,gW-.7,h2(seed,72.));
    paint(vec3(.08,.08,.08),rect(p,vec2(vx,.3),vec2(vx+.34,.44))*v);
    paint(slatted(vec3(.4),p.y,.04,gF.y),rect(p,vec2(vx,.3),vec2(vx+.34,.44))*v*.5);
  }
}
`,Ui=e=>`
  if (gl_FrontFacing) {
    // Packed 24-bit integers are exact. Adding .5 would round odd values up above 2^23.
    uvec4 d=uvec4(vBay);
    gW=float(d.x&255u)/32.;
    gSt=float((d.x>>8u)&31u)/20.+2.4;
    int floors=int((d.x>>13u)&15u);
    float gh=float((d.x>>17u)&127u)/16.;
    uint groundKind=d.y&15u, upperKind=(d.y>>4u)&15u, topKind=(d.y>>8u)&15u;
    gSeed=float((d.y>>12u)&255u)+1.;
    uint material=(d.y>>22u)&3u;
    gPlinthH=float((d.y>>20u)&3u)*.2+.4;
    float word=float(d.z&15u);
    gShutterKind=int((d.z>>4u)&3u);
    gShutter=shutterPalette[(d.z>>6u)&7u];
    gFrame=framePalette[(d.z>>9u)&3u];
    uint balcony=(d.z>>11u)&7u;
    float sizeCode=float((d.z>>14u)&3u);
    gSize=sizeCode<.5?1.:sizeCode<1.5?1.14:sizeCode<2.5?.88:1.25;
    gSill=float((d.z>>16u)&3u);
    gHood=float((d.z>>18u)&3u);
    uint plinth=(d.z>>20u)&3u;
    uint cornice=(d.z>>22u)&3u;
    uint family=(d.w>>15u)&3u;
    bool pilasters=((d.w>>14u)&1u)==1u;
    gDirt=float((d.w>>17u)&7u)/7.;
    bool flip=((d.w>>20u)&1u)==1u;
    gFlip=flip;
    bool first=((d.w>>21u)&1u)==1u, last=((d.w>>22u)&1u)==1u, bands=((d.w>>23u)&1u)==1u;
    gFamily=int(family);
    gDepth=family==2u?.34:family==1u?.12:.24;
    gGd=min(gh,max(1.15*gSt,3.4));

    vec2 w=vWall;
    gF=max(fwidth(w),vec2(.0004));
    gDx=dFdx(w);
    gDy=dFdy(w);
    vec3 Nv=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
    gNw=normalize((vec4(Nv,0.)*viewMatrix).xyz);
    gVw=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
    gTw=normalize(vec3(gNw.z,0.,-gNw.x))*(flip?-1.:1.);
    gV=vec3(dot(gVw,gTw),gVw.y,dot(gVw,gNw));
    #if NUM_HEMI_LIGHTS>0
      gSkyHi=hemisphereLights[0].skyColor*.4;
      gSkyLo=mix(hemisphereLights[0].skyColor,vec3(dot(hemisphereLights[0].skyColor,vec3(.33))),.45)*.3;
    #else
      gSkyHi=vec3(.6,.7,.85); gSkyLo=vec3(.45,.5,.55);
    #endif
    #if NUM_DIR_LIGHTS>0
      gSunDir=normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz);
      gSunCol=directionalLights[0].color*.3;
    #else
      gSunDir=vec3(0.,1.,0.); gSunCol=vec3(0.);
    #endif

    gWx=dot(vWorld.xz,gTw.xz);
    gWy=vWorld.y;
    gSunDirN=dot(gSunDir,gNw);
    gSunOn=smoothstep(.02,.25,gSunDirN);
    gSunT=dot(gSunDir,gTw);
    gWall=diffuseColor.rgb;
    gCol=gWall;
    gEmit=vec3(0.);

    // The surface of the wall, in coordinates that run on across the bays: grain, mottling, streaks, a tone for every panel.
    vec2 m=vec2(gWx,gWy);
    ${e?"float grain=patches(m*7.);":"float grain=mix(patches(m*7.),patches(m*7.)*.6+patches(m*19.)*.4,1.-smoothstep(.004,.02,max(fwidth(gWx),fwidth(gWy))));"}
    gCol*=mix(.95,1.04,grain);
    ${e?"float mottle=patches(m*vec2(.9,.55));":"float mottle=patches(m*vec2(.9,.55))*.55+patches(m*vec2(3.1,2.3)+9.)*.45;"}
    gCol*=mix(1.-.13*(.4+gDirt),1.05,mottle);
    ${e?"":"gCol*=1.-.1*gDirt*smoothstep(.5,.9,patches(m*vec2(6.,.2)+4.));"}
    gCol*=1.+(h2(floor(gWx/6.),floor(gWy/gSt)+gSeed*0.)-.5)*.06;
    gCol=mix(gCol,vec3(dot(gCol,vec3(.3,.5,.2)))*1.05,.14*smoothstep(.2,.9,gNw.z));
    gCol*=mix(vec3(1.),vec3(.95,.98,.95),smoothstep(.2,.9,-gNw.z));
    if (material==1u) {
      if (vWall.y>=0.) {
        float row=gWy/.065;
        vec2 course=vec2(gWx/.24+.5*mod(floor(row),2.),row);
        vec2 cell=fract(course), edge=min(cell,1.-cell);
        float pixel=max(fwidth(course.x)*2.9,fwidth(course.y));
        float detail=1.-smoothstep(.35,1.1,pixel);
        float joint=1.-smoothstep(.055,.09+pixel*.27,min(edge.x*2.9,edge.y));
        gCol*=mix(1.,.84+.3*speck(floor(course)),detail);
        gCol=mix(gCol,gCol*vec3(1.19,1.29,1.34),.7*joint*detail);
      } else gCol=mix(vec3(.5,.47,.42),gCol*1.4,.12)*(.9+.15*grain);
    }
    if (gFamily==2) {
      // Rough old plaster: blotches, and patches where it has fallen and shows the stone.
      gCol*=mix(.84,1.06,patches(m*vec2(.7,.5)+31.));
      float bare=.8*smoothstep(.7,.8,patches(m*vec2(.31,.43)+61.)*.75+grain*.25);
      vec2 course=vec2(gWx*1.7+floor(gWy*3.4)*.5,gWy*3.4), edge=abs(fract(course)-.5);
      float block=mix(.8,1.02,speck(floor(course)))*(1.-.16*smoothstep(.4,.48,max(edge.x,edge.y)));
      gCol=mix(gCol,gCol*vec3(.93,.86,.77)*block,bare*(1.-smoothstep(.25,.8,fwidth(course.y))));
    }
    gWall=gCol;

    float topH=float(floors)*gSt;
    float yg=w.y+gh;
    if (w.y>=0.) {
      float k=floor(w.y/gSt);
      float fy=w.y-k*gSt;
      int j=floors-1-int(k);
      if (j>=0 && w.y<topH) {
        vec2 p=vec2(w.x,fy);
        uint kind=j==0?topKind:upperKind;
        if (j>=1 && j<=7) {
          uint e=(d.w>>(2u*uint(j-1)))&3u;
          if (e==2u) kind=0u;
          else if (e==3u) kind=1u;
          else if (e==1u) kind=(kind==3u||kind==4u)?2u:kind==2u?1u:kind==1u?2u:kind==5u?1u:kind;
        }
        if (pilasters) {
          float strip=rect(p,vec2(-1.,-1.),vec2(.2,gSt+1.))+rect(p,vec2(gW-.2,-1.),vec2(gW+1.,gSt+1.));
          paint(gWall*vec3(1.07,1.06,1.03)+.02,strip);
          paint(gWall*.7,(cov(p.x,.2,.23,gF.x)+cov(p.x,gW-.23,gW-.2,gF.x))*.6);
        }
        if (bands && k>0.) {
          paint(gWall*vec3(1.08,1.07,1.04)+.03,rect(p,vec2(-1.,-.1),vec2(gW+1.,.12)));
          paint(gWall*.7,rect(p,vec2(-1.,-.2),vec2(gW+1.,-.1)));
        }
        upperOpening(p,int(kind),float(j),j==0?1.:0.);
        if (balcony>0u && (kind==3u || kind==4u) && j>=0) {
          // The slab above the lower floor has left a stain on it.
        }
        // Dirt from the slab or the string course above.
        if (fy>gSt-.9) gCol*=1.-.16*gDirt*smoothstep(gSt-.9,gSt,fy)*(.5+.5*patches(vec2(w.x*3.,gSeed)));
      }
      // Cornice.
      if (cornice==2u) {
        paint(gWall*vec3(1.1,1.09,1.05)+.04,rect(w,vec2(-1.,topH-.5),vec2(gW+1.,topH+.5)));
        paint(gWall*.5,rect(w,vec2(-1.,topH-.63),vec2(gW+1.,topH-.5)));
      } else if (cornice==1u) {
        paint(gWall*vec3(1.08,1.07,1.04)+.03,rect(w,vec2(-1.,topH-.4),vec2(gW+1.,topH+.5)));
        paint(gWall*.65,rect(w,vec2(-1.,topH-.46),vec2(gW+1.,topH-.4)));
      } else if (cornice==3u) {
        paint(gWall*vec3(1.1,1.09,1.05)+.04,rect(w,vec2(-1.,topH-.14),vec2(gW+1.,topH+.5)));
        paint(gWall*.6,rect(w,vec2(-1.,topH-.22),vec2(gW+1.,topH-.14)));
      }
      if (w.y>topH-1.1) gCol*=1.-.12*gDirt*patches(vec2(w.x*5.,gSeed))*smoothstep(topH-1.1,topH-.55,w.y);
    } else {
      // Ground floor.
      float hh=w.y+gh;
      vec2 p=vec2(w.x,hh);
      // Plinth: thin slabs of stone a little darker than the wall, or the rusticated ground floor of a few old buildings.
      float ph=plinth==3u?gGd:plinth==0u?0.:gPlinthH;
      if (plinth>0u && hh<ph) {
        float below=cov(hh,-3.,ph,gF.y);
        if (plinth==2u) paint(gWall*.84,below);
        else {
          float course=plinth==3u?.46:ph/max(1.,floor(ph/.5));
          float row=floor(max(hh,0.)/course);
          float u=gWx/(plinth==3u?.9:.6+.4*h2(row,gSeed*0.+3.))+h2(row,7.)*3.;
          float slab=floor(u);
          float seam=plinth==3u?.012:.003;
          vec2 f=vec2(fract(u)*(plinth==3u?.9:.8),fract(max(hh,0.)/course)*course);
          float edge=min(min(f.x,(plinth==3u?.9:.8)-f.x),min(f.y,course-f.y));
          float joint=1.-smoothstep(seam,seam+max(max(gF.x,gF.y),.002),edge);
          vec3 stone=gWall*(plinth==3u?.95:.88)*(.94+.1*speck(vec2(slab,row+gSeed*0.)));
          stone*=1.-.3*joint*(1.-smoothstep(.05,.3,max(gF.x,gF.y)));
          paint(stone,below);
          paint(gWall*1.08,cov(hh,ph-.03,ph,gF.y)*step(float(plinth),1.5)*.8);
        }
      }
      if (hh>-.001 && hh<gGd+.2) groundFloor(p,groundKind,word,gSeed*1.7);
      // Damp climbing the wall, and the buried part.
      float rise=.5+.7*patches(vec2(w.x*1.3+gSeed,.5));
      gCol*=1.-.3*gDirt*(1.-smoothstep(0.,rise,hh));
      if (hh<0.) gCol*=.6;
    }
    // Vertical staining at the ends of the wall, where the downpipes run.
    if (first || last) {
      float edge=first?w.x:gW-w.x;
      gCol*=1.-.35*gDirt*(1.-smoothstep(.0,.3,edge))*(.4+.6*patches(vec2(w.y*.8,gSeed)));
    }
    diffuseColor.rgb=gCol;
    totalEmissiveRadiance+=gEmit;
  }
`,ji=new Map,ha=32,dn=`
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
`,eo={tiles:`
    float worn=patches(vSpot.xz*.19)*.64+patches(vSpot.xz*.76)*.36;
    // Remove the large light patch that would repeat every 2.4 m.
    float lod=log2(max(length(dFdx(vMapUv)),length(dFdy(vMapUv)))*768.);
    vec3 base=textureLod(map,vMapUv,max(6.45,lod)).rgb;
    diffuseColor.rgb*=vec3(.58,.43,.33)/max(base,vec3(.07));
    diffuseColor.rgb*=mix(.54,1.40,worn);
    vec2 grid=vMapUv*vec2(11.,6.)+vec2(.35,.38);
    float unit=speck(floor(grid))-.5;
    float near=1.-smoothstep(.2,1.3,max(fwidth(grid.x),fwidth(grid.y)));
    // Old roofs mix tiles of every age: the less orange the tint, the more they differ.
    vec3 tint=diffuse;
    #ifdef USE_COLOR
      tint*=vColor;
    #endif
    float old=1.-smoothstep(1.,1.3,tint.r/max(tint.g,.01));
    diffuseColor.rgb*=1.+near*unit*mix(vec3(.52,.63,.74),vec3(1.02,1.04,1.06),old);
    // Among them some are still terracotta and some grey.
    diffuseColor.rgb*=1.+near*old*(speck(floor(grid)+7.)-.5)*vec3(.34,-.06,-.32);
    float ash=smoothstep(.43,.88,patches(vSpot.xz*.35+40.));
    diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.36,.51,.13))*vec3(1.1,1.02,.92),.5*ash);`,render:`
    vec3 n=abs(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=n.x>n.z?vSpot.z:vSpot.x;
    vec2 wall=n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y*.3);
    float worn=patches(wall*vec2(.7,.5))*.55+patches(wall*vec2(.13,.2)+17.)*.45;
    diffuseColor.rgb*=mix(vec3(.88,.865,.84),vec3(1.07),worn);
    diffuseColor.rgb*=.965+.07*patches((n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y))*2.9);`,bank:`
    vec3 n=abs(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=n.x>n.z?vSpot.z:vSpot.x;
    vec2 wall=vec2(along,vSpot.y);
    float rough=patches(wall*vec2(4.,2.))*.45+patches(vSpot.xz*1.3)*.55;
    float wash=smoothstep(.35,.76,patches(wall*vec2(1.7,.3))*.67+.33*rough);
    diffuseColor.rgb*=1.08-.42*wash+.16*(rough-.5);
    if (diffuseColor.r>diffuseColor.b && n.y<max(n.x,n.z)) {
      vec2 course=wall/vec2(.55,.28)+.11*(rough-.5);
      course.x+=.5*mod(floor(course.y),2.);
      vec2 seam=abs(fract(course)-.5);
      float block=.88+.26*speck(floor(course))-.25*smoothstep(.43,.50,max(seam.x,seam.y));
      diffuseColor.rgb*=mix(block,1.,smoothstep(.15,.55,fwidth(course.y)));
    }`,brick:`
    vec3 n=normalize(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=dot(vSpot.xz,normalize(vec2(n.z,-n.x)));
    float row=vSpot.y/.075;
    vec2 course=vec2(along/.245+.5*mod(floor(row),2.),row);
    vec2 cell=fract(course), edge=min(cell,1.-cell);
    float pixel=max(fwidth(course.x)*2.9,fwidth(course.y));
    float detail=1.-smoothstep(.35,1.1,pixel);
    float joint=1.-smoothstep(.055,.09+pixel*.27,min(edge.x*2.9,edge.y));
    float tint=.86+.25*speck(floor(course));
    diffuseColor.rgb*=mix(1.,tint,detail);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.19,1.29,1.34),.75*joint*detail);`,plaster:`
    vec3 n=abs(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=n.x>n.z?vSpot.z:vSpot.x;
    vec2 wall=n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y);
    float worn=patches(wall*vec2(.48,.16))*.5+patches(wall*vec2(.095,.12)+17.)*.5;
    // Divided by the mean of the texture, so that dirt varies the plaster without darkening the whole city.
    vec3 dirt=texture2D(patina,wall/7.6).rgb*vec3(4.1,4.5,5.5);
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
    #endif`};new Ot(.5,.37,.28);Te("intemperie",(e,t)=>{e.onBeforeCompile=o=>{o.vertexShader=`varying vec3 vSpot;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(o.uniforms.patina=ne("patina")),o.fragmentShader=`uniform sampler2D patina;
`+dn+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+eo[t])},e.customProgramCacheKey=()=>"weather-"+t});const yo=64;Te("celle",(e,t)=>{const o=e.onBeforeCompile;e.onBeforeCompile=(n,i)=>{o.call(e,n,i),t&&(n.uniforms.historic=ne("plaster"),n.uniforms.patina=ne("patina"),n.fragmentShader=`uniform sampler2D historic;
`+n.fragmentShader.replace(eo.render,`if (vMapUv.y<4.) { ${eo.plaster}
        } else { ${eo.render} }`)),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        ${t?`if (vMapUv.y<4.) {
          vec2 plasterUv=vMapUv;
          if (plasterUv.x<0.) {
            float firstPlain=floor(-plasterUv.x/${ha}.)-1.;
            plasterUv.x=mod(-plasterUv.x,${ha}.)-.5;
            vec2 wall=vec2(.02,.895)+.085*fract(8.*plasterUv);
            vec2 texel=8.*(1.-plasterUv.y)>=firstPlain?wall:plasterUv;
            diffuseColor*=textureGrad(historic,texel,dFdx(plasterUv),dFdy(plasterUv));
          } else diffuseColor*=texture2D(historic,plasterUv);
        } else`:""} {
        float atlasRow=floor(vMapUv.y/32.), down=vMapUv.y-atlasRow*32., u=vMapUv.x;
        // Negative u carries the distance to the threshold, in fractions of a storey.
        float code=u<0. ? ceil(-u/${yo}.) : 0.;
        u+=code*${yo}.;
        float column=u+floor(down)*4., scaleV=1.;
        float entrance=floor(atlasRow/8.);
        atlasRow=mod(atlasRow,8.);
        if (entrance>.5 && down>=24.) {
          atlasRow=7.;
          column=entrance<1.5?mod(u,4.):2.*entrance+mod(u,2.);
          down-=24.;
          float foot=code>0.?(code-1.)/${yo}.:1., head=max(0.,foot-1.);
          if (foot==0. || down<head || down>foot) {
            atlasRow=6.;
            column=.5;
            down=.5;
          } else {
            scaleV=1./(foot-head);
            down=(down-head)*scaleV;
          }
          down=min(down,.985);
        }
        vec2 cell=vec2(column/8.,1.-(atlasRow+fract(down))/8.);
        vec2 per=vec2(.125,-.125*scaleV);
        diffuseColor*=textureGrad(map,cell,dFdx(vMapUv)*per,dFdy(vMapUv)*per);
        }
      #endif
      // Roofs without tiles: stains and the joints between the strips of felt.
      vec3 tilt=abs(cross(dFdx(vSpot),dFdy(vSpot)));
      if (tilt.y>1.4*max(tilt.x,tilt.z)) {
        float strips=vSpot.x*.88-vSpot.z*.31, joint=abs(fract(strips)-.5);
        diffuseColor.rgb*=mix(.66,1.12,patches(vSpot.xz*.17)*.55+patches(vSpot.xz*.8+9.)*.45);
        diffuseColor.rgb*=.96+.08*speck(vec2(floor(strips),3.));
        diffuseColor.rgb*=1.-.22*smoothstep(.45,.49,joint)*(1.-smoothstep(.1,.5,fwidth(strips)));
      }`)};const a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+(t?"-mixed-cells":"-cells")});function fn(e){e.uniforms.panorama=ne("panorama"),e.uniforms.panoramaOffset=ne("panorama-offset"),e.fragmentShader=Ri+e.fragmentShader}Te("prospetto",(e,t)=>{e.onBeforeCompile=o=>{o.uniforms.signs=ne("insegne"),o.vertexShader=Wi+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+$i),o.fragmentShader=Ei+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Ui(t)),fn(o)},e.customProgramCacheKey=()=>"prospetto"+(t?"-phone":"")});Te("parapetti",e=>{e.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vSpot;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=dn+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      // The six strips in parapetti.ts run from 12 texels below the floor to 60 above it.
      float strip=vAlphaMapUv.y*6., x=vAlphaMapUv.x, h=(fract(strip)*80.-16.)/60.;
      int kind=int(strip);
      float pixel=max(fwidth(x),fwidth(h));
      float seam=min(fract(x),1.-fract(x));
      float detail=1.-smoothstep(.025,.16,pixel);
      vec3 slab=diffuseColor.rgb, iron=vec3(.063,.057,.05);
      vec3 c=iron;
      if ((kind==3 || kind==4) && h<.82) {
        if (kind==4) slab*=vec3(.69,.61,.54);
        vec2 p=vec2(x+dot(vSpot.xz,vec2(.17,.13)),vSpot.y);
        float stain=patches(p*vec2(4.,.74));
        float drip=1.-smoothstep(.008,.058,seam);
        float grain=patches(p*vec2(29.,2.3));
        c=slab*(.82+.19*stain+.09*grain);
        if (h<0.) {
          c*=.77+.2*smoothstep(-.19,-.12,h);
          c*=1.-.4*smoothstep(-.05,-.015,h);
          c*=1.-.29*drip*grain;
        } else {
          if (kind==4) {
            float row=h/.065;
            vec2 brick=vec2(x*6.+.5*mod(floor(row),2.),row);
            vec2 edge=abs(fract(brick)-.5);
            float mortar=smoothstep(.43,.49,max(edge.x,edge.y));
            c=vec3(.275,.148,.106)*(.83+.34*speck(floor(brick))*detail+.17*(1.-detail));
            c=mix(c,vec3(.51,.42,.34),mortar*.64*detail);
          } else c*=1.-.28*(1.-smoothstep(.001,.007+pixel,seam))*detail;
          c*=.79+.21*smoothstep(0.,.09,h);
          c*=1.-.37*(drip*.6+grain*stain)*smoothstep(.1,.8,h);
          c*=1.-.46*smoothstep(.71,.767,h);
          if (h>.77) c=slab*(.74+.21*stain);
        }
      } else if (kind==5 && h<.92 && seam>.036) {
        vec3 view=normalize(vViewPosition), N=normalize(vNormal);
        float oblique=1.-abs(dot(view,N));
        c=vec3(.21,.35,.4)*(.75+.4*h+oblique);
        c+=.07*smoothstep(.44,.49,abs(fract(x)-.5));
        vec3 ray=reflect(-view,N)*mat3(viewMatrix);
        if (ray.y>.0) totalEmissiveRadiance+=clouds(ray)*(.14+.42*oblique)*smoothstep(0.,.24,ray.y);
      } else {
        if (kind>=2) c=vec3(.103,.116,.117);
        c*=1.+.68*smoothstep(.976,1.,h);
      }
      diffuseColor.rgb=c;`),fn(t)},e.customProgramCacheKey=()=>"parapetti"});function Ni(e,t){return ji.set(e,t),ne(e).value=t,t}const wo=2048,bo=4096,Oi=9,pa=new Nn,Bi=new On;new Go;const ua=new re,va=new re,Vi=new Go;function Hi(e,t,o){const a=Oi*t;return ua.set(e[a]/100,e[a+1]/100,e[a+2]/100),pa.set(e[a+4]/wo,e[a+3]/wo,e[a+5]/wo,"YXZ"),va.set(e[a+6]/bo,e[a+7]/bo,e[a+8]/bo),o.compose(ua,Bi.setFromEuler(pa),va)}function Gi(e,t){const o=new Float32Array(16*t);for(let a=0;a<t;a++)Hi(e,a,Vi).toArray(o,16*a);return o}function Ki(e){const t=new Worker(new URL(""+new URL("lettore-D_7YJnVe.js",import.meta.url).href,import.meta.url),{type:"module"}),o=new Map,a={bytes:0};let n=0;t.onmessage=({data:{id:s,content:d,bytes:c,error:r}})=>{const{resolve:l,reject:f}=o.get(s);o.delete(s),a.bytes+=c??0,d?l(d):f(new Error(r))},t.onerror=s=>{for(const{reject:d}of o.values())d(new Error("Lettura dei blocchi interrotta · "+s.message));o.clear()};const i=(s,d)=>new Promise((c,r)=>{const l=++n;o.set(l,{resolve:c,reject:r}),t.postMessage({id:l,url:e+s,plain:d})});return{total:a,read:s=>i(s),plain:s=>i(s,!0)}}const Yi={MeshLambertMaterial:Ko,MeshPhongMaterial:Hn,MeshBasicMaterial:Vn,LineBasicMaterial:Bn};async function Xi(e,t,o){return Promise.all(e.map(async({picture:a,photo:n,file:i,raw:s,name:d,settings:c,repeat:r})=>{const l=a?await t(a):i?await o(i):s?new po(Uint8Array.from(atob(s.data),f=>f.charCodeAt(0)),s.width,s.height):new Ya;return Object.assign(l,c),r&&l.repeat.set(...r),s&&(l.needsUpdate=!0),d&&Ni(d,l),n?null:l}))}function Qi({materials:e},t,o,a){return e.map(({type:n,params:i,maps:s,recipe:d})=>{const c=new Yi[n];for(const[r,l]of Object.entries(i)){const f=c[r];f instanceof Ot||f instanceof Pt?f.fromArray(l):c[r]=l}for(const[r,l]of Object.entries(s))c[r]=t[l]??o(a[l].photo);return d?Pi(c,d):c})}const Ft=e=>(e.onUpload(()=>{e.array=null}),e);function Zi({streams:e},t,o){const a={};for(const[n,i]of Object.entries(t)){const[s,d]=n.split(":"),c=e[n],r=Number(d)/c.BYTES_PER_ELEMENT,l=c.subarray(i*r,(i+o)*r);if(c instanceof Float32Array)a[s]=Ft(new Yo(l,r));else{const f=Ft(new Kn(l,r));a[s]=new Ze(f,3,0,!0),s==="position"&&(a.fine=new Ze(f,2,2,!0))}}return a}function Ji(e,t,o){const{header:{materials:a,geometries:n,meshes:i,common:s=[]},streams:d}=e,c=new Map,r=({geometry:l,index:[f,h,p]})=>{const{at:v,count:u,sphere:g}=n[l],w=JSON.stringify(v),k=new Qa;c.has(w)||c.set(w,Zi(e,v,u));for(const[x,m]of Object.entries(c.get(w)))k.setAttribute(x,m);return k.setIndex(Ft(new Yo(d[f].subarray(h,h+p),1))),k.boundingSphere=new Do(new re(...g),g[3]),k};return o.push(...s.map(r)),i.map(l=>{const{name:f,material:h,matrix:p,flags:v,order:u,instances:g}=l,w=l.shared?o[l.geometry]:r(l),k=t.get(a[h]);let x;if(g){const m=new Xo(w,k,0),{count:y,at:S,pose:$,tint:b,sphere:T,box:R}=g;m.count=y;const A=$?Gi(d["long:36"].subarray(9*S,9*(S+y)),y):d["instances:64"].subarray(16*S,16*(S+y));m.instanceMatrix=Ft(new _o(A,16)),b!==void 0&&(m.instanceColor=Ft(new _o(d["tints:12"].subarray(3*b,3*(b+y)),3))),m.boundingSphere=new Do(new re(...T),T[3]),m.boundingBox=new Ja(new re(...R),new re(...R.slice(3))),x=m}else x=v&qi?new Za(w,k):new Mt(w,k);return f&&(x.name=f),x.castShadow=!!(v&Si),x.receiveShadow=!!(v&Ci),x.renderOrder=u??0,p.length===4?x.matrix.makeScale(p[3],p[3],p[3]).setPosition(p[0],p[1],p[2]):x.matrix.fromArray(p),x.matrixAutoUpdate=!1,x.matrixWorld.copy(x.matrix),x.visible=!1,x})}const es=({lights:e})=>e.map(({color:t,intensity:o,distance:a,decay:n,at:i})=>{const s=new Gn(new Ot(...t),o,a,n);return s.position.set(...i),s});function ts({programs:e},t){const o=new Xa;for(const{material:a,attributes:n,instanced:i,tinted:s,shaded:d,casts:c}of e){const r=new Qa;for(const[f,h]of n)r.setAttribute(f,new Yo(new Float32Array(3*h),h));const l=i?new Xo(r,t[a],1):t[a].type.startsWith("Line")?new Za(r,t[a]):new Mt(r,t[a]);s&&(l.instanceColor=new _o(new Float32Array(3),3)),l.receiveShadow=!!d,l.castShadow=!!c,l.frustumCulled=!1,o.add(l)}return o}const ko=e=>new Ja(new re(e[0],e[1],e[2]),new re(e[3],e[4],e[5]));class os{failures=0;bytes=0;pages;present;state;retry;missed;away;slack;zones;near;common=[];boxes;lit=new Set;arrivals=0;partial=!1;drawn=-1/0;coming=0;eye=new re(1/0,0,0);scene;index;materials;gates;read;reach;constructor(t,o,a,n,i){this.scene=t,this.index=o,this.read=n,this.reach=i;const{blocks:s,gates:d}=o;this.materials=new Map(o.materials.map(({id:c},r)=>[c,a[r]])),this.gates=new Map(d.map((c,r)=>[Mi(c),r])),this.present=s.map(()=>[]),this.state=s.map(()=>"absent"),this.retry=s.map(()=>0),this.missed=s.map(()=>0),this.away=new Float32Array(s.length),this.slack=new Float32Array(s.length),this.near=new Uint8Array(d.length),this.zones=d.map(({zone:c})=>c.length===4?new Do(new re(...c),c[3]):ko(c)),this.boxes=s.map(c=>c.cast?ko(c.box):null)}async open(t){this.state[0]="coming",this.place(0,await t)}get loaded(){return this.state.filter(t=>t==="here").length}get pending(){return this.missing(1/0)+(this.pages?.pending??0)}missing(t){return this.wanted().filter(o=>this.state[o]!=="here"&&!this.retry[o]&&(t===1/0||this.slack[o]<0&&this.away[o]<t)).length}wanted(){const t=[];for(let o=1;o<this.state.length;o++)(this.lit.has(o)||this.slack[o]<this.reach.ask)&&t.push(o);return t}update(t){this.eye.copy(t),this.slack.fill(1/0),this.away.fill(1/0);const{gates:o}=this.index;for(let a=0;a<o.length;a++){const n=this.zones[a].distanceToPoint(t),{at:i,blocks:s}=o[a];for(const d of s)this.away[d]=Math.min(this.away[d],n),this.slack[d]=Math.min(this.slack[d],n-i)}this.fetch();for(let a=1;a<this.state.length;a++)this.state[a]==="here"&&this.slack[a]>this.reach.drop&&!this.lit.has(a)&&this.drop(a);this.pages?.update(t,a=>this.state[a]==="here")}fetch(){const t=performance.now(),o=this.wanted().filter(n=>this.state[n]==="absent"&&this.retry[n]<=t),a=n=>this.slack[n]<0?this.away[n]:this.slack[n]<this.reach.ask?1e4+this.slack[n]:1e5;o.sort((n,i)=>a(n)-a(i));for(const n of o){if(this.coming>=10)break;this.ask(n)}}async ask(t){this.state[t]="coming",this.coming++;try{const o=await this.read(this.index.blocks[t].file);this.place(t,o),this.retry[t]=this.missed[t]=this.failures=0}catch(o){console.warn(o instanceof Error?o.message:o),this.failures++,this.state[t]="absent",this.retry[t]=performance.now()+15e3*2**Math.min(this.missed[t]++,4)}finally{this.coming--}this.fetch()}place(t,o){const a=Ji(o,this.materials,this.common),n=o.header.gates.map(i=>this.gates.get(i)+1);this.present[t]=a.map((i,s)=>{const{gates:d,flags:c,box:r}=o.header.meshes[s];return this.scene.add(i),{mesh:i,gates:d.map(l=>Math.sign(l)*n[Math.abs(l)-1]),hidden:!!(c&Ai),box:i.castShadow&&r?ko(r):void 0}}),this.state[t]="here",this.bytes+=this.index.blocks[t].bytes,this.present[t].some(i=>i.box)&&this.arrivals++}drop(t){const o=new Set(this.common);for(const{mesh:a}of this.present[t]){a.removeFromParent();const{geometry:n}=a;o.has(n)||n.dispose(),a instanceof Xo&&a.dispose()}this.present[t]=[],this.state[t]="absent",this.bytes-=this.index.blocks[t].bytes}shine(t){this.lit.clear(),this.boxes.forEach((o,a)=>{o&&t.intersectsBox(o)&&this.lit.add(a)}),this.eye.x<1/0&&this.update(this.eye)}lacking(){return[...this.lit].some(t=>this.state[t]!=="here"&&!this.retry[t])}stale(t,o){return!this.arrivals||this.lacking()?!1:this.partial||t-this.drawn>(o?500:5e3)}cast(t,o=!1){o||(this.arrivals=0,this.partial=this.lacking(),this.drawn=performance.now());for(const a of this.present)for(const{mesh:n,box:i}of a)n.visible=n.castShadow=!!i&&t.intersectsBox(i)}seen(t){const{gates:o}=this.index;for(let a=0;a<o.length;a++)this.near[a]=Number(this.zones[a].distanceToPoint(t)<o[a].at&&o[a].blocks.every(n=>this.state[n]==="here"));for(const a of this.present)for(const{mesh:n,gates:i,hidden:s}of a)n.visible=!s&&i.every(d=>d>0?this.near[d-1]===1:this.near[-d-1]===0)}async settled(t=1/0,o){const a=this.missing(t);for(let n=a;n>0;n=this.missing(t))o?.(1-n/a),await new Promise(i=>setTimeout(i,15));this.pages?.update(this.eye,n=>this.state[n]==="here")}}const ma=-1353.9,ga=-2248.4,hn=106,xa=110,pn=Math.PI/180,ya=Math.sin(hn*pn),wa=Math.cos(hn*pn),as=[252.97,252.54,251.71,250.7,249.53,248.35,247.18,246,244.71,243.77],un=[253.02,252.88,252.68,252.28,251.8,251.25,250.65,250.1,249.6,249.12,248.5],ns=[256.6,257,257.7,257.6,257.55,257.35,256.4],wt=13,vn=68,ao=(e,t)=>{const o=Math.max(0,Math.min(t/12,e.length-1.0001)),a=Math.floor(o);return ke(e[a],e[a+1],o-a)},is=e=>ao(as,e),mn=(e,t)=>[(e-ma)*ya-(t-ga)*wa,(e-ma)*wa+(t-ga)*ya],Ht=(e,t,o,a)=>$t(Math.min(1,Math.max(0,Math.min(e-t,o-e)/a)));function ss(e){return(t,o)=>{const[a,n]=mn(t,o);if(a<-8||a>124||n<-17||n>22)return e(t,o);const i=e(t,o);return n<wt?ke(i,ao(un,a),Ht(a,-8,124,8)*Ht(n,-17,wt+4,4)):ke(i,ao(ns,a),Ht(a,-8,vn+6,6)*Ht(n,wt-5,22,5))}}function rs(e){const t=is,o=(i,s,d)=>{const[c,r]=mn(i,s);return c>=0&&c<=(d?xa+6:xa)&&Math.abs(r)<(d?10:4)?t(c)-(d?.45:0):d&&c>-6&&c<vn+4&&r>=wt-1&&r<wt+4?r<wt+2.4?Math.min(e(i,s),ao(un,c)-.3):e(i,s)-.3:e(i,s)};return{terrain:(i,s)=>o(i,s,!0),floor:(i,s)=>o(i,s,!1),bed:t}}function ls(e){return t=>{if(t<=e[0][0])return e[0][1];for(let o=1;o<e.length;o++){if(t>e[o][0])continue;const[a,n]=e[o-1],[i,s]=e[o];return n+(s-n)*(t-a)/(i-a)}return e[e.length-1][1]}}function cs(e,t,o){let a=0,n=1/0,i=0,s=0;for(let d=1;d<e.length;d++){const c=e[d-1],r=Math.hypot(e[d][0]-c[0],e[d][1]-c[1]),l=(e[d][0]-c[0])/r,f=(e[d][1]-c[1])/r,h=(t-c[0])*l+(o-c[1])*f,p=(o-c[1])*l-(t-c[0])*f,v=Math.max(d>1?-h:0,d<e.length-1?h-r:0,0),u=Math.hypot(p,v);u<n&&(n=u,i=a+Math.max(d>1?0:h,Math.min(d<e.length-1?r:h,h)),s=p),a+=r}return{s:i,t:s}}function ds({axis:e,w:t,length:o,start:a,end:n,ya:i,yb:s,ha:d,hb:c,profile:r},l,f){const{s:h,t:p}=cs(e,l,f);return h<-a||h>o+n||Math.abs(p)>t/2-.45?-1/0:h<0?i+(d-i)*(-h/a):h>o?s+(c-s)*((h-o)/n):r(h)}function fs(e){return(t,o)=>{let a=-1/0;for(const n of e)a=Math.max(a,ds(n,t,o));return a}}const hs=.01,ps=(e,t,o,a=e(t,o))=>Math.hypot(e(t+.2,o)-a,e(t,o+.2)-a)>.16;function us({inside:e,blocked:t,deck:o,floor:a,ground:n,banks:i,trunk:s,steps:d,sidewalk:c}){return(r,l)=>{if(!e(r,l)||t(r,l)>-1/0)return-1/0;const f=o(r,l);if(f>-1/0)return f;const h=a(r,l);if(i(r,l)>-1/0||h>n(r,l)+.01||s(r,l))return-1/0;const p=d(r,l);return p<=h&&ps(a,r,l,h)?-1/0:Math.max(h,p,c(r,l))}}const vs=1,nt=["plain","overhead","tread","barrier","furniture","posts"],ba=[3,1,5,9,2,2],ms=["terrain","riverbed","water",...nt,"holes","rasters","trunks","pavements","decks"],gs=[!1,!1,!1,!0,!0,!0],xs=[1,2,3,4,6,8,10,13,17,22,30,40,60,90],ys=Uint8Array.from({length:1021},(e,t)=>1+xs.filter(o=>t>=o).length),Xe=-32768,oa=[32,8,8],ws=32767,bs=.25;class ie{constructor(t){this.b=t}p=0;get done(){return this.p>=this.b.length}byte(){return this.b[this.p++]}varint(){let t=0,o=1,a;for(;(a=this.b[this.p++])>127;)t+=(a&127)*o,o*=128;return t+a*o}zig(){const t=this.varint();return t%2?-(t+1)/2:t/2}}function ka(e){const t=new ie(e),o=t.varint(),a=Array.from({length:o},()=>t.varint());let n=t.p;return a.map(i=>e.subarray(n,n+=i))}class He{constructor(t,o,a){this.lo=t,this.hi=o,this.overflow=a}static of(t,o,a){return new He(new ie(t),new ie(o),a)}next(){const t=this.lo.byte()|this.hi.byte()<<8,o=t>=65280?this.overflow.varint():t;return o%2?-(o+1)/2:o/2}}const zo=18,Mo=20;function ks(e,t,o,a){const{cols:n,rows:i}=e,s=n+4,d=new ie(a[0]),c=a[1],r=new Int16Array(s*(i+2)).fill(Xe),l=new Uint8Array(s*(i+2)),f=new Float32Array(n*i),h=new ie(a[2]),p=new ie(a[3]),[v,u,g,w,k]=t,x=[],m=[];let y=0,S=-1,$=0,b=h.done?-1:h.varint(),T=0,R=0,A=0;for(let q=0;q<i;q++){y+=d.zig(),S+=d.zig(),x.push(y),m.push(S);const O=(q+2)*s+2;for(let Y=y;Y<=S;Y++){const C=O+Y,I=r[C-1],B=r[C-s],E=r[C-s-1],z=r[C-s+1],F=r[C-2],P=r[C-2*s];let j=0,U;for(I>Xe&&B>Xe&&E>Xe&&z>Xe&&F>Xe&&P>Xe?(j=ys[l[C-1]+l[C-s]+l[C-s+1]+l[C-2]],U=I+(v*(B-I)+u*(E-I)+g*(z-I)+w*(F-I)+k*(P-I)+32>>6)):U=I>Xe?I:B>Xe?B:0;A<=24;)R|=c[T++]<<24-A,A+=8;const L=Math.clz32(~R);let W;if(L<zo){const ee=o[j];R<<=L+1,W=L<<ee|(ee?R>>>32-ee:0),R<<=ee,A-=L+1+ee}else{for(R<<=zo,A-=zo;A<=24;)R|=c[T++]<<24-A,A+=8;W=R>>>32-Mo,R<<=Mo,A-=Mo}const Z=W>>>1^-(W&1);r[C]=U+Z,l[C]=Math.min(255,Math.abs(Z));let te=0;$++===b&&(te=p.zig(),b=h.done?-1:b+1+h.varint()),f[q*n+Y]=(r[C]*100+te)/1e3}}const D=x.map((q,O)=>q<=m[O]),N=q=>{for(let O=0;;O++){if(q-O>=0&&D[q-O])return q-O;if(q+O<i&&D[q+O])return q+O}};for(let q=0;q<i;q++){const O=N(q);O!==q?f.copyWithin(q*n,O*n,O*n+n):(f.fill(f[q*n+x[q]],q*n,q*n+x[q]),f.fill(f[q*n+m[q]],q*n+m[q]+1,q*n+n))}return f}function zs(e,t){const o=Int32Array.from(e.flatMap(n=>[n,n+1,n+t,n+t+1])).sort(),a=[];for(const n of o)n!==a.at(-1)&&a.push(n);return a}function Ms(e,t){const{cols:o,rows:a}=e,n=new ie(t[0]),i=new ie(t[1]),s=new ie(t[2]),d=new Uint8Array(o*a),c=new Uint8Array(o*a),r=new Uint16Array(o*a),l=[];let f=-1;for(;!n.done;)f+=1+n.varint(),d[f]=1,l.push(f);let h=0;for(const $ of zs(l,o)){const b=i.varint();c[$]=b,b&&(r[$]=h=h+s.zig())}const[p,v,u,g,w,k,x,m,y]=t.slice(3).map($=>new ie($)),S=[];for(let $=p.varint();$>0;$--){const b=p.varint(),T=p.zig()/1e3,R=Object.assign(new Array(b),{weirs:[]});let A=0,D=0,N=0,q=0,O=0,Y=0,C=0,I=0,B=0,E=0;for(let z=p.varint();z>0;z--){const F=E+p.varint(),P=p.varint();E=F+P;for(let j=F;j<E;j++){A+=v.zig(),D+=u.zig(),N+=g.zig(),q+=w.zig(),O+=k.zig();const U=x.varint(),L=[void 0,void 0];U&1&&(Y+=m.zig(),C+=y.zig(),L[0]=[Y/1e3,C/1e3]),U&2&&(I+=m.zig(),B+=y.zig(),L[1]=[I/1e3,B/1e3]),R[j]={x:A/1e3,z:D/1e3,y:N/1e3,half:q/1e3,along:O/1e3,walls:L}}}R[b-1]||(R[b-1]={x:0,z:0,y:0,half:0,along:T}),S.push(R)}return{banks:d,owner:c,index:r,channels:S}}function Ss(e,t){const o=new Float32Array(e.cols*e.rows),a=new ie(t[0]),n=new ie(t[1]);let i=-1,s=0;for(;!a.done;)i+=1+a.varint(),s+=n.zig(),o[i]=s/1e3;return o}function Cs(e,t){const{grid:o}=e,a=ks(o,e.weights,e.rice,t[0]),n={...o,heights:a,waterAbove:Ss(o,t[2]),...Ms(o,t[1])},i=o.x+(o.cols-1)*o.step,s=o.z+(o.rows-1)*o.step,d=bi(n,(r,l)=>d.ground(oe(r,o.x,i),oe(l,o.z,s)),(r,l)=>r>=o.x&&r<=i&&l>=o.z&&l<=s),c=rs(ss(d.ground)).floor;return{lattice:n,survey:d,ground:c,floor:((r,l)=>Math.max(c(r,l),d.floor(r,l)))}}function za(e,t,o){const a=new ie(e[0]),n=new ie(e[1]),i=new ie(e[6]),s=He.of(e[2],e[3],i),d=He.of(e[4],e[5],i),c=new Int32Array(t+1);let r=new Int32Array(1024),l=new Int32Array(1024),f=0,h=0,p=0,v=0;for(let u=0;u<t;u++){const g=a.varint();if(c[u]=f,f+g>r.length){const w=new Int32Array(Math.max(r.length*2,f+g)),k=new Int32Array(w.length);w.set(r),k.set(l),r=w,l=k}for(let w=0;w<g;w++,f++){const k=n.varint();if(k){r[f]=r[f-k],l[f]=l[f-k];continue}const x=w===0?s:d,m=x.next(),y=x.next();w===0?(r[f]=h+m,l[f]=p+y):o&&w===3?(r[f]=r[f-3]+r[f-1]-r[f-2]+m,l[f]=l[f-3]+l[f-1]-l[f-2]+y):o&&w<3&&c[u]-v>w?(r[f]=r[f-1]+r[v+w]-r[v+w-1]+m,l[f]=l[f-1]+l[v+w]-l[v+w-1]+y):(r[f]=r[f-1]+m,l[f]=l[f-1]+y)}v=c[u],h=r[v],p=l[v]}return c[t]=f,{start:c,xs:r.subarray(0,f),zs:l.subarray(0,f)}}function qs({x:e,z:t,r:o,cols:a,rows:n,nearest:i,heights:s},d,c){const r=oe((d-e)/o,0,a-1),l=oe((c-t)/o,0,n-1);if(i){const w=s[Math.round(l)*a+Math.round(r)];return w===w?w:-1/0}const f=Math.min(Math.floor(r),a-2),h=Math.min(Math.floor(l),n-2),p=h*a+f,v=r-f,u=l-h,g=v+u<=1?s[p]*(1-v-u)+s[p+1]*v+s[p+a]*u:s[p+a+1]*(v+u-1)+s[p+1]*(1-u)+s[p+a]*(1-v);return g===g?g:-1/0}function As(e,t){const o=t-1&7,a=t-1>>3===1,n=2**o/32,i=e[0]/100,s=e[1]/100;return{x:i,z:s,r:n,nearest:a,cols:Math.ceil((e[2]/100-i)/n)+1,rows:Math.ceil((e[3]/100-s)/n)+1}}function Ps(e,t){const o=nt.map(C=>e.counts[C]),a=o.reduce((C,I)=>C+I,0),n=new Float64Array(a),i=new Uint8Array(a),s=new Float64Array(4*a),d=new Int32Array(a+1),c=new Uint8Array(a),r=nt.map((C,I)=>za(t[I],o[I],gs[I])),l=za(t[nt.length],e.counts.holes,!1),f=r.reduce((C,I)=>C+I.xs.length,0),h=new Float64Array(f+l.xs.length),p=new Float64Array(h.length);for(let C=0;C<l.xs.length;C++)h[f+C]=l.xs[C]/100,p[f+C]=l.zs[C]/100;const v=new Map;let u=0,g=0,w=0;nt.forEach((C,I)=>{const{xs:B,zs:E,start:z}=r[I],F=t[I],P=He.of(F[7],F[8],new ie(F[9])),j=new ie(F[10]),U=new ie(F[11]);let L=0;for(let W=0;W<o[I];W++,u++){d[u]=g;let Z=B[z[W]],te=E[z[W]],ee=Z,M=te;for(let H=z[W];H<z[W+1];H++,g++){const J=B[H],le=E[H];h[g]=J/100,p[g]=le/100,J<Z?Z=J:J>ee&&(ee=J),le<te?te=le:le>M&&(M=le)}s[4*u]=Z/100,s[4*u+1]=te/100,s[4*u+2]=ee/100,s[4*u+3]=M/100,ba[I]&5&&(n[u]=(L+=P.next())/100),i[u]=ba[I];for(let H=j.varint();H>0;H--,w++){const J=v.get(u)??[];J.push([f+l.start[w],f+l.start[w+1]]),v.set(u,J)}I===2&&(c[u]=U.varint())}}),d[a]=g;let k;const x=()=>{const C=new Array(a),I=t[nt.length+1][0],B=new ie(t[nt.length+1][1]);let E=0;for(let z=0;z<a;z++){if(!c[z])continue;const F=As([0,1,2,3].map(Z=>Math.round(s[4*z+Z]*100)),c[z]),{cols:P,rows:j}=F,U=new Float32Array(P*j),L=new Int32Array(U.length),W=n[z];for(let Z=0,te=0;Z<j;Z++)for(let ee=0;ee<P;ee++,te++){let M=I[E++];M===255&&(M=B.varint()),L[te]=(ee>0&&Z>0?L[te-1]+L[te-P]-L[te-P-1]:ee>0?L[te-1]:Z>0?L[te-P]:0)+(M>>>1^-(M&1)),U[te]=L[te]===ws?NaN:W-L[te]/100}C[z]={...F,heights:U}}return k=C},{x:m,z:y,cols:S,rows:$,step:b}=e.grid,T=oa[0],R=Math.ceil((S-1)*b/T)+1,A=Math.ceil(($-1)*b/T)+1,D=new Int32Array(R*A+1),N=C=>{for(let I=0;I<a;I++){const B=Math.max(0,Math.floor((s[4*I]-1.3-m)/T)),E=Math.min(R-1,Math.floor((s[4*I+2]+1.3-m)/T)),z=Math.max(0,Math.floor((s[4*I+1]-1.3-y)/T)),F=Math.min(A-1,Math.floor((s[4*I+3]+1.3-y)/T));for(let P=z;P<=F;P++)for(let j=B;j<=E;j++)C(I,P*R+j)}};N((C,I)=>D[I+1]++);for(let C=0;C<R*A;C++)D[C+1]+=D[C];const q=new Int32Array(D[R*A]),O=D.slice(0,R*A);N((C,I)=>{q[O[I]++]=C});function Y(C,I,B,E,z){let F=!1;for(let P=C,j=I-1;P<I;j=P++){const U=h[j],L=p[j],W=h[P],Z=p[P];L>E!=Z>E&&B<(W-U)*(E-L)/(Z-L)+U&&(F=!F);const te=W-U,ee=Z-L,M=oe(((B-U)*te+(E-L)*ee)/(te*te+ee*ee||1));if((B-U-M*te)**2+(E-L-M*ee)**2<z**2)return z>0}return F}return(C,I,B,E,z=!1)=>{const F=Math.floor((C-m)/T),P=Math.floor((I-y)/T);if(F<0||P<0||F>=R||P>=A)return-1/0;const j=z?k??x():void 0;let U=-1/0;for(let L=D[P*R+F];L<D[P*R+F+1];L++){const W=q[L];if(!(i[W]&B)||C<s[4*W]-E||C>s[4*W+2]+E||I<s[4*W+1]-E||I>s[4*W+3]+E)continue;const Z=j?.[W],te=Z?qs(Z,C,I):n[W];te>U&&Y(d[W],d[W+1],C,I,E)&&!v.get(W)?.some(([ee,M])=>Y(ee,M,C,I,-E))&&(U=te)}return U}}function Ts(e,t){const o=e.counts.trunks,a=new Float64Array(o),n=new Float64Array(o),i=new Float64Array(o),s=new ie(t[2]),d=He.of(t[0],t[1],s),c=He.of(t[3],t[4],s),r=new ie(t[5]),l=new ie(t[6]),f=new ie(t[7]);let h=0,p=0,v=0,u=l.done?-1:l.varint();for(let D=0;D<o;D++){h+=d.next(),p+=c.next(),v+=r.zig();let N=0,q=0;D===u&&(N=f.zig(),q=f.zig(),u=l.done?-1:u+1+l.varint()),a[D]=(h*10+N)/100,n[D]=(p*10+q)/100,i[D]=v/2}const{x:g,z:w,cols:k,rows:x,step:m}=e.grid,y=oa[1],S=Math.ceil((k-1)*m/y)+1,$=Math.ceil((x-1)*m/y)+1,b=new Int32Array(S*$+1),T=new Int32Array(o);for(let D=0;D<o;D++)T[D]=Math.floor((n[D]-w)/y)*S+Math.floor((a[D]-g)/y),b[T[D]+1]++;for(let D=0;D<S*$;D++)b[D+1]+=b[D];const R=new Int32Array(o),A=b.slice(0,S*$);for(let D=0;D<o;D++)R[A[T[D]]++]=D;return(D,N)=>{const q=Math.floor((D-g)/y),O=Math.floor((N-w)/y);for(let Y=Math.max(0,O-1);Y<=Math.min($-1,O+1);Y++)for(let C=Math.max(0,q-1);C<=Math.min(S-1,q+1);C++)for(let I=b[Y*S+C];I<b[Y*S+C+1];I++){const B=R[I];if((D-a[B])**2+(N-n[B])**2<(.29+.024*i[B])**2)return!0}return!1}}function Fs(e,t,o){const a=e.counts.sections,{x:n,z:i,cols:s,rows:d,step:c}=e.grid,r=Wo(t,e.grid),l=new ie(o[0]),f=new ie(o[3]),h=new ie(o[8]),p=He.of(o[1],o[2],f),v=He.of(o[4],o[5],f),u=He.of(o[6],o[7],h),g=He.of(o[9],o[10],h),w=[new ie(o[11]),new ie(o[12]),new ie(o[13])],k=new Float64Array(2*a),x=new Float64Array(2*a),m=new Float64Array(2*a),y=new Float64Array(3*a),S=new Uint8Array(a);let $=0,b=0,T=0,R=0,A=0;for(;A<a;)for(let E=l.varint(),z=0;z<E;z++,A++){$+=p.next(),b+=v.next(),T+=u.next(),R+=g.next(),S[A]=z>0?1:0;const F=$/100,P=b/100,j=($+T)/100,U=(b+R)/100,L=Math.min(bs/Math.hypot(j-F,U-P),.5),W=ke(F,j,L),Z=ke(P,U,L);k[2*A]=F,k[2*A+1]=P,x[2*A]=W,x[2*A+1]=Z,m[2*A]=j,m[2*A+1]=U,y[3*A]=r(F,P)+w[0].zig()/100,y[3*A+1]=r(W,Z)+w[1].zig()/100,y[3*A+2]=r(j,U)+w[2].zig()/100}const D=oa[2],N=Math.ceil((s-1)*c/D)+1,q=Math.ceil((d-1)*c/D)+1,O=new Int32Array(N*q+1),Y=E=>{for(let z=1;z<a;z++){if(!S[z])continue;const F=Math.floor((Math.min(k[2*z-2],x[2*z-2],m[2*z-2],k[2*z],x[2*z],m[2*z])-n)/D),P=Math.floor((Math.max(k[2*z-2],x[2*z-2],m[2*z-2],k[2*z],x[2*z],m[2*z])-n)/D),j=Math.floor((Math.min(k[2*z-1],x[2*z-1],m[2*z-1],k[2*z+1],x[2*z+1],m[2*z+1])-i)/D),U=Math.floor((Math.max(k[2*z-1],x[2*z-1],m[2*z-1],k[2*z+1],x[2*z+1],m[2*z+1])-i)/D);for(let L=j;L<=U;L++)for(let W=F;W<=P;W++)E(z,L*N+W)}};Y((E,z)=>O[z+1]++);for(let E=0;E<N*q;E++)O[E+1]+=O[E];const C=new Int32Array(O[N*q]),I=O.slice(0,N*q);Y((E,z)=>{C[I[z]++]=E});const B=(E,z,F,P,j,U,L,W,Z,te,ee)=>{const M=(W-ee)*(F-Z)+(Z-U)*(j-ee);if(!M)return-1/0;const H=((W-ee)*(E-Z)+(Z-U)*(z-ee))/M,J=((ee-j)*(E-Z)+(F-Z)*(z-ee))/M;return H>=-1e-6&&J>=-1e-6&&H+J<=1+1e-6?H*P+J*L+(1-H-J)*te:-1/0};return(E,z)=>{const F=Math.floor((E-n)/D),P=Math.floor((z-i)/D);if(F<0||P<0||F>=N||P>=q)return-1/0;let j=-1/0;for(let U=O[P*N+F];U<O[P*N+F+1];U++){const L=C[U],W=L-1;j=Math.max(j,B(E,z,k[2*W],y[3*W],k[2*W+1],x[2*W],y[3*W+1],x[2*W+1],k[2*L],y[3*L],k[2*L+1]),B(E,z,k[2*L],y[3*L],k[2*L+1],x[2*W],y[3*W+1],x[2*W+1],x[2*L],y[3*L+1],x[2*L+1]),B(E,z,x[2*W],y[3*W+1],x[2*W+1],m[2*W],y[3*W+2],m[2*W+1],x[2*L],y[3*L+1],x[2*L+1]),B(E,z,x[2*L],y[3*L+1],x[2*L+1],m[2*W],y[3*W+2],m[2*W+1],m[2*L],y[3*L+2],m[2*L+1]))}return j}}function Ls(e){const t=new ie(e[0]),o=[];for(let a=t.varint();a>0;a--){const n=[];let i=0,s=0;for(let k=t.varint();k>0;k--)i+=t.zig(),s+=t.zig(),n.push([i/100,s/100]);const[d,c,r,l,f,h,p]=Array.from({length:7},()=>t.zig()/100),v=[];let u=0,g=0;for(let k=t.varint();k>0;k--)u+=t.zig(),g+=t.zig(),v.push([u/1e3,g/1e3]);let w=0;for(let k=1;k<n.length;k++)w+=Math.hypot(n[k][0]-n[k-1][0],n[k][1]-n[k-1][1]);o.push({axis:n,w:d,length:w,start:c,end:r,ya:l,yb:f,ha:h,hb:p,profile:ls(v)})}return o}const _s=e=>{let t;return()=>t??=e()};function Ds(e){const[t,...o]=ka(e),a=JSON.parse(new TextDecoder().decode(t));if(a.version!==vs)throw new Error("Collisioni scritte in un altro formato: "+a.version);const n=o.map(ka),i=h=>n[ms.indexOf(h)],{ground:s,floor:d,lattice:c}=Cs(a,[i("terrain"),i("riverbed"),i("water")]),r=Ps(a,[...nt.map(i),i("holes"),i("rasters")]),l=_s(()=>({trunk:Ts(a,i("trunks")),sidewalk:Fs(a,c.heights,i("pavements")),deck:fs(Ls(i("decks")))}));return{ground:s,floor:d,obstacle:(h,p)=>r(h,p,1,1.3),footway:us({inside:(h,p)=>a.area.some(([v,u,g,w])=>Math.min(g/2-Math.abs(h-v),w/2-Math.abs(p-u))>=0),blocked:(h,p)=>r(h,p,2,.45),deck:(h,p)=>l().deck(h,p),floor:d,ground:s,banks:(h,p)=>r(h,p,8,.35),trunk:(h,p)=>l().trunk(h,p),steps:(h,p)=>r(h,p,4,hs,!0),sidewalk:(h,p)=>l().sidewalk(h,p)})}}const Is={step:4,coarse:2,low:1.5,high:10,base:150,levels:31,west:pe.x-pe.width/2,north:pe.z-pe.depth/2,columns:Math.ceil(pe.width/4),rows:Math.ceil(pe.depth/4)},{step:Ws,coarse:aa,low:Ma,high:Gt,base:$s,levels:Sa,west:Rs,north:Es,columns:Rt,rows:vo}=Is,no=Math.ceil(Rt/aa)+1,na=Math.ceil(vo/aa)+1;function Us(e,t,o){const a=e+t-o,n=Math.abs(a-e),i=Math.abs(a-t),s=Math.abs(a-o);return n<=i&&n<=s?e:i<=s?t:o}function Ca(e,t,o,a){const n=new Uint8Array(o);for(let i=0;i<o;i++){const s=i%a;n[i]=e[t+i]+Us(s?n[i-1]:0,i>=a?n[i-a]:0,s&&i>=a?n[i-a-1]:0)}return n}function js(e){const t=Rt*vo,o=no*na,[a,n]=[2*t,2*t+o].map(i=>Ca(e,i,o,no));return{shares:[0,t].map(i=>Ca(e,i,t,Rt)),ground:Uint16Array.from(a,(i,s)=>i+256*n[s])}}function Ro(e,t,o,a,n){const i=new po(e,t,o,a,n);return i.magFilter=i.minFilter=en,i.unpackAlignment=1,i.needsUpdate=!0,i}const io=ne("cielo-forza");io.value=0;let qa;function Ns(){ne("cielo-visto").value=ne("cielo-suolo").value=Ro(new Uint8Array(4),1,1,ea,Zo);const e=Qo;if(!e.aomap_pars_fragment.includes("skySeen")){e.aomap_pars_fragment+=`
uniform sampler2D skySeen;
uniform float skyStrength;
#ifndef ON_GROUND
uniform sampler2D skyGround;
#endif
`,e.aomap_fragment+=`
  #if defined(LAMBERT) || defined(PHONG)
  if (skyStrength>0.) {
    vec3 outward=normal*mat3(viewMatrix);
    vec3 at=cameraPosition-vViewPosition*mat3(viewMatrix)+outward*1.8;
    vec2 cell=(at.xz-vec2(${Rs}.,${Es}.))/${Ws}.;
    vec2 seen=texture2D(skySeen,cell/vec2(${Rt}.,${vo}.)).rg;
    #ifdef ON_GROUND
    float up=0.;
    #else
    float up=at.y-${$s}.-texture2D(skyGround,(cell/${aa}.+.5)/vec2(${no}.,${na}.)).r;
    #endif
    float sky=up<${Gt}.?mix(seen.r,seen.g,clamp((up-${Ma})/${Gt-Ma},0.,1.)):mix(seen.g,1.,smoothstep(${Gt}.,${3*Gt}.,up));
    // What the sky does not light is lit by the walls and the ground in front, which are darker and warmer.
    reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.43,.405,.375),vec3(1.),sky*sky*(3.-2.*sky)),skyStrength);
  }
  #endif
  `;for(const t of["lambert","phong"])Object.assign(Yn[t].uniforms,{skySeen:ne("cielo-visto"),skyGround:ne("cielo-suolo"),skyStrength:io})}}function Os(e){const{shares:[t,o],ground:a}=js(e),n=new Uint8Array(2*t.length);for(let i=0;i<t.length;i++)n[2*i]=t[i]*255/Sa,n[2*i+1]=o[i]*255/Sa;return{both:n,ground:a}}function Bs({both:e,ground:t}){const o=Uint16Array.from({length:t.reduce((a,n)=>Math.max(a,n),0)+1},(a,n)=>Xn.toHalfFloat(n/2));ne("cielo-visto").value=Ro(e,Rt,vo,Qn,Zo),ne("cielo-suolo").value=Ro(t.map(a=>o[a]),no,na,Jo,tn)}function Aa(e,t=!1){io.value!==1&&(qa??=e,io.value=t?1:Math.min(1,(e-qa)/1e3))}const Eo={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};let Vs;async function Hs(){if(typeof createImageBitmap!="function")return!1;try{const e=new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),t=document.createElement("canvas");t.width=1,t.height=2,t.getContext("2d").putImageData(e,0,0);const o=await new Promise(i=>t.toBlob(i)),a=await createImageBitmap(o,Eo),n=t.getContext("2d");return n.clearRect(0,0,1,2),n.drawImage(a,0,0),a.close(),n.getImageData(0,0,1,1).data[2]===255}catch{return!1}}async function Gs(e,t){if(!await(Vs??=Hs()))return new Zn().loadAsync(e);const o=await fetch(e);if(!o.ok)throw new Error("Dati mancanti · "+e);let a=await createImageBitmap(await o.blob(),Eo);if(t){const i=await createImageBitmap(a,{...Eo,imageOrientation:"from-image",resizeWidth:a.width+1>>1,resizeHeight:a.height+1>>1,resizeQuality:"high"});a.close(),a=i}const n=new Ya(a);return n.flipY=!1,n.needsUpdate=!0,n}async function ia(e,t,o=!1){t.itemStart(e);try{return await Gs(e,o)}finally{t.itemEnd(e)}}function Ks(e,t){let o;return Promise.race([t,new Promise((a,n)=>{o=setTimeout(n,e,new Error("Trascodifica senza risposta"))})]).finally(()=>clearTimeout(o))}async function Ys(e,t,o=3){try{if(typeof WebAssembly!="object")throw new Error("WebAssembly non disponibile");const{KTX2Loader:a}=await Ka(async()=>{const{KTX2Loader:r}=await import("./KTX2Loader-CXuI6Cxv.js");return{KTX2Loader:r}},__vite__mapDeps([0,1]),import.meta.url),n=new a(t).setTranscoderPath("./basis/").setWorkerLimit(o).detectSupport(e),{astcHDRSupported:i,...s}=n.workerConfig;if(!Object.values(s).some(Boolean))throw new Error("Nessun formato di texture compressa supportato");const d=n.init();return d.catch(()=>{}),{loader:n,decode:async r=>(await d,new Promise((l,f)=>n.parse(r,l,f)))}}catch(a){console.warn("Texture compresse non disponibili · "+(a instanceof Error?a.message:a))}}function Pa(e,t,o){const a="./data/";let n=o?Ys(e,t):void 0;async function i(s,d){const c=a+"telefono/"+s+".ktx2";t.itemStart(c);let r;try{const l=await fetch(c);if(!l.ok)throw new Error("Dati mancanti · "+c);r=await l.arrayBuffer()}finally{t.itemEnd(c)}return Ks(2e4,d.decode(r))}return{async load(s,d=!0){const c=await n;if(c)try{return await i(s,c)}catch(r){console.warn("Uso l’immagine WebP al posto della texture compressa · "+s+" · "+(r instanceof Error?r.message:r))}return ia(a+s+".webp",t,o&&d)},dispose(){n?.then(s=>s?.loader.dispose()),n=void 0}}}function gn(){const{scheduler:e}=globalThis;return e?.yield?e.yield():new Promise(t=>{const{port1:o,port2:a}=new MessageChannel;o.onmessage=()=>{o.close(),t()},a.postMessage(null)})}async function Ta(e,t){for(const o of t)e.initTexture(o),o.image.close?.(),o.isCompressedTexture&&(o.mipmaps=[]),await gn()}const Xs=65535,Qs=32;function Zs(){const e=Qo;e.color_vertex.includes("color.rgb")||(e.color_vertex=e.color_vertex.replace("vColor *= color;",`vColor *= color;
 vColor.rgb *= color.rgb;`),e.morphtarget_pars_vertex+=`
#define COMPACT_POSITIONS
attribute vec2 fine;
`,e.begin_vertex=e.begin_vertex.replace("vec3 transformed = vec3( position );",`vec3 transformed = vec3( position );
    #ifdef COMPACT_POSITIONS
      uint bits = uint( fine.y * 65535. + .5 );
      transformed += vec3( float( bits & 31u ), float( ( bits >> 5u ) & 31u ), float( ( bits >> 10u ) & 31u ) ) / ${Qs*Xs}.;
    #endif`))}const xn=["base","service","street","roundabout","single","avenue","motorway","magna","umberto","stadi","bus","aisle","paving","steps","mancini"],Uo=5,Js=4,yn=1.6,er={origin:[-2190,-2189],axis:[.929,-.371],rects:[[-19,19,-22.9,-5.1]],size:[.24,.16],color:[.236,.224,.205]},tr=[er,{origin:[-2468.03,-2678.95],axis:[.952,-.306],rects:[[0,27,-.3,30],[25,39,23,41]],size:[.22,.13],color:[.277,.236,.192]}],or=[[-113,-60,26,70],[-1038,-969,-1888,-1813],[-1147,-998,-2201,-2152]];function ar({origin:e,axis:t,rects:o,size:a,color:n}){const[i,s]=t,d=Math.max(...o.map(([l,f,h,p])=>Math.max(l*l,f*f)+Math.max(h*h,p*p)))+100,c=(l,f,h)=>`band(uv.${l}-(${((f+h)/2).toFixed(3)}),${((h-f)/2).toFixed(3)},px)`,r=o.map(([l,f,h,p])=>`apron=max(apron,${c("x",l,f)}*${c("y",h,p)});`);return`{
    vec2 court=point-vec2(${e});
    if (dot(court,court)<${d.toFixed(2)}) {
      vec2 uv=vec2(dot(court,vec2(${i},${s})),dot(court,vec2(${-s},${i})));
      float apron=0.;
      ${r.join(`
`)}
      vec3 paving=vec3(${n})*slabs(uv,vec2(${a}),px);
      ground=mix(ground,paving*(.73+.5*n2(uv*.32)),fade*apron);
    }
  }`}const Et=16,jo=1024,wn=pe.x-pe.width/2,bn=pe.z-pe.depth/2,No=Math.ceil(pe.width/Et),kn=Math.ceil(pe.depth/Et),nr=`
uniform highp sampler2D streetIndex, streetData;
float gRoad=0.;
ivec2 streetAddress(int i) { return ivec2(i%streetStride, i/streetStride); }
int streetAt(int i) { return int(texelFetch(streetIndex,streetAddress(i),0).r); }

vec4 vergeKind(int pair, int side) {
  int kind=(pair>>side)&3;
  return vec4(equal(ivec4(kind),ivec4(0,1,2,3)));
}

vec4 vergeAt(int sampleIndex, int side) {
  vec4 samples=texelFetch(streetData,streetAddress(sampleIndex/4),0);
  return vergeKind(int(samples[sampleIndex%4]),side);
}

vec4 roadside(int profile, float fraction, float length_, float across) {
  int side=across<0.?0:2;
  if (profile<16) return vergeKind(profile,side);
  float steps=ceil(length_/${Js}.);
  float s=clamp(fraction,0.,1.)*steps;
  int base=profile-16, first=base+int(s), last=base+int(steps);
  return mix(vergeAt(first,side),vergeAt(min(first+1,last),side),smoothstep(0.,1.,fract(s)));
}

float band(float x, float halfWidth, float pixel) {
  return (1.-smoothstep(halfWidth-pixel,halfWidth+pixel,abs(x)))*min(1.,halfWidth/pixel);
}

float slabs(vec2 uv, vec2 size, float px) {
  vec2 p=uv/size;
  p.x+=.5*mod(floor(p.y),2.);
  vec2 gap=(.5-abs(fract(p)-.5))*size;
  float seam=min(gap.x,gap.y);
  float tile=h21(floor(p));
  return 1.+(1.-smoothstep(.035,.18,px))*((tile-.5)*.24
    -.42*band(seam,.009,px)+.12*band(seam-.016,.005,px));
}

float ironwork(vec2 uv, float px) {
  float frame=max(abs(uv.x),abs(uv.y));
  float slot=band(fract(uv.x*15.)-.5,.2,px*15.)*band(uv.y,.23,px);
  return band(frame,.3,px)*(.51+.36*slot+.34*band(frame-.276,.015,px));
}

vec3 streets(vec3 ground, vec2 point, float range, float steep) {
  vec2 gx=dFdx(point), gy=dFdy(point);
  float px=clamp(.55*max(length(gx),length(gy)),.001,.7);
  ivec2 cell=ivec2(floor((point-streetOrigin)/streetCell));
  if (range>620. || any(lessThan(cell,ivec2(0))) || any(greaterThanEqual(cell,streetGrid))) return ground;
  float fade=1.-smoothstep(350.,620.,range);
  ${tr.map(ar).join(`
`)}
  int i=cell.x+streetGrid.x*cell.y, first=streetAt(i), last=streetAt(i+1);
  float best=-100., edge=-100., radius=0., across=0., along=0., zebra=0., crossing=100.;
  float branch=-100., mainDepth=-100., cap=0., fraction=0., spanLength=0.;
  int kind=road_base, profile=0;
  vec2 axis=vec2(0.), outward=vec2(0.), heading=vec2(1.,0.);
  bool junction=false;
  for (int j=first;j<last;j++) {
    int index=streetAt(j);
    vec4 line=texelFetch(streetData,streetAddress(index),0);
    vec4 info=texelFetch(streetData,streetAddress(index+1),0);
    vec2 p=point-line.xy;
    float s=dot(p,line.zw), d=dot(p,vec2(-line.w,line.z));
    int data=int(info.z);
    if (data<0) {
      // One segment per row of stalls. Its last component is the pitch of the dividers.
      if (s>-.4 && s<info.x+.4 && abs(d)<info.y+.4 && range<180.) {
        float divider=abs(mod(s+.5*info.w,info.w)-.5*info.w);
        float border=abs(d)-info.y;
        float side=clamp(.55*length(vec2(dot(gx,line.zw),dot(gy,line.zw))),.001,px);
        vec2 n=vec2(-line.w,line.z);
        float front=clamp(.55*length(vec2(dot(gx,n),dot(gy,n))),.001,px);
        float ink=max(band(divider,.055,side)*band(d,info.y+.055,front),
          band(border,.055,front)*band(s-.5*info.x,.5*info.x+.055,side));
        float wear=n2(point*2.)+.5*n2(point*26.);
        ground=mix(ground,vec3(.77,.74,.67),ink*(.19+.57*smoothstep(.22,1.12,wear))*(1.-smoothstep(80.,180.,range)));
      }
      continue;
    }
    int k=data&${(1<<Uo)-1};
    if (k==road_base) {
      if (abs(d)<info.y) {
        crossing=min(crossing,abs(s));
        float stripe=fract(d+.5)-.5;
        if (abs(d-stripe)<=info.y-.4)
          zebra=max(zebra,band(s,1.55,px)*band(stripe,.247,px));
      }
      continue;
    }
    float u=clamp(s,0.,info.x);
    float depth=info.y-length(p-line.zw*u);
    if (depth < -5.) continue;
    if (k<road_bus && depth>-2.4) {
      // Round the inside of a turn only where two different directions meet.
      bool other=abs(dot(axis,line.zw))<.80;
      if (depth>mainDepth) {
        if (other) branch=mainDepth;
        mainDepth=depth;
        axis=line.zw;
      } else if (other) branch=max(branch,depth);
    }
    // A branch must cut through the pavement of the through road.
    float score=depth;
    if (k==road_paving || k==road_steps) score-=2.2;
    if (score>best) {
      best=score; kind=k; edge=depth; radius=info.y; heading=line.zw;
      along=info.w+s;
      across=sign(d)*(info.y-depth);
      outward=(p-line.zw*u)/max(.001,info.y-depth);
      cap=abs(s-u);
      fraction=u/info.x;
      spanLength=info.x;
      profile=data>>${Uo};
    }
  }
  if (kind==road_base) return ground;
  if (kind==road_aisle || kind==road_bus) {
    // The parking aisle is flush with the apron on either side.
    if (edge< -1.8) return ground;
    float track=band(abs(across)-.83,.24,.34);
    gRoad=fade*smoothstep(-.30,.22,edge)*.64;
    float grain=textureGrad(groundDetail,point/1.8,gx/1.8,gy/1.8).a-.5;
    vec3 surface=vec3(.158,.157,.15)*(1.+grain*.95+.28*(n2(point*.18)-.5)-.14*track);
    vec3 apron=mix(ground,surface,gRoad);
    if (kind==road_bus && cap<.1) {
      float pxSide=clamp(.6*length(vec2(dot(gx,outward),dot(gy,outward))),.001,px);
      float line=band(edge-.21,.065,pxSide);
      apron=mix(apron,vec3(.76,.71,.55),line*(.58+.32*grain)*fade);
    }
    return apron;
  }
  float dist=abs(across), width=.34;
  bool walk=kind>=road_paving;
  if (!walk && branch>-2.4) {
    float join=max(0.,1.5-(edge-branch));
    edge+=join*join/6.;
    junction=branch>-.35;
  }
  // At eye level the footprint of a pixel along the street can be metres long but only centimetres across.
  float lateral=clamp(.6*length(vec2(dot(gx,outward),dot(gy,outward))),.001,px);
  bool median=kind==road_magna && across<0.;
  bool motorway=kind==road_motorway;
  float roundabout=length(point-vec2(-1381.1,-2259.1));
  bool bruzi=kind==road_umberto && point.x> -265. && point.x< -180.;
  float existing=median || motorway || roundabout<32. || bruzi ? 1. : 0.;
  if (!walk && existing==0. && edge<1.4) {
    ${or.map(([e,t,o,a])=>`existing=max(existing,smoothstep(-8.,0.,min(min(point.x-(${e}.),${t}.-point.x),min(point.y-(${o}.),${a}.-point.y))));`).join(`
    `)}
  }
  vec4 margin=vec4(0.,0.,0.,1.);
  if (!walk && existing<1. && edge<1.4) {
    margin=roadside(profile,fraction,spanLength,across);
    width=mix(mix(.56,1.05,margin.x+margin.y),.34,existing);
  }
  if (walk) width=kind==road_mancini?(across>0.?${yn}:.23):.38;
  if (motorway) width=.55;
  if (median) width=4.8;
  float cover=smoothstep(-width-.055-lateral,-width+.055+lateral,edge)*fade;
  if (!walk && !median)
    cover*=1.-existing*smoothstep(.10,.31,steep)*(1.-smoothstep(.0,.63*radius,edge));
  if (cover<=0.) return ground;

  vec2 uv=vec2(along,across);
  float wear=n2(point*.26)-.5;
  float broad=n2(point*.07)-.5;
  vec2 broken=point/1.2+vec2(.31*broad,.19*wear);
  float grain=(textureGrad(groundDetail,broken,gx/1.2,gy/1.2).a-.5)*2.7;
  grain=max(grain,-.32+min(.0,wear*.83));
  vec3 color;
  float asphalt=1.;
  if (kind==road_mancini) {
    color=vec3(.347,.103,.096)*(1.+grain*.5+wear*.46+broad*.27);
    float worn=smoothstep(.15,.55,wear+.35*grain)*band(dist-.65,.24,.31);
    color=mix(color,vec3(.19,.165,.15)*(1.+grain*.48),worn*.65);
    float white=max(band(edge-.095,.047,px),band(across,.05,px)*band(mod(along,2.)-1.,.51,px));
    color=mix(color,vec3(.79,.76,.68),white*clamp(.78+.27*wear+.22*grain,.32,1.));
    vec3 rim=vec3(.245,.224,.207)*slabs(uv,vec2(.31,.44),px)*(1.+.38*wear+grain*.25);
    color=mix(rim,color,smoothstep(-.05-px,.02+px,edge+wear*.15));
    color*=1.-.33*band(edge+.08,.042,px);
  } else if (walk) {
    color=vec3(.37,.35,.313);
    if (kind==road_steps) {
      color*=slabs(uv,vec2(.36,2.),px)*(1.-.36*band(mod(along,.36)-.06,.044,px));
    } else color*=slabs(uv,vec2(.46,.64),px);
    color*=1.+grain*.14+wear*.21;
  } else {
    float base=kind==road_stadi?.12:kind==road_magna?.19:kind==road_street?.185:.17;
    base=mix(.078,base,smoothstep(29.,50.,roundabout));
    float lane=kind==road_single || radius<2.6?0.:radius*.51;
    float tracks=band(abs(dist-lane)-.79,.25,.32);
    mat2 bias=mat2(.113,.06,-.06,.113);
    float grit=(textureGrad(groundDetail,bias*point,bias*gx,bias*gy).a-.5)*2.4;
    float oldKerb=1.;
    if (existing>0. && !median && !motorway && edge<1.2) {
      vec2 middle=point+outward*(edge+1.5)+heading*((floor(along/9.)+.5)*9.-along);
      float paved=0.;
      for (int i=-1;i<=1;i++) paved+=step(mod(groundByte(ivec2(floor((middle+heading*(3.6*float(i))-groundOrigin)*.5))),8.),3.5);
      oldKerb=step(2.5,paved);
    }
    float kerbed=mix(margin.w,oldKerb,existing);
    // Polished by the tyres: smoother and a little darker.
    color=vec3(.99,1.,1.02)*base*(1.+grain*.61*(1.-.45*tracks)+grit*.24+wear*.29+broad*.37-.08*tracks);
    // Dust collects against the stone. The tyres leave the centre of a one-lane road less polished.
    float gutter=band(edge-.105,.17,lateral+.05)*kerbed;
    float sediment=smoothstep(.15,.55,wear+.42*grit+.29*grain);
    color*=1.-.24*gutter-.13*tracks*(.5+broad);
    color=mix(color,vec3(.236,.192,.131)*(1.+grain*.65),gutter*sediment*.7);
    // Stones of the aggregate, 8 to 12 mm, some of them light.
    vec2 gravel=point*90.;
    float stone=smoothstep(.46,.3,length(fract(gravel)-.5))*smoothstep(.05,.0,px);
    float tone=h21(floor(gravel));
    color*=1.+stone*(tone>.86?.5:tone<.22?-.3:0.);
    // Oil dripped from parked cars along the kerb.
    color*=1.-.2*smoothstep(.74,.86,n2(vec2(along*2.3,edge*5.)+radius))*band(edge-.5,.5,px+.1)*step(.55,h21(vec2(floor(along/18.),radius)));
    // The fine network of cracks of old asphalt, where it is worn.
    vec2 net=mat2(.94,.34,-.34,.94)*point/1.15+(vec2(n2(point*.9),n2(point*.9+5.))-.5)*.7;
    vec2 cellId=floor(net), within=fract(net);
    float dx=min(within.x,1.-within.x), dy=min(within.y,1.-within.y);
    float lineX=(1.-smoothstep(.0,.009+px*.9,dx))*step(.66,h21(vec2(within.x<.5?cellId.x:cellId.x+1.,cellId.y)+4.1));
    float lineY=(1.-smoothstep(.0,.009+px*.9,dy))*step(.66,h21(vec2(cellId.x,within.y<.5?cellId.y:cellId.y+1.)+9.7));
    color*=1.-.42*max(lineX,lineY)*smoothstep(.45,.68,n2(point*.045+7.3)+.3*wear)*smoothstep(.3,.55,n2(point*2.1+3.))*(.4+.6*n2(point*.7));
    if (kind!=road_motorway && kind!=road_roundabout && !junction && crossing>2.1) {
      // Worn places of the carriageway, in blocks of 31 m along it: a patch, a trench, a crack. Their edges are straight.
      float blockAlong=along+5.;
      vec2 id=vec2(floor(blockAlong/31.),radius);
      float shape=h21(id), place=h21(id+3.7), size=h21(id+8.1), spare=max(radius-1.1,.2);
      float left=mod(blockAlong,31.);
      float sealed=.34;
      if (shape<.16) {
        // One or two patches of new asphalt: clean rectangles of 1 to 4 m, with a sealed border.
        for (int n=0;n<2;n++) {
          if (n==1 && h21(id+2.2)<.65) break;
          float length_=(.5+1.5*h21(id+float(n)*3.1+1.4))*.9, width_=min(.4+.7*h21(id+float(n)*5.3+1.9),spare*.9);
          float lat=(h21(id+float(n)+6.7)*2.-1.)*(spare-width_);
          vec2 q=vec2(left-6.-place*10.-float(n)*length_*.8,across-lat-float(n)*.5);
          float box=band(q.x,length_,.03+px)*band(q.y,width_,.03+px);
          float rim=box-band(q.x,length_-.05,.025+px)*band(q.y,width_-.05,.025+px);
          color*=1.-box*(1.-(h21(id+5.3)<.7?.66:1.18));
          color*=1.-sealed*clamp(rim,0.,1.);
        }
      } else if (shape<.3) {
        // A trench along the lane, 40 to 70 cm wide, closed with a sealed line on both edges.
        float length_=3.+9.*size, w=.2+.15*h21(id+6.2), lat=(h21(id+4.4)*2.-1.)*(spare-w);
        vec2 q=vec2(left-2.-place*8.,across-lat);
        float box=band(q.x,length_,.03+px)*band(q.y,w,.03+px);
        float rim=box-band(q.x,length_-.04,.02+px)*band(q.y,w-.04,.02+px);
        color*=1.-box*(1.-(h21(id+5.9)<.6?.72:1.14));
        color*=1.-sealed*clamp(rim,0.,1.);
      } else if (shape<.38) {
        // A trench across the road, from side to side.
        float w=.22+.12*h21(id+6.6);
        vec2 q=vec2(left-4.-place*20.,0.);
        float box=band(q.x,w,.03+px)*band(across,radius+.05,.05);
        float rim=box-band(q.x,w-.04,.02+px)*band(across,radius+.05,.05);
        color*=1.-box*(1.-(h21(id+5.9)<.6?.74:1.12));
        color*=1.-sealed*clamp(rim,0.,1.);
      }
      // Cracks along the carriageway, and across it where the ground has moved.
      float wobble=(n2(vec2(along*.35,radius))-.5)*.5+(n2(vec2(along*2.1,id.x))-.5)*.06;
      float crack=band(across-(place*2.-1.)*spare+wobble,.006,px)*smoothstep(.35,.5,n2(vec2(along*.11,id.x+place*30.)))*smoothstep(.3,.55,n2(vec2(along*.9,id.x)))*(.45+.55*n2(vec2(along*.3,5.)));
      float tick=band(mod(along+h21(id+2.)*40.,23.)-11.5,.006,px)*band(across+.3*(n2(vec2(along*.6,1.))-.5),radius*.7,.1)*step(.5,h21(id+11.));
      color*=1.-.5*max(crack,tick);
      // Drain grates against the kerb, on one side only.
      float sideOfGrate=h21(id+13.)<.5?-1.:1.;
      color*=1.-.84*ironwork(vec2(mod(blockAlong,27.)-12.,edge-.52),px)*step(0.,across*sideOfGrate)*kerbed;
    }
    // Long stretches of other wear: a band of lighter, faded asphalt and a band of darker.
    color*=1.+.22*(n2(vec2(along*.045,across*.17+radius))-.5)*2.;
    if (bruzi) {
      float joint=across+.92+wear*1.36+.36*(n2(point*3.)-.5);
      vec3 stone=vec3(.119,.114,.11)*slabs(uv,vec2(.14,.11),px)*(1.+wear*.67+grain*.16);
      color=mix(stone,color*vec3(1.33,1.27,1.15),smoothstep(-.12-px,.06+px,joint));
      color*=1.+band(joint-.31,.32,px+.06)*(.41+.35*wear);
    }
    float paint=zebra;
    if (!bruzi && !junction && cap<.33*radius && crossing>2.1 && roundabout>18. && (kind==road_avenue || kind==road_single || kind==road_umberto ||
        kind==road_magna || kind==road_stadi || kind==road_motorway)) {
      float shoulder=kind==road_motorway?1.22:.35;
      float worn=smoothstep(.34,.79,n2(point*2.7)+.33*wear+.4*grain);
      float border=band(edge-shoulder,.068,lateral)*(1.-.43*worn);
      if (kind==road_magna && !median) border*=band(mod(along,6.)-3.,1.65,px);
      paint=max(paint,border);
      if (kind!=road_single && radius>3.1)
        paint=max(paint,band(across,.073,lateral)*band(mod(along,7.5)-3.75,1.55,px)*(1.-.32*worn));
    }
    color=mix(color,vec3(.79,.77,.71)*(1.+grain*.28),paint*clamp(.79+wear*.4+grain*.26,.24,1.));
    vec3 oldColor=color;
    if (existing>0.) {
      vec3 shoulder=vec3(.396,.371,.33)*slabs(uv,vec2(.48,.48),px);
      if (median) shoulder=mix(vec3(.094,.137,.045),vec3(.25,.195,.127),
        smoothstep(-.35,.67,wear+broad+.35*grain))*(1.+grain*.6+grit*.36);
      if (motorway) shoulder=vec3(.201,.186,.154);
      float piece=floor(along*.9);
      float gap=step(.96,h21(vec2(piece,radius)+17.)), dirty=step(.8,h21(vec2(piece,radius)+23.));
      vec3 kerb=vec3(.42,.4,.36)*(1.-.5*dirty*(.5+.5*n2(point*4.)))*(1.-.46*band(fract(along*.9)-.5,.012,px))*(.9+.2*grain);
      kerb=mix(kerb,vec3(.27,.21,.15)*(.75+.5*n2(point*14.))*(1.+grit*.2),gap);
      vec3 channel=vec3(.36,.345,.32)*(1.+grain*.2)*(1.-.4*band(mod(along,2.)-1.,.01,px))*(1.-.35*band(abs(edge+.15)-.15,.012,px));
      float lowKerb=step(.45,h21(vec2(floor(along/90.),radius)));
      shoulder=mix(shoulder,median?.5*kerb:mix(channel,kerb,lowKerb),band(edge+mix(.15,.07,lowKerb),mix(.15,.07,lowKerb),lateral));
      shoulder*=1.+wear*.25+grain*.18;
      float wash=(n2(point*.78)-.5)*.5+(n2(point*3.1)-.5)*.29;
      vec3 verge=mix(ground,vec3(.235,.207,.153)*(.8+.32*grit+.4*wear+.51*grain),.54*smoothstep(-.61,-.02,edge+wash));
      float ragged=(n2(point*2.3)-.5)*.29+(n2(point*9.)-.5)*.13+.45*wash;
      oldColor=mix(mix(verge,shoulder,oldKerb),color,smoothstep(-lateral,lateral,edge+ragged*(1.-oldKerb)));
      oldColor*=1.-.46*band(edge-.015,.035,lateral)*oldKerb;
    }
    if (existing<1. && edge<1.4) {
      float lip=edge-.28*smoothstep(.10,.31,steep)*(1.-margin.w);
      float ragged=(n2(point*2.7)-.5)*.15+(n2(point*11.)-.5)*.055;
      float gravel=smoothstep(-.73,-.17,lip+ragged)*(.46+.22*n2(point*3.4));
      vec3 shoulder=mix(ground,vec3(.183,.16,.122)*(1.+.26*grit+.31*wear+.42*grain),gravel*margin.x);
      float channel=band(lip+.10,.10,lateral)*margin.z;
      vec3 concrete=vec3(.245,.224,.19)*(1.+.18*grain+.22*wear);
      shoulder=mix(shoulder,concrete,.62*channel);
      asphalt=dot(margin,vec4(smoothstep(-.018-lateral,.027+lateral,lip+ragged),
        smoothstep(-.70-lateral,.28+lateral,lip),smoothstep(-.055-lateral,.09+lateral,lip),
        smoothstep(-.32-lateral,-.13+lateral,edge)));
      color*=1.-.20*band(edge-.025,.06,lateral)*margin.w;
      color=mix(shoulder,color,asphalt);
    }
    color=mix(color,oldColor,existing);
    asphalt=mix(asphalt,1.,existing);
  }
  gRoad=cover*asphalt*step(.5,float(kind<road_paving));
  return mix(ground,color,cover);
}
`,ir=xn.map((e,t)=>`const int road_${e} = ${t};`).join(`
`)+`
      const int streetStride=${jo};
      const ivec2 streetGrid=ivec2(${No},${kn});
      const vec2 streetOrigin=vec2(${wn}.,${bn}.);
      const float streetCell=${Et}.;
      `+nr;function sr({offsets:e,segments:t}){for(const[o,a,n,i]of[["strade-indice",e,1,Jo],["strade-dati",t,4,ea]]){const s=new po(a,jo,a.length/(jo*n),i,Jn);s.needsUpdate=!0,ne(o).value=s}}const rr=pe.x-pe.width/2,lr=pe.z-pe.depth/2,Fa=Math.ceil(pe.width/8)*8,cr=Math.ceil(pe.depth),dr=e=>(t,o)=>{const a=Math.floor(t-rr),n=Math.floor(o-lr);return a>=0&&n>=0&&a<Fa&&n<cr&&(e[n*Fa+a>>3]>>(a&7)&1)===1},bt={from:8,to:18,step:.25,start:9},zn="2026-04-22",Kt=39.292*Pe,fr=16.26,hr=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour:"2-digit",hourCycle:"h23"});function pr(e){const t=Math.round(e*60);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function ur(e){const[,t,o="0"]=e.get("ora")?.match(/^(\d{1,2})(?::([0-5]\d))?$/)??[],a=e.get("giorno")??"";return{hour:t===void 0?bt.start:oe(Number(t)+Number(o)/60,bt.from,bt.to),day:/^\d{4}-\d{2}-\d{2}$/.test(a)&&Number.isFinite(Date.parse(a))?a:zn}}function vr(e,t=zn){const o=Date.parse(t),a=Number(hr.format(o+12*36e5))-12,n=(o+(e-a)*36e5-Date.UTC(2e3,0,1,12))/864e5,i=(357.529+.98560028*n)*Pe,s=(280.459+.98564736*n+1.915*Math.sin(i)+.02*Math.sin(2*i))*Pe,d=23.436*Pe,c=Math.atan2(Math.cos(d)*Math.sin(s),Math.cos(s)),r=Math.asin(Math.sin(d)*Math.sin(s)),l=(280.46062+360.98564737*n+fr)*Pe-c,f=Math.asin(Math.sin(Kt)*Math.sin(r)+Math.cos(Kt)*Math.cos(r)*Math.cos(l)),h=Math.atan2(-Math.sin(l),Math.tan(r)*Math.cos(Kt)-Math.sin(Kt)*Math.cos(l));return{altitude:Math.max(f,8*Pe),bearing:(h+2*Math.PI)%(2*Math.PI)}}const at=new re,mr=[.1,.16,.28],gr=1.41;function xr(){const e=Qo,t="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )";if(!e.lights_fragment_begin.includes(t))throw new Error("Ombre · versione di Three.js diversa da quella attesa");e.lights_fragment_begin=e.lights_fragment_begin.replace("directLight.color *= ( directLight.visible && receiveShadow ) ? "+t+" : 1.0;",`
    #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
    if (receiveShadow) {
      vec3 rim=abs(vDirectionalShadowCoord[ 1 ].xyz-.5);
      float close=rim.z<.5?1.-smoothstep(.43,.49,max(rim.x,rim.y)):0.;
      float lit=close<1.?${t}:1.;
      if (close>0.) lit=mix(lit,getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, 1., directionalLightShadows[ 1 ].shadowBias, 1., vDirectionalShadowCoord[ 1 ] ),close);
      directLight.color*=lit;
    }
    #elif UNROLLED_LOOP_INDEX == 0
    directLight.color*=receiveShadow?${t}:1.;
    #endif`)}function yr(e,t,o,a,n){const i=new ca(16772046),s=i.color.toArray(),d=new ni(13623541,12364695);i.castShadow=!0;const c=t?1536:4096;i.shadow.mapSize.set(c,c),i.shadow.normalBias=t?.38:.19,i.shadow.bias=-47e-6,e.add(i,i.target,d);const r=new ca(0),l=t?.078:.055;xr(),i.shadow.autoUpdate=r.shadow.autoUpdate=!1,r.castShadow=!0,r.shadow.mapSize.setScalar(t?1024:2048),r.shadow.normalBias=.8*l,r.shadow.bias=-9e-5,e.add(r,r.target);const f=new to(1/0,0,0,1);function h({x:b,y:T,z:R},A,D){if(t&&A>4)return f.x=1/0,r.shadow.matrix.makeTranslation(9,9,9),!1;const N=t?40:Math.min(170,56+.9*Math.max(0,A-2)),q=T-A;if(!D&&Math.hypot(b-f.x,q-f.y,R-f.z)<.22*f.w&&Math.abs(N/f.w-1)<.25)return!1;f.set(b,q,R,N),r.target.position.set(b,q+4,R),r.position.copy(r.target.position).addScaledVector(at,400),Object.assign(r.shadow.camera,{near:40,far:760,left:-N,right:N,top:N,bottom:-N}),r.shadow.camera.updateProjectionMatrix();for(const O of[r,r.target])O.updateMatrixWorld();return r.shadow.updateMatrices(r),r.shadow.needsUpdate=!0}const p=[kt,yt,zt],v=t?350:120;let u=1/0,g=1/0,w=!1,k=-1/0;function x(b,T,R,A,D){const N=p.filter(W=>Ge(W,b,T)).at(-1),q=N?.x??Math.round(b/500)*500,O=N?.z??Math.round(T/500)*500;if(q===u&&O===g&&!(w&&A-k>v))return;u=q,g=O,w=!1,k=A;const{x:Y,y:C,z:I}=at,B=Math.hypot(Y,I),E=t?635:685,z=(N?.width??1e3)/2,F=(N?.depth??1e3)/2,P=Math.max(E,(z*Math.abs(I)+F*Math.abs(Y))/B+40),j=Math.max(E,(z*Math.abs(Y)+F*Math.abs(I))/B+40),U=j*C+(N===yt?50:115)*B,L=Math.max(1100,j*1.35);i.target.position.set(q,N===yt?233:276,O),i.position.copy(i.target.position).addScaledVector(at,L),i.target.updateMatrixWorld(),Object.assign(i.shadow.camera,{near:40,far:L*2,left:-P,right:P,top:U,bottom:-U}),i.shadow.camera.updateProjectionMatrix(),i.updateMatrixWorld(),i.shadow.updateMatrices(i),D?.shine(i.shadow.getFrustum()),R.needsUpdate=!0}o.wrapS=an,o.colorSpace=Tt,ne("panorama").value=o;const m=ne("panorama-offset"),y=Math.PI*110/180,S=new Mt(new ii(9400,48,31,0,2*Math.PI,0,y),new nn({side:si,depthWrite:!1,uniforms:{clouds:{value:o},offset:m,sun:{value:at}},vertexShader:`
      varying vec3 ray;
      varying vec2 coord;
      uniform float offset;
      void main(){
        ray=position;
        coord=vec2(offset-uv.x,1.-${(2*y/Math.PI).toFixed(6)}*(1.-uv.y));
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
      }`}));S.renderOrder=-5,S.frustumCulled=!1,e.add(S);function $(b){const{altitude:T,bearing:R}=vr(b,n);at.set(Math.sin(R)*Math.cos(T),Math.sin(T),-Math.cos(R)*Math.cos(T)),m.value=.59509+.5-Math.atan2(at.z,at.x)/(2*Math.PI);const A=1/Math.sin(T)-gr;i.color.setRGB(...mr.map((N,q)=>s[q]*Math.exp(-N*A)));const D=(.714/Math.sin(T))**.3;i.intensity=4.3*D,d.intensity=2.2*D,w=!0}return $(a),{sky:S,light:x,setTime:$,shade:{wide:i.shadow,close:r.shadow,follow:h}}}const Mn=`
  uniform sampler2D depths;
  uniform vec2 inverseLens, clip, pixel;

  float grain() {
    return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  }
  float viewDepth(vec2 uv) {
    float z=texture2D(depths,uv).r;
    return clip.x/(1.-z+z*clip.x/clip.y);
  }
  vec3 pointAt(vec2 uv) {
    return vec3((2.*uv-1.)*inverseLens,-1.)*viewDepth(uv);
  }
  float metresPerPixel(vec3 p) {
    return -2.*p.z*inverseLens.y*pixel.y;
  }
`,Sn=`
  vec3 slope(vec2 uv,vec2 stepUV,vec3 p) {
    vec3 a=p-pointAt(uv-stepUV), b=pointAt(uv+stepUV)-p;
    return abs(a.z)<abs(b.z)?a:b;
  }

  // Reconstruct from the nearer neighbour on each axis to keep silhouettes sharp.
  float occlusion(vec2 uv,vec3 p) {
    vec3 dx=slope(uv,vec2(pixel.x,0.),p), dy=slope(uv,vec2(0.,pixel.y),p);
    vec3 n=normalize(cross(dx,dy));
    float metres=metresPerPixel(p);
    float radius=clamp(7.5/metres,3.,56.);
    float a=6.2831853*grain();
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
`,wr=`
  ${Mn}
  ${Sn}
  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec3 p=pointAt(uv);
    float ao=length(p)<1200.?occlusion(uv,p):1.;
    gl_FragColor=vec4(ao,0.,0.,1.);
  }
`,br=`
  uniform sampler2D mask;

  // On a slope the two depth changes cancel. Shorten the filter at a discontinuity.
  vec2 reach(vec2 uv,vec2 axis,float depth,float metres) {
    vec2 dz=vec2(viewDepth(uv-axis),viewDepth(uv+axis))-depth;
    vec2 gap=min(abs(dz),vec2(abs(dz.x+dz.y)));
    return .6*(1.-smoothstep(.25*metres,1.25*metres,gap));
  }

  // Four bilinear reads cover the 3x3 neighbourhood without blurring the colour.
  float occlusion(vec2 uv,vec3 p) {
    float metres=metresPerPixel(p);
    vec2 u=reach(uv,vec2(pixel.x,0.),-p.z,metres)*pixel.x;
    vec2 v=reach(uv,vec2(0.,pixel.y),-p.z,metres)*pixel.y;
    return .25*(texture2D(mask,uv+vec2(-u.x,-v.x)).r+texture2D(mask,uv+vec2(u.y,-v.x)).r
               +texture2D(mask,uv+vec2(-u.x, v.y)).r+texture2D(mask,uv+vec2(u.y, v.y)).r);
  }
`,kr=`
  ${Mn}
  #ifdef FILTER_AO
    ${br}
  #else
    ${Sn}
  #endif
  uniform sampler2D frame;
  uniform mat4 viewToWorld;
  uniform vec3 sun;
  uniform float seconds;

  // Contrast around middle grey, on the luminance so that colours keep their tint, then a shoulder that reaches white only in full sun.
  vec3 expose(vec3 rgb) {
    vec3 light=max(vec3(0.),rgb-.003);
    float grey=max(dot(light,vec3(.2126,.7152,.0722)),1e-4);
    light*=1.05*pow(grey*1.05/.18,.22);
    vec3 shoulder=max(light-.6,0.);
    return min(light,vec3(.6))+.4*shoulder/(shoulder+.5);
  }

  float h21(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
  float n2(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+1.),f.x),f.y);
  }

  vec3 reflection(vec3 p,vec3 ray,vec3 original) {
    vec2 xz=(viewToWorld*vec4(p,1.)).xz;
    float t=seconds*2.7;
    // Sines alone would draw a lattice of dots.
    vec2 bent=xz+1.7*vec2(n2(xz*.7+.2*t),n2(xz*.7+31.-.2*t))+.5*vec2(n2(xz*2.3-.3*t),n2(xz*2.3+17.+.3*t));
    vec2 ripples=sin(bent*4.2+bent.yx*6.3+t)+1.6*(vec2(n2(xz*5.1+t),n2(xz*5.1+53.-t))-.5);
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
    if(d<1200.) {
      float ao=occlusion(uv,p);
      rgb*=mix(vec3(ao,ao,ao*.95+.05),vec3(1.),smoothstep(600.,1200.,d));
    }
    if(d<clip.y) {
      float glare=pow(max(0.,dot(dir,sun)),6.);
      float mist=1.-exp(-d*(.000125+.000000062*d));
      vec3 air=mix(vec3(.21,.335,.47),vec3(.54,.66,.76),smoothstep(1300.,5900.,d));
      air+=vec3(.4,.26,.12)*glare;
      rgb=mix(rgb,air,mist);
    }
    rgb=mix(vec3(dot(rgb,vec3(.2126,.7152,.0722))),rgb,1.);
    rgb*=1.08-.21*dot(uv-.5,uv-.5);
    gl_FragColor=vec4(expose(rgb),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain()-.5)/255.;
  }
`;function zr(e,t,o,a){const n=!o&&e.extensions.has("EXT_color_buffer_float"),i=e.getContext(),s=i.getInternalformatParameter(i.RENDERBUFFER,n?i.RGBA16F:i.SRGB8_ALPHA8,i.SAMPLES),d=new la(1,1,{type:n?tn:Zo,colorSpace:n?ti:Tt,depthTexture:new ei(1,1),samples:o?0:Math.max(0,...s.filter(m=>m<=4))}),c=new Pt,r=new Pt,l=new Pt(t.near,t.far),f={depths:{value:d.depthTexture},clip:{value:l},pixel:{value:c},inverseLens:{value:r}},h=new oi(2,2);function p(m,y,S={}){const $=new Mt(h,new nn({depthWrite:!1,depthTest:!1,uniforms:{...f,...S},defines:y,fragmentShader:m,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return $.frustumCulled=!1,$}const v=o?{target:new la(1,1,{format:Jo,depthBuffer:!1}),quad:p(wr,{TAPS:6})}:null,u=p(kr,v?{FILTER_AO:1}:{TAPS:24,REFLECTIONS:1},{frame:{value:d.texture},mask:{value:v?.target.texture},viewToWorld:{value:t.matrixWorld},sun:{value:at},seconds:a}),g=new ai,w=new on(1,1,.01,.02);e.info.autoReset=!1;const k=(m,y,{wide:S,close:$,follow:b},T)=>{e.getDrawingBufferSize(c),d.setSize(c.x,c.y),v?.target.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const R=t.projectionMatrix.elements;l.set(t.near,t.far),r.set(1/R[0],1/R[5]),e.info.reset(),e.setRenderTarget(d);const A=e.shadowMap.needsUpdate;w.position.copy(t.position),A&&(S.needsUpdate=!0,y.cast(S.getFrustum()),e.render(m,w)),b(t.position,T,A)&&(e.shadowMap.needsUpdate=!0,y.cast($.getFrustum(),!0),e.render(m,w)),y.seen(t.position),e.render(m,t),v&&(e.setRenderTarget(v.target),e.render(v.quad,g)),e.setRenderTarget(null),e.render(u,g)};async function x(m,y){e.setRenderTarget(d);const S=[e.compileAsync(m,t,y),e.compileAsync(y,t)];v&&(e.setRenderTarget(v.target),S.push(e.compileAsync(v.quad,g))),e.setRenderTarget(null),await Promise.all([...S,e.compileAsync(u,g)])}return Object.assign(k,{compile:x})}const La=e=>e.split(".").map(t=>Number(t)||0);function Mr(e,t){const o=La(e),a=La(t);for(let n=0;n<Math.max(o.length,a.length);n++)if((o[n]??0)!==(a[n]??0))return(o[n]??0)>(a[n]??0);return!1}async function Sr(){try{const e=await fetch("./versione.json",{cache:"no-store"}),{versione:t}=await e.json();if(Mr(t,"0.0.79")&&new URLSearchParams(location.search).get("v")!==t)return t}catch{}}let Cn=!1;function qn(e,t=new URL(location.href)){Cn=!0,window.addEventListener("unhandledrejection",o=>o.preventDefault()),t.searchParams.set("v",e),location.replace(t)}function _a(e,t,o,a){let n=!1;for(let i=0,s=o.length-1;i<o.length;s=i++){const[d,c]=o[s],[r,l]=o[i];c>t!=l>t&&e<(r-d)*(t-c)/(l-c)+d&&(n=!n);const f=r-d,h=l-c,p=oe(((e-d)*f+(t-c)*h)/(f*f+h*h||1));if((e-d-p*f)**2+(t-c-p*h)**2<a**2)return a>0}return n}function Cr(e,t=1.3){const o=new Map,a=n=>Math.floor(n/32);for(const n of e){const i=n.ring.map(d=>d[0]),s=n.ring.map(d=>d[1]);for(let d=a(Math.min(...i)-t);d<=a(Math.max(...i)+t);d++)for(let c=a(Math.min(...s)-t);c<=a(Math.max(...s)+t);c++){const r=d+4096*c;o.has(r)||o.set(r,[]),o.get(r).push(n)}}return(n,i)=>{let s=-1/0;const d=o.get(a(n)+4096*a(i));if(d)for(const{ring:c,top:r,holes:l}of d){const f=typeof r=="number"?r:r(n,i);f>s&&_a(n,i,c,t)&&!l?.some(h=>_a(n,i,h,-t))&&(s=f)}return s}}const qr=[[-78,-203.5],[-45,-194.5],[-32.6,-191.1],[-26.2,-188.7],[-9,-175],[4,-163],[17.1,-151.9],[23.4,-143.8],[29,-136.9],[41.7,-117.2],[53.7,-95.2],[64.4,-72.9],[72.5,-55.1],[75.5,-42.4],[75.6,-36.5],[71.1,-13.7],[65.8,11.3],[65.6,20],[67.6,29.5],[70.8,35],[73.6,40],[77.6,46.4],[81.6,50.8],[86.6,56.6],[94.6,64.6],[99.8,68.8],[148.5,104.1],[167.3,122.1],[179.8,146.7],[189.7,164],[220,204],[252,247],[283.8,288.3]],Ar=[[32.9,-282.7],[26.7,-281.3],[24.3,-277.3],[19.6,-272],[8.7,-262.1],[-4,-254.4],[-17.1,-244.6],[-34,-235],[-38.3,-232.5],[-47,-227.5],[-64.4,-217.1],[-73.2,-213],[-78,-209]],Ye=[...Ar,...qr,[284,301],[281,309],[274,318]],Je=[0];for(let e=1;e<Ye.length;e++)Je.push(Je[e-1]+vi(Ye[e-1],Ye[e]));const Ke=Je.at(-1);function So(e){e=oe(e,0,Ke);let t=1;for(;Je[t]<e;)t++;const o=(e-Je[t-1])/(Je[t]-Je[t-1]),a=Ye[t-1],n=Ye[t];return[ke(a[0],n[0],o),ke(a[1],n[1],o)]}function Ut(e){const[t,o]=So(e),a=So(e-4),n=So(e+4),i=Math.atan2(n[0]-a[0],a[1]-n[1])/Pe,s=$t(1-Math.hypot(t-80,o-48)/23),d=$t((e-Ke+26)/26),c=r=>(r-i+540)%360-180;return{x:t,z:o,heading:i+s*c(111)+d*c(210),pitch:4+s*12+d*15}}function so(e,t){let o=1/0,a=0;for(let n=1;n<Ye.length;n++){const[i,s]=Ye[n-1],d=Ye[n][0]-i,c=Ye[n][1]-s,r=oe(((e-i)*d+(t-s)*c)/(d*d+c*c)),l=Math.hypot(e-i-r*d,t-s-r*c);l<o&&(a=ke(Je[n-1],Je[n],r),o=l)}return{distance:o,along:a}}const jt=[{id:"confluenza",name:"Confluenza",at:0},{id:"telesio",name:"Corso Telesio",at:so(-44,-194).along},{id:"duomo",name:"Piazza Duomo",at:so(77,48).along},{id:"rendano",name:"Teatro Rendano",at:Ke}],Oo=1.7;function Pr(e,t){const{x:o,z:a,heading:n,pitch:i}=t,s=(c,r,l)=>({x:c,z:r,heading:n,pitch:oe(i,-15,25),y:l+Oo}),d=e(o,a);if(Number.isFinite(d))return s(o,a,d);for(let c=1;c<=45;c++)for(let r=0;r<8*c;r++){const l=r*Math.PI/(4*c),f=o+c*Math.sin(l),h=a-c*Math.cos(l),p=e(f,h);if(Number.isFinite(p)&&[e(f+.6,h),e(f-.6,h),e(f,h+.6),e(f,h-.6)].every(v=>Math.abs(v-p)<.34))return s(f,h,p)}}class Tr{surface;guided=null;distance=0;constructor(t){this.surface=t}step(t,o,a){(o.forward||o.right||o.turn||o.tilt)&&(this.guided=null);const n=(o.boost?30:20)/3.6;if(this.guided!==null){const v=Math.min(Ke,this.guided+n*t),u=Ut(v),g=this.surface(u.x,u.z)+Oo;return Number.isFinite(g)&&Math.abs(g-a.y)<.5?(this.distance+=v-this.guided,this.guided=v===Ke?null:v,Object.assign(a,u,{y:g}),this.guided===null?0:n):(this.guided=null,0)}if(a.heading+=o.turn*t*87,a.pitch=oe(a.pitch+o.tilt*t*64,-88,75),!o.forward&&!o.right)return 0;const i=a.heading*Pe,s=n*t/Math.max(1,Math.hypot(o.forward,o.right)),d=s*(o.forward*Math.sin(i)+o.right*Math.cos(i)),c=s*(-o.forward*Math.cos(i)+o.right*Math.sin(i)),r=Math.ceil(Math.hypot(d,c)/.14),{x:l,z:f}=a,h=(v,u)=>{const g=this.surface(v,u)+Oo;return!Number.isFinite(g)||Math.abs(g-a.y)>.36?!1:(a.x=v,a.z=u,a.y=g,!0)};for(let v=0;v<r;v++){const u=a.x+d/r,g=a.z+c/r;h(u,g)||(d&&h(u,a.z),c&&h(a.x,g))}const p=Math.hypot(a.x-l,a.z-f);return this.distance+=p,p/t}}const Fr=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),et=90,Lr={centro:[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]],corso:[[0,-206,290,-372,337,-20],[8,-232,271,-442,338,-15],[16,-268,254,-530,338,-9],[25,-312,249,-640,338,-6],[34,-354,249,-750,339,-5],[43,-396,250,-865,340,-5],[51,-425,255,-962,343,-9],[59,-453,250,-1066,345,-6],[67,-480,251,-1166,342,-6],[75,-515,261,-1265,333,-13],[82,-560,285,-1350,285,-23],[90,-608,322,-1432,165,-21]]};function Lt(e,t="centro"){const o=oe(e,0,et),a=Lr[t];let n=0;for(;n<a.length-2&&o>a[n+1][0];)n++;const i=a[Math.max(n-1,0)],s=a[n],d=a[n+1],c=a[Math.min(n+2,a.length-1)],r=d[0]-s[0],l=(o-s[0])/r,f=h=>{const p=n===0?0:r*(d[h]-i[h])/(d[0]-i[0]),v=n===a.length-2?0:r*(c[h]-s[h])/(c[0]-s[0]);return ke(s[h],d[h],l*l*(3-2*l))+p*l*(1-l)**2-v*l*l*(1-l)};return{x:f(1),y:f(2),z:f(3),heading:f(4),pitch:f(5)}}function Da(e,t,o){const n=(e.parts??[e]).map(({x:i,z:s,width:d,depth:c})=>[[i,d/2],[s,c/2]]).filter(i=>Math.abs(o-i[1-t][0])<=i[1-t][1]).map(i=>i[t]);return[Math.min(...n.map(([i,s])=>i-s)),Math.max(...n.map(([i,s])=>i+s))]}function _r(e,t,o){return Ge(e,t,o)?[t,o]:(e.parts??[e]).map(n=>[oe(t,n.x-n.width/2,n.x+n.width/2),oe(o,n.z-n.depth/2,n.z+n.depth/2)]).sort((n,i)=>Math.hypot(n[0]-t,n[1]-o)-Math.hypot(i[0]-t,i[1]-o))[0]}const Ia=e=>-Math.atan(e/333)/Pe;class Dr{pose=Lt(0);speed=0;elapsed=null;route="centro";completed=!1;warning="";vx=0;vy=0;vz=0;lean=!1;correction=0;airspace;walker=null;constructor(t,o,a=ta){this.airspace={area:a,floor:t,obstacle:Cr(o)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(t=0,o="centro"){this.walker=null,this.route=o,this.pose=typeof t=="number"?Lt(t,o):{...t};const a=this.pose;a.y=Math.max(a.y,this.floor(a.x,a.z)+3,this.obstacle(a.x,a.z)+2),this.stop()}stop(){this.speed=this.vx=this.vy=this.vz=this.correction=0,this.lean=!1,this.elapsed=null,this.completed=!1,this.warning=""}land(t=this.pose){const o=this.airspace.footway,a=o&&Pr(o,t);return a?(this.stop(),this.pose=a,this.walker=new Tr(o),!0):!1}look(t,o){this.elapsed=null,this.walker&&(this.walker.guided=null),this.pose.heading+=t,this.pose.pitch=oe(this.pose.pitch+o,-88,75),o&&(this.correction=this.pose.pitch-Ia(this.pose.y-this.floor(this.pose.x,this.pose.z)))}follow(t,o){const a=this.pose,n=this.floor(a.x,a.z),i=d=>Ia(d-n)+this.correction,s=(a.pitch-i(t))*Math.exp(-Math.abs(o-t)/40);a.pitch=oe(i(o)+s,-88,75)}step(t,o){if(this.warning="",this.completed=!1,this.walker){this.speed=this.walker.step(t,o,this.pose);return}if((o.forward||o.right||o.climb||o.turn||o.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(et,this.elapsed+t);const f=Lt(this.elapsed,this.route);f.y=Math.max(f.y,this.floor(f.x,f.z)+3,this.obstacle(f.x,f.z)+2),this.speed=Math.hypot(f.x-this.pose.x,f.z-this.pose.z,f.y-this.pose.y)/t,this.pose=f,this.elapsed>=et&&(this.completed=!0,this.elapsed=null);return}this.look(o.turn*t*78,o.tilt*t*57),o.climb&&(this.lean=!!o.lean);const a=this.pose,n=a.heading*Pe,i=(o.boost?35:18)/Math.max(1,Math.hypot(o.forward,o.right)),s=i*(o.forward*Math.sin(n)+o.right*Math.cos(n)),d=i*(-o.forward*Math.cos(n)+o.right*Math.sin(n)),c=1-Math.exp(-t*5.6);this.vx=ke(this.vx,s,c),this.vz=ke(this.vz,d,c),this.vy=ke(this.vy,o.climb*(o.boost?21:11),c);const r=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),l=t/r;for(let f=0;f<r;f++){let h=a.x+this.vx*l,p=a.z+this.vz*l;const[v,u]=Da(this.area,0,a.z);(h<v||h>u)&&(this.warning="Limite dell’area di volo",this.vx=0,h=oe(h,v,u));const g=(S,$)=>this.obstacle(S,$)+1.5<=a.y+.001;g(h,a.z)?a.x=h:(this.vx=0,this.warning="Ostacolo · Prendi quota");const[w,k]=Da(this.area,1,a.x);(p<w||p>k)&&(this.warning="Limite dell’area di volo",this.vz=0,p=oe(p,w,k)),g(a.x,p)?a.z=p:(this.vz=0,this.warning="Ostacolo · Prendi quota");const x=Math.max(this.floor(a.x,a.z)+2.5,this.obstacle(a.x,a.z)+1.5),m=a.y+this.vy*l,y=Math.max(a.y,x);a.y=oe(m,x,550),this.lean&&this.follow(y,a.y),(m<x||m>550)&&(this.vy=0,o.climb&&(this.warning=m>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}const Co=.1,Wa=20*Pe;function Ir(e,t,o=!1){const a=Math.hypot(e,t);if(a<=Co)return{x:0,y:0};const n=oe((a-Co)/(1-Co))**1.5;if(!o)return{x:e/a*n,y:t/a*n};const i=oe((Math.atan2(Math.abs(t),Math.abs(e))-Wa)/(Math.PI/2-2*Wa));return{x:i===1?0:Math.sign(e)*Math.cos(i*Math.PI/2)*n,y:i===0?0:Math.sign(t)*Math.sin(i*Math.PI/2)*n}}const Wr=(e,t)=>e>(t?1.2:1.4);function $r(e,t,o){const a=new Set,n=new URLSearchParams(location.search).get("inclina")!=="0",i="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let s;window.addEventListener("keydown",u=>{u.altKey||u.ctrlKey||u.metaKey||o()||!i.includes(u.code)||u.code==="Space"&&u.target instanceof HTMLButtonElement||u.code.startsWith("Arrow")&&u.target instanceof HTMLInputElement||(u.preventDefault(),a.add(u.code))}),window.addEventListener("keyup",u=>a.delete(u.code));const d=[...document.querySelectorAll(".stick")].map(u=>({ring:u,knob:u.querySelector(".knob"),x:0,y:0,boost:!1})),[c,r]=d;function l(u){u.x=u.y=0,u.boost=!1,u.knob.style.transform="",delete u.ring.dataset.active,delete u.ring.dataset.boost}function f(u,g){const w=u.ring.getBoundingClientRect(),k=w.width/2,x=(g.clientX-w.x)/k-1,m=(g.clientY-w.y)/k-1,y=Math.hypot(x,m);Object.assign(u,Ir(x,m,u===r));const S=w.width*.3/Math.max(1,y);u.knob.style.transform="translate("+x*S+"px,"+m*S+"px)",u===c&&(u.boost=Wr(y,u.boost),u.ring.toggleAttribute("data-boost",u.boost))}function h(u,g){u.ring.dataset.active=String(g.pointerId),u.ring.setPointerCapture(g.pointerId),f(u,g)}function p(){a.clear(),s=void 0,d.forEach(l)}window.addEventListener("blur",p);for(const u of d){const{ring:g}=u,w=k=>g.dataset.active===String(k.pointerId);g.onpointerdown=k=>{!g.dataset.active&&!o()&&h(u,k)},g.onpointermove=k=>{w(k)&&f(u,k)},g.onlostpointercapture=g.onpointercancel=g.onpointerup=k=>{w(k)&&l(u)}}for(const u of[e,...d.map(g=>g.ring)])u.addEventListener("touchstart",g=>{g.cancelable&&g.preventDefault()},{passive:!1});e.onpointerdown=u=>{s||o()||u.button!==0||(e.setPointerCapture(u.pointerId),s={id:u.pointerId,x:u.clientX,y:u.clientY})},e.onpointermove=u=>{if(o()||!s||s.id!==u.pointerId)return;const g=u.pointerType==="touch"?.21:.145;t.look((u.clientX-s.x)*g,(s.y-u.clientY)*g),s.x=u.clientX,s.y=u.clientY},e.onlostpointercapture=e.onpointerup=e.onpointercancel=u=>{s?.id===u.pointerId&&(s=void 0)},e.addEventListener("wheel",u=>{o()||u.ctrlKey||(u.preventDefault(),t.look(0,-u.deltaY*.052))},{passive:!1});const v=(...u)=>Number(u.some(g=>a.has(g)));return{clear:p,read:()=>o()?Fr():{forward:v("KeyW")-v("KeyS")-c.y,right:v("KeyD")-v("KeyA")+c.x,climb:t.walker?0:v("KeyE","Space")-v("KeyQ","KeyC")-r.y,turn:v("ArrowRight")-v("ArrowLeft")+r.x,tilt:v("ArrowUp")-v("ArrowDown")-(t.walker?r.y:0),boost:c.boost||!!v("ShiftLeft","ShiftRight"),lean:n&&r.y!==0}}}const Yt=300,dt=[{name:"Piazza dei Bruzi",x:-222,z:-425,pose:{x:-205,y:262,z:-478,heading:190,pitch:-24},walk:{x:-225,z:-458,heading:170,pitch:6},label:["Piazza dei Bruzi",22,14,"left"]},{name:"Corso Mazzini",x:-333,z:-690,pose:{x:-262,y:266,z:-512,heading:338,pitch:-17},walk:{x:-310,z:-642,heading:338,pitch:6},label:["Corso Mazzini",24,12,"left"]},{name:"Piazza XI Settembre",x:-440,z:-922,pose:{x:-398,y:262,z:-850,heading:330,pitch:-22},walk:{x:-412,z:-891,heading:320,pitch:10},label:["XI Settembre",24,12,"left"]},{name:"Piazza Kennedy",x:-506,z:-1205,pose:{x:-489,y:255,z:-1172,heading:343,pitch:-19},walk:{x:-490,z:-1176,heading:331,pitch:6},label:["Piazza Kennedy",24,12,"left"]},{name:"Piazza Bilotti",x:-592,z:-1420,pose:{x:-545,y:270,z:-1350,heading:322,pitch:-22},walk:{x:-578,z:-1405,heading:330,pitch:6},label:["Piazza Bilotti",26,12,"left"]}],ut=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},walk:{x:-1404,z:-2268,heading:104,pitch:4},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},walk:{x:-2122,z:-2210,heading:249,pitch:3},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},walk:{x:-2430.62,z:-2243.5,heading:78,pitch:3},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},walk:{x:-2644,z:-2128,heading:49,pitch:1},label:["Campo Scuola",0,108]}],vt=[{id:"vaglio-lise",name:"Stazione di Vaglio Lise",x:26,z:-3162,lift:16,pose:{x:-118,y:248,z:-3150,heading:52,pitch:-17},walk:{x:12,z:-3215.8,heading:91,pitch:8},label:["Vaglio Lise",0,-24]},{id:"torre-alta",name:"Torre Alta",x:-937,z:-3355,lift:20,pose:{x:-860,y:300,z:-3220,heading:325,pitch:-20},walk:{x:-900,z:-3300,heading:325,pitch:4},label:["Torre Alta",0,-24]},{id:"parco-green",name:"Parco Nicholas Green",x:-938,z:-3793,lift:6,pose:{x:-780,y:240,z:-3745,heading:321,pitch:-34},walk:{x:-808,z:-3783,heading:315,pitch:0},label:["Parco Green",0,-24]},{id:"piscina",name:"Piscina comunale",x:-1325,z:-3507,lift:8,pose:{x:-1215,y:265,z:-3425,heading:320,pitch:-34},walk:{x:-1252.6,z:-3454,heading:348,pitch:2},label:["Piscina",0,-24]}],mt=[{id:"cimitero",name:"Cimitero di Cosenza",x:1300,z:-520,lift:10,pose:{x:1390,y:420,z:-600,heading:225,pitch:-25},walk:{x:1335,z:-540,heading:260,pitch:2},label:["Cimitero",20,-24,"right"]},{id:"palasport",name:"Palasport di Casali",x:879,z:169,lift:14,pose:{x:823,y:297,z:225,heading:45,pitch:-27},walk:{x:913,z:168,heading:269,pitch:4},label:["Palasport",30,-40,"left"]},{id:"stazione-casali",name:"Stazione di Casali",x:649,z:153,lift:12,pose:{x:600,y:285,z:215,heading:38,pitch:-23},walk:{x:634,z:157.6,heading:98,pitch:3},label:["Stazione",0,60]}],ro=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],lo=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],An=e=>!Ge(kt,e.x,e.z)&&Ge(ta,e.x,e.z)||Math.hypot(e.x+222,e.z+425)<66;function Xt(e,t=!1){if(t&&Ge(ta,e.x,e.z)){const{along:a,distance:n}=so(e.x,e.z);if(n<18)return a<139?"Confluenza":Math.abs(a-jt[2].at)<34?"Piazza Duomo":a>790?"Piazza XV Marzo":"Corso Telesio"}if(Ge(zt,e.x,e.z)){const a=ut.find(n=>Math.hypot(e.x-n.pose.x,e.z-n.pose.z)<45);return a?a.id==="marulla"?"Stadio Marulla":a.name:Math.hypot(e.x+2429,e.z+2239)<145?"Stadio Marulla":Math.hypot(e.x+2600,e.z+2114)<130?"Campo Scuola":e.x>-1660&&e.x<-1140&&e.z<-2e3?"Città 2000":"Via degli Stadi"}if(Ge(It,e.x,e.z)){const a=vt.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<170);return a?a.id==="vaglio-lise"?"Vaglio Lise":a.name:e.x>-420?"Via Popilia":"Torre Alta"}if(Ge(Wt,e.x,e.z)){const a=mt.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<(n.id==="cimitero"?130:80));return a?a.name:e.z>-60?"Casali":e.z>-240?"Vallone di Rovito":e.z<-580?"SS107 Silana":e.x>790?"Cimitero di Cosenza":"Via Gravina"}if(An(e)){const[a]=dt.filter(n=>n.name!=="Corso Mazzini").map(n=>({name:n.name,d:Math.hypot(e.x-n.x,e.z-n.z)})).sort((n,i)=>n.d-i.d);return a.d<90?a.name:Math.abs(e.x+240-.35*(e.z+450))<60&&e.z>-1380?"Corso Mazzini":"Città nuova"}const o=lo.find(a=>Math.hypot(e.x-a.x,e.z-a.z)<85);return o?o.name:Math.hypot(e.x-30,e.z+344)<175?"Confluenza":Math.hypot(e.x+77,e.z-346)<174?"Castello":Math.hypot(e.x-130,e.z-71)<125?"Piazza Duomo":Ge(kt,e.x,e.z)?"Centro storico":"Cosenza"}function Rr(e){let t,o;e.then(x=>{t=x,o?.()},()=>{});const{x:a,z:n,width:i,depth:s}=ct,d=a-i/2,c=n-s/2,r=new Path2D;for(const x of["centro","corso"])for(let m=0;m<=et;m++){const y=Lt(m,x);m===0?r.moveTo(y.x,y.z):r.lineTo(y.x,y.z)}const l=new Path2D;for(const[x,m]of Ye)l.lineTo(x,m);const f=jt.map(({at:x,name:m})=>({...Ut(x),label:[m,0,-28]})),h=dt.map(({walk:x,label:m})=>({...x,label:m})),p=ut.map(({walk:x,label:m})=>({...x,label:m})),v=vt.map(({walk:x,label:m})=>({...x,label:m})),u=mt.map(({walk:x,label:m})=>({...x,label:m})),g=[...f,...h,...p,...v,...u],w=[...ro,...lo,...dt,...ut,...vt,...mt],k=new Set(["Confluenza","Duomo","Castello","Corso Mazzini","Piazza Bilotti","Città 2000","Marulla","Campo Scuola","Vaglio Lise","Torre Alta","Cimitero","Stazione"]);return function x(m,y,S,$=!1){S&&!t&&(o=()=>x(m,y,S,$));const b=m.getContext("2d"),T=m.width,R=m.height,A=S?Math.min(T/(S.width+120),R/(S.depth+120)):T/($?142:544),D=S?S.x:oe(y.x,d+20,d+i-20),N=S?S.z:oe(y.z+($?6:24),c+20,c+s-20),q=S===ct,O=q?1/A:S?Math.max(S.width,S.depth)/1e3:$?.28:1;if(b.save(),b.translate(T/2-D*A,R/2-N*A),b.scale(A,A),b.fillStyle="#243b41",b.fillRect(D-T/A,N-R/A,2*T/A,2*R/A),t&&b.drawImage(t,d-Yt,c-Yt,i+2*Yt,s+2*Yt),[zt,It,Wt].includes(S)||(b.save(),b.strokeStyle=$?"#9df4c8":"#ffda65",b.lineWidth=q?1.5*O:($?5:3.6)*O,b.lineCap="round",$||b.setLineDash([6,9]),b.stroke($?l:r),b.restore()),S){b.lineWidth=2,b.strokeStyle="#a1b5b69a";const E=S.parts??[S],z=({x:F,z:P,width:j,depth:U},L=0)=>[F-j/2-L,P-U/2-L,j+2*L,U+2*L];for(const F of E){const P=new Path2D;P.rect(...z(S,100));for(const j of E)j!==F&&P.rect(...z(j,2));b.save(),b.clip(P,"evenodd"),b.strokeRect(...z(F)),b.restore()}}const Y=S===yt?$?h:dt:S===zt?$?p:ut:S===It?$?v:vt:S===Wt?$?u:mt:S===kt?$?f:[...ro,...lo]:$?g:w;for(const{x:E,z,label:[F,P,j,U]}of Y)if(b.beginPath(),b.arc(E,z,(q?4.5:S?10:8)*O,0,Math.PI*2),b.fillStyle="#ffcf54",b.fill(),b.lineWidth=(q?1.5:S?4:3)*O,b.strokeStyle="#192e36",b.stroke(),S&&(!q||k.has(F))){const L=q&&U==="left",W=q?O*.45:1,Z=E+(L?-P:P)*W,te=z+j*W;b.font="800 "+(q?24:38)*O+"px Manrope",b.textAlign=L?"right":U??"center",b.strokeStyle="#16252f",b.lineWidth=(q?4:8)*O,b.strokeText(F,Z,te),b.fillStyle="#fff",b.fillText(F,Z,te)}if(!Ge(S??ct,y.x,y.z)){b.restore();return}b.translate(y.x,y.z),b.scale(O,O),b.rotate(y.heading*Pe);const C=b.createRadialGradient(0,0,1,0,0,112);C.addColorStop(0,"#ffdc76a6"),C.addColorStop(1,"#ffdc7600"),b.fillStyle=C,b.beginPath(),b.moveTo(0,0),b.arc(0,0,q?46:112,-2.16,-.98),b.fill(),b.beginPath();const I=q?11:24,B=q?7:17;b.moveTo(0,-I),b.lineTo(B,I*.7),b.lineTo(0,I*.38),b.lineTo(-B,I*.7),b.closePath(),b.fillStyle="#ffcb40",b.strokeStyle="#fff",b.lineWidth=q?2:4,b.shadowColor="#12212b",b.shadowBlur=6,b.fill(),b.stroke(),b.restore()}}const Ct="Non disponibile";function Er(e,t){for(const a of["Microsoft Edge","Google Chrome","Opera","Samsung Internet","Chromium"]){const n=t?.find(i=>i.brand===a);if(n?.version)return a.replace("Google ","").replace("Microsoft ","")+" "+n.version}const o=[["Edge",/Edg(?:A|iOS)?\/([\d.]+)/],["Opera",/OPR\/([\d.]+)/],["Samsung Internet",/SamsungBrowser\/([\d.]+)/],["Firefox",/(?:FxiOS|Firefox)\/([\d.]+)/],["Chrome",/(?:Chrome|CriOS)\/([\d.]+)/],["Safari",/Version\/([\d.]+).*Safari\//]];for(const[a,n]of o){const i=e.match(n)?.[1];if(i)return a+" "+i.replace(/\.0\.0\.0$/,"")}return Ct}async function Ur(e=navigator){const{userAgent:t,userAgentData:o}=e;let a={};try{o&&(a=await o.getHighEntropyValues(["model","platformVersion","fullVersionList"]))}catch{}const n=Er(t,a.fullVersionList),i=t.match(/\b(iPhone|iPad|iPod)\b/)?.[1]||(/Macintosh/.test(t)&&e.maxTouchPoints>1?"iPad":"");if(i){const c=t.match(/OS ([\d_]+)/)?.[1].replaceAll("_",".");return{model:i,system:[i==="iPad"?"iPadOS":"iOS",c].join(" ").trim(),browser:n}}if(o?.platform==="Android"||/Android/.test(t)){const c=t.match(/Android ([\d.]+); ([^;)]+?) Build\//),r=a.model?.trim()||c?.[2]||Ct,l=a.platformVersion?.replace(/\.0\.0$/,"")||c?.[1];return{model:r,system:["Android",l].join(" ").trim(),browser:n}}const s=o?.platform||(/Macintosh/.test(t)?"macOS":t.match(/Windows|Linux/)?.[0])||Ct;return{model:a.model?.trim()||(s==="macOS"?"Mac":s===Ct?Ct:"Computer"),system:s,browser:n}}function jr(e,t,o,a){t.sort((g,w)=>g-w);const n=g=>t[Math.ceil(g*t.length)-1],i=g=>g.toFixed(1).replace(".",","),s=i(n(.95))+" ms",[d,...c]=[...o].sort((g,w)=>w[1]-g[1]).map(([g])=>g),r=document.createElement("dl");function l(g,w){const k=document.createElement("div");k.className="line";const x=document.createElement("dt"),m=document.createElement("dd");return x.textContent=g,m.textContent=w,k.append(x,m),r.append(k),m}l("FPS mediani",i(1e3/n(.5))),l("Tempo per fotogramma · p95",s),l("Fotogrammi oltre 100 ms",String(t.filter(g=>g>100).length)),l(c.length?"Risoluzione più frequente":"Risoluzione",d);const f=l("Dispositivo","…"),h=l("Sistema","…"),p=l("Browser","…");l("Versione","0.0.79"),l("Commit","b5a7a57");const v=document.createElement("p");v.textContent=t.length+" fotogrammi in "+a+" secondi di volo. Il 95% ha richiesto al massimo "+s+".",c.length&&v.append(document.createElement("br"),"Altre risoluzioni · "+c.join(", "));const u=document.createElement("button");u.textContent="Copia risultati",u.setAttribute("aria-live","polite"),u.disabled=!0,e.append(r,v,u),Ur().then(g=>{f.textContent=g.model,h.textContent=g.system,p.textContent=g.browser,u.disabled=!1}),u.onclick=async()=>{const g=[...r.children].map(w=>[...w.children].map(k=>k.textContent).join(" · "));try{await navigator.clipboard.writeText(["Cosenza3d · Prestazioni in volo",...g,v.innerText].join(`
`)),u.textContent="Risultati copiati"}catch{u.textContent="Copia non disponibile"}}}const V=e=>document.getElementById(e),pt=e=>'<svg><use href="#i-'+e+'"/></svg>',$a="Nessun punto libero qui vicino",Nr=e=>Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0");function Ee(e,t){const o=V(e);o.textContent!==t&&(o.textContent=t)}function Or(e){const t=(e%360+360)%360,o=["N","NE","E","SE","S","SO","O","NO"],a=V("compass").getContext("2d");a.clearRect(0,0,720,104),a.textAlign="center",a.font="bold 25px Plex, monospace";for(let n=Math.floor((t-56)/5)*5;n<=t+56;n+=5){const i=360+(n-t)*6.8;a.fillStyle=n%90===0?"#ffda6f":"#fff",n%45===0&&a.fillText(o[(n/45+8)%8],i,27);const s=n%15===0;a.fillRect(i-1,39,s?3:2,s?15:8)}Ee("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const Br=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi in volo","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera o corri","Maiusc"],["Ritorna al punto di partenza","R"],["Passa a piedi o in volo","T"],["Mappa e punti di partenza","M"],["Etichette in volo","L"],["Cambia l’ora del giorno","O ← →"],["Segui o interrompi il percorso","G"],["Pausa","P"]],Pn="<p>Scegli <b>A piedi</b> per scendere a terra. Segui la linea verde sulla mappa o avvia <b>Passeggiata</b> per percorrere Corso Telesio fino al Rendano. Muoviti per riprendere i comandi. Con <b>Vola</b> riparti dal punto in cui sei.</p><p>Se sei a Cosenza, apri la mappa e scegli <b>Localizzami a piedi</b> per partire da dove sei. Il gioco legge la posizione una sola volta. Per allegare una foto, scegli <b>Pausa → Segnala qui</b>.</p>",Vr="<p>Con la leva sinistra ti muovi e, spingendola oltre il bordo, acceleri. Con la destra ruoti e, in volo, sali e scendi.</p><p>In volo la vista si inclina verso il basso quando sali e si rialza quando scendi. Trascina un dito sul paesaggio per correggerla. A piedi inclini lo sguardo con la leva destra.</p>"+Pn+"<p>Tocca la mappa per cambiare partenza o la casa per tornare alla confluenza. Con il sole in alto scegli l’ora del giorno.</p>",Hr="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera.</p>"+Pn+Br.map(([e,t])=>'<div class="line"><span>'+e+"</span><span>"+t.split(" ").map(o=>"<kbd>"+o+"</kbd>").join("")+"</span></div>").join(""),Gr=`
  <p>Circa 17,1 km² da esplorare in volo e a piedi, da Vaglio Lise a Casali e a via degli Stadi. Terreno, altezze e tetti derivano da un rilievo laser del 2009–2014. Colori e finestre di molte case sono verosimili. Alcune botteghe di Corso Telesio sono ricostruite dalle foto. Altre botteghe e gli arredi sono indicativi.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo laser a 1 m del <a href="https://sim.mase.gov.it/pst">Ministero dell’Ambiente e della Sicurezza Energetica</a>, Piano Straordinario di Telerilevamento, riproiettato e ricampionato · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Per i monti intorno, Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p>Colori dei tetti, alberi e auto letti sull’<a href="https://geoportale.agea.gov.it/">ortofoto AGEA 2024</a>, © AGEA · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./crediti.html">Fonti e crediti completi</a> · Three.js · Manrope · IBM Plex Mono</p>`;function Kr(e,t,o,a,n,i){const s=V("panel"),d=V("hud"),c=V("rotate"),r=$r(V("view"),e,()=>s.open||c.open),l=V("reticle"),f=V("map");let h=!0,p=!1,v=!1,u=-1/0,g=-1/0,w="",k=0,x=null;const m=new Map,y=V("view"),S=[...ro,...ut,...vt,...mt,...dt.map(M=>({...M,lift:20}))].map((M,H)=>{const J=document.createElement("button");J.className=H===0?"mark river":"mark",J.innerHTML="<span>"+M.name+"<em></em></span>",J.title="Vai a "+M.name,J.onclick=()=>T("t"in M?M.t:M.pose),V("marks").append(J);const le=new re(M.x,0,M.z);return{button:J,distance:J.querySelector("em"),target:le,lift:M.lift,width:[152,110,239,135,162,251,153,215,120,205,155,185,182,172,150,145,175,145,130][H],river:H===0}});function $(M,H){w=M,k=performance.now()+H}function b(){r.clear(),x=null,k=0,s.open&&s.close(),g=u=-1/0}function T(M=0,H="centro"){a(M,H),b()}function R(M){return e.land(M)?(b(),!0):(s.open||$($a,2400),!1)}function A(M=0,H=!1){T(),R(Ut(M)),H&&e.walker&&(e.walker.guided=M)}function D(){e.walker?A():T()}function N(){const M=e.pose,H=Lt(0);e.walker?T(M):Math.hypot(M.x-H.x,M.z-H.z)<1?A():R({...M,pitch:1})}function q(){if(r.clear(),x=null,e.walker){if(e.walker.guided!==null)e.walker.guided=null;else{const{distance:M,along:H}=so(e.pose.x,e.pose.z);M<.01&&H<Ke-3?e.walker.guided=H:A(M<12&&H<Ke-3?H:0,!0)}return}e.elapsed===null?(T(0,An(e.pose)?"corso":"centro"),e.elapsed=0):e.elapsed=null}function O(){T(),e.elapsed=0,x=[],m.clear(),u=-1/0}function Y(){h=!h,V("pins").setAttribute("aria-pressed",String(h)),V("marks").hidden=!h}const C=V("hour"),I=V("daytime");Object.assign(C,{min:bt.from,max:bt.to,step:bt.step,value:n});function B(){const M=pr(Number(C.value));Ee("clock",M),C.setAttribute("aria-valuetext",M)}B(),C.oninput=()=>{B(),i(Number(C.value))},C.onpointerup=()=>C.blur();function E(M=I.hidden){I.hidden=!M,V("sun").setAttribute("aria-expanded",String(M)),M?C.focus({preventScroll:!0}):C.blur()}const z=V("full"),F=matchMedia("(pointer:coarse)"),P=!document.fullscreenElement&&matchMedia("(display-mode: fullscreen)").matches;z.hidden=!document.fullscreenEnabled||F.matches&&P;function j(M){d.hidden||c.open||s.open||M.touches.length||z.contains(M.target)||U("auto")}F.matches&&!z.hidden&&!document.fullscreenElement&&document.addEventListener("touchend",j);async function U(M="toggle"){if(document.removeEventListener("touchend",j),!z.hidden)try{document.fullscreenElement?M==="toggle"&&await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{M==="toggle"&&$("Schermo intero non disponibile.",3e3)}}function L(){const M=!!document.fullscreenElement,H=M?"Esci dallo schermo intero":"Schermo intero";z.innerHTML=pt(M?"small":"full"),z.setAttribute("aria-label",H),z.title=H+" (F)"}L(),document.addEventListener("fullscreenchange",()=>{L(),k=0});function W(M){r.clear();const H={pause:e.walker?"Passeggiata in pausa":"Volo in pausa",help:"Comandi",map:"Mappa e punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"};Ee("title",H[M]);const J=V("content");V("version").hidden=M!=="pause",s.classList.toggle("atlas",M==="map"),s.classList.toggle("results",M==="results"),J.replaceChildren();let le=J;const G=(he,Se,Q,X="")=>{const ye=document.createElement("button");ye.className="link",ye.innerHTML=pt(he)+Se+"<small>"+X+"</small>",ye.onclick=Q,le.appendChild(ye)};if(M==="pause")G("camera","Segnala qui",()=>location.assign(ui({name:Xt(e.pose,!!e.walker),view:da(e.pose),walking:!!e.walker}))),G("home","Torna alla partenza",D,"R"),G("map","Mappa e punti di partenza",()=>W("map"),"M"),G("keys","Comandi",()=>W("help"),"?"),G("speed","Prova prestazioni",O,et+" s"),G("info","Fonti e crediti",()=>W("info")),G("info","Torna al sito",()=>location.assign("./index.html?sito"));else if(M==="results"&&x?.length)jr(J,x,m,et),G("speed","Ripeti la prova",O);else if(M==="map"){let he=function(de){Le++,Fe.disabled=!1,se.textContent="",we=de,Q.forEach((ae,ue)=>ae.setAttribute("aria-pressed",String(ge===(ue===1))));const xe=de===ct,Ce=xe||de===kt,be=xe||de===yt;We.forEach((ae,ue)=>Se[ue].setAttribute("aria-pressed",String(ae===de))),ye.replaceChildren(),ye.scrollTop=0;const $e=de.width+120,Oe=de.depth+120,Ne=880/Math.max($e,Oe);X.width=Math.round($e*Ne),X.height=Math.round(Oe*Ne),o(X,e.pose,de,ge);const ce=[...be?dt:[],...xe||de===zt?ut:[],...xe||de===It?vt:[],...xe||de===Wt?mt:[]];if(ge){if(Ce){for(const{at:ae,name:ue}of jt)G("walk",ue,()=>A(ae),"↗");G("play","Passeggiata guidata",()=>A(0,!0),Math.round(Ke)+" m")}for(const{pose:ae,walk:ue,name:tt}of ce)G("walk",tt,()=>{T(ae),R(ue)},"↗");return}if(Ce){for(const{t:ae,name:ue}of ro)G("goto",ue,()=>T(ae),"↗");for(const{pose:ae,name:ue}of lo)G("goto",ue,()=>T(ae),"↗");G("goto","Panorama sulla città moderna",()=>T(et),"↗")}for(const{pose:ae,name:ue}of ce)G("goto",ue,()=>T(ae),"↗");be&&G("play","Volo guidato sul Corso",()=>{T(0,"corso"),e.elapsed=0})};J.innerHTML='<div id="locate-status" role="status"></div><div id="areas"><button>Tutta Cosenza</button><button>Centro storico</button><button>Corso Mazzini</button><button>Città 2000 e via degli Stadi</button><button>Torre Alta e Vaglio Lise</button><button>Casali e cimitero</button></div><canvas id="atlas" aria-label="Mappa di Cosenza"></canvas><div id="destinations"><div id="travel"><button>'+pt("drone")+"In volo</button><button>"+pt("walk")+'A piedi</button></div><div id="locations" aria-live="polite"></div></div>';const Se=J.querySelectorAll("#areas button"),Q=J.querySelectorAll("#travel button"),X=V("atlas"),ye=V("locations");le=ye;const We=[ct,kt,yt,zt,It,Wt];let ge=!!e.walker,we=ct;const Fe=V("locate"),se=V("locate-status");let Le=0;Fe.onclick=async()=>{const de=++Le;Fe.disabled=!0,se.textContent="Ricerca della posizione…";const{coords:xe,error:Ce}=await xi();if(de!==Le||!s.open||!se.isConnected)return;if(Fe.disabled=!1,!xe){se.textContent=Ce;return}const be=mi(xe.latitude,xe.longitude);if(!be){se.textContent="La posizione è fuori dall’area esplorabile di Cosenza.";return}if(!R({...be,heading:e.pose.heading,pitch:0})){se.textContent=$a;return}const $e=Math.round(Math.hypot(e.pose.x-be.x,e.pose.z-be.z)),Oe=$e?"Punto libero a "+$e+" m":Xt(e.pose,!0);$(Oe+" · Precisione ±"+Math.ceil(xe.accuracy)+" m",3500)},We.forEach((de,xe)=>{Se[xe].onclick=()=>he(de)}),Q.forEach((de,xe)=>de.onclick=()=>{ge=xe===1,he(we)}),he(we)}else J.innerHTML=M==="help"?F.matches?Vr:Hr:Gr,J.querySelectorAll("a").forEach(he=>{he.target="_blank",he.rel="noopener"});s.open||s.showModal(),s.scrollTop=0}V("pause").onclick=()=>W("pause"),V("help").onclick=()=>W("help"),V("info").onclick=()=>W("info"),V("mini").onclick=()=>W("map"),V("pins").onclick=Y,V("sun").onclick=()=>E(),z.onclick=()=>U(),V("guide").onclick=q,V("walk").onclick=N,V("home").onclick=D,V("close").onclick=V("resume").onclick=()=>s.close(),s.onclick=M=>{M.target===s&&s.close()},s.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",M=>{M.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",M=>{if(!(c.open||M.altKey||M.ctrlKey||M.metaKey||M.repeat)){if(s.open){(M.code==="KeyP"||M.code==="KeyM"||M.key==="?")&&s.close();return}if(M.code==="Escape"&&!I.hidden){M.preventDefault(),E(!1);return}M.code==="KeyO"&&E(),(M.code==="KeyP"||M.code==="Escape")&&(M.preventDefault(),W("pause")),M.key==="?"&&W("help"),M.code==="KeyM"&&W("map"),M.code==="KeyL"&&!e.walker&&Y(),M.code==="KeyR"&&D(),M.code==="KeyT"&&N(),M.code==="KeyG"&&q(),M.code==="KeyF"&&U()}});const Z=new re;function te(M,H){if(d.hidden)return;if(x){if(H>0){x.push(H*1e3);const G=y.width+" × "+y.height;m.set(G,(m.get(G)??0)+1)}e.elapsed===null&&(e.completed&&W("results"),x=null)}const J=e.elapsed!==null||e.walker?.guided!=null;if(p!==J||v!==!!e.walker){p=J,v=!!e.walker,d.classList.toggle("guiding",p),d.classList.toggle("walking",v),Ee("mode",v?p?"Passeggiata":"A piedi":p?"Volo guidato":"Volo libero"),d.querySelector(".brand use").setAttribute("href",v?"#i-walk":"#i-drone");const G=V("walk"),he=v?"Passa in volo":"Passa a piedi";G.innerHTML=pt(v?"drone":"walk")+"<span>"+(v?"Vola":"A piedi")+"</span>",G.title=he+" (T)",G.setAttribute("aria-label",he),Ee("meter-title",v?"Percorsi":"Quota"),V("meter-icon").innerHTML='<use href="#i-'+(v?"walk":"height")+'"/>';const Se=V("right-stick"),Q=v?"Guarda intorno":"Quota e rotazione";Se.querySelector("span").textContent=Q,Se.setAttribute("aria-label","Leva · "+Q),V("resume").innerHTML=pt("play")+(v?"Riprendi la passeggiata":"Riprendi il volo"),V("guide").innerHTML=pt(p?"stop":"play")+"<span>"+(p?"Interrompi":v?"Passeggiata":"Volo guidato")+"</span>",V("route").hidden=!p,V("progress").max=v?Ke:et,g=u=-1/0}const le=e.pose;if(!v){const G=(1+Math.tan(le.pitch*Pe)*t.projectionMatrix.elements[5])*50;l.hidden=G<=0||G>=100,l.hidden||(l.style.top=G+"%")}if(h){const G=[];for(const{button:he,target:Se,lift:Q,distance:X,width:ye,river:We}of S){if(v){he.hidden=!0;continue}Se.y=e.floor(Se.x,Se.z)+Q,Z.copy(Se).project(t);const ge=(Z.x+1)*innerWidth/2,we=(1-Z.y)*innerHeight/2,Fe=t.position.distanceTo(Se),se=ye*(innerWidth<740?.44:.51);if(he.hidden=Z.z>=1||Z.z<=-1||ge<se+8||ge>innerWidth-se-8||we<(innerWidth<620?180:125)||we>innerHeight-(We?140:100)||Fe<(We?45:109)||Fe>1500||p&&we<210&&Math.abs(ge-innerWidth/2)<185||G.some(([de,xe,Ce])=>Math.abs(ge-de)<Ce+se+10&&Math.abs(we-xe)<47),he.hidden)continue;G.push([ge,we,se]),he.style.left=ge.toFixed(1)+"px",he.style.top=we.toFixed(1)+"px";const Le=Math.round(Fe)+" m";X.textContent!==Le&&(X.textContent=Le)}}if(!(M-u<40)){if(u=M,Ee("height",String(Math.round(e.walker?.distance??le.y-e.floor(le.x,le.z)))),Ee("speed",String(Math.round(e.speed*3.6))),Ee("notice",M<k?w:e.warning),Or(le.heading),e.walker?.guided!=null){const G=e.walker.guided;Ee("leg",G<140?"Lungo il Busento":G<445?"Corso Telesio":G<512?"Piazza Duomo":"Verso il Rendano"),Ee("timer",Math.round(G)+" / "+Math.round(Ke)+" m"),V("progress").value=G}else if(e.elapsed!==null){const G=e.elapsed;Ee("leg",x?"Prova prestazioni":e.route==="corso"?Xt(le):G<16?"Crati e Busento":G<46?"Verso il Duomo":G<75?"Salita al Castello":"Panorama sulla valle"),Ee("timer",Nr(G)+" / 1:30"),V("progress").value=G}M-g<95||(g=M,Ee("location",Xt(le,v)),o(f,le,void 0,v))}}function ee(M){const H=V("update");H.textContent="Nuova versione "+M+" · Aggiorna",H.hidden=!1,H.onclick=()=>{const J=new URL(location.href),{searchParams:le}=J;for(const G of["t","tour","corso","luogo","piedi"])le.delete(G);le.set("view",da(e.pose).join(",")),e.walker&&le.set("piedi","1"),qn(M,J)}}return{update:te,input:r,offerUpdate:ee,say:$,paused:()=>s.open}}async function Tn(e,t={}){const o=await fetch(e);if(!o.ok)throw new Error("Dati mancanti · "+e);return createImageBitmap(await o.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...t})}function Fn(e,t){return(typeof document>"u"?new OffscreenCanvas(e,t):Object.assign(document.createElement("canvas"),{width:e,height:t})).getContext("2d",{willReadFrequently:!0})}const Ue=4;function Yr(e,t=.012){const o=e%Ue,a=Math.floor(e/Ue),n=1/Ue;return[(o+t)*n,1-(a+1-t)*n,(o+1-t)*n,1-(a+t)*n]}const Ln=128;function Xr(e,t,o){let a=new Uint8Array(t*o);for(let n=0;n<a.length;n++)a[n]=e[n*4+3]>=Ln?1:0;for(let n=0;n<5;n++){const i=a.slice(),s=e.slice();for(let d=0;d<o;d++)for(let c=0;c<t;c++){const r=d*t+c;if(a[r])continue;let l=0,f=0,h=0,p=0;for(let v=-1;v<=1;v++){const u=d+v;if(!(u<0||u>=o))for(let g=-1;g<=1;g++){const w=c+g;if(w<0||w>=t)continue;const k=u*t+w;a[k]&&(l+=s[k*4],f+=s[k*4+1],h+=s[k*4+2],p++)}}p&&(e[r*4]=l/p,e[r*4+1]=f/p,e[r*4+2]=h/p,i[r]=1)}a=i}}function Ra(e,t){const o=Ln/t;let a=0;for(let n=0;n<e.length;n++)e[n]>=o&&a++;return a/e.length}function Qr(e,t,o){const a=[{data:new Uint8Array(e.buffer.slice(0)),width:t,height:o}],n=t/Ue,i=[];for(let s=0;s<Ue*Ue;s++){const d=new Uint8Array(n*n);for(let c=0;c<n;c++)for(let r=0;r<n;r++)d[c*n+r]=e[((Math.floor(s/Ue)*n+c)*t+s%Ue*n+r)*4+3];i.push(Ra(d,1))}for(let s=t,d=o,c=1;s>1||d>1;c++){const r=a[c-1],l=Math.max(1,s>>1),f=Math.max(1,d>>1),h=new Uint8Array(l*f*4);for(let v=0;v<f;v++)for(let u=0;u<l;u++){let g=0,w=0,k=0,x=0;for(let y=0;y<4;y++){const S=Math.min(s-1,u*2+(y&1)),$=Math.min(d-1,v*2+(y>>1)),b=($*s+S)*4,T=r.data[b+3];g+=r.data[b]*T,w+=r.data[b+1]*T,k+=r.data[b+2]*T,x+=T}const m=(v*l+u)*4;x>0&&(h[m]=g/x,h[m+1]=w/x,h[m+2]=k/x),h[m+3]=x/4}const p=l/Ue;if(p>=1)for(let v=0;v<Ue*Ue;v++){const u=v%Ue*p,g=Math.floor(v/Ue)*p,w=new Uint8Array(p*p);for(let m=0;m<p;m++)for(let y=0;y<p;y++)w[m*p+y]=h[((g+m)*l+u+y)*4+3];let k=.25,x=8;for(let m=0;m<14;m++){const y=(k+x)/2;Ra(w,y)<i[v]?k=y:x=y}for(let m=0;m<p;m++)for(let y=0;y<p;y++){const S=((g+m)*l+u+y)*4+3;h[S]=Math.min(255,h[S]*x)}}a.push({data:h,width:l,height:f}),s=l,d=f}return a}async function Ea(e,t){const o=await Tn(e,t?{resizeWidth:512,resizeHeight:512,resizeQuality:"high"}:{}),{width:a,height:n}=o,i=Fn(a,n);i.drawImage(o,0,0),o.close();const{data:s}=i.getImageData(0,0,a,n);Xr(s,a,n);const d=new Uint8ClampedArray(s.length);for(let c=0;c<n;c++)d.set(s.subarray(c*a*4,(c+1)*a*4),(n-1-c)*a*4);return Qr(d,a,n)}function Ua(e){const{data:t,width:o,height:a}=e[0],n=new po(t,o,a,ea);return n.mipmaps=e,n.generateMipmaps=!1,n.minFilter=ri,n.magFilter=en,n.anisotropy=4,n.needsUpdate=!0,n}let qt,Zr=0;const At=new Map;function Jr(){if(typeof OffscreenCanvas!="function"||!new OffscreenCanvas(1,1).getContext("2d"))return null;const e=new Worker(new URL(""+new URL("officina.worker-BUUPdCcg.js",import.meta.url).href,import.meta.url),{type:"module"});return e.onerror=()=>{qt=null;for(const{here:t}of At.values())t();At.clear()},e.onmessage=({data:{id:t,output:o,error:a}})=>{const n=At.get(t);At.delete(t),a?n?.here():n?.resolve(o)},e}function Qt(e,t,...o){return qt===void 0&&(qt=Jr()),qt?new Promise((a,n)=>{const i=++Zr;At.set(i,{resolve:s=>a(s),here:()=>{new Promise(s=>s(t(...o))).then(a,n)}}),qt.postMessage({id:i,task:e,input:o})}):Promise.resolve(t(...o))}const el=[1,.85,.7,.6],tl={steps:el,target:1e3/30,slow:1e3/30*1.2,warmup:6e3,settle:700,pause:1500,frames:40,window:1500,gain:.08,raiseAfter:12e3,probation:2e4,backoff:3,lock:6e4,longest:6e5},ja=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))];function ol(e={}){const t={...tl,...e},o=t.steps.length-1;let a=0,n=0,i=t.warmup,s=[],d=0,c=null,r=0,l=0,f=0,h=null;function p(w){a=w,s=[],d=0,i=n+t.settle,c=null}const v=()=>Math.min(t.longest,t.raiseAfter*t.backoff**r);function u(w){const k=w.slice().sort((y,S)=>y-S),x=ja(k,.5),m=x<=t.slow&&ja(k,.75)<=1.3*x;if(h?.kind==="lower"){const{from:y,before:S}=h;if(h=null,x>S*(1-t.gain))return l++,f=n+Math.min(t.longest,t.lock*2**(l-1)),p(y)}if(x>t.slow){if(h?.kind==="raise"){r++;const{from:y}=h;return h=null,p(y)}if(n>=f&&a<o)return r++,h={kind:"lower",from:a,before:x,until:0},p(Math.min(o,a+(x>2*t.target?2:1)));c=null;return}if(h?.kind==="raise"){if(x>1.25*h.before){r++;const{from:y}=h;return h=null,p(y)}n>=h.until&&(h=null,r=Math.max(0,r-1));return}if(!m){c=null;return}c??=n,a>0&&n-c>=v()&&(h={kind:"raise",from:a,before:x,until:n+t.probation},p(a-1))}function g(){s=[],d=0,i=Math.max(i,n+t.pause)}return{frame(w){if(!(w>0)||w>250)return g(),t.steps[a];if(n+=w,n<i)return t.steps[a];if(s.push(w),d+=w,s.length>=t.frames||d>=t.window&&s.length>=10){const k=s;s=[],d=0,u(k)}return t.steps[a]},interrupt:g,get scale(){return t.steps[a]},get level(){return a}}}const al=["ignoto","asfalto","lastre","cemento","ghiaia","terra","erba","incolto"],st={step:2,west:pe.x-pe.width/2,north:pe.z-pe.depth/2,columns:Math.ceil(pe.width/2),rows:Math.ceil(pe.depth/2)},ve={lawn:0,dry:1,green:2,rosette:3,flower:4,stalks:5},rt=8,xt=10,qo=e=>al[e&7]??"ignoto",nl=e=>(e&8)!==0;function il(e){const t=new Uint8Array(Math.ceil(st.columns*st.rows/2));for(let o=0;o<2*t.length;o++){const a=e[o]??0,n=a>>3&15;t[o>>1]|=(a&7|(n>=5&&n<=8?8:0))<<(o&1)*4}return t}function sl(e){const{columns:t,rows:o,step:a,west:n,north:i}=st;return{read:(s,d)=>{const c=Math.floor((s-n)/a),r=Math.floor((d-i)/a);if(c<0||r<0||c>=t||r>=o)return 0;const l=c+t*r;return e[l>>1]>>(l&1)*4&15}}}async function rl(e){const t=await Tn(e),{columns:o,rows:a}=st,n=256;if(t.width!==o||t.height!==a)throw new Error("suolo.webp non ha le dimensioni attese");const i=Fn(o,n),s=new Uint8Array(o*a);for(let d=0;d<a;d+=n){const c=Math.min(n,a-d);i.clearRect(0,0,o,n),i.drawImage(t,0,d,o,c,0,0,o,c);const{data:r}=i.getImageData(0,0,o,c);for(let l=0;l<o*c;l++)s[d*o+l]=r[4*l]}return t.close(),il(s)}function ll({offsets:e,segments:t}){const o=xn.indexOf("mancini");return(a,n,i)=>{const s=Math.floor((a-wn)/Et),d=Math.floor((n-bn)/Et);if(s<0||s>=No||d<0||d>=kn)return!1;const c=d*No+s;for(let r=e[c];r<e[c+1];r++){const l=e[r]*4,f=t[l+4],h=t[l+5];if(!f||t[l+6]<0)continue;const p=a-t[l],v=n-t[l+1],u=t[l+2],g=t[l+3],w=oe(p*u+v*g,0,f),k=(t[l+6]&(1<<Uo)-1)===o&&u*v>g*p?yn:0;if((p-u*w)**2+(v-g*w)**2<(h+Math.max(i,k))**2)return!0}return!1}}const Ao=new Set(["asfalto","lastre","cemento","ignoto"]),cl=[{tile:0,variants:4,aspect:2.2},{tile:4,variants:4,aspect:.85},{tile:8,variants:2,aspect:.85},{tile:10,variants:2,aspect:1.7},{tile:12,variants:2,aspect:.75},{tile:14,variants:2,aspect:.7}],Qe=[1,1,.95],dl=[2.1,1.45,.6],fl=[2.3,1.6,.9],hl={erba:[[ve.lawn,.85,.045,.09,Qe],[ve.green,.04,.12,.22,Qe],[ve.dry,.03,.2,.35,[1.3,1.1,.8]],[ve.rosette,.03,.05,.09,Qe],[ve.flower,.03,.1,.18,Qe]],incolto:[[ve.dry,.4,.22,.45,[1,1,1]],[ve.lawn,.25,.05,.09,dl],[ve.green,.08,.12,.25,[1.4,1.15,.7]],[ve.rosette,.1,.05,.1,Qe],[ve.stalks,.08,.15,.3,[1,1,1]],[ve.flower,.04,.1,.18,Qe]],terra:[[ve.stalks,.12,.12,.28,[1,1,1]],[ve.rosette,.1,.04,.08,[1.5,1.2,.8]],[ve.lawn,.08,.04,.07,fl]],ghiaia:[[ve.rosette,.06,.04,.08,[1.4,1.15,.8]],[ve.stalks,.03,.1,.2,[1,1,1]]]},pl=[[ve.dry,.4,.18,.35,[1,1,1]],[ve.stalks,.2,.12,.25,[1,1,1]],[ve.rosette,.2,.06,.12,Qe],[ve.green,.1,.12,.2,[1.3,1.1,.75]]],ul=[[ve.rosette,.45,.08,.14,Qe],[ve.green,.3,.15,.3,Qe],[ve.dry,.25,.2,.4,[1.2,1.1,.8]]];function vl(e,t,o,a,n,i=()=>!1){const s=oo(Math.imul(e+4096,73856093)^Math.imul(t+4096,19349663)),d=[],c=(f,h,[p,,v,u,g],w)=>{d.push(f,a(f,h)-.01,h,p,v+(u-v)*s(),s(),s(),g[0]*w,g[1]*w,g[2]*w)},r=(f,h)=>{let p=0;for(const v of f)if(p+=v[1],h<p)return v},l=n*2;for(let f=0;f<rt;f+=l)for(let h=0;h<rt;h+=l){const p=e*rt+f+l/2,v=t*rt+h+l/2,u=o.read(p,v),g=qo(u);if(Ao.has(g)||i(p,v))continue;const w=[[1,1],[-1,1],[1,-1],[-1,-1]].some(([x,m])=>Ao.has(qo(o.read(p+x*.8,v+m*.8))));if(w&&[[1,1],[-1,1],[1,-1],[-1,-1]].some(([x,m])=>i(p+x*.6,v+m*.6)))continue;const k=nl(u)?ul:w?pl:hl[g];if(k)for(let x=0;x<2;x++)for(let m=0;m<2;m++){const y=p+(x-.5)*n+(s()-.5)*n*.9,S=v+(m-.5)*n+(s()-.5)*n*.9,$=r(k,s());$&&!Ao.has(qo(o.read(y,S)))&&!i(y,S)?c(y,S,$,.8+s()*.4):(s(),s(),s(),s())}}return d}function ml(){const e=[],t=[],o=[];for(let n=0;n<2;n++){const i=e.length/2;for(const[s,d]of[[0,0],[1,0],[1,1],[0,1]])e.push(s,d),t.push(n);o.push(i,i+1,i+2,i,i+2,i+3)}const a=new uo;return a.setAttribute("position",new Ie(new Float32Array(e.length/2*3),3)),a.setAttribute("corner",new Ie(e,2)),a.setAttribute("plane",new Ie(t,1)),a.setIndex(o),a}const gl=`const vec4 cards[6]=vec4[6](${cl.map(e=>`vec4(${e.tile}.,${e.variants}.,${e.aspect},0.)`).join(",")});`,xl=`
attribute vec3 offset;
attribute vec4 info;
attribute vec3 tone;
attribute vec2 corner;
attribute float plane;
uniform float seconds;
varying vec2 vCard;
varying vec3 vTone;
${gl}
`,yl=`
  int kind=int(info.x+.5);
  vec4 card=cards[kind];
  float phase=info.w;
  float fade=1.-smoothstep(RANGE-8.,RANGE,length(offset.xz-cameraPosition.xz));
  float patchSize=.5+.24*sin(offset.x*1.72+offset.z*1.18)+.26*sin(offset.z*2.83-offset.x*.93);
  float h=info.y*fade*mix(.4,1.22,patchSize), w=h*card.z*mix(.86,1.42,fract(phase*23.));
  float a=info.z*6.2831853+plane*1.5708+phase*.5;
  vec2 across=vec2(cos(a),sin(a));
  // Each tuft leans its own way, the tall ones more; the tip sways.
  float lean=(fract(phase*91.7)-.5)*(kind==1||kind==5?.7:.35);
  float t=seconds*1.5+phase*40.+(offset.x+offset.z)*.35;
  float sway=(sin(t)+.4*sin(t*2.7+1.))*(kind==1||kind==5?.1:.05)*corner.y*corner.y;
  vec2 flat2=across*((corner.x-.5)*w+(lean+sway)*h*corner.y);
  vec3 transformed=vec3(flat2.x,corner.y*h,flat2.y)+offset;
  float tile=card.x+floor(fract(phase*7.31)*card.y);
  float col=tile-floor(tile/4.)*4., row=floor(tile/4.);
  vCard=vec2((col+.02+corner.x*.96)*.25,1.-(row+1.-.02-corner.y*.96)*.25);
  vTone=mix(tone,vec3(1.85,1.4,1.),.65-.58*patchSize)*(1.-.33*corner.y*step(.5,info.x));
`;function wl(e,t,o,a,n,i){const s=a?12:22,d=a?.4:.3,c=s+4,r=a?3200:22e3,l=new Map,f=ml(),h=new sn(new Float32Array(r*xt),xt);h.setUsage(rn),f.setAttribute("offset",new Ze(h,3,0)),f.setAttribute("info",new Ze(h,4,3)),f.setAttribute("tone",new Ze(h,3,7)),f.instanceCount=0;const p=new Ko({side:Io,alphaTest:.5});p.alphaToCoverage=!a,Object.assign(p,{defines:{RANGE:s.toFixed(1)}});const v={value:null};p.onBeforeCompile=b=>{b.uniforms.seconds=ne("secondi"),b.uniforms.grassMap=v,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
`+xl).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",yl),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D grassMap;
      varying vec2 vCard;
      varying vec3 vTone;`).replace("#include <color_fragment>",`
      vec4 strand=texture2D(grassMap,vCard);
      diffuseColor=vec4(pow(strand.rgb,vec3(2.2))*vTone,strand.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)},p.customProgramCacheKey=()=>"erba"+(a?"m":"c");const u=new Mt(f,p);u.frustumCulled=!1,u.receiveShadow=!0,u.visible=!1,u.name="Erba",e.add(u);let g,w=1/0,k=1/0,x=!1;const m=new re;function y(b){if(!g||!v.value||(b.getWorldPosition(m),!x&&Math.hypot(m.x-w,m.z-k)<2))return;const T=Math.floor((m.x-c)/rt),R=Math.floor((m.x+c)/rt),A=Math.floor((m.z-c)/rt),D=Math.floor((m.z+c)/rt),N=h.array;let q=0;const O=performance.now();x=!1;for(let Y=A;Y<=D;Y++)for(let C=T;C<=R;C++){const I=C+4096+(Y+4096)*8192;let B=l.get(I);if(!B){if(performance.now()-O>1.5){x=!0;continue}B=Float32Array.from(vl(C,Y,g,t,d,o)),l.set(I,B)}for(let E=0;E<B.length&&q<r;E+=xt){const z=B[E]-m.x,F=B[E+2]-m.z;z*z+F*F>c*c||(N.set(B.subarray(E,E+xt),q*xt),q++)}}if(l.size>500)for(const Y of[...l.keys()].slice(0,l.size-350))l.delete(Y);f.instanceCount=q,u.visible=q>0,h.clearUpdateRanges(),h.addUpdateRange(0,Math.max(1,q)*xt),h.needsUpdate=!0,x||(w=m.x,k=m.z)}const S=Promise.all([n,i]).then(([b,T])=>{g=b,v.value=T},b=>console.warn("Erba · manca un dato",b)),$=e.onBeforeRender;return e.onBeforeRender=function(...b){$.apply(this,b),b[0].shadowMap.needsUpdate||y(b[2])},S}const Me=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],it=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],me=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Po=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],co=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],bl=e=>Math.hypot(e[0],e[1],e[2]),Ae=e=>{const t=bl(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},fo=(e,t,o)=>e+(t-e)*o,Na=[[10,4],[12,4.4],[10,1.3],[5,2.4],[15,2],[9,3.8],[1.4,.8],[3,.8]],Re=(e,t,o,a=1)=>({c:e,r:t,n:o,shade:a});function _n(e,t=.5){for(;;){const o=e()*2-1,a=e()*Math.PI*2,n=Math.sqrt(1-o*o);if(!(o<-.35&&e()<t))return[Math.cos(a)*n,o,Math.sin(a)*n]}}function kl(e,t){const o=(n,i)=>Array.from({length:n},(s,d)=>i+d*Math.PI*2/n+(t()-.5)*.5),a=(n,i,s,d,c,r,l=0)=>{const f=[Math.cos(i)*s,n[1]+d,Math.sin(i)*s];n=[n[0],n[1]-.25,n[2]];const h=[f[0]*.3,n[1]+d*.8+l,f[2]*.3];return{path:[n,h,f],r0:c,r1:r}};if(e===0){const n=o(5,t()*6),i=[],s=[];return n.forEach((d,c)=>{const r=1.8+t()*.8,l=2.7+t()*1.2;i.push(a([0,2+c*.14,0],d,r,l,.13,.04)),s.push(Re([Math.cos(d)*(r+.2),2+c*.14+l+.2,Math.sin(d)*(r+.2)],[2.1,1.7,2.1],32,.85+t()*.3))}),i.push({path:[[0,2.3,0],[.05,5.4,0],[0,7.6,.05]],r0:.15,r1:.05}),s.push(Re([0,8.1,0],[2.2,1.9,2.2],36,1.1)),{trunk:{r:.25,top:2.6,taper:.5,flare:.55,wobble:.1},limbs:i,lobes:s,cards:{tiles:[0,1,0,1,2,3],size:[.8,1.5],mode:"out",roll:3.1},dense:1.7}}if(e===1){const n=o(6,t()*6),i=[],s=[];return n.forEach((d,c)=>{const r=2.4+t()*.9,l=9.7+t()*.8;i.push(a([0,7.6+c*.1,0],d,r,l-7.6,.12,.05,.6)),s.push(Re([Math.cos(d)*(r+.2),l+.1,Math.sin(d)*(r+.2)],[2,.75,2],22,.9+t()*.2))}),s.push(Re([0,11.1,0],[2.6,.8,2.6],26,1.1)),i.push({path:[[0,7.6,0],[0,9.4,0],[0,11,0]],r0:.15,r1:.06}),{trunk:{r:.3,top:8,taper:.48,flare:.5,wobble:.5},limbs:i,lobes:s,cards:{tiles:[8,9],size:[1.5,2.1],mode:"flat",roll:1.4},dense:1.4}}if(e===2){const n=[];for(let i=0;i<8;i++){const s=1.3+i*1.05,d=s/10,c=Math.pow(1-d,.62)*(.55+.45*Math.min(1,d/.35)),r=Math.max(.22,1.05*c);n.push(Re([(t()-.5)*.1,s,(t()-.5)*.1],[r,.95,r],i===7?14:26,.9+t()*.2))}return{trunk:{r:.1,top:1.4,taper:.7,flare:.3,wobble:.02},limbs:[],lobes:n,cards:{tiles:[10,11],size:[.55,.85],mode:"up",roll:.25},core:{c:[0,5.4,0],r:[.7,4.4,.7]},dense:1.9,inner:.3}}if(e===3){const n=o(3,t()*6),i=[],s=[];return n.forEach((d,c)=>{const r=1.1+t()*.6,l=1.7+t()*.7;i.push(a([0,1.5,0],d,r,l,.1,.035,.1)),s.push(Re([Math.cos(d)*(r+.15),1.5+l+.2,Math.sin(d)*(r+.15)],[1.35,.95,1.35],28,.9+t()*.2))}),s.push(Re([0,3.9,0],[1.3,.9,1.3],24,1.1)),i.push({path:[[0,1.25,0],[.1,2.9,0],[0,3.7,0]],r0:.1,r1:.04}),{trunk:{r:.22,top:1.5,taper:.5,flare:.5,wobble:.05,twist:.7},limbs:i,lobes:s,cards:{tiles:[6,7],size:[.8,1.3],mode:"out",roll:3.1},dense:2}}if(e===4){const n=[];for(let i=0;i<8;i++){const s=3+i*1.5,d=s/15,c=Math.pow(1-d,.42)*(.62+.38*Math.min(1,d/.3)),r=Math.max(.3,1.6*c);n.push(Re([(t()-.5)*.3,s,(t()-.5)*.3],[r,1.4,r],i===7?16:22,.9+t()*.2))}return{trunk:{r:.24,top:4,taper:.6,flare:.5,wobble:.08},limbs:[],lobes:n,cards:{tiles:[13],size:[.8,1.2],mode:"up",roll:.5},core:{c:[0,8,0],r:[.65,5.3,.65]},dense:1.6}}if(e===5){const n=o(5,t()*6),i=[],s=[];return n.forEach(d=>{const c=2+t()*.8,r=1.7+t()*.8;i.push(a([0,2.2,0],d,c,r,.14,.05,.4)),s.push(Re([Math.cos(d)*(c+.4),2.2+r+.4,Math.sin(d)*(c+.4)],[1.6,1.7,1.6],26,.9+t()*.2))}),s.push(Re([0,6.3,0],[1.8,1.5,1.8],24,1.1)),i.push({path:[[0,2.3,0],[0,4.2,0],[0,5.7,0]],r0:.15,r1:.05}),{trunk:{r:.3,top:2.6,taper:.5,flare:.6,wobble:.2},limbs:i,lobes:s,cards:{tiles:[14],size:[1.5,2],mode:"down",roll:.3}}}if(e===6){const n=[],i=[];return o(4,t()*6).forEach(s=>{n.push({path:[[0,0,0],[Math.cos(s)*.2,.35,Math.sin(s)*.2],[Math.cos(s)*.4,.7,Math.sin(s)*.4]],r0:.025,r1:.01}),i.push(Re([Math.cos(s)*.42,.72,Math.sin(s)*.42],[.55,.45,.55],11,.85+t()*.3))}),i.push(Re([0,.9,0],[.6,.45,.6],10,1.1)),{limbs:n,lobes:i,cards:{tiles:[12,1,12,4],size:[.5,.75],mode:"out",roll:3.1}}}return{limbs:[],lobes:[Re([0,1.2,0],[.45,1.3,.45],16)],cards:{tiles:[15],size:[.8,1.2],mode:"up",roll:.3}}}class zl{position=[];normal=[];uv=[];anchor=[];aux=[];part=[];index=[];vertex(t,o,a,n,i,s){return this.position.push(...t),this.normal.push(...o),this.uv.push(...a),this.anchor.push(...n),this.aux.push(...i),this.part.push(s),this.position.length/3-1}get size(){return this.position.length/3}}function To(e,t,o,a,n){const i=e.size,s=[];t.forEach((r,l)=>{const f=Ae(it(t[Math.min(t.length-1,l+1)],t[Math.max(0,l-1)])),h=Math.abs(f[2])>.95?[1,0,0]:[0,0,1],p=Ae(co(f,h));s.push([p,co(f,p)])}),t.forEach((r,l)=>{const[f,h]=s[l];for(let p=0;p<a;p++){const v=p/a*Math.PI*2,u=Me(me(f,Math.cos(v)),me(h,Math.sin(v)));e.vertex(Me(r,me(u,o[l])),u,[p/a,l/(t.length-1)],r,[n?1:0,0,0],0)}});for(let r=0;r<t.length-1;r++)for(let l=0;l<a;l++){const f=(l+1)%a,h=i+r*a+l,p=i+r*a+f,v=i+(r+1)*a+l,u=i+(r+1)*a+f;e.index.push(h,v,p,p,v,u)}const d=t[t.length-1],c=e.vertex(Me(d,me(Ae(it(d,t[t.length-2])),o[o.length-1]*.8)),Ae(it(d,t[t.length-2])),[0,1],d,[n?1:0,0,0],0);for(let r=0;r<a;r++)e.index.push(i+(t.length-1)*a+r,c,i+(t.length-1)*a+(r+1)%a)}function Oa(e,t,o,a,n,i=!1){const{pos:s,faces:d}=Dn(a),c=e.size;for(const r of s){const l=Ae(r),f=1+(n()-.5)*.25,h=Me(t,[l[0]*o[0]*f,l[1]*o[1]*f,l[2]*o[2]*f]);e.vertex(h,l,[0,0],h,[0,0,i?1:0],1)}for(const r of d)e.index.push(r[0]+c,r[1]+c,r[2]+c)}function Ml(e,t,o,a,n,i,s){const{tiles:d,size:c,mode:r,roll:l}=t.cards;for(let f=0;f<a;f++){const h=_n(n,r==="flat"?.9:.5),p=n()<(t.inner??.22)?.3+.45*n():.8+.3*Math.sqrt(n()),v=Me(o.c,[h[0]*o.r[0]*p,h[1]*o.r[1]*p,h[2]*o.r[2]*p]),u=Ae(Me(h,[(n()-.5)*1.4,(n()-.5)*1.4,(n()-.5)*1.4]));let g,w;if(r==="flat"){g=Ae([(n()-.5)*.5,1,(n()-.5)*.5]);const F=Math.atan2(h[2],h[0])+(n()-.5)*2;w=Ae(it([Math.cos(F),.15,Math.sin(F)],me(g,Po([Math.cos(F),.15,Math.sin(F)],g))))}else if(r==="up"||r==="down")g=Ae([u[0],u[1]*.3,u[2]]),w=Ae(it([0,1,0],me(g,Po([0,1,0],g)))),r==="up"&&(w=Ae([w[0]+(n()-.5)*.5,w[1],w[2]+(n()-.5)*.5]));else{g=u;const F=[0,1,0],P=Math.abs(g[1])>.95?[1,0,0]:F;w=Ae(it(P,me(g,Po(P,g))))}const k=Ae(co(w,g)),x=(n()*2-1)*l,m=Math.cos(x),y=Math.sin(x),S=Me(me(k,m),me(w,y)),$=it(me(w,m),me(k,y)),b=co(S,$),T=Ae(Me(Me(me(h,.5),me(Ae(it(v,i)),.4)),[0,.3,0])),R=fo(c[0],c[1],n())*.5,A=R*1.04,D=[Math.max(0,Math.min(1,(p-.3)/.8)),n(),o.shade],N=d[Math.floor(n()*d.length)],[q,O,Y,C]=Yr(N),I=Me(v,me($,A*.2)),B=e.size,E=(n()-.5)*.7*A,z=s?[-1,0,1]:[-1,1];for(const F of z){const P=s?E*(1-F*F)+E*.5*Math.max(0,F):0,j=fo(O,C,(F+1)/2);for(const U of[-1,1])e.vertex(Me(Me(Me(I,me(S,U*R)),me($,F*A)),me(b,P)),T,[U<0?q:Y,j],I,D,2)}for(let F=0;F<z.length-1;F++){const P=B+2*F;e.index.push(P,P+1,P+3,P,P+3,P+2)}}}function Dn(e){const t=(1+Math.sqrt(5))/2,o=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let n=0;n<e;n++){const i=new Map,s=[],d=(c,r)=>{const l=c<r?c+"_"+r:r+"_"+c;return i.has(l)||(i.set(l,o.length),o.push(o[c].map((f,h)=>(f+o[r][h])/2))),i.get(l)};for(const[c,r,l]of a){const f=d(c,r),h=d(r,l),p=d(l,c);s.push([c,f,p],[r,h,f],[l,p,h],[f,h,p])}a=s}return{pos:o,faces:a}}function Sl(e,t,o=0){const a=oo(5171+97*e+o),n=kl(e,a),i=new zl,s=t<1?4:6;if(n.trunk){const{r:l,top:f,taper:h,flare:p,wobble:v,twist:u=0}=n.trunk,g=t<1?[0,.1,.4,1]:[0,.05,.15,.35,.65,1],w=[],k=[],x=a()*6.28;for(const m of g){const y=v*m*m,S=x+m*u*Math.PI;w.push([Math.cos(S)*y,m*f,Math.sin(S)*y]),k.push(l*fo(1,1-h,m)*(1+p*Math.pow(Math.max(0,1-m*7),2)))}w[0]=[w[0][0],-.15,w[0][2]],To(i,w,k,s+3,!1)}for(const{path:l,r0:f,r1:h}of n.limbs){const[p,v,u]=l,g=t<1?3:5,w=[],k=[];for(let x=0;x<g;x++){const m=x/(g-1),y=1-m;w.push(Me(Me(me(p,y*y),me(v,2*y*m)),me(u,m*m))),k.push(fo(f,h,m))}To(i,w,k,t<1?4:6,!0)}const d=n.lobes.reduce((l,f)=>Me(l,me(f.c,1/n.lobes.length)),[0,0,0]);if(t>=1&&e!==2&&e!==4)for(const l of n.lobes)for(let f=0;f<2;f++){const h=_n(a,.8),p=Me(l.c,me([h[0]*l.r[0],h[1]*l.r[1],h[2]*l.r[2]],-.15)),v=Me(l.c,[h[0]*l.r[0]*.5,h[1]*l.r[1]*.5,h[2]*l.r[2]*.5]);To(i,[p,v],[.03,.012],3,!0)}if(n.core)Oa(i,n.core.c,n.core.r,t<1?0:1,a);else if(e!==7){const l=[0,1,2].map(h=>Math.min(...n.lobes.map(p=>p.c[h]-p.r[h]))),f=[0,1,2].map(h=>Math.max(...n.lobes.map(p=>p.c[h]+p.r[h])));Oa(i,[0,1,2].map(h=>(l[h]+f[h])/2),[0,1,2].map(h=>.5*(f[h]-l[h])*.62),t<1?0:1,a,!0)}const c=n.lobes.reduce((l,f)=>l+f.n,0),r=Math.round(c*t*(n.dense??1.6));for(const l of n.lobes)Ml(i,n,l,Math.max(3,Math.round(l.n*r/c)),a,d,t>=1);return i}const Ve={broadleaf:0,pine:1,cypress:2,olive:3,poplar:4,willow:5,shrub:6},qe=10,ho=qe+2,Bo=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,Cl=[0,2,8,9,10,11,6,7,13,13,14,14,12,1,15,15],In=`
const int kindTiles[16]=int[16](${Cl.join(",")});
vec2 tileUv(float kind, float slot, vec2 local) {
  int tile=kindTiles[int(kind+.5)*2+(slot>.5?1:0)];
  float col=float(tile-tile/4*4), row=float(tile/4);
  return vec2((col+.012+local.x*.976)*.25,1.-(row+1.-.012-local.y*.976)*.25);
}
`,ql=`
attribute vec3 offset;
attribute vec4 shape;
attribute vec3 tint;
attribute float part;
attribute vec3 aux;
attribute vec2 foliageUv;
uniform float seconds;
varying vec4 vTree;
varying vec3 vLocal;
varying vec3 vTint;
varying vec3 vAux;
varying vec2 vMaskUv;
${Bo}${In}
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
  if (part>1.5 && k==7) { vert=0.; return vec3(0.,H*.6,0.); }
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
#ifdef NEAR
attribute vec3 anchor;
// The template is in metres of a reference tree: height and crown radius stretch separately, the leaves only by their mean.
vec3 nearLocal(out float vert) {
  float s=shape.y/float(REF_H), sw=shape.z/float(REF_W), seed=shape.w;
  // Columns stay narrow, whatever the measured crown.
  if (KIND==2 || KIND==4) sw=min(sw,1.3);
  float cs=clamp(sqrt(s*sw),.5,1.7);
  vec3 q;
  if (part<.5) {
    q=aux.x<.5?position*s:vec3(position.x*sw,position.y*s,position.z*sw);
  } else if (part<1.5) {
    q=vec3(position.x*sw,position.y*s,position.z*sw);
  } else {
    vec3 centre=vec3(anchor.x*sw,anchor.y*s,anchor.z*sw);
    // Some cards are missing, a different set on every tree.
    float gone=fract(aux.y*13.37+seed*7.9)<.05+.17*fract(seed*91.7)?0.:1.;
    q=centre+(position-anchor)*cs*gone;
  }
  vec2 lean=(vec2(fract(seed*37.1),fract(seed*53.7))-.5)*.09;
  q.xz+=lean*q.y;
  float top=smoothstep(0.,1.,q.y/shape.y);
  float t=seconds*1.4+seed*40.;
  q.xz+=vec2(sin(t)+.5*sin(t*2.3+1.),cos(t*.83)+.5*sin(t*1.9))*.035*top*top*clamp(shape.y/10.,.4,1.5);
  vert=clamp(q.y/shape.y,0.,1.);
  return q;
}
#endif
`,Al=`
  vBand=vec3(0.,1.,shape.w);
  if (transition.x!=transition.y) {
    float end=max(transition.x,transition.y);
    float t=smoothstep(min(transition.x,transition.y),end,distance(cameraPosition,offset));
    if (transition.x<transition.y) vBand.x=t;
    else vBand.y=t;
    if (vBand.x>=vBand.y) { gl_Position=vec4(2.,2.,2.,1.); return; }
    vCrown=(viewMatrix*vec4(offset+vec3(0.,shape.y*.6,0.),1.)).xyz*min(6.,420./end);
  }
`,Pl=`
  if (vBand.x>0. || vBand.y<1.) {
    // The closest point on the view ray to the crown is the same for both models, even at different depths.
    vec3 ray=normalize(vViewPosition);
    vec3 q=(vCrown-dot(ray,vCrown)*ray)*mat3(viewMatrix);
    float grain=vnoise(q+vBand.z*17.);
    grain=mix(grain,smoothstep(.15,.85,grain),.8);
    if (grain<vBand.x || grain>=vBand.y) discard;
  }
`,Tl=`
vec3 barkColor(vec3 L, float seed, int k, out float rough) {
  float n1=vnoise(vec3(L.x*6.,L.y*1.5,L.z*6.)+seed*9.), n2=vnoise(vec3(L.x*15.,L.y*3.5,L.z*15.)+seed*3.);
  float n3=vnoise(vec3(L.x*2.,L.y*1.1,L.z*2.)+seed*21.);
  float ridge=smoothstep(.28,.72,n1*.62+n2*.38);
  rough=ridge;
  vec3 col;
  if (k==0 && fract(seed*3.7)<.35) {
    // plane: pale, with olive and brown patches where the bark has flaked
    col=mix(vec3(.12,.1,.07),vec3(.31,.28,.22),smoothstep(.38,.6,n3+.15*n1));
    col*=.8+.3*ridge;
  } else if (k==0) col=mix(vec3(.028,.022,.018),vec3(.15,.12,.093),ridge);
  else if (k==1) col=mix(vec3(.04,.02,.015),vec3(.15,.07,.042),smoothstep(.3,.7,vnoise(vec3(L.x*4.,L.y*3.,L.z*4.)+seed*7.)*.6+n2*.4));
  else if (k==2) col=mix(vec3(.05,.027,.02),vec3(.16,.085,.06),ridge);
  else if (k==3) col=mix(vec3(.035,.03,.026),vec3(.15,.138,.12),ridge);
  else if (k==4) col=mix(vec3(.035,.032,.024),vec3(.14,.13,.1),ridge);
  else if (k==5) col=mix(vec3(.025,.02,.014),vec3(.11,.09,.065),ridge);
  else col=mix(vec3(.04,.03,.018),vec3(.14,.11,.06),ridge);
  return col*(.62+.38*smoothstep(0.,.9,L.y));
}
`;function Ba(e,t,o,a,n){const i=o==="near";e.onBeforeCompile=s=>{s.uniforms.foliageMask={value:a},s.uniforms.seconds=ne("secondi");const d=i?"float tv; vec3 treeP=nearLocal(tv);":"float tv; vec3 treeP=treeLocal(position,part,shape,tv);",c=t&&!i?"if (part>.5 && part<1.5) treeP.xz*=.88;":"",l="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+(i?"vMaskUv=foliageUv;":"vMaskUv=tileUv(shape.x,aux.x,foliageUv);")+"vAux=aux;";if(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+ql),s.fragmentShader=`uniform sampler2D foliageMask;
varying vec2 vMaskUv;
varying vec3 vAux;
`+s.fragmentShader.replace("#include <alphamap_fragment>",`
        if (vTree.z>1.5) {
          vec4 leaf=texture2D(foliageMask,vMaskUv);
          diffuseColor=vec4(diffuseColor.rgb*leaf.rgb*${i?"1.7":"2.4"},leaf.a);
        }${t&&i?`
        else if (vTree.z>.5 && vAux.z>.5) {
          float n=vnoise(vLocal*1.9+vTree.y*5.)*.6+vnoise(vLocal*5.+vTree.y*2.)*.4;
          diffuseColor.a=step(.4,n);
        }`:""}${t&&!i?`
        else if (vTree.z>.5) {
          float n=vnoise(vLocal*1.7+vTree.y*5.)*.55+vnoise(vLocal*4.3+vTree.y*2.)*.45;
          diffuseColor.a=step(.1+.12*(1.-vTree.x),n);
        }`:""}`),t)s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",d+c+l+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP;"),s.fragmentShader=`varying vec4 vTree;
varying vec3 vLocal;
`+Bo+s.fragmentShader;else{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 transition;
flat out vec3 vBand, vCrown;`).replace("#include <beginnormal_vertex>",Al+d+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+${i?"vec3(0.)":"vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)"}),shape.w);`).replace("#include <begin_vertex>",l+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP; vTint=tint;");const f=i?`
            // Wood, the dark inner volume, and cards of leaves lit from outside, darker inside and below.
            int kd=int(vTree.w+.5);
            if (vTree.z>.5 && vTree.z<1.5 && vAux.z>.5) discard;
            if (vTree.z<.5) {
              float rough;
              diffuseColor.rgb=barkColor(vLocal,vTree.y,kd,rough);
            } else if (vTree.z<1.5) {
              diffuseColor.rgb*=vTint*(.5+.3*vnoise(vLocal*3.+vTree.y*9.));
            } else {
              float depth=clamp(vAux.x,0.,1.);
              float lit=mix(.55,1.,smoothstep(.1,.85,depth));
              float low=mix(.82,1.1,smoothstep(.2,.95,vTree.x));
              float tone=smoothstep(.15,.95,depth*.55+vAux.y*.45+(vAux.z-1.)*1.2);
              vec3 warm=vec3(1.1,1.03,.8), cool=vec3(.82,.95,1.);
              float along=fract(vMaskUv.y*4.);
              diffuseColor.rgb*=vTint*lit*low*(.84+.32*vAux.y)*mix(cool,warm,tone)*(1.+.35*pow(depth,5.))*mix(.8,1.15,smoothstep(.05,.9,along));
            }`:`
            float tdist=length(vViewPosition);
            if (vTree.z<.5) diffuseColor.rgb=vec3(.11,.085,.065)*(.75+.5*vTree.x);
            else {
            float vert=clamp(vTree.x,0.,1.), seed=vTree.y; // multisampling can extrapolate below zero
            float c=vnoise(vLocal*.48+seed*3.), seam=vnoise(vLocal*1.35+seed*7.);
            c=mix(c,seam,.42);
            float ao=mix(.5,1.08,pow(vert,.65));
            float s=ao*(.48+1.14*c)*(.74+.52*seam);
            vec3 warm=vec3(1.05,1.01,.86), cool=vec3(.78,.9,.92);
            diffuseColor.rgb*=vTint*s*mix(cool,warm,smoothstep(.3,.85,vert*.5+c*.6));
            // From the air the woods were too dark and all alike: lighter, and each tree leans to yellow-green or to blue-green.
            float lean=fract(seed*13.7+vTree.w*.37);
            diffuseColor.rgb*=1.24*mix(vec3(.9,1.,1.04),vec3(1.2,1.1,.68),lean);
            ${o==="far"||n&&o==="mid"?`
            if (vTree.z<1.5) {
              float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
              if (seam<.34*smoothstep(.35,.8,rim)) discard;
            }
            `:`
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
                vec4 leaf=textureGrad(foliageMask,tileUv(vTree.w,0.,fract(patchUv)),dFdx(patchUv)*.2,dFdy(patchUv)*.2);
                diffuseColor.rgb*=mix(1.,.72+leaf.g*leaf.a*1.6,1.-smoothstep(50.,190.,tdist));
                float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
                float ragged=smoothstep(.22,.9,rim)*(1.-smoothstep(90.,240.,tdist));
                float edgeNoise=vnoise(vLocal*4.9+seed*13.);
                if (leaves<.18+ragged*(.22+edgeNoise*.42) && ragged>.0) discard;
              }
            }
            `}
          }`;s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          flat in vec3 vBand, vCrown;
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          ${Bo}${In}${i?Tl:""}`).replace("#include <color_fragment>",Pl+f).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          if (vTree.z>1.5) normal=normalize(vNormal);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          ${i?`if (vTree.z<.5) {
            vec3 q=vLocal*vec3(9.,2.,9.)+vTree.y*7.;
            normal=normalize(normal+(vec3(vnoise(q),vnoise(q+17.1),vnoise(q+31.7))-.5)*.9);
          }`:""}`).replace("#include <opaque_fragment>",`
          #if NUM_DIR_LIGHTS>0
          if (vTree.z>1.5) {
            // Leaves let the sun through: yellow-green seen against it, and on the side that faces away from it.
            vec3 sunDirection=directionalLights[0].direction;
            float through=pow(clamp(-dot(normalize(vViewPosition),sunDirection),0.,1.),2.2);
            float away=smoothstep(-.1,.7,-dot(normal,sunDirection));
            ${i?`float inside=.35+.65*clamp(vAux.x,0.,1.);
            outgoingLight+=diffuseColor.rgb*directionalLights[0].color*(.2*through+.07*away)*inside*vec3(1.,.98,.78);
            // Shaded foliage is about a fifth of the lit one, and greenish.
            outgoingLight+=diffuseColor.rgb*vec3(.12,.16,.07);`:`outgoingLight+=diffuseColor.rgb*directionalLights[0].color*(.12*through+.04*away)*vec3(1.,.98,.78);
            outgoingLight+=diffuseColor.rgb*vec3(.06,.08,.04);`}
          }
          #endif
          #include <opaque_fragment>`)}},e.customProgramCacheKey=()=>o+(t?"d":"l")+(n?"m":"c")+(e.defines?.KIND??"")}const Fl=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],Ll={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function _l(e,t){const o=[],a=[],n=[],i=[],s=[],d=[],c=(p,v,u,g,w,k=0)=>{o.push(...p),a.push(...v),n.push(u,g),i.push(w),s.push(k,0,0)},r=e==="lobe"?Fl:[[0,0,0,e==="mid"&&t<1?.55:1,0]];for(const[p,v,u,g,w]of r){const{pos:k,faces:x}=t<0?Ll:Dn(e==="lobe"?w??0:t),m=o.length/3;for(const y of k){const S=Math.hypot(...y),$=[y[0]/S,y[1]/S,y[2]/S],b=[p+$[0]*g,v+$[1]*g,u+$[2]*g],T=Math.hypot(...b)||1,R=$[0]*.55+b[0]/T*.45,A=$[1]*.55+b[1]/T*.45,D=$[2]*.55+b[2]/T*.45,N=Math.hypot(R,A,D);c(b,[R/N,A/N,D/N],0,0,1)}for(const y of x)d.push(y[0]+m,y[1]+m,y[2]+m)}if(e==="mid"&&t<1){const p=oo(431),v=10;for(let u=0;u<v;u++){const g=.85-1.2*u/(v-1),w=u*2.399963+p()*.4,k=Math.sqrt(1-g*g),x=new re(Math.cos(w)*k,g,Math.sin(w)*k),m=new re().crossVectors(x,new re(0,1,0));m.lengthSq()<.01&&m.set(1,0,0),m.normalize();const y=new re().crossVectors(x,m).normalize(),S=u%2,$=.56+p()*.14,b=.58+p()*.1,T=p()*Math.PI;for(let R=0;R<2;R++){const A=T+R*Math.PI/2,D=m.clone().multiplyScalar(Math.cos(A)).addScaledVector(y,Math.sin(A)),N=x.clone().multiplyScalar(.28+b),q=o.length/3,O=[N.clone().addScaledVector(D,-$).addScaledVector(x,-b),N.clone().addScaledVector(D,$).addScaledVector(x,-b),N.clone().addScaledVector(D,$).addScaledVector(x,b*.6),N.clone().addScaledVector(D,-$).addScaledVector(x,b*.6)];for(const[Y,C]of O.entries())c([C.x,C.y,C.z],[x.x,x.y,x.z],Y===1||Y===2?1:0,Y>=2?1:0,2,S);d.push(q,q+1,q+2,q,q+2,q+3)}}}else if(e!=="far"){const p=oo(e==="lobe"?827:973),v=e==="lobe"?68:22;for(let u=0;u<v;u++){const g=p()*Math.PI*2,w=(p()-.49)*1.68,k=.86*Math.sqrt(1-w*w),x=[Math.cos(g)*k,w,Math.sin(g)*k],m=new re(...x).normalize(),y=new re().crossVectors(m,new re(0,1,0));y.lengthSq()<.01&&y.set(1,0,0),y.normalize();const S=new re().crossVectors(m,y).normalize(),$=p()<.5?0:1,b=o.length/3,T=.24+p()*.12,R=.27+p()*.12;for(let A=0;A<2;A++){const D=A*Math.PI*.56+p()*.35,N=y.clone().multiplyScalar(Math.cos(D)).addScaledVector(S,Math.sin(D)),q=new re().crossVectors(m,N).addScaledVector(m,A===0?.85:-1.6).normalize(),O=new re(...x),Y=[O.clone().addScaledVector(N,-T).addScaledVector(q,-R),O.clone().addScaledVector(N,T).addScaledVector(q,-R),O.clone().addScaledVector(N,T).addScaledVector(q,R),O.clone().addScaledVector(N,-T).addScaledVector(q,R)];for(const[C,I]of Y.entries())c([I.x,I.y,I.z],[m.x,m.y,m.z],C===1||C===2?1:0,C>=2?1:0,2,$);d.push(b+4*A,b+4*A+1,b+4*A+2,b+4*A,b+4*A+2,b+4*A+3)}}}const l=o.length/3,f=(p,v,u,g,w)=>c([p,v,u],[g,0,w],.125,.125,0);if(e==="lobe"){for(const p of[0,1])for(let v=0;v<4;v++){const u=v*Math.PI/2+Math.PI/4;f(Math.cos(u),p,Math.sin(u),Math.cos(u),Math.sin(u))}for(let p=0;p<4;p++){const v=(p+1)%4;d.push(l+p,l+v,l+4+p,l+v,l+4+v,l+4+p)}}else if(e==="mid"){for(const p of[0,Math.PI/2])for(const v of[0,1])for(const u of[-1,1])f(Math.cos(p)*u,v,Math.sin(p)*u,Math.cos(p)*u,Math.sin(p)*u);for(const p of[0,4])d.push(l+p,l+p+1,l+p+3,l+p,l+p+3,l+p+2)}const h=new uo;return h.setAttribute("position",new Ie(o,3)),h.setAttribute("normal",new Ie(a,3)),h.setAttribute("foliageUv",new Ie(n,2)),h.setAttribute("part",new Ie(i,1)),h.setAttribute("aux",new Ie(s,3)),h.setIndex(d),h}function Dl(e,t){const o=Sl(e,t?.55:1),a=new uo;return a.setAttribute("position",new Ie(o.position,3)),a.setAttribute("normal",new Ie(o.normal,3)),a.setAttribute("foliageUv",new Ie(o.uv,2)),a.setAttribute("anchor",new Ie(o.anchor,3)),a.setAttribute("aux",new Ie(o.aux,3)),a.setAttribute("part",new Ie(o.part,1)),a.setIndex(o.index),a}function Zt(e,t,o,a,n,i=0){const s=e==="near"?Dl(i,n):_l(e,o),d=new sn(new Float32Array(t*ho),ho);d.setUsage(rn),s.setAttribute("offset",new Ze(d,3,0)),s.setAttribute("shape",new Ze(d,4,3)),s.setAttribute("tint",new Ze(d,3,7)),s.setAttribute("transition",new Ze(d,2,qe)),s.instanceCount=0;const c=new uo;c.setIndex(s.index),c.attributes=s.attributes;const r=e==="near"?{NEAR:1,KIND:i,REF_H:Na[i][0],REF_W:Na[i][1]}:e==="far"?{FAR:1,VFAR:1}:e==="mid"&&o<1?{FAR:1}:void 0,l=new Ko,f=new ci({depthPacking:di,side:Io});for(const p of[l,f])p.alphaTest=e==="near"?.5:.31,p.side=Io;if(l.alphaToCoverage=!n&&e!=="far",r)for(const p of[l,f])Object.assign(p,{defines:r});Ba(l,!1,e,a,n),Ba(f,!0,e,a,n);const h=new Mt(s,l);return h.customDepthMaterial=f,h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,h.visible=!1,{mesh:h,buffer:d,geometry:s,caster:c,array:d.array,count:0,capacity:t}}const Jt=96;function Il(e){const t=e.length/qe;let o=1/0,a=1/0,n=-1/0,i=-1/0;for(let v=0;v<t;v++){const u=e[v*qe],g=e[v*qe+2];u<o&&(o=u),u>n&&(n=u),g<a&&(a=g),g>i&&(i=g)}t||(o=a=n=i=0);const s=Math.floor((n-o)/Jt)+1,d=Math.floor((i-a)/Jt)+1,c=new Uint32Array(t),r=new Uint32Array(s*d+1);for(let v=0;v<t;v++)c[v]=Math.floor((e[v*qe+2]-a)/Jt)*s+Math.floor((e[v*qe]-o)/Jt),r[c[v]+1]++;for(let v=0;v<s*d;v++)r[v+1]+=r[v];const l=r.slice(0,s*d),f=new Float32Array(e.length);for(let v=0;v<t;v++)f.set(e.subarray(v*qe,v*qe+qe),l[c[v]]++*qe);const h=[],p=[];for(let v=0;v<s*d;v++){if(r[v]===r[v+1])continue;let u=[1/0,1/0,1/0],g=[-1/0,-1/0,-1/0],w=0;for(let k=r[v];k<r[v+1];k++){const x=k*qe,m=f[x],y=f[x+1]+f[x+4]*.5,S=f[x+2];u=[Math.min(u[0],m),Math.min(u[1],y),Math.min(u[2],S)],g=[Math.max(g[0],m),Math.max(g[1],y),Math.max(g[2],S)],w=Math.max(w,Math.max(f[x+4],f[x+5])+3)}h.push(r[v],r[v+1]),p.push(u[0],u[1],u[2],g[0],g[1],g[2],w)}return{data:f,cells:Uint32Array.from(h),boxes:Float32Array.from(p)}}function Wl(e,t,o,a){const{data:n,cells:i,boxes:s}=Il(t),d=n.length/qe,c=o?34:60,r=o?25:160,l=200,f=o?168:480,h=o?1100:1500,p=o?6:9,v=20,u=o?32:30,g=64,w=o?[Ve.broadleaf,Ve.pine,Ve.cypress,Ve.olive]:[Ve.broadleaf,Ve.pine,Ve.cypress,Ve.olive,Ve.poplar,Ve.willow,Ve.shrub],k=new Map(w.map(z=>[z,Zt("near",r,0,a,o,z)])),x={lobe:Zt("lobe",o?1:4200,0,a,o),mid:Zt("mid",d,o?-1:1,a,o),far:Zt("far",d,o?-1:0,a,o)},m=[...k.values(),...Object.values(x)],y=new Xa;y.name="Alberi",y.userData.sets={...x,near:k},y.userData.atlas=a;for(const z of m)y.add(z.mesh);e.add(y);const S=new li,$=new Go,b=new re(1/0,0,0),T=new re,R=new re,A=new re;let D=0;const N=Math.cos((o?3:1.4)*Math.PI/180),q=o?9:4,O=o?.05:.025;let Y=q;function C(z,F,P=0,j=0){const U=z.count++*ho,L=z.array;for(let W=0;W<qe;W++)L[U+W]=n[F+W];L[U+qe]=P,L[U+qe+1]=j}function I(z,F,P,j,U,L){F<U-q?C(P,z):L<=U?C(j,z):(C(P,z,U,L),C(j,z,L,U))}function B(z,F){const P=F!==z,j=z.projectionMatrix.elements,U=j[0]+j[5]*7.3;z.getWorldDirection(T);const{x:L,y:W,z:Z}=z.getWorldPosition(A);if(!P&&U===D&&T.dot(R)>N&&b.distanceToSquared(A)<Y*Y)return;P?b.x=1/0:(b.copy(A),R.copy(T),D=U),F&&S.setFromProjectionMatrix($.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse));const te=S.planes.map(Q=>[Q.normal.x,Q.normal.y,Q.normal.z,Q.constant]);for(const Q of m)Q.count=0;const ee=[],M=P?0:q,H=c+(P?0:p),J=f+(P?0:u),le=l+(P?0:v);for(let Q=0;Q<i.length;Q+=2){const X=Q*3.5,ye=s[X],We=s[X+1],ge=s[X+2],we=s[X+3],Fe=s[X+4],se=s[X+5],Le=s[X+6],de=Math.max(ye-L,0,L-we),xe=Math.max(We-W,0,W-Fe),Ce=Math.max(ge-Z,0,Z-se),be=Math.sqrt(de*de+xe*xe+Ce*Ce);if(be>h+350+Le+M)continue;let $e=!0,Oe=!1;if(F){const Ne=Le+be*O+M;for(let ce=0;ce<6;ce++){const ae=te[ce],ue=ae[0]>0?we:ye,tt=ae[1]>0?Fe:We,ot=ae[2]>0?se:ge;if(ae[0]*ue+ae[1]*tt+ae[2]*ot+ae[3]<-Ne){Oe=!0;break}const ft=ae[0]>0?ye:we,ht=ae[1]>0?We:Fe,_e=ae[2]>0?ge:se;ae[0]*ft+ae[1]*ht+ae[2]*_e+ae[3]<Ne&&($e=!1)}if(Oe&&(P||be>H+M+Le))continue}for(let Ne=i[Q];Ne<i[Q+1];Ne++){const ce=Ne*qe,ae=n[ce],ue=n[ce+1],tt=n[ce+2],ot=ae-L,ft=ue-W,ht=tt-Z,_e=Math.sqrt(ot*ot+ft*ft+ht*ht),_=h+350*n[ce+6];if(_e>_+M)continue;if(!F){C(x.far,ce);continue}let K=!Oe;if(!$e&&K){const Be=Math.max(n[ce+4],n[ce+5])+3+_e*O+M;for(let De=0;De<6;De++){const fe=te[De];if(fe[0]*ae+fe[1]*(ue+n[ce+4]*.5)+fe[2]*tt+fe[3]<-Be){K=!1;break}}}if(_e<H+M&&k.has(n[ce+3])&&(K||!P)){ee.push({o:ce,d:_e,visible:K});continue}K&&(!o&&_e<le+M&&x.lobe.count<x.lobe.capacity?P?C(x.lobe,ce):I(ce,_e,x.lobe,x.mid,l-v,le):_e<J+M?P?C(x.mid,ce):I(ce,_e,x.mid,x.far,f-u,J):P||_e<_-g-M?C(x.far,ce):C(x.far,ce,_-g,_))}}ee.length>r&&ee.sort((Q,X)=>Q.d-X.d);const G=ee[r]?.d??1/0,he=Math.min(H,G),Se=Math.max(he*.5,he-2*p);P||(Y=Math.min(q,Math.max(.5,G-H)),y.userData.step=Y);for(let Q=0;Q<ee.length;Q++){const{o:X,d:ye,visible:We}=ee[Q];if(!We)continue;const ge=k.get(n[X+3]),we=o||x.lobe.count>=x.lobe.capacity?x.mid:x.lobe;Q>=r?C(we,X):P?C(ge,X):I(X,ye,ge,we,Se,he)}for(const Q of m)Q.mesh.geometry=P?Q.caster:Q.geometry,Q.mesh.geometry.instanceCount=Q.count,Q.mesh.visible=Q.count>0,Q.buffer.clearUpdateRanges(),Q.buffer.addUpdateRange(0,Math.max(1,Q.count)*ho),Q.buffer.needsUpdate=!0}const E=e.onBeforeRender;e.onBeforeRender=function(...z){E.apply(this,z);const[F,,P]=z;if(F.shadowMap.needsUpdate){const j=e.children.filter(U=>U.isDirectionalLight&&U.castShadow&&U.shadow.needsUpdate);return B(P,j.length===1&&j[0].color.getHex()===0?j[0].shadow.camera:null)}B(P,P)}}const Va=`
  varying vec2 vKind;
  varying vec3 vLocal;
  varying vec3 vSight;
  varying float vDust;
`,$l=`
  // Four by seven, a row per hexadecimal digit. The two plates of an instance share their number.
  float plateInk(vec2 p,float seed){
    const uint glyph[16]=uint[16](
      0x6999996u,0x2622227u,0x691248fu,0xe11611eu,0x1359f11u,
      0xf88e11eu,0x688e996u,0xf112244u,0x6996996u,0x6997116u,
      0x6988896u,0x788611eu,0xe99e99eu,0x9989966u,0x9966699u,0x888888fu);
    vec2 g=vec2(p.x*7.+3.5,(1.-p.y)*10.5-1.75);
    int i=int(floor(g.x));
    int code=i==0?10:i==1?11:i>4?10+int(fract(seed*(i==5?17.:41.))*6.):
      int(fract(seed*(i==2?1.:i==3?10.:100.))*10.);
    ivec2 cell=ivec2(floor(vec2(fract(g.x)*5.5-.75,g.y)));
    if(i<0 || i>=7 || cell.x<0 || cell.x>3 || cell.y<0 || cell.y>6) return 0.;
    return float((glyph[code] >> (27-4*cell.y-cell.x)) & 1u);
  }
  vec3 plate(float y,float scale){
    float x=-vLocal.z*sign(vLocal.x);
    float rim=min(.26-abs(x),.11*min(y,1.-y));
    float blue=smoothstep(.22,.225,abs(x));
    float band=(1.-smoothstep(.26,.39,abs(y-.5)))*(.52+.20*cos(x*108.));
    float ink=mix(plateInk(vec2(x/.414,y),vDust),band,smoothstep(.83,1.8,scale));
    vec3 paper=mix(vec3(.94,.94,.89),vec3(.01,.017,.024),ink);
    return mix(paper,vec3(.012,.065,.37),blue)*mix(.035,1.,smoothstep(.004,.006,rim));
  }
  float seat(vec3 origin,vec3 ray,vec3 centre){
    vec3 q=centre-origin;
    q=abs(q-ray*max(0.,dot(q,ray)));
    vec3 edge=q-vec3(.035,.036,.101);
    float rest=1.-smoothstep(.018,.045,length(max(edge,0.)));
    float below=origin.y+ray.y*dot(centre-origin,ray)-centre.y;
    float back=max(q.x-.078,q.z-.18);
    return max(rest,(1.-smoothstep(.0,.04,back))*(1.-smoothstep(-.089,-.072,below)));
  }
  vec3 cabin(vec3 p,vec3 ray,vec3 light){
    // Look through to the opposite windows. Their frames and the head rests move relative to one another.
    vec2 exitPlane=(vec2(1.05,.72)-p.xz*sign(ray.xz))/max(abs(ray.xz),vec2(.001));
    vec3 farSide=p+ray*max(0.,min(exitPlane.x,exitPlane.y));
    float windowLight=smoothstep(.03,.08,farSide.y)*(1.-smoothstep(.29,.4,farSide.y));
    if(exitPlane.y<exitPlane.x) windowLight*=smoothstep(.05,.085,abs(farSide.x+.23));
    else windowLight*=1.-smoothstep(.43,.53,abs(farSide.z));
    float seats=max(seat(p,ray,vec3(-.12,.16,.38)),seat(p,ray,vec3(-.12,.16,-.38)));
    seats=max(seats,max(seat(p,ray,vec3(-.89,.106,.38)),seat(p,ray,vec3(-.89,.106,-.38))));
    vec3 dash=mix(vec3(.017,.018,.02),vec3(.041,.045,.054),smoothstep(.27,.75,p.x));
    float street=.08+.054*smoothstep(.06,.32,farSide.y);
    return mix(dash+light*(street*windowLight),vec3(.008,.01,.014),seats);
  }
`;Te("vernice",e=>{e.onBeforeCompile=t=>{t.vertexShader=Va+`attribute vec2 kind;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        vKind=kind;
        vLocal=position;
        vSight=position;
        #ifdef USE_INSTANCING
          vDust=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233))+.21)*43758.5453);
          vec3 toCar=instanceMatrix[3].xyz-cameraPosition;
          vSight+=toCar*mat3(instanceMatrix);
        #else
          vDust=.5;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb=kind.x<.5?instanceColor.rgb:color.rgb*color.rgb;
        #else
          vColor.rgb=color.rgb*color.rgb;
        #endif`),t.fragmentShader=Va+$l+t.fragmentShader.replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
        float kind=floor(vKind.x+.5);
        bool isPaint=kind<.5, isGlass=abs(kind-1.)<.5, isTyre=abs(kind-7.)<.5, isTrim=abs(kind-2.)<.5, isRim=abs(kind-8.)<.5;
        specularStrength=isPaint?1.:isGlass?1.8:isRim||abs(kind-3.)<.5?1.4:abs(kind-4.)<.5?1.6:isTyre||isTrim||kind>8.5?.15:.5;
        float detail=vKind.y;
        float pixel=length(fwidth(vLocal));
        if (kind==6.) {
          diffuseColor.rgb=plate(detail,pixel*75.);
          specularStrength=.025;
        }
        if (kind==4.) {
          vec2 uv=vColor.rg;
          float prism=length(vec2(fract(uv.x*3.)-.5,uv.y-.57));
          float silver=.19+.105*cos(prism*16.)+.067*cos(uv.x*80.);
          float white=mix(.055,silver,smoothstep(.09,.38,uv.y));
          white+=.55*(1.-smoothstep(.04,.115,abs(uv.y-.21)));
          diffuseColor.rgb=mix(vec3(.72,.83,.94)*max(.035,white),vec3(.36,.14,.02),smoothstep(.84,.9,uv.x));
        }
        if (kind==5.) {
          vec2 uv=vColor.rg;
          float reverse=(1.-smoothstep(.24,.32,uv.y))*(1.-smoothstep(.62,.67,uv.x));
          diffuseColor.rgb=mix(vec3(.61,.009,.006),vec3(.61,.57,.53),reverse);
          diffuseColor.rgb*=.68+.28*smoothstep(.5,.8,uv.y)+.11*sin(uv.y*49.);
        }
        if (isTrim && detail>0.) diffuseColor.rgb*=1.+.82*sin(vLocal.y*310.);
        // Fine dust on the lower body.
        if (isPaint) {
          float low=1.-smoothstep(.2,.7,vLocal.y);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.82,.79,.74)+vec3(.02,.018,.014),low*(.2+.45*vDust));
        }`).replace("#include <opaque_fragment>",`
        {
          vec3 V=normalize(vViewPosition);
          float ndv=clamp(dot(normal,V),0.,1.);
          vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
          float up=inverseTransformDirection(normal,viewMatrix).y;
          #if NUM_HEMI_LIGHTS>0
            vec3 skyL=hemisphereLights[0].skyColor*.3183, groundL=hemisphereLights[0].groundColor*.3183;
          #else
            vec3 skyL=vec3(.5,.6,.75), groundL=vec3(.3,.28,.25);
          #endif
          vec3 zenith=skyL*vec3(.74,.9,1.12), horizon=skyL*vec3(1.15,1.12,1.06);
          // Across the street: house fronts under their roofs, dark where the reflected ray goes down to the street.
          vec3 houses=skyL*vec3(.62,.56,.5)+groundL*.08;
          vec3 street=groundL*vec3(.3,.28,.26);
          vec3 sky=mix(horizon,zenith,smoothstep(.2,.8,R.y));
          float az=dot(R.xz,vec2(4.,6.))+vDust;
          float roof=.24+.075*sin(az*2.7)+.035*sin(az*7.);
          float panes=smoothstep(.1,.45,abs(fract(az*1.6)-.5))*smoothstep(.1,.4,abs(fract(R.y*8.)-.5));
          houses*=.29+.41*panes+.2*sin(az*5.);
          vec3 env=mix(street,mix(houses,sky,smoothstep(roof-.06,roof+.06,R.y)),smoothstep(-.17,.01,R.y));
          float fresnel=pow(1.-ndv,4.);
          float mirror=0.;
          bool glass=kind>.5 && kind<1.5;
          if (kind<.5) mirror=.11+.42*fresnel+.13*smoothstep(.2,.95,up);
          else if (glass) mirror=.092+.72*pow(1.-ndv,4.5);
          else if (abs(kind-3.)<.5 || abs(kind-8.)<.5) mirror=.3+.5*fresnel;
          else if (abs(kind-4.)<.5 || abs(kind-5.)<.5) mirror=.1+.6*fresnel;
          else if (kind<2.5 || abs(kind-7.)<.5) mirror=.015+.1*fresnel;
          vec3 base=outgoingLight;
          if (glass) {
            env*=vec3(.66,.84,1.);
            base=vec3(.018,.021,.024);
            if(detail!=0.) {
              vec3 interior=cabin(vLocal-vec3(0.,abs(detail),0.),normalize(vSight),skyL);
              vec2 edge=min(vColor.rg,1.-vColor.rg);
              float seal=smoothstep(.012,.026,min(edge.x,edge.y*.7));
              if(detail>0.) {
                vec2 uv=vColor.rg;
                float high=1.-smoothstep(.72,.98,uv.y);
                interior*=.48+.52*high;
                if(vLocal.x>0.) {
                  vec2 m=abs(uv-vec2(.5,.803));
                  float housing=length(max(vec2(m.x,m.y*1.1)-vec2(.063,.016),0.));
                  float stem=max(abs(uv.x-.5)-.007,.82-uv.y);
                  seal*=smoothstep(.0,.008,min(stem,housing-.012));
                } else {
                  float blade=abs(uv.y-.084-.15*(uv.x-.5))+.8*max(0.,abs(uv.x-.69)-.185);
                  seal*=smoothstep(.009,.022,blade);
                  interior*=.91+.09*smoothstep(.0,.13,abs(fract(uv.y*13.)-.5));
                }
              }
              base=mix(vec3(.004),interior*(.4+.6*skyL.g),seal);
              mirror*=mix(.14,1.,seal)*(.78+.36*vColor.g);
            }
            base+=reflectedLight.directSpecular;
          }
          outgoingLight=mix(base,env,clamp(mirror,0.,.95));
          if (isPaint) {
            float skirt=vLocal.y-.305;
            outgoingLight*=.73+.27*smoothstep(-.005,.017,skirt)+.1*(1.-smoothstep(.0,.012,abs(skirt-.022)));
          }
          if (isPaint && detail>0.) {
            float z=abs(vLocal.z);
            vec2 seam=vec2(z-(.55+.052*vLocal.y),.46-vLocal.y-.018*z);
            float edge=abs(max(seam.x,seam.y));
            float gap=1.-smoothstep(.001,.0035+min(.006,pixel*.4),edge);
            outgoingLight*=1.-.79*gap*smoothstep(0.,.04,detail);
          }
          // Contact with the ground: the lower body is in the shadow of the car itself.
          float down=mix(.32,1.,smoothstep(.15,.62,vLocal.y));
          outgoingLight*=kind<1.5?down:mix(.7,1.,down);
        }
        #include <opaque_fragment>`)}});Te("ombra-auto",e=>{e.onBeforeCompile=t=>{t.vertexShader=`varying vec2 vBlob;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlob=position.xz;`),t.fragmentShader=`varying vec2 vBlob;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(vBlob);
      float e=pow(pow(q.x,3.)+pow(q.y,3.),1./3.);
      diffuseColor.a*=.95*(1.-smoothstep(.6,1.,e));`)}});const je=e=>{const t=e.toFixed(4);return t.includes(".")?t:t+"."},[_t,Dt]=cn(0,0),[Vo,Ho]=cn(1,0),Ha=e=>`vec2[${e.length}](${e.map(([t,o])=>`vec2(${je(t)},${je(o)})`).join(",")})`,sa=`
vec2 squareTilt=vec2(0.);
float sqHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float sqNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(sqHash(i),sqHash(i+vec2(1.,0.)),f.x),mix(sqHash(i+vec2(0.,1.)),sqHash(i+1.),f.x),f.y);
}
vec2 squareFrame(vec2 p) {
  p-=vec2(${je(_t)},${je(Dt)});
  vec2 side=vec2(${je(Vo-_t)},${je(Ho-Dt)});
  return vec2(dot(p,side),dot(p,vec2(side.y,-side.x)));
}
float sqBand(float x,float halfWidth,float px) { return (1.-smoothstep(halfWidth-px,halfWidth+px,abs(x)))*min(1.,halfWidth/px); }

// Distance from the joint, a random number for the stone and the offset from its centre.
vec4 sqStones(vec2 p,float jitter) {
  vec2 cell=floor(p), f=fract(p), near=vec2(0.), away=vec2(0.);
  float a=9., b=9.;
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) {
    vec2 g=vec2(x,y), r=g+.5+jitter*(vec2(sqHash(cell+g),sqHash(cell+g+41.3))-.5)-f;
    float d=dot(r,r);
    if (d<a) { b=a; a=d; near=cell+g; away=r; }
    else if (d<b) b=d;
  }
  return vec4(sqrt(b)-sqrt(a),sqHash(near+7.9),away);
}

// Stones of a given size on their mortar. From afar only their mean colour is left.
// With round_ they are river pebbles set apart in the mortar, otherwise cut stones side by side.
vec3 sqCobbles(vec2 q,vec2 size,float jitter,float gap,float round_,vec3 dark,vec3 light,vec3 mortar,float px) {
  float fine=1.-smoothstep(.35,1.1,px/size.y);
  vec3 mean=mix(mix(dark,light,.45),mortar,.2+.2*round_);
  if (fine<=0.) return mean;
  vec4 s=sqStones(q/size,jitter);
  float edge=mix(s.x,min(s.x*1.3,.5+.2*fract(s.y*7.)-length(s.zw)),round_);
  float stone=smoothstep(gap*.3-px/size.y*.4,gap+px/size.y*.4,edge);
  vec3 color=mix(dark,light,s.y)*(1.+.16*(sqHash(vec2(s.y,3.))-.5)*vec3(1.,0.,-1.));
  color*=1.08-.7*dot(s.zw,s.zw);
  squareTilt=s.zw*size/size.y*-.55*stone*fine;
  return mix(mean,mix(mortar,color,stone),fine);
}

vec3 sqSlab(vec2 along,float size,float px) {
  float row=along.x/size, joint=(abs(fract(row)-.5)-.5)*size;
  float fine=1.-smoothstep(.03,.2,px);
  return vec3(.15,.15,.156)*(1.+.2*(sqHash(vec2(floor(row),floor(along.y)))-.5))*(1.-.45*fine*sqBand(joint,.012,px));
}

vec3 squarePaving(vec2 p,float px) {
  vec2 at=squareFrame(p);
  float broad=sqNoise(p*.22), patchy=sqNoise(p*.9+19.);
  vec3 mortar=vec3(.262,.254,.232);
  vec3 color=sqCobbles(p,vec2(.092,.074),.85,.13,1.,vec3(.128,.127,.126),vec3(.33,.322,.302),mortar,px);
  color*=.82+.3*broad+.12*patchy;
  float weeds=smoothstep(.58,.95,broad*.55+patchy*.45+.14*smoothstep(4.,9.,at.x)+.25*sqBand(at.y-9.8,.2,.3)
    +.2*sqBand(at.y-12.6,.35,.3)*step(abs(at.x+.24),5.4)+.18*sqBand(abs(at.x+.24)-5.2,.22,.2)*step(at.y,20.));

  // The two lanes of Corso Telesio and the cobbled strip between them.
  const vec2 lane[${go.length}]=${Ha(go)};
  float off=1e3, along=0., run=0.;
  for (int i=0;i<${go.length-1};i++) {
    vec2 d=lane[i+1]-lane[i], r=p-lane[i];
    float l=length(d), t=clamp(dot(r,d)/(l*l),0.,1.), e=length(r-d*t);
    if (e<abs(off)) { off=e*sign(r.x*d.y-r.y*d.x); along=run+t*l; }
    run+=l;
  }
  float ragged=(sqNoise(p*2.1+5.)-.5)*.07;
  float asphalt=smoothstep(-3.6-px,-3.6+px,off+ragged)*(1.-smoothstep(2.15-px,2.15+px,off+ragged))*smoothstep(.5-px,.5+px,abs(off+ragged*.5));
  float kerb=1.-smoothstep(-3.6-px,-3.6+px,off+ragged);
  if (kerb>0. && at.y>-1. && at.x<4.) color=mix(color,vec3(.225,.215,.2)*(.85+.3*patchy),kerb*.75);
  if (asphalt>0.) {
    float grain=sqNoise(p*70.)*.6+sqNoise(p*31.)*.4-.5, tracks=sqBand(abs(off+.7)-1.5,.3,.4);
    vec3 tar=vec3(.098,.097,.095)*(.72+.4*broad+.36*patchy+.6*grain*(1.-smoothstep(.015,.08,px))-.12*tracks);
    color=mix(color,tar,asphalt);
    weeds*=1.-asphalt;
    squareTilt*=1.-asphalt;
  }

  vec2 q=at-vec2(-.24,18.1);
  float ring=max(max(abs(q.x),abs(q.y)),(abs(q.x)+abs(q.y))*.70711);
  float frame=q.y<0.?abs(q.x):ring;
  if (frame<5.4 && at.y<24.) {
    // Eight lines from the inner octagon to the corners of the frame.
    float turn=atan(q.y,q.x), wedge=mod(turn,.7853982)-.3926991;
    float spoke=length(q)*sin(wedge);
    float side=q.y<0.?at.y*1.:turn*5.;
    vec3 slab=sqSlab(vec2(side,frame*2.),1.05,px);
    vec2 tilt=squareTilt;
    if (at.y<12.77) {
      if (abs(frame-4.87)<.2) { color=mix(color,slab,sqBand(frame-4.87,.16,px)); squareTilt=tilt*.3; }
    } else {
      vec3 field=sqCobbles(p+3.3,vec2(.08,.064),.8,.14,.8,vec3(.13,.125,.118),vec3(.25,.24,.225),vec3(.19,.18,.165),px);
      vec2 pick=floor(p*vec2(5.6,7.));
      field*=.86+.2*broad+.16*patchy;
      field=mix(field,vec3(.36,.35,.32),(1.-smoothstep(.02,.07,px))*step(.965,sqHash(pick))*(1.-smoothstep(.2,.32,length(fract(p*vec2(5.6,7.))-.5))));
      vec2 fieldTilt=squareTilt;
      vec3 white=sqCobbles(p*mat2(.8,.6,-.6,.8)+9.,vec2(.085,.062),.5,.12,0.,vec3(.46,.46,.448),vec3(.62,.62,.605),vec3(.36,.34,.3),px);
      white*=.9+.14*patchy;
      float petals=1.-smoothstep(2.31-px,2.31+px,ring), band=sqBand(frame-4.46,.25,px);
      float pale=max(petals,band);
      vec3 inner=mix(field,white,pale);
      squareTilt=mix(fieldTilt,squareTilt,pale);
      float lines=max(sqBand(spoke,ring>2.31?.06:.075,px)*step(1.29,ring),sqBand(ring-1.36,.07,px));
      lines=max(lines,sqBand(at.y-12.92,.155,px));
      inner=mix(inner,slab,lines);
      float border=smoothstep(4.71-px,4.71+px,frame);
      inner=mix(inner,slab,border);
      squareTilt*=1.-.8*max(lines,border);
      float cover=1.-smoothstep(5.03-px,5.03+px,frame);
      color=mix(color,inner,cover);
      squareTilt=mix(tilt,squareTilt,cover);
      weeds*=1.-.92*cover;
    }
  }
  vec3 green=mix(vec3(.105,.12,.055),vec3(.17,.175,.095),sqNoise(p*5.));
  float tuft=smoothstep(.35,.75,sqNoise(p*7.)+.35*sqNoise(p*19.)-.1);
  return mix(color,green,weeds*mix(.4,tuft,1.-smoothstep(.05,.3,px))*.7);
}

/** Colour of the square and how much of the ground it covers. */
vec4 squareGround(vec2 p,float px) {
  vec2 r=p-vec2(90.,45.);
  if (dot(r,r)>1300.) return vec4(0.);
  const vec2 edge[${Vt.length}]=${Ha(Vt)};
  bool hit=false;
  for (int i=0;i<${Vt.length};i++) {
    vec2 a=edge[i], b=edge[i==0?${Vt.length-1}:i-1];
    if ((a.y>p.y)!=(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) hit=!hit;
  }
  return hit?vec4(squarePaving(p,px),1.):vec4(0.);
}
`,Wn="normal=normalize(normal+mat3(viewMatrix)*vec3(squareTilt.x,0.,squareTilt.y));",$n=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`)};Te("piazza-ciottoli",e=>{e.onBeforeCompile=t=>{$n(t),t.fragmentShader=`varying vec3 vSpot;
`+sa+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float px=clamp(.55*max(length(dFdx(vSpot.xz)),length(dFdy(vSpot.xz))),.001,.7);
        diffuseColor.rgb*=squarePaving(vSpot.xz,px);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Wn)},e.customProgramCacheKey=()=>"piazza-ciottoli"});Te("piazza-lastre",e=>{e.onBeforeCompile=t=>{$n(t),t.fragmentShader=`varying vec3 vSpot;
`+sa+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=squareFrame(vSpot.xz);
      float px=clamp(.55*max(length(dFdx(vSpot)),length(dFdy(vSpot))),.001,.7);
      bool flat_=abs(normalize(cross(dFdx(vSpot),dFdy(vSpot))).y)>.6;
      float row=floor(flat_?at.y/.5:vSpot.y/.157), fine=1.-smoothstep(.02,.12,px);
      float joint=(abs(fract(at.x/1.15+.37*row)-.5)-.5)*1.15;
      float tone=sqHash(vec2(floor(at.x/1.15+.37*row),row));
      float broad=sqNoise(vSpot.xz*.5+vSpot.y*.7), spots=sqNoise(vec2(at.x*13.,(flat_?at.y:vSpot.y)*15.)+3.);
      diffuseColor.rgb*=.8+.16*tone+.3*broad;
      diffuseColor.rgb*=1.-.55*fine*sqBand(joint,.012,px);
      if (!flat_) diffuseColor.rgb*=.62+.38*smoothstep(0.,.09,mod(vSpot.y-.03,.157));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.72,.42),smoothstep(.45,.85,sqNoise(vSpot.xz*1.3+vSpot.y*2.)*.7+.3*spots)*(flat_?.25:.7));
      diffuseColor.rgb+=vec3(.075,.072,.062)*smoothstep(.55,.95,spots)*fine*smoothstep(.3,.8,broad);`)},e.customProgramCacheKey=()=>"piazza-lastre"});Te("colature",e=>{const t=e.onBeforeCompile;e.onBeforeCompile=(a,n)=>{t.call(e,a,n),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 from=vSpot.xz-vec2(${je(_t)},${je(Dt)});
        float h=vSpot.y-${je(gi)}, x=dot(vSpot.xz,vec2(${je(Vo-_t)},${je(Ho-Dt)}));
        const vec4 ledges=vec4(17.2,9.05,6.92,4.92);
        float stain=0.;
        // Only on the front of the church, not on its sides.
        if (dot(from,vec2(${je(Ho-Dt)},${je(_t-Vo)}))>-.4) for (int i=0;i<4;i++) {
          float below=ledges[i]-h, reach=.5+2.3*patches(vec2(x*2.3,float(i)*7.));
          if (below>0. && below<reach) stain=max(stain,(1.-below/reach)*smoothstep(.45,.8,patches(vec2(x*5.5,h*.25+float(i)*3.))));
        }
        diffuseColor.rgb*=1.-vec3(.36,.38,.4)*stain;
      }`)};const o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"-colature"});const Rl=[".2,.2,.2",".15,.15,.145",".25,.235,.205",".2,.195,.18",".27,.245,.2",".25,.18,.115",".09,.12,.04",".2,.17,.085"],El=[.22,.26,.33,.28,.2,.25,.2,.235],Ul=`normal=normalize(mix(normal,normalize(mat3(viewMatrix)*vec3(0.,1.,0.)),.85*gRoad));
`,jl=`
  {
    vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
    float hx=clamp(dFdx(gHeight),-.25,.25), hy=clamp(dFdy(gHeight),-.25,.25);
    vec3 r1=cross(sy,normal), r2=cross(normal,sx);
    float det=dot(sx,r1);
    vec3 grad=sign(det)*(hx*r1+hy*r2);
    normal=normalize(abs(det)*normal-grad*.004*(1.-smoothstep(25.,70.,length(vViewPosition))));
  }`,Nl=`
uniform sampler2D groundClasses;
uniform sampler2D groundDetail;
const vec2 groundOrigin=vec2(${st.west}.,${st.north}.);
const ivec2 groundCells=ivec2(${st.columns},${st.rows});
const vec3 groundAlbedo[8]=vec3[8](${Rl.map(e=>`vec3(${e})`).join(",")});
const float groundLuma[8]=float[8](${El.join(",")});
float gHeight=0.;
float gTurf=0.;
float gConcrete=0.;
float gAsphalt=0.;
float groundByte(ivec2 c) {
  c=clamp(c,ivec2(0),groundCells-1);
  // The picture runs from north to south, the texture from south to north.
  return floor(texelFetch(groundClasses,ivec2(c.x,groundCells.y-1-c.y),0).r*255.+.5);
}
// Brightness of the micro-relief of a class, centred on zero.
float groundGrain(int k, vec4 d) {
  if (k==0) return d.a+d.b*.65;
  if (k==1) return d.a*.75;
  if (k==2 || k==3) return d.a*.6;
  if (k==4) return d.b*2.4;
  if (k==5) return d.g*1.8+d.b*.4;
  if (k==6) return d.r*1.9;
  return d.r*1.1+d.g*1.2;
}
// Patches of the colour of a class on the scale of metres, with two noises of 6 m and 1.5 m.
vec3 groundPatches(int k, vec3 c, float a, float b) {
  if (k==1) return c*(1.+.34*(a-.5)+.14*(b-.5));
  if (k==0 || k==2 || k==3) return c*(1.+.25*(a-.5)+.16*(b-.5));
  if (k==4) return c*(.78+.45*b)*mix(vec3(1.),vec3(1.12,1.,.86),a);
  if (k==5) return mix(c,vec3(.34,.25,.16),smoothstep(.5,.8,a)*.55)*(.82+.36*b);
  if (k==6) {
    c=mix(c,vec3(.14,.15,.05),smoothstep(.5,.8,a)*.5);
    return mix(c,vec3(.05,.09,.022),smoothstep(.55,.8,b)*.5);
  }
  if (k==7) {
    c=mix(c,vec3(.09,.12,.04),smoothstep(.55,.8,a)*.7);
    return mix(c,vec3(.27,.2,.12),smoothstep(.62,.85,b)*.45);
  }
  return c;
}
vec3 groundCorner(float kind, vec4 d, float a, float b, vec2 p, out float relief, out float luma) {
  int k=int(kind+.5);
  float gr=groundGrain(k,d);
  relief=gr;
  luma=groundLuma[k];
  vec3 c=groundPatches(k,groundAlbedo[k],a,b);
  if (k==2) {
    // Slabs of 50 × 50 cm, set in rows with the joints out of step.
    vec2 q=p*2.;
    q.x+=.5*mod(floor(q.y),2.);
    vec2 t=abs(fract(q)-.5);
    float joint=smoothstep(.45,.5,max(t.x,t.y));
    c*=1.+(h21(floor(q))-.5)*.2-joint*.4;
    relief-=joint*.9;
  }
  return c*max(.25,1.+gr*.9);
}
vec3 groundNear(vec2 p, out float luma, float dist) {
  vec2 g=(p-groundOrigin)*.5-.5;
  ivec2 i=ivec2(floor(g));
  vec2 f=g-vec2(i);
  vec4 raw=vec4(groundByte(i),groundByte(i+ivec2(1,0)),groundByte(i+ivec2(0,1)),groundByte(i+ivec2(1,1)));
  vec4 kind=mod(raw,8.);
  vec4 coded=mod(floor(raw/8.),16.);
  vec4 flag=step(128.,raw);
  vec4 wall=mix(-.2-.4*(4.-coded),(min(coded,8.)-5.)*.25,step(4.5,coded));
  float closeUp=1.-smoothstep(4.,15.,dist);
  vec4 fine=texture2D(groundDetail,p/1.8,-.25)-.5;
  #ifdef GROUND_PHONE
  vec4 d=fine;
  #else
  vec4 d=fine*.8+(texture2D(groundDetail,mat2(.62,.37,-.37,.62)*p/4.7+.37)-.5)*1.1+(texture2D(groundDetail,p/19.)-.5)*1.3;
  #endif
  // Up close the coarse octaves bury the blades and pebbles.
  d.rgb=mix(d.rgb,fine.rgb*1.6+.38*d.rgb,closeUp);
  float na=n2(p*.16+3.7), nb=n2(p*.65+9.1);
  // Keep the ragged verge at walking distance. Taper displacement at cell edges to avoid seams.
  float aerial=smoothstep(12.,100.,dist);
  vec2 offset=(vec2(n2(p*.9),n2(p*.9+31.7))-.5)*1.1+d.rg*.9;
  vec2 w=f+min(6.*f*(1.-f),1.)*offset;
  w=mix(smoothstep(.4,.6,w),f,aerial);
  vec4 share=vec4((1.-w.x)*(1.-w.y),w.x*(1.-w.y),(1.-w.x)*w.y,w.x*w.y);
  vec3 color=vec3(0.);
  float relief=0.;
  luma=0.;
  // A footprint can contain open passages. Give them a worn mineral floor instead of showing the roof colour.
  if (all(equal(kind,kind.xxxx))) color=groundCorner(kind.x,d,na,nb,p,relief,luma);
  else for (int m=0;m<4;m++) {
    float s=share[m];
    if (s<=0.) continue;
    float r,l;
    color+=s*groundCorner(kind[m],d,na,nb,p,r,l);
    relief+=s*r;
    luma+=s*l;
  }
  gHeight=relief;
  gTurf=dot(share,flag);
  gConcrete=dot(share,step(2.5,kind)*(1.-step(3.5,kind)));
  gAsphalt=dot(share,step(.5,kind)*(1.-step(1.5,kind)));
  // Where a wall meets the ground: a strip of earth and weeds along its foot.
  float away=mix(mix(wall.x,wall.y,f.x),mix(wall.z,wall.w,f.x),f.y);
  float foot=(1.-smoothstep(.12,.62,away+(nb-.5)*.55))*smoothstep(-.4,.05,away)*(1.-smoothstep(40.,80.,dist));
  vec3 dirt=vec3(.2,.15,.1)*(.7+.6*d.g);
  vec3 weeds=vec3(.06,.1,.028)*(.8+.8*d.r);
  color=mix(color,mix(dirt,weeds,smoothstep(.55,.75,n2(p*5.1+2.))),foot*.8);
  return color;
}
`;Te("terreno",(e,t,o,a,n=!1)=>{e.customProgramCacheKey=()=>`terrain-${o.length}-${a}-${n}`,e.onBeforeCompile=i=>{i.uniforms.sheet={value:new to(t.x,t.z,t.width,t.depth)},i.vertexShader=`uniform vec4 sheet; varying vec2 vGround;
`+i.vertexShader.replace("#include <uv_vertex>","vMapUv = .5+((modelMatrix*vec4(position,1.)).xz-sheet.xy)/vec2(sheet.z,-sheet.w);").replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = (modelMatrix*vec4(position,1.)).xz;`),a&&Object.assign(i.uniforms,{streetIndex:ne("strade-indice"),streetData:ne("strade-dati"),groundClasses:ne("suolo-classi"),groundDetail:ne("suolo-dettaglio")});const s=o.map(({photo:d,area:c,opacity:r},l)=>(i.uniforms[`overlayMap${l}`]=ne(d),i.uniforms[`overlayArea${l}`]={value:new to(c.x,c.z,c.width,c.depth)},i.uniforms[`overlayOpacity${l}`]=r?ne(r):{value:1},`if (overlayOpacity${l}>0.) {
        vec4 r=overlayArea${l};
        float edge=min(r.z*.5-abs(vGround.x-r.x),r.w*.5-abs(vGround.y-r.y));
        if (edge>0.) {
          vec2 uv=vec2(.5+(vGround.x-r.x)/r.z,.5-(vGround.y-r.y)/r.w);
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(overlayMap${l},uv).rgb,overlayOpacity${l}*smoothstep(0.,30.,edge));
        }
      }`)).join(`
`);i.fragmentShader=`#define ON_GROUND
      varying vec2 vGround;
      ${o.map((d,c)=>`uniform sampler2D overlayMap${c}; uniform vec4 overlayArea${c}; uniform float overlayOpacity${c};`).join(`
`)}
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      ${a?(n?`#define GROUND_PHONE
`:"")+Nl:""}
      ${a?ir:""}
      ${a?sa:""}
      `+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      ${s}
      {
        float dist=length(vViewPosition);
        float luma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        ${a?`float classLuma;
        vec3 classed=groundNear(vGround,classLuma,dist);
        // The sheet only says how much lighter or darker than the average of its class the ground is.
        classed*=mix(1.,clamp(luma/classLuma,.45,1.6),.8);
        // From the air the sheet itself comes back in part, without its cast: the borders of the classes soften and the woods brighten.
        classed=mix(classed,diffuseColor.rgb*vec3(1.05,.92,.68),.2*smoothstep(40.,170.,dist)+.35*smoothstep(180.,600.,dist));
        // Concrete on a steep bank is a retaining wall: streaks of water run down it.
        vec3 faceNormal=transpose(mat3(viewMatrix))*normalize(vNormal);
        float faceSteep=1.-clamp(faceNormal.y,0.,1.);
        // The 2 m class cells spill over the lip of the roadway onto the bank below.
        vec3 earth=vec3(.132,.115,.077)*clamp(luma/.14,.6,1.4)*(1.+gHeight*.7);
        classed=mix(classed,earth,gAsphalt*smoothstep(.055,.19,faceSteep));
        float streak=n2(vec2(dot(vGround,vec2(-faceNormal.z,faceNormal.x))*4.,dot(vGround,faceNormal.xz)*.12))*.65+.35*n2(vec2(dot(vGround,vec2(-faceNormal.z,faceNormal.x))*17.,3.));
        classed*=1.-.42*streak*smoothstep(.2,.35,faceSteep)*gConcrete*(1.-smoothstep(60.,160.,dist));
        // The large pitches (the flag of the class raster) are saturated green on the sheet: they keep it, with the grain of a lawn.
        float turf=gTurf*smoothstep(1.15,1.45,diffuseColor.g/max(diffuseColor.r,.01));
        vec3 sheet=diffuseColor.rgb*max(.5,1.+gHeight*.5);
        diffuseColor.rgb=mix(classed,sheet,turf);`:`
        float woody=1.-smoothstep(.07,.16,luma);
        float far=smoothstep(120.,900.,dist)*(1.-smoothstep(3000.,7000.,dist));
        float crowns=(n2(vGround*.16+1.7)-.5)*.5+(n2(vGround*.42+8.3)-.5)*.35;
        diffuseColor.rgb*=1.+crowns*woody*(.45+far)*(.4+far);`}
        ${a?`diffuseColor.rgb=streets(diffuseColor.rgb,vGround,dist,faceSteep);
        vec4 square=squareGround(vGround,clamp(.55*max(length(dFdx(vGround)),length(dFdy(vGround))),.001,.7));
        diffuseColor.rgb=mix(diffuseColor.rgb,square.rgb,square.a);`:""}
      }`),a&&(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Wn+Ul+(n?"":jl)))}});Te("lastroni",(e,t,o,a=!1)=>{e.customProgramCacheKey=()=>"lastroni-"+a,e.onBeforeCompile=n=>{n.uniforms.groundDetail=ne("suolo-dettaglio"),n.uniforms.alignment={value:new to(...t,...o)},n.vertexShader=`varying vec2 vPaving; uniform vec4 alignment;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 p=(modelMatrix*vec4(position,1.)).xz-alignment.xy;
        vPaving=vec2(dot(p,alignment.zw),dot(p,vec2(-alignment.w,alignment.z)));`),n.fragmentShader=`varying vec2 vPaving;
      uniform sampler2D groundDetail;
      float stoneHash(vec2 p) {
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 p=vPaving;
        vec2 size=${a?"vec2(.4)":"vec2(1.2,.6)"};
        vec2 q=p/size;
        ${a?"diffuseColor.rgb*=mix(1.,.59,mod(dot(floor(p*.5),vec2(1.)),2.));":"q.x+=.5*mod(floor(q.y),2.);"}
        vec2 pixel=max(fwidth(p)*.5,vec2(.001));
        float detail=1.-smoothstep(.06,.32,max(pixel.x,pixel.y));
        float grit=texture2D(groundDetail,p/1.5).a-.5;
        float stain=texture2D(groundDetail,p/15.).a-.5;
        vec2 edge=(.5-abs(fract(q)-.5))*size+grit*.009;
        vec2 joint=(1.-smoothstep(vec2(.003)-pixel,vec2(.003)+pixel,edge))*min(.003/pixel,1.);
        vec2 bevel=(1.-smoothstep(vec2(.012)-pixel,vec2(.012)+pixel,edge))*min(.012/pixel,1.);
        float mortar=max(joint.x,joint.y), lip=max(bevel.x,bevel.y)-mortar;
        float tint=stoneHash(floor(q))-.5;
        float dirty=(1.-smoothstep(.0,.08,min(edge.x,edge.y)))*smoothstep(-.05,.25,-stain+grit*.4);
        vec2 spot=p*4.;
        float speck=stoneHash(floor(spot));
        float gum=step(.93,speck)*(1.-smoothstep(.025,.079,length(fract(spot)-.5)+grit*.03))
          *(1.-smoothstep(.004,.023,max(pixel.x,pixel.y)));
        diffuseColor.rgb*=max(.25,1.+.89*grit+.34*stain+detail*(.28*tint-.54*mortar+.17*lip-.19*dirty)-.44*gum);
      }`)}});Te("acqua",(e,t)=>{const o=a=>({value:new Ot(a)});e.onBeforeCompile=a=>{Object.assign(a.uniforms,{seconds:ne("secondi"),lips:{value:Array.from({length:64},(n,i)=>new Pt(...t[i]??[-1,0]))},deep:o("#424637"),shallow:o("#958264"),horizon:o("#deebef"),zenith:o("#779ac1"),foamColor:o("#e4ebe5")}),a.vertexShader=`varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      attribute float depth; attribute float lane;
      `+a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 river = uv; vDepth = depth; vLane = lane;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vWater = (modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=`uniform float seconds; uniform vec2 lips[64]; uniform vec3 deep, shallow, horizon, zenith, foamColor;
      varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      `+a.fragmentShader.replace("#include <color_fragment>",`
        float u=river.x, s=river.y+seconds*1.1;
        float dp=max(vDepth,0.);
        if (dp<.01) discard;
        // A shared wave phase keeps the reflections continuous where the two rivers meet.
        vec2 wp=vWater.xz;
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
        float d=-9.;
        for (int i=0;i<64;i++) if (abs(lips[i].x-vLane)<.5) { float t=lips[i].y-river.y; if (t>-.6 && t<14.) d=t; }
        float streak=n2(vec2(u*5.5,s*.7))*.6+n2(vec2(u*13.,s*1.9))*.4;
        float drop=smoothstep(-.2,.35,d)*(1.-smoothstep(.5,1.2,d));
        float foam=smoothstep(.23,.9,d)*(1.-smoothstep(1.1,5.2,d+(streak-.5)*5.5+h*.6));
        float lace=shore*smoothstep(.55,.85,wobble)*.34;
        float fizz=n2(vec2(u*19.,s*6.));
        float whiteness=clamp(drop*(.18+streak*.86)+foam*(.11+streak*.48+fizz*.39)+lace,0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,foamColor,whiteness);
        // Keep exposed shallow margins visible through the water, as in the March view of the confluence.
        diffuseColor.a=smoothstep(.0,1.1,dp)*mix(.8,1.,depthT);
        float mirror=fres*(1.-whiteness)*(.6+.4*depthT);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,sky*(.85+.3*smoothstep(.2,.9,h*.5+.5)),clamp(mirror,0.,.85));
        #include <opaque_fragment>`)}});Te("lastricato",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float style; varying float vStyle; varying vec2 vStone;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStyle=style; vStone=uv;`),t.fragmentShader=`varying float vStyle; varying vec2 vStone;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      `+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        bool arcs=vStyle>.5 && vStyle<1.5;
        bool band=vStyle>6.5, seamless=vStyle>5.5 && !band;
        bool setts=arcs || (vStyle>4.5 && !seamless && !band);
        float worn=step(.2,fract(vStyle+.05));
        vec2 size=setts?vec2(.1):band?vec2(1000.,.66):vStyle>3.5?vec2(1./3.):vStyle>2.5?vec2(.3,.6):vec2(.55,.27);
        vec2 q=vStone/size, pixel=fwidth(q);
        if (arcs) {
          // Circular courses with radial joints, staggered by half a stone.
          float x=mod(vStone.x+.7,1.4)-.7;
          q.y+=sqrt(1.12-x*x)/size.y;
          q.x-=(fract(q.y)-.5)*x;
        }
        if (band) q.x=.5;
        if (vStyle<2.5) q.x+=.5*mod(floor(q.y),2.);
        float detail=1.-smoothstep(.32,1.35,max(pixel.x,pixel.y));
        vec2 edge=.5-abs(fract(q)-.5);
        float chip=h21(floor(vStone*96.))-.5;
        float gap=min(edge.x,edge.y)+(setts?.045:.009)*chip;
        float joint=1.-smoothstep(.0,setts?mix(.10,.17,worn):.027,gap);
        float shade=h21(floor(q))-.5, hue=h21(floor(q)+71.)-.5;
        vec3 stone=vec3(shade*(setts?.52:.29))+hue*vec3(.21,.015,-.09);
        if (!setts && (vStyle>2.5 || vStyle<.5)) stone*=.38;
        stone*=mix(1.,.42,worn);
        // Worn setts: rounded stones, and gaps that are pale with mortar in some patches and dark with moss in others.
        float mortar=smoothstep(.3,.7,.5+.5*sin(1.7*vStone.x+2.*sin(1.1*vStone.y)));
        if (setts) stone+=worn*(.12*smoothstep(.05,.4,gap)-.07);
        vec3 seam=setts?mix(vec3(.32),mix(vec3(-.44,-.34,-.5),vec3(.16),mortar),worn):vec3(-.33);
        if (seamless) { stone=vec3(.55*chip*(1.-smoothstep(.004,.03,max(fwidth(vStone.x),fwidth(vStone.y))))); joint=0.; }
        if (vStyle>2.5 && vStyle<3.5)
          stone+=.09*cos(vStone.x*125.664)*(1.-smoothstep(.03,.16,pixel.x));
        diffuseColor.rgb*=1.+detail*(stone+chip*.09+joint*seam);
      }`)}});Te("ciottoli-ad-anello",(e,t,o)=>{e.onBeforeCompile=a=>{a.vertexShader=`varying vec2 paving;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 paving=(modelMatrix*vec4(position,1.)).xz-vec2(`+t+","+o+");"),a.fragmentShader=`varying vec2 paving;
`+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float row=length(paving)*6.;
      float count=floor((floor(row)+.5)*4.5);
      float col=atan(paving.y,paving.x)*count/6.283185+mod(floor(row),2.)*.5;
      vec2 cell=vec2(col,row);
      vec2 edge=abs(fract(cell)-.5);
      float joint=smoothstep(.39,.5,max(edge.x,edge.y));
      float seed=fract(sin(dot(floor(cell),vec2(65.22,7.597)))*458.4345);
      float detail=1.-smoothstep(.2,1.3,fwidth(row));
      diffuseColor.rgb*=1.+detail*((seed-.5)*.49-joint*.34);
    `)}});Te("stralli",(e,t)=>{e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a*=min(.6,75./distance(cameraPosition,vec3(${t.map(a=>a.toFixed(2))})));`)},e.customProgramCacheKey=()=>"stralli-"+t});const ze=new URLSearchParams(location.search),Ol=location.pathname;window.addEventListener("popstate",()=>{location.pathname!==Ol&&location.reload()});const lt=new ln,Rn=50;let Ga=0;function Nt(e){const t=Ga=Math.max(Ga,Math.round(e));V("loading-progress").value=t,V("loading-percent").textContent=t+"%"}lt.onProgress=(e,t,o)=>Nt(Rn*t/o);function Fo(e,t){return Nt(e),V("loading-phase").textContent=t,new Promise(o=>requestAnimationFrame(()=>setTimeout(o,0)))}function Bl(e){return Nt(e),gn()}async function Vl(e,t){lt.itemStart(e);try{const o=await fetch("./"+e);if(!o.ok)throw new Error("Dati mancanti · "+e);return await t(o)}finally{lt.itemEnd(e)}}function Hl(e,t=!1){return ia("./data/"+e+".webp",lt,t)}const Lo=e=>new URL("./data/"+e+".webp",location.href).href;async function Gl(){async function e(){const _=await Sr();_&&(document.body.dataset.ready?be.offerUpdate(_):qn(_))}e();const t=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),o=t||innerWidth<700,a=V("rotate"),n=matchMedia("(orientation:portrait)");let i=0,s=!0,d=()=>{};function c(){const _=t&&n.matches;_&&!a.open?(d(),a.showModal()):!_&&a.open&&a.close(),i=0}a.addEventListener("cancel",_=>_.preventDefault()),n.addEventListener("change",c),window.addEventListener("resize",c),c();const r=new fi({canvas:V("view"),alpha:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!1,r.shadowMap.type=hi;const l=new pi,f=new on(59,1,.4,13500),h=ze.has("scala")?oe(Number(ze.get("scala"))||1,.3,1):void 0,p=h===void 0&&o&&(!ze.has("check")||ze.has("dinamica"))?ol():null;let v=h??1;const u=()=>v*Math.min(devicePixelRatio,o?1.35:1.75,Math.sqrt((o?13e5:37e5)/(innerWidth*innerHeight)));function g(){r.setPixelRatio(u()),r.setSize(innerWidth,innerHeight,!1),f.aspect=innerWidth/innerHeight,f.fov=oe(59/Math.min(1,f.aspect)**.35,59,80),f.updateProjectionMatrix()}window.addEventListener("resize",g),g();const w=r.domElement;w.addEventListener("webglcontextlost",()=>En("Grafica sospesa. Ricarica la scena per riprendere il volo.")),w.addEventListener("webglcontextrestored",()=>location.reload()),Zs();const k=ne("secondi");k.value=0;const x=zr(r,f,o,k),m=Pa(r,lt,o),y=["city","corso","collegamento","nord","est","valley"],S=Promise.all([...y.map(_=>m.load(_)),m.load("sky",!1)]);S.catch(()=>{});const $="citta/",b=new URL("./"+$,location.href).href,T=Ki(b),R=async(_,K)=>{lt.itemStart(_);try{return await K(_)}finally{lt.itemEnd(_)}},A=await Vl($+(o?ki:zi),_=>_.json()),{files:D}=A,N=!o&&A.pages?.length?Ka(()=>import("./pagine-DPpZ0Y_a.js"),__vite__mapDeps([2,1,3,4,5,6,7]),import.meta.url).catch(_=>{console.warn("Uso le anteprime per i dettagli locali",_)}):void 0,q=R(A.blocks[0].file,_=>T.read(_));q.catch(()=>{});let O=()=>{};const Y=new Promise(_=>{O=_}).then(()=>fetch(b+D.mappa)).then(_=>_.blob()).then(_=>createImageBitmap(_)),[C,I,B,E,z]=await Promise.all([R("branches.webp",()=>Qt("foglie",Ea,Lo("branches"),o)).then(Ua),Xi(A.textures,Hl,_=>ia(b+_,lt)),R(D.collisioni,T.plain),R(D.piante,T.read),R(D.strade,T.read)]);await Fo(Rn,"Preparazione del terreno…");const F=await S,P=F.pop();m.dispose();const j=new Map(y.map((_,K)=>[_,F[K]]));for(const[_,K]of j)K.colorSpace=Tt,K.anisotropy=4,ne(_).value=K;P.colorSpace=Tt,P.wrapS=an,await Ta(r,[C,...I.filter(_=>_!==null),...j.values(),P]);const U=ne("ovest"),L=ne("ovest-opacita");U.value=j.get("valley"),L.value=0;let W,Z;function te(_,K){const Be=Math.max(0,Math.abs(_-Bt.x)-Bt.width/2),De=Math.max(0,Math.abs(K-Bt.z)-Bt.depth/2);if(Z||Math.hypot(Be,De)<=950)return Z??=(()=>{const fe=Pa(r,new ln,o);return fe.load("ovest").finally(fe.dispose)})().then(async fe=>(fe.colorSpace=Tt,fe.anisotropy=4,await Ta(r,[fe]),U.value=fe,W=performance.now(),!0)).catch(fe=>(console.error("Impossibile caricare l’ortofoto ovest",fe),!1))}const ee={offsets:Float32Array.from(z.streams["long:4"]),segments:z.streams["float:32"]};sr(ee),Ns();const M=Qi(A,I,_=>j.get(_),A.textures),{hour:H,day:J}=ur(ze),{sky:le,light:G,setTime:he,shade:Se}=yr(l,o,P,H,J);l.add(...es(A)),Wl(l,E.streams["float:40"],o,C),await Fo(60,"Preparazione degli edifici…");const Q=Ds(B),X=new Dr(Q.floor,[],ct),ye=ll(ee),We=(_,K)=>ye(_,K,7)&&Q.footway(_,K)>Q.floor(_,K)+.06;let ge=(_,K)=>!1;const we=Promise.all([Qt("classi",rl,Lo("suolo")),T.plain(D.coperto)]).then(([_,K])=>(ge=dr(K),sl(_))),Fe=wl(l,Q.floor,(_,K)=>ye(_,K,.9)||ge(_,K)||Q.obstacle(_,K)>-1/0||We(_,K),o,we,Qt("foglie",Ea,Lo("erba"),!1).then(Ua));Object.assign(X.airspace,Q);const se=new os(l,A,M,T.read,o?{ask:150,drop:350}:{ask:300,drop:600});N?.then(_=>{_&&(se.pages=new _.Pages(A,M,_.pageSource(r,b),K=>r.initTexture(K)))}),await se.open(q);let Le=!1;const de=()=>T.plain(D.cielo).then(_=>Qt("cielo",Os,_)).then(Bs).then(()=>{Le=!0},_=>console.warn(_));ze.has("check")&&(await de(),Aa(0,!0),await Fe);const xe=x.compile(ts(A,M),l);function Ce(_,K="centro"){X.reset(_,K),r.shadowMap.needsUpdate=!0,i=0}const be=Kr(X,f,Rr(Y),Ce,H,he),$e=ze.get("view")?.split(",").map(Number),Oe=Number(ze.get("t")),Ne=ze.get("luogo"),ce=Ne==="piazza-bilotti"?dt.find(_=>_.name==="Piazza Bilotti"):[...ut,...vt,...mt].find(_=>_.id===Ne),ae=ze.has("corso")?"corso":"centro",ue=ze.has("piedi");if(ue&&(ze.has("tour")||!$e&&!ce&&ae==="centro")){const _=jt.find(K=>K.id===ze.get("piedi"))??jt[0];X.land(Ut(_.at)),ze.has("tour")&&X.walker&&(X.walker.guided=_.at)}else if(ze.has("tour"))Ce(0,ae),X.elapsed=0;else if($e?.length===5&&$e.every(Number.isFinite)){const[_,K,Be,De,fe]=$e,[gt,mo]=_r(ct,_,Be);Ce({x:gt,y:oe(K,180,550),z:mo,heading:De,pitch:oe(fe,-90,90)}),ue&&X.land()&&(X.pose.pitch=oe(fe,-88,75))}else ce?(Ce(ce.pose),ue&&X.land(ce.walk)):ue&&ae==="corso"?(Ce(0,"corso"),X.land(dt[0].walk)):Number.isFinite(Oe)&&Ce(oe(Oe,0,et),ae);async function tt(_,K){Ce(_,K),await ot()}async function ot(_,K){const{x:Be,y:De,z:fe}=X.pose;G(Be,fe,r.shadowMap,performance.now(),se),se.update(new re(Be,De,fe)),await se.settled(_,K),r.shadowMap.needsUpdate=!0}ze.has("check")&&Object.assign(window,{sim:{flight:X,renderer:r,scene:l,camera:f,blocks:se,downloaded:()=>T.total.bytes,visit:tt,settle:ot,walkAt:Ut,setTime:he,resolution:()=>({scale:v,level:p?.level}),waitForWest:()=>te(X.pose.x,X.pose.z)??Promise.resolve(!1),westOpacity:()=>L.value}}),d=be.input.clear,await ot(ze.has("check")?void 0:120,_=>Nt(62+30*_)),await Fo(94,"Preparazione della vista…"),await xe,await Bl(98),document.addEventListener("visibilitychange",()=>{be.input.clear(),i=0,document.hidden||e()});let ft=X.walker,ht=-1/0,_e=!1;r.setAnimationLoop(_=>{const K=i?(_-i)*.001:0;if(i=_,a.open||be.paused()||document.hidden){i=0;return}if(p){K===0&&p.interrupt();const ra=K>0?p.frame(K*1e3):p.scale;ra!==v&&(v=ra,g())}K>0&&X.step(X.elapsed===null?Math.min(K,.1):K,be.input.read());const Be=X.walker?.12:.4;f.near!==Be&&(f.near=Be,f.updateProjectionMatrix());const{x:De,y:fe,z:gt,heading:mo,pitch:Un}=X.pose;te(De,gt),W!==void 0&&(L.value=oe((_-W)/420,0,1),L.value===1&&(W=void 0));const jn=X.walker&&X.walker===ft&&K>0;f.position.set(De,jn?fe+(f.position.y-fe)*Math.exp(-K*17):fe,gt),ft=X.walker,f.rotation.set(Un*Pe,-mo*Pe,0,"YXZ"),le.position.copy(f.position),G(De,gt,r.shadowMap,_,se),_-ht>120&&(se.update(f.position),ht=_,se.failures>=12&&!_e&&be.say("I dettagli della città non arrivano · Controlla la rete o ricarica la pagina",9e3),_e=se.failures>=12),se.stale(_,X.speed<1)&&(r.shadowMap.needsUpdate=!0),s||se.pages?.frame(),k.value+=Math.min(.1,K),Le&&Aa(_),x(l,se,Se,fe-X.floor(De,gt)),s&&(s=!1,Nt(100),V("loading").hidden=!r.getContext().isContextLost(),V("hud").hidden=ze.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),O(),Le||de(),i=0),be.update(_,K)})}function En(e){const t=V("loading");if(t.hidden=!1,V("loading-meter").hidden=!0,V("loading-phase").textContent=e,!t.querySelector("button")){const o=document.createElement("button");o.className="primary",o.textContent="Riprova",o.onclick=()=>location.reload(),t.appendChild(o);const a=document.createElement("a");a.href="./index.html?sito",a.textContent="Torna al sito",t.appendChild(a)}}Gl().catch(e=>{Cn||(console.error(e),En("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili."))});export{Ys as t,Ks as w};
