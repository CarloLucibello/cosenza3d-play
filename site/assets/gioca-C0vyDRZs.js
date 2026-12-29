const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-CXuI6Cxv.js","./three-BiNbasmO.js","./pagine-CyBSJTwK.js","./modulepreload-polyfill-B5Qt9EMX.js","./preload-helper-PPVm8Dsz.js","./links-D89TUpeR.js","./geo-BjWIKCOo.js","./gps-CEH0fPxO.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as Qa}from"./preload-helper-PPVm8Dsz.js";import{C as Ot,V as ce,E as Hn,Q as Gn,M as Xo,D as po,T as Za,L as Kn,a as Yn,b as Xn,c as Qo,d as Ft,P as Qn,G as Ja,B as en,e as Zo,I as Jo,f as tn,g as qt,h as Io,S as Wo,i as on,j as Zn,k as ot,l as ea,m as Jn,n as an,o as ei,U as ta,R as ti,H as nn,p as oa,q as aa,r as oi,F as ai,W as fa,s as ni,t as ii,u as _t,v as si,w as ri,x as sn,y as ha,z as li,A as to,J as rn,K as ci,N as ln,O as di,X as fi,Y as cn,Z as dn,_ as Ro,$ as uo,a0 as Re,a1 as hi,a2 as pi,a3 as ui,a4 as fn,a5 as vi,a6 as mi,a7 as gi}from"./three-BiNbasmO.js";import{d as me,o as St,e as kt,f as Ct,h as Ge,i as na,j as Ne,n as Rt,k as $t,l as pa,a as xi,m as Nt}from"./links-D89TUpeR.js";import{r as Pe,d as yi,c as wi,a as oo,l as go,o as Vt,s as hn,p as bi}from"./geo-BjWIKCOo.js";import{d as ki}from"./gps-CEH0fPxO.js";const oe=(t,e=0,o=1)=>Math.min(o,Math.max(e,t)),Se=(t,e,o)=>t+(e-t)*o,ut=t=>oe(t)**2*(3-2*oe(t));function $o(t,{x:e,z:o,cols:a,rows:n,step:i}){return(s,d)=>{const c=oe((s-e)/i,0,a-1),r=oe((d-o)/i,0,n-1),l=Math.min(Math.floor(c),a-2),f=Math.min(Math.floor(r),n-2),h=f*a+l,p=c-l,v=r-f;return p+v<=1?t[h]*(1-p-v)+t[h+1]*p+t[h+a]*v:t[h+a+1]*(p+v-1)+t[h+1]*(1-v)+t[h+a]*(1-p)}}const ua=t=>oe(t*.52-.52,-1.2,4.2);function zi(t,e,o,a){let n=1/0,i;for(let s=Math.max(1,e-4);s<=Math.min(t.length-1,e+5);s++){const d=t[s-1],c=t[s],r=c.x-d.x,l=c.z-d.z,f=oe(((o-d.x)*r+(a-d.z)*l)/Math.max(.001,r*r+l*l)),h=o-d.x-f*r,p=a-d.z-f*l,v=Math.hypot(h,p);if(v>=n)continue;n=v;const u=p*r-h*l>0?1:0,m=t.at(-1).along===0?1:0,y=Se(d.along,c.along,f),k=u===m&&y>-11&&y<40,x=d.walls?.[u],g=c.walls?.[u];i={from:v,side:u,y:Se(d.y,c.y,f),half:Se(d.half,c.half,f),wall:!k&&x&&g?[Se(x[0],g[0],f),Se(x[1],g[1],f)]:void 0}}return i}function Mi(t,e,o,a){const n=[];for(const[i,s]of e){const{from:d,y:c,half:r,wall:l}=zi(i,s,o,a),f=d-r,h=l?d-l[0]-1.5:-1;l&&h>=0?t=Math.max(t,Se(l[1]-.27,t,ut((h-1)/3))):n.push(l?Math.min(t,c+ua(f)):Se(Math.min(t,c+ua(f)),t,ut((f-3)/4)))}return Math.min(t,...n)}function Si(t,e,o){const{x:a,z:n,cols:i,rows:s,step:d,heights:c,waterAbove:r,banks:l,channels:f,owner:h,index:p}=t,v=$o(c,t),u=$o(r,t),m=(g,w)=>Math.min(s-2,Math.floor((w-n)/d))*i+Math.min(i-2,Math.floor((g-a)/d)),y=(g,w)=>l[m(g,w)]===1;return{ground:(g,w)=>{if(!o(g,w))return e(g,w);const _=v(g,w);if(!y(g,w))return _;const O=new Map,z=m(g,w);for(const M of[z,z+1,z+i,z+i+1])h[M]&&O.set(f[h[M]-1],p[M]);return Mi(_,O,g,w)},floor:(g,w)=>{if(!o(g,w))return-1/0;const _=u(g,w);return _>0?v(g,w)+_:-1/0},bank:y}}const Ci="indice-f37dc44d4e869d.json",qi="indice-7f433df0abec72.json",Ai=({zone:t,at:e})=>[e,...t].join(),Pi=1,Ti=2,Li=4,Fi=8,Eo=new Map,xo=new Map;function se(t){return xo.has(t)||xo.set(t,{value:null}),xo.get(t)}function Ie(t,e){if(Eo.has(t))throw new Error("Ricetta già presente · "+t);return Eo.set(t,e),(o,...a)=>((o.userData.recipe??=[]).push([t,...a]),e(o,...a),o)}function _i(t,e){for(const[o,...a]of e){const n=Eo.get(o);if(!n)throw new Error("Ricetta sconosciuta · "+o);n(t,...a)}return t.userData.recipe=e,t}const Di=t=>{const{r:e,g:o,b:a}=new Ot(t);return`vec3(${e.toFixed(4)},${o.toFixed(4)},${a.toFixed(4)})`},At=(t,e)=>`const vec3 ${t}[${e.length}]=vec3[${e.length}](${e.map(Di).join(",")});`,Ii=["#4d5b48","#5d4a3b","#6a403a","#b9b6ae","#8c8a84","#d6d3ca","#a89c8a","#3d4247"],Wi=["#f3f1ea","#e6dcc6","#6b4a34","#33363a"],Ri=["#8c8a84","#6e7377","#c9c5bb","#5e5147","#4a5b4f","#a39a8c","#d3b979","#3f4347"],$i=["#4a3426","#33363a","#5a4a3a","#6d7378"],Ei=["#d8d6d0","#8d9094","#6d4d36","#3f5545","#b9b3a6","#7b7e80"],Ui=`
  attribute vec4 bay;
  flat varying vec4 vBay;
  varying vec2 vWall;
  varying vec3 vWorld;
`,ji=`
  vBay=bay;
  vWall=uv;
  vWorld=(modelMatrix*vec4(transformed,1.)).xyz;
`,Bi=`
uniform sampler2D panorama;
uniform float panoramaOffset;
vec3 clouds(vec3 ray) {
  float azimuth=atan(ray.z,ray.x);
  vec2 uv=vec2(panoramaOffset-.5+azimuth*.15915494,asin(clamp(ray.y,0.,1.))*.63661977);
  return textureLod(panorama,uv,1.5).rgb*vec3(.85,1.02,1.06);
}
`,Oi=`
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
${At("shutterPalette",Ii)}
${At("framePalette",Wi)}
${At("rollerPalette",Ri)}
${At("doorPalette",$i)}
${At("garagePalette",Ei)}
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
`,Ni=t=>`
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
    ${t?"float grain=patches(m*7.);":"float grain=mix(patches(m*7.),patches(m*7.)*.6+patches(m*19.)*.4,1.-smoothstep(.004,.02,max(fwidth(gWx),fwidth(gWy))));"}
    gCol*=mix(.95,1.04,grain);
    ${t?"float mottle=patches(m*vec2(.9,.55));":"float mottle=patches(m*vec2(.9,.55))*.55+patches(m*vec2(3.1,2.3)+9.)*.45;"}
    gCol*=mix(1.-.13*(.4+gDirt),1.05,mottle);
    ${t?"":"gCol*=1.-.1*gDirt*smoothstep(.5,.9,patches(m*vec2(6.,.2)+4.));"}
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
`,Vi=new Map,va=32,pn=`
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
    #endif`};new Ot(.5,.37,.28);Ie("intemperie",(t,e)=>{t.onBeforeCompile=o=>{o.vertexShader=`varying vec3 vSpot;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),e==="plaster"&&(o.uniforms.patina=se("patina")),o.fragmentShader=`uniform sampler2D patina;
`+pn+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+eo[e])},t.customProgramCacheKey=()=>"weather-"+e});const yo=64;Ie("celle",(t,e)=>{const o=t.onBeforeCompile;t.onBeforeCompile=(n,i)=>{o.call(t,n,i),e&&(n.uniforms.historic=se("plaster"),n.uniforms.patina=se("patina"),n.fragmentShader=`uniform sampler2D historic;
`+n.fragmentShader.replace(eo.render,`if (vMapUv.y<4.) { ${eo.plaster}
        } else { ${eo.render} }`)),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        ${e?`if (vMapUv.y<4.) {
          vec2 plasterUv=vMapUv;
          if (plasterUv.x<0.) {
            float firstPlain=floor(-plasterUv.x/${va}.)-1.;
            plasterUv.x=mod(-plasterUv.x,${va}.)-.5;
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
      }`)};const a=t.customProgramCacheKey();t.customProgramCacheKey=()=>a+(e?"-mixed-cells":"-cells")});function un(t){t.uniforms.panorama=se("panorama"),t.uniforms.panoramaOffset=se("panorama-offset"),t.fragmentShader=Bi+t.fragmentShader}Ie("prospetto",(t,e)=>{t.onBeforeCompile=o=>{o.uniforms.signs=se("insegne"),o.vertexShader=Ui+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+ji),o.fragmentShader=Oi+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Ni(e)),un(o)},t.customProgramCacheKey=()=>"prospetto"+(e?"-phone":"")});Ie("parapetti",t=>{t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=pn+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      diffuseColor.rgb=c;`),un(e)},t.customProgramCacheKey=()=>"parapetti"});function Hi(t,e){return Vi.set(t,e),se(t).value=e,e}const wo=2048,bo=4096,Gi=9,ma=new Hn,Ki=new Gn;new Xo;const ga=new ce,xa=new ce,Yi=new Xo;function Xi(t,e,o){const a=Gi*e;return ga.set(t[a]/100,t[a+1]/100,t[a+2]/100),ma.set(t[a+4]/wo,t[a+3]/wo,t[a+5]/wo,"YXZ"),xa.set(t[a+6]/bo,t[a+7]/bo,t[a+8]/bo),o.compose(ga,Ki.setFromEuler(ma),xa)}function Qi(t,e){const o=new Float32Array(16*e);for(let a=0;a<e;a++)Xi(t,a,Yi).toArray(o,16*a);return o}function Zi(t){const e=new Worker(new URL(""+new URL("lettore-D_7YJnVe.js",import.meta.url).href,import.meta.url),{type:"module"}),o=new Map,a={bytes:0};let n=0;e.onmessage=({data:{id:s,content:d,bytes:c,error:r}})=>{const{resolve:l,reject:f}=o.get(s);o.delete(s),a.bytes+=c??0,d?l(d):f(new Error(r))},e.onerror=s=>{for(const{reject:d}of o.values())d(new Error("Lettura dei blocchi interrotta · "+s.message));o.clear()};const i=(s,d)=>new Promise((c,r)=>{const l=++n;o.set(l,{resolve:c,reject:r}),e.postMessage({id:l,url:t+s,plain:d})});return{total:a,read:s=>i(s),plain:s=>i(s,!0)}}const Ji={MeshLambertMaterial:Qo,MeshPhongMaterial:Xn,MeshBasicMaterial:Yn,LineBasicMaterial:Kn};async function es(t,e,o){return Promise.all(t.map(async({picture:a,photo:n,file:i,raw:s,name:d,settings:c,repeat:r})=>{const l=a?await e(a):i?await o(i):s?new po(Uint8Array.from(atob(s.data),f=>f.charCodeAt(0)),s.width,s.height):new Za;return Object.assign(l,c),r&&l.repeat.set(...r),s&&(l.needsUpdate=!0),d&&Hi(d,l),n?null:l}))}function ts({materials:t},e,o,a){return t.map(({type:n,params:i,maps:s,recipe:d})=>{const c=new Ji[n];for(const[r,l]of Object.entries(i)){const f=c[r];f instanceof Ot||f instanceof Ft?f.fromArray(l):c[r]=l}for(const[r,l]of Object.entries(s))c[r]=e[l]??o(a[l].photo);return d?_i(c,d):c})}const Dt=t=>(t.onUpload(()=>{t.array=null}),t);function os({streams:t},e,o){const a={};for(const[n,i]of Object.entries(e)){const[s,d]=n.split(":"),c=t[n],r=Number(d)/c.BYTES_PER_ELEMENT,l=c.subarray(i*r,(i+o)*r);if(c instanceof Float32Array)a[s]=Dt(new Zo(l,r));else{const f=Dt(new Zn(l,r));a[s]=new ot(f,3,0,!0),s==="position"&&(a.fine=new ot(f,2,2,!0))}}return a}function as(t,e,o){const{header:{materials:a,geometries:n,meshes:i,common:s=[]},streams:d}=t,c=new Map,r=({geometry:l,index:[f,h,p]})=>{const{at:v,count:u,sphere:m}=n[l],y=JSON.stringify(v),k=new en;c.has(y)||c.set(y,os(t,v,u));for(const[x,g]of Object.entries(c.get(y)))k.setAttribute(x,g);return k.setIndex(Dt(new Zo(d[f].subarray(h,h+p),1))),k.boundingSphere=new Wo(new ce(...m),m[3]),k};return o.push(...s.map(r)),i.map(l=>{const{name:f,material:h,matrix:p,flags:v,order:u,instances:m}=l,y=l.shared?o[l.geometry]:r(l),k=e.get(a[h]);let x;if(m){const g=new Jo(y,k,0),{count:w,at:_,pose:O,tint:z,sphere:M,box:q}=m;g.count=w;const C=O?Qi(d["long:36"].subarray(9*_,9*(_+w)),w):d["instances:64"].subarray(16*_,16*(_+w));g.instanceMatrix=Dt(new Io(C,16)),z!==void 0&&(g.instanceColor=Dt(new Io(d["tints:12"].subarray(3*z,3*(z+w)),3))),g.boundingSphere=new Wo(new ce(...M),M[3]),g.boundingBox=new on(new ce(...q),new ce(...q.slice(3))),x=g}else x=v&Li?new tn(y,k):new qt(y,k);return f&&(x.name=f),x.castShadow=!!(v&Pi),x.receiveShadow=!!(v&Ti),x.renderOrder=u??0,p.length===4?x.matrix.makeScale(p[3],p[3],p[3]).setPosition(p[0],p[1],p[2]):x.matrix.fromArray(p),x.matrixAutoUpdate=!1,x.matrixWorld.copy(x.matrix),x.visible=!1,x})}const ns=({lights:t})=>t.map(({color:e,intensity:o,distance:a,decay:n,at:i})=>{const s=new Qn(new Ot(...e),o,a,n);return s.position.set(...i),s});function is({programs:t},e){const o=new Ja;for(const{material:a,attributes:n,instanced:i,tinted:s,shaded:d,casts:c}of t){const r=new en;for(const[f,h]of n)r.setAttribute(f,new Zo(new Float32Array(3*h),h));const l=i?new Jo(r,e[a],1):e[a].type.startsWith("Line")?new tn(r,e[a]):new qt(r,e[a]);s&&(l.instanceColor=new Io(new Float32Array(3),3)),l.receiveShadow=!!d,l.castShadow=!!c,l.frustumCulled=!1,o.add(l)}return o}const ko=t=>new on(new ce(t[0],t[1],t[2]),new ce(t[3],t[4],t[5]));class ss{failures=0;bytes=0;pages;present;state;retry;missed;away;slack;zones;near;common=[];boxes;lit=new Set;arrivals=0;partial=!1;drawn=-1/0;coming=0;eye=new ce(1/0,0,0);scene;index;materials;gates;read;reach;constructor(e,o,a,n,i){this.scene=e,this.index=o,this.read=n,this.reach=i;const{blocks:s,gates:d}=o;this.materials=new Map(o.materials.map(({id:c},r)=>[c,a[r]])),this.gates=new Map(d.map((c,r)=>[Ai(c),r])),this.present=s.map(()=>[]),this.state=s.map(()=>"absent"),this.retry=s.map(()=>0),this.missed=s.map(()=>0),this.away=new Float32Array(s.length),this.slack=new Float32Array(s.length),this.near=new Uint8Array(d.length),this.zones=d.map(({zone:c})=>c.length===4?new Wo(new ce(...c),c[3]):ko(c)),this.boxes=s.map(c=>c.cast?ko(c.box):null)}async open(e){this.state[0]="coming",this.place(0,await e)}get loaded(){return this.state.filter(e=>e==="here").length}get pending(){return this.missing(1/0)+(this.pages?.pending??0)}missing(e){return this.wanted().filter(o=>this.state[o]!=="here"&&!this.retry[o]&&(e===1/0||this.slack[o]<0&&this.away[o]<e)).length}wanted(){const e=[];for(let o=1;o<this.state.length;o++)(this.lit.has(o)||this.slack[o]<this.reach.ask)&&e.push(o);return e}update(e){this.eye.copy(e),this.slack.fill(1/0),this.away.fill(1/0);const{gates:o}=this.index;for(let a=0;a<o.length;a++){const n=this.zones[a].distanceToPoint(e),{at:i,blocks:s}=o[a];for(const d of s)this.away[d]=Math.min(this.away[d],n),this.slack[d]=Math.min(this.slack[d],n-i)}this.fetch();for(let a=1;a<this.state.length;a++)this.state[a]==="here"&&this.slack[a]>this.reach.drop&&!this.lit.has(a)&&this.drop(a);this.pages?.update(e,a=>this.state[a]==="here")}fetch(){const e=performance.now(),o=this.wanted().filter(n=>this.state[n]==="absent"&&this.retry[n]<=e),a=n=>this.slack[n]<0?this.away[n]:this.slack[n]<this.reach.ask?1e4+this.slack[n]:1e5;o.sort((n,i)=>a(n)-a(i));for(const n of o){if(this.coming>=10)break;this.ask(n)}}async ask(e){this.state[e]="coming",this.coming++;try{const o=await this.read(this.index.blocks[e].file);this.place(e,o),this.retry[e]=this.missed[e]=this.failures=0}catch(o){console.warn(o instanceof Error?o.message:o),this.failures++,this.state[e]="absent",this.retry[e]=performance.now()+15e3*2**Math.min(this.missed[e]++,4)}finally{this.coming--}this.fetch()}place(e,o){const a=as(o,this.materials,this.common),n=o.header.gates.map(i=>this.gates.get(i)+1);this.present[e]=a.map((i,s)=>{const{gates:d,flags:c,box:r}=o.header.meshes[s];return this.scene.add(i),{mesh:i,gates:d.map(l=>Math.sign(l)*n[Math.abs(l)-1]),hidden:!!(c&Fi),box:i.castShadow&&r?ko(r):void 0}}),this.state[e]="here",this.bytes+=this.index.blocks[e].bytes,this.present[e].some(i=>i.box)&&this.arrivals++}drop(e){const o=new Set(this.common);for(const{mesh:a}of this.present[e]){a.removeFromParent();const{geometry:n}=a;o.has(n)||n.dispose(),a instanceof Jo&&a.dispose()}this.present[e]=[],this.state[e]="absent",this.bytes-=this.index.blocks[e].bytes}shine(e){this.lit.clear(),this.boxes.forEach((o,a)=>{o&&e.intersectsBox(o)&&this.lit.add(a)}),this.eye.x<1/0&&this.update(this.eye)}lacking(){return[...this.lit].some(e=>this.state[e]!=="here"&&!this.retry[e])}stale(e,o){return!this.arrivals||this.lacking()?!1:this.partial||e-this.drawn>(o?500:5e3)}cast(e,o=!1){o||(this.arrivals=0,this.partial=this.lacking(),this.drawn=performance.now());for(const a of this.present)for(const{mesh:n,box:i}of a)n.visible=n.castShadow=!!i&&e.intersectsBox(i)}seen(e){const{gates:o}=this.index;for(let a=0;a<o.length;a++)this.near[a]=Number(this.zones[a].distanceToPoint(e)<o[a].at&&o[a].blocks.every(n=>this.state[n]==="here"));for(const a of this.present)for(const{mesh:n,gates:i,hidden:s}of a)n.visible=!s&&i.every(d=>d>0?this.near[d-1]===1:this.near[-d-1]===0)}async settled(e=1/0,o){const a=this.missing(e);for(let n=a;n>0;n=this.missing(e))o?.(1-n/a),await new Promise(i=>setTimeout(i,15));this.pages?.update(this.eye,n=>this.state[n]==="here")}}const ya=-1353.9,wa=-2248.4,vn=106,ba=110,mn=Math.PI/180,ka=Math.sin(vn*mn),za=Math.cos(vn*mn),rs=[252.97,252.54,251.71,250.7,249.53,248.35,247.18,246,244.71,243.77],gn=[253.02,252.88,252.68,252.28,251.8,251.25,250.65,250.1,249.6,249.12,248.5],ls=[256.6,257,257.7,257.6,257.55,257.35,256.4],zt=13,xn=68,ao=(t,e)=>{const o=Math.max(0,Math.min(e/12,t.length-1.0001)),a=Math.floor(o);return Se(t[a],t[a+1],o-a)},cs=t=>ao(rs,t),yn=(t,e)=>[(t-ya)*ka-(e-wa)*za,(t-ya)*za+(e-wa)*ka],Ht=(t,e,o,a)=>ut(Math.min(1,Math.max(0,Math.min(t-e,o-t)/a)));function ds(t){return(e,o)=>{const[a,n]=yn(e,o);if(a<-8||a>124||n<-17||n>22)return t(e,o);const i=t(e,o);return n<zt?Se(i,ao(gn,a),Ht(a,-8,124,8)*Ht(n,-17,zt+4,4)):Se(i,ao(ls,a),Ht(a,-8,xn+6,6)*Ht(n,zt-5,22,5))}}function fs(t){const e=cs,o=(i,s,d)=>{const[c,r]=yn(i,s);return c>=0&&c<=(d?ba+6:ba)&&Math.abs(r)<(d?10:4)?e(c)-(d?.45:0):d&&c>-6&&c<xn+4&&r>=zt-1&&r<zt+4?r<zt+2.4?Math.min(t(i,s),ao(gn,c)-.3):t(i,s)-.3:t(i,s)};return{terrain:(i,s)=>o(i,s,!0),floor:(i,s)=>o(i,s,!1),bed:e}}function hs(t){return e=>{if(e<=t[0][0])return t[0][1];for(let o=1;o<t.length;o++){if(e>t[o][0])continue;const[a,n]=t[o-1],[i,s]=t[o];return n+(s-n)*(e-a)/(i-a)}return t[t.length-1][1]}}function ps(t,e,o){let a=0,n=1/0,i=0,s=0;for(let d=1;d<t.length;d++){const c=t[d-1],r=Math.hypot(t[d][0]-c[0],t[d][1]-c[1]),l=(t[d][0]-c[0])/r,f=(t[d][1]-c[1])/r,h=(e-c[0])*l+(o-c[1])*f,p=(o-c[1])*l-(e-c[0])*f,v=Math.max(d>1?-h:0,d<t.length-1?h-r:0,0),u=Math.hypot(p,v);u<n&&(n=u,i=a+Math.max(d>1?0:h,Math.min(d<t.length-1?r:h,h)),s=p),a+=r}return{s:i,t:s}}function us({axis:t,w:e,length:o,start:a,end:n,ya:i,yb:s,ha:d,hb:c,profile:r},l,f){const{s:h,t:p}=ps(t,l,f);return h<-a||h>o+n||Math.abs(p)>e/2-.45?-1/0:h<0?i+(d-i)*(-h/a):h>o?s+(c-s)*((h-o)/n):r(h)}function vs(t){return(e,o)=>{let a=-1/0;for(const n of t)a=Math.max(a,us(n,e,o));return a}}const ms=.01,gs=(t,e,o,a=t(e,o))=>Math.hypot(t(e+.2,o)-a,t(e,o+.2)-a)>.16;function xs({inside:t,blocked:e,deck:o,floor:a,ground:n,banks:i,trunk:s,steps:d,sidewalk:c}){return(r,l)=>{if(!t(r,l)||e(r,l)>-1/0)return-1/0;const f=o(r,l);if(f>-1/0)return f;const h=a(r,l);if(i(r,l)>-1/0||h>n(r,l)+.01||s(r,l))return-1/0;const p=d(r,l);return p<=h&&gs(a,r,l,h)?-1/0:Math.max(h,p,c(r,l))}}const ys=1,rt=["plain","overhead","tread","barrier","furniture","posts"],Ma=[3,1,5,9,2,2],ws=["terrain","riverbed","water",...rt,"holes","rasters","trunks","pavements","decks"],bs=[!1,!1,!1,!0,!0,!0],ks=[1,2,3,4,6,8,10,13,17,22,30,40,60,90],zs=Uint8Array.from({length:1021},(t,e)=>1+ks.filter(o=>e>=o).length),et=-32768,ia=[32,8,8],Ms=32767,Ss=.25;class re{constructor(e){this.b=e}p=0;get done(){return this.p>=this.b.length}byte(){return this.b[this.p++]}varint(){let e=0,o=1,a;for(;(a=this.b[this.p++])>127;)e+=(a&127)*o,o*=128;return e+a*o}zig(){const e=this.varint();return e%2?-(e+1)/2:e/2}}function Sa(t){const e=new re(t),o=e.varint(),a=Array.from({length:o},()=>e.varint());let n=e.p;return a.map(i=>t.subarray(n,n+=i))}class Xe{constructor(e,o,a){this.lo=e,this.hi=o,this.overflow=a}static of(e,o,a){return new Xe(new re(e),new re(o),a)}next(){const e=this.lo.byte()|this.hi.byte()<<8,o=e>=65280?this.overflow.varint():e;return o%2?-(o+1)/2:o/2}}const zo=18,Mo=20;function Cs(t,e,o,a){const{cols:n,rows:i}=t,s=n+4,d=new re(a[0]),c=a[1],r=new Int16Array(s*(i+2)).fill(et),l=new Uint8Array(s*(i+2)),f=new Float32Array(n*i),h=new re(a[2]),p=new re(a[3]),[v,u,m,y,k]=e,x=[],g=[];let w=0,_=-1,O=0,z=h.done?-1:h.varint(),M=0,q=0,C=0;for(let L=0;L<i;L++){w+=d.zig(),_+=d.zig(),x.push(w),g.push(_);const B=(L+2)*s+2;for(let G=w;G<=_;G++){const A=B+G,I=r[A-1],V=r[A-s],U=r[A-s-1],S=r[A-s+1],D=r[A-2],F=r[A-2*s];let N=0,$;for(I>et&&V>et&&U>et&&S>et&&D>et&&F>et?(N=zs[l[A-1]+l[A-s]+l[A-s+1]+l[A-2]],$=I+(v*(V-I)+u*(U-I)+m*(S-I)+y*(D-I)+k*(F-I)+32>>6)):$=I>et?I:V>et?V:0;C<=24;)q|=c[M++]<<24-C,C+=8;const W=Math.clz32(~q);let E;if(W<zo){const Q=o[N];q<<=W+1,E=W<<Q|(Q?q>>>32-Q:0),q<<=Q,C-=W+1+Q}else{for(q<<=zo,C-=zo;C<=24;)q|=c[M++]<<24-C,C+=8;E=q>>>32-Mo,q<<=Mo,C-=Mo}const X=E>>>1^-(E&1);r[A]=$+X,l[A]=Math.min(255,Math.abs(X));let ee=0;O++===z&&(ee=p.zig(),z=h.done?-1:z+1+h.varint()),f[L*n+G]=(r[A]*100+ee)/1e3}}const b=x.map((L,B)=>L<=g[B]),j=L=>{for(let B=0;;B++){if(L-B>=0&&b[L-B])return L-B;if(L+B<i&&b[L+B])return L+B}};for(let L=0;L<i;L++){const B=j(L);B!==L?f.copyWithin(L*n,B*n,B*n+n):(f.fill(f[L*n+x[L]],L*n,L*n+x[L]),f.fill(f[L*n+g[L]],L*n+g[L]+1,L*n+n))}return f}function qs(t,e){const o=Int32Array.from(t.flatMap(n=>[n,n+1,n+e,n+e+1])).sort(),a=[];for(const n of o)n!==a.at(-1)&&a.push(n);return a}function As(t,e){const{cols:o,rows:a}=t,n=new re(e[0]),i=new re(e[1]),s=new re(e[2]),d=new Uint8Array(o*a),c=new Uint8Array(o*a),r=new Uint16Array(o*a),l=[];let f=-1;for(;!n.done;)f+=1+n.varint(),d[f]=1,l.push(f);let h=0;for(const O of qs(l,o)){const z=i.varint();c[O]=z,z&&(r[O]=h=h+s.zig())}const[p,v,u,m,y,k,x,g,w]=e.slice(3).map(O=>new re(O)),_=[];for(let O=p.varint();O>0;O--){const z=p.varint(),M=p.zig()/1e3,q=Object.assign(new Array(z),{weirs:[]});let C=0,b=0,j=0,L=0,B=0,G=0,A=0,I=0,V=0,U=0;for(let S=p.varint();S>0;S--){const D=U+p.varint(),F=p.varint();U=D+F;for(let N=D;N<U;N++){C+=v.zig(),b+=u.zig(),j+=m.zig(),L+=y.zig(),B+=k.zig();const $=x.varint(),W=[void 0,void 0];$&1&&(G+=g.zig(),A+=w.zig(),W[0]=[G/1e3,A/1e3]),$&2&&(I+=g.zig(),V+=w.zig(),W[1]=[I/1e3,V/1e3]),q[N]={x:C/1e3,z:b/1e3,y:j/1e3,half:L/1e3,along:B/1e3,walls:W}}}q[z-1]||(q[z-1]={x:0,z:0,y:0,half:0,along:M}),_.push(q)}return{banks:d,owner:c,index:r,channels:_}}function Ps(t,e){const o=new Float32Array(t.cols*t.rows),a=new re(e[0]),n=new re(e[1]);let i=-1,s=0;for(;!a.done;)i+=1+a.varint(),s+=n.zig(),o[i]=s/1e3;return o}function Ts(t,e){const{grid:o}=t,a=Cs(o,t.weights,t.rice,e[0]),n={...o,heights:a,waterAbove:Ps(o,e[2]),...As(o,e[1])},i=o.x+(o.cols-1)*o.step,s=o.z+(o.rows-1)*o.step,d=Si(n,(r,l)=>d.ground(oe(r,o.x,i),oe(l,o.z,s)),(r,l)=>r>=o.x&&r<=i&&l>=o.z&&l<=s),c=fs(ds(d.ground)).floor;return{lattice:n,survey:d,ground:c,floor:((r,l)=>Math.max(c(r,l),d.floor(r,l)))}}function Ca(t,e,o){const a=new re(t[0]),n=new re(t[1]),i=new re(t[6]),s=Xe.of(t[2],t[3],i),d=Xe.of(t[4],t[5],i),c=new Int32Array(e+1);let r=new Int32Array(1024),l=new Int32Array(1024),f=0,h=0,p=0,v=0;for(let u=0;u<e;u++){const m=a.varint();if(c[u]=f,f+m>r.length){const y=new Int32Array(Math.max(r.length*2,f+m)),k=new Int32Array(y.length);y.set(r),k.set(l),r=y,l=k}for(let y=0;y<m;y++,f++){const k=n.varint();if(k){r[f]=r[f-k],l[f]=l[f-k];continue}const x=y===0?s:d,g=x.next(),w=x.next();y===0?(r[f]=h+g,l[f]=p+w):o&&y===3?(r[f]=r[f-3]+r[f-1]-r[f-2]+g,l[f]=l[f-3]+l[f-1]-l[f-2]+w):o&&y<3&&c[u]-v>y?(r[f]=r[f-1]+r[v+y]-r[v+y-1]+g,l[f]=l[f-1]+l[v+y]-l[v+y-1]+w):(r[f]=r[f-1]+g,l[f]=l[f-1]+w)}v=c[u],h=r[v],p=l[v]}return c[e]=f,{start:c,xs:r.subarray(0,f),zs:l.subarray(0,f)}}function Ls({x:t,z:e,r:o,cols:a,rows:n,nearest:i,heights:s},d,c){const r=oe((d-t)/o,0,a-1),l=oe((c-e)/o,0,n-1);if(i){const y=s[Math.round(l)*a+Math.round(r)];return y===y?y:-1/0}const f=Math.min(Math.floor(r),a-2),h=Math.min(Math.floor(l),n-2),p=h*a+f,v=r-f,u=l-h,m=v+u<=1?s[p]*(1-v-u)+s[p+1]*v+s[p+a]*u:s[p+a+1]*(v+u-1)+s[p+1]*(1-u)+s[p+a]*(1-v);return m===m?m:-1/0}function Fs(t,e){const o=e-1&7,a=e-1>>3===1,n=2**o/32,i=t[0]/100,s=t[1]/100;return{x:i,z:s,r:n,nearest:a,cols:Math.ceil((t[2]/100-i)/n)+1,rows:Math.ceil((t[3]/100-s)/n)+1}}function _s(t,e){const o=rt.map(A=>t.counts[A]),a=o.reduce((A,I)=>A+I,0),n=new Float64Array(a),i=new Uint8Array(a),s=new Float64Array(4*a),d=new Int32Array(a+1),c=new Uint8Array(a),r=rt.map((A,I)=>Ca(e[I],o[I],bs[I])),l=Ca(e[rt.length],t.counts.holes,!1),f=r.reduce((A,I)=>A+I.xs.length,0),h=new Float64Array(f+l.xs.length),p=new Float64Array(h.length);for(let A=0;A<l.xs.length;A++)h[f+A]=l.xs[A]/100,p[f+A]=l.zs[A]/100;const v=new Map;let u=0,m=0,y=0;rt.forEach((A,I)=>{const{xs:V,zs:U,start:S}=r[I],D=e[I],F=Xe.of(D[7],D[8],new re(D[9])),N=new re(D[10]),$=new re(D[11]);let W=0;for(let E=0;E<o[I];E++,u++){d[u]=m;let X=V[S[E]],ee=U[S[E]],Q=X,J=ee;for(let fe=S[E];fe<S[E+1];fe++,m++){const be=V[fe],Ve=U[fe];h[m]=be/100,p[m]=Ve/100,be<X?X=be:be>Q&&(Q=be),Ve<ee?ee=Ve:Ve>J&&(J=Ve)}s[4*u]=X/100,s[4*u+1]=ee/100,s[4*u+2]=Q/100,s[4*u+3]=J/100,Ma[I]&5&&(n[u]=(W+=F.next())/100),i[u]=Ma[I];for(let fe=N.varint();fe>0;fe--,y++){const be=v.get(u)??[];be.push([f+l.start[y],f+l.start[y+1]]),v.set(u,be)}I===2&&(c[u]=$.varint())}}),d[a]=m;let k;const x=()=>{const A=new Array(a),I=e[rt.length+1][0],V=new re(e[rt.length+1][1]);let U=0;for(let S=0;S<a;S++){if(!c[S])continue;const D=Fs([0,1,2,3].map(X=>Math.round(s[4*S+X]*100)),c[S]),{cols:F,rows:N}=D,$=new Float32Array(F*N),W=new Int32Array($.length),E=n[S];for(let X=0,ee=0;X<N;X++)for(let Q=0;Q<F;Q++,ee++){let J=I[U++];J===255&&(J=V.varint()),W[ee]=(Q>0&&X>0?W[ee-1]+W[ee-F]-W[ee-F-1]:Q>0?W[ee-1]:X>0?W[ee-F]:0)+(J>>>1^-(J&1)),$[ee]=W[ee]===Ms?NaN:E-W[ee]/100}A[S]={...D,heights:$}}return k=A},{x:g,z:w,cols:_,rows:O,step:z}=t.grid,M=ia[0],q=Math.ceil((_-1)*z/M)+1,C=Math.ceil((O-1)*z/M)+1,b=new Int32Array(q*C+1),j=A=>{for(let I=0;I<a;I++){const V=Math.max(0,Math.floor((s[4*I]-1.3-g)/M)),U=Math.min(q-1,Math.floor((s[4*I+2]+1.3-g)/M)),S=Math.max(0,Math.floor((s[4*I+1]-1.3-w)/M)),D=Math.min(C-1,Math.floor((s[4*I+3]+1.3-w)/M));for(let F=S;F<=D;F++)for(let N=V;N<=U;N++)A(I,F*q+N)}};j((A,I)=>b[I+1]++);for(let A=0;A<q*C;A++)b[A+1]+=b[A];const L=new Int32Array(b[q*C]),B=b.slice(0,q*C);j((A,I)=>{L[B[I]++]=A});function G(A,I,V,U,S){let D=!1;for(let F=A,N=I-1;F<I;N=F++){const $=h[N],W=p[N],E=h[F],X=p[F];W>U!=X>U&&V<(E-$)*(U-W)/(X-W)+$&&(D=!D);const ee=E-$,Q=X-W,J=oe(((V-$)*ee+(U-W)*Q)/(ee*ee+Q*Q||1));if((V-$-J*ee)**2+(U-W-J*Q)**2<S**2)return S>0}return D}return(A,I,V,U,S=!1)=>{const D=Math.floor((A-g)/M),F=Math.floor((I-w)/M);if(D<0||F<0||D>=q||F>=C)return-1/0;const N=S?k??x():void 0;let $=-1/0;for(let W=b[F*q+D];W<b[F*q+D+1];W++){const E=L[W];if(!(i[E]&V)||A<s[4*E]-U||A>s[4*E+2]+U||I<s[4*E+1]-U||I>s[4*E+3]+U)continue;const X=N?.[E],ee=X?Ls(X,A,I):n[E];ee>$&&G(d[E],d[E+1],A,I,U)&&!v.get(E)?.some(([Q,J])=>G(Q,J,A,I,-U))&&($=ee)}return $}}function Ds(t,e){const o=t.counts.trunks,a=new Float64Array(o),n=new Float64Array(o),i=new Float64Array(o),s=new re(e[2]),d=Xe.of(e[0],e[1],s),c=Xe.of(e[3],e[4],s),r=new re(e[5]),l=new re(e[6]),f=new re(e[7]);let h=0,p=0,v=0,u=l.done?-1:l.varint();for(let b=0;b<o;b++){h+=d.next(),p+=c.next(),v+=r.zig();let j=0,L=0;b===u&&(j=f.zig(),L=f.zig(),u=l.done?-1:u+1+l.varint()),a[b]=(h*10+j)/100,n[b]=(p*10+L)/100,i[b]=v/2}const{x:m,z:y,cols:k,rows:x,step:g}=t.grid,w=ia[1],_=Math.ceil((k-1)*g/w)+1,O=Math.ceil((x-1)*g/w)+1,z=new Int32Array(_*O+1),M=new Int32Array(o);for(let b=0;b<o;b++)M[b]=Math.floor((n[b]-y)/w)*_+Math.floor((a[b]-m)/w),z[M[b]+1]++;for(let b=0;b<_*O;b++)z[b+1]+=z[b];const q=new Int32Array(o),C=z.slice(0,_*O);for(let b=0;b<o;b++)q[C[M[b]]++]=b;return(b,j)=>{const L=Math.floor((b-m)/w),B=Math.floor((j-y)/w);for(let G=Math.max(0,B-1);G<=Math.min(O-1,B+1);G++)for(let A=Math.max(0,L-1);A<=Math.min(_-1,L+1);A++)for(let I=z[G*_+A];I<z[G*_+A+1];I++){const V=q[I];if((b-a[V])**2+(j-n[V])**2<(.29+.024*i[V])**2)return!0}return!1}}function Is(t,e,o){const a=t.counts.sections,{x:n,z:i,cols:s,rows:d,step:c}=t.grid,r=$o(e,t.grid),l=new re(o[0]),f=new re(o[3]),h=new re(o[8]),p=Xe.of(o[1],o[2],f),v=Xe.of(o[4],o[5],f),u=Xe.of(o[6],o[7],h),m=Xe.of(o[9],o[10],h),y=[new re(o[11]),new re(o[12]),new re(o[13])],k=new Float64Array(2*a),x=new Float64Array(2*a),g=new Float64Array(2*a),w=new Float64Array(3*a),_=new Uint8Array(a);let O=0,z=0,M=0,q=0,C=0;for(;C<a;)for(let U=l.varint(),S=0;S<U;S++,C++){O+=p.next(),z+=v.next(),M+=u.next(),q+=m.next(),_[C]=S>0?1:0;const D=O/100,F=z/100,N=(O+M)/100,$=(z+q)/100,W=Math.min(Ss/Math.hypot(N-D,$-F),.5),E=Se(D,N,W),X=Se(F,$,W);k[2*C]=D,k[2*C+1]=F,x[2*C]=E,x[2*C+1]=X,g[2*C]=N,g[2*C+1]=$,w[3*C]=r(D,F)+y[0].zig()/100,w[3*C+1]=r(E,X)+y[1].zig()/100,w[3*C+2]=r(N,$)+y[2].zig()/100}const b=ia[2],j=Math.ceil((s-1)*c/b)+1,L=Math.ceil((d-1)*c/b)+1,B=new Int32Array(j*L+1),G=U=>{for(let S=1;S<a;S++){if(!_[S])continue;const D=Math.floor((Math.min(k[2*S-2],x[2*S-2],g[2*S-2],k[2*S],x[2*S],g[2*S])-n)/b),F=Math.floor((Math.max(k[2*S-2],x[2*S-2],g[2*S-2],k[2*S],x[2*S],g[2*S])-n)/b),N=Math.floor((Math.min(k[2*S-1],x[2*S-1],g[2*S-1],k[2*S+1],x[2*S+1],g[2*S+1])-i)/b),$=Math.floor((Math.max(k[2*S-1],x[2*S-1],g[2*S-1],k[2*S+1],x[2*S+1],g[2*S+1])-i)/b);for(let W=N;W<=$;W++)for(let E=D;E<=F;E++)U(S,W*j+E)}};G((U,S)=>B[S+1]++);for(let U=0;U<j*L;U++)B[U+1]+=B[U];const A=new Int32Array(B[j*L]),I=B.slice(0,j*L);G((U,S)=>{A[I[S]++]=U});const V=(U,S,D,F,N,$,W,E,X,ee,Q)=>{const J=(E-Q)*(D-X)+(X-$)*(N-Q);if(!J)return-1/0;const fe=((E-Q)*(U-X)+(X-$)*(S-Q))/J,be=((Q-N)*(U-X)+(D-X)*(S-Q))/J;return fe>=-1e-6&&be>=-1e-6&&fe+be<=1+1e-6?fe*F+be*W+(1-fe-be)*ee:-1/0};return(U,S)=>{const D=Math.floor((U-n)/b),F=Math.floor((S-i)/b);if(D<0||F<0||D>=j||F>=L)return-1/0;let N=-1/0;for(let $=B[F*j+D];$<B[F*j+D+1];$++){const W=A[$],E=W-1;N=Math.max(N,V(U,S,k[2*E],w[3*E],k[2*E+1],x[2*E],w[3*E+1],x[2*E+1],k[2*W],w[3*W],k[2*W+1]),V(U,S,k[2*W],w[3*W],k[2*W+1],x[2*E],w[3*E+1],x[2*E+1],x[2*W],w[3*W+1],x[2*W+1]),V(U,S,x[2*E],w[3*E+1],x[2*E+1],g[2*E],w[3*E+2],g[2*E+1],x[2*W],w[3*W+1],x[2*W+1]),V(U,S,x[2*W],w[3*W+1],x[2*W+1],g[2*E],w[3*E+2],g[2*E+1],g[2*W],w[3*W+2],g[2*W+1]))}return N}}function Ws(t){const e=new re(t[0]),o=[];for(let a=e.varint();a>0;a--){const n=[];let i=0,s=0;for(let k=e.varint();k>0;k--)i+=e.zig(),s+=e.zig(),n.push([i/100,s/100]);const[d,c,r,l,f,h,p]=Array.from({length:7},()=>e.zig()/100),v=[];let u=0,m=0;for(let k=e.varint();k>0;k--)u+=e.zig(),m+=e.zig(),v.push([u/1e3,m/1e3]);let y=0;for(let k=1;k<n.length;k++)y+=Math.hypot(n[k][0]-n[k-1][0],n[k][1]-n[k-1][1]);o.push({axis:n,w:d,length:y,start:c,end:r,ya:l,yb:f,ha:h,hb:p,profile:hs(v)})}return o}const Rs=t=>{let e;return()=>e??=t()};function $s(t){const[e,...o]=Sa(t),a=JSON.parse(new TextDecoder().decode(e));if(a.version!==ys)throw new Error("Collisioni scritte in un altro formato: "+a.version);const n=o.map(Sa),i=h=>n[ws.indexOf(h)],{ground:s,floor:d,lattice:c}=Ts(a,[i("terrain"),i("riverbed"),i("water")]),r=_s(a,[...rt.map(i),i("holes"),i("rasters")]),l=Rs(()=>({trunk:Ds(a,i("trunks")),sidewalk:Is(a,c.heights,i("pavements")),deck:vs(Ws(i("decks")))}));return{ground:s,floor:d,obstacle:(h,p)=>r(h,p,1,1.3),footway:xs({inside:(h,p)=>a.area.some(([v,u,m,y])=>Math.min(m/2-Math.abs(h-v),y/2-Math.abs(p-u))>=0),blocked:(h,p)=>r(h,p,2,.45),deck:(h,p)=>l().deck(h,p),floor:d,ground:s,banks:(h,p)=>r(h,p,8,.35),trunk:(h,p)=>l().trunk(h,p),steps:(h,p)=>r(h,p,4,ms,!0),sidewalk:(h,p)=>l().sidewalk(h,p)})}}const Es={step:4,coarse:2,low:1.5,high:10,base:150,levels:31,west:me.x-me.width/2,north:me.z-me.depth/2,columns:Math.ceil(me.width/4),rows:Math.ceil(me.depth/4)},{step:Us,coarse:sa,low:qa,high:Gt,base:js,levels:Aa,west:Bs,north:Os,columns:Et,rows:vo}=Es,no=Math.ceil(Et/sa)+1,ra=Math.ceil(vo/sa)+1;function Ns(t,e,o){const a=t+e-o,n=Math.abs(a-t),i=Math.abs(a-e),s=Math.abs(a-o);return n<=i&&n<=s?t:i<=s?e:o}function Pa(t,e,o,a){const n=new Uint8Array(o);for(let i=0;i<o;i++){const s=i%a;n[i]=t[e+i]+Ns(s?n[i-1]:0,i>=a?n[i-a]:0,s&&i>=a?n[i-a-1]:0)}return n}function Vs(t){const e=Et*vo,o=no*ra,[a,n]=[2*e,2*e+o].map(i=>Pa(t,i,o,no));return{shares:[0,e].map(i=>Pa(t,i,e,Et)),ground:Uint16Array.from(a,(i,s)=>i+256*n[s])}}function Uo(t,e,o,a,n){const i=new po(t,e,o,a,n);return i.magFilter=i.minFilter=an,i.unpackAlignment=1,i.needsUpdate=!0,i}const io=se("cielo-forza");io.value=0;let Ta;function Hs(){se("cielo-visto").value=se("cielo-suolo").value=Uo(new Uint8Array(4),1,1,aa,ta);const t=ea;if(!t.aomap_pars_fragment.includes("skySeen")){t.aomap_pars_fragment+=`
uniform sampler2D skySeen;
uniform float skyStrength;
#ifndef ON_GROUND
uniform sampler2D skyGround;
#endif
`,t.aomap_fragment+=`
  #if defined(LAMBERT) || defined(PHONG)
  if (skyStrength>0.) {
    vec3 outward=normal*mat3(viewMatrix);
    vec3 at=cameraPosition-vViewPosition*mat3(viewMatrix)+outward*1.8;
    vec2 cell=(at.xz-vec2(${Bs}.,${Os}.))/${Us}.;
    vec2 seen=texture2D(skySeen,cell/vec2(${Et}.,${vo}.)).rg;
    #ifdef ON_GROUND
    float up=0.;
    #else
    float up=at.y-${js}.-texture2D(skyGround,(cell/${sa}.+.5)/vec2(${no}.,${ra}.)).r;
    #endif
    float sky=up<${Gt}.?mix(seen.r,seen.g,clamp((up-${qa})/${Gt-qa},0.,1.)):mix(seen.g,1.,smoothstep(${Gt}.,${3*Gt}.,up));
    // What the sky does not light is lit by the walls and the ground in front, which are darker and warmer.
    reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.43,.405,.375),vec3(1.),sky*sky*(3.-2.*sky)),skyStrength);
  }
  #endif
  `;for(const e of["lambert","phong"])Object.assign(Jn[e].uniforms,{skySeen:se("cielo-visto"),skyGround:se("cielo-suolo"),skyStrength:io})}}function Gs(t){const{shares:[e,o],ground:a}=Vs(t),n=new Uint8Array(2*e.length);for(let i=0;i<e.length;i++)n[2*i]=e[i]*255/Aa,n[2*i+1]=o[i]*255/Aa;return{both:n,ground:a}}function Ks({both:t,ground:e}){const o=Uint16Array.from({length:e.reduce((a,n)=>Math.max(a,n),0)+1},(a,n)=>ei.toHalfFloat(n/2));se("cielo-visto").value=Uo(t,Et,vo,ti,ta),se("cielo-suolo").value=Uo(e.map(a=>o[a]),no,ra,oa,nn)}function La(t,e=!1){io.value!==1&&(Ta??=t,io.value=e?1:Math.min(1,(t-Ta)/1e3))}const jo={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};let Ys;async function Xs(){if(typeof createImageBitmap!="function")return!1;try{const t=new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),e=document.createElement("canvas");e.width=1,e.height=2,e.getContext("2d").putImageData(t,0,0);const o=await new Promise(i=>e.toBlob(i)),a=await createImageBitmap(o,jo),n=e.getContext("2d");return n.clearRect(0,0,1,2),n.drawImage(a,0,0),a.close(),n.getImageData(0,0,1,1).data[2]===255}catch{return!1}}async function Qs(t,e){if(!await(Ys??=Xs()))return new oi().loadAsync(t);const o=await fetch(t);if(!o.ok)throw new Error("Dati mancanti · "+t);let a=await createImageBitmap(await o.blob(),jo);if(e){const i=await createImageBitmap(a,{...jo,imageOrientation:"from-image",resizeWidth:a.width+1>>1,resizeHeight:a.height+1>>1,resizeQuality:"high"});a.close(),a=i}const n=new Za(a);return n.flipY=!1,n.needsUpdate=!0,n}async function la(t,e,o=!1){e.itemStart(t);try{return await Qs(t,o)}finally{e.itemEnd(t)}}function Zs(t,e){let o;return Promise.race([e,new Promise((a,n)=>{o=setTimeout(n,t,new Error("Trascodifica senza risposta"))})]).finally(()=>clearTimeout(o))}async function Js(t,e,o=3){try{if(typeof WebAssembly!="object")throw new Error("WebAssembly non disponibile");const{KTX2Loader:a}=await Qa(async()=>{const{KTX2Loader:r}=await import("./KTX2Loader-CXuI6Cxv.js");return{KTX2Loader:r}},__vite__mapDeps([0,1]),import.meta.url),n=new a(e).setTranscoderPath("./basis/").setWorkerLimit(o).detectSupport(t),{astcHDRSupported:i,...s}=n.workerConfig;if(!Object.values(s).some(Boolean))throw new Error("Nessun formato di texture compressa supportato");const d=n.init();return d.catch(()=>{}),{loader:n,decode:async r=>(await d,new Promise((l,f)=>n.parse(r,l,f)))}}catch(a){console.warn("Texture compresse non disponibili · "+(a instanceof Error?a.message:a))}}function Fa(t,e,o){const a="./data/";let n=o?Js(t,e):void 0;async function i(s,d){const c=a+"telefono/"+s+".ktx2";e.itemStart(c);let r;try{const l=await fetch(c);if(!l.ok)throw new Error("Dati mancanti · "+c);r=await l.arrayBuffer()}finally{e.itemEnd(c)}return Zs(2e4,d.decode(r))}return{async load(s,d=!0){const c=await n;if(c)try{return await i(s,c)}catch(r){console.warn("Uso l’immagine WebP al posto della texture compressa · "+s+" · "+(r instanceof Error?r.message:r))}return la(a+s+".webp",e,o&&d)},dispose(){n?.then(s=>s?.loader.dispose()),n=void 0}}}function wn(){const{scheduler:t}=globalThis;return t?.yield?t.yield():new Promise(e=>{const{port1:o,port2:a}=new MessageChannel;o.onmessage=()=>{o.close(),e()},a.postMessage(null)})}async function _a(t,e){for(const o of e)t.initTexture(o),o.image.close?.(),o.isCompressedTexture&&(o.mipmaps=[]),await wn()}const er=65535,tr=32;function or(){const t=ea;t.color_vertex.includes("color.rgb")||(t.color_vertex=t.color_vertex.replace("vColor *= color;",`vColor *= color;
 vColor.rgb *= color.rgb;`),t.morphtarget_pars_vertex+=`
#define COMPACT_POSITIONS
attribute vec2 fine;
`,t.begin_vertex=t.begin_vertex.replace("vec3 transformed = vec3( position );",`vec3 transformed = vec3( position );
    #ifdef COMPACT_POSITIONS
      uint bits = uint( fine.y * 65535. + .5 );
      transformed += vec3( float( bits & 31u ), float( ( bits >> 5u ) & 31u ), float( ( bits >> 10u ) & 31u ) ) / ${tr*er}.;
    #endif`))}const bn=["base","service","street","roundabout","single","avenue","motorway","magna","umberto","stadi","bus","aisle","paving","steps","mancini"],Bo=5,ar=4,kn=1.6,nr={origin:[-2190,-2189],axis:[.929,-.371],rects:[[-19,19,-22.9,-5.1]],size:[.24,.16],color:[.236,.224,.205]},ir=[nr,{origin:[-2468.03,-2678.95],axis:[.952,-.306],rects:[[0,27,-.3,30],[25,39,23,41]],size:[.22,.13],color:[.277,.236,.192]}],sr=[[-113,-60,26,70],[-1038,-969,-1888,-1813],[-1147,-998,-2201,-2152]];function rr({origin:t,axis:e,rects:o,size:a,color:n}){const[i,s]=e,d=Math.max(...o.map(([l,f,h,p])=>Math.max(l*l,f*f)+Math.max(h*h,p*p)))+100,c=(l,f,h)=>`band(uv.${l}-(${((f+h)/2).toFixed(3)}),${((h-f)/2).toFixed(3)},px)`,r=o.map(([l,f,h,p])=>`apron=max(apron,${c("x",l,f)}*${c("y",h,p)});`);return`{
    vec2 court=point-vec2(${t});
    if (dot(court,court)<${d.toFixed(2)}) {
      vec2 uv=vec2(dot(court,vec2(${i},${s})),dot(court,vec2(${-s},${i})));
      float apron=0.;
      ${r.join(`
`)}
      vec3 paving=vec3(${n})*slabs(uv,vec2(${a}),px);
      ground=mix(ground,paving*(.73+.5*n2(uv*.32)),fade*apron);
    }
  }`}const Ut=16,Oo=1024,zn=me.x-me.width/2,Mn=me.z-me.depth/2,No=Math.ceil(me.width/Ut),Sn=Math.ceil(me.depth/Ut),lr=`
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
  float steps=ceil(length_/${ar}.);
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
  ${ir.map(rr).join(`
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
    int k=data&${(1<<Bo)-1};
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
      profile=data>>${Bo};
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
    ${sr.map(([t,e,o,a])=>`existing=max(existing,smoothstep(-8.,0.,min(min(point.x-(${t}.),${e}.-point.x),min(point.y-(${o}.),${a}.-point.y))));`).join(`
    `)}
  }
  vec4 margin=vec4(0.,0.,0.,1.);
  if (!walk && existing<1. && edge<1.4) {
    margin=roadside(profile,fraction,spanLength,across);
    width=mix(mix(.56,1.05,margin.x+margin.y),.34,existing);
  }
  if (walk) width=kind==road_mancini?(across>0.?${kn}:.23):.38;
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
`,cr=bn.map((t,e)=>`const int road_${t} = ${e};`).join(`
`)+`
      const int streetStride=${Oo};
      const ivec2 streetGrid=ivec2(${No},${Sn});
      const vec2 streetOrigin=vec2(${zn}.,${Mn}.);
      const float streetCell=${Ut}.;
      `+lr;function dr({offsets:t,segments:e}){for(const[o,a,n,i]of[["strade-indice",t,1,oa],["strade-dati",e,4,aa]]){const s=new po(a,Oo,a.length/(Oo*n),i,ai);s.needsUpdate=!0,se(o).value=s}}const fr=me.x-me.width/2,hr=me.z-me.depth/2,Da=Math.ceil(me.width/8)*8,pr=Math.ceil(me.depth),ur=t=>(e,o)=>{const a=Math.floor(e-fr),n=Math.floor(o-hr);return a>=0&&n>=0&&a<Da&&n<pr&&(t[n*Da+a>>3]>>(a&7)&1)===1},Mt={from:8,to:18,step:.25,start:9},Cn="2026-04-22",Kt=39.292*Pe,vr=16.26,mr=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour:"2-digit",hourCycle:"h23"});function gr(t){const e=Math.round(t*60);return Math.floor(e/60)+":"+String(e%60).padStart(2,"0")}function xr(t){const[,e,o="0"]=t.get("ora")?.match(/^(\d{1,2})(?::([0-5]\d))?$/)??[],a=t.get("giorno")??"";return{hour:e===void 0?Mt.start:oe(Number(e)+Number(o)/60,Mt.from,Mt.to),day:/^\d{4}-\d{2}-\d{2}$/.test(a)&&Number.isFinite(Date.parse(a))?a:Cn}}function yr(t,e=Cn){const o=Date.parse(e),a=Number(mr.format(o+12*36e5))-12,n=(o+(t-a)*36e5-Date.UTC(2e3,0,1,12))/864e5,i=(357.529+.98560028*n)*Pe,s=(280.459+.98564736*n+1.915*Math.sin(i)+.02*Math.sin(2*i))*Pe,d=23.436*Pe,c=Math.atan2(Math.cos(d)*Math.sin(s),Math.cos(s)),r=Math.asin(Math.sin(d)*Math.sin(s)),l=(280.46062+360.98564737*n+vr)*Pe-c,f=Math.asin(Math.sin(Kt)*Math.sin(r)+Math.cos(Kt)*Math.cos(r)*Math.cos(l)),h=Math.atan2(-Math.sin(l),Math.tan(r)*Math.cos(Kt)-Math.sin(Kt)*Math.cos(l));return{altitude:Math.max(f,8*Pe),bearing:(h+2*Math.PI)%(2*Math.PI)}}const st=new ce,wr=[.1,.16,.28],br=1.41;function kr(){const t=ea,e="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )";if(!t.lights_fragment_begin.includes(e))throw new Error("Ombre · versione di Three.js diversa da quella attesa");t.lights_fragment_begin=t.lights_fragment_begin.replace("directLight.color *= ( directLight.visible && receiveShadow ) ? "+e+" : 1.0;",`
    #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
    if (receiveShadow) {
      vec3 rim=abs(vDirectionalShadowCoord[ 1 ].xyz-.5);
      float close=rim.z<.5?1.-smoothstep(.43,.49,max(rim.x,rim.y)):0.;
      float lit=close<1.?${e}:1.;
      if (close>0.) lit=mix(lit,getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, 1., directionalLightShadows[ 1 ].shadowBias, 1., vDirectionalShadowCoord[ 1 ] ),close);
      directLight.color*=lit;
    }
    #elif UNROLLED_LOOP_INDEX == 0
    directLight.color*=receiveShadow?${e}:1.;
    #endif`)}function zr(t,e,o,a,n){const i=new ha(16772046),s=i.color.toArray(),d=new li(13623541,12364695);i.castShadow=!0;const c=e?1536:4096;i.shadow.mapSize.set(c,c),i.shadow.normalBias=e?.38:.19,i.shadow.bias=-47e-6,t.add(i,i.target,d);const r=new ha(0),l=e?.078:.055;kr(),i.shadow.autoUpdate=r.shadow.autoUpdate=!1,r.castShadow=!0,r.shadow.mapSize.setScalar(e?1024:2048),r.shadow.normalBias=.8*l,r.shadow.bias=-9e-5,t.add(r,r.target);const f=new to(1/0,0,0,1);function h({x:z,y:M,z:q},C,b){if(e&&C>4)return f.x=1/0,r.shadow.matrix.makeTranslation(9,9,9),!1;const j=e?40:Math.min(170,56+.9*Math.max(0,C-2)),L=M-C;if(!b&&Math.hypot(z-f.x,L-f.y,q-f.z)<.22*f.w&&Math.abs(j/f.w-1)<.25)return!1;f.set(z,L,q,j),r.target.position.set(z,L+4,q),r.position.copy(r.target.position).addScaledVector(st,400),Object.assign(r.shadow.camera,{near:40,far:760,left:-j,right:j,top:j,bottom:-j}),r.shadow.camera.updateProjectionMatrix();for(const B of[r,r.target])B.updateMatrixWorld();return r.shadow.updateMatrices(r),r.shadow.needsUpdate=!0}const p=[St,kt,Ct],v=e?350:120;let u=1/0,m=1/0,y=!1,k=-1/0;function x(z,M,q,C,b){const j=p.filter(E=>Ge(E,z,M)).at(-1),L=j?.x??Math.round(z/500)*500,B=j?.z??Math.round(M/500)*500;if(L===u&&B===m&&!(y&&C-k>v))return;u=L,m=B,y=!1,k=C;const{x:G,y:A,z:I}=st,V=Math.hypot(G,I),U=e?635:685,S=(j?.width??1e3)/2,D=(j?.depth??1e3)/2,F=Math.max(U,(S*Math.abs(I)+D*Math.abs(G))/V+40),N=Math.max(U,(S*Math.abs(G)+D*Math.abs(I))/V+40),$=N*A+(j===kt?50:115)*V,W=Math.max(1100,N*1.35);i.target.position.set(L,j===kt?233:276,B),i.position.copy(i.target.position).addScaledVector(st,W),i.target.updateMatrixWorld(),Object.assign(i.shadow.camera,{near:40,far:W*2,left:-F,right:F,top:$,bottom:-$}),i.shadow.camera.updateProjectionMatrix(),i.updateMatrixWorld(),i.shadow.updateMatrices(i),b?.shine(i.shadow.getFrustum()),q.needsUpdate=!0}o.wrapS=rn,o.colorSpace=_t,se("panorama").value=o;const g=se("panorama-offset"),w=Math.PI*110/180,_=new qt(new ci(9400,48,31,0,2*Math.PI,0,w),new ln({side:di,depthWrite:!1,uniforms:{clouds:{value:o},offset:g,sun:{value:st}},vertexShader:`
      varying vec3 ray;
      varying vec2 coord;
      uniform float offset;
      void main(){
        ray=position;
        coord=vec2(offset-uv.x,1.-${(2*w/Math.PI).toFixed(6)}*(1.-uv.y));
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
      }`}));_.renderOrder=-5,_.frustumCulled=!1,t.add(_);function O(z){const{altitude:M,bearing:q}=yr(z,n);st.set(Math.sin(q)*Math.cos(M),Math.sin(M),-Math.cos(q)*Math.cos(M)),g.value=.59509+.5-Math.atan2(st.z,st.x)/(2*Math.PI);const C=1/Math.sin(M)-br;i.color.setRGB(...wr.map((j,L)=>s[L]*Math.exp(-j*C)));const b=(.714/Math.sin(M))**.3;i.intensity=4.3*b,d.intensity=2.2*b,y=!0}return O(a),{sky:_,light:x,setTime:O,shade:{wide:i.shadow,close:r.shadow,follow:h}}}const qn=`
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
`,An=`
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
`,Mr=`
  ${qn}
  ${An}
  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec3 p=pointAt(uv);
    float ao=length(p)<1200.?occlusion(uv,p):1.;
    gl_FragColor=vec4(ao,0.,0.,1.);
  }
`,Sr=`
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
`,Cr=`
  ${qn}
  #ifdef FILTER_AO
    ${Sr}
  #else
    ${An}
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
`;function qr(t,e,o,a){const n=!o&&t.extensions.has("EXT_color_buffer_float"),i=t.getContext(),s=i.getInternalformatParameter(i.RENDERBUFFER,n?i.RGBA16F:i.SRGB8_ALPHA8,i.SAMPLES),d=new fa(1,1,{type:n?nn:ta,colorSpace:n?ii:_t,depthTexture:new ni(1,1),samples:o?0:Math.max(0,...s.filter(g=>g<=4))}),c=new Ft,r=new Ft,l=new Ft(e.near,e.far),f={depths:{value:d.depthTexture},clip:{value:l},pixel:{value:c},inverseLens:{value:r}},h=new si(2,2);function p(g,w,_={}){const O=new qt(h,new ln({depthWrite:!1,depthTest:!1,uniforms:{...f,..._},defines:w,fragmentShader:g,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return O.frustumCulled=!1,O}const v=o?{target:new fa(1,1,{format:oa,depthBuffer:!1}),quad:p(Mr,{TAPS:6})}:null,u=p(Cr,v?{FILTER_AO:1}:{TAPS:24,REFLECTIONS:1},{frame:{value:d.texture},mask:{value:v?.target.texture},viewToWorld:{value:e.matrixWorld},sun:{value:st},seconds:a}),m=new ri,y=new sn(1,1,.01,.02);t.info.autoReset=!1;const k=(g,w,{wide:_,close:O,follow:z},M)=>{t.getDrawingBufferSize(c),d.setSize(c.x,c.y),v?.target.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const q=e.projectionMatrix.elements;l.set(e.near,e.far),r.set(1/q[0],1/q[5]),t.info.reset(),t.setRenderTarget(d);const C=t.shadowMap.needsUpdate;y.position.copy(e.position),C&&(_.needsUpdate=!0,w.cast(_.getFrustum()),t.render(g,y)),z(e.position,M,C)&&(t.shadowMap.needsUpdate=!0,w.cast(O.getFrustum(),!0),t.render(g,y)),w.seen(e.position),t.render(g,e),v&&(t.setRenderTarget(v.target),t.render(v.quad,m)),t.setRenderTarget(null),t.render(u,m)};async function x(g,w){t.setRenderTarget(d);const _=[t.compileAsync(g,e,w),t.compileAsync(w,e)];v&&(t.setRenderTarget(v.target),_.push(t.compileAsync(v.quad,m))),t.setRenderTarget(null),await Promise.all([..._,t.compileAsync(u,m)])}return Object.assign(k,{compile:x})}const Ia=t=>t.split(".").map(e=>Number(e)||0);function Ar(t,e){const o=Ia(t),a=Ia(e);for(let n=0;n<Math.max(o.length,a.length);n++)if((o[n]??0)!==(a[n]??0))return(o[n]??0)>(a[n]??0);return!1}async function Pr(){try{const t=await fetch("./versione.json",{cache:"no-store"}),{versione:e}=await t.json();if(Ar(e,"0.0.80")&&new URLSearchParams(location.search).get("v")!==e)return e}catch{}}let Pn=!1;function Tn(t,e=new URL(location.href)){Pn=!0,window.addEventListener("unhandledrejection",o=>o.preventDefault()),e.searchParams.set("v",t),location.replace(e)}const So=3,Wa=t=>((t+180)%360+360)%360-180;class Vo{heading=0;pitch=0;still=0;offset={x:0,y:0,z:0};back=0;length=0;get turned(){return this.heading!==0||this.pitch!==0}look(e,o){!e&&!o||(this.heading=Wa(this.heading+e),this.pitch+=o,this.still=0)}ease(e,o){this.heading=Wa(e.heading-o.heading),this.pitch=e.pitch-o.pitch,this.still=So}glide(e,o,a){this.offset={x:e.x-o.x,y:e.y-o.y,z:e.z-o.z},this.back=0,this.length=a}step(e,o,a=!1){this.still=a?0:this.still+o;const n=Math.exp(-1.6*o*ut((this.still-So)/1.5));this.heading*=n,this.pitch*=n,this.still>So&&Math.hypot(this.heading,this.pitch)<.01&&(this.heading=this.pitch=0);const i=oe(e.pitch+this.pitch,-88,75);this.pitch=i-e.pitch,this.back+=o;const{x:s,y:d,z:c}=this.offset,r=this.back<this.length?1-ut(this.back/this.length):0;return{x:e.x+s*r,y:e.y+d*r,z:e.z+c*r,heading:e.heading+this.heading,pitch:i}}}function Ra(t,e,o,a){let n=!1;for(let i=0,s=o.length-1;i<o.length;s=i++){const[d,c]=o[s],[r,l]=o[i];c>e!=l>e&&t<(r-d)*(e-c)/(l-c)+d&&(n=!n);const f=r-d,h=l-c,p=oe(((t-d)*f+(e-c)*h)/(f*f+h*h||1));if((t-d-p*f)**2+(e-c-p*h)**2<a**2)return a>0}return n}function Tr(t,e=1.3){const o=new Map,a=n=>Math.floor(n/32);for(const n of t){const i=n.ring.map(d=>d[0]),s=n.ring.map(d=>d[1]);for(let d=a(Math.min(...i)-e);d<=a(Math.max(...i)+e);d++)for(let c=a(Math.min(...s)-e);c<=a(Math.max(...s)+e);c++){const r=d+4096*c;o.has(r)||o.set(r,[]),o.get(r).push(n)}}return(n,i)=>{let s=-1/0;const d=o.get(a(n)+4096*a(i));if(d)for(const{ring:c,top:r,holes:l}of d){const f=typeof r=="number"?r:r(n,i);f>s&&Ra(n,i,c,e)&&!l?.some(h=>Ra(n,i,h,-e))&&(s=f)}return s}}const Lr=[[-78,-203.5],[-45,-194.5],[-32.6,-191.1],[-26.2,-188.7],[-9,-175],[4,-163],[17.1,-151.9],[23.4,-143.8],[29,-136.9],[41.7,-117.2],[53.7,-95.2],[64.4,-72.9],[72.5,-55.1],[75.5,-42.4],[75.6,-36.5],[71.1,-13.7],[65.8,11.3],[65.6,20],[67.6,29.5],[70.8,35],[73.6,40],[77.6,46.4],[81.6,50.8],[86.6,56.6],[94.6,64.6],[99.8,68.8],[148.5,104.1],[167.3,122.1],[179.8,146.7],[189.7,164],[220,204],[252,247],[283.8,288.3]],Fr=[[32.9,-282.7],[26.7,-281.3],[24.3,-277.3],[19.6,-272],[8.7,-262.1],[-4,-254.4],[-17.1,-244.6],[-34,-235],[-38.3,-232.5],[-47,-227.5],[-64.4,-217.1],[-73.2,-213],[-78,-209]],Je=[...Fr,...Lr,[284,301],[281,309],[274,318]],at=[0];for(let t=1;t<Je.length;t++)at.push(at[t-1]+yi(Je[t-1],Je[t]));const nt=at.at(-1);function Co(t){t=oe(t,0,nt);let e=1;for(;at[e]<t;)e++;const o=(t-at[e-1])/(at[e]-at[e-1]),a=Je[e-1],n=Je[e];return[Se(a[0],n[0],o),Se(a[1],n[1],o)]}function yt(t){const[e,o]=Co(t),a=Co(t-4),n=Co(t+4),i=Math.atan2(n[0]-a[0],a[1]-n[1])/Pe,s=ut(1-Math.hypot(e-80,o-48)/23),d=ut((t-nt+26)/26),c=r=>(r-i+540)%360-180;return{x:e,z:o,heading:i+s*c(111)+d*c(210),pitch:4+s*12+d*15}}function so(t,e){let o=1/0,a=0;for(let n=1;n<Je.length;n++){const[i,s]=Je[n-1],d=Je[n][0]-i,c=Je[n][1]-s,r=oe(((t-i)*d+(e-s)*c)/(d*d+c*c)),l=Math.hypot(t-i-r*d,e-s-r*c);l<o&&(a=Se(at[n-1],at[n],r),o=l)}return{distance:o,along:a}}const jt=[{id:"confluenza",name:"Confluenza",at:0},{id:"telesio",name:"Corso Telesio",at:so(-44,-194).along},{id:"duomo",name:"Piazza Duomo",at:so(77,48).along},{id:"rendano",name:"Teatro Rendano",at:nt}],Ho=1.7;function _r(t,e){const{x:o,z:a,heading:n,pitch:i}=e,s=(c,r,l)=>({x:c,z:r,heading:n,pitch:oe(i,-15,25),y:l+Ho}),d=t(o,a);if(Number.isFinite(d))return s(o,a,d);for(let c=1;c<=45;c++)for(let r=0;r<8*c;r++){const l=r*Math.PI/(4*c),f=o+c*Math.sin(l),h=a-c*Math.cos(l),p=t(f,h);if(Number.isFinite(p)&&[t(f+.6,h),t(f-.6,h),t(f,h+.6),t(f,h-.6)].every(v=>Math.abs(v-p)<.34))return s(f,h,p)}}class Dr{surface;guided=null;paused=null;detour=new Vo;distance=0;constructor(e){this.surface=e}follow(e,o){this.guided=e,this.paused=null,this.detour.ease(o,yt(e))}interrupt(){this.paused=this.guided,this.guided=null}step(e,o,a){this.guided!==null&&(o.forward||o.right)&&this.interrupt();const n=(o.boost?30:20)/3.6;if(this.guided!==null){const v=Math.min(nt,this.guided+n*e),u=yt(v),m=this.surface(u.x,u.z)+Ho;return this.detour.look(o.turn*e*87,o.tilt*e*64),Number.isFinite(m)&&Math.abs(m-a.y)<.5?(this.distance+=v-this.guided,this.guided=v===nt?null:v,Object.assign(a,this.detour.step({...u,y:m},e,o.hold)),this.guided===null?0:n):(this.guided=null,0)}if(a.heading+=o.turn*e*87,a.pitch=oe(a.pitch+o.tilt*e*64,-88,75),!o.forward&&!o.right)return 0;const i=a.heading*Pe,s=n*e/Math.max(1,Math.hypot(o.forward,o.right)),d=s*(o.forward*Math.sin(i)+o.right*Math.cos(i)),c=s*(-o.forward*Math.cos(i)+o.right*Math.sin(i)),r=Math.ceil(Math.hypot(d,c)/.14),{x:l,z:f}=a,h=(v,u)=>{const m=this.surface(v,u)+Ho;return!Number.isFinite(m)||Math.abs(m-a.y)>.36?!1:(a.x=v,a.z=u,a.y=m,!0)};for(let v=0;v<r;v++){const u=a.x+d/r,m=a.z+c/r;h(u,m)||(d&&h(u,a.z),c&&h(a.x,m))}const p=Math.hypot(a.x-l,a.z-f);return this.distance+=p,p/e}}const Ir=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),it=90,Wr={centro:[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]],corso:[[0,-206,290,-372,337,-20],[8,-232,271,-442,338,-15],[16,-268,254,-530,338,-9],[25,-312,249,-640,338,-6],[34,-354,249,-750,339,-5],[43,-396,250,-865,340,-5],[51,-425,255,-962,343,-9],[59,-453,250,-1066,345,-6],[67,-480,251,-1166,342,-6],[75,-515,261,-1265,333,-13],[82,-560,285,-1350,285,-23],[90,-608,322,-1432,165,-21]]};function lt(t,e="centro"){const o=oe(t,0,it),a=Wr[e];let n=0;for(;n<a.length-2&&o>a[n+1][0];)n++;const i=a[Math.max(n-1,0)],s=a[n],d=a[n+1],c=a[Math.min(n+2,a.length-1)],r=d[0]-s[0],l=(o-s[0])/r,f=h=>{const p=n===0?0:r*(d[h]-i[h])/(d[0]-i[0]),v=n===a.length-2?0:r*(c[h]-s[h])/(c[0]-s[0]);return Se(s[h],d[h],l*l*(3-2*l))+p*l*(1-l)**2-v*l*l*(1-l)};return{x:f(1),y:f(2),z:f(3),heading:f(4),pitch:f(5)}}function $a(t,e,o){const n=(t.parts??[t]).map(({x:i,z:s,width:d,depth:c})=>[[i,d/2],[s,c/2]]).filter(i=>Math.abs(o-i[1-e][0])<=i[1-e][1]).map(i=>i[e]);return[Math.min(...n.map(([i,s])=>i-s)),Math.max(...n.map(([i,s])=>i+s))]}function Ln(t,e,o){return Ge(t,e,o)?[e,o]:(t.parts??[t]).map(n=>[oe(e,n.x-n.width/2,n.x+n.width/2),oe(o,n.z-n.depth/2,n.z+n.depth/2)]).sort((n,i)=>Math.hypot(n[0]-e,n[1]-o)-Math.hypot(i[0]-e,i[1]-o))[0]}const Ea=t=>-Math.atan(t/333)/Pe;class Rr{pose=lt(0);speed=0;elapsed=null;paused=null;detour=new Vo;route="centro";completed=!1;warning="";vx=0;vy=0;vz=0;lean=!1;correction=0;airspace;walker=null;constructor(e,o,a=na){this.airspace={area:a,floor:e,obstacle:Tr(o)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(e=0,o="centro"){this.walker=null,this.route=o,this.pose=typeof e=="number"?lt(e,o):{...e};const a=this.pose;a.y=Math.max(a.y,this.floor(a.x,a.z)+3,this.obstacle(a.x,a.z)+2),this.stop()}stop(){this.speed=this.vx=this.vy=this.vz=this.correction=0,this.lean=!1,this.elapsed=this.paused=null,this.detour=new Vo,this.completed=!1,this.warning=""}land(e=this.pose){const o=this.airspace.footway,a=o&&_r(o,e);return a?(this.stop(),this.pose=a,this.walker=new Dr(o),!0):!1}get guided(){return this.walker?this.walker.guided!==null:this.elapsed!==null}get resumable(){const e=this.walker?this.walker.paused:this.paused;if(e===null)return!1;const{x:o,z:a}=this.walker?yt(e):lt(e,this.route);return Math.hypot(this.pose.x-o,this.pose.z-a)<300}interrupt(){this.walker?this.walker.interrupt():(this.paused=this.elapsed,this.elapsed=null)}resume(){if(this.paused===null)return;const e=this.paused,{route:o}=this,a={...this.pose},n=lt(e,o),i=Math.hypot(a.x-n.x,a.y-n.y,a.z-n.z),s=1.5+i/30;if(this.reset(e,o),this.elapsed=e,!(i>120)){for(let d=0;d<s;d+=.05){const c=lt(e+d,o),r=1-ut(d/s),l=c.x+r*(a.x-n.x),f=c.y+r*(a.y-n.y),h=c.z+r*(a.z-n.z);if(f<Math.max(this.floor(l,h)+2.5,this.obstacle(l,h)+1.5)-.001)return}this.detour.ease(a,n),this.detour.glide(a,n,s),this.pose=a}}look(e,o){this.pose.heading+=e,this.pose.pitch=oe(this.pose.pitch+o,-88,75),this.guided?(this.walker??this).detour.look(e,o):o&&(this.correction=this.pose.pitch-Ea(this.pose.y-this.floor(this.pose.x,this.pose.z)))}follow(e,o){const a=this.pose,n=this.floor(a.x,a.z),i=d=>Ea(d-n)+this.correction,s=(a.pitch-i(e))*Math.exp(-Math.abs(o-e)/40);a.pitch=oe(i(o)+s,-88,75)}step(e,o){if(this.warning="",this.completed=!1,this.walker){this.speed=this.walker.step(e,o,this.pose);return}if(this.elapsed!==null&&(o.forward||o.right||o.climb)&&this.interrupt(),this.elapsed!==null){this.look(o.turn*e*78,o.tilt*e*57),this.elapsed=Math.min(it,this.elapsed+e);const f=this.detour.step(lt(this.elapsed,this.route),e,o.hold);f.y=Math.max(f.y,this.floor(f.x,f.z)+3,this.obstacle(f.x,f.z)+2),this.speed=Math.hypot(f.x-this.pose.x,f.z-this.pose.z,f.y-this.pose.y)/e,this.pose=f,this.elapsed>=it&&(this.completed=!0,this.elapsed=null);return}this.look(o.turn*e*78,o.tilt*e*57),o.climb&&(this.lean=!!o.lean);const a=this.pose,n=a.heading*Pe,i=(o.boost?35:18)/Math.max(1,Math.hypot(o.forward,o.right)),s=i*(o.forward*Math.sin(n)+o.right*Math.cos(n)),d=i*(-o.forward*Math.cos(n)+o.right*Math.sin(n)),c=1-Math.exp(-e*5.6);this.vx=Se(this.vx,s,c),this.vz=Se(this.vz,d,c),this.vy=Se(this.vy,o.climb*(o.boost?21:11),c);const r=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*e/.8)),l=e/r;for(let f=0;f<r;f++){let h=a.x+this.vx*l,p=a.z+this.vz*l;const[v,u]=$a(this.area,0,a.z);(h<v||h>u)&&(this.warning="Limite dell’area di volo",this.vx=0,h=oe(h,v,u));const m=(_,O)=>this.obstacle(_,O)+1.5<=a.y+.001;m(h,a.z)?a.x=h:(this.vx=0,this.warning="Ostacolo · Prendi quota");const[y,k]=$a(this.area,1,a.x);(p<y||p>k)&&(this.warning="Limite dell’area di volo",this.vz=0,p=oe(p,y,k)),m(a.x,p)?a.z=p:(this.vz=0,this.warning="Ostacolo · Prendi quota");const x=Math.max(this.floor(a.x,a.z)+2.5,this.obstacle(a.x,a.z)+1.5),g=a.y+this.vy*l,w=Math.max(a.y,x);a.y=oe(g,x,550),this.lean&&this.follow(w,a.y),(g<x||g>550)&&(this.vy=0,o.climb&&(this.warning=g>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}const qo=.1,Ua=20*Pe;function $r(t,e,o=!1){const a=Math.hypot(t,e);if(a<=qo)return{x:0,y:0};const n=oe((a-qo)/(1-qo))**1.5;if(!o)return{x:t/a*n,y:e/a*n};const i=oe((Math.atan2(Math.abs(e),Math.abs(t))-Ua)/(Math.PI/2-2*Ua));return{x:i===1?0:Math.sign(t)*Math.cos(i*Math.PI/2)*n,y:i===0?0:Math.sign(e)*Math.sin(i*Math.PI/2)*n}}const Er=(t,e)=>t>(e?1.2:1.4);function Ur(t,e,o){const a=new Set,n=new URLSearchParams(location.search).get("inclina")!=="0",i="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let s;window.addEventListener("keydown",u=>{u.altKey||u.ctrlKey||u.metaKey||o()||!i.includes(u.code)||u.code==="Space"&&u.target instanceof HTMLButtonElement||u.code.startsWith("Arrow")&&u.target instanceof HTMLInputElement||(u.preventDefault(),a.add(u.code))}),window.addEventListener("keyup",u=>a.delete(u.code));const d=[...document.querySelectorAll(".stick")].map(u=>({ring:u,knob:u.querySelector(".knob"),x:0,y:0,boost:!1})),[c,r]=d;function l(u){u.x=u.y=0,u.boost=!1,u.knob.style.transform="",delete u.ring.dataset.active,delete u.ring.dataset.boost}function f(u,m){const y=u.ring.getBoundingClientRect(),k=y.width/2,x=(m.clientX-y.x)/k-1,g=(m.clientY-y.y)/k-1,w=Math.hypot(x,g);Object.assign(u,$r(x,g,u===r));const _=y.width*.3/Math.max(1,w);u.knob.style.transform="translate("+x*_+"px,"+g*_+"px)",u===c&&(u.boost=Er(w,u.boost),u.ring.toggleAttribute("data-boost",u.boost))}function h(u,m){u.ring.dataset.active=String(m.pointerId),u.ring.setPointerCapture(m.pointerId),f(u,m)}function p(){a.clear(),s=void 0,d.forEach(l)}window.addEventListener("blur",p);for(const u of d){const{ring:m}=u,y=k=>m.dataset.active===String(k.pointerId);m.onpointerdown=k=>{!m.dataset.active&&!o()&&h(u,k)},m.onpointermove=k=>{y(k)&&f(u,k)},m.onlostpointercapture=m.onpointercancel=m.onpointerup=k=>{y(k)&&l(u)}}for(const u of[t,...d.map(m=>m.ring)])u.addEventListener("touchstart",m=>{m.cancelable&&m.preventDefault()},{passive:!1});t.onpointerdown=u=>{s||o()||u.button!==0||(t.setPointerCapture(u.pointerId),s={id:u.pointerId,x:u.clientX,y:u.clientY})},t.onpointermove=u=>{if(o()||!s||s.id!==u.pointerId)return;const m=u.pointerType==="touch"?.21:.145;e.look((u.clientX-s.x)*m,(s.y-u.clientY)*m),s.x=u.clientX,s.y=u.clientY},t.onlostpointercapture=t.onpointerup=t.onpointercancel=u=>{s?.id===u.pointerId&&(s=void 0)},t.addEventListener("wheel",u=>{o()||u.ctrlKey||(u.preventDefault(),e.look(0,-u.deltaY*.052))},{passive:!1});const v=(...u)=>Number(u.some(m=>a.has(m)));return{clear:p,read:()=>{if(o())return Ir();const u=!!e.walker||e.guided;return{forward:v("KeyW")-v("KeyS")-c.y,right:v("KeyD")-v("KeyA")+c.x,climb:e.walker?0:v("KeyE","Space")-v("KeyQ","KeyC")-(u?0:r.y),turn:v("ArrowRight")-v("ArrowLeft")+r.x,tilt:v("ArrowUp")-v("ArrowDown")-(u?r.y:0),boost:c.boost||!!v("ShiftLeft","ShiftRight"),lean:n&&r.y!==0,hold:!!s}}}}const Yt=300,pt=[{name:"Piazza dei Bruzi",x:-222,z:-425,pose:{x:-205,y:262,z:-478,heading:190,pitch:-24},walk:{x:-225,z:-458,heading:170,pitch:6},label:["Piazza dei Bruzi",22,14,"left"]},{name:"Corso Mazzini",x:-333,z:-690,pose:{x:-262,y:266,z:-512,heading:338,pitch:-17},walk:{x:-310,z:-642,heading:338,pitch:6},label:["Corso Mazzini",24,12,"left"]},{name:"Piazza XI Settembre",x:-440,z:-922,pose:{x:-398,y:262,z:-850,heading:330,pitch:-22},walk:{x:-412,z:-891,heading:320,pitch:10},label:["XI Settembre",24,12,"left"]},{name:"Piazza Kennedy",x:-506,z:-1205,pose:{x:-489,y:255,z:-1172,heading:343,pitch:-19},walk:{x:-490,z:-1176,heading:331,pitch:6},label:["Piazza Kennedy",24,12,"left"]},{name:"Piazza Bilotti",x:-592,z:-1420,pose:{x:-545,y:270,z:-1350,heading:322,pitch:-22},walk:{x:-578,z:-1405,heading:330,pitch:6},label:["Piazza Bilotti",26,12,"left"]}],mt=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},walk:{x:-1404,z:-2268,heading:104,pitch:4},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},walk:{x:-2122,z:-2210,heading:249,pitch:3},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},walk:{x:-2430.62,z:-2243.5,heading:78,pitch:3},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},walk:{x:-2644,z:-2128,heading:49,pitch:1},label:["Campo Scuola",0,108]}],gt=[{id:"vaglio-lise",name:"Stazione di Vaglio Lise",x:26,z:-3162,lift:16,pose:{x:-118,y:248,z:-3150,heading:52,pitch:-17},walk:{x:12,z:-3215.8,heading:91,pitch:8},label:["Vaglio Lise",0,-24]},{id:"torre-alta",name:"Torre Alta",x:-937,z:-3355,lift:20,pose:{x:-860,y:300,z:-3220,heading:325,pitch:-20},walk:{x:-900,z:-3300,heading:325,pitch:4},label:["Torre Alta",0,-24]},{id:"parco-green",name:"Parco Nicholas Green",x:-938,z:-3793,lift:6,pose:{x:-780,y:240,z:-3745,heading:321,pitch:-34},walk:{x:-808,z:-3783,heading:315,pitch:0},label:["Parco Green",0,-24]},{id:"piscina",name:"Piscina comunale",x:-1325,z:-3507,lift:8,pose:{x:-1215,y:265,z:-3425,heading:320,pitch:-34},walk:{x:-1252.6,z:-3454,heading:348,pitch:2},label:["Piscina",0,-24]}],xt=[{id:"cimitero",name:"Cimitero di Cosenza",x:1300,z:-520,lift:10,pose:{x:1390,y:420,z:-600,heading:225,pitch:-25},walk:{x:1335,z:-540,heading:260,pitch:2},label:["Cimitero",20,-24,"right"]},{id:"palasport",name:"Palasport di Casali",x:879,z:169,lift:14,pose:{x:823,y:297,z:225,heading:45,pitch:-27},walk:{x:913,z:168,heading:269,pitch:4},label:["Palasport",30,-40,"left"]},{id:"stazione-casali",name:"Stazione di Casali",x:649,z:153,lift:12,pose:{x:600,y:285,z:215,heading:38,pitch:-23},walk:{x:634,z:157.6,heading:98,pitch:3},label:["Stazione",0,60]}],ro=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],lo=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],Fn=t=>!Ge(St,t.x,t.z)&&Ge(na,t.x,t.z)||Math.hypot(t.x+222,t.z+425)<66;function Xt(t,e=!1){if(e&&Ge(na,t.x,t.z)){const{along:a,distance:n}=so(t.x,t.z);if(n<18)return a<139?"Confluenza":Math.abs(a-jt[2].at)<34?"Piazza Duomo":a>790?"Piazza XV Marzo":"Corso Telesio"}if(Ge(Ct,t.x,t.z)){const a=mt.find(n=>Math.hypot(t.x-n.pose.x,t.z-n.pose.z)<45);return a?a.id==="marulla"?"Stadio Marulla":a.name:Math.hypot(t.x+2429,t.z+2239)<145?"Stadio Marulla":Math.hypot(t.x+2600,t.z+2114)<130?"Campo Scuola":t.x>-1660&&t.x<-1140&&t.z<-2e3?"Città 2000":"Via degli Stadi"}if(Ge(Rt,t.x,t.z)){const a=gt.find(n=>Math.hypot(t.x-n.x,t.z-n.z)<170);return a?a.id==="vaglio-lise"?"Vaglio Lise":a.name:t.x>-420?"Via Popilia":"Torre Alta"}if(Ge($t,t.x,t.z)){const a=xt.find(n=>Math.hypot(t.x-n.x,t.z-n.z)<(n.id==="cimitero"?130:80));return a?a.name:t.z>-60?"Casali":t.z>-240?"Vallone di Rovito":t.z<-580?"SS107 Silana":t.x>790?"Cimitero di Cosenza":"Via Gravina"}if(Fn(t)){const[a]=pt.filter(n=>n.name!=="Corso Mazzini").map(n=>({name:n.name,d:Math.hypot(t.x-n.x,t.z-n.z)})).sort((n,i)=>n.d-i.d);return a.d<90?a.name:Math.abs(t.x+240-.35*(t.z+450))<60&&t.z>-1380?"Corso Mazzini":"Città nuova"}const o=lo.find(a=>Math.hypot(t.x-a.x,t.z-a.z)<85);return o?o.name:Math.hypot(t.x-30,t.z+344)<175?"Confluenza":Math.hypot(t.x+77,t.z-346)<174?"Castello":Math.hypot(t.x-130,t.z-71)<125?"Piazza Duomo":Ge(St,t.x,t.z)?"Centro storico":"Cosenza"}const jr=12;function Br(t){let e,o;t.then(z=>{e=z,o?.()},()=>{});const{x:a,z:n,width:i,depth:s}=Ne,d=a-i/2,c=n-s/2,r=new Path2D;for(const z of["centro","corso"])for(let M=0;M<=it;M++){const q=lt(M,z);M===0?r.moveTo(q.x,q.z):r.lineTo(q.x,q.z)}const l=new Path2D;for(const[z,M]of Je)l.lineTo(z,M);const f=jt.map(({at:z,name:M})=>({...yt(z),name:M,label:[M,0,-28]})),h=pt.map(({walk:z,name:M,label:q})=>({...z,name:M,label:q})),p=mt.map(({walk:z,name:M,label:q})=>({...z,name:M,label:q})),v=gt.map(({walk:z,name:M,label:q})=>({...z,name:M,label:q})),u=xt.map(({walk:z,name:M,label:q})=>({...z,name:M,label:q})),m=[...f,...h,...p,...v,...u],y=[...ro,...lo,...pt,...mt,...gt,...xt],k=new Set(["Confluenza","Duomo","Castello","Corso Mazzini","Piazza Bilotti","Città 2000","Marulla","Campo Scuola","Vaglio Lise","Torre Alta","Cimitero","Stazione"]),x=(z,M)=>z===kt?M?h:pt:z===Ct?M?p:mt:z===Rt?M?v:gt:z===$t?M?u:xt:z===St?M?f:[...ro,...lo]:M?m:y;function g({width:z,height:M},q){const C=Math.min(z/(q.width+120),M/(q.depth+120));return{scale:C,k:q===Ne?1/C:Math.max(q.width,q.depth)/1e3}}function w(z,{x:M,z:q,label:[C,b,j,L]},B,G){const A=B===Ne;if(A&&!k.has(C))return;const I=A&&L==="left",V=A?G*.45:1;return z.font="800 "+(A?24:38)*G+"px Manrope",z.textAlign=I?"right":L??"center",{text:C,x:M+(I?-b:b)*V,z:q+j*V}}function _(z,M,q,C=!1){q&&!e&&(o=()=>_(z,M,q,C));const b=z.getContext("2d"),j=z.width,L=z.height,B=q&&g(z,q),G=B?B.scale:j/(C?142:544),A=q?q.x:oe(M.x,d+20,d+i-20),I=q?q.z:oe(M.z+(C?6:24),c+20,c+s-20),V=q===Ne,U=B?B.k:C?.28:1;if(b.save(),b.translate(j/2-A*G,L/2-I*G),b.scale(G,G),b.fillStyle="#243b41",b.fillRect(A-j/G,I-L/G,2*j/G,2*L/G),e&&b.drawImage(e,d-Yt,c-Yt,i+2*Yt,s+2*Yt),[Ct,Rt,$t].includes(q)||(b.save(),b.strokeStyle=C?"#9df4c8":"#ffda65",b.lineWidth=V?1.5*U:(C?5:3.6)*U,b.lineCap="round",C||b.setLineDash([6,9]),b.stroke(C?l:r),b.restore()),q){b.lineWidth=2,b.strokeStyle="#a1b5b69a";const N=q.parts??[q],$=({x:W,z:E,width:X,depth:ee},Q=0)=>[W-X/2-Q,E-ee/2-Q,X+2*Q,ee+2*Q];for(const W of N){const E=new Path2D;E.rect(...$(q,100));for(const X of N)X!==W&&E.rect(...$(X,2));b.save(),b.clip(E,"evenodd"),b.strokeRect(...$(W)),b.restore()}}for(const N of x(q,C)){b.beginPath(),b.arc(N.x,N.z,(V?4.5:q?10:8)*U,0,Math.PI*2),b.fillStyle="#ffcf54",b.fill(),b.lineWidth=(V?1.5:q?4:3)*U,b.strokeStyle="#192e36",b.stroke();const $=q&&w(b,N,q,U);$&&(b.strokeStyle="#16252f",b.lineWidth=(V?4:8)*U,b.strokeText($.text,$.x,$.z),b.fillStyle="#fff",b.fillText($.text,$.x,$.z))}if(!Ge(q??Ne,M.x,M.z)){b.restore();return}b.translate(M.x,M.z),b.scale(U,U),b.rotate(M.heading*Pe);const S=b.createRadialGradient(0,0,1,0,0,112);S.addColorStop(0,"#ffdc76a6"),S.addColorStop(1,"#ffdc7600"),b.fillStyle=S,b.beginPath(),b.moveTo(0,0),b.arc(0,0,V?46:112,-2.16,-.98),b.fill(),b.beginPath();const D=V?11:24,F=V?7:17;b.moveTo(0,-D),b.lineTo(F,D*.7),b.lineTo(0,D*.38),b.lineTo(-F,D*.7),b.closePath(),b.fillStyle="#ffcb40",b.strokeStyle="#fff",b.lineWidth=V?2:4,b.shadowColor="#12212b",b.shadowBlur=6,b.fill(),b.stroke(),b.restore()}function O(z,M,q,C){const b=z.getContext("2d"),{scale:j,k:L}=g(z,M),B=z.getBoundingClientRect(),G=Math.min(B.width/z.width,B.height/z.height)*j,A=M.x+(C.clientX-B.x-B.width/2)/G,I=M.z+(C.clientY-B.y-B.height/2)/G;let V,U=jr/G;b.save();for(const S of x(M,q)){let D=Math.hypot(A-S.x,I-S.z);const F=w(b,S,M,L);if(F){const{actualBoundingBoxLeft:N,actualBoundingBoxRight:$,actualBoundingBoxAscent:W,actualBoundingBoxDescent:E}=b.measureText(F.text),X=(ee,Q,J)=>Math.max(Q-ee,0,ee-J);D=Math.min(D,Math.hypot(X(A,F.x-N,F.x+$),X(I,F.z-W,F.z+E)))}D<U&&(V=S.name,U=D)}return b.restore(),{x:A,z:I,name:V}}return{draw:_,pick:O}}const Pt="Non disponibile";function Or(t,e){for(const a of["Microsoft Edge","Google Chrome","Opera","Samsung Internet","Chromium"]){const n=e?.find(i=>i.brand===a);if(n?.version)return a.replace("Google ","").replace("Microsoft ","")+" "+n.version}const o=[["Edge",/Edg(?:A|iOS)?\/([\d.]+)/],["Opera",/OPR\/([\d.]+)/],["Samsung Internet",/SamsungBrowser\/([\d.]+)/],["Firefox",/(?:FxiOS|Firefox)\/([\d.]+)/],["Chrome",/(?:Chrome|CriOS)\/([\d.]+)/],["Safari",/Version\/([\d.]+).*Safari\//]];for(const[a,n]of o){const i=t.match(n)?.[1];if(i)return a+" "+i.replace(/\.0\.0\.0$/,"")}return Pt}async function Nr(t=navigator){const{userAgent:e,userAgentData:o}=t;let a={};try{o&&(a=await o.getHighEntropyValues(["model","platformVersion","fullVersionList"]))}catch{}const n=Or(e,a.fullVersionList),i=e.match(/\b(iPhone|iPad|iPod)\b/)?.[1]||(/Macintosh/.test(e)&&t.maxTouchPoints>1?"iPad":"");if(i){const c=e.match(/OS ([\d_]+)/)?.[1].replaceAll("_",".");return{model:i,system:[i==="iPad"?"iPadOS":"iOS",c].join(" ").trim(),browser:n}}if(o?.platform==="Android"||/Android/.test(e)){const c=e.match(/Android ([\d.]+); ([^;)]+?) Build\//),r=a.model?.trim()||c?.[2]||Pt,l=a.platformVersion?.replace(/\.0\.0$/,"")||c?.[1];return{model:r,system:["Android",l].join(" ").trim(),browser:n}}const s=o?.platform||(/Macintosh/.test(e)?"macOS":e.match(/Windows|Linux/)?.[0])||Pt;return{model:a.model?.trim()||(s==="macOS"?"Mac":s===Pt?Pt:"Computer"),system:s,browser:n}}function Vr(t,e,o,a){e.sort((m,y)=>m-y);const n=m=>e[Math.ceil(m*e.length)-1],i=m=>m.toFixed(1).replace(".",","),s=i(n(.95))+" ms",[d,...c]=[...o].sort((m,y)=>y[1]-m[1]).map(([m])=>m),r=document.createElement("dl");function l(m,y){const k=document.createElement("div");k.className="line";const x=document.createElement("dt"),g=document.createElement("dd");return x.textContent=m,g.textContent=y,k.append(x,g),r.append(k),g}l("FPS mediani",i(1e3/n(.5))),l("Tempo per fotogramma · p95",s),l("Fotogrammi oltre 100 ms",String(e.filter(m=>m>100).length)),l(c.length?"Risoluzione più frequente":"Risoluzione",d);const f=l("Dispositivo","…"),h=l("Sistema","…"),p=l("Browser","…");l("Versione","0.0.80"),l("Commit","96ddd4f");const v=document.createElement("p");v.textContent=e.length+" fotogrammi in "+a+" secondi di volo. Il 95% ha richiesto al massimo "+s+".",c.length&&v.append(document.createElement("br"),"Altre risoluzioni · "+c.join(", "));const u=document.createElement("button");u.textContent="Copia risultati",u.setAttribute("aria-live","polite"),u.disabled=!0,t.append(r,v,u),Nr().then(m=>{f.textContent=m.model,h.textContent=m.system,p.textContent=m.browser,u.disabled=!1}),u.onclick=async()=>{const m=[...r.children].map(y=>[...y.children].map(k=>k.textContent).join(" · "));try{await navigator.clipboard.writeText(["Cosenza3d · Prestazioni in volo",...m,v.innerText].join(`
`)),u.textContent="Risultati copiati"}catch{u.textContent="Copia non disponibile"}}}const K=t=>document.getElementById(t),vt=t=>'<svg><use href="#i-'+t+'"/></svg>',Ao="Nessun punto libero qui vicino",Hr=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0");function je(t,e){const o=K(t);o.textContent!==e&&(o.textContent=e)}function Gr(t){const e=(t%360+360)%360,o=["N","NE","E","SE","S","SO","O","NO"],a=K("compass").getContext("2d");a.clearRect(0,0,720,104),a.textAlign="center",a.font="bold 25px Plex, monospace";for(let n=Math.floor((e-56)/5)*5;n<=e+56;n+=5){const i=360+(n-e)*6.8;a.fillStyle=n%90===0?"#ffda6f":"#fff",n%45===0&&a.fillText(o[(n/45+8)%8],i,27);const s=n%15===0;a.fillRect(i-1,39,s?3:2,s?15:8)}je("heading",(Math.round(e)%360).toString().padStart(3,"0")+"°")}const Kr=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi in volo","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera o corri","Maiusc"],["Ritorna al punto di partenza","R"],["Passa a piedi o in volo","T"],["Mappa e punti di partenza","M"],["Etichette in volo","L"],["Cambia l’ora del giorno","O ← →"],["Segui, interrompi o riprendi il giro","G"],["Pausa","P"]],_n="<p>Scegli <b>A piedi</b> per scendere a terra. Segui la linea verde sulla mappa o avvia <b>Passeggiata</b> per percorrere Corso Telesio fino al Rendano. Con <b>Vola</b> riparti dal punto in cui sei.</p><p>Durante un giro guidato puoi guardarti intorno: dopo qualche secondo la vista torna sul percorso. Se ti muovi il giro si interrompe, e con <b>Riprendi</b> continua da dove l’hai lasciato.</p><p>Se sei a Cosenza, apri la mappa e scegli <b>Localizzami a piedi</b> per partire da dove sei. Il gioco legge la posizione una sola volta. Per allegare una foto, scegli <b>Pausa → Segnala qui</b>.</p>",Yr="<p>Con la leva sinistra ti muovi e, spingendola oltre il bordo, acceleri. Con la destra ruoti e, in volo, sali e scendi.</p><p>In volo la vista si inclina verso il basso quando sali e si rialza quando scendi. Trascina un dito sul paesaggio per correggerla. A piedi inclini lo sguardo con la leva destra.</p>"+_n+"<p>Apri la mappa e tocca un luogo, o un punto qualsiasi, per andarci. Con la casa torni alla confluenza. Con il sole in alto scegli l’ora del giorno.</p>",Xr="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera.</p><p>Apri la mappa e fai clic su un luogo, o su un punto qualsiasi, per andarci.</p>"+_n+Kr.map(([t,e])=>'<div class="line"><span>'+t+"</span><span>"+e.split(" ").map(o=>"<kbd>"+o+"</kbd>").join("")+"</span></div>").join(""),Qr=`
  <p>Circa 17,1 km² da esplorare in volo e a piedi, da Vaglio Lise a Casali e a via degli Stadi. Terreno, altezze e tetti derivano da un rilievo laser del 2009–2014. Colori e finestre di molte case sono verosimili. Alcune botteghe di Corso Telesio sono ricostruite dalle foto. Altre botteghe e gli arredi sono indicativi.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo laser a 1 m del <a href="https://sim.mase.gov.it/pst">Ministero dell’Ambiente e della Sicurezza Energetica</a>, Piano Straordinario di Telerilevamento, riproiettato e ricampionato · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Per i monti intorno, Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p>Colori dei tetti, alberi e auto letti sull’<a href="https://geoportale.agea.gov.it/">ortofoto AGEA 2024</a>, © AGEA · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./crediti.html">Fonti e crediti completi</a> · Three.js · Manrope · IBM Plex Mono</p>`;function Zr(t,e,o,a,n,i){const s=K("panel"),d=K("hud"),c=K("rotate"),r=Ur(K("view"),t,()=>s.open||c.open),l=K("reticle"),f=K("map");let h=!0,p=!1,v=!1,u=!1,m=!1,y=-1/0,k=-1/0,x="",g=0,w=null;const _=new Map,O=K("view"),z=[...ro,...mt,...gt,...xt,...pt.map(T=>({...T,lift:20}))].map((T,te)=>{const ae=document.createElement("button");ae.className=te===0?"mark river":"mark",ae.innerHTML="<span>"+T.name+"<em></em></span>",ae.title="Vai a "+T.name,ae.onclick=()=>C("t"in T?T.t:T.pose),K("marks").append(ae);const H=new ce(T.x,0,T.z);return{button:ae,distance:ae.querySelector("em"),target:H,lift:T.lift,width:[152,110,239,135,162,251,153,215,120,205,155,185,182,172,150,145,175,145,130][te],river:te===0}});function M(T,te){x=T,g=performance.now()+te}function q(){r.clear(),w=null,g=0,s.open&&s.close(),k=y=-1/0}function C(T=0,te="centro"){a(T,te),q()}function b(T){return t.land(T)?(q(),!0):(s.open||M(Ao,2400),!1)}function j(T=0,te=!1){C(),b(yt(T)),te&&t.walker&&(t.walker.guided=T)}function L(T,te){const ae=ge=>{const ue=(t.pose.heading+ge)*Pe;return[T-110*Math.sin(ue),te+110*Math.cos(ue)]},[H,R]=[0,180,90,270].map(ae).find(([ge,ue])=>Ge(Ne,ge,ue))??Ln(Ne,...ae(0)),le=t.floor(T,te),pe=Math.max(le,t.floor(H,R))+75;C({x:H,y:pe,z:R,heading:Math.atan2(T-H,R-te)/Pe,pitch:-Math.atan2(pe-le,Math.hypot(T-H,te-R))/Pe})}function B(){t.walker?j():C()}function G(){const T=t.pose,te=lt(0);t.walker?C(T):Math.hypot(T.x-te.x,T.z-te.z)<1?j():b({...T,pitch:1})}function A(){r.clear();const{walker:T}=t;if(w)I();else if(t.guided)t.interrupt();else if(T){const{distance:te,along:ae}=so(t.pose.x,t.pose.z),H=ae<nt-3;te<.01&&H?T.follow(ae,t.pose):j(te<12&&H?ae:t.resumable?T.paused:0,!0)}else t.resumable?t.resume():(C(0,Fn(t.pose)?"corso":"centro"),t.elapsed=0)}function I(){w=null,t.elapsed=t.paused=null}function V(){C(),t.elapsed=0,w=[],_.clear(),y=-1/0}function U(){h=!h,K("pins").setAttribute("aria-pressed",String(h)),K("marks").hidden=!h}const S=K("hour"),D=K("daytime");Object.assign(S,{min:Mt.from,max:Mt.to,step:Mt.step,value:n});function F(){const T=gr(Number(S.value));je("clock",T),S.setAttribute("aria-valuetext",T)}F(),S.oninput=()=>{F(),i(Number(S.value))},S.onpointerup=()=>S.blur();function N(T=D.hidden){D.hidden=!T,K("sun").setAttribute("aria-expanded",String(T)),T?S.focus({preventScroll:!0}):S.blur()}const $=K("full"),W=matchMedia("(pointer:coarse)"),E=!document.fullscreenElement&&matchMedia("(display-mode: fullscreen)").matches;$.hidden=!document.fullscreenEnabled||W.matches&&E;function X(T){d.hidden||c.open||s.open||T.touches.length||$.contains(T.target)||ee("auto")}W.matches&&!$.hidden&&!document.fullscreenElement&&document.addEventListener("touchend",X);async function ee(T="toggle"){if(document.removeEventListener("touchend",X),!$.hidden)try{document.fullscreenElement?T==="toggle"&&await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{T==="toggle"&&M("Schermo intero non disponibile.",3e3)}}function Q(){const T=!!document.fullscreenElement,te=T?"Esci dallo schermo intero":"Schermo intero";$.innerHTML=vt(T?"small":"full"),$.setAttribute("aria-label",te),$.title=te+" (F)"}Q(),document.addEventListener("fullscreenchange",()=>{Q(),g=0});function J(T){r.clear();const te={pause:t.walker?"Passeggiata in pausa":"Volo in pausa",help:"Comandi",map:(W.matches?"Tocca":"Clicca")+" dove vuoi andare",info:"Fonti e crediti",results:"Prestazioni in volo"};je("title",te[T]);const ae=K("content");K("version").hidden=T!=="pause",s.classList.toggle("atlas",T==="map"),s.classList.toggle("results",T==="results"),ae.replaceChildren();let H=ae;const R=(le,pe,ge,ue="")=>{const Le=document.createElement("button");Le.className="link",Le.innerHTML=vt(le)+pe+"<small>"+ue+"</small>",Le.onclick=ge,H.appendChild(Le)};if(T==="pause")R("camera","Segnala qui",()=>location.assign(xi({name:Xt(t.pose,!!t.walker),view:pa(t.pose),walking:!!t.walker}))),R("home","Torna alla partenza",B,"R"),R("map","Mappa e punti di partenza",()=>J("map"),"M"),R("keys","Comandi",()=>J("help"),"?"),R("speed","Prova prestazioni",V,it+" s"),R("info","Fonti e crediti",()=>J("info")),R("info","Torna al sito",()=>location.assign("./index.html?sito"));else if(T==="results"&&w?.length)Vr(ae,w,_,it),R("speed","Ripeti la prova",V);else if(T==="map"){let le=function(ie){$e++,ze.disabled=!1,Ce.textContent="",we=ie,ge.forEach((de,P)=>de.setAttribute("aria-pressed",String(_e===(P===1))));const Z=ie===Ne,ne=Z||ie===St,Me=Z||ie===kt;Fe.forEach((de,P)=>pe[P].setAttribute("aria-pressed",String(de===ie))),Le.replaceChildren(),Le.scrollTop=0;const He=ie.width+120,Ee=ie.depth+120,Qe=880/Math.max(He,Ee);ue.width=Math.round(He*Qe),ue.height=Math.round(Ee*Qe),o.draw(ue,t.pose,ie,_e),ve.clear();const Ze=[...Me?pt:[],...Z||ie===Ct?mt:[],...Z||ie===Rt?gt:[],...Z||ie===$t?xt:[]];if(_e){if(ne){for(const{at:de,name:P}of jt)ke("walk",P,()=>j(de));R("play","Passeggiata guidata",()=>j(0,!0),Math.round(nt)+" m")}for(const{pose:de,walk:P,name:Y}of Ze)ke("walk",Y,()=>{C(de),b(P)});return}if(ne){for(const{t:de,name:P}of ro)ke("goto",P,()=>C(de));for(const{pose:de,name:P}of lo)ke("goto",P,()=>C(de));R("goto","Panorama sulla città moderna",()=>C(it),"↗")}for(const{pose:de,name:P}of Ze)ke("goto",P,()=>C(de));Me&&R("play","Volo guidato sul Corso",()=>{C(0,"corso"),t.elapsed=0})};ae.innerHTML='<div id="locate-status" role="status"></div><div id="areas"><button>Tutta Cosenza</button><button>Centro storico</button><button>Corso Mazzini</button><button>Città 2000 e via degli Stadi</button><button>Torre Alta e Vaglio Lise</button><button>Casali e cimitero</button></div><canvas id="atlas" aria-label="Mappa di Cosenza"></canvas><div id="destinations"><div id="travel"><button>'+vt("drone")+"In volo</button><button>"+vt("walk")+'A piedi</button></div><div id="locations" aria-live="polite"></div></div>';const pe=ae.querySelectorAll("#areas button"),ge=ae.querySelectorAll("#travel button"),ue=K("atlas"),Le=K("locations");H=Le;const ve=new Map,ke=(ie,Z,ne)=>{ve.set(Z,ne),R(ie,Z,ne,"↗")},Fe=[Ne,St,kt,Ct,Rt,$t];let _e=!!t.walker,we=Ne;const ze=K("locate"),Ce=K("locate-status");let $e=0;ze.onclick=async()=>{const ie=++$e;ze.disabled=!0,Ce.textContent="Ricerca della posizione…";const{coords:Z,error:ne}=await ki();if(ie!==$e||!s.open||!Ce.isConnected)return;if(ze.disabled=!1,!Z){Ce.textContent=ne;return}const Me=wi(Z.latitude,Z.longitude);if(!Me){Ce.textContent="La posizione è fuori dall’area esplorabile di Cosenza.";return}if(!b({...Me,heading:t.pose.heading,pitch:0})){Ce.textContent=Ao;return}const He=Math.round(Math.hypot(t.pose.x-Me.x,t.pose.z-Me.z)),Ee=He?"Punto libero a "+He+" m":Xt(t.pose,!0);M(Ee+" · Precisione ±"+Math.ceil(Z.accuracy)+" m",3500)},ue.onclick=ie=>{const{x:Z,z:ne,name:Me}=o.pick(ue,we,_e,ie);$e++,ze.disabled=!1,Me?ve.get(Me)():Ge(Ne,Z,ne)?_e?b({x:Z,z:ne,heading:t.pose.heading,pitch:0})||(Ce.textContent=Ao):L(Z,ne):Ce.textContent="Questo punto è fuori dall’area esplorabile."},Fe.forEach((ie,Z)=>{pe[Z].onclick=()=>le(ie)}),ge.forEach((ie,Z)=>ie.onclick=()=>{_e=Z===1,le(we)}),le(we)}else ae.innerHTML=T==="help"?W.matches?Yr:Xr:Qr,ae.querySelectorAll("a").forEach(le=>{le.target="_blank",le.rel="noopener"});s.open||s.showModal(),s.scrollTop=0}K("pause").onclick=()=>J("pause"),K("help").onclick=()=>J("help"),K("info").onclick=()=>J("info"),K("mini").onclick=()=>J("map"),K("pins").onclick=U,K("sun").onclick=()=>N(),$.onclick=()=>ee(),K("guide").onclick=A,K("walk").onclick=G,K("home").onclick=B,K("close").onclick=K("resume").onclick=()=>s.close(),s.onclick=T=>{T.target===s&&s.close()},s.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",T=>{T.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",T=>{if(!(c.open||T.altKey||T.ctrlKey||T.metaKey||T.repeat)){if(s.open){(T.code==="KeyP"||T.code==="KeyM"||T.key==="?")&&s.close();return}if(T.code==="Escape"&&!D.hidden){T.preventDefault(),N(!1);return}T.code==="KeyO"&&N(),(T.code==="KeyP"||T.code==="Escape")&&(T.preventDefault(),J("pause")),T.key==="?"&&J("help"),T.code==="KeyM"&&J("map"),T.code==="KeyL"&&!t.walker&&U(),T.code==="KeyR"&&B(),T.code==="KeyT"&&G(),T.code==="KeyG"&&A(),T.code==="KeyF"&&ee()}});const fe=new ce;function be(T,te){if(d.hidden)return;if(w&&t.detour.turned&&I(),w){if(te>0){w.push(te*1e3);const R=O.width+" × "+O.height;_.set(R,(_.get(R)??0)+1)}t.elapsed===null&&(t.completed&&J("results"),I())}const{resumable:ae}=t;if(p!==t.guided||v!==!!t.walker||u!==ae){p&&ae&&M("Giro interrotto · Premi Riprendi per continuare",3500),p=t.guided,v=!!t.walker,u=ae,p&&(M(m||w?"":"Trascina per guardarti intorno",4500),m=!0),d.classList.toggle("guiding",p),d.classList.toggle("walking",v),je("mode",v?p?"Passeggiata":"A piedi":p?"Volo guidato":"Volo libero"),d.querySelector(".brand use").setAttribute("href",v?"#i-walk":"#i-drone");const R=K("walk"),le=v?"Passa in volo":"Passa a piedi";R.innerHTML=vt(v?"drone":"walk")+"<span>"+(v?"Vola":"A piedi")+"</span>",R.title=le+" (T)",R.setAttribute("aria-label",le),je("meter-title",v?"Percorsi":"Quota"),K("meter-icon").innerHTML='<use href="#i-'+(v?"walk":"height")+'"/>';const pe=K("right-stick"),ge=v||p?"Guarda intorno":"Quota e rotazione";pe.querySelector("span").textContent=ge,pe.setAttribute("aria-label","Leva · "+ge),K("resume").innerHTML=vt("play")+(v?"Riprendi la passeggiata":"Riprendi il volo"),K("guide").innerHTML=vt(p?"stop":"play")+"<span>"+(p?"Interrompi":u?"Riprendi":v?"Passeggiata":"Volo guidato")+"</span>",K("route").hidden=!p,K("progress").max=v?nt:it,k=y=-1/0}const H=t.pose;if(!v){const R=(1+Math.tan(H.pitch*Pe)*e.projectionMatrix.elements[5])*50;l.hidden=R<=0||R>=100,l.hidden||(l.style.top=R+"%")}if(h){const R=[];for(const{button:le,target:pe,lift:ge,distance:ue,width:Le,river:ve}of z){if(v){le.hidden=!0;continue}pe.y=t.floor(pe.x,pe.z)+ge,fe.copy(pe).project(e);const ke=(fe.x+1)*innerWidth/2,Fe=(1-fe.y)*innerHeight/2,_e=e.position.distanceTo(pe),we=Le*(innerWidth<740?.44:.51);if(le.hidden=fe.z>=1||fe.z<=-1||ke<we+8||ke>innerWidth-we-8||Fe<(innerWidth<620?180:125)||Fe>innerHeight-(ve?140:100)||_e<(ve?45:109)||_e>1500||p&&Fe<210&&Math.abs(ke-innerWidth/2)<165+we||R.some(([Ce,$e,ie])=>Math.abs(ke-Ce)<ie+we+10&&Math.abs(Fe-$e)<47),le.hidden)continue;R.push([ke,Fe,we]),le.style.left=ke.toFixed(1)+"px",le.style.top=Fe.toFixed(1)+"px";const ze=Math.round(_e)+" m";ue.textContent!==ze&&(ue.textContent=ze)}}if(!(T-y<40)){if(y=T,je("height",String(Math.round(t.walker?.distance??H.y-t.floor(H.x,H.z)))),je("speed",String(Math.round(t.speed*3.6))),je("notice",T<g?x:t.warning),Gr(H.heading),t.walker?.guided!=null){const R=t.walker.guided;je("leg",R<140?"Lungo il Busento":R<445?"Corso Telesio":R<512?"Piazza Duomo":"Verso il Rendano"),je("timer",Math.round(R)+" / "+Math.round(nt)+" m"),K("progress").value=R}else if(t.elapsed!==null){const R=t.elapsed;je("leg",w?"Prova prestazioni":t.route==="corso"?Xt(H):R<16?"Crati e Busento":R<46?"Verso il Duomo":R<75?"Salita al Castello":"Panorama sulla valle"),je("timer",Hr(R)+" / 1:30"),K("progress").value=R}T-k<95||(k=T,je("location",Xt(H,v)),o.draw(f,H,void 0,v))}}function Ve(T){const te=K("update");te.textContent="Nuova versione "+T+" · Aggiorna",te.hidden=!1,te.onclick=()=>{const ae=new URL(location.href),{searchParams:H}=ae;for(const R of["t","tour","corso","luogo","piedi"])H.delete(R);H.set("view",pa(t.pose).join(",")),t.walker&&H.set("piedi","1"),Tn(T,ae)}}return{update:be,input:r,offerUpdate:Ve,say:M,paused:()=>s.open}}async function Dn(t,e={}){const o=await fetch(t);if(!o.ok)throw new Error("Dati mancanti · "+t);return createImageBitmap(await o.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...e})}function In(t,e){return(typeof document>"u"?new OffscreenCanvas(t,e):Object.assign(document.createElement("canvas"),{width:t,height:e})).getContext("2d",{willReadFrequently:!0})}const Be=4;function Jr(t,e=.012){const o=t%Be,a=Math.floor(t/Be),n=1/Be;return[(o+e)*n,1-(a+1-e)*n,(o+1-e)*n,1-(a+e)*n]}const Wn=128;function el(t,e,o){let a=new Uint8Array(e*o);for(let n=0;n<a.length;n++)a[n]=t[n*4+3]>=Wn?1:0;for(let n=0;n<5;n++){const i=a.slice(),s=t.slice();for(let d=0;d<o;d++)for(let c=0;c<e;c++){const r=d*e+c;if(a[r])continue;let l=0,f=0,h=0,p=0;for(let v=-1;v<=1;v++){const u=d+v;if(!(u<0||u>=o))for(let m=-1;m<=1;m++){const y=c+m;if(y<0||y>=e)continue;const k=u*e+y;a[k]&&(l+=s[k*4],f+=s[k*4+1],h+=s[k*4+2],p++)}}p&&(t[r*4]=l/p,t[r*4+1]=f/p,t[r*4+2]=h/p,i[r]=1)}a=i}}function ja(t,e){const o=Wn/e;let a=0;for(let n=0;n<t.length;n++)t[n]>=o&&a++;return a/t.length}function tl(t,e,o){const a=[{data:new Uint8Array(t.buffer.slice(0)),width:e,height:o}],n=e/Be,i=[];for(let s=0;s<Be*Be;s++){const d=new Uint8Array(n*n);for(let c=0;c<n;c++)for(let r=0;r<n;r++)d[c*n+r]=t[((Math.floor(s/Be)*n+c)*e+s%Be*n+r)*4+3];i.push(ja(d,1))}for(let s=e,d=o,c=1;s>1||d>1;c++){const r=a[c-1],l=Math.max(1,s>>1),f=Math.max(1,d>>1),h=new Uint8Array(l*f*4);for(let v=0;v<f;v++)for(let u=0;u<l;u++){let m=0,y=0,k=0,x=0;for(let w=0;w<4;w++){const _=Math.min(s-1,u*2+(w&1)),O=Math.min(d-1,v*2+(w>>1)),z=(O*s+_)*4,M=r.data[z+3];m+=r.data[z]*M,y+=r.data[z+1]*M,k+=r.data[z+2]*M,x+=M}const g=(v*l+u)*4;x>0&&(h[g]=m/x,h[g+1]=y/x,h[g+2]=k/x),h[g+3]=x/4}const p=l/Be;if(p>=1)for(let v=0;v<Be*Be;v++){const u=v%Be*p,m=Math.floor(v/Be)*p,y=new Uint8Array(p*p);for(let g=0;g<p;g++)for(let w=0;w<p;w++)y[g*p+w]=h[((m+g)*l+u+w)*4+3];let k=.25,x=8;for(let g=0;g<14;g++){const w=(k+x)/2;ja(y,w)<i[v]?k=w:x=w}for(let g=0;g<p;g++)for(let w=0;w<p;w++){const _=((m+g)*l+u+w)*4+3;h[_]=Math.min(255,h[_]*x)}}a.push({data:h,width:l,height:f}),s=l,d=f}return a}async function Ba(t,e){const o=await Dn(t,e?{resizeWidth:512,resizeHeight:512,resizeQuality:"high"}:{}),{width:a,height:n}=o,i=In(a,n);i.drawImage(o,0,0),o.close();const{data:s}=i.getImageData(0,0,a,n);el(s,a,n);const d=new Uint8ClampedArray(s.length);for(let c=0;c<n;c++)d.set(s.subarray(c*a*4,(c+1)*a*4),(n-1-c)*a*4);return tl(d,a,n)}function Oa(t){const{data:e,width:o,height:a}=t[0],n=new po(e,o,a,aa);return n.mipmaps=t,n.generateMipmaps=!1,n.minFilter=fi,n.magFilter=an,n.anisotropy=4,n.needsUpdate=!0,n}let Tt,ol=0;const Lt=new Map;function al(){if(typeof OffscreenCanvas!="function"||!new OffscreenCanvas(1,1).getContext("2d"))return null;const t=new Worker(new URL(""+new URL("officina.worker-BUUPdCcg.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onerror=()=>{Tt=null;for(const{here:e}of Lt.values())e();Lt.clear()},t.onmessage=({data:{id:e,output:o,error:a}})=>{const n=Lt.get(e);Lt.delete(e),a?n?.here():n?.resolve(o)},t}function Qt(t,e,...o){return Tt===void 0&&(Tt=al()),Tt?new Promise((a,n)=>{const i=++ol;Lt.set(i,{resolve:s=>a(s),here:()=>{new Promise(s=>s(e(...o))).then(a,n)}}),Tt.postMessage({id:i,task:t,input:o})}):Promise.resolve(e(...o))}const nl=[1,.85,.7,.6],il={steps:nl,target:1e3/30,slow:1e3/30*1.2,warmup:6e3,settle:700,pause:1500,frames:40,window:1500,gain:.08,raiseAfter:12e3,probation:2e4,backoff:3,lock:6e4,longest:6e5},Na=(t,e)=>t[Math.min(t.length-1,Math.floor(e*t.length))];function sl(t={}){const e={...il,...t},o=e.steps.length-1;let a=0,n=0,i=e.warmup,s=[],d=0,c=null,r=0,l=0,f=0,h=null;function p(y){a=y,s=[],d=0,i=n+e.settle,c=null}const v=()=>Math.min(e.longest,e.raiseAfter*e.backoff**r);function u(y){const k=y.slice().sort((w,_)=>w-_),x=Na(k,.5),g=x<=e.slow&&Na(k,.75)<=1.3*x;if(h?.kind==="lower"){const{from:w,before:_}=h;if(h=null,x>_*(1-e.gain))return l++,f=n+Math.min(e.longest,e.lock*2**(l-1)),p(w)}if(x>e.slow){if(h?.kind==="raise"){r++;const{from:w}=h;return h=null,p(w)}if(n>=f&&a<o)return r++,h={kind:"lower",from:a,before:x,until:0},p(Math.min(o,a+(x>2*e.target?2:1)));c=null;return}if(h?.kind==="raise"){if(x>1.25*h.before){r++;const{from:w}=h;return h=null,p(w)}n>=h.until&&(h=null,r=Math.max(0,r-1));return}if(!g){c=null;return}c??=n,a>0&&n-c>=v()&&(h={kind:"raise",from:a,before:x,until:n+e.probation},p(a-1))}function m(){s=[],d=0,i=Math.max(i,n+e.pause)}return{frame(y){if(!(y>0)||y>250)return m(),e.steps[a];if(n+=y,n<i)return e.steps[a];if(s.push(y),d+=y,s.length>=e.frames||d>=e.window&&s.length>=10){const k=s;s=[],d=0,u(k)}return e.steps[a]},interrupt:m,get scale(){return e.steps[a]},get level(){return a}}}function rl({userAgent:t,width:e,height:o}){return/iPhone|iPod/.test(t)?"Apri il Centro di Controllo scorrendo "+(Math.max(e,o)/Math.min(e,o)<2?"in su dal bordo in basso":"in giù dall’angolo in alto a destra")+". Se il lucchetto con la freccia è acceso, toccalo per spegnerlo.":/Android/.test(t)?"Scorri in giù dal bordo in alto e accendi <b>Rotazione automatica</b>. Se al suo posto leggi <b>Verticale</b>, tocca quello.":"Attiva la rotazione automatica dello schermo."}const ll=["ignoto","asfalto","lastre","cemento","ghiaia","terra","erba","incolto"],dt={step:2,west:me.x-me.width/2,north:me.z-me.depth/2,columns:Math.ceil(me.width/2),rows:Math.ceil(me.depth/2)},xe={lawn:0,dry:1,green:2,rosette:3,flower:4,stalks:5},ft=8,bt=10,Po=t=>ll[t&7]??"ignoto",cl=t=>(t&8)!==0;function dl(t){const e=new Uint8Array(Math.ceil(dt.columns*dt.rows/2));for(let o=0;o<2*e.length;o++){const a=t[o]??0,n=a>>3&15;e[o>>1]|=(a&7|(n>=5&&n<=8?8:0))<<(o&1)*4}return e}function fl(t){const{columns:e,rows:o,step:a,west:n,north:i}=dt;return{read:(s,d)=>{const c=Math.floor((s-n)/a),r=Math.floor((d-i)/a);if(c<0||r<0||c>=e||r>=o)return 0;const l=c+e*r;return t[l>>1]>>(l&1)*4&15}}}async function hl(t){const e=await Dn(t),{columns:o,rows:a}=dt,n=256;if(e.width!==o||e.height!==a)throw new Error("suolo.webp non ha le dimensioni attese");const i=In(o,n),s=new Uint8Array(o*a);for(let d=0;d<a;d+=n){const c=Math.min(n,a-d);i.clearRect(0,0,o,n),i.drawImage(e,0,d,o,c,0,0,o,c);const{data:r}=i.getImageData(0,0,o,c);for(let l=0;l<o*c;l++)s[d*o+l]=r[4*l]}return e.close(),dl(s)}function pl({offsets:t,segments:e}){const o=bn.indexOf("mancini");return(a,n,i)=>{const s=Math.floor((a-zn)/Ut),d=Math.floor((n-Mn)/Ut);if(s<0||s>=No||d<0||d>=Sn)return!1;const c=d*No+s;for(let r=t[c];r<t[c+1];r++){const l=t[r]*4,f=e[l+4],h=e[l+5];if(!f||e[l+6]<0)continue;const p=a-e[l],v=n-e[l+1],u=e[l+2],m=e[l+3],y=oe(p*u+v*m,0,f),k=(e[l+6]&(1<<Bo)-1)===o&&u*v>m*p?kn:0;if((p-u*y)**2+(v-m*y)**2<(h+Math.max(i,k))**2)return!0}return!1}}const To=new Set(["asfalto","lastre","cemento","ignoto"]),ul=[{tile:0,variants:4,aspect:2.2},{tile:4,variants:4,aspect:.85},{tile:8,variants:2,aspect:.85},{tile:10,variants:2,aspect:1.7},{tile:12,variants:2,aspect:.75},{tile:14,variants:2,aspect:.7}],tt=[1,1,.95],vl=[2.1,1.45,.6],ml=[2.3,1.6,.9],gl={erba:[[xe.lawn,.85,.045,.09,tt],[xe.green,.04,.12,.22,tt],[xe.dry,.03,.2,.35,[1.3,1.1,.8]],[xe.rosette,.03,.05,.09,tt],[xe.flower,.03,.1,.18,tt]],incolto:[[xe.dry,.4,.22,.45,[1,1,1]],[xe.lawn,.25,.05,.09,vl],[xe.green,.08,.12,.25,[1.4,1.15,.7]],[xe.rosette,.1,.05,.1,tt],[xe.stalks,.08,.15,.3,[1,1,1]],[xe.flower,.04,.1,.18,tt]],terra:[[xe.stalks,.12,.12,.28,[1,1,1]],[xe.rosette,.1,.04,.08,[1.5,1.2,.8]],[xe.lawn,.08,.04,.07,ml]],ghiaia:[[xe.rosette,.06,.04,.08,[1.4,1.15,.8]],[xe.stalks,.03,.1,.2,[1,1,1]]]},xl=[[xe.dry,.4,.18,.35,[1,1,1]],[xe.stalks,.2,.12,.25,[1,1,1]],[xe.rosette,.2,.06,.12,tt],[xe.green,.1,.12,.2,[1.3,1.1,.75]]],yl=[[xe.rosette,.45,.08,.14,tt],[xe.green,.3,.15,.3,tt],[xe.dry,.25,.2,.4,[1.2,1.1,.8]]];function wl(t,e,o,a,n,i=()=>!1){const s=oo(Math.imul(t+4096,73856093)^Math.imul(e+4096,19349663)),d=[],c=(f,h,[p,,v,u,m],y)=>{d.push(f,a(f,h)-.01,h,p,v+(u-v)*s(),s(),s(),m[0]*y,m[1]*y,m[2]*y)},r=(f,h)=>{let p=0;for(const v of f)if(p+=v[1],h<p)return v},l=n*2;for(let f=0;f<ft;f+=l)for(let h=0;h<ft;h+=l){const p=t*ft+f+l/2,v=e*ft+h+l/2,u=o.read(p,v),m=Po(u);if(To.has(m)||i(p,v))continue;const y=[[1,1],[-1,1],[1,-1],[-1,-1]].some(([x,g])=>To.has(Po(o.read(p+x*.8,v+g*.8))));if(y&&[[1,1],[-1,1],[1,-1],[-1,-1]].some(([x,g])=>i(p+x*.6,v+g*.6)))continue;const k=cl(u)?yl:y?xl:gl[m];if(k)for(let x=0;x<2;x++)for(let g=0;g<2;g++){const w=p+(x-.5)*n+(s()-.5)*n*.9,_=v+(g-.5)*n+(s()-.5)*n*.9,O=r(k,s());O&&!To.has(Po(o.read(w,_)))&&!i(w,_)?c(w,_,O,.8+s()*.4):(s(),s(),s(),s())}}return d}function bl(){const t=[],e=[],o=[];for(let n=0;n<2;n++){const i=t.length/2;for(const[s,d]of[[0,0],[1,0],[1,1],[0,1]])t.push(s,d),e.push(n);o.push(i,i+1,i+2,i,i+2,i+3)}const a=new uo;return a.setAttribute("position",new Re(new Float32Array(t.length/2*3),3)),a.setAttribute("corner",new Re(t,2)),a.setAttribute("plane",new Re(e,1)),a.setIndex(o),a}const kl=`const vec4 cards[6]=vec4[6](${ul.map(t=>`vec4(${t.tile}.,${t.variants}.,${t.aspect},0.)`).join(",")});`,zl=`
attribute vec3 offset;
attribute vec4 info;
attribute vec3 tone;
attribute vec2 corner;
attribute float plane;
uniform float seconds;
varying vec2 vCard;
varying vec3 vTone;
${kl}
`,Ml=`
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
`;function Sl(t,e,o,a,n,i){const s=a?12:22,d=a?.4:.3,c=s+4,r=a?3200:22e3,l=new Map,f=bl(),h=new cn(new Float32Array(r*bt),bt);h.setUsage(dn),f.setAttribute("offset",new ot(h,3,0)),f.setAttribute("info",new ot(h,4,3)),f.setAttribute("tone",new ot(h,3,7)),f.instanceCount=0;const p=new Qo({side:Ro,alphaTest:.5});p.alphaToCoverage=!a,Object.assign(p,{defines:{RANGE:s.toFixed(1)}});const v={value:null};p.onBeforeCompile=z=>{z.uniforms.seconds=se("secondi"),z.uniforms.grassMap=v,z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
`+zl).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",Ml),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D grassMap;
      varying vec2 vCard;
      varying vec3 vTone;`).replace("#include <color_fragment>",`
      vec4 strand=texture2D(grassMap,vCard);
      diffuseColor=vec4(pow(strand.rgb,vec3(2.2))*vTone,strand.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)},p.customProgramCacheKey=()=>"erba"+(a?"m":"c");const u=new qt(f,p);u.frustumCulled=!1,u.receiveShadow=!0,u.visible=!1,u.name="Erba",t.add(u);let m,y=1/0,k=1/0,x=!1;const g=new ce;function w(z){if(!m||!v.value||(z.getWorldPosition(g),!x&&Math.hypot(g.x-y,g.z-k)<2))return;const M=Math.floor((g.x-c)/ft),q=Math.floor((g.x+c)/ft),C=Math.floor((g.z-c)/ft),b=Math.floor((g.z+c)/ft),j=h.array;let L=0;const B=performance.now();x=!1;for(let G=C;G<=b;G++)for(let A=M;A<=q;A++){const I=A+4096+(G+4096)*8192;let V=l.get(I);if(!V){if(performance.now()-B>1.5){x=!0;continue}V=Float32Array.from(wl(A,G,m,e,d,o)),l.set(I,V)}for(let U=0;U<V.length&&L<r;U+=bt){const S=V[U]-g.x,D=V[U+2]-g.z;S*S+D*D>c*c||(j.set(V.subarray(U,U+bt),L*bt),L++)}}if(l.size>500)for(const G of[...l.keys()].slice(0,l.size-350))l.delete(G);f.instanceCount=L,u.visible=L>0,h.clearUpdateRanges(),h.addUpdateRange(0,Math.max(1,L)*bt),h.needsUpdate=!0,x||(y=g.x,k=g.z)}const _=Promise.all([n,i]).then(([z,M])=>{m=z,v.value=M},z=>console.warn("Erba · manca un dato",z)),O=t.onBeforeRender;return t.onBeforeRender=function(...z){O.apply(this,z),z[0].shadowMap.needsUpdate||w(z[2])},_}const Ae=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],ct=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],ye=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Lo=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],co=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Cl=t=>Math.hypot(t[0],t[1],t[2]),De=t=>{const e=Cl(t)||1;return[t[0]/e,t[1]/e,t[2]/e]},fo=(t,e,o)=>t+(e-t)*o,Va=[[10,4],[12,4.4],[10,1.3],[5,2.4],[15,2],[9,3.8],[1.4,.8],[3,.8]],Ue=(t,e,o,a=1)=>({c:t,r:e,n:o,shade:a});function Rn(t,e=.5){for(;;){const o=t()*2-1,a=t()*Math.PI*2,n=Math.sqrt(1-o*o);if(!(o<-.35&&t()<e))return[Math.cos(a)*n,o,Math.sin(a)*n]}}function ql(t,e){const o=(n,i)=>Array.from({length:n},(s,d)=>i+d*Math.PI*2/n+(e()-.5)*.5),a=(n,i,s,d,c,r,l=0)=>{const f=[Math.cos(i)*s,n[1]+d,Math.sin(i)*s];n=[n[0],n[1]-.25,n[2]];const h=[f[0]*.3,n[1]+d*.8+l,f[2]*.3];return{path:[n,h,f],r0:c,r1:r}};if(t===0){const n=o(5,e()*6),i=[],s=[];return n.forEach((d,c)=>{const r=1.8+e()*.8,l=2.7+e()*1.2;i.push(a([0,2+c*.14,0],d,r,l,.13,.04)),s.push(Ue([Math.cos(d)*(r+.2),2+c*.14+l+.2,Math.sin(d)*(r+.2)],[2.1,1.7,2.1],32,.85+e()*.3))}),i.push({path:[[0,2.3,0],[.05,5.4,0],[0,7.6,.05]],r0:.15,r1:.05}),s.push(Ue([0,8.1,0],[2.2,1.9,2.2],36,1.1)),{trunk:{r:.25,top:2.6,taper:.5,flare:.55,wobble:.1},limbs:i,lobes:s,cards:{tiles:[0,1,0,1,2,3],size:[.8,1.5],mode:"out",roll:3.1},dense:1.7}}if(t===1){const n=o(6,e()*6),i=[],s=[];return n.forEach((d,c)=>{const r=2.4+e()*.9,l=9.7+e()*.8;i.push(a([0,7.6+c*.1,0],d,r,l-7.6,.12,.05,.6)),s.push(Ue([Math.cos(d)*(r+.2),l+.1,Math.sin(d)*(r+.2)],[2,.75,2],22,.9+e()*.2))}),s.push(Ue([0,11.1,0],[2.6,.8,2.6],26,1.1)),i.push({path:[[0,7.6,0],[0,9.4,0],[0,11,0]],r0:.15,r1:.06}),{trunk:{r:.3,top:8,taper:.48,flare:.5,wobble:.5},limbs:i,lobes:s,cards:{tiles:[8,9],size:[1.5,2.1],mode:"flat",roll:1.4},dense:1.4}}if(t===2){const n=[];for(let i=0;i<8;i++){const s=1.3+i*1.05,d=s/10,c=Math.pow(1-d,.62)*(.55+.45*Math.min(1,d/.35)),r=Math.max(.22,1.05*c);n.push(Ue([(e()-.5)*.1,s,(e()-.5)*.1],[r,.95,r],i===7?14:26,.9+e()*.2))}return{trunk:{r:.1,top:1.4,taper:.7,flare:.3,wobble:.02},limbs:[],lobes:n,cards:{tiles:[10,11],size:[.55,.85],mode:"up",roll:.25},core:{c:[0,5.4,0],r:[.7,4.4,.7]},dense:1.9,inner:.3}}if(t===3){const n=o(3,e()*6),i=[],s=[];return n.forEach((d,c)=>{const r=1.1+e()*.6,l=1.7+e()*.7;i.push(a([0,1.5,0],d,r,l,.1,.035,.1)),s.push(Ue([Math.cos(d)*(r+.15),1.5+l+.2,Math.sin(d)*(r+.15)],[1.35,.95,1.35],28,.9+e()*.2))}),s.push(Ue([0,3.9,0],[1.3,.9,1.3],24,1.1)),i.push({path:[[0,1.25,0],[.1,2.9,0],[0,3.7,0]],r0:.1,r1:.04}),{trunk:{r:.22,top:1.5,taper:.5,flare:.5,wobble:.05,twist:.7},limbs:i,lobes:s,cards:{tiles:[6,7],size:[.8,1.3],mode:"out",roll:3.1},dense:2}}if(t===4){const n=[];for(let i=0;i<8;i++){const s=3+i*1.5,d=s/15,c=Math.pow(1-d,.42)*(.62+.38*Math.min(1,d/.3)),r=Math.max(.3,1.6*c);n.push(Ue([(e()-.5)*.3,s,(e()-.5)*.3],[r,1.4,r],i===7?16:22,.9+e()*.2))}return{trunk:{r:.24,top:4,taper:.6,flare:.5,wobble:.08},limbs:[],lobes:n,cards:{tiles:[13],size:[.8,1.2],mode:"up",roll:.5},core:{c:[0,8,0],r:[.65,5.3,.65]},dense:1.6}}if(t===5){const n=o(5,e()*6),i=[],s=[];return n.forEach(d=>{const c=2+e()*.8,r=1.7+e()*.8;i.push(a([0,2.2,0],d,c,r,.14,.05,.4)),s.push(Ue([Math.cos(d)*(c+.4),2.2+r+.4,Math.sin(d)*(c+.4)],[1.6,1.7,1.6],26,.9+e()*.2))}),s.push(Ue([0,6.3,0],[1.8,1.5,1.8],24,1.1)),i.push({path:[[0,2.3,0],[0,4.2,0],[0,5.7,0]],r0:.15,r1:.05}),{trunk:{r:.3,top:2.6,taper:.5,flare:.6,wobble:.2},limbs:i,lobes:s,cards:{tiles:[14],size:[1.5,2],mode:"down",roll:.3}}}if(t===6){const n=[],i=[];return o(4,e()*6).forEach(s=>{n.push({path:[[0,0,0],[Math.cos(s)*.2,.35,Math.sin(s)*.2],[Math.cos(s)*.4,.7,Math.sin(s)*.4]],r0:.025,r1:.01}),i.push(Ue([Math.cos(s)*.42,.72,Math.sin(s)*.42],[.55,.45,.55],11,.85+e()*.3))}),i.push(Ue([0,.9,0],[.6,.45,.6],10,1.1)),{limbs:n,lobes:i,cards:{tiles:[12,1,12,4],size:[.5,.75],mode:"out",roll:3.1}}}return{limbs:[],lobes:[Ue([0,1.2,0],[.45,1.3,.45],16)],cards:{tiles:[15],size:[.8,1.2],mode:"up",roll:.3}}}class Al{position=[];normal=[];uv=[];anchor=[];aux=[];part=[];index=[];vertex(e,o,a,n,i,s){return this.position.push(...e),this.normal.push(...o),this.uv.push(...a),this.anchor.push(...n),this.aux.push(...i),this.part.push(s),this.position.length/3-1}get size(){return this.position.length/3}}function Fo(t,e,o,a,n){const i=t.size,s=[];e.forEach((r,l)=>{const f=De(ct(e[Math.min(e.length-1,l+1)],e[Math.max(0,l-1)])),h=Math.abs(f[2])>.95?[1,0,0]:[0,0,1],p=De(co(f,h));s.push([p,co(f,p)])}),e.forEach((r,l)=>{const[f,h]=s[l];for(let p=0;p<a;p++){const v=p/a*Math.PI*2,u=Ae(ye(f,Math.cos(v)),ye(h,Math.sin(v)));t.vertex(Ae(r,ye(u,o[l])),u,[p/a,l/(e.length-1)],r,[n?1:0,0,0],0)}});for(let r=0;r<e.length-1;r++)for(let l=0;l<a;l++){const f=(l+1)%a,h=i+r*a+l,p=i+r*a+f,v=i+(r+1)*a+l,u=i+(r+1)*a+f;t.index.push(h,v,p,p,v,u)}const d=e[e.length-1],c=t.vertex(Ae(d,ye(De(ct(d,e[e.length-2])),o[o.length-1]*.8)),De(ct(d,e[e.length-2])),[0,1],d,[n?1:0,0,0],0);for(let r=0;r<a;r++)t.index.push(i+(e.length-1)*a+r,c,i+(e.length-1)*a+(r+1)%a)}function Ha(t,e,o,a,n,i=!1){const{pos:s,faces:d}=$n(a),c=t.size;for(const r of s){const l=De(r),f=1+(n()-.5)*.25,h=Ae(e,[l[0]*o[0]*f,l[1]*o[1]*f,l[2]*o[2]*f]);t.vertex(h,l,[0,0],h,[0,0,i?1:0],1)}for(const r of d)t.index.push(r[0]+c,r[1]+c,r[2]+c)}function Pl(t,e,o,a,n,i,s){const{tiles:d,size:c,mode:r,roll:l}=e.cards;for(let f=0;f<a;f++){const h=Rn(n,r==="flat"?.9:.5),p=n()<(e.inner??.22)?.3+.45*n():.8+.3*Math.sqrt(n()),v=Ae(o.c,[h[0]*o.r[0]*p,h[1]*o.r[1]*p,h[2]*o.r[2]*p]),u=De(Ae(h,[(n()-.5)*1.4,(n()-.5)*1.4,(n()-.5)*1.4]));let m,y;if(r==="flat"){m=De([(n()-.5)*.5,1,(n()-.5)*.5]);const D=Math.atan2(h[2],h[0])+(n()-.5)*2;y=De(ct([Math.cos(D),.15,Math.sin(D)],ye(m,Lo([Math.cos(D),.15,Math.sin(D)],m))))}else if(r==="up"||r==="down")m=De([u[0],u[1]*.3,u[2]]),y=De(ct([0,1,0],ye(m,Lo([0,1,0],m)))),r==="up"&&(y=De([y[0]+(n()-.5)*.5,y[1],y[2]+(n()-.5)*.5]));else{m=u;const D=[0,1,0],F=Math.abs(m[1])>.95?[1,0,0]:D;y=De(ct(F,ye(m,Lo(F,m))))}const k=De(co(y,m)),x=(n()*2-1)*l,g=Math.cos(x),w=Math.sin(x),_=Ae(ye(k,g),ye(y,w)),O=ct(ye(y,g),ye(k,w)),z=co(_,O),M=De(Ae(Ae(ye(h,.5),ye(De(ct(v,i)),.4)),[0,.3,0])),q=fo(c[0],c[1],n())*.5,C=q*1.04,b=[Math.max(0,Math.min(1,(p-.3)/.8)),n(),o.shade],j=d[Math.floor(n()*d.length)],[L,B,G,A]=Jr(j),I=Ae(v,ye(O,C*.2)),V=t.size,U=(n()-.5)*.7*C,S=s?[-1,0,1]:[-1,1];for(const D of S){const F=s?U*(1-D*D)+U*.5*Math.max(0,D):0,N=fo(B,A,(D+1)/2);for(const $ of[-1,1])t.vertex(Ae(Ae(Ae(I,ye(_,$*q)),ye(O,D*C)),ye(z,F)),M,[$<0?L:G,N],I,b,2)}for(let D=0;D<S.length-1;D++){const F=V+2*D;t.index.push(F,F+1,F+3,F,F+3,F+2)}}}function $n(t){const e=(1+Math.sqrt(5))/2,o=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]];let a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let n=0;n<t;n++){const i=new Map,s=[],d=(c,r)=>{const l=c<r?c+"_"+r:r+"_"+c;return i.has(l)||(i.set(l,o.length),o.push(o[c].map((f,h)=>(f+o[r][h])/2))),i.get(l)};for(const[c,r,l]of a){const f=d(c,r),h=d(r,l),p=d(l,c);s.push([c,f,p],[r,h,f],[l,p,h],[f,h,p])}a=s}return{pos:o,faces:a}}function Tl(t,e,o=0){const a=oo(5171+97*t+o),n=ql(t,a),i=new Al,s=e<1?4:6;if(n.trunk){const{r:l,top:f,taper:h,flare:p,wobble:v,twist:u=0}=n.trunk,m=e<1?[0,.1,.4,1]:[0,.05,.15,.35,.65,1],y=[],k=[],x=a()*6.28;for(const g of m){const w=v*g*g,_=x+g*u*Math.PI;y.push([Math.cos(_)*w,g*f,Math.sin(_)*w]),k.push(l*fo(1,1-h,g)*(1+p*Math.pow(Math.max(0,1-g*7),2)))}y[0]=[y[0][0],-.15,y[0][2]],Fo(i,y,k,s+3,!1)}for(const{path:l,r0:f,r1:h}of n.limbs){const[p,v,u]=l,m=e<1?3:5,y=[],k=[];for(let x=0;x<m;x++){const g=x/(m-1),w=1-g;y.push(Ae(Ae(ye(p,w*w),ye(v,2*w*g)),ye(u,g*g))),k.push(fo(f,h,g))}Fo(i,y,k,e<1?4:6,!0)}const d=n.lobes.reduce((l,f)=>Ae(l,ye(f.c,1/n.lobes.length)),[0,0,0]);if(e>=1&&t!==2&&t!==4)for(const l of n.lobes)for(let f=0;f<2;f++){const h=Rn(a,.8),p=Ae(l.c,ye([h[0]*l.r[0],h[1]*l.r[1],h[2]*l.r[2]],-.15)),v=Ae(l.c,[h[0]*l.r[0]*.5,h[1]*l.r[1]*.5,h[2]*l.r[2]*.5]);Fo(i,[p,v],[.03,.012],3,!0)}if(n.core)Ha(i,n.core.c,n.core.r,e<1?0:1,a);else if(t!==7){const l=[0,1,2].map(h=>Math.min(...n.lobes.map(p=>p.c[h]-p.r[h]))),f=[0,1,2].map(h=>Math.max(...n.lobes.map(p=>p.c[h]+p.r[h])));Ha(i,[0,1,2].map(h=>(l[h]+f[h])/2),[0,1,2].map(h=>.5*(f[h]-l[h])*.62),e<1?0:1,a,!0)}const c=n.lobes.reduce((l,f)=>l+f.n,0),r=Math.round(c*e*(n.dense??1.6));for(const l of n.lobes)Pl(i,n,l,Math.max(3,Math.round(l.n*r/c)),a,d,e>=1);return i}const Ye={broadleaf:0,pine:1,cypress:2,olive:3,poplar:4,willow:5,shrub:6},Te=10,ho=Te+2,Go=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,Ll=[0,2,8,9,10,11,6,7,13,13,14,14,12,1,15,15],En=`
const int kindTiles[16]=int[16](${Ll.join(",")});
vec2 tileUv(float kind, float slot, vec2 local) {
  int tile=kindTiles[int(kind+.5)*2+(slot>.5?1:0)];
  float col=float(tile-tile/4*4), row=float(tile/4);
  return vec2((col+.012+local.x*.976)*.25,1.-(row+1.-.012-local.y*.976)*.25);
}
`,Fl=`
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
${Go}${En}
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
`,_l=`
  vBand=vec3(0.,1.,shape.w);
  if (transition.x!=transition.y) {
    float end=max(transition.x,transition.y);
    float t=smoothstep(min(transition.x,transition.y),end,distance(cameraPosition,offset));
    if (transition.x<transition.y) vBand.x=t;
    else vBand.y=t;
    if (vBand.x>=vBand.y) { gl_Position=vec4(2.,2.,2.,1.); return; }
    vCrown=(viewMatrix*vec4(offset+vec3(0.,shape.y*.6,0.),1.)).xyz*min(6.,420./end);
  }
`,Dl=`
  if (vBand.x>0. || vBand.y<1.) {
    // The closest point on the view ray to the crown is the same for both models, even at different depths.
    vec3 ray=normalize(vViewPosition);
    vec3 q=(vCrown-dot(ray,vCrown)*ray)*mat3(viewMatrix);
    float grain=vnoise(q+vBand.z*17.);
    grain=mix(grain,smoothstep(.15,.85,grain),.8);
    if (grain<vBand.x || grain>=vBand.y) discard;
  }
`,Il=`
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
`;function Ga(t,e,o,a,n){const i=o==="near";t.onBeforeCompile=s=>{s.uniforms.foliageMask={value:a},s.uniforms.seconds=se("secondi");const d=i?"float tv; vec3 treeP=nearLocal(tv);":"float tv; vec3 treeP=treeLocal(position,part,shape,tv);",c=e&&!i?"if (part>.5 && part<1.5) treeP.xz*=.88;":"",l="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+(i?"vMaskUv=foliageUv;":"vMaskUv=tileUv(shape.x,aux.x,foliageUv);")+"vAux=aux;";if(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Fl),s.fragmentShader=`uniform sampler2D foliageMask;
varying vec2 vMaskUv;
varying vec3 vAux;
`+s.fragmentShader.replace("#include <alphamap_fragment>",`
        if (vTree.z>1.5) {
          vec4 leaf=texture2D(foliageMask,vMaskUv);
          diffuseColor=vec4(diffuseColor.rgb*leaf.rgb*${i?"1.7":"2.4"},leaf.a);
        }${e&&i?`
        else if (vTree.z>.5 && vAux.z>.5) {
          float n=vnoise(vLocal*1.9+vTree.y*5.)*.6+vnoise(vLocal*5.+vTree.y*2.)*.4;
          diffuseColor.a=step(.4,n);
        }`:""}${e&&!i?`
        else if (vTree.z>.5) {
          float n=vnoise(vLocal*1.7+vTree.y*5.)*.55+vnoise(vLocal*4.3+vTree.y*2.)*.45;
          diffuseColor.a=step(.1+.12*(1.-vTree.x),n);
        }`:""}`),e)s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",d+c+l+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP;"),s.fragmentShader=`varying vec4 vTree;
varying vec3 vLocal;
`+Go+s.fragmentShader;else{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 transition;
flat out vec3 vBand, vCrown;`).replace("#include <beginnormal_vertex>",_l+d+`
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
          ${Go}${En}${i?Il:""}`).replace("#include <color_fragment>",Dl+f).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
          #include <opaque_fragment>`)}},t.customProgramCacheKey=()=>o+(e?"d":"l")+(n?"m":"c")+(t.defines?.KIND??"")}const Wl=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],Rl={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function $l(t,e){const o=[],a=[],n=[],i=[],s=[],d=[],c=(p,v,u,m,y,k=0)=>{o.push(...p),a.push(...v),n.push(u,m),i.push(y),s.push(k,0,0)},r=t==="lobe"?Wl:[[0,0,0,t==="mid"&&e<1?.55:1,0]];for(const[p,v,u,m,y]of r){const{pos:k,faces:x}=e<0?Rl:$n(t==="lobe"?y??0:e),g=o.length/3;for(const w of k){const _=Math.hypot(...w),O=[w[0]/_,w[1]/_,w[2]/_],z=[p+O[0]*m,v+O[1]*m,u+O[2]*m],M=Math.hypot(...z)||1,q=O[0]*.55+z[0]/M*.45,C=O[1]*.55+z[1]/M*.45,b=O[2]*.55+z[2]/M*.45,j=Math.hypot(q,C,b);c(z,[q/j,C/j,b/j],0,0,1)}for(const w of x)d.push(w[0]+g,w[1]+g,w[2]+g)}if(t==="mid"&&e<1){const p=oo(431),v=10;for(let u=0;u<v;u++){const m=.85-1.2*u/(v-1),y=u*2.399963+p()*.4,k=Math.sqrt(1-m*m),x=new ce(Math.cos(y)*k,m,Math.sin(y)*k),g=new ce().crossVectors(x,new ce(0,1,0));g.lengthSq()<.01&&g.set(1,0,0),g.normalize();const w=new ce().crossVectors(x,g).normalize(),_=u%2,O=.56+p()*.14,z=.58+p()*.1,M=p()*Math.PI;for(let q=0;q<2;q++){const C=M+q*Math.PI/2,b=g.clone().multiplyScalar(Math.cos(C)).addScaledVector(w,Math.sin(C)),j=x.clone().multiplyScalar(.28+z),L=o.length/3,B=[j.clone().addScaledVector(b,-O).addScaledVector(x,-z),j.clone().addScaledVector(b,O).addScaledVector(x,-z),j.clone().addScaledVector(b,O).addScaledVector(x,z*.6),j.clone().addScaledVector(b,-O).addScaledVector(x,z*.6)];for(const[G,A]of B.entries())c([A.x,A.y,A.z],[x.x,x.y,x.z],G===1||G===2?1:0,G>=2?1:0,2,_);d.push(L,L+1,L+2,L,L+2,L+3)}}}else if(t!=="far"){const p=oo(t==="lobe"?827:973),v=t==="lobe"?68:22;for(let u=0;u<v;u++){const m=p()*Math.PI*2,y=(p()-.49)*1.68,k=.86*Math.sqrt(1-y*y),x=[Math.cos(m)*k,y,Math.sin(m)*k],g=new ce(...x).normalize(),w=new ce().crossVectors(g,new ce(0,1,0));w.lengthSq()<.01&&w.set(1,0,0),w.normalize();const _=new ce().crossVectors(g,w).normalize(),O=p()<.5?0:1,z=o.length/3,M=.24+p()*.12,q=.27+p()*.12;for(let C=0;C<2;C++){const b=C*Math.PI*.56+p()*.35,j=w.clone().multiplyScalar(Math.cos(b)).addScaledVector(_,Math.sin(b)),L=new ce().crossVectors(g,j).addScaledVector(g,C===0?.85:-1.6).normalize(),B=new ce(...x),G=[B.clone().addScaledVector(j,-M).addScaledVector(L,-q),B.clone().addScaledVector(j,M).addScaledVector(L,-q),B.clone().addScaledVector(j,M).addScaledVector(L,q),B.clone().addScaledVector(j,-M).addScaledVector(L,q)];for(const[A,I]of G.entries())c([I.x,I.y,I.z],[g.x,g.y,g.z],A===1||A===2?1:0,A>=2?1:0,2,O);d.push(z+4*C,z+4*C+1,z+4*C+2,z+4*C,z+4*C+2,z+4*C+3)}}}const l=o.length/3,f=(p,v,u,m,y)=>c([p,v,u],[m,0,y],.125,.125,0);if(t==="lobe"){for(const p of[0,1])for(let v=0;v<4;v++){const u=v*Math.PI/2+Math.PI/4;f(Math.cos(u),p,Math.sin(u),Math.cos(u),Math.sin(u))}for(let p=0;p<4;p++){const v=(p+1)%4;d.push(l+p,l+v,l+4+p,l+v,l+4+v,l+4+p)}}else if(t==="mid"){for(const p of[0,Math.PI/2])for(const v of[0,1])for(const u of[-1,1])f(Math.cos(p)*u,v,Math.sin(p)*u,Math.cos(p)*u,Math.sin(p)*u);for(const p of[0,4])d.push(l+p,l+p+1,l+p+3,l+p,l+p+3,l+p+2)}const h=new uo;return h.setAttribute("position",new Re(o,3)),h.setAttribute("normal",new Re(a,3)),h.setAttribute("foliageUv",new Re(n,2)),h.setAttribute("part",new Re(i,1)),h.setAttribute("aux",new Re(s,3)),h.setIndex(d),h}function El(t,e){const o=Tl(t,e?.55:1),a=new uo;return a.setAttribute("position",new Re(o.position,3)),a.setAttribute("normal",new Re(o.normal,3)),a.setAttribute("foliageUv",new Re(o.uv,2)),a.setAttribute("anchor",new Re(o.anchor,3)),a.setAttribute("aux",new Re(o.aux,3)),a.setAttribute("part",new Re(o.part,1)),a.setIndex(o.index),a}function Zt(t,e,o,a,n,i=0){const s=t==="near"?El(i,n):$l(t,o),d=new cn(new Float32Array(e*ho),ho);d.setUsage(dn),s.setAttribute("offset",new ot(d,3,0)),s.setAttribute("shape",new ot(d,4,3)),s.setAttribute("tint",new ot(d,3,7)),s.setAttribute("transition",new ot(d,2,Te)),s.instanceCount=0;const c=new uo;c.setIndex(s.index),c.attributes=s.attributes;const r=t==="near"?{NEAR:1,KIND:i,REF_H:Va[i][0],REF_W:Va[i][1]}:t==="far"?{FAR:1,VFAR:1}:t==="mid"&&o<1?{FAR:1}:void 0,l=new Qo,f=new pi({depthPacking:ui,side:Ro});for(const p of[l,f])p.alphaTest=t==="near"?.5:.31,p.side=Ro;if(l.alphaToCoverage=!n&&t!=="far",r)for(const p of[l,f])Object.assign(p,{defines:r});Ga(l,!1,t,a,n),Ga(f,!0,t,a,n);const h=new qt(s,l);return h.customDepthMaterial=f,h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,h.visible=!1,{mesh:h,buffer:d,geometry:s,caster:c,array:d.array,count:0,capacity:e}}const Jt=96;function Ul(t){const e=t.length/Te;let o=1/0,a=1/0,n=-1/0,i=-1/0;for(let v=0;v<e;v++){const u=t[v*Te],m=t[v*Te+2];u<o&&(o=u),u>n&&(n=u),m<a&&(a=m),m>i&&(i=m)}e||(o=a=n=i=0);const s=Math.floor((n-o)/Jt)+1,d=Math.floor((i-a)/Jt)+1,c=new Uint32Array(e),r=new Uint32Array(s*d+1);for(let v=0;v<e;v++)c[v]=Math.floor((t[v*Te+2]-a)/Jt)*s+Math.floor((t[v*Te]-o)/Jt),r[c[v]+1]++;for(let v=0;v<s*d;v++)r[v+1]+=r[v];const l=r.slice(0,s*d),f=new Float32Array(t.length);for(let v=0;v<e;v++)f.set(t.subarray(v*Te,v*Te+Te),l[c[v]]++*Te);const h=[],p=[];for(let v=0;v<s*d;v++){if(r[v]===r[v+1])continue;let u=[1/0,1/0,1/0],m=[-1/0,-1/0,-1/0],y=0;for(let k=r[v];k<r[v+1];k++){const x=k*Te,g=f[x],w=f[x+1]+f[x+4]*.5,_=f[x+2];u=[Math.min(u[0],g),Math.min(u[1],w),Math.min(u[2],_)],m=[Math.max(m[0],g),Math.max(m[1],w),Math.max(m[2],_)],y=Math.max(y,Math.max(f[x+4],f[x+5])+3)}h.push(r[v],r[v+1]),p.push(u[0],u[1],u[2],m[0],m[1],m[2],y)}return{data:f,cells:Uint32Array.from(h),boxes:Float32Array.from(p)}}function jl(t,e,o,a){const{data:n,cells:i,boxes:s}=Ul(e),d=n.length/Te,c=o?34:60,r=o?25:160,l=200,f=o?168:480,h=o?1100:1500,p=o?6:9,v=20,u=o?32:30,m=64,y=o?[Ye.broadleaf,Ye.pine,Ye.cypress,Ye.olive]:[Ye.broadleaf,Ye.pine,Ye.cypress,Ye.olive,Ye.poplar,Ye.willow,Ye.shrub],k=new Map(y.map(S=>[S,Zt("near",r,0,a,o,S)])),x={lobe:Zt("lobe",o?1:4200,0,a,o),mid:Zt("mid",d,o?-1:1,a,o),far:Zt("far",d,o?-1:0,a,o)},g=[...k.values(),...Object.values(x)],w=new Ja;w.name="Alberi",w.userData.sets={...x,near:k},w.userData.atlas=a;for(const S of g)w.add(S.mesh);t.add(w);const _=new hi,O=new Xo,z=new ce(1/0,0,0),M=new ce,q=new ce,C=new ce;let b=0;const j=Math.cos((o?3:1.4)*Math.PI/180),L=o?9:4,B=o?.05:.025;let G=L;function A(S,D,F=0,N=0){const $=S.count++*ho,W=S.array;for(let E=0;E<Te;E++)W[$+E]=n[D+E];W[$+Te]=F,W[$+Te+1]=N}function I(S,D,F,N,$,W){D<$-L?A(F,S):W<=$?A(N,S):(A(F,S,$,W),A(N,S,W,$))}function V(S,D){const F=D!==S,N=S.projectionMatrix.elements,$=N[0]+N[5]*7.3;S.getWorldDirection(M);const{x:W,y:E,z:X}=S.getWorldPosition(C);if(!F&&$===b&&M.dot(q)>j&&z.distanceToSquared(C)<G*G)return;F?z.x=1/0:(z.copy(C),q.copy(M),b=$),D&&_.setFromProjectionMatrix(O.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));const ee=_.planes.map(H=>[H.normal.x,H.normal.y,H.normal.z,H.constant]);for(const H of g)H.count=0;const Q=[],J=F?0:L,fe=c+(F?0:p),be=f+(F?0:u),Ve=l+(F?0:v);for(let H=0;H<i.length;H+=2){const R=H*3.5,le=s[R],pe=s[R+1],ge=s[R+2],ue=s[R+3],Le=s[R+4],ve=s[R+5],ke=s[R+6],Fe=Math.max(le-W,0,W-ue),_e=Math.max(pe-E,0,E-Le),we=Math.max(ge-X,0,X-ve),ze=Math.sqrt(Fe*Fe+_e*_e+we*we);if(ze>h+350+ke+J)continue;let Ce=!0,$e=!1;if(D){const ie=ke+ze*B+J;for(let Z=0;Z<6;Z++){const ne=ee[Z],Me=ne[0]>0?ue:le,He=ne[1]>0?Le:pe,Ee=ne[2]>0?ve:ge;if(ne[0]*Me+ne[1]*He+ne[2]*Ee+ne[3]<-ie){$e=!0;break}const Qe=ne[0]>0?le:ue,Ze=ne[1]>0?pe:Le,de=ne[2]>0?ge:ve;ne[0]*Qe+ne[1]*Ze+ne[2]*de+ne[3]<ie&&(Ce=!1)}if($e&&(F||ze>fe+J+ke))continue}for(let ie=i[H];ie<i[H+1];ie++){const Z=ie*Te,ne=n[Z],Me=n[Z+1],He=n[Z+2],Ee=ne-W,Qe=Me-E,Ze=He-X,de=Math.sqrt(Ee*Ee+Qe*Qe+Ze*Ze),P=h+350*n[Z+6];if(de>P+J)continue;if(!D){A(x.far,Z);continue}let Y=!$e;if(!Ce&&Y){const Ke=Math.max(n[Z+4],n[Z+5])+3+de*B+J;for(let We=0;We<6;We++){const he=ee[We];if(he[0]*ne+he[1]*(Me+n[Z+4]*.5)+he[2]*He+he[3]<-Ke){Y=!1;break}}}if(de<fe+J&&k.has(n[Z+3])&&(Y||!F)){Q.push({o:Z,d:de,visible:Y});continue}Y&&(!o&&de<Ve+J&&x.lobe.count<x.lobe.capacity?F?A(x.lobe,Z):I(Z,de,x.lobe,x.mid,l-v,Ve):de<be+J?F?A(x.mid,Z):I(Z,de,x.mid,x.far,f-u,be):F||de<P-m-J?A(x.far,Z):A(x.far,Z,P-m,P))}}Q.length>r&&Q.sort((H,R)=>H.d-R.d);const T=Q[r]?.d??1/0,te=Math.min(fe,T),ae=Math.max(te*.5,te-2*p);F||(G=Math.min(L,Math.max(.5,T-fe)),w.userData.step=G);for(let H=0;H<Q.length;H++){const{o:R,d:le,visible:pe}=Q[H];if(!pe)continue;const ge=k.get(n[R+3]),ue=o||x.lobe.count>=x.lobe.capacity?x.mid:x.lobe;H>=r?A(ue,R):F?A(ge,R):I(R,le,ge,ue,ae,te)}for(const H of g)H.mesh.geometry=F?H.caster:H.geometry,H.mesh.geometry.instanceCount=H.count,H.mesh.visible=H.count>0,H.buffer.clearUpdateRanges(),H.buffer.addUpdateRange(0,Math.max(1,H.count)*ho),H.buffer.needsUpdate=!0}const U=t.onBeforeRender;t.onBeforeRender=function(...S){U.apply(this,S);const[D,,F]=S;if(D.shadowMap.needsUpdate){const N=t.children.filter($=>$.isDirectionalLight&&$.castShadow&&$.shadow.needsUpdate);return V(F,N.length===1&&N[0].color.getHex()===0?N[0].shadow.camera:null)}V(F,F)}}const Ka=`
  varying vec2 vKind;
  varying vec3 vLocal;
  varying vec3 vSight;
  varying float vDust;
`,Bl=`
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
`;Ie("vernice",t=>{t.onBeforeCompile=e=>{e.vertexShader=Ka+`attribute vec2 kind;
`+e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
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
        #endif`),e.fragmentShader=Ka+Bl+e.fragmentShader.replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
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
        #include <opaque_fragment>`)}});Ie("ombra-auto",t=>{t.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vBlob;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlob=position.xz;`),e.fragmentShader=`varying vec2 vBlob;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(vBlob);
      float e=pow(pow(q.x,3.)+pow(q.y,3.),1./3.);
      diffuseColor.a*=.95*(1.-smoothstep(.6,1.,e));`)}});const Oe=t=>{const e=t.toFixed(4);return e.includes(".")?e:e+"."},[It,Wt]=hn(0,0),[Ko,Yo]=hn(1,0),Ya=t=>`vec2[${t.length}](${t.map(([e,o])=>`vec2(${Oe(e)},${Oe(o)})`).join(",")})`,ca=`
vec2 squareTilt=vec2(0.);
float sqHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float sqNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(sqHash(i),sqHash(i+vec2(1.,0.)),f.x),mix(sqHash(i+vec2(0.,1.)),sqHash(i+1.),f.x),f.y);
}
vec2 squareFrame(vec2 p) {
  p-=vec2(${Oe(It)},${Oe(Wt)});
  vec2 side=vec2(${Oe(Ko-It)},${Oe(Yo-Wt)});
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
  const vec2 lane[${go.length}]=${Ya(go)};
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
  const vec2 edge[${Vt.length}]=${Ya(Vt)};
  bool hit=false;
  for (int i=0;i<${Vt.length};i++) {
    vec2 a=edge[i], b=edge[i==0?${Vt.length-1}:i-1];
    if ((a.y>p.y)!=(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) hit=!hit;
  }
  return hit?vec4(squarePaving(p,px),1.):vec4(0.);
}
`,Un="normal=normalize(normal+mat3(viewMatrix)*vec3(squareTilt.x,0.,squareTilt.y));",jn=t=>{t.vertexShader=`varying vec3 vSpot;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`)};Ie("piazza-ciottoli",t=>{t.onBeforeCompile=e=>{jn(e),e.fragmentShader=`varying vec3 vSpot;
`+ca+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float px=clamp(.55*max(length(dFdx(vSpot.xz)),length(dFdy(vSpot.xz))),.001,.7);
        diffuseColor.rgb*=squarePaving(vSpot.xz,px);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Un)},t.customProgramCacheKey=()=>"piazza-ciottoli"});Ie("piazza-lastre",t=>{t.onBeforeCompile=e=>{jn(e),e.fragmentShader=`varying vec3 vSpot;
`+ca+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      diffuseColor.rgb+=vec3(.075,.072,.062)*smoothstep(.55,.95,spots)*fine*smoothstep(.3,.8,broad);`)},t.customProgramCacheKey=()=>"piazza-lastre"});Ie("colature",t=>{const e=t.onBeforeCompile;t.onBeforeCompile=(a,n)=>{e.call(t,a,n),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 from=vSpot.xz-vec2(${Oe(It)},${Oe(Wt)});
        float h=vSpot.y-${Oe(bi)}, x=dot(vSpot.xz,vec2(${Oe(Ko-It)},${Oe(Yo-Wt)}));
        const vec4 ledges=vec4(17.2,9.05,6.92,4.92);
        float stain=0.;
        // Only on the front of the church, not on its sides.
        if (dot(from,vec2(${Oe(Yo-Wt)},${Oe(It-Ko)}))>-.4) for (int i=0;i<4;i++) {
          float below=ledges[i]-h, reach=.5+2.3*patches(vec2(x*2.3,float(i)*7.));
          if (below>0. && below<reach) stain=max(stain,(1.-below/reach)*smoothstep(.45,.8,patches(vec2(x*5.5,h*.25+float(i)*3.))));
        }
        diffuseColor.rgb*=1.-vec3(.36,.38,.4)*stain;
      }`)};const o=t.customProgramCacheKey();t.customProgramCacheKey=()=>o+"-colature"});const Ol=[".2,.2,.2",".15,.15,.145",".25,.235,.205",".2,.195,.18",".27,.245,.2",".25,.18,.115",".09,.12,.04",".2,.17,.085"],Nl=[.22,.26,.33,.28,.2,.25,.2,.235],Vl=`normal=normalize(mix(normal,normalize(mat3(viewMatrix)*vec3(0.,1.,0.)),.85*gRoad));
`,Hl=`
  {
    vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
    float hx=clamp(dFdx(gHeight),-.25,.25), hy=clamp(dFdy(gHeight),-.25,.25);
    vec3 r1=cross(sy,normal), r2=cross(normal,sx);
    float det=dot(sx,r1);
    vec3 grad=sign(det)*(hx*r1+hy*r2);
    normal=normalize(abs(det)*normal-grad*.004*(1.-smoothstep(25.,70.,length(vViewPosition))));
  }`,Gl=`
uniform sampler2D groundClasses;
uniform sampler2D groundDetail;
const vec2 groundOrigin=vec2(${dt.west}.,${dt.north}.);
const ivec2 groundCells=ivec2(${dt.columns},${dt.rows});
const vec3 groundAlbedo[8]=vec3[8](${Ol.map(t=>`vec3(${t})`).join(",")});
const float groundLuma[8]=float[8](${Nl.join(",")});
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
`;Ie("terreno",(t,e,o,a,n=!1)=>{t.customProgramCacheKey=()=>`terrain-${o.length}-${a}-${n}`,t.onBeforeCompile=i=>{i.uniforms.sheet={value:new to(e.x,e.z,e.width,e.depth)},i.vertexShader=`uniform vec4 sheet; varying vec2 vGround;
`+i.vertexShader.replace("#include <uv_vertex>","vMapUv = .5+((modelMatrix*vec4(position,1.)).xz-sheet.xy)/vec2(sheet.z,-sheet.w);").replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = (modelMatrix*vec4(position,1.)).xz;`),a&&Object.assign(i.uniforms,{streetIndex:se("strade-indice"),streetData:se("strade-dati"),groundClasses:se("suolo-classi"),groundDetail:se("suolo-dettaglio")});const s=o.map(({photo:d,area:c,opacity:r},l)=>(i.uniforms[`overlayMap${l}`]=se(d),i.uniforms[`overlayArea${l}`]={value:new to(c.x,c.z,c.width,c.depth)},i.uniforms[`overlayOpacity${l}`]=r?se(r):{value:1},`if (overlayOpacity${l}>0.) {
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
`:"")+Gl:""}
      ${a?cr:""}
      ${a?ca:""}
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
`+Un+Vl+(n?"":Hl)))}});Ie("lastroni",(t,e,o,a=!1)=>{t.customProgramCacheKey=()=>"lastroni-"+a,t.onBeforeCompile=n=>{n.uniforms.groundDetail=se("suolo-dettaglio"),n.uniforms.alignment={value:new to(...e,...o)},n.vertexShader=`varying vec2 vPaving; uniform vec4 alignment;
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
      }`)}});Ie("acqua",(t,e)=>{const o=a=>({value:new Ot(a)});t.onBeforeCompile=a=>{Object.assign(a.uniforms,{seconds:se("secondi"),lips:{value:Array.from({length:64},(n,i)=>new Ft(...e[i]??[-1,0]))},deep:o("#424637"),shallow:o("#958264"),horizon:o("#deebef"),zenith:o("#779ac1"),foamColor:o("#e4ebe5")}),a.vertexShader=`varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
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
        #include <opaque_fragment>`)}});Ie("lastricato",t=>{t.onBeforeCompile=e=>{e.vertexShader=`attribute float style; varying float vStyle; varying vec2 vStone;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStyle=style; vStone=uv;`),e.fragmentShader=`varying float vStyle; varying vec2 vStone;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      `+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      }`)}});Ie("ciottoli-ad-anello",(t,e,o)=>{t.onBeforeCompile=a=>{a.vertexShader=`varying vec2 paving;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 paving=(modelMatrix*vec4(position,1.)).xz-vec2(`+e+","+o+");"),a.fragmentShader=`varying vec2 paving;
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
    `)}});Ie("stralli",(t,e)=>{t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a*=min(.6,75./distance(cameraPosition,vec3(${e.map(a=>a.toFixed(2))})));`)},t.customProgramCacheKey=()=>"stralli-"+e});const qe=new URLSearchParams(location.search),Kl=location.pathname;window.addEventListener("popstate",()=>{location.pathname!==Kl&&location.reload()});const ht=new fn,Bn=50;let Xa=0;function Bt(t){const e=Xa=Math.max(Xa,Math.round(t));K("loading-progress").value=e,K("loading-percent").textContent=e+"%"}ht.onProgress=(t,e,o)=>Bt(Bn*e/o);function _o(t,e){return Bt(t),K("loading-phase").textContent=e,new Promise(o=>requestAnimationFrame(()=>setTimeout(o,0)))}function Yl(t){return Bt(t),wn()}async function Xl(t,e){ht.itemStart(t);try{const o=await fetch("./"+t);if(!o.ok)throw new Error("Dati mancanti · "+t);return await e(o)}finally{ht.itemEnd(t)}}function Ql(t,e=!1){return la("./data/"+t+".webp",ht,e)}const Do=t=>new URL("./data/"+t+".webp",location.href).href;async function Zl(){async function t(){const P=await Pr();P&&(document.body.dataset.ready?ze.offerUpdate(P):Tn(P))}t();const e=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),o=e||innerWidth<700,a=K("rotate");K("turn-lock").innerHTML="<b>Lo schermo non gira?</b> "+rl({userAgent:navigator.userAgent,width:screen.width,height:screen.height});const n=matchMedia("(orientation:portrait)");let i=0,s=!0,d=()=>{};function c(){const P=e&&n.matches;P&&!a.open?(d(),a.showModal()):!P&&a.open&&a.close(),i=0}a.addEventListener("cancel",P=>P.preventDefault()),n.addEventListener("change",c),window.addEventListener("resize",c),c();const r=new vi({canvas:K("view"),alpha:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!1,r.shadowMap.type=mi;const l=new gi,f=new sn(59,1,.4,13500),h=qe.has("scala")?oe(Number(qe.get("scala"))||1,.3,1):void 0,p=h===void 0&&o&&(!qe.has("check")||qe.has("dinamica"))?sl():null;let v=h??1;const u=()=>v*Math.min(devicePixelRatio,o?1.35:1.75,Math.sqrt((o?13e5:37e5)/(innerWidth*innerHeight)));function m(){r.setPixelRatio(u()),r.setSize(innerWidth,innerHeight,!1),f.aspect=innerWidth/innerHeight,f.fov=oe(59/Math.min(1,f.aspect)**.35,59,80),f.updateProjectionMatrix()}window.addEventListener("resize",m),m();const y=r.domElement;y.addEventListener("webglcontextlost",()=>On("Grafica sospesa. Ricarica la scena per riprendere il volo.")),y.addEventListener("webglcontextrestored",()=>location.reload()),or();const k=se("secondi");k.value=0;const x=qr(r,f,o,k),g=Fa(r,ht,o),w=["city","corso","collegamento","nord","est","valley"],_=Promise.all([...w.map(P=>g.load(P)),g.load("sky",!1)]);_.catch(()=>{});const O="citta/",z=new URL("./"+O,location.href).href,M=Zi(z),q=async(P,Y)=>{ht.itemStart(P);try{return await Y(P)}finally{ht.itemEnd(P)}},C=await Xl(O+(o?Ci:qi),P=>P.json()),{files:b}=C,j=!o&&C.pages?.length?Qa(()=>import("./pagine-CyBSJTwK.js"),__vite__mapDeps([2,1,3,4,5,6,7]),import.meta.url).catch(P=>{console.warn("Uso le anteprime per i dettagli locali",P)}):void 0,L=q(C.blocks[0].file,P=>M.read(P));L.catch(()=>{});let B=()=>{};const G=new Promise(P=>{B=P}).then(()=>fetch(z+b.mappa)).then(P=>P.blob()).then(P=>createImageBitmap(P)),[A,I,V,U,S]=await Promise.all([q("branches.webp",()=>Qt("foglie",Ba,Do("branches"),o)).then(Oa),es(C.textures,Ql,P=>la(z+P,ht)),q(b.collisioni,M.plain),q(b.piante,M.read),q(b.strade,M.read)]);await _o(Bn,"Preparazione del terreno…");const D=await _,F=D.pop();g.dispose();const N=new Map(w.map((P,Y)=>[P,D[Y]]));for(const[P,Y]of N)Y.colorSpace=_t,Y.anisotropy=4,se(P).value=Y;F.colorSpace=_t,F.wrapS=rn,await _a(r,[A,...I.filter(P=>P!==null),...N.values(),F]);const $=se("ovest"),W=se("ovest-opacita");$.value=N.get("valley"),W.value=0;let E,X;function ee(P,Y){const Ke=Math.max(0,Math.abs(P-Nt.x)-Nt.width/2),We=Math.max(0,Math.abs(Y-Nt.z)-Nt.depth/2);if(X||Math.hypot(Ke,We)<=950)return X??=(()=>{const he=Fa(r,new fn,o);return he.load("ovest").finally(he.dispose)})().then(async he=>(he.colorSpace=_t,he.anisotropy=4,await _a(r,[he]),$.value=he,E=performance.now(),!0)).catch(he=>(console.error("Impossibile caricare l’ortofoto ovest",he),!1))}const Q={offsets:Float32Array.from(S.streams["long:4"]),segments:S.streams["float:32"]};dr(Q),Hs();const J=ts(C,I,P=>N.get(P),C.textures),{hour:fe,day:be}=xr(qe),{sky:Ve,light:T,setTime:te,shade:ae}=zr(l,o,F,fe,be);l.add(...ns(C)),jl(l,U.streams["float:40"],o,A),await _o(60,"Preparazione degli edifici…");const H=$s(V),R=new Rr(H.floor,[],Ne),le=pl(Q),pe=(P,Y)=>le(P,Y,7)&&H.footway(P,Y)>H.floor(P,Y)+.06;let ge=(P,Y)=>!1;const ue=Promise.all([Qt("classi",hl,Do("suolo")),M.plain(b.coperto)]).then(([P,Y])=>(ge=ur(Y),fl(P))),Le=Sl(l,H.floor,(P,Y)=>le(P,Y,.9)||ge(P,Y)||H.obstacle(P,Y)>-1/0||pe(P,Y),o,ue,Qt("foglie",Ba,Do("erba"),!1).then(Oa));Object.assign(R.airspace,H);const ve=new ss(l,C,J,M.read,o?{ask:150,drop:350}:{ask:300,drop:600});j?.then(P=>{P&&(ve.pages=new P.Pages(C,J,P.pageSource(r,z),Y=>r.initTexture(Y)))}),await ve.open(L);let ke=!1;const Fe=()=>M.plain(b.cielo).then(P=>Qt("cielo",Gs,P)).then(Ks).then(()=>{ke=!0},P=>console.warn(P));qe.has("check")&&(await Fe(),La(0,!0),await Le);const _e=x.compile(is(C,J),l);function we(P,Y="centro"){R.reset(P,Y),r.shadowMap.needsUpdate=!0,i=0}const ze=Zr(R,f,Br(G),we,fe,te),Ce=qe.get("view")?.split(",").map(Number),$e=Number(qe.get("t")),ie=qe.get("luogo"),Z=ie==="piazza-bilotti"?pt.find(P=>P.name==="Piazza Bilotti"):[...mt,...gt,...xt].find(P=>P.id===ie),ne=qe.has("corso")?"corso":"centro",Me=qe.has("piedi");if(Me&&(qe.has("tour")||!Ce&&!Z&&ne==="centro")){const P=jt.find(Y=>Y.id===qe.get("piedi"))??jt[0];R.land(yt(P.at)),qe.has("tour")&&R.walker&&(R.walker.guided=P.at)}else if(qe.has("tour"))we(0,ne),R.elapsed=0;else if(Ce?.length===5&&Ce.every(Number.isFinite)){const[P,Y,Ke,We,he]=Ce,[wt,mo]=Ln(Ne,P,Ke);we({x:wt,y:oe(Y,180,550),z:mo,heading:We,pitch:oe(he,-90,90)}),Me&&R.land()&&(R.pose.pitch=oe(he,-88,75))}else Z?(we(Z.pose),Me&&R.land(Z.walk)):Me&&ne==="corso"?(we(0,"corso"),R.land(pt[0].walk)):Number.isFinite($e)&&we(oe($e,0,it),ne);async function He(P,Y){we(P,Y),await Ee()}async function Ee(P,Y){const{x:Ke,y:We,z:he}=R.pose;T(Ke,he,r.shadowMap,performance.now(),ve),ve.update(new ce(Ke,We,he)),await ve.settled(P,Y),r.shadowMap.needsUpdate=!0}qe.has("check")&&Object.assign(window,{sim:{flight:R,renderer:r,scene:l,camera:f,blocks:ve,downloaded:()=>M.total.bytes,visit:He,settle:Ee,walkAt:yt,setTime:te,resolution:()=>({scale:v,level:p?.level}),waitForWest:()=>ee(R.pose.x,R.pose.z)??Promise.resolve(!1),westOpacity:()=>W.value}}),d=ze.input.clear,await Ee(qe.has("check")?void 0:120,P=>Bt(62+30*P)),await _o(94,"Preparazione della vista…"),await _e,await Yl(98),document.addEventListener("visibilitychange",()=>{ze.input.clear(),i=0,document.hidden||t()});let Qe=R.walker,Ze=-1/0,de=!1;r.setAnimationLoop(P=>{const Y=i?(P-i)*.001:0;if(i=P,a.open||ze.paused()||document.hidden){i=0;return}if(p){Y===0&&p.interrupt();const da=Y>0?p.frame(Y*1e3):p.scale;da!==v&&(v=da,m())}Y>0&&R.step(R.elapsed===null?Math.min(Y,.1):Y,ze.input.read());const Ke=R.walker?.12:.4;f.near!==Ke&&(f.near=Ke,f.updateProjectionMatrix());const{x:We,y:he,z:wt,heading:mo,pitch:Nn}=R.pose;ee(We,wt),E!==void 0&&(W.value=oe((P-E)/420,0,1),W.value===1&&(E=void 0));const Vn=R.walker&&R.walker===Qe&&Y>0;f.position.set(We,Vn?he+(f.position.y-he)*Math.exp(-Y*17):he,wt),Qe=R.walker,f.rotation.set(Nn*Pe,-mo*Pe,0,"YXZ"),Ve.position.copy(f.position),T(We,wt,r.shadowMap,P,ve),P-Ze>120&&(ve.update(f.position),Ze=P,ve.failures>=12&&!de&&ze.say("I dettagli della città non arrivano · Controlla la rete o ricarica la pagina",9e3),de=ve.failures>=12),ve.stale(P,R.speed<1)&&(r.shadowMap.needsUpdate=!0),s||ve.pages?.frame(),k.value+=Math.min(.1,Y),ke&&La(P),x(l,ve,ae,he-R.floor(We,wt)),s&&(s=!1,Bt(100),K("loading").hidden=!r.getContext().isContextLost(),K("hud").hidden=qe.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),B(),ke||Fe(),i=0),ze.update(P,Y)})}function On(t){const e=K("loading");if(e.hidden=!1,K("loading-meter").hidden=!0,K("loading-phase").textContent=t,!e.querySelector("button")){const o=document.createElement("button");o.className="primary",o.textContent="Riprova",o.onclick=()=>location.reload(),e.appendChild(o);const a=document.createElement("a");a.href="./index.html?sito",a.textContent="Torna al sito",e.appendChild(a)}}Zl().catch(t=>{Pn||(console.error(t),On("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili."))});export{Js as t,Zs as w};
