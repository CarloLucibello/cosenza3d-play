const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-DdhWgoVP.js","./three-DVvBux0c.js","./pagine-BkrY9DiQ.js","./modulepreload-polyfill-B5Qt9EMX.js","./preload-helper-PPVm8Dsz.js","./areas-CMYTLYrj.js","./geo-B0Zwrd-G.js","./gps-Dx3sRe6y.js","./links-B3UB15p8.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as $a}from"./preload-helper-PPVm8Dsz.js";import{C as $t,V as ie,E as An,Q as qn,M as $o,D as ro,T as Ua,L as Tn,a as Pn,b as _n,c as Uo,d as St,P as Ln,G as ja,B as Oa,e as jo,I as Oo,f as Na,g as yt,h as So,S as Co,i as Va,j as Fn,k as nt,l as No,m as Dn,n as Ba,o as In,U as Vo,R as Wn,H as Ha,p as Bo,q as Ho,r as Rn,W as na,s as En,t as $n,u as Ct,v as Un,w as jn,x as Ga,y as ia,z as On,A as Ao,F as Ka,J as Nn,K as Ya,N as Vn,O as Bn,X as Hn,Y as Xa,Z as Qa,_ as qo,$ as Go,a0 as Pe,a1 as Gn,a2 as Kn,a3 as Yn,a4 as Za,a5 as Xn,a6 as Qn,a7 as Zn}from"./three-DVvBux0c.js";import{c as fe,o as xt,a as vt,w as wt,b as Oe,d as Ko,e as it,n as _t,f as Lt,g as Ut}from"./areas-CMYTLYrj.js";import{r as We,d as Jn,c as ei,a as Qt,l as co,o as jt,s as Ja,p as ti}from"./geo-B0Zwrd-G.js";import{d as oi}from"./gps-Dx3sRe6y.js";import{a as ai,p as ni}from"./links-B3UB15p8.js";const te=(e,t=0,a=1)=>Math.min(a,Math.max(t,e)),ze=(e,t,a)=>e+(t-e)*a,Ft=e=>te(e)**2*(3-2*te(e));function To(e,{x:t,z:a,cols:o,rows:n,step:i}){return(s,d)=>{const c=te((s-t)/i,0,o-1),l=te((d-a)/i,0,n-1),r=Math.min(Math.floor(c),o-2),f=Math.min(Math.floor(l),n-2),h=f*o+r,p=c-r,u=l-f;return p+u<=1?e[h]*(1-p-u)+e[h+1]*p+e[h+o]*u:e[h+o+1]*(p+u-1)+e[h+1]*(1-u)+e[h+o]*(1-p)}}const ra=e=>te(e*.52-.52,-1.2,4.2);function ii(e,t,a,o){let n=1/0,i;for(let s=Math.max(1,t-4);s<=Math.min(e.length-1,t+5);s++){const d=e[s-1],c=e[s],l=c.x-d.x,r=c.z-d.z,f=te(((a-d.x)*l+(o-d.z)*r)/Math.max(.001,l*l+r*r)),h=a-d.x-f*l,p=o-d.z-f*r,u=Math.hypot(h,p);if(u>=n)continue;n=u;const m=p*l-h*r>0?1:0,x=e.at(-1).along===0?1:0,b=ze(d.along,c.along,f),k=m===x&&b>-11&&b<40,g=d.walls?.[m],v=c.walls?.[m];i={from:u,side:m,y:ze(d.y,c.y,f),half:ze(d.half,c.half,f),wall:!k&&g&&v?[ze(g[0],v[0],f),ze(g[1],v[1],f)]:void 0}}return i}function ri(e,t,a,o){const n=[];for(const[i,s]of t){const{from:d,y:c,half:l,wall:r}=ii(i,s,a,o),f=d-l,h=r?d-r[0]-1.5:-1;r&&h>=0?e=Math.max(e,ze(r[1]-.27,e,Ft((h-1)/3))):n.push(r?Math.min(e,c+ra(f)):ze(Math.min(e,c+ra(f)),e,Ft((f-3)/4)))}return Math.min(e,...n)}function si(e,t,a){const{x:o,z:n,cols:i,rows:s,step:d,heights:c,waterAbove:l,banks:r,channels:f,owner:h,index:p}=e,u=To(c,e),m=To(l,e),x=(v,y)=>Math.min(s-2,Math.floor((y-n)/d))*i+Math.min(i-2,Math.floor((v-o)/d)),b=(v,y)=>r[x(v,y)]===1;return{ground:(v,y)=>{if(!a(v,y))return t(v,y);const M=u(v,y);if(!b(v,y))return M;const F=new Map,w=x(v,y);for(const T of[w,w+1,w+i,w+i+1])h[T]&&F.set(f[h[T]-1],p[T]);return ri(M,F,v,y)},floor:(v,y)=>{if(!a(v,y))return-1/0;const M=m(v,y);return M>0?u(v,y)+M:-1/0},bank:b}}const li="indice-f02eff46b99661.json",ci="indice-5a542c5273741c.json",di=({zone:e,at:t})=>[t,...e].join(),fi=1,hi=2,pi=4,ui=8,Po=new Map,fo=new Map;function le(e){return fo.has(e)||fo.set(e,{value:null}),fo.get(e)}function Re(e,t){if(Po.has(e))throw new Error("Ricetta già presente · "+e);return Po.set(e,t),(a,...o)=>((a.userData.recipe??=[]).push([e,...o]),t(a,...o),a)}function vi(e,t){for(const[a,...o]of t){const n=Po.get(a);if(!n)throw new Error("Ricetta sconosciuta · "+a);n(e,...o)}return e.userData.recipe=t,e}const mi=e=>{const{r:t,g:a,b:o}=new $t(e);return`vec3(${t.toFixed(4)},${a.toFixed(4)},${o.toFixed(4)})`},bt=(e,t)=>`const vec3 ${e}[${t.length}]=vec3[${t.length}](${t.map(mi).join(",")});`,gi=["#4d5b48","#5d4a3b","#6a403a","#b9b6ae","#8c8a84","#d6d3ca","#a89c8a","#3d4247"],xi=["#f3f1ea","#e6dcc6","#6b4a34","#33363a"],wi=["#8c8a84","#6e7377","#c9c5bb","#5e5147","#4a5b4f","#a39a8c","#d3b979","#3f4347"],yi=["#4a3426","#33363a","#5a4a3a","#6d7378"],bi=["#d8d6d0","#8d9094","#6d4d36","#3f5545","#b9b3a6","#7b7e80"],ki=`
  attribute vec4 bay;
  flat varying vec4 vBay;
  varying vec2 vWall;
  varying vec3 vWorld;
`,zi=`
  vBay=bay;
  vWall=uv;
  vWorld=(modelMatrix*vec4(transformed,1.)).xyz;
`,Mi=e=>`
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
${bt("shutterPalette",gi)}
${bt("framePalette",xi)}
${bt("rollerPalette",wi)}
${bt("doorPalette",yi)}
${bt("garagePalette",bi)}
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
  vec2 tilt=(vec2(h2(seed,31.),h2(seed,32.))-.5)*vec2(.2,.12);
  R=normalize(R+gTw*tilt.x+vec3(0.,tilt.y,0.));
  float fres=.05+.95*pow(1.-clamp(dot(gVw,gNw),0.,1.),5.);
  vec3 sky=mix(gSkyLo,gSkyHi,smoothstep(-.05,.75,R.y));
  vec3 street=gSkyLo*.32;
  vec3 seen=mix(street,sky,smoothstep(-.14,.1,R.y));
  glint=gSunCol*pow(max(dot(R,gSunDir),0.),90.)*.1;
  return seen*fres;
}

// What is behind the glass of a window: a dark room, sometimes with a curtain.
vec3 room(vec2 q,vec2 lo,vec2 hi,float seed){
  vec2 u=(q-lo)/(hi-lo);
  float tone=h2(seed,17.);
  vec3 c=mix(vec3(.028,.025,.024),vec3(.085,.074,.062),tone)*(.55+.9*u.y);
  float kind=h2(seed,3.);
  if (kind<.34) {
    float width=.22+.4*h2(seed,5.), side=h2(seed,6.)<.5?0.:1.;
    float inside=side<.5?smoothstep(width+.03,width-.03,u.x):smoothstep(1.-width-.03,1.-width+.03,u.x);
    if (kind<.12) inside=max(inside,smoothstep(1.-width-.03,1.-width+.03,u.x));
    vec3 cloth=mix(vec3(.5,.47,.41),vec3(.46,.45,.5),h2(seed,8.));
    c=mix(c,cloth*(.88+.12*cos(u.x*(hi.x-lo.x)*38.)),inside*.9);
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
  float frameCov=clamp(1.-glass+bars,0.,1.);
  vec3 glint;
  vec3 sky=reflection(seed,glint);
  float clean=h2(seed,33.)>.6?1.:.28;
  emit=(sky+glint)*clean*glass*(1.-bars);
  return mix(room(q,lo,hi,seed)*shade,gFrame,frameCov);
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
  float state=mix(h2(seed,9.),h2(floor(gWx/7.)*1.7,j*3.1+7.),.7);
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

// A shape lit inside the room: shelves, a counter, a fridge.
void lit(vec2 b,vec2 lo,vec2 hi,float seed,float k,inout vec3 emit){
  float cx=mix(lo.x+.15,hi.x-.15,h2(seed,k)), w=.25+.5*h2(seed,k+1.), h=.45+.9*h2(seed,k+2.);
  float a=rect(b,vec2(cx-w*.5,lo.y+.05),vec2(cx+w*.5,lo.y+.05+h));
  vec3 cool=vec3(.34,.38,.36), warm=vec3(.42,.34,.22);
  emit+=mix(warm,cool,h2(seed,k+3.))*a*(.55+.45*h2(seed,k+4.));
}

// Iron bars one hand apart, lit on one side, with a rail at a third and at two thirds of the height.
void grille(vec2 p,vec2 size,float gap,float inside){
  float x=(fract(p.x/gap)-.5)*gap, y=min(abs(p.y-size.y*.3),abs(p.y-size.y*.72));
  float bar=max(1.-smoothstep(.008,.008+gF.x,abs(x)),1.-smoothstep(.011,.011+gF.y,y))*min(1.,.03/max(gF.x,.001));
  paint(vec3(.15,.145,.14)*(.55+.9*step(0.,x)),bar*inside);
}

// Goods on shelves, a step behind the glass.
vec3 goods(vec2 b,vec2 lo,float seed){
  vec2 p=vec2(b.x/.27,(b.y-lo.y)/.44), cell=floor(p), f=fract(p);
  float key=cell.x*7.31+seed*3.7, tall=.3+.55*h2(key,cell.y+70.);
  float item=step(.22,h2(key,cell.y+60.))*step(.1,f.x)*step(f.x,.9)*step(.07,f.y)*step(f.y,tall);
  vec3 hue=.5+.5*cos(6.2832*(h2(key,cell.y+80.)+vec3(0.,.33,.67)));
  vec3 shelf=vec3(.5,.45,.38)*step(f.y,.07);
  return (mix(vec3(.55),hue,.4)*(.45+.55*h2(key,cell.y+90.))*item+shelf)*step(0.,cell.y)*step(cell.y,3.5);
}

// The room behind a shop window: dark, with two or three lit shapes and the light of the ceiling.
vec3 shopRoom(vec2 q,vec2 lo,vec2 hi,float seed,out vec3 emit){
  vec2 u=(q-lo)/(hi-lo);
  ${e?"vec2 b=q;":"vec2 b=q-gV.xy/max(gV.z,.12)*2.6;"}
  emit=vec3(0.);
  lit(b,lo,hi,seed,10.,emit);
  lit(b,lo,hi,seed,20.,emit);
  if (h2(seed,30.)<.6) lit(b,lo,hi,seed,40.,emit);
  emit*=.7;
  if (h2(seed,61.)>.2) emit+=goods(b,lo,seed)*(.07+.1*h2(seed,62.))*(1.-smoothstep(.04,.15,gF.x));
  emit+=vec3(.28,.25,.18)*.16*smoothstep(.8,1.,u.y)*step(.35,h2(seed,50.));
  return mix(vec3(.022,.02,.019),vec3(.07,.06,.05),h2(seed,2.))*(.5+.8*u.y);
}

// Sign band of a shop, from the lettering atlas: its height and length differ, it is faded, some are gone.
void shopSign(vec2 p,float top,float word,float seed){
  if (h2(seed,90.)<.14) return;
  float high=.42+.26*h2(seed,91.), full=gW-.28;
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

vec3 shopFrame(float seed){ float k=h2(seed,97.); return k<.45?vec3(.03,.032,.035):k<.8?vec3(.26,.27,.28):vec3(.8,.8,.78); }

float graffiti(vec2 p,float seed){
  vec2 c=floor(p*vec2(1.6,2.2)+seed);
  float on=step(.62,h2(seed,c.x*3.+c.y*7.));
  vec2 f=fract(p*vec2(1.6,2.2)+seed)-.5;
  float line=abs(sin(f.x*9.+h2(seed,c.x)*6.)*.18+f.y)-.035;
  return on*clamp(-line/max(gF.x*3.,.01)+.5,0.,1.);
}

void groundFloor(vec2 p,uint kind,float word,float seed){
  float gd=gGd;
  float x0=.2, x1=gW-.2;
  vec2 lo=vec2(.2,.4), hi=vec2(gW-.2,gd-.78);
  if (kind==1u || kind==4u || kind==5u || kind==6u || kind==12u) {
    // Shop: a sign over a window, or a roller shutter, or a closed shop.
    float bandHi=gd-.12;
    float state=h2(seed,41.);
    if (kind==12u) {
      paint(gWall*.78,rect(p,vec2(.14,gd-.62),vec2(gW-.14,bandHi))*.7);
    } else shopSign(p,bandHi,word,seed);
    if (kind==5u || kind==6u) {
      // Roller shutter lowered by a random amount over the window.
      vec3 cl=rollerPalette[int(h2(seed,43.)*8.)];
      float drop=state<.6?1.:.25+.6*h2(seed,44.);
      float opening=rect(p,lo,hi);
      if (opening>.003) {
        float low=hi.y-drop*(hi.y-lo.y);
        float cover=rect(p,vec2(lo.x,low),vec2(hi.x,hi.y+.04));
        if (cover<.999) {
          vec2 q=p-gV.xy/max(gV.z,.12)*.18;
          vec3 e; vec3 c=shopRoom(q,lo,hi,seed,e);
          paint(gWall*.3,opening); paint(c,opening*rect(q,lo,hi)); gEmit+=e*opening*rect(q,lo,hi);
          vec3 glint; vec3 sky=reflection(seed,glint);
          gEmit+=sky*.4*smoothstep(.2,1.,(q.y-lo.y)/(hi.y-lo.y))*opening*rect(q,lo,hi);
        }
        vec3 slats=slatted(cl,p.y+h2(seed,49.)*.04,.078,gF.y);
        float g=graffiti(p,seed)*step(.6,h2(seed,45.));
        slats=mix(slats,vec3(.1,.1,.11)+.2*vec3(.5+.5*sin(seed*3.),.5,.5+.5*cos(seed*5.)),g*.5);
        // A rust-streaked bottom bar and the shadow that the shutter throws on the room.
        slats*=1.+.15*cov(p.y,low,low+.06,gF.y);
        paint(slats*.95,cover*opening);
        gCol*=1.-.45*rect(p,vec2(lo.x,low-.22),vec2(hi.x,low))*(1.-cover)*step(drop,.97);
      }
      paint(cl*.8,rect(p,vec2(lo.x-.04,hi.y+.04),vec2(hi.x+.04,hi.y+.1)));
    } else if (kind==12u) {
      recess(p,lo,hi,.2,seed,0.,vec3(0.));
      paint(vec3(.6,.58,.53),rect(p,lo,hi));
      paint(vec3(.62,.34,.3),rect(p,vec2(lo.x+.3,lo.y+.5),vec2(lo.x+.9,lo.y+1.2))*step(.5,h2(seed,46.)));
    } else {
      float opening=rect(p,lo,hi);
      if (opening>.003) {
        vec2 q=p-gV.xy/max(gV.z,.12)*.22;
        paint(gWall*.3,opening);
        float inner=rect(q,lo+.045,hi-.045);
        vec3 e; vec3 c=shopRoom(q,lo+.045,hi-.045,seed,e);
        vec3 glint; vec3 sky=reflection(seed,glint);
        float u=(q.y-lo.y)/(hi.y-lo.y);
        paint(mix(shopFrame(seed),c,inner),opening);
        // The street and the sky on the upper part of the glass.
        gEmit+=(e*inner+(sky*(.35+1.2*smoothstep(.25,1.,u))+glint)*inner)*opening;
        // A glass door and the mullions.
        float dx=mix(lo.x+.6,hi.x-.6,h2(seed,47.));
        float bars=cov(q.x,dx-.025,dx+.025,gF.x)+cov(q.x,dx+.9,dx+.95,gF.x)*step(.3,h2(seed,48.));
        bars+=cov(q.y,hi.y-.62,hi.y-.58,gF.y);
        paint(shopFrame(seed),clamp(bars,0.,1.)*opening*rect(q,lo,hi));
      }
    }
    // Stall riser.
    paint(gWall*.72,rect(p,vec2(x0-.06,0.),vec2(x1+.06,lo.y)));
  } else if (kind==2u || kind==3u) {
    // Main door, with a surround and an intercom.
    float dw=clamp(gW*.5,1.25,1.7), dh=min(2.55,gd-.35);
    vec2 dlo=vec2(gW*.5-dw*.5,.0), dhi=vec2(gW*.5+dw*.5,dh);
    paint(gWall*vec3(1.1,1.09,1.05)+.04,rect(p,dlo-vec2(.2,0.),dhi+vec2(.2,.22)));
    vec3 leaf=doorPalette[int(h2(seed,51.)*4.)];
    float o=kind==3u?arch(p,dlo,dhi):recess(p,dlo,dhi,.22,seed,0.,vec3(0.));
    if (kind==3u) paint(leaf*.8,o);
    vec2 q=p-gV.xy/max(gV.z,.12)*.2;
    float panelDoor=rect(q,dlo+vec2(.08,.08),dhi-vec2(.08,.08));
    paint(leaf,rect(q,dlo,dhi)*rect(p,dlo,dhi));
    float glassA=rect(q,vec2(dlo.x+.16,dlo.y+1.0),dhi-vec2(.16,.2));
    vec3 e; vec3 c=room(q,vec2(dlo.x+.16,dlo.y+1.0),dhi-vec2(.16,.2),seed);
    paint(c,glassA*rect(p,dlo,dhi));
    grille(q-dlo,dhi-dlo,.12,glassA*rect(p,dlo,dhi));
    paint(gWall*.6,rect(p,vec2(dlo.x-.3,0.),vec2(dhi.x+.3,.16)));
    // Intercom.
    float side=h2(seed,52.)<.5?-1.:1.;
    float ix=side<0.?dlo.x-.46:dhi.x+.3;
    if (ix>.08 && ix+.16<gW-.05) {
      paint(vec3(.35,.36,.38),rect(p,vec2(ix,1.15),vec2(ix+.16,1.62)));
      for (int i=0;i<4;i++) paint(vec3(.8,.8,.72),rect(p,vec2(ix+.03,1.2+float(i)*.1),vec2(ix+.13,1.26+float(i)*.1)));
    }
  } else if (kind==10u) {
    // Garage door.
    float gw=clamp(gW-.6,2.2,3.1), gx=mix(.3,gW-.3-gw,h2(seed,63.)*step(gW,5.2)+.5*step(5.2,gW));
    vec2 glo=vec2(gx,0.), ghi=vec2(gx+gw,min(2.4,gd-.4));
    vec3 cl=garagePalette[int(h2(seed,61.)*6.)];
    paint(gWall*.6,rect(p,glo-vec2(.06,0.),ghi+vec2(.06,.12)));
    vec3 leaf=slatted(cl,p.y,.62,gF.y);
    float panel=rect(p,glo,ghi);
    paint(leaf,panel);
    if (h2(seed,62.)<.45) paint(vec3(.05,.06,.07),rect(p,vec2(glo.x+.2,ghi.y-.5),vec2(ghi.x-.2,ghi.y-.3))*panel);
    paint(vec3(.1),rect(p,vec2((glo.x+ghi.x)*.5-.15,.9),vec2((glo.x+ghi.x)*.5+.15,.96))*panel);
  } else if (kind==11u || kind==7u) {
    // Open entrance hall.
    vec2 elo=vec2(gW*.5-.85,0.), ehi=vec2(gW*.5+.85,min(2.7,gd-.35));
    paint(gWall*vec3(1.08,1.07,1.03)+.03,rect(p,elo-vec2(.18,0.),ehi+vec2(.18,.2)));
    vec2 q=p-gV.xy/max(gV.z,.12)*2.;
    float a=rect(p,elo,ehi);
    vec3 c=mix(vec3(.01),vec3(.12,.1,.08),smoothstep(.2,2.,q.y)*(.5+.5*smoothstep(.5,1.5,1.-abs(q.x-gW*.5))));
    paint(c,a);
    gEmit+=vec3(.03,.025,.02)*a;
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
    vec2 plo=vec2(.35,0.), phi=vec2(gW-.35,min(2.7,gd-.4));
    paint(gWall*vec3(1.1,1.09,1.05)+.04,rect(p,plo-vec2(.15,0.),phi+vec2(.15,.2)));
    float a=rect(p,plo,phi);
    vec2 q=p-gV.xy/max(gV.z,.12)*.25;
    vec3 e; vec3 c=shopRoom(q,plo,phi,seed,e);
    vec3 glint; vec3 sky=reflection(seed,glint);
    paint(mix(gFrame,c,rect(q,plo+.04,phi-.04)),a);
    gEmit+=(e+sky+glint)*a*.6;
    paint(gFrame,cov(q.x,gW*.5-.03,gW*.5+.03,gF.x)*a);
  } else {
    // Blank wall with a vent or two.
    float v=step(.45,h2(seed,71.));
    float vx=mix(.4,gW-.7,h2(seed,72.));
    paint(vec3(.08,.08,.08),rect(p,vec2(vx,.3),vec2(vx+.34,.44))*v);
    paint(slatted(vec3(.4),p.y,.04,gF.y),rect(p,vec2(vx,.3),vec2(vx+.34,.44))*v*.5);
  }
}
`,Si=e=>`
  if (gl_FrontFacing) {
    uvec4 d=uvec4(vBay+.5);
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
`,Ci=new Map,sa=32,Ai=`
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
`,Xt={tiles:`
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
    diffuseColor.rgb*=.965+.07*patches((n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y))*2.9);`,brick:`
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
    #endif`};new $t(.5,.37,.28);Re("intemperie",(e,t)=>{e.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vSpot;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(a.uniforms.patina=le("patina")),a.fragmentShader=`uniform sampler2D patina;
`+Ai+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Xt[t])},e.customProgramCacheKey=()=>"weather-"+t});const ho=64;Re("celle",(e,t)=>{const a=e.onBeforeCompile;e.onBeforeCompile=(n,i)=>{a.call(e,n,i),t&&(n.uniforms.historic=le("plaster"),n.uniforms.patina=le("patina"),n.fragmentShader=`uniform sampler2D historic;
`+n.fragmentShader.replace(Xt.render,`if (vMapUv.y<4.) { ${Xt.plaster}
        } else { ${Xt.render} }`)),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        ${t?`if (vMapUv.y<4.) {
          vec2 plasterUv=vMapUv;
          if (plasterUv.x<0.) {
            float firstPlain=floor(-plasterUv.x/${sa}.)-1.;
            plasterUv.x=mod(-plasterUv.x,${sa}.)-.5;
            vec2 wall=vec2(.02,.895)+.085*fract(8.*plasterUv);
            vec2 texel=8.*(1.-plasterUv.y)>=firstPlain?wall:plasterUv;
            diffuseColor*=textureGrad(historic,texel,dFdx(plasterUv),dFdy(plasterUv));
          } else diffuseColor*=texture2D(historic,plasterUv);
        } else`:""} {
        float atlasRow=floor(vMapUv.y/32.), down=vMapUv.y-atlasRow*32., u=vMapUv.x;
        // Negative u carries the distance to the threshold, in fractions of a storey.
        float code=u<0. ? ceil(-u/${ho}.) : 0.;
        u+=code*${ho}.;
        float column=u+floor(down)*4., scaleV=1.;
        float entrance=floor(atlasRow/8.);
        atlasRow=mod(atlasRow,8.);
        if (entrance>.5 && down>=24.) {
          atlasRow=7.;
          column=entrance<1.5?mod(u,4.):2.*entrance+mod(u,2.);
          down-=24.;
          float foot=code>0.?(code-1.)/${ho}.:1., head=max(0.,foot-1.);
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
      }`)};const o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+(t?"-mixed-cells":"-cells")});Re("prospetto",(e,t)=>{e.onBeforeCompile=a=>{a.uniforms.signs=le("insegne"),a.vertexShader=ki+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+zi),a.fragmentShader=Mi(t)+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Si(t))},e.customProgramCacheKey=()=>"prospetto"+(t?"-phone":"")});function qi(e,t){return Ci.set(e,t),le(e).value=t,t}const po=2048,uo=4096,Ti=9,la=new An,Pi=new qn;new $o;const ca=new ie,da=new ie,_i=new $o;function Li(e,t,a){const o=Ti*t;return ca.set(e[o]/100,e[o+1]/100,e[o+2]/100),la.set(e[o+4]/po,e[o+3]/po,e[o+5]/po,"YXZ"),da.set(e[o+6]/uo,e[o+7]/uo,e[o+8]/uo),a.compose(ca,Pi.setFromEuler(la),da)}function Fi(e,t){const a=new Float32Array(16*t);for(let o=0;o<t;o++)Li(e,o,_i).toArray(a,16*o);return a}function Di(e){const t=new Worker(new URL(""+new URL("lettore-D_7YJnVe.js",import.meta.url).href,import.meta.url),{type:"module"}),a=new Map,o={bytes:0};let n=0;t.onmessage=({data:{id:s,content:d,bytes:c,error:l}})=>{const{resolve:r,reject:f}=a.get(s);a.delete(s),o.bytes+=c??0,d?r(d):f(new Error(l))},t.onerror=s=>{for(const{reject:d}of a.values())d(new Error("Lettura dei blocchi interrotta · "+s.message));a.clear()};const i=(s,d)=>new Promise((c,l)=>{const r=++n;a.set(r,{resolve:c,reject:l}),t.postMessage({id:r,url:e+s,plain:d})});return{total:o,read:s=>i(s),plain:s=>i(s,!0)}}const Ii={MeshLambertMaterial:Uo,MeshPhongMaterial:_n,MeshBasicMaterial:Pn,LineBasicMaterial:Tn};async function Wi(e,t,a){return Promise.all(e.map(async({picture:o,photo:n,file:i,raw:s,name:d,settings:c,repeat:l})=>{const r=o?await t(o):i?await a(i):s?new ro(Uint8Array.from(atob(s.data),f=>f.charCodeAt(0)),s.width,s.height):new Ua;return Object.assign(r,c),l&&r.repeat.set(...l),s&&(r.needsUpdate=!0),d&&qi(d,r),n?null:r}))}function Ri({materials:e},t,a,o){return e.map(({type:n,params:i,maps:s,recipe:d})=>{const c=new Ii[n];for(const[l,r]of Object.entries(i)){const f=c[l];f instanceof $t||f instanceof St?f.fromArray(r):c[l]=r}for(const[l,r]of Object.entries(s))c[l]=t[r]??a(o[r].photo);return d?vi(c,d):c})}const At=e=>(e.onUpload(()=>{e.array=null}),e);function Ei({streams:e},t,a){const o={};for(const[n,i]of Object.entries(t)){const[s,d]=n.split(":"),c=e[n],l=Number(d)/c.BYTES_PER_ELEMENT,r=c.subarray(i*l,(i+a)*l);if(c instanceof Float32Array)o[s]=At(new jo(r,l));else{const f=At(new Fn(r,l));o[s]=new nt(f,3,0,!0),s==="position"&&(o.fine=new nt(f,2,2,!0))}}return o}function $i(e,t,a){const{header:{materials:o,geometries:n,meshes:i,common:s=[]},streams:d}=e,c=new Map,l=({geometry:r,index:[f,h,p]})=>{const{at:u,count:m,sphere:x}=n[r],b=JSON.stringify(u),k=new Oa;c.has(b)||c.set(b,Ei(e,u,m));for(const[g,v]of Object.entries(c.get(b)))k.setAttribute(g,v);return k.setIndex(At(new jo(d[f].subarray(h,h+p),1))),k.boundingSphere=new Co(new ie(...x),x[3]),k};return a.push(...s.map(l)),i.map(r=>{const{name:f,material:h,matrix:p,flags:u,order:m,instances:x}=r,b=r.shared?a[r.geometry]:l(r),k=t.get(o[h]);let g;if(x){const v=new Oo(b,k,0),{count:y,at:M,pose:F,tint:w,sphere:T,box:L}=x;v.count=y;const q=F?Fi(d["long:36"].subarray(9*M,9*(M+y)),y):d["instances:64"].subarray(16*M,16*(M+y));v.instanceMatrix=At(new So(q,16)),w!==void 0&&(v.instanceColor=At(new So(d["tints:12"].subarray(3*w,3*(w+y)),3))),v.boundingSphere=new Co(new ie(...T),T[3]),v.boundingBox=new Va(new ie(...L),new ie(...L.slice(3))),g=v}else g=u&pi?new Na(b,k):new yt(b,k);return f&&(g.name=f),g.castShadow=!!(u&fi),g.receiveShadow=!!(u&hi),g.renderOrder=m??0,p.length===4?g.matrix.makeScale(p[3],p[3],p[3]).setPosition(p[0],p[1],p[2]):g.matrix.fromArray(p),g.matrixAutoUpdate=!1,g.matrixWorld.copy(g.matrix),g.visible=!1,g})}const Ui=({lights:e})=>e.map(({color:t,intensity:a,distance:o,decay:n,at:i})=>{const s=new Ln(new $t(...t),a,o,n);return s.position.set(...i),s});function ji({programs:e},t){const a=new ja;for(const{material:o,attributes:n,instanced:i,tinted:s,shaded:d,casts:c}of e){const l=new Oa;for(const[f,h]of n)l.setAttribute(f,new jo(new Float32Array(3*h),h));const r=i?new Oo(l,t[o],1):t[o].type.startsWith("Line")?new Na(l,t[o]):new yt(l,t[o]);s&&(r.instanceColor=new So(new Float32Array(3),3)),r.receiveShadow=!!d,r.castShadow=!!c,r.frustumCulled=!1,a.add(r)}return a}const vo=e=>new Va(new ie(e[0],e[1],e[2]),new ie(e[3],e[4],e[5]));class Oi{failures=0;bytes=0;pages;present;state;retry;missed;away;slack;zones;near;common=[];boxes;lit=new Set;arrivals=0;partial=!1;drawn=-1/0;coming=0;eye=new ie(1/0,0,0);scene;index;materials;gates;read;reach;constructor(t,a,o,n,i){this.scene=t,this.index=a,this.read=n,this.reach=i;const{blocks:s,gates:d}=a;this.materials=new Map(a.materials.map(({id:c},l)=>[c,o[l]])),this.gates=new Map(d.map((c,l)=>[di(c),l])),this.present=s.map(()=>[]),this.state=s.map(()=>"absent"),this.retry=s.map(()=>0),this.missed=s.map(()=>0),this.away=new Float32Array(s.length),this.slack=new Float32Array(s.length),this.near=new Uint8Array(d.length),this.zones=d.map(({zone:c})=>c.length===4?new Co(new ie(...c),c[3]):vo(c)),this.boxes=s.map(c=>c.cast?vo(c.box):null)}async open(t){this.state[0]="coming",this.place(0,await t)}get loaded(){return this.state.filter(t=>t==="here").length}get pending(){return this.missing(1/0)+(this.pages?.pending??0)}missing(t){return this.wanted().filter(a=>this.state[a]!=="here"&&!this.retry[a]&&(t===1/0||this.slack[a]<0&&this.away[a]<t)).length}wanted(){const t=[];for(let a=1;a<this.state.length;a++)(this.lit.has(a)||this.slack[a]<this.reach.ask)&&t.push(a);return t}update(t){this.eye.copy(t),this.slack.fill(1/0),this.away.fill(1/0);const{gates:a}=this.index;for(let o=0;o<a.length;o++){const n=this.zones[o].distanceToPoint(t),{at:i,blocks:s}=a[o];for(const d of s)this.away[d]=Math.min(this.away[d],n),this.slack[d]=Math.min(this.slack[d],n-i)}this.fetch();for(let o=1;o<this.state.length;o++)this.state[o]==="here"&&this.slack[o]>this.reach.drop&&!this.lit.has(o)&&this.drop(o);this.pages?.update(t,o=>this.state[o]==="here")}fetch(){const t=performance.now(),a=this.wanted().filter(n=>this.state[n]==="absent"&&this.retry[n]<=t),o=n=>this.slack[n]<0?this.away[n]:this.slack[n]<this.reach.ask?1e4+this.slack[n]:1e5;a.sort((n,i)=>o(n)-o(i));for(const n of a){if(this.coming>=10)break;this.ask(n)}}async ask(t){this.state[t]="coming",this.coming++;try{const a=await this.read(this.index.blocks[t].file);this.place(t,a),this.retry[t]=this.missed[t]=this.failures=0}catch(a){console.warn(a instanceof Error?a.message:a),this.failures++,this.state[t]="absent",this.retry[t]=performance.now()+15e3*2**Math.min(this.missed[t]++,4)}finally{this.coming--}this.fetch()}place(t,a){const o=$i(a,this.materials,this.common),n=a.header.gates.map(i=>this.gates.get(i)+1);this.present[t]=o.map((i,s)=>{const{gates:d,flags:c,box:l}=a.header.meshes[s];return this.scene.add(i),{mesh:i,gates:d.map(r=>Math.sign(r)*n[Math.abs(r)-1]),hidden:!!(c&ui),box:i.castShadow&&l?vo(l):void 0}}),this.state[t]="here",this.bytes+=this.index.blocks[t].bytes,this.present[t].some(i=>i.box)&&this.arrivals++}drop(t){const a=new Set(this.common);for(const{mesh:o}of this.present[t]){o.removeFromParent();const{geometry:n}=o;a.has(n)||n.dispose(),o instanceof Oo&&o.dispose()}this.present[t]=[],this.state[t]="absent",this.bytes-=this.index.blocks[t].bytes}shine(t){this.lit.clear(),this.boxes.forEach((a,o)=>{a&&t.intersectsBox(a)&&this.lit.add(o)}),this.eye.x<1/0&&this.update(this.eye)}lacking(){return[...this.lit].some(t=>this.state[t]!=="here"&&!this.retry[t])}stale(t,a){return!this.arrivals||this.lacking()?!1:this.partial||t-this.drawn>(a?500:5e3)}cast(t,a=!1){a||(this.arrivals=0,this.partial=this.lacking(),this.drawn=performance.now());for(const o of this.present)for(const{mesh:n,box:i}of o)n.visible=n.castShadow=!!i&&t.intersectsBox(i)}seen(t){const{gates:a}=this.index;for(let o=0;o<a.length;o++)this.near[o]=Number(this.zones[o].distanceToPoint(t)<a[o].at&&a[o].blocks.every(n=>this.state[n]==="here"));for(const o of this.present)for(const{mesh:n,gates:i,hidden:s}of o)n.visible=!s&&i.every(d=>d>0?this.near[d-1]===1:this.near[-d-1]===0)}async settled(t=1/0,a){const o=this.missing(t);for(let n=o;n>0;n=this.missing(t))a?.(1-n/o),await new Promise(i=>setTimeout(i,15));this.pages?.update(this.eye,n=>this.state[n]==="here")}}const fa=-1353.9,ha=-2248.4,en=106,pa=110,tn=Math.PI/180,ua=Math.sin(en*tn),va=Math.cos(en*tn),Ni=[252.97,252.54,251.71,250.7,249.53,248.35,247.18,246,244.71,243.77],on=[253.02,252.88,252.68,252.28,251.8,251.25,250.65,250.1,249.6,249.12,248.5],Vi=[256.6,257,257.7,257.6,257.55,257.35,256.4],mt=13,an=68,Zt=(e,t)=>{const a=Math.max(0,Math.min(t/12,e.length-1.0001)),o=Math.floor(a);return ze(e[o],e[o+1],a-o)},Bi=e=>Zt(Ni,e),nn=(e,t)=>[(e-fa)*ua-(t-ha)*va,(e-fa)*va+(t-ha)*ua],Ot=(e,t,a,o)=>Ft(Math.min(1,Math.max(0,Math.min(e-t,a-e)/o)));function Hi(e){return(t,a)=>{const[o,n]=nn(t,a);if(o<-8||o>124||n<-17||n>22)return e(t,a);const i=e(t,a);return n<mt?ze(i,Zt(on,o),Ot(o,-8,124,8)*Ot(n,-17,mt+4,4)):ze(i,Zt(Vi,o),Ot(o,-8,an+6,6)*Ot(n,mt-5,22,5))}}function Gi(e){const t=Bi,a=(i,s,d)=>{const[c,l]=nn(i,s);return c>=0&&c<=(d?pa+6:pa)&&Math.abs(l)<(d?10:4)?t(c)-(d?.45:0):d&&c>-6&&c<an+4&&l>=mt-1&&l<mt+4?l<mt+2.4?Math.min(e(i,s),Zt(on,c)-.3):e(i,s)-.3:e(i,s)};return{terrain:(i,s)=>a(i,s,!0),floor:(i,s)=>a(i,s,!1),bed:t}}function Ki(e){return t=>{if(t<=e[0][0])return e[0][1];for(let a=1;a<e.length;a++){if(t>e[a][0])continue;const[o,n]=e[a-1],[i,s]=e[a];return n+(s-n)*(t-o)/(i-o)}return e[e.length-1][1]}}function Yi(e,t,a){let o=0,n=1/0,i=0,s=0;for(let d=1;d<e.length;d++){const c=e[d-1],l=Math.hypot(e[d][0]-c[0],e[d][1]-c[1]),r=(e[d][0]-c[0])/l,f=(e[d][1]-c[1])/l,h=(t-c[0])*r+(a-c[1])*f,p=(a-c[1])*r-(t-c[0])*f,u=Math.max(d>1?-h:0,d<e.length-1?h-l:0,0),m=Math.hypot(p,u);m<n&&(n=m,i=o+Math.max(d>1?0:h,Math.min(d<e.length-1?l:h,h)),s=p),o+=l}return{s:i,t:s}}function Xi({axis:e,w:t,length:a,start:o,end:n,ya:i,yb:s,ha:d,hb:c,profile:l},r,f){const{s:h,t:p}=Yi(e,r,f);return h<-o||h>a+n||Math.abs(p)>t/2-.45?-1/0:h<0?i+(d-i)*(-h/o):h>a?s+(c-s)*((h-a)/n):l(h)}function Qi(e){return(t,a)=>{let o=-1/0;for(const n of e)o=Math.max(o,Xi(n,t,a));return o}}function Zi({inside:e,blocked:t,deck:a,floor:o,ground:n,banks:i,trunk:s,steps:d,sidewalk:c}){return(l,r)=>{if(!e(l,r)||t(l,r)>-1/0)return-1/0;const f=a(l,r);if(f>-1/0)return f;const h=o(l,r);if(i(l,r)>-1/0||h>n(l,r)+.01||s(l,r))return-1/0;const p=d(l,r);return p<=h&&Math.hypot(o(l+.2,r)-h,o(l,r+.2)-h)>.16?-1/0:Math.max(h,p,c(l,r))}}const Ji=1,Je=["plain","overhead","tread","barrier","furniture","posts"],ma=[3,1,5,9,2,2],er=["terrain","riverbed","water",...Je,"holes","rasters","trunks","pavements","decks"],tr=[!1,!1,!1,!0,!0,!0],or=[1,2,3,4,6,8,10,13,17,22,30,40,60,90],ar=Uint8Array.from({length:1021},(e,t)=>1+or.filter(a=>t>=a).length),Ge=-32768,Yo=[32,8,8],nr=32767,ir=.25,rr=.01;class ae{constructor(t){this.b=t}p=0;get done(){return this.p>=this.b.length}byte(){return this.b[this.p++]}varint(){let t=0,a=1,o;for(;(o=this.b[this.p++])>127;)t+=(o&127)*a,a*=128;return t+o*a}zig(){const t=this.varint();return t%2?-(t+1)/2:t/2}}function ga(e){const t=new ae(e),a=t.varint(),o=Array.from({length:a},()=>t.varint());let n=t.p;return o.map(i=>e.subarray(n,n+=i))}class $e{constructor(t,a,o){this.lo=t,this.hi=a,this.overflow=o}static of(t,a,o){return new $e(new ae(t),new ae(a),o)}next(){const t=this.lo.byte()|this.hi.byte()<<8,a=t>=65280?this.overflow.varint():t;return a%2?-(a+1)/2:a/2}}const mo=18,go=20;function sr(e,t,a,o){const{cols:n,rows:i}=e,s=n+4,d=new ae(o[0]),c=o[1],l=new Int16Array(s*(i+2)).fill(Ge),r=new Uint8Array(s*(i+2)),f=new Float32Array(n*i),h=new ae(o[2]),p=new ae(o[3]),[u,m,x,b,k]=t,g=[],v=[];let y=0,M=-1,F=0,w=h.done?-1:h.varint(),T=0,L=0,q=0;for(let C=0;C<i;C++){y+=d.zig(),M+=d.zig(),g.push(y),v.push(M);const O=(C+2)*s+2;for(let B=y;B<=M;B++){const A=O+B,P=l[A-1],V=l[A-s],R=l[A-s-1],S=l[A-s+1],_=l[A-2],$=l[A-2*s];let H=0,N;for(P>Ge&&V>Ge&&R>Ge&&S>Ge&&_>Ge&&$>Ge?(H=ar[r[A-1]+r[A-s]+r[A-s+1]+r[A-2]],N=P+(u*(V-P)+m*(R-P)+x*(S-P)+b*(_-P)+k*($-P)+32>>6)):N=P>Ge?P:V>Ge?V:0;q<=24;)L|=c[T++]<<24-q,q+=8;const I=Math.clz32(~L);let E;if(I<mo){const z=a[H];L<<=I+1,E=I<<z|(z?L>>>32-z:0),L<<=z,q-=I+1+z}else{for(L<<=mo,q-=mo;q<=24;)L|=c[T++]<<24-q,q+=8;E=L>>>32-go,L<<=go,q-=go}const U=E>>>1^-(E&1);l[A]=N+U,r[A]=Math.min(255,Math.abs(U));let X=0;F++===w&&(X=p.zig(),w=h.done?-1:w+1+h.varint()),f[C*n+B]=(l[A]*100+X)/1e3}}const D=g.map((C,O)=>C<=v[O]),j=C=>{for(let O=0;;O++){if(C-O>=0&&D[C-O])return C-O;if(C+O<i&&D[C+O])return C+O}};for(let C=0;C<i;C++){const O=j(C);O!==C?f.copyWithin(C*n,O*n,O*n+n):(f.fill(f[C*n+g[C]],C*n,C*n+g[C]),f.fill(f[C*n+v[C]],C*n+v[C]+1,C*n+n))}return f}function lr(e,t){const a=Int32Array.from(e.flatMap(n=>[n,n+1,n+t,n+t+1])).sort(),o=[];for(const n of a)n!==o.at(-1)&&o.push(n);return o}function cr(e,t){const{cols:a,rows:o}=e,n=new ae(t[0]),i=new ae(t[1]),s=new ae(t[2]),d=new Uint8Array(a*o),c=new Uint8Array(a*o),l=new Uint16Array(a*o),r=[];let f=-1;for(;!n.done;)f+=1+n.varint(),d[f]=1,r.push(f);let h=0;for(const F of lr(r,a)){const w=i.varint();c[F]=w,w&&(l[F]=h=h+s.zig())}const[p,u,m,x,b,k,g,v,y]=t.slice(3).map(F=>new ae(F)),M=[];for(let F=p.varint();F>0;F--){const w=p.varint(),T=p.zig()/1e3,L=Object.assign(new Array(w),{weirs:[]});let q=0,D=0,j=0,C=0,O=0,B=0,A=0,P=0,V=0,R=0;for(let S=p.varint();S>0;S--){const _=R+p.varint(),$=p.varint();R=_+$;for(let H=_;H<R;H++){q+=u.zig(),D+=m.zig(),j+=x.zig(),C+=b.zig(),O+=k.zig();const N=g.varint(),I=[void 0,void 0];N&1&&(B+=v.zig(),A+=y.zig(),I[0]=[B/1e3,A/1e3]),N&2&&(P+=v.zig(),V+=y.zig(),I[1]=[P/1e3,V/1e3]),L[H]={x:q/1e3,z:D/1e3,y:j/1e3,half:C/1e3,along:O/1e3,walls:I}}}L[w-1]||(L[w-1]={x:0,z:0,y:0,half:0,along:T}),M.push(L)}return{banks:d,owner:c,index:l,channels:M}}function dr(e,t){const a=new Float32Array(e.cols*e.rows),o=new ae(t[0]),n=new ae(t[1]);let i=-1,s=0;for(;!o.done;)i+=1+o.varint(),s+=n.zig(),a[i]=s/1e3;return a}function fr(e,t){const{grid:a}=e,o=sr(a,e.weights,e.rice,t[0]),n={...a,heights:o,waterAbove:dr(a,t[2]),...cr(a,t[1])},i=a.x+(a.cols-1)*a.step,s=a.z+(a.rows-1)*a.step,d=si(n,(l,r)=>d.ground(te(l,a.x,i),te(r,a.z,s)),(l,r)=>l>=a.x&&l<=i&&r>=a.z&&r<=s),c=Gi(Hi(d.ground)).floor;return{lattice:n,survey:d,ground:c,floor:((l,r)=>Math.max(c(l,r),d.floor(l,r)))}}function xa(e,t,a){const o=new ae(e[0]),n=new ae(e[1]),i=new ae(e[6]),s=$e.of(e[2],e[3],i),d=$e.of(e[4],e[5],i),c=new Int32Array(t+1);let l=new Int32Array(1024),r=new Int32Array(1024),f=0,h=0,p=0,u=0;for(let m=0;m<t;m++){const x=o.varint();if(c[m]=f,f+x>l.length){const b=new Int32Array(Math.max(l.length*2,f+x)),k=new Int32Array(b.length);b.set(l),k.set(r),l=b,r=k}for(let b=0;b<x;b++,f++){const k=n.varint();if(k){l[f]=l[f-k],r[f]=r[f-k];continue}const g=b===0?s:d,v=g.next(),y=g.next();b===0?(l[f]=h+v,r[f]=p+y):a&&b===3?(l[f]=l[f-3]+l[f-1]-l[f-2]+v,r[f]=r[f-3]+r[f-1]-r[f-2]+y):a&&b<3&&c[m]-u>b?(l[f]=l[f-1]+l[u+b]-l[u+b-1]+v,r[f]=r[f-1]+r[u+b]-r[u+b-1]+y):(l[f]=l[f-1]+v,r[f]=r[f-1]+y)}u=c[m],h=l[u],p=r[u]}return c[t]=f,{start:c,xs:l.subarray(0,f),zs:r.subarray(0,f)}}function hr({x:e,z:t,r:a,cols:o,rows:n,nearest:i,heights:s},d,c){const l=te((d-e)/a,0,o-1),r=te((c-t)/a,0,n-1);if(i){const b=s[Math.round(r)*o+Math.round(l)];return b===b?b:-1/0}const f=Math.min(Math.floor(l),o-2),h=Math.min(Math.floor(r),n-2),p=h*o+f,u=l-f,m=r-h,x=u+m<=1?s[p]*(1-u-m)+s[p+1]*u+s[p+o]*m:s[p+o+1]*(u+m-1)+s[p+1]*(1-m)+s[p+o]*(1-u);return x===x?x:-1/0}function pr(e,t){const a=t-1&7,o=t-1>>3===1,n=2**a/32,i=e[0]/100,s=e[1]/100;return{x:i,z:s,r:n,nearest:o,cols:Math.ceil((e[2]/100-i)/n)+1,rows:Math.ceil((e[3]/100-s)/n)+1}}function ur(e,t){const a=Je.map(A=>e.counts[A]),o=a.reduce((A,P)=>A+P,0),n=new Float64Array(o),i=new Uint8Array(o),s=new Float64Array(4*o),d=new Int32Array(o+1),c=new Uint8Array(o),l=Je.map((A,P)=>xa(t[P],a[P],tr[P])),r=xa(t[Je.length],e.counts.holes,!1),f=l.reduce((A,P)=>A+P.xs.length,0),h=new Float64Array(f+r.xs.length),p=new Float64Array(h.length);for(let A=0;A<r.xs.length;A++)h[f+A]=r.xs[A]/100,p[f+A]=r.zs[A]/100;const u=new Map;let m=0,x=0,b=0;Je.forEach((A,P)=>{const{xs:V,zs:R,start:S}=l[P],_=t[P],$=$e.of(_[7],_[8],new ae(_[9])),H=new ae(_[10]),N=new ae(_[11]);let I=0;for(let E=0;E<a[P];E++,m++){d[m]=x;let U=V[S[E]],X=R[S[E]],z=U,K=X;for(let Z=S[E];Z<S[E+1];Z++,x++){const ee=V[Z],G=R[Z];h[x]=ee/100,p[x]=G/100,ee<U?U=ee:ee>z&&(z=ee),G<X?X=G:G>K&&(K=G)}s[4*m]=U/100,s[4*m+1]=X/100,s[4*m+2]=z/100,s[4*m+3]=K/100,ma[P]&5&&(n[m]=(I+=$.next())/100),i[m]=ma[P];for(let Z=H.varint();Z>0;Z--,b++){const ee=u.get(m)??[];ee.push([f+r.start[b],f+r.start[b+1]]),u.set(m,ee)}P===2&&(c[m]=N.varint())}}),d[o]=x;let k;const g=()=>{const A=new Array(o),P=t[Je.length+1][0],V=new ae(t[Je.length+1][1]);let R=0;for(let S=0;S<o;S++){if(!c[S])continue;const _=pr([0,1,2,3].map(U=>Math.round(s[4*S+U]*100)),c[S]),{cols:$,rows:H}=_,N=new Float32Array($*H),I=new Int32Array(N.length),E=n[S];for(let U=0,X=0;U<H;U++)for(let z=0;z<$;z++,X++){let K=P[R++];K===255&&(K=V.varint()),I[X]=(z>0&&U>0?I[X-1]+I[X-$]-I[X-$-1]:z>0?I[X-1]:U>0?I[X-$]:0)+(K>>>1^-(K&1)),N[X]=I[X]===nr?NaN:E-I[X]/100}A[S]={..._,heights:N}}return k=A},{x:v,z:y,cols:M,rows:F,step:w}=e.grid,T=Yo[0],L=Math.ceil((M-1)*w/T)+1,q=Math.ceil((F-1)*w/T)+1,D=new Int32Array(L*q+1),j=A=>{for(let P=0;P<o;P++){const V=Math.max(0,Math.floor((s[4*P]-1.3-v)/T)),R=Math.min(L-1,Math.floor((s[4*P+2]+1.3-v)/T)),S=Math.max(0,Math.floor((s[4*P+1]-1.3-y)/T)),_=Math.min(q-1,Math.floor((s[4*P+3]+1.3-y)/T));for(let $=S;$<=_;$++)for(let H=V;H<=R;H++)A(P,$*L+H)}};j((A,P)=>D[P+1]++);for(let A=0;A<L*q;A++)D[A+1]+=D[A];const C=new Int32Array(D[L*q]),O=D.slice(0,L*q);j((A,P)=>{C[O[P]++]=A});function B(A,P,V,R,S){let _=!1;for(let $=A,H=P-1;$<P;H=$++){const N=h[H],I=p[H],E=h[$],U=p[$];I>R!=U>R&&V<(E-N)*(R-I)/(U-I)+N&&(_=!_);const X=E-N,z=U-I,K=te(((V-N)*X+(R-I)*z)/(X*X+z*z||1));if((V-N-K*X)**2+(R-I-K*z)**2<S**2)return S>0}return _}return(A,P,V,R,S=!1)=>{const _=Math.floor((A-v)/T),$=Math.floor((P-y)/T);if(_<0||$<0||_>=L||$>=q)return-1/0;const H=S?k??g():void 0;let N=-1/0;for(let I=D[$*L+_];I<D[$*L+_+1];I++){const E=C[I];if(!(i[E]&V)||A<s[4*E]-R||A>s[4*E+2]+R||P<s[4*E+1]-R||P>s[4*E+3]+R)continue;const U=H?.[E],X=U?hr(U,A,P):n[E];X>N&&B(d[E],d[E+1],A,P,R)&&!u.get(E)?.some(([z,K])=>B(z,K,A,P,-R))&&(N=X)}return N}}function vr(e,t){const a=e.counts.trunks,o=new Float64Array(a),n=new Float64Array(a),i=new Float64Array(a),s=new ae(t[2]),d=$e.of(t[0],t[1],s),c=$e.of(t[3],t[4],s),l=new ae(t[5]),r=new ae(t[6]),f=new ae(t[7]);let h=0,p=0,u=0,m=r.done?-1:r.varint();for(let D=0;D<a;D++){h+=d.next(),p+=c.next(),u+=l.zig();let j=0,C=0;D===m&&(j=f.zig(),C=f.zig(),m=r.done?-1:m+1+r.varint()),o[D]=(h*10+j)/100,n[D]=(p*10+C)/100,i[D]=u/2}const{x,z:b,cols:k,rows:g,step:v}=e.grid,y=Yo[1],M=Math.ceil((k-1)*v/y)+1,F=Math.ceil((g-1)*v/y)+1,w=new Int32Array(M*F+1),T=new Int32Array(a);for(let D=0;D<a;D++)T[D]=Math.floor((n[D]-b)/y)*M+Math.floor((o[D]-x)/y),w[T[D]+1]++;for(let D=0;D<M*F;D++)w[D+1]+=w[D];const L=new Int32Array(a),q=w.slice(0,M*F);for(let D=0;D<a;D++)L[q[T[D]]++]=D;return(D,j)=>{const C=Math.floor((D-x)/y),O=Math.floor((j-b)/y);for(let B=Math.max(0,O-1);B<=Math.min(F-1,O+1);B++)for(let A=Math.max(0,C-1);A<=Math.min(M-1,C+1);A++)for(let P=w[B*M+A];P<w[B*M+A+1];P++){const V=L[P];if((D-o[V])**2+(j-n[V])**2<(.29+.024*i[V])**2)return!0}return!1}}function mr(e,t,a){const o=e.counts.sections,{x:n,z:i,cols:s,rows:d,step:c}=e.grid,l=To(t,e.grid),r=new ae(a[0]),f=new ae(a[3]),h=new ae(a[8]),p=$e.of(a[1],a[2],f),u=$e.of(a[4],a[5],f),m=$e.of(a[6],a[7],h),x=$e.of(a[9],a[10],h),b=[new ae(a[11]),new ae(a[12]),new ae(a[13])],k=new Float64Array(2*o),g=new Float64Array(2*o),v=new Float64Array(2*o),y=new Float64Array(3*o),M=new Uint8Array(o);let F=0,w=0,T=0,L=0,q=0;for(;q<o;)for(let R=r.varint(),S=0;S<R;S++,q++){F+=p.next(),w+=u.next(),T+=m.next(),L+=x.next(),M[q]=S>0?1:0;const _=F/100,$=w/100,H=(F+T)/100,N=(w+L)/100,I=Math.min(ir/Math.hypot(H-_,N-$),.5),E=ze(_,H,I),U=ze($,N,I);k[2*q]=_,k[2*q+1]=$,g[2*q]=E,g[2*q+1]=U,v[2*q]=H,v[2*q+1]=N,y[3*q]=l(_,$)+b[0].zig()/100,y[3*q+1]=l(E,U)+b[1].zig()/100,y[3*q+2]=l(H,N)+b[2].zig()/100}const D=Yo[2],j=Math.ceil((s-1)*c/D)+1,C=Math.ceil((d-1)*c/D)+1,O=new Int32Array(j*C+1),B=R=>{for(let S=1;S<o;S++){if(!M[S])continue;const _=Math.floor((Math.min(k[2*S-2],g[2*S-2],v[2*S-2],k[2*S],g[2*S],v[2*S])-n)/D),$=Math.floor((Math.max(k[2*S-2],g[2*S-2],v[2*S-2],k[2*S],g[2*S],v[2*S])-n)/D),H=Math.floor((Math.min(k[2*S-1],g[2*S-1],v[2*S-1],k[2*S+1],g[2*S+1],v[2*S+1])-i)/D),N=Math.floor((Math.max(k[2*S-1],g[2*S-1],v[2*S-1],k[2*S+1],g[2*S+1],v[2*S+1])-i)/D);for(let I=H;I<=N;I++)for(let E=_;E<=$;E++)R(S,I*j+E)}};B((R,S)=>O[S+1]++);for(let R=0;R<j*C;R++)O[R+1]+=O[R];const A=new Int32Array(O[j*C]),P=O.slice(0,j*C);B((R,S)=>{A[P[S]++]=R});const V=(R,S,_,$,H,N,I,E,U,X,z)=>{const K=(E-z)*(_-U)+(U-N)*(H-z);if(!K)return-1/0;const Z=((E-z)*(R-U)+(U-N)*(S-z))/K,ee=((z-H)*(R-U)+(_-U)*(S-z))/K;return Z>=-1e-6&&ee>=-1e-6&&Z+ee<=1+1e-6?Z*$+ee*I+(1-Z-ee)*X:-1/0};return(R,S)=>{const _=Math.floor((R-n)/D),$=Math.floor((S-i)/D);if(_<0||$<0||_>=j||$>=C)return-1/0;let H=-1/0;for(let N=O[$*j+_];N<O[$*j+_+1];N++){const I=A[N],E=I-1;H=Math.max(H,V(R,S,k[2*E],y[3*E],k[2*E+1],g[2*E],y[3*E+1],g[2*E+1],k[2*I],y[3*I],k[2*I+1]),V(R,S,k[2*I],y[3*I],k[2*I+1],g[2*E],y[3*E+1],g[2*E+1],g[2*I],y[3*I+1],g[2*I+1]),V(R,S,g[2*E],y[3*E+1],g[2*E+1],v[2*E],y[3*E+2],v[2*E+1],g[2*I],y[3*I+1],g[2*I+1]),V(R,S,g[2*I],y[3*I+1],g[2*I+1],v[2*E],y[3*E+2],v[2*E+1],v[2*I],y[3*I+2],v[2*I+1]))}return H}}function gr(e){const t=new ae(e[0]),a=[];for(let o=t.varint();o>0;o--){const n=[];let i=0,s=0;for(let k=t.varint();k>0;k--)i+=t.zig(),s+=t.zig(),n.push([i/100,s/100]);const[d,c,l,r,f,h,p]=Array.from({length:7},()=>t.zig()/100),u=[];let m=0,x=0;for(let k=t.varint();k>0;k--)m+=t.zig(),x+=t.zig(),u.push([m/1e3,x/1e3]);let b=0;for(let k=1;k<n.length;k++)b+=Math.hypot(n[k][0]-n[k-1][0],n[k][1]-n[k-1][1]);a.push({axis:n,w:d,length:b,start:c,end:l,ya:r,yb:f,ha:h,hb:p,profile:Ki(u)})}return a}const xr=e=>{let t;return()=>t??=e()};function wr(e){const[t,...a]=ga(e),o=JSON.parse(new TextDecoder().decode(t));if(o.version!==Ji)throw new Error("Collisioni scritte in un altro formato: "+o.version);const n=a.map(ga),i=h=>n[er.indexOf(h)],{ground:s,floor:d,lattice:c}=fr(o,[i("terrain"),i("riverbed"),i("water")]),l=ur(o,[...Je.map(i),i("holes"),i("rasters")]),r=xr(()=>({trunk:vr(o,i("trunks")),sidewalk:mr(o,c.heights,i("pavements")),deck:Qi(gr(i("decks")))}));return{ground:s,floor:d,obstacle:(h,p)=>l(h,p,1,1.3),footway:Zi({inside:(h,p)=>o.area.some(([u,m,x,b])=>Math.min(x/2-Math.abs(h-u),b/2-Math.abs(p-m))>=0),blocked:(h,p)=>l(h,p,2,.45),deck:(h,p)=>r().deck(h,p),floor:d,ground:s,banks:(h,p)=>l(h,p,8,.35),trunk:(h,p)=>r().trunk(h,p),steps:(h,p)=>l(h,p,4,rr,!0),sidewalk:(h,p)=>r().sidewalk(h,p)})}}const yr={step:4,coarse:2,low:1.5,high:10,base:150,levels:31,west:fe.x-fe.width/2,north:fe.z-fe.depth/2,columns:Math.ceil(fe.width/4),rows:Math.ceil(fe.depth/4)},{step:br,coarse:Xo,low:wa,high:Nt,base:kr,levels:ya,west:zr,north:Mr,columns:Dt,rows:so}=yr,Jt=Math.ceil(Dt/Xo)+1,Qo=Math.ceil(so/Xo)+1;function Sr(e,t,a){const o=e+t-a,n=Math.abs(o-e),i=Math.abs(o-t),s=Math.abs(o-a);return n<=i&&n<=s?e:i<=s?t:a}function ba(e,t,a,o){const n=new Uint8Array(a);for(let i=0;i<a;i++){const s=i%o;n[i]=e[t+i]+Sr(s?n[i-1]:0,i>=o?n[i-o]:0,s&&i>=o?n[i-o-1]:0)}return n}function Cr(e){const t=Dt*so,a=Jt*Qo,[o,n]=[2*t,2*t+a].map(i=>ba(e,i,a,Jt));return{shares:[0,t].map(i=>ba(e,i,t,Dt)),ground:Uint16Array.from(o,(i,s)=>i+256*n[s])}}function _o(e,t,a,o,n){const i=new ro(e,t,a,o,n);return i.magFilter=i.minFilter=Ba,i.unpackAlignment=1,i.needsUpdate=!0,i}const eo=le("cielo-forza");eo.value=0;let ka;function Ar(){le("cielo-visto").value=le("cielo-suolo").value=_o(new Uint8Array(4),1,1,Ho,Vo);const e=No;if(!e.aomap_pars_fragment.includes("skySeen")){e.aomap_pars_fragment+=`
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
    vec2 cell=(at.xz-vec2(${zr}.,${Mr}.))/${br}.;
    vec2 seen=texture2D(skySeen,cell/vec2(${Dt}.,${so}.)).rg;
    #ifdef ON_GROUND
    float up=0.;
    #else
    float up=at.y-${kr}.-texture2D(skyGround,(cell/${Xo}.+.5)/vec2(${Jt}.,${Qo}.)).r;
    #endif
    float sky=up<${Nt}.?mix(seen.r,seen.g,clamp((up-${wa})/${Nt-wa},0.,1.)):mix(seen.g,1.,smoothstep(${Nt}.,${3*Nt}.,up));
    // What the sky does not light is lit by the walls and the ground in front, which are darker and warmer.
    reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.43,.405,.375),vec3(1.),sky*sky*(3.-2.*sky)),skyStrength);
  }
  #endif
  `;for(const t of["lambert","phong"])Object.assign(Dn[t].uniforms,{skySeen:le("cielo-visto"),skyGround:le("cielo-suolo"),skyStrength:eo})}}function qr(e){const{shares:[t,a],ground:o}=Cr(e),n=new Uint8Array(2*t.length);for(let i=0;i<t.length;i++)n[2*i]=t[i]*255/ya,n[2*i+1]=a[i]*255/ya;return{both:n,ground:o}}function Tr({both:e,ground:t}){const a=Uint16Array.from({length:t.reduce((o,n)=>Math.max(o,n),0)+1},(o,n)=>In.toHalfFloat(n/2));le("cielo-visto").value=_o(e,Dt,so,Wn,Vo),le("cielo-suolo").value=_o(t.map(o=>a[o]),Jt,Qo,Bo,Ha)}function za(e,t=!1){eo.value!==1&&(ka??=e,eo.value=t?1:Math.min(1,(e-ka)/1e3))}const Lo={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};let Pr;async function _r(){if(typeof createImageBitmap!="function")return!1;try{const e=new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),t=document.createElement("canvas");t.width=1,t.height=2,t.getContext("2d").putImageData(e,0,0);const a=await new Promise(i=>t.toBlob(i)),o=await createImageBitmap(a,Lo),n=t.getContext("2d");return n.clearRect(0,0,1,2),n.drawImage(o,0,0),o.close(),n.getImageData(0,0,1,1).data[2]===255}catch{return!1}}async function Lr(e,t){if(!await(Pr??=_r()))return new Rn().loadAsync(e);const a=await fetch(e);if(!a.ok)throw new Error("Dati mancanti · "+e);let o=await createImageBitmap(await a.blob(),Lo);if(t){const i=await createImageBitmap(o,{...Lo,imageOrientation:"from-image",resizeWidth:o.width+1>>1,resizeHeight:o.height+1>>1,resizeQuality:"high"});o.close(),o=i}const n=new Ua(o);return n.flipY=!1,n.needsUpdate=!0,n}async function Zo(e,t,a=!1){t.itemStart(e);try{return await Lr(e,a)}finally{t.itemEnd(e)}}function Fr(e,t){let a;return Promise.race([t,new Promise((o,n)=>{a=setTimeout(n,e,new Error("Trascodifica senza risposta"))})]).finally(()=>clearTimeout(a))}async function Dr(e,t,a=3){try{if(typeof WebAssembly!="object")throw new Error("WebAssembly non disponibile");const{KTX2Loader:o}=await $a(async()=>{const{KTX2Loader:l}=await import("./KTX2Loader-DdhWgoVP.js");return{KTX2Loader:l}},__vite__mapDeps([0,1]),import.meta.url),n=new o(t).setTranscoderPath("./basis/").setWorkerLimit(a).detectSupport(e),{astcHDRSupported:i,...s}=n.workerConfig;if(!Object.values(s).some(Boolean))throw new Error("Nessun formato di texture compressa supportato");const d=n.init();return d.catch(()=>{}),{loader:n,decode:async l=>(await d,new Promise((r,f)=>n.parse(l,r,f)))}}catch(o){console.warn("Texture compresse non disponibili · "+(o instanceof Error?o.message:o))}}function Ma(e,t,a){const o="./data/";let n=a?Dr(e,t):void 0;async function i(s,d){const c=o+"telefono/"+s+".ktx2";t.itemStart(c);let l;try{const r=await fetch(c);if(!r.ok)throw new Error("Dati mancanti · "+c);l=await r.arrayBuffer()}finally{t.itemEnd(c)}return Fr(2e4,d.decode(l))}return{async load(s,d=!0){const c=await n;if(c)try{return await i(s,c)}catch(l){console.warn("Uso l’immagine WebP al posto della texture compressa · "+s+" · "+(l instanceof Error?l.message:l))}return Zo(o+s+".webp",t,a&&d)},dispose(){n?.then(s=>s?.loader.dispose()),n=void 0}}}function rn(){const{scheduler:e}=globalThis;return e?.yield?e.yield():new Promise(t=>{const{port1:a,port2:o}=new MessageChannel;a.onmessage=()=>{a.close(),t()},o.postMessage(null)})}async function Sa(e,t){for(const a of t)e.initTexture(a),a.image.close?.(),a.isCompressedTexture&&(a.mipmaps=[]),await rn()}const Ir=65535,Wr=32;function Rr(){const e=No;e.color_vertex.includes("color.rgb")||(e.color_vertex=e.color_vertex.replace("vColor *= color;",`vColor *= color;
 vColor.rgb *= color.rgb;`),e.morphtarget_pars_vertex+=`
#define COMPACT_POSITIONS
attribute vec2 fine;
`,e.begin_vertex=e.begin_vertex.replace("vec3 transformed = vec3( position );",`vec3 transformed = vec3( position );
    #ifdef COMPACT_POSITIONS
      uint bits = uint( fine.y * 65535. + .5 );
      transformed += vec3( float( bits & 31u ), float( ( bits >> 5u ) & 31u ), float( ( bits >> 10u ) & 31u ) ) / ${Wr*Ir}.;
    #endif`))}const Er=fe.x-fe.width/2,$r=fe.z-fe.depth/2,Ca=Math.ceil(fe.width/8)*8,Ur=Math.ceil(fe.depth),jr=e=>(t,a)=>{const o=Math.floor(t-Er),n=Math.floor(a-$r);return o>=0&&n>=0&&o<Ca&&n<Ur&&(e[n*Ca+o>>3]>>(o&7)&1)===1},gt={from:8,to:18,step:.25,start:9},sn="2026-04-22",Vt=39.292*We,Or=16.26,Nr=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour:"2-digit",hourCycle:"h23"});function Vr(e){const t=Math.round(e*60);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function Br(e){const[,t,a="0"]=e.get("ora")?.match(/^(\d{1,2})(?::([0-5]\d))?$/)??[],o=e.get("giorno")??"";return{hour:t===void 0?gt.start:te(Number(t)+Number(a)/60,gt.from,gt.to),day:/^\d{4}-\d{2}-\d{2}$/.test(o)&&Number.isFinite(Date.parse(o))?o:sn}}function Hr(e,t=sn){const a=Date.parse(t),o=Number(Nr.format(a+12*36e5))-12,n=(a+(e-o)*36e5-Date.UTC(2e3,0,1,12))/864e5,i=(357.529+.98560028*n)*We,s=(280.459+.98564736*n+1.915*Math.sin(i)+.02*Math.sin(2*i))*We,d=23.436*We,c=Math.atan2(Math.cos(d)*Math.sin(s),Math.cos(s)),l=Math.asin(Math.sin(d)*Math.sin(s)),r=(280.46062+360.98564737*n+Or)*We-c,f=Math.asin(Math.sin(Vt)*Math.sin(l)+Math.cos(Vt)*Math.cos(l)*Math.cos(r)),h=Math.atan2(-Math.sin(r),Math.tan(l)*Math.cos(Vt)-Math.sin(Vt)*Math.cos(r));return{altitude:Math.max(f,8*We),bearing:(h+2*Math.PI)%(2*Math.PI)}}const Ze=new ie,Gr=[.1,.16,.28],Kr=1.41;function Yr(){const e=No,t="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )";if(!e.lights_fragment_begin.includes(t))throw new Error("Ombre · versione di Three.js diversa da quella attesa");e.lights_fragment_begin=e.lights_fragment_begin.replace("directLight.color *= ( directLight.visible && receiveShadow ) ? "+t+" : 1.0;",`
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
    #endif`)}function Xr(e,t,a,o,n){const i=new ia(16772046),s=i.color.toArray(),d=new On(13623541,12364695);i.castShadow=!0;const c=t?1536:4096;i.shadow.mapSize.set(c,c),i.shadow.normalBias=t?.38:.19,i.shadow.bias=-47e-6,e.add(i,i.target,d);const l=new ia(0),r=t?.078:.055;Yr(),i.shadow.autoUpdate=l.shadow.autoUpdate=!1,l.castShadow=!0,l.shadow.mapSize.setScalar(t?1024:2048),l.shadow.normalBias=.8*r,l.shadow.bias=-9e-5,e.add(l,l.target);const f=new Ao(1/0,0,0,1);function h({x:w,y:T,z:L},q,D){if(t&&q>4)return f.x=1/0,l.shadow.matrix.makeTranslation(9,9,9),!1;const j=t?40:Math.min(170,56+.9*Math.max(0,q-2)),C=T-q;if(!D&&Math.hypot(w-f.x,C-f.y,L-f.z)<.22*f.w&&Math.abs(j/f.w-1)<.25)return!1;f.set(w,C,L,j),l.target.position.set(w,C+4,L),l.position.copy(l.target.position).addScaledVector(Ze,400),Object.assign(l.shadow.camera,{near:40,far:760,left:-j,right:j,top:j,bottom:-j}),l.shadow.camera.updateProjectionMatrix();for(const O of[l,l.target])O.updateMatrixWorld();return l.shadow.updateMatrices(l),l.shadow.needsUpdate=!0}const p=[xt,vt,wt],u=t?350:120;let m=1/0,x=1/0,b=!1,k=-1/0;function g(w,T,L,q,D){const j=p.filter(E=>Oe(E,w,T)).at(-1),C=j?.x??Math.round(w/500)*500,O=j?.z??Math.round(T/500)*500;if(C===m&&O===x&&!(b&&q-k>u))return;m=C,x=O,b=!1,k=q;const{x:B,y:A,z:P}=Ze,V=Math.hypot(B,P),R=t?635:685,S=(j?.width??1e3)/2,_=(j?.depth??1e3)/2,$=Math.max(R,(S*Math.abs(P)+_*Math.abs(B))/V+40),H=Math.max(R,(S*Math.abs(B)+_*Math.abs(P))/V+40),N=H*A+(j===vt?50:115)*V,I=Math.max(1100,H*1.35);i.target.position.set(C,j===vt?233:276,O),i.position.copy(i.target.position).addScaledVector(Ze,I),i.target.updateMatrixWorld(),Object.assign(i.shadow.camera,{near:40,far:I*2,left:-$,right:$,top:N,bottom:-N}),i.shadow.camera.updateProjectionMatrix(),i.updateMatrixWorld(),i.shadow.updateMatrices(i),D?.shine(i.shadow.getFrustum()),L.needsUpdate=!0}a.wrapS=Ka,a.colorSpace=Ct;const v={value:0},y=Math.PI*110/180,M=new yt(new Nn(9400,48,31,0,2*Math.PI,0,y),new Ya({side:Vn,depthWrite:!1,uniforms:{clouds:{value:a},offset:v,sun:{value:Ze}},vertexShader:`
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
      }`}));M.renderOrder=-5,M.frustumCulled=!1,e.add(M);function F(w){const{altitude:T,bearing:L}=Hr(w,n);Ze.set(Math.sin(L)*Math.cos(T),Math.sin(T),-Math.cos(L)*Math.cos(T)),v.value=.59509+.5-Math.atan2(Ze.z,Ze.x)/(2*Math.PI);const q=1/Math.sin(T)-Kr;i.color.setRGB(...Gr.map((j,C)=>s[C]*Math.exp(-j*q)));const D=(.714/Math.sin(T))**.3;i.intensity=4.3*D,d.intensity=2.2*D,b=!0}return F(o),{sky:M,light:g,setTime:F,shade:{wide:i.shadow,close:l.shadow,follow:h}}}const ln=`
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
`,cn=`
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
`,Qr=`
  ${ln}
  ${cn}
  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec3 p=pointAt(uv);
    float ao=length(p)<1200.?occlusion(uv,p):1.;
    gl_FragColor=vec4(ao,0.,0.,1.);
  }
`,Zr=`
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
`,Jr=`
  ${ln}
  #ifdef FILTER_AO
    ${Zr}
  #else
    ${cn}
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
`;function es(e,t,a,o){const n=!a&&e.extensions.has("EXT_color_buffer_float"),i=e.getContext(),s=i.getInternalformatParameter(i.RENDERBUFFER,n?i.RGBA16F:i.SRGB8_ALPHA8,i.SAMPLES),d=new na(1,1,{type:n?Ha:Vo,colorSpace:n?$n:Ct,depthTexture:new En(1,1),samples:a?0:Math.max(0,...s.filter(v=>v<=4))}),c=new St,l=new St,r=new St(t.near,t.far),f={depths:{value:d.depthTexture},clip:{value:r},pixel:{value:c},inverseLens:{value:l}},h=new Un(2,2);function p(v,y,M={}){const F=new yt(h,new Ya({depthWrite:!1,depthTest:!1,uniforms:{...f,...M},defines:y,fragmentShader:v,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return F.frustumCulled=!1,F}const u=a?{target:new na(1,1,{format:Bo,depthBuffer:!1}),quad:p(Qr,{TAPS:6})}:null,m=p(Jr,u?{FILTER_AO:1}:{TAPS:24,REFLECTIONS:1},{frame:{value:d.texture},mask:{value:u?.target.texture},viewToWorld:{value:t.matrixWorld},sun:{value:Ze},seconds:o}),x=new jn,b=new Ga(1,1,.01,.02);e.info.autoReset=!1;const k=(v,y,{wide:M,close:F,follow:w},T)=>{e.getDrawingBufferSize(c),d.setSize(c.x,c.y),u?.target.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const L=t.projectionMatrix.elements;r.set(t.near,t.far),l.set(1/L[0],1/L[5]),e.info.reset(),e.setRenderTarget(d);const q=e.shadowMap.needsUpdate;b.position.copy(t.position),q&&(M.needsUpdate=!0,y.cast(M.getFrustum()),e.render(v,b)),w(t.position,T,q)&&(e.shadowMap.needsUpdate=!0,y.cast(F.getFrustum(),!0),e.render(v,b)),y.seen(t.position),e.render(v,t),u&&(e.setRenderTarget(u.target),e.render(u.quad,x)),e.setRenderTarget(null),e.render(m,x)};async function g(v,y){e.setRenderTarget(d);const M=[e.compileAsync(v,t,y),e.compileAsync(y,t)];u&&(e.setRenderTarget(u.target),M.push(e.compileAsync(u.quad,x))),e.setRenderTarget(null),await Promise.all([...M,e.compileAsync(m,x)])}return Object.assign(k,{compile:g})}const ts=[[-78,-203.5],[-45,-194.5],[-32.6,-191.1],[-26.2,-188.7],[-9,-175],[4,-163],[17.1,-151.9],[23.4,-143.8],[29,-136.9],[41.7,-117.2],[53.7,-95.2],[64.4,-72.9],[72.5,-55.1],[75.5,-42.4],[75.6,-36.5],[71.1,-13.7],[65.8,11.3],[65.6,20],[67.6,29.5],[70.8,35],[73.6,40],[77.6,46.4],[81.6,50.8],[86.6,56.6],[94.6,64.6],[99.8,68.8],[148.5,104.1],[167.3,122.1],[179.8,146.7],[189.7,164],[220,204],[252,247],[283.8,288.3]],os=[[32.9,-282.7],[26.7,-281.3],[24.3,-277.3],[19.6,-272],[8.7,-262.1],[-4,-254.4],[-17.1,-244.6],[-34,-235],[-38.3,-232.5],[-47,-227.5],[-64.4,-217.1],[-73.2,-213],[-78,-209]],Ve=[...os,...ts,[284,301],[281,309],[274,318]],Ye=[0];for(let e=1;e<Ve.length;e++)Ye.push(Ye[e-1]+Jn(Ve[e-1],Ve[e]));const Ne=Ye.at(-1);function xo(e){e=te(e,0,Ne);let t=1;for(;Ye[t]<e;)t++;const a=(e-Ye[t-1])/(Ye[t]-Ye[t-1]),o=Ve[t-1],n=Ve[t];return[ze(o[0],n[0],a),ze(o[1],n[1],a)]}function It(e){const[t,a]=xo(e),o=xo(e-4),n=xo(e+4),i=Math.atan2(n[0]-o[0],o[1]-n[1])/We,s=Ft(1-Math.hypot(t-80,a-48)/23),d=Ft((e-Ne+26)/26),c=l=>(l-i+540)%360-180;return{x:t,z:a,heading:i+s*c(111)+d*c(210),pitch:4+s*12+d*15}}function to(e,t){let a=1/0,o=0;for(let n=1;n<Ve.length;n++){const[i,s]=Ve[n-1],d=Ve[n][0]-i,c=Ve[n][1]-s,l=te(((e-i)*d+(t-s)*c)/(d*d+c*c)),r=Math.hypot(e-i-l*d,t-s-l*c);r<a&&(o=ze(Ye[n-1],Ye[n],l),a=r)}return{distance:a,along:o}}const Wt=[{id:"confluenza",name:"Confluenza",at:0},{id:"telesio",name:"Corso Telesio",at:to(-44,-194).along},{id:"duomo",name:"Piazza Duomo",at:to(77,48).along},{id:"rendano",name:"Teatro Rendano",at:Ne}],Fo=1.7;function as(e,t){const{x:a,z:o,heading:n,pitch:i}=t,s=(c,l,r)=>({x:c,z:l,heading:n,pitch:te(i,-15,25),y:r+Fo}),d=e(a,o);if(Number.isFinite(d))return s(a,o,d);for(let c=1;c<=45;c++)for(let l=0;l<8*c;l++){const r=l*Math.PI/(4*c),f=a+c*Math.sin(r),h=o-c*Math.cos(r),p=e(f,h);if(Number.isFinite(p)&&[e(f+.6,h),e(f-.6,h),e(f,h+.6),e(f,h-.6)].every(u=>Math.abs(u-p)<.34))return s(f,h,p)}}class ns{surface;guided=null;distance=0;constructor(t){this.surface=t}step(t,a,o){(a.forward||a.right||a.turn||a.tilt)&&(this.guided=null);const n=(a.boost?30:20)/3.6;if(this.guided!==null){const u=Math.min(Ne,this.guided+n*t),m=It(u),x=this.surface(m.x,m.z)+Fo;return Number.isFinite(x)&&Math.abs(x-o.y)<.5?(this.distance+=u-this.guided,this.guided=u===Ne?null:u,Object.assign(o,m,{y:x}),this.guided===null?0:n):(this.guided=null,0)}if(o.heading+=a.turn*t*87,o.pitch=te(o.pitch+a.tilt*t*64,-88,75),!a.forward&&!a.right)return 0;const i=o.heading*We,s=n*t/Math.max(1,Math.hypot(a.forward,a.right)),d=s*(a.forward*Math.sin(i)+a.right*Math.cos(i)),c=s*(-a.forward*Math.cos(i)+a.right*Math.sin(i)),l=Math.ceil(Math.hypot(d,c)/.14),{x:r,z:f}=o,h=(u,m)=>{const x=this.surface(u,m)+Fo;return!Number.isFinite(x)||Math.abs(x-o.y)>.36?!1:(o.x=u,o.z=m,o.y=x,!0)};for(let u=0;u<l;u++){const m=o.x+d/l,x=o.z+c/l;h(m,x)||(d&&h(m,o.z),c&&h(o.x,x))}const p=Math.hypot(o.x-r,o.z-f);return this.distance+=p,p/t}}const is=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),Xe=90,rs={centro:[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]],corso:[[0,-206,290,-372,337,-20],[8,-232,271,-442,338,-15],[16,-268,254,-530,338,-9],[25,-312,249,-640,338,-6],[34,-354,249,-750,339,-5],[43,-396,250,-865,340,-5],[51,-425,255,-962,343,-9],[59,-453,250,-1066,345,-6],[67,-480,251,-1166,342,-6],[75,-515,261,-1265,333,-13],[82,-560,285,-1350,285,-23],[90,-608,322,-1432,165,-21]]};function qt(e,t="centro"){const a=te(e,0,Xe),o=rs[t];let n=0;for(;n<o.length-2&&a>o[n+1][0];)n++;const i=o[Math.max(n-1,0)],s=o[n],d=o[n+1],c=o[Math.min(n+2,o.length-1)],l=d[0]-s[0],r=(a-s[0])/l,f=h=>{const p=n===0?0:l*(d[h]-i[h])/(d[0]-i[0]),u=n===o.length-2?0:l*(c[h]-s[h])/(c[0]-s[0]);return ze(s[h],d[h],r*r*(3-2*r))+p*r*(1-r)**2-u*r*r*(1-r)};return{x:f(1),y:f(2),z:f(3),heading:f(4),pitch:f(5)}}function Aa(e,t,a,o){let n=!1;for(let i=0,s=a.length-1;i<a.length;s=i++){const[d,c]=a[s],[l,r]=a[i];c>t!=r>t&&e<(l-d)*(t-c)/(r-c)+d&&(n=!n);const f=l-d,h=r-c,p=te(((e-d)*f+(t-c)*h)/(f*f+h*h||1));if((e-d-p*f)**2+(t-c-p*h)**2<o**2)return o>0}return n}function ss(e,t=1.3){const a=new Map,o=n=>Math.floor(n/32);for(const n of e){const i=n.ring.map(d=>d[0]),s=n.ring.map(d=>d[1]);for(let d=o(Math.min(...i)-t);d<=o(Math.max(...i)+t);d++)for(let c=o(Math.min(...s)-t);c<=o(Math.max(...s)+t);c++){const l=d+4096*c;a.has(l)||a.set(l,[]),a.get(l).push(n)}}return(n,i)=>{let s=-1/0;const d=a.get(o(n)+4096*o(i));if(d)for(const{ring:c,top:l,holes:r}of d){const f=typeof l=="number"?l:l(n,i);f>s&&Aa(n,i,c,t)&&!r?.some(h=>Aa(n,i,h,-t))&&(s=f)}return s}}function qa(e,t,a){const n=(e.parts??[e]).map(({x:i,z:s,width:d,depth:c})=>[[i,d/2],[s,c/2]]).filter(i=>Math.abs(a-i[1-t][0])<=i[1-t][1]).map(i=>i[t]);return[Math.min(...n.map(([i,s])=>i-s)),Math.max(...n.map(([i,s])=>i+s))]}function ls(e,t,a){return Oe(e,t,a)?[t,a]:(e.parts??[e]).map(n=>[te(t,n.x-n.width/2,n.x+n.width/2),te(a,n.z-n.depth/2,n.z+n.depth/2)]).sort((n,i)=>Math.hypot(n[0]-t,n[1]-a)-Math.hypot(i[0]-t,i[1]-a))[0]}class cs{pose=qt(0);speed=0;elapsed=null;route="centro";completed=!1;warning="";vx=0;vy=0;vz=0;airspace;walker=null;constructor(t,a,o=Ko){this.airspace={area:o,floor:t,obstacle:ss(a)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(t=0,a="centro"){this.walker=null,this.route=a,this.pose=typeof t=="number"?qt(t,a):{...t};const o=this.pose;o.y=Math.max(o.y,this.floor(o.x,o.z)+3,this.obstacle(o.x,o.z)+2),this.stop()}stop(){this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}land(t=this.pose){const a=this.airspace.footway,o=a&&as(a,t);return o?(this.stop(),this.pose=o,this.walker=new ns(a),!0):!1}look(t,a){this.elapsed=null,this.walker&&(this.walker.guided=null),this.pose.heading+=t,this.pose.pitch=te(this.pose.pitch+a,-88,75)}step(t,a){if(this.warning="",this.completed=!1,this.walker){this.speed=this.walker.step(t,a,this.pose);return}if((a.forward||a.right||a.climb||a.turn||a.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(Xe,this.elapsed+t);const f=qt(this.elapsed,this.route);f.y=Math.max(f.y,this.floor(f.x,f.z)+3,this.obstacle(f.x,f.z)+2),this.speed=Math.hypot(f.x-this.pose.x,f.z-this.pose.z,f.y-this.pose.y)/t,this.pose=f,this.elapsed>=Xe&&(this.completed=!0,this.elapsed=null);return}this.look(a.turn*t*78,a.tilt*t*57);const o=this.pose,n=o.heading*We,i=(a.boost?35:18)/Math.max(1,Math.hypot(a.forward,a.right)),s=i*(a.forward*Math.sin(n)+a.right*Math.cos(n)),d=i*(-a.forward*Math.cos(n)+a.right*Math.sin(n)),c=1-Math.exp(-t*5.6);this.vx=ze(this.vx,s,c),this.vz=ze(this.vz,d,c),this.vy=ze(this.vy,a.climb*(a.boost?21:11),c);const l=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),r=t/l;for(let f=0;f<l;f++){let h=o.x+this.vx*r,p=o.z+this.vz*r;const[u,m]=qa(this.area,0,o.z);(h<u||h>m)&&(this.warning="Limite dell’area di volo",this.vx=0,h=te(h,u,m));const x=(y,M)=>this.obstacle(y,M)+1.5<=o.y+.001;x(h,o.z)?o.x=h:(this.vx=0,this.warning="Ostacolo · Prendi quota");const[b,k]=qa(this.area,1,o.x);(p<b||p>k)&&(this.warning="Limite dell’area di volo",this.vz=0,p=te(p,b,k)),x(o.x,p)?o.z=p:(this.vz=0,this.warning="Ostacolo · Prendi quota");const g=Math.max(this.floor(o.x,o.z)+2.5,this.obstacle(o.x,o.z)+1.5),v=o.y+this.vy*r;o.y=te(v,g,550),(v<g||v>550)&&(this.vy=0,a.climb&&(this.warning=v>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function ds(e,t,a){const o=new Set,n=[{x:0,y:0},{x:0,y:0}],i="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let s;window.addEventListener("keydown",r=>{r.altKey||r.ctrlKey||r.metaKey||a()||!i.includes(r.code)||r.code==="Space"&&r.target instanceof HTMLButtonElement||r.code.startsWith("Arrow")&&r.target instanceof HTMLInputElement||(r.preventDefault(),o.add(r.code))}),window.addEventListener("keyup",r=>o.delete(r.code));const d=[...document.querySelectorAll(".stick")];function c(){o.clear(),s=void 0,d.forEach((r,f)=>{n[f].x=n[f].y=0,r.querySelector(".knob").style.transform="",delete r.dataset.active})}window.addEventListener("blur",c),d.forEach((r,f)=>{const h=r.querySelector(".knob");function p(u){if(r.dataset.active!==String(u.pointerId))return;const m=r.getBoundingClientRect(),x=m.width*.31,b=u.clientX-m.x-m.width*.5,k=u.clientY-m.y-m.height*.5,g=Math.max(x,Math.hypot(b,k));n[f].x=b/g,n[f].y=k/g,h.style.transform="translate("+b*x/g+"px,"+k*x/g+"px)"}r.onpointerdown=u=>{r.dataset.active||a()||(r.dataset.active=String(u.pointerId),r.setPointerCapture(u.pointerId),p(u))},r.onpointermove=p,r.onlostpointercapture=r.onpointercancel=r.onpointerup=u=>{r.dataset.active===String(u.pointerId)&&(delete r.dataset.active,n[f].x=n[f].y=0,h.style.transform="")}});for(const r of[e,...d])r.addEventListener("touchstart",f=>{f.cancelable&&f.preventDefault()},{passive:!1});e.onpointerdown=r=>{s||a()||r.button!==0||(e.setPointerCapture(r.pointerId),s={id:r.pointerId,x:r.clientX,y:r.clientY})},e.onpointermove=r=>{if(a()||!s||s.id!==r.pointerId)return;const f=r.pointerType==="touch"?.21:.145;t.look((r.clientX-s.x)*f,(s.y-r.clientY)*f),s.x=r.clientX,s.y=r.clientY},e.onlostpointercapture=e.onpointerup=e.onpointercancel=r=>{s?.id===r.pointerId&&(s=void 0)},e.addEventListener("wheel",r=>{a()||r.ctrlKey||(r.preventDefault(),t.look(0,-r.deltaY*.052))},{passive:!1});const l=(...r)=>Number(r.some(f=>o.has(f)));return{clear:c,read:()=>a()?is():{forward:l("KeyW")-l("KeyS")-n[0].y,right:l("KeyD")-l("KeyA")+n[0].x,climb:t.walker?0:l("KeyE","Space")-l("KeyQ","KeyC")-n[1].y,turn:l("ArrowRight")-l("ArrowLeft")+n[1].x,tilt:l("ArrowUp")-l("ArrowDown")-(t.walker?n[1].y:0),boost:!!l("ShiftLeft","ShiftRight")}}}const Bt=300,oo=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],ao=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],rt=[{name:"Piazza dei Bruzi",x:-222,z:-425,pose:{x:-205,y:262,z:-478,heading:190,pitch:-24},walk:{x:-225,z:-458,heading:170,pitch:6},label:["Piazza dei Bruzi",22,14,"left"]},{name:"Corso Mazzini",x:-333,z:-690,pose:{x:-262,y:266,z:-512,heading:338,pitch:-17},walk:{x:-310,z:-642,heading:338,pitch:6},label:["Corso Mazzini",24,12,"left"]},{name:"Piazza XI Settembre",x:-440,z:-922,pose:{x:-398,y:262,z:-850,heading:330,pitch:-22},walk:{x:-412,z:-891,heading:320,pitch:10},label:["XI Settembre",24,12,"left"]},{name:"Piazza Kennedy",x:-506,z:-1205,pose:{x:-489,y:255,z:-1172,heading:343,pitch:-19},walk:{x:-490,z:-1176,heading:331,pitch:6},label:["Piazza Kennedy",24,12,"left"]},{name:"Piazza Bilotti",x:-592,z:-1420,pose:{x:-545,y:270,z:-1350,heading:322,pitch:-22},walk:{x:-578,z:-1405,heading:330,pitch:6},label:["Piazza Bilotti",26,12,"left"]}],dn=e=>!Oe(xt,e.x,e.z)&&Oe(Ko,e.x,e.z)||Math.hypot(e.x+222,e.z+425)<66,dt=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},walk:{x:-1404,z:-2268,heading:104,pitch:4},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},walk:{x:-2122,z:-2210,heading:249,pitch:3},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},walk:{x:-2430.62,z:-2243.5,heading:78,pitch:3},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},walk:{x:-2644,z:-2128,heading:49,pitch:1},label:["Campo Scuola",0,108]}],ft=[{id:"vaglio-lise",name:"Stazione di Vaglio Lise",x:26,z:-3162,lift:16,pose:{x:-118,y:248,z:-3150,heading:52,pitch:-17},walk:{x:12,z:-3215.8,heading:91,pitch:8},label:["Vaglio Lise",0,-24]},{id:"torre-alta",name:"Torre Alta",x:-937,z:-3355,lift:20,pose:{x:-860,y:300,z:-3220,heading:325,pitch:-20},walk:{x:-900,z:-3300,heading:325,pitch:4},label:["Torre Alta",0,-24]},{id:"parco-green",name:"Parco Nicholas Green",x:-938,z:-3793,lift:6,pose:{x:-780,y:240,z:-3745,heading:321,pitch:-34},walk:{x:-808,z:-3783,heading:315,pitch:0},label:["Parco Green",0,-24]},{id:"piscina",name:"Piscina comunale",x:-1325,z:-3507,lift:8,pose:{x:-1215,y:265,z:-3425,heading:320,pitch:-34},walk:{x:-1252.6,z:-3454,heading:348,pitch:2},label:["Piscina",0,-24]}],ht=[{id:"cimitero",name:"Cimitero di Cosenza",x:1300,z:-520,lift:10,pose:{x:1390,y:420,z:-600,heading:225,pitch:-25},walk:{x:1335,z:-540,heading:260,pitch:2},label:["Cimitero",20,-24,"right"]},{id:"palasport",name:"Palasport di Casali",x:879,z:169,lift:14,pose:{x:823,y:297,z:225,heading:45,pitch:-27},walk:{x:913,z:168,heading:269,pitch:4},label:["Palasport",30,-40,"left"]},{id:"stazione-casali",name:"Stazione di Casali",x:649,z:153,lift:12,pose:{x:600,y:285,z:215,heading:38,pitch:-23},walk:{x:634,z:157.6,heading:98,pitch:3},label:["Stazione",0,60]}];function Ht(e,t=!1){if(t&&Oe(Ko,e.x,e.z)){const{along:o,distance:n}=to(e.x,e.z);if(n<18)return o<139?"Confluenza":Math.abs(o-Wt[2].at)<34?"Piazza Duomo":o>790?"Piazza XV Marzo":"Corso Telesio"}if(Oe(wt,e.x,e.z)){const o=dt.find(n=>Math.hypot(e.x-n.pose.x,e.z-n.pose.z)<45);return o?o.id==="marulla"?"Stadio Marulla":o.name:Math.hypot(e.x+2429,e.z+2239)<145?"Stadio Marulla":Math.hypot(e.x+2600,e.z+2114)<130?"Campo Scuola":e.x>-1660&&e.x<-1140&&e.z<-2e3?"Città 2000":"Via degli Stadi"}if(Oe(_t,e.x,e.z)){const o=ft.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<170);return o?o.id==="vaglio-lise"?"Vaglio Lise":o.name:e.x>-420?"Via Popilia":"Torre Alta"}if(Oe(Lt,e.x,e.z)){const o=ht.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<(n.id==="cimitero"?130:80));return o?o.name:e.z>-60?"Casali":e.z>-240?"Vallone di Rovito":e.z<-580?"SS107 Silana":e.x>790?"Cimitero di Cosenza":"Via Gravina"}if(dn(e)){const[o]=rt.filter(n=>n.name!=="Corso Mazzini").map(n=>({name:n.name,d:Math.hypot(e.x-n.x,e.z-n.z)})).sort((n,i)=>n.d-i.d);return o.d<90?o.name:Math.abs(e.x+240-.35*(e.z+450))<60&&e.z>-1380?"Corso Mazzini":"Città nuova"}const a=ao.find(o=>Math.hypot(e.x-o.x,e.z-o.z)<85);return a?a.name:Math.hypot(e.x-30,e.z+344)<175?"Confluenza":Math.hypot(e.x+77,e.z-346)<174?"Castello":Math.hypot(e.x-130,e.z-71)<125?"Piazza Duomo":Oe(xt,e.x,e.z)?"Centro storico":"Cosenza"}function fs(e){let t,a;e.then(g=>{t=g,a?.()},()=>{});const{x:o,z:n,width:i,depth:s}=it,d=o-i/2,c=n-s/2,l=new Path2D;for(const g of["centro","corso"])for(let v=0;v<=Xe;v++){const y=qt(v,g);v===0?l.moveTo(y.x,y.z):l.lineTo(y.x,y.z)}const r=new Path2D;for(const[g,v]of Ve)r.lineTo(g,v);const f=Wt.map(({at:g,name:v})=>({...It(g),label:[v,0,-28]})),h=rt.map(({walk:g,label:v})=>({...g,label:v})),p=dt.map(({walk:g,label:v})=>({...g,label:v})),u=ft.map(({walk:g,label:v})=>({...g,label:v})),m=ht.map(({walk:g,label:v})=>({...g,label:v})),x=[...f,...h,...p,...u,...m],b=[...oo,...ao,...rt,...dt,...ft,...ht],k=new Set(["Confluenza","Duomo","Castello","Corso Mazzini","Piazza Bilotti","Città 2000","Marulla","Campo Scuola","Vaglio Lise","Torre Alta","Cimitero","Stazione"]);return function g(v,y,M,F=!1){M&&!t&&(a=()=>g(v,y,M,F));const w=v.getContext("2d"),T=v.width,L=v.height,q=M?Math.min(T/(M.width+120),L/(M.depth+120)):T/(F?142:544),D=M?M.x:te(y.x,d+20,d+i-20),j=M?M.z:te(y.z+(F?6:24),c+20,c+s-20),C=M===it,O=C?1/q:M?Math.max(M.width,M.depth)/1e3:F?.28:1;if(w.save(),w.translate(T/2-D*q,L/2-j*q),w.scale(q,q),w.fillStyle="#243b41",w.fillRect(D-T/q,j-L/q,2*T/q,2*L/q),t&&w.drawImage(t,d-Bt,c-Bt,i+2*Bt,s+2*Bt),[wt,_t,Lt].includes(M)||(w.save(),w.strokeStyle=F?"#9df4c8":"#ffda65",w.lineWidth=C?1.5*O:(F?5:3.6)*O,w.lineCap="round",F||w.setLineDash([6,9]),w.stroke(F?r:l),w.restore()),M){w.lineWidth=2,w.strokeStyle="#a1b5b69a";const R=M.parts??[M],S=({x:_,z:$,width:H,depth:N},I=0)=>[_-H/2-I,$-N/2-I,H+2*I,N+2*I];for(const _ of R){const $=new Path2D;$.rect(...S(M,100));for(const H of R)H!==_&&$.rect(...S(H,2));w.save(),w.clip($,"evenodd"),w.strokeRect(...S(_)),w.restore()}}const B=M===vt?F?h:rt:M===wt?F?p:dt:M===_t?F?u:ft:M===Lt?F?m:ht:M===xt?F?f:[...oo,...ao]:F?x:b;for(const{x:R,z:S,label:[_,$,H,N]}of B)if(w.beginPath(),w.arc(R,S,(C?4.5:M?10:8)*O,0,Math.PI*2),w.fillStyle="#ffcf54",w.fill(),w.lineWidth=(C?1.5:M?4:3)*O,w.strokeStyle="#192e36",w.stroke(),M&&(!C||k.has(_))){const I=C&&N==="left",E=C?O*.45:1,U=R+(I?-$:$)*E,X=S+H*E;w.font="800 "+(C?24:38)*O+"px Manrope",w.textAlign=I?"right":N??"center",w.strokeStyle="#16252f",w.lineWidth=(C?4:8)*O,w.strokeText(_,U,X),w.fillStyle="#fff",w.fillText(_,U,X)}if(!Oe(M??it,y.x,y.z)){w.restore();return}w.translate(y.x,y.z),w.scale(O,O),w.rotate(y.heading*We);const A=w.createRadialGradient(0,0,1,0,0,112);A.addColorStop(0,"#ffdc76a6"),A.addColorStop(1,"#ffdc7600"),w.fillStyle=A,w.beginPath(),w.moveTo(0,0),w.arc(0,0,C?46:112,-2.16,-.98),w.fill(),w.beginPath();const P=C?11:24,V=C?7:17;w.moveTo(0,-P),w.lineTo(V,P*.7),w.lineTo(0,P*.38),w.lineTo(-V,P*.7),w.closePath(),w.fillStyle="#ffcb40",w.strokeStyle="#fff",w.lineWidth=C?2:4,w.shadowColor="#12212b",w.shadowBlur=6,w.fill(),w.stroke(),w.restore()}}const kt="Non disponibile";function hs(e,t){for(const o of["Microsoft Edge","Google Chrome","Opera","Samsung Internet","Chromium"]){const n=t?.find(i=>i.brand===o);if(n?.version)return o.replace("Google ","").replace("Microsoft ","")+" "+n.version}const a=[["Edge",/Edg(?:A|iOS)?\/([\d.]+)/],["Opera",/OPR\/([\d.]+)/],["Samsung Internet",/SamsungBrowser\/([\d.]+)/],["Firefox",/(?:FxiOS|Firefox)\/([\d.]+)/],["Chrome",/(?:Chrome|CriOS)\/([\d.]+)/],["Safari",/Version\/([\d.]+).*Safari\//]];for(const[o,n]of a){const i=e.match(n)?.[1];if(i)return o+" "+i.replace(/\.0\.0\.0$/,"")}return kt}async function ps(e=navigator){const{userAgent:t,userAgentData:a}=e;let o={};try{a&&(o=await a.getHighEntropyValues(["model","platformVersion","fullVersionList"]))}catch{}const n=hs(t,o.fullVersionList),i=t.match(/\b(iPhone|iPad|iPod)\b/)?.[1]||(/Macintosh/.test(t)&&e.maxTouchPoints>1?"iPad":"");if(i){const c=t.match(/OS ([\d_]+)/)?.[1].replaceAll("_",".");return{model:i,system:[i==="iPad"?"iPadOS":"iOS",c].join(" ").trim(),browser:n}}if(a?.platform==="Android"||/Android/.test(t)){const c=t.match(/Android ([\d.]+); ([^;)]+?) Build\//),l=o.model?.trim()||c?.[2]||kt,r=o.platformVersion?.replace(/\.0\.0$/,"")||c?.[1];return{model:l,system:["Android",r].join(" ").trim(),browser:n}}const s=a?.platform||(/Macintosh/.test(t)?"macOS":t.match(/Windows|Linux/)?.[0])||kt;return{model:o.model?.trim()||(s==="macOS"?"Mac":s===kt?kt:"Computer"),system:s,browser:n}}function us(e,t,a,o){t.sort((x,b)=>x-b);const n=x=>t[Math.ceil(x*t.length)-1],i=x=>x.toFixed(1).replace(".",","),s=i(n(.95))+" ms",[d,...c]=[...a].sort((x,b)=>b[1]-x[1]).map(([x])=>x),l=document.createElement("dl");function r(x,b){const k=document.createElement("div");k.className="line";const g=document.createElement("dt"),v=document.createElement("dd");return g.textContent=x,v.textContent=b,k.append(g,v),l.append(k),v}r("FPS mediani",i(1e3/n(.5))),r("Tempo per fotogramma · p95",s),r("Fotogrammi oltre 100 ms",String(t.filter(x=>x>100).length)),r(c.length?"Risoluzione più frequente":"Risoluzione",d);const f=r("Dispositivo","…"),h=r("Sistema","…"),p=r("Browser","…");r("Commit","70226ee");const u=document.createElement("p");u.textContent=t.length+" fotogrammi in "+o+" secondi di volo. Il 95% ha richiesto al massimo "+s+".",c.length&&u.append(document.createElement("br"),"Altre risoluzioni · "+c.join(", "));const m=document.createElement("button");m.textContent="Copia risultati",m.setAttribute("aria-live","polite"),m.disabled=!0,e.append(l,u,m),ps().then(x=>{f.textContent=x.model,h.textContent=x.system,p.textContent=x.browser,m.disabled=!1}),m.onclick=async()=>{const x=[...l.children].map(b=>[...b.children].map(k=>k.textContent).join(" · "));try{await navigator.clipboard.writeText(["Cosenza3d · Prestazioni in volo",...x,u.innerText].join(`
`)),m.textContent="Risultati copiati"}catch{m.textContent="Copia non disponibile"}}}const Y=e=>document.getElementById(e),ct=e=>'<svg><use href="#i-'+e+'"/></svg>',Ta="Nessun punto libero qui vicino",vs=e=>Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0");function Fe(e,t){const a=Y(e);a.textContent!==t&&(a.textContent=t)}function ms(e){const t=(e%360+360)%360,a=["N","NE","E","SE","S","SO","O","NO"],o=Y("compass").getContext("2d");o.clearRect(0,0,720,104),o.textAlign="center",o.font="bold 25px Plex, monospace";for(let n=Math.floor((t-56)/5)*5;n<=t+56;n+=5){const i=360+(n-t)*6.8;o.fillStyle=n%90===0?"#ffda6f":"#fff",n%45===0&&o.fillText(a[(n/45+8)%8],i,27);const s=n%15===0;o.fillRect(i-1,39,s?3:2,s?15:8)}Fe("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const gs=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi in volo","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera o corri","Maiusc"],["Ritorna al punto di partenza","R"],["Passa a piedi o in volo","T"],["Mappa e punti di partenza","M"],["Etichette in volo","L"],["Cambia l’ora del giorno","O ← →"],["Segui o interrompi il percorso","G"],["Pausa","P"]],fn="<p>Scegli <b>A piedi</b> per scendere a terra. Segui la linea verde sulla mappa o avvia <b>Passeggiata</b> per percorrere Corso Telesio fino al Rendano. Muoviti per riprendere i comandi. Con <b>Vola</b> riparti dal punto in cui sei.</p><p>Se sei a Cosenza, apri la mappa e scegli <b>Localizzami a piedi</b> per partire da dove sei. Il gioco legge la posizione una sola volta. Per allegare una foto, scegli <b>Pausa → Segnala qui</b>.</p>",xs="<p>Muoviti con la leva sinistra. Con la destra ruoti e regoli la quota in volo o inclini lo sguardo a piedi. Puoi anche trascinare un dito sul paesaggio.</p>"+fn+"<p>Tocca la mappa per cambiare partenza o la casa per tornare alla confluenza. Con il sole in alto scegli l’ora del giorno.</p>",ws="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera.</p>"+fn+gs.map(([e,t])=>'<div class="line"><span>'+e+"</span><span>"+t.split(" ").map(a=>"<kbd>"+a+"</kbd>").join("")+"</span></div>").join(""),ys=`
  <p>Circa 11,8 km² da esplorare in volo e a piedi, dal centro storico a via degli Stadi. Terreno, altezze e tetti derivano da un rilievo laser del 2009–2014. Colori e finestre di molte case sono verosimili. Alcune botteghe di Corso Telesio sono ricostruite dalle foto. Altre botteghe e gli arredi sono indicativi.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo laser a 1 m del <a href="https://sim.mase.gov.it/pst">Ministero dell’Ambiente e della Sicurezza Energetica</a>, Piano Straordinario di Telerilevamento, riproiettato e ricampionato · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Per i monti intorno, Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function bs(e,t,a,o,n,i){const s=Y("panel"),d=Y("hud"),c=Y("rotate"),l=ds(Y("view"),e,()=>s.open||c.open),r=Y("reticle"),f=Y("map");let h=!0,p=!1,u=!1,m=-1/0,x=-1/0,b="",k=0,g=null;const v=new Map,y=Y("view"),M=[...oo,...dt,...ft,...ht,...rt.map(z=>({...z,lift:20}))].map((z,K)=>{const Z=document.createElement("button");Z.className=K===0?"mark river":"mark",Z.innerHTML="<span>"+z.name+"<em></em></span>",Z.title="Vai a "+z.name,Z.onclick=()=>T("t"in z?z.t:z.pose),Y("marks").append(Z);const ee=new ie(z.x,0,z.z);return{button:Z,distance:Z.querySelector("em"),target:ee,lift:z.lift,width:[152,110,239,135,162,251,153,215,120,205,155,185,182,172,150,145,175,145,130][K],river:K===0}});function F(z,K){b=z,k=performance.now()+K}function w(){l.clear(),g=null,k=0,s.open&&s.close(),x=m=-1/0}function T(z=0,K="centro"){o(z,K),w()}function L(z){return e.land(z)?(w(),!0):(s.open||F(Ta,2400),!1)}function q(z=0,K=!1){T(),L(It(z)),K&&e.walker&&(e.walker.guided=z)}function D(){e.walker?q():T()}function j(){const z=e.pose,K=qt(0);e.walker?T(z):Math.hypot(z.x-K.x,z.z-K.z)<1?q():L({...z,pitch:1})}function C(){if(l.clear(),g=null,e.walker){if(e.walker.guided!==null)e.walker.guided=null;else{const{distance:z,along:K}=to(e.pose.x,e.pose.z);z<.01&&K<Ne-3?e.walker.guided=K:q(z<12&&K<Ne-3?K:0,!0)}return}e.elapsed===null?(T(0,dn(e.pose)?"corso":"centro"),e.elapsed=0):e.elapsed=null}function O(){T(),e.elapsed=0,g=[],v.clear(),m=-1/0}function B(){h=!h,Y("pins").setAttribute("aria-pressed",String(h)),Y("marks").hidden=!h}const A=Y("hour"),P=Y("daytime");Object.assign(A,{min:gt.from,max:gt.to,step:gt.step,value:n});function V(){const z=Vr(Number(A.value));Fe("clock",z),A.setAttribute("aria-valuetext",z)}V(),A.oninput=()=>{V(),i(Number(A.value))},A.onpointerup=()=>A.blur();function R(z=P.hidden){P.hidden=!z,Y("sun").setAttribute("aria-expanded",String(z)),z?A.focus({preventScroll:!0}):A.blur()}const S=Y("full"),_=matchMedia("(pointer:coarse)"),$=!document.fullscreenElement&&matchMedia("(display-mode: fullscreen)").matches;S.hidden=!document.fullscreenEnabled||_.matches&&$;function H(z){d.hidden||c.open||s.open||z.touches.length||S.contains(z.target)||N("auto")}_.matches&&!S.hidden&&!document.fullscreenElement&&document.addEventListener("touchend",H);async function N(z="toggle"){if(document.removeEventListener("touchend",H),!S.hidden)try{document.fullscreenElement?z==="toggle"&&await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{z==="toggle"&&F("Schermo intero non disponibile.",3e3)}}function I(){const z=!!document.fullscreenElement,K=z?"Esci dallo schermo intero":"Schermo intero";S.innerHTML=ct(z?"small":"full"),S.setAttribute("aria-label",K),S.title=K+" (F)"}I(),document.addEventListener("fullscreenchange",()=>{I(),k=0});function E(z){l.clear();const K={pause:e.walker?"Passeggiata in pausa":"Volo in pausa",help:"Comandi",map:"Mappa e punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"};Fe("title",K[z]);const Z=Y("content");s.classList.toggle("atlas",z==="map"),s.classList.toggle("results",z==="results"),Z.replaceChildren();let ee=Z;const G=(ne,Me,ge,J="")=>{const qe=document.createElement("button");qe.className="link",qe.innerHTML=ct(ne)+Me+"<small>"+J+"</small>",qe.onclick=ge,ee.appendChild(qe)};if(z==="pause")G("camera","Segnala qui",()=>location.assign(ai({name:Ht(e.pose,!!e.walker),view:ni(e.pose),walking:!!e.walker}))),G("home","Torna alla partenza",D,"R"),G("map","Mappa e punti di partenza",()=>E("map"),"M"),G("keys","Comandi",()=>E("help"),"?"),G("speed","Prova prestazioni",O,Xe+" s"),G("info","Fonti e crediti",()=>E("info")),G("info","Torna al sito",()=>location.assign("./index.html?sito"));else if(z==="results"&&g?.length)us(Z,g,v,Xe),G("speed","Ripeti la prova",O);else if(z==="map"){let ne=function(se){re++,de.disabled=!1,oe.textContent="",xe=se,ge.forEach((ce,ve)=>ce.setAttribute("aria-pressed",String(Ae===(ve===1))));const he=se===it,we=he||se===xt,ye=he||se===vt;Ue.forEach((ce,ve)=>Me[ve].setAttribute("aria-pressed",String(ce===se))),qe.replaceChildren(),qe.scrollTop=0;const be=se.width+120,_e=se.depth+120,st=880/Math.max(be,_e);J.width=Math.round(be*st),J.height=Math.round(_e*st),a(J,e.pose,se,Ae);const Be=[...ye?rt:[],...he||se===wt?dt:[],...he||se===_t?ft:[],...he||se===Lt?ht:[]];if(Ae){if(we){for(const{at:ce,name:ve}of Wt)G("walk",ve,()=>q(ce),"↗");G("play","Passeggiata guidata",()=>q(0,!0),Math.round(Ne)+" m")}for(const{pose:ce,walk:ve,name:lt}of Be)G("walk",lt,()=>{T(ce),L(ve)},"↗");return}if(we){for(const{t:ce,name:ve}of oo)G("goto",ve,()=>T(ce),"↗");for(const{pose:ce,name:ve}of ao)G("goto",ve,()=>T(ce),"↗");G("goto","Panorama sulla città moderna",()=>T(Xe),"↗")}for(const{pose:ce,name:ve}of Be)G("goto",ve,()=>T(ce),"↗");ye&&G("play","Volo guidato sul Corso",()=>{T(0,"corso"),e.elapsed=0})};Z.innerHTML='<div id="locate-status" role="status"></div><div id="areas"><button>Tutta Cosenza</button><button>Centro storico</button><button>Corso Mazzini</button><button>Città 2000 e via degli Stadi</button><button>Torre Alta e Vaglio Lise</button><button>Casali e cimitero</button></div><canvas id="atlas" aria-label="Mappa di Cosenza"></canvas><div id="destinations"><div id="travel"><button>'+ct("drone")+"In volo</button><button>"+ct("walk")+'A piedi</button></div><div id="locations" aria-live="polite"></div></div>';const Me=Z.querySelectorAll("#areas button"),ge=Z.querySelectorAll("#travel button"),J=Y("atlas"),qe=Y("locations");ee=qe;const Ue=[it,xt,vt,wt,_t,Lt];let Ae=!!e.walker,xe=it;const de=Y("locate"),oe=Y("locate-status");let re=0;de.onclick=async()=>{const se=++re;de.disabled=!0,oe.textContent="Ricerca della posizione…";const{coords:he,error:we}=await oi();if(se!==re||!s.open||!oe.isConnected)return;if(de.disabled=!1,!he){oe.textContent=we;return}const ye=ei(he.latitude,he.longitude);if(!ye){oe.textContent="La posizione è fuori dall’area esplorabile di Cosenza.";return}if(!L({...ye,heading:e.pose.heading,pitch:0})){oe.textContent=Ta;return}const be=Math.round(Math.hypot(e.pose.x-ye.x,e.pose.z-ye.z)),_e=be?"Punto libero a "+be+" m":Ht(e.pose,!0);F(_e+" · Precisione ±"+Math.ceil(he.accuracy)+" m",3500)},Ue.forEach((se,he)=>{Me[he].onclick=()=>ne(se)}),ge.forEach((se,he)=>se.onclick=()=>{Ae=he===1,ne(xe)}),ne(xe)}else Z.innerHTML=z==="help"?_.matches?xs:ws:ys,Z.querySelectorAll("a").forEach(ne=>{ne.target="_blank",ne.rel="noopener"});s.open||s.showModal(),s.scrollTop=0}Y("pause").onclick=()=>E("pause"),Y("help").onclick=()=>E("help"),Y("info").onclick=()=>E("info"),Y("mini").onclick=()=>E("map"),Y("pins").onclick=B,Y("sun").onclick=()=>R(),S.onclick=()=>N(),Y("guide").onclick=C,Y("walk").onclick=j,Y("home").onclick=D,Y("close").onclick=Y("resume").onclick=()=>s.close(),s.onclick=z=>{z.target===s&&s.close()},s.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",z=>{z.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",z=>{if(!(c.open||z.altKey||z.ctrlKey||z.metaKey||z.repeat)){if(s.open){(z.code==="KeyP"||z.code==="KeyM"||z.key==="?")&&s.close();return}if(z.code==="Escape"&&!P.hidden){z.preventDefault(),R(!1);return}z.code==="KeyO"&&R(),(z.code==="KeyP"||z.code==="Escape")&&(z.preventDefault(),E("pause")),z.key==="?"&&E("help"),z.code==="KeyM"&&E("map"),z.code==="KeyL"&&!e.walker&&B(),z.code==="KeyR"&&D(),z.code==="KeyT"&&j(),z.code==="KeyG"&&C(),z.code==="KeyF"&&N()}});const U=new ie;function X(z,K){if(d.hidden)return;if(g){if(K>0){g.push(K*1e3);const G=y.width+" × "+y.height;v.set(G,(v.get(G)??0)+1)}e.elapsed===null&&(e.completed&&E("results"),g=null)}const Z=e.elapsed!==null||e.walker?.guided!=null;if(p!==Z||u!==!!e.walker){p=Z,u=!!e.walker,d.classList.toggle("guiding",p),d.classList.toggle("walking",u),Fe("mode",u?p?"Passeggiata":"A piedi":p?"Volo guidato":"Volo libero"),d.querySelector(".brand use").setAttribute("href",u?"#i-walk":"#i-drone");const G=Y("walk"),ne=u?"Passa in volo":"Passa a piedi";G.innerHTML=ct(u?"drone":"walk")+"<span>"+(u?"Vola":"A piedi")+"</span>",G.title=ne+" (T)",G.setAttribute("aria-label",ne),Fe("meter-title",u?"Percorsi":"Quota"),Y("meter-icon").innerHTML='<use href="#i-'+(u?"walk":"height")+'"/>';const Me=Y("right-stick"),ge=u?"Guarda intorno":"Quota e rotazione";Me.querySelector("span").textContent=ge,Me.setAttribute("aria-label","Leva · "+ge),Y("resume").innerHTML=ct("play")+(u?"Riprendi la passeggiata":"Riprendi il volo"),Y("guide").innerHTML=ct(p?"stop":"play")+"<span>"+(p?"Interrompi":u?"Passeggiata":"Volo guidato")+"</span>",Y("route").hidden=!p,Y("progress").max=u?Ne:Xe,x=m=-1/0}const ee=e.pose;if(!u){const G=(1+Math.tan(ee.pitch*We)*t.projectionMatrix.elements[5])*50;r.hidden=G<=0||G>=100,r.hidden||(r.style.top=G+"%")}if(h){const G=[];for(const{button:ne,target:Me,lift:ge,distance:J,width:qe,river:Ue}of M){if(u){ne.hidden=!0;continue}Me.y=e.floor(Me.x,Me.z)+ge,U.copy(Me).project(t);const Ae=(U.x+1)*innerWidth/2,xe=(1-U.y)*innerHeight/2,de=t.position.distanceTo(Me),oe=qe*(innerWidth<740?.44:.51);if(ne.hidden=U.z>=1||U.z<=-1||Ae<oe+8||Ae>innerWidth-oe-8||xe<(innerWidth<620?180:125)||xe>innerHeight-(Ue?140:100)||de<(Ue?45:109)||de>1500||p&&xe<210&&Math.abs(Ae-innerWidth/2)<185||G.some(([se,he,we])=>Math.abs(Ae-se)<we+oe+10&&Math.abs(xe-he)<47),ne.hidden)continue;G.push([Ae,xe,oe]),ne.style.left=Ae.toFixed(1)+"px",ne.style.top=xe.toFixed(1)+"px";const re=Math.round(de)+" m";J.textContent!==re&&(J.textContent=re)}}if(!(z-m<40)){if(m=z,Fe("height",String(Math.round(e.walker?.distance??ee.y-e.floor(ee.x,ee.z)))),Fe("speed",String(Math.round(e.speed*3.6))),Fe("notice",z<k?b:e.warning),ms(ee.heading),e.walker?.guided!=null){const G=e.walker.guided;Fe("leg",G<140?"Lungo il Busento":G<445?"Corso Telesio":G<512?"Piazza Duomo":"Verso il Rendano"),Fe("timer",Math.round(G)+" / "+Math.round(Ne)+" m"),Y("progress").value=G}else if(e.elapsed!==null){const G=e.elapsed;Fe("leg",g?"Prova prestazioni":e.route==="corso"?Ht(ee):G<16?"Crati e Busento":G<46?"Verso il Duomo":G<75?"Salita al Castello":"Panorama sulla valle"),Fe("timer",vs(G)+" / 1:30"),Y("progress").value=G}z-x<95||(x=z,Fe("location",Ht(ee,u)),a(f,ee,void 0,u))}}return{update:X,input:l,say:F,paused:()=>s.open}}async function hn(e,t={}){const a=await fetch(e);if(!a.ok)throw new Error("Dati mancanti · "+e);return createImageBitmap(await a.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...t})}function pn(e,t){return(typeof document>"u"?new OffscreenCanvas(e,t):Object.assign(document.createElement("canvas"),{width:e,height:t})).getContext("2d",{willReadFrequently:!0})}const De=4;function ks(e,t=.012){const a=e%De,o=Math.floor(e/De),n=1/De;return[(a+t)*n,1-(o+1-t)*n,(a+1-t)*n,1-(o+t)*n]}const un=128;function zs(e,t,a){let o=new Uint8Array(t*a);for(let n=0;n<o.length;n++)o[n]=e[n*4+3]>=un?1:0;for(let n=0;n<5;n++){const i=o.slice(),s=e.slice();for(let d=0;d<a;d++)for(let c=0;c<t;c++){const l=d*t+c;if(o[l])continue;let r=0,f=0,h=0,p=0;for(let u=-1;u<=1;u++){const m=d+u;if(!(m<0||m>=a))for(let x=-1;x<=1;x++){const b=c+x;if(b<0||b>=t)continue;const k=m*t+b;o[k]&&(r+=s[k*4],f+=s[k*4+1],h+=s[k*4+2],p++)}}p&&(e[l*4]=r/p,e[l*4+1]=f/p,e[l*4+2]=h/p,i[l]=1)}o=i}}function Pa(e,t){const a=un/t;let o=0;for(let n=0;n<e.length;n++)e[n]>=a&&o++;return o/e.length}function Ms(e,t,a){const o=[{data:new Uint8Array(e.buffer.slice(0)),width:t,height:a}],n=t/De,i=[];for(let s=0;s<De*De;s++){const d=new Uint8Array(n*n);for(let c=0;c<n;c++)for(let l=0;l<n;l++)d[c*n+l]=e[((Math.floor(s/De)*n+c)*t+s%De*n+l)*4+3];i.push(Pa(d,1))}for(let s=t,d=a,c=1;s>1||d>1;c++){const l=o[c-1],r=Math.max(1,s>>1),f=Math.max(1,d>>1),h=new Uint8Array(r*f*4);for(let u=0;u<f;u++)for(let m=0;m<r;m++){let x=0,b=0,k=0,g=0;for(let y=0;y<4;y++){const M=Math.min(s-1,m*2+(y&1)),F=Math.min(d-1,u*2+(y>>1)),w=(F*s+M)*4,T=l.data[w+3];x+=l.data[w]*T,b+=l.data[w+1]*T,k+=l.data[w+2]*T,g+=T}const v=(u*r+m)*4;g>0&&(h[v]=x/g,h[v+1]=b/g,h[v+2]=k/g),h[v+3]=g/4}const p=r/De;if(p>=1)for(let u=0;u<De*De;u++){const m=u%De*p,x=Math.floor(u/De)*p,b=new Uint8Array(p*p);for(let v=0;v<p;v++)for(let y=0;y<p;y++)b[v*p+y]=h[((x+v)*r+m+y)*4+3];let k=.25,g=8;for(let v=0;v<14;v++){const y=(k+g)/2;Pa(b,y)<i[u]?k=y:g=y}for(let v=0;v<p;v++)for(let y=0;y<p;y++){const M=((x+v)*r+m+y)*4+3;h[M]=Math.min(255,h[M]*g)}}o.push({data:h,width:r,height:f}),s=r,d=f}return o}async function _a(e,t){const a=await hn(e,t?{resizeWidth:512,resizeHeight:512,resizeQuality:"high"}:{}),{width:o,height:n}=a,i=pn(o,n);i.drawImage(a,0,0),a.close();const{data:s}=i.getImageData(0,0,o,n);zs(s,o,n);const d=new Uint8ClampedArray(s.length);for(let c=0;c<n;c++)d.set(s.subarray(c*o*4,(c+1)*o*4),(n-1-c)*o*4);return Ms(d,o,n)}function La(e){const{data:t,width:a,height:o}=e[0],n=new ro(t,a,o,Ho);return n.mipmaps=e,n.generateMipmaps=!1,n.minFilter=Bn,n.magFilter=Ba,n.anisotropy=4,n.needsUpdate=!0,n}let zt,Ss=0;const Mt=new Map;function Cs(){if(typeof OffscreenCanvas!="function"||!new OffscreenCanvas(1,1).getContext("2d"))return null;const e=new Worker(new URL(""+new URL("officina.worker-NM5lB6CH.js",import.meta.url).href,import.meta.url),{type:"module"});return e.onerror=()=>{zt=null;for(const{here:t}of Mt.values())t();Mt.clear()},e.onmessage=({data:{id:t,output:a,error:o}})=>{const n=Mt.get(t);Mt.delete(t),o?n?.here():n?.resolve(a)},e}function Gt(e,t,...a){return zt===void 0&&(zt=Cs()),zt?new Promise((o,n)=>{const i=++Ss;Mt.set(i,{resolve:s=>o(s),here:()=>{new Promise(s=>s(t(...a))).then(o,n)}}),zt.postMessage({id:i,task:e,input:a})}):Promise.resolve(t(...a))}const As=[1,.85,.7,.6],qs={steps:As,target:1e3/30,slow:1e3/30*1.2,warmup:6e3,settle:700,pause:1500,frames:40,window:1500,gain:.08,raiseAfter:12e3,probation:2e4,backoff:3,lock:6e4,longest:6e5},Fa=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))];function Ts(e={}){const t={...qs,...e},a=t.steps.length-1;let o=0,n=0,i=t.warmup,s=[],d=0,c=null,l=0,r=0,f=0,h=null;function p(b){o=b,s=[],d=0,i=n+t.settle,c=null}const u=()=>Math.min(t.longest,t.raiseAfter*t.backoff**l);function m(b){const k=b.slice().sort((y,M)=>y-M),g=Fa(k,.5),v=g<=t.slow&&Fa(k,.75)<=1.3*g;if(h?.kind==="lower"){const{from:y,before:M}=h;if(h=null,g>M*(1-t.gain))return r++,f=n+Math.min(t.longest,t.lock*2**(r-1)),p(y)}if(g>t.slow){if(h?.kind==="raise"){l++;const{from:y}=h;return h=null,p(y)}if(n>=f&&o<a)return l++,h={kind:"lower",from:o,before:g,until:0},p(Math.min(a,o+(g>2*t.target?2:1)));c=null;return}if(h?.kind==="raise"){if(g>1.25*h.before){l++;const{from:y}=h;return h=null,p(y)}n>=h.until&&(h=null,l=Math.max(0,l-1));return}if(!v){c=null;return}c??=n,o>0&&n-c>=u()&&(h={kind:"raise",from:o,before:g,until:n+t.probation},p(o-1))}function x(){s=[],d=0,i=Math.max(i,n+t.pause)}return{frame(b){if(!(b>0)||b>250)return x(),t.steps[o];if(n+=b,n<i)return t.steps[o];if(s.push(b),d+=b,s.length>=t.frames||d>=t.window&&s.length>=10){const k=s;s=[],d=0,m(k)}return t.steps[o]},interrupt:x,get scale(){return t.steps[o]},get level(){return o}}}const Ps=["base","service","street","roundabout","single","avenue","motorway","magna","umberto","stadi","paving","steps","mancini"],Rt=16,Do=1024,vn=fe.x-fe.width/2,mn=fe.z-fe.depth/2,Io=Math.ceil(fe.width/Rt),gn=Math.ceil(fe.depth/Rt),_s=`
uniform highp sampler2D streetIndex, streetData;
float gRoad=0.;
ivec2 streetAddress(int i) { return ivec2(i%streetStride, i/streetStride); }
int streetAt(int i) { return int(texelFetch(streetIndex,streetAddress(i),0).r); }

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

vec3 streets(vec3 ground, vec2 point, float range) {
  vec2 gx=dFdx(point), gy=dFdy(point);
  float px=clamp(.55*max(length(gx),length(gy)),.001,.7);
  ivec2 cell=ivec2(floor((point-streetOrigin)/streetCell));
  if (range>620. || any(lessThan(cell,ivec2(0))) || any(greaterThanEqual(cell,streetGrid))) return ground;
  float fade=1.-smoothstep(350.,620.,range);
  // The paved forecourt at Via degli Stadi 140 lies between the doors and the kerb.
  vec2 court=point-vec2(-2190.,-2189.);
  if (dot(court,court)<960.) {
    vec2 uv=vec2(dot(court,vec2(.929,-.371)),dot(court,vec2(-.371,-.929)));
    float apron=band(uv.x,19.,px)*band(uv.y-14.,8.9,px);
    vec3 paving=vec3(.236,.224,.205)*slabs(uv,vec2(.24,.16),px);
    ground=mix(ground,paving*(.73+.5*n2(uv*.32)),fade*apron);
  }
  int i=cell.x+streetGrid.x*cell.y, first=streetAt(i), last=streetAt(i+1);
  float best=-100., edge=-100., radius=0., across=0., along=0., zebra=0., crossing=100.;
  int kind=road_base;
  vec2 axis=vec2(0.), outward=vec2(0.), heading=vec2(1.,0.);
  bool junction=false;
  for (int j=first;j<last;j++) {
    int index=streetAt(j);
    vec4 line=texelFetch(streetData,streetAddress(index),0);
    vec4 info=texelFetch(streetData,streetAddress(index+1),0);
    vec2 p=point-line.xy;
    float s=dot(p,line.zw), d=dot(p,vec2(-line.w,line.z));
    int k=int(info.z);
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
    if (k<road_paving && depth>-.35) {
      if (axis==vec2(0.)) axis=line.zw;
      else if (abs(dot(axis,line.zw))<.84) junction=true;
    }
    // A branch must cut through the pavement of the through road.
    float score=depth;
    if (k==road_paving || k==road_steps) score-=2.2;
    if (score>best) {
      best=score; kind=k; edge=depth; radius=info.y; heading=line.zw;
      along=info.w+s;
      across=sign(d)*(info.y-depth);
      outward=vec2(-line.w,line.z)*sign(d);
    }
  }
  if (kind==road_base) return ground;
  float dist=abs(across), width=.26;
  bool walk=kind>=road_paving;
  bool median=kind==road_magna && across<0.;
  if (walk) width=kind==road_mancini?(across>0.?1.6:.23):.38;
  if (kind==road_motorway) width=.55;
  if (median) width=4.8;
  float cover=smoothstep(-width-.08-px,-width+.08+px,edge)*fade;
  if (cover<=0.) return ground;

  vec2 uv=vec2(along,across);
  float wear=n2(point*.26)-.5;
  float broad=n2(point*.07)-.5;
  vec2 broken=point/1.2+vec2(.31*broad,.19*wear);
  float grain=(textureGrad(groundDetail,broken,gx/1.2,gy/1.2).a-.5)*2.7;
  grain=max(grain,-.32+min(.0,wear*.83));
  vec3 color;
  float kerbed=1.;
  if (kind==road_mancini) {
    color=vec3(.347,.103,.096)*(1.+grain*.3+wear*.38+broad*.27);
    float white=max(band(edge-.095,.047,px),band(across,.05,px)*band(mod(along,2.)-1.,.51,px));
    color=mix(color,vec3(.79,.76,.68),white*(.78+.21*wear));
    vec3 rim=vec3(.245,.224,.207)*slabs(uv,vec2(.31,.44),px)*(1.+.38*wear);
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
    float roundabout=length(point-vec2(-1381.1,-2259.1));
    base=mix(.078,base,smoothstep(29.,50.,roundabout));
    float lane=radius*.51;
    float tracks=band(abs(dist-lane)-.79,.25,.32);
    mat2 bias=mat2(.113,.06,-.06,.113);
    float grit=(textureGrad(groundDetail,bias*point,bias*gx,bias*gy).a-.5)*2.4;
    // Where the road meets a paved place, a pavement or a wall it has a kerb or a concrete channel; against grass, earth and
    // uncultivated land the asphalt crumbles into the verge.
    // Decided for stretches of 9 m, so that a single paved square does not leave a splinter of kerb.
    if (!median && kind!=road_motorway && edge<1.2) {
      vec2 middle=point+outward*(max(edge,0.)+1.5)+heading*((floor(along/9.)+.5)*9.-along);
      float paved=0.;
      for (int i=-1;i<=1;i++) paved+=step(mod(groundByte(ivec2(floor((middle+heading*(3.6*float(i))-groundOrigin)*.5))),8.),3.5);
      kerbed=step(2.5,paved);
    }
    float style=h21(vec2(floor(along/90.),radius));
    // Polished by the tyres: smoother and a little darker.
    color=vec3(.99,1.,1.02)*base*(1.+grain*.61*(1.-.45*tracks)+grit*.24+wear*.29+broad*.37-.08*tracks);
    color*=1.-.22*band(edge-.08,.13,px+.07);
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
    bool bruzi=kind==road_umberto && point.x> -265. && point.x< -180.;
    if (bruzi) {
      float joint=across+.92+wear*1.36+.36*(n2(point*3.)-.5);
      vec3 stone=vec3(.119,.114,.11)*slabs(uv,vec2(.14,.11),px)*(1.+wear*.67+grain*.16);
      color=mix(stone,color*vec3(1.33,1.27,1.15),smoothstep(-.12-px,.06+px,joint));
      color*=1.+band(joint-.31,.32,px+.06)*(.41+.35*wear);
    }
    float paint=zebra;
    if (!bruzi && !junction && crossing>2.1 && roundabout>18. && (kind==road_avenue || kind==road_single || kind==road_umberto ||
        kind==road_magna || kind==road_stadi || kind==road_motorway)) {
      float shoulder=kind==road_motorway?1.22:.35;
      float border=band(edge-shoulder,.068,px);
      if (kind==road_magna && !median) border*=band(mod(along,6.)-3.,1.65,px);
      paint=max(paint,border);
      if (kind!=road_single && radius>3.1)
        paint=max(paint,band(across,.073,px)*band(mod(along,7.5)-3.75,1.55,px));
    }
    color=mix(color,vec3(.79,.77,.71)*(1.+grain*.28),paint*clamp(.79+wear*.4+grain*.26,.24,1.));
    vec3 sidewalk=vec3(.396,.371,.33)*slabs(uv,vec2(.48,.48),px);
    if (median) sidewalk=mix(vec3(.094,.137,.045),vec3(.25,.195,.127),
        smoothstep(-.35,.67,wear+broad+.35*grain))*(1.+grain*.6+grit*.36);
    if (kind==road_motorway) sidewalk=vec3(.201,.186,.154);
    // A low kerb of worn concrete, 14 cm wide, with a stone missing here and there and others stained; or a flush channel.
    float piece=floor(along*.9);
    float gap=step(.96,h21(vec2(piece,radius)+17.)), dirty=step(.8,h21(vec2(piece,radius)+23.));
    vec3 kerb=vec3(.42,.4,.36)*(1.-.5*dirty*(.5+.5*n2(point*4.)))*(1.-.46*band(fract(along*.9)-.5,.012,px))*(.9+.2*grain);
    kerb=mix(kerb,vec3(.27,.21,.15)*(.75+.5*n2(point*14.))*(1.+grit*.2),gap);
    vec3 channel=vec3(.36,.345,.32)*(1.+grain*.2)*(1.-.4*band(mod(along,2.)-1.,.01,px))*(1.-.35*band(abs(edge+.15)-.15,.012,px));
    float lowKerb=step(.45,style);
    sidewalk=mix(sidewalk,median?.5*kerb:mix(channel,kerb,lowKerb),band(edge+mix(.15,.07,lowKerb),mix(.15,.07,lowKerb),px));
    sidewalk*=1.+wear*.25+grain*.18;
    vec3 verge=mix(ground,vec3(.27,.235,.19)*(.8+.5*grit*.3+.4*wear),.55*smoothstep(-.7,-.1,edge+(n2(point*3.1)-.5)*.5));
    sidewalk=mix(verge,sidewalk,kerbed);
    float ragged=(n2(point*2.3)-.5)*.34+(n2(point*9.)-.5)*.1;
    color=mix(sidewalk,color,smoothstep(-px,px,edge+ragged*(1.-kerbed)));
    color*=1.-.46*band(edge-.015,.035,px)*kerbed;
  }
  gRoad=cover*step(.5,float(kind<road_paving));
  return mix(ground,color,cover);
}
`,Ls=Ps.map((e,t)=>`const int road_${e} = ${t};`).join(`
`)+`
      const int streetStride=${Do};
      const ivec2 streetGrid=ivec2(${Io},${gn});
      const vec2 streetOrigin=vec2(${vn}.,${mn}.);
      const float streetCell=${Rt}.;
      `+_s;function Fs({offsets:e,segments:t}){for(const[a,o,n,i]of[["strade-indice",e,1,Bo],["strade-dati",t,4,Ho]]){const s=new ro(o,Do,o.length/(Do*n),i,Hn);s.needsUpdate=!0,le(a).value=s}}const Ds=["ignoto","asfalto","lastre","cemento","ghiaia","terra","erba","incolto"],tt={step:2,west:fe.x-fe.width/2,north:fe.z-fe.depth/2,columns:Math.ceil(fe.width/2),rows:Math.ceil(fe.depth/2)},pe={lawn:0,dry:1,green:2,rosette:3,flower:4,stalks:5},ot=8,ut=10,wo=e=>Ds[e&7]??"ignoto",Is=e=>(e&8)!==0;function Ws(e){const t=new Uint8Array(Math.ceil(tt.columns*tt.rows/2));for(let a=0;a<2*t.length;a++){const o=e[a]??0,n=o>>3&15;t[a>>1]|=(o&7|(n>=5&&n<=8?8:0))<<(a&1)*4}return t}function Rs(e){const{columns:t,rows:a,step:o,west:n,north:i}=tt;return{read:(s,d)=>{const c=Math.floor((s-n)/o),l=Math.floor((d-i)/o);if(c<0||l<0||c>=t||l>=a)return 0;const r=c+t*l;return e[r>>1]>>(r&1)*4&15}}}async function Es(e){const t=await hn(e),{columns:a,rows:o}=tt,n=256;if(t.width!==a||t.height!==o)throw new Error("suolo.webp non ha le dimensioni attese");const i=pn(a,n),s=new Uint8Array(a*o);for(let d=0;d<o;d+=n){const c=Math.min(n,o-d);i.clearRect(0,0,a,n),i.drawImage(t,0,d,a,c,0,0,a,c);const{data:l}=i.getImageData(0,0,a,c);for(let r=0;r<a*c;r++)s[d*a+r]=l[4*r]}return t.close(),Ws(s)}function $s({offsets:e,segments:t}){return(a,o,n)=>{const i=Math.floor((a-vn)/Rt),s=Math.floor((o-mn)/Rt);if(i<0||i>=Io||s<0||s>=gn)return!1;const d=s*Io+i;for(let c=e[d];c<e[d+1];c++){const l=e[c]*4,r=t[l+4],f=t[l+5];if(!r)continue;const h=a-t[l],p=o-t[l+1],u=t[l+2],m=t[l+3],x=te(h*u+p*m,0,r);if((h-u*x)**2+(p-m*x)**2<(f+n)**2)return!0}return!1}}const yo=new Set(["asfalto","lastre","cemento","ignoto"]),Us=[{tile:0,variants:4,aspect:2.2},{tile:4,variants:4,aspect:.85},{tile:8,variants:2,aspect:.85},{tile:10,variants:2,aspect:1.7},{tile:12,variants:2,aspect:.75},{tile:14,variants:2,aspect:.7}],Ke=[1,1,.95],js=[2.1,1.45,.6],Os=[2.3,1.6,.9],Ns={erba:[[pe.lawn,.85,.045,.09,Ke],[pe.green,.04,.12,.22,Ke],[pe.dry,.03,.2,.35,[1.3,1.1,.8]],[pe.rosette,.03,.05,.09,Ke],[pe.flower,.03,.1,.18,Ke]],incolto:[[pe.dry,.4,.22,.45,[1,1,1]],[pe.lawn,.25,.05,.09,js],[pe.green,.08,.12,.25,[1.4,1.15,.7]],[pe.rosette,.1,.05,.1,Ke],[pe.stalks,.08,.15,.3,[1,1,1]],[pe.flower,.04,.1,.18,Ke]],terra:[[pe.stalks,.12,.12,.28,[1,1,1]],[pe.rosette,.1,.04,.08,[1.5,1.2,.8]],[pe.lawn,.08,.04,.07,Os]],ghiaia:[[pe.rosette,.06,.04,.08,[1.4,1.15,.8]],[pe.stalks,.03,.1,.2,[1,1,1]]]},Vs=[[pe.dry,.4,.18,.35,[1,1,1]],[pe.stalks,.2,.12,.25,[1,1,1]],[pe.rosette,.2,.06,.12,Ke],[pe.green,.1,.12,.2,[1.3,1.1,.75]]],Bs=[[pe.rosette,.45,.08,.14,Ke],[pe.green,.3,.15,.3,Ke],[pe.dry,.25,.2,.4,[1.2,1.1,.8]]];function Hs(e,t,a,o,n,i=()=>!1){const s=Qt(Math.imul(e+4096,73856093)^Math.imul(t+4096,19349663)),d=[],c=(f,h,[p,,u,m,x],b)=>{d.push(f,o(f,h)-.01,h,p,u+(m-u)*s(),s(),s(),x[0]*b,x[1]*b,x[2]*b)},l=(f,h)=>{let p=0;for(const u of f)if(p+=u[1],h<p)return u},r=n*2;for(let f=0;f<ot;f+=r)for(let h=0;h<ot;h+=r){const p=e*ot+f+r/2,u=t*ot+h+r/2,m=a.read(p,u),x=wo(m);if(yo.has(x)||i(p,u))continue;const b=[[1,1],[-1,1],[1,-1],[-1,-1]].some(([g,v])=>yo.has(wo(a.read(p+g*.8,u+v*.8))));if(b&&[[1,1],[-1,1],[1,-1],[-1,-1]].some(([g,v])=>i(p+g*.6,u+v*.6)))continue;const k=Is(m)?Bs:b?Vs:Ns[x];if(k)for(let g=0;g<2;g++)for(let v=0;v<2;v++){const y=p+(g-.5)*n+(s()-.5)*n*.9,M=u+(v-.5)*n+(s()-.5)*n*.9,F=l(k,s());F&&!yo.has(wo(a.read(y,M)))&&!i(y,M)?c(y,M,F,.8+s()*.4):(s(),s(),s(),s())}}return d}function Gs(){const e=[],t=[],a=[];for(let n=0;n<2;n++){const i=e.length/2;for(const[s,d]of[[0,0],[1,0],[1,1],[0,1]])e.push(s,d),t.push(n);a.push(i,i+1,i+2,i,i+2,i+3)}const o=new Go;return o.setAttribute("position",new Pe(new Float32Array(e.length/2*3),3)),o.setAttribute("corner",new Pe(e,2)),o.setAttribute("plane",new Pe(t,1)),o.setIndex(a),o}const Ks=`const vec4 cards[6]=vec4[6](${Us.map(e=>`vec4(${e.tile}.,${e.variants}.,${e.aspect},0.)`).join(",")});`,Ys=`
attribute vec3 offset;
attribute vec4 info;
attribute vec3 tone;
attribute vec2 corner;
attribute float plane;
uniform float seconds;
varying vec2 vCard;
varying vec3 vTone;
${Ks}
`,Xs=`
  int kind=int(info.x+.5);
  vec4 card=cards[kind];
  float phase=info.w;
  float fade=1.-smoothstep(RANGE-8.,RANGE,length(offset.xz-cameraPosition.xz));
  float h=info.y*fade, w=h*card.z;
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
  vTone=tone;
`;function Qs(e,t,a,o,n,i){const s=o?12:22,d=o?.4:.3,c=s+4,l=o?3200:22e3,r=new Map,f=Gs(),h=new Xa(new Float32Array(l*ut),ut);h.setUsage(Qa),f.setAttribute("offset",new nt(h,3,0)),f.setAttribute("info",new nt(h,4,3)),f.setAttribute("tone",new nt(h,3,7)),f.instanceCount=0;const p=new Uo({side:qo,alphaTest:.5});p.alphaToCoverage=!o,Object.assign(p,{defines:{RANGE:s.toFixed(1)}});const u={value:null};p.onBeforeCompile=w=>{w.uniforms.seconds=le("secondi"),w.uniforms.grassMap=u,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
`+Ys).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",Xs),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D grassMap;
      varying vec2 vCard;
      varying vec3 vTone;`).replace("#include <color_fragment>",`
      vec4 strand=texture2D(grassMap,vCard);
      diffuseColor=vec4(pow(strand.rgb,vec3(2.2))*vTone,strand.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)},p.customProgramCacheKey=()=>"erba"+(o?"m":"c");const m=new yt(f,p);m.frustumCulled=!1,m.receiveShadow=!0,m.visible=!1,m.name="Erba",e.add(m);let x,b=1/0,k=1/0,g=!1;const v=new ie;function y(w){if(!x||!u.value||(w.getWorldPosition(v),!g&&Math.hypot(v.x-b,v.z-k)<2))return;const T=Math.floor((v.x-c)/ot),L=Math.floor((v.x+c)/ot),q=Math.floor((v.z-c)/ot),D=Math.floor((v.z+c)/ot),j=h.array;let C=0;const O=performance.now();g=!1;for(let B=q;B<=D;B++)for(let A=T;A<=L;A++){const P=A+4096+(B+4096)*8192;let V=r.get(P);if(!V){if(performance.now()-O>1.5){g=!0;continue}V=Float32Array.from(Hs(A,B,x,t,d,a)),r.set(P,V)}for(let R=0;R<V.length&&C<l;R+=ut){const S=V[R]-v.x,_=V[R+2]-v.z;S*S+_*_>c*c||(j.set(V.subarray(R,R+ut),C*ut),C++)}}if(r.size>500)for(const B of[...r.keys()].slice(0,r.size-350))r.delete(B);f.instanceCount=C,m.visible=C>0,h.clearUpdateRanges(),h.addUpdateRange(0,Math.max(1,C)*ut),h.needsUpdate=!0,g||(b=v.x,k=v.z)}const M=Promise.all([n,i]).then(([w,T])=>{x=w,u.value=T},w=>console.warn("Erba · manca un dato",w)),F=e.onBeforeRender;return e.onBeforeRender=function(...w){F.apply(this,w),w[0].shadowMap.needsUpdate||y(w[2])},M}const Ce=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],et=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ue=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],bo=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],no=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Zs=e=>Math.hypot(e[0],e[1],e[2]),Te=e=>{const t=Zs(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},io=(e,t,a)=>e+(t-e)*a,Da=[[10,4],[12,4.4],[10,1.3],[5,2.4],[15,2],[9,3.8],[1.4,.8],[3,.8]],Le=(e,t,a,o=1)=>({c:e,r:t,n:a,shade:o});function xn(e,t=.5){for(;;){const a=e()*2-1,o=e()*Math.PI*2,n=Math.sqrt(1-a*a);if(!(a<-.35&&e()<t))return[Math.cos(o)*n,a,Math.sin(o)*n]}}function Js(e,t){const a=(n,i)=>Array.from({length:n},(s,d)=>i+d*Math.PI*2/n+(t()-.5)*.5),o=(n,i,s,d,c,l,r=0)=>{const f=[Math.cos(i)*s,n[1]+d,Math.sin(i)*s];n=[n[0],n[1]-.25,n[2]];const h=[f[0]*.3,n[1]+d*.8+r,f[2]*.3];return{path:[n,h,f],r0:c,r1:l}};if(e===0){const n=a(5,t()*6),i=[],s=[];return n.forEach((d,c)=>{const l=1.8+t()*.8,r=2.7+t()*1.2;i.push(o([0,2+c*.14,0],d,l,r,.13,.04)),s.push(Le([Math.cos(d)*(l+.2),2+c*.14+r+.2,Math.sin(d)*(l+.2)],[2.1,1.7,2.1],32,.85+t()*.3))}),i.push({path:[[0,2.3,0],[.05,5.4,0],[0,7.6,.05]],r0:.15,r1:.05}),s.push(Le([0,8.1,0],[2.2,1.9,2.2],36,1.1)),{trunk:{r:.25,top:2.6,taper:.5,flare:.55,wobble:.1},limbs:i,lobes:s,cards:{tiles:[0,1,0,1,2,3],size:[.8,1.5],mode:"out",roll:3.1},dense:1.7}}if(e===1){const n=a(6,t()*6),i=[],s=[];return n.forEach((d,c)=>{const l=2.4+t()*.9,r=9.7+t()*.8;i.push(o([0,7.6+c*.1,0],d,l,r-7.6,.12,.05,.6)),s.push(Le([Math.cos(d)*(l+.2),r+.1,Math.sin(d)*(l+.2)],[2,.75,2],22,.9+t()*.2))}),s.push(Le([0,11.1,0],[2.6,.8,2.6],26,1.1)),i.push({path:[[0,7.6,0],[0,9.4,0],[0,11,0]],r0:.15,r1:.06}),{trunk:{r:.3,top:8,taper:.48,flare:.5,wobble:.5},limbs:i,lobes:s,cards:{tiles:[8,9],size:[1.5,2.1],mode:"flat",roll:1.4},dense:1.4}}if(e===2){const n=[];for(let i=0;i<8;i++){const s=1.3+i*1.05,d=s/10,c=Math.pow(1-d,.62)*(.55+.45*Math.min(1,d/.35)),l=Math.max(.22,1.05*c);n.push(Le([(t()-.5)*.1,s,(t()-.5)*.1],[l,.95,l],i===7?14:26,.9+t()*.2))}return{trunk:{r:.1,top:1.4,taper:.7,flare:.3,wobble:.02},limbs:[],lobes:n,cards:{tiles:[10,11],size:[.55,.85],mode:"up",roll:.25},core:{c:[0,5.4,0],r:[.7,4.4,.7]},dense:1.9,inner:.3}}if(e===3){const n=a(3,t()*6),i=[],s=[];return n.forEach((d,c)=>{const l=1.1+t()*.6,r=1.7+t()*.7;i.push(o([0,1.5,0],d,l,r,.1,.035,.1)),s.push(Le([Math.cos(d)*(l+.15),1.5+r+.2,Math.sin(d)*(l+.15)],[1.35,.95,1.35],28,.9+t()*.2))}),s.push(Le([0,3.9,0],[1.3,.9,1.3],24,1.1)),i.push({path:[[0,1.25,0],[.1,2.9,0],[0,3.7,0]],r0:.1,r1:.04}),{trunk:{r:.22,top:1.5,taper:.5,flare:.5,wobble:.05,twist:.7},limbs:i,lobes:s,cards:{tiles:[6,7],size:[.8,1.3],mode:"out",roll:3.1},dense:2}}if(e===4){const n=[];for(let i=0;i<8;i++){const s=3+i*1.5,d=s/15,c=Math.pow(1-d,.42)*(.62+.38*Math.min(1,d/.3)),l=Math.max(.3,1.6*c);n.push(Le([(t()-.5)*.3,s,(t()-.5)*.3],[l,1.4,l],i===7?16:22,.9+t()*.2))}return{trunk:{r:.24,top:4,taper:.6,flare:.5,wobble:.08},limbs:[],lobes:n,cards:{tiles:[13],size:[.8,1.2],mode:"up",roll:.5},core:{c:[0,8,0],r:[.65,5.3,.65]},dense:1.6}}if(e===5){const n=a(5,t()*6),i=[],s=[];return n.forEach(d=>{const c=2+t()*.8,l=1.7+t()*.8;i.push(o([0,2.2,0],d,c,l,.14,.05,.4)),s.push(Le([Math.cos(d)*(c+.4),2.2+l+.4,Math.sin(d)*(c+.4)],[1.6,1.7,1.6],26,.9+t()*.2))}),s.push(Le([0,6.3,0],[1.8,1.5,1.8],24,1.1)),i.push({path:[[0,2.3,0],[0,4.2,0],[0,5.7,0]],r0:.15,r1:.05}),{trunk:{r:.3,top:2.6,taper:.5,flare:.6,wobble:.2},limbs:i,lobes:s,cards:{tiles:[14],size:[1.5,2],mode:"down",roll:.3}}}if(e===6){const n=[],i=[];return a(4,t()*6).forEach(s=>{n.push({path:[[0,0,0],[Math.cos(s)*.2,.35,Math.sin(s)*.2],[Math.cos(s)*.4,.7,Math.sin(s)*.4]],r0:.025,r1:.01}),i.push(Le([Math.cos(s)*.42,.72,Math.sin(s)*.42],[.55,.45,.55],11,.85+t()*.3))}),i.push(Le([0,.9,0],[.6,.45,.6],10,1.1)),{limbs:n,lobes:i,cards:{tiles:[12,1,12,4],size:[.5,.75],mode:"out",roll:3.1}}}return{limbs:[],lobes:[Le([0,1.2,0],[.45,1.3,.45],16)],cards:{tiles:[15],size:[.8,1.2],mode:"up",roll:.3}}}class el{position=[];normal=[];uv=[];anchor=[];aux=[];part=[];index=[];vertex(t,a,o,n,i,s){return this.position.push(...t),this.normal.push(...a),this.uv.push(...o),this.anchor.push(...n),this.aux.push(...i),this.part.push(s),this.position.length/3-1}get size(){return this.position.length/3}}function ko(e,t,a,o,n){const i=e.size,s=[];t.forEach((l,r)=>{const f=Te(et(t[Math.min(t.length-1,r+1)],t[Math.max(0,r-1)])),h=Math.abs(f[2])>.95?[1,0,0]:[0,0,1],p=Te(no(f,h));s.push([p,no(f,p)])}),t.forEach((l,r)=>{const[f,h]=s[r];for(let p=0;p<o;p++){const u=p/o*Math.PI*2,m=Ce(ue(f,Math.cos(u)),ue(h,Math.sin(u)));e.vertex(Ce(l,ue(m,a[r])),m,[p/o,r/(t.length-1)],l,[n?1:0,0,0],0)}});for(let l=0;l<t.length-1;l++)for(let r=0;r<o;r++){const f=(r+1)%o,h=i+l*o+r,p=i+l*o+f,u=i+(l+1)*o+r,m=i+(l+1)*o+f;e.index.push(h,u,p,p,u,m)}const d=t[t.length-1],c=e.vertex(Ce(d,ue(Te(et(d,t[t.length-2])),a[a.length-1]*.8)),Te(et(d,t[t.length-2])),[0,1],d,[n?1:0,0,0],0);for(let l=0;l<o;l++)e.index.push(i+(t.length-1)*o+l,c,i+(t.length-1)*o+(l+1)%o)}function Ia(e,t,a,o,n,i=!1){const{pos:s,faces:d}=wn(o),c=e.size;for(const l of s){const r=Te(l),f=1+(n()-.5)*.25,h=Ce(t,[r[0]*a[0]*f,r[1]*a[1]*f,r[2]*a[2]*f]);e.vertex(h,r,[0,0],h,[0,0,i?1:0],1)}for(const l of d)e.index.push(l[0]+c,l[1]+c,l[2]+c)}function tl(e,t,a,o,n,i,s){const{tiles:d,size:c,mode:l,roll:r}=t.cards;for(let f=0;f<o;f++){const h=xn(n,l==="flat"?.9:.5),p=n()<(t.inner??.22)?.3+.45*n():.8+.3*Math.sqrt(n()),u=Ce(a.c,[h[0]*a.r[0]*p,h[1]*a.r[1]*p,h[2]*a.r[2]*p]),m=Te(Ce(h,[(n()-.5)*1.4,(n()-.5)*1.4,(n()-.5)*1.4]));let x,b;if(l==="flat"){x=Te([(n()-.5)*.5,1,(n()-.5)*.5]);const _=Math.atan2(h[2],h[0])+(n()-.5)*2;b=Te(et([Math.cos(_),.15,Math.sin(_)],ue(x,bo([Math.cos(_),.15,Math.sin(_)],x))))}else if(l==="up"||l==="down")x=Te([m[0],m[1]*.3,m[2]]),b=Te(et([0,1,0],ue(x,bo([0,1,0],x)))),l==="up"&&(b=Te([b[0]+(n()-.5)*.5,b[1],b[2]+(n()-.5)*.5]));else{x=m;const _=[0,1,0],$=Math.abs(x[1])>.95?[1,0,0]:_;b=Te(et($,ue(x,bo($,x))))}const k=Te(no(b,x)),g=(n()*2-1)*r,v=Math.cos(g),y=Math.sin(g),M=Ce(ue(k,v),ue(b,y)),F=et(ue(b,v),ue(k,y)),w=no(M,F),T=Te(Ce(Ce(ue(h,.5),ue(Te(et(u,i)),.4)),[0,.3,0])),L=io(c[0],c[1],n())*.5,q=L*1.04,D=[Math.max(0,Math.min(1,(p-.3)/.8)),n(),a.shade],j=d[Math.floor(n()*d.length)],[C,O,B,A]=ks(j),P=Ce(u,ue(F,q*.2)),V=e.size,R=(n()-.5)*.7*q,S=s?[-1,0,1]:[-1,1];for(const _ of S){const $=s?R*(1-_*_)+R*.5*Math.max(0,_):0,H=io(O,A,(_+1)/2);for(const N of[-1,1])e.vertex(Ce(Ce(Ce(P,ue(M,N*L)),ue(F,_*q)),ue(w,$)),T,[N<0?C:B,H],P,D,2)}for(let _=0;_<S.length-1;_++){const $=V+2*_;e.index.push($,$+1,$+3,$,$+3,$+2)}}}function wn(e){const t=(1+Math.sqrt(5))/2,a=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let o=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let n=0;n<e;n++){const i=new Map,s=[],d=(c,l)=>{const r=c<l?c+"_"+l:l+"_"+c;return i.has(r)||(i.set(r,a.length),a.push(a[c].map((f,h)=>(f+a[l][h])/2))),i.get(r)};for(const[c,l,r]of o){const f=d(c,l),h=d(l,r),p=d(r,c);s.push([c,f,p],[l,h,f],[r,p,h],[f,h,p])}o=s}return{pos:a,faces:o}}function ol(e,t,a=0){const o=Qt(5171+97*e+a),n=Js(e,o),i=new el,s=t<1?4:6;if(n.trunk){const{r,top:f,taper:h,flare:p,wobble:u,twist:m=0}=n.trunk,x=t<1?[0,.1,.4,1]:[0,.05,.15,.35,.65,1],b=[],k=[],g=o()*6.28;for(const v of x){const y=u*v*v,M=g+v*m*Math.PI;b.push([Math.cos(M)*y,v*f,Math.sin(M)*y]),k.push(r*io(1,1-h,v)*(1+p*Math.pow(Math.max(0,1-v*7),2)))}b[0]=[b[0][0],-.15,b[0][2]],ko(i,b,k,s+3,!1)}for(const{path:r,r0:f,r1:h}of n.limbs){const[p,u,m]=r,x=t<1?3:5,b=[],k=[];for(let g=0;g<x;g++){const v=g/(x-1),y=1-v;b.push(Ce(Ce(ue(p,y*y),ue(u,2*y*v)),ue(m,v*v))),k.push(io(f,h,v))}ko(i,b,k,t<1?4:6,!0)}const d=n.lobes.reduce((r,f)=>Ce(r,ue(f.c,1/n.lobes.length)),[0,0,0]);if(t>=1&&e!==2&&e!==4)for(const r of n.lobes)for(let f=0;f<2;f++){const h=xn(o,.8),p=Ce(r.c,ue([h[0]*r.r[0],h[1]*r.r[1],h[2]*r.r[2]],-.15)),u=Ce(r.c,[h[0]*r.r[0]*.5,h[1]*r.r[1]*.5,h[2]*r.r[2]*.5]);ko(i,[p,u],[.03,.012],3,!0)}if(n.core)Ia(i,n.core.c,n.core.r,t<1?0:1,o);else if(e!==7){const r=[0,1,2].map(h=>Math.min(...n.lobes.map(p=>p.c[h]-p.r[h]))),f=[0,1,2].map(h=>Math.max(...n.lobes.map(p=>p.c[h]+p.r[h])));Ia(i,[0,1,2].map(h=>(r[h]+f[h])/2),[0,1,2].map(h=>.5*(f[h]-r[h])*.62),t<1?0:1,o,!0)}const c=n.lobes.reduce((r,f)=>r+f.n,0),l=Math.round(c*t*(n.dense??1.6));for(const r of n.lobes)tl(i,n,r,Math.max(3,Math.round(r.n*l/c)),o,d,t>=1);return i}const Ee={broadleaf:0,pine:1,cypress:2,olive:3,poplar:4,willow:5,shrub:6},ke=10,Wo=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,al=[0,2,8,9,10,11,6,7,13,13,14,14,12,1,15,15],yn=`
const int kindTiles[16]=int[16](${al.join(",")});
vec2 tileUv(float kind, float slot, vec2 local) {
  int tile=kindTiles[int(kind+.5)*2+(slot>.5?1:0)];
  float col=float(tile-tile/4*4), row=float(tile/4);
  return vec2((col+.012+local.x*.976)*.25,1.-(row+1.-.012-local.y*.976)*.25);
}
`,nl=`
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
${Wo}${yn}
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
`,il=`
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
`;function Wa(e,t,a,o,n){const i=a==="near";e.onBeforeCompile=s=>{s.uniforms.foliageMask={value:o},s.uniforms.seconds=le("secondi");const d=i?"float tv; vec3 treeP=nearLocal(tv);":"float tv; vec3 treeP=treeLocal(position,part,shape,tv);",c=t&&!i?"if (part>.5 && part<1.5) treeP.xz*=.88;":"",r="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+(i?"vMaskUv=foliageUv;":"vMaskUv=tileUv(shape.x,aux.x,foliageUv);")+"vAux=aux;";if(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+nl),s.fragmentShader=`uniform sampler2D foliageMask;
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
        }`:""}`),t)s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",d+c+r+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP;"),s.fragmentShader=`varying vec4 vTree;
varying vec3 vLocal;
`+Wo+s.fragmentShader;else{s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",d+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+${i?"vec3(0.)":"vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)"}),shape.w);`).replace("#include <begin_vertex>",r+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP; vTint=tint;");const f=i?`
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
            ${a==="far"||n&&a==="mid"?`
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
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          ${Wo}${yn}${i?il:""}`).replace("#include <color_fragment>",f).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
          #include <opaque_fragment>`)}},e.customProgramCacheKey=()=>a+(t?"d":"l")+(n?"m":"c")+(e.defines?.KIND??"")}const rl=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],sl={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function ll(e,t){const a=[],o=[],n=[],i=[],s=[],d=[],c=(p,u,m,x,b,k=0)=>{a.push(...p),o.push(...u),n.push(m,x),i.push(b),s.push(k,0,0)},l=e==="lobe"?rl:[[0,0,0,e==="mid"&&t<1?.55:1,0]];for(const[p,u,m,x,b]of l){const{pos:k,faces:g}=t<0?sl:wn(e==="lobe"?b??0:t),v=a.length/3;for(const y of k){const M=Math.hypot(...y),F=[y[0]/M,y[1]/M,y[2]/M],w=[p+F[0]*x,u+F[1]*x,m+F[2]*x],T=Math.hypot(...w)||1,L=F[0]*.55+w[0]/T*.45,q=F[1]*.55+w[1]/T*.45,D=F[2]*.55+w[2]/T*.45,j=Math.hypot(L,q,D);c(w,[L/j,q/j,D/j],0,0,1)}for(const y of g)d.push(y[0]+v,y[1]+v,y[2]+v)}if(e==="mid"&&t<1){const p=Qt(431),u=10;for(let m=0;m<u;m++){const x=.85-1.2*m/(u-1),b=m*2.399963+p()*.4,k=Math.sqrt(1-x*x),g=new ie(Math.cos(b)*k,x,Math.sin(b)*k),v=new ie().crossVectors(g,new ie(0,1,0));v.lengthSq()<.01&&v.set(1,0,0),v.normalize();const y=new ie().crossVectors(g,v).normalize(),M=m%2,F=.56+p()*.14,w=.58+p()*.1,T=p()*Math.PI;for(let L=0;L<2;L++){const q=T+L*Math.PI/2,D=v.clone().multiplyScalar(Math.cos(q)).addScaledVector(y,Math.sin(q)),j=g.clone().multiplyScalar(.28+w),C=a.length/3,O=[j.clone().addScaledVector(D,-F).addScaledVector(g,-w),j.clone().addScaledVector(D,F).addScaledVector(g,-w),j.clone().addScaledVector(D,F).addScaledVector(g,w*.6),j.clone().addScaledVector(D,-F).addScaledVector(g,w*.6)];for(const[B,A]of O.entries())c([A.x,A.y,A.z],[g.x,g.y,g.z],B===1||B===2?1:0,B>=2?1:0,2,M);d.push(C,C+1,C+2,C,C+2,C+3)}}}else if(e!=="far"){const p=Qt(e==="lobe"?827:973),u=e==="lobe"?68:22;for(let m=0;m<u;m++){const x=p()*Math.PI*2,b=(p()-.49)*1.68,k=.86*Math.sqrt(1-b*b),g=[Math.cos(x)*k,b,Math.sin(x)*k],v=new ie(...g).normalize(),y=new ie().crossVectors(v,new ie(0,1,0));y.lengthSq()<.01&&y.set(1,0,0),y.normalize();const M=new ie().crossVectors(v,y).normalize(),F=p()<.5?0:1,w=a.length/3,T=.24+p()*.12,L=.27+p()*.12;for(let q=0;q<2;q++){const D=q*Math.PI*.56+p()*.35,j=y.clone().multiplyScalar(Math.cos(D)).addScaledVector(M,Math.sin(D)),C=new ie().crossVectors(v,j).addScaledVector(v,q===0?.85:-1.6).normalize(),O=new ie(...g),B=[O.clone().addScaledVector(j,-T).addScaledVector(C,-L),O.clone().addScaledVector(j,T).addScaledVector(C,-L),O.clone().addScaledVector(j,T).addScaledVector(C,L),O.clone().addScaledVector(j,-T).addScaledVector(C,L)];for(const[A,P]of B.entries())c([P.x,P.y,P.z],[v.x,v.y,v.z],A===1||A===2?1:0,A>=2?1:0,2,F);d.push(w+4*q,w+4*q+1,w+4*q+2,w+4*q,w+4*q+2,w+4*q+3)}}}const r=a.length/3,f=(p,u,m,x,b)=>c([p,u,m],[x,0,b],.125,.125,0);if(e==="lobe"){for(const p of[0,1])for(let u=0;u<4;u++){const m=u*Math.PI/2+Math.PI/4;f(Math.cos(m),p,Math.sin(m),Math.cos(m),Math.sin(m))}for(let p=0;p<4;p++){const u=(p+1)%4;d.push(r+p,r+u,r+4+p,r+u,r+4+u,r+4+p)}}else if(e==="mid"){for(const p of[0,Math.PI/2])for(const u of[0,1])for(const m of[-1,1])f(Math.cos(p)*m,u,Math.sin(p)*m,Math.cos(p)*m,Math.sin(p)*m);for(const p of[0,4])d.push(r+p,r+p+1,r+p+3,r+p,r+p+3,r+p+2)}const h=new Go;return h.setAttribute("position",new Pe(a,3)),h.setAttribute("normal",new Pe(o,3)),h.setAttribute("foliageUv",new Pe(n,2)),h.setAttribute("part",new Pe(i,1)),h.setAttribute("aux",new Pe(s,3)),h.setIndex(d),h}function cl(e,t){const a=ol(e,t?.55:1),o=new Go;return o.setAttribute("position",new Pe(a.position,3)),o.setAttribute("normal",new Pe(a.normal,3)),o.setAttribute("foliageUv",new Pe(a.uv,2)),o.setAttribute("anchor",new Pe(a.anchor,3)),o.setAttribute("aux",new Pe(a.aux,3)),o.setAttribute("part",new Pe(a.part,1)),o.setIndex(a.index),o}function Kt(e,t,a,o,n,i=0){const s=e==="near"?cl(i,n):ll(e,a),d=new Xa(new Float32Array(t*ke),ke);d.setUsage(Qa),s.setAttribute("offset",new nt(d,3,0)),s.setAttribute("shape",new nt(d,4,3)),s.setAttribute("tint",new nt(d,3,7)),s.instanceCount=0;const c=e==="near"?{NEAR:1,KIND:i,REF_H:Da[i][0],REF_W:Da[i][1]}:e==="far"?{FAR:1,VFAR:1}:e==="mid"&&a<1?{FAR:1}:void 0,l=new Uo,r=new Kn({depthPacking:Yn,side:qo});for(const h of[l,r])h.alphaTest=e==="near"?.5:.31,h.side=qo;if(l.alphaToCoverage=!n&&e!=="far",c)for(const h of[l,r])Object.assign(h,{defines:c});Wa(l,!1,e,o,n),Wa(r,!0,e,o,n);const f=new yt(s,l);return f.customDepthMaterial=r,f.castShadow=!0,f.receiveShadow=!0,f.frustumCulled=!1,f.visible=!1,{mesh:f,buffer:d,geometry:s,array:d.array,count:0,capacity:t}}const Yt=96;function dl(e){const t=e.length/ke;let a=1/0,o=1/0,n=-1/0,i=-1/0;for(let u=0;u<t;u++){const m=e[u*ke],x=e[u*ke+2];m<a&&(a=m),m>n&&(n=m),x<o&&(o=x),x>i&&(i=x)}t||(a=o=n=i=0);const s=Math.floor((n-a)/Yt)+1,d=Math.floor((i-o)/Yt)+1,c=new Uint32Array(t),l=new Uint32Array(s*d+1);for(let u=0;u<t;u++)c[u]=Math.floor((e[u*ke+2]-o)/Yt)*s+Math.floor((e[u*ke]-a)/Yt),l[c[u]+1]++;for(let u=0;u<s*d;u++)l[u+1]+=l[u];const r=l.slice(0,s*d),f=new Float32Array(e.length);for(let u=0;u<t;u++)f.set(e.subarray(u*ke,u*ke+ke),r[c[u]]++*ke);const h=[],p=[];for(let u=0;u<s*d;u++){if(l[u]===l[u+1])continue;let m=[1/0,1/0,1/0],x=[-1/0,-1/0,-1/0],b=0;for(let k=l[u];k<l[u+1];k++){const g=k*ke,v=f[g],y=f[g+1]+f[g+4]*.5,M=f[g+2];m=[Math.min(m[0],v),Math.min(m[1],y),Math.min(m[2],M)],x=[Math.max(x[0],v),Math.max(x[1],y),Math.max(x[2],M)],b=Math.max(b,Math.max(f[g+4],f[g+5])+3)}h.push(l[u],l[u+1]),p.push(m[0],m[1],m[2],x[0],x[1],x[2],b)}return{data:f,cells:Uint32Array.from(h),boxes:Float32Array.from(p)}}function fl(e,t,a,o){const{data:n,cells:i,boxes:s}=dl(t),d=n.length/ke,c=a?28:60,l=a?25:160,r=a?0:200,f=a?120:480,h=a?1100:1500,p=a?[Ee.broadleaf,Ee.pine,Ee.cypress,Ee.olive]:[Ee.broadleaf,Ee.pine,Ee.cypress,Ee.olive,Ee.poplar,Ee.willow,Ee.shrub],u=new Map(p.map(B=>[B,Kt("near",l,0,o,a,B)])),m={lobe:Kt("lobe",a?1:4200,0,o,a),mid:Kt("mid",d,a?-1:1,o,a),far:Kt("far",d,a?-1:0,o,a)},x=[...u.values(),...Object.values(m)],b=new ja;b.name="Alberi",b.userData.sets={...m,near:u},b.userData.atlas=o;for(const B of x)b.add(B.mesh);e.add(b);const k=new Gn,g=new $o,v=new ie(1/0,0,0),y=new ie,M=new ie,F=new ie;let w=0,T=!0,L=!1;const q=Math.cos((a?3:1.4)*Math.PI/180),D=a?9:4,j=a?.05:.025;function C(B,A,P){const V=B.projectionMatrix.elements,R=V[0]+V[5]*7.3;B.getWorldDirection(y);const{x:S,y:_,z:$}=B.getWorldPosition(F);if(!P&&!T&&!L&&R===w&&y.dot(M)>q&&(S-v.x)**2+(_-v.y)**2+($-v.z)**2<D*D)return;v.set(S,_,$),M.copy(y),w=R,k.setFromProjectionMatrix(g.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));const H=k.planes.map(U=>[U.normal.x,U.normal.y,U.normal.z,U.constant]);for(const U of x)U.count=0;const N=[];for(let U=0;U<i.length;U+=2){const X=U*3.5,z=s[X],K=s[X+1],Z=s[X+2],ee=s[X+3],G=s[X+4],ne=s[X+5],Me=s[X+6],ge=Math.max(z-S,0,S-ee),J=Math.max(K-_,0,_-G),qe=Math.max(Z-$,0,$-ne),Ue=Math.sqrt(ge*ge+J*J+qe*qe);if(Ue>h+350+Me)continue;let Ae=!0;if(!T){const xe=Me+Ue*j;let de=!1;for(let oe=0;oe<6;oe++){const re=H[oe],se=re[0]>0?ee:z,he=re[1]>0?G:K,we=re[2]>0?ne:Z;if(re[0]*se+re[1]*he+re[2]*we+re[3]<-xe){de=!0;break}const ye=re[0]>0?z:ee,be=re[1]>0?K:G,_e=re[2]>0?Z:ne;re[0]*ye+re[1]*be+re[2]*_e+re[3]<xe&&(Ae=!1)}if(de)continue}for(let xe=i[U];xe<i[U+1];xe++){const de=xe*ke,oe=n[de],re=n[de+1],se=n[de+2],he=oe-S,we=re-_,ye=se-$,be=Math.sqrt(he*he+we*we+ye*ye);if(be>h+350*n[de+6])continue;let _e=m.far;if(!T){if(!Ae){const ce=Math.max(n[de+4],n[de+5])+3+be*j;let ve=!0;for(let lt=0;lt<6;lt++){const Qe=H[lt];if(Qe[0]*oe+Qe[1]*(re+n[de+4]*.5)+Qe[2]*se+Qe[3]<-ce){ve=!1;break}}if(!ve)continue}if(be<c&&u.has(n[de+3])){N.push(de,be);continue}_e=be<r&&m.lobe.count<m.lobe.capacity?m.lobe:be<f?m.mid:m.far}const st=_e.count++*ke,Be=_e.array;for(let ce=0;ce<ke;ce++)Be[st+ce]=n[de+ce]}}const I=N.length/2,E=Array.from({length:I},(U,X)=>X);I>l&&E.sort((U,X)=>N[2*U+1]-N[2*X+1]),E.forEach((U,X)=>{const z=N[2*U],K=N[2*U+1],Z=X<l?u.get(n[z+3]):K<r&&m.lobe.count<m.lobe.capacity?m.lobe:K<f?m.mid:m.far,ee=Z.count++*ke,G=Z.array;for(let ne=0;ne<ke;ne++)G[ee+ne]=n[z+ne]}),L=T||P,T=!1;for(const U of x)U.geometry.instanceCount=U.count,U.mesh.visible=U.count>0,U.buffer.clearUpdateRanges(),U.buffer.addUpdateRange(0,Math.max(1,U.count)*ke),U.buffer.needsUpdate=!0}const O=e.onBeforeRender;e.onBeforeRender=function(...B){O.apply(this,B);const[A,,P]=B;if(A.shadowMap.needsUpdate){const V=e.children.filter(R=>R.isDirectionalLight&&R.castShadow&&R.shadow.needsUpdate);if(V.length===1&&V[0].color.getHex()===0)return C(P,V[0].shadow.camera,!0);T=!0}C(P,P,!1)}}Re("vernice",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute vec2 kind;
      varying float vKind; varying vec3 vLocal; varying float vDust;
      `+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        vKind=kind.x;
        vLocal=position;
        #ifdef USE_INSTANCING
          vDust=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);
        #else
          vDust=.5;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb=kind.x<.5?instanceColor.rgb:color.rgb*color.rgb;
        #else
          vColor.rgb=color.rgb*color.rgb;
        #endif`),t.fragmentShader=`varying float vKind; varying vec3 vLocal; varying float vDust;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
      `+t.fragmentShader.replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
        float kind=floor(vKind+.5);
        bool isPaint=kind<.5, isGlass=abs(kind-1.)<.5, isTyre=abs(kind-7.)<.5, isTrim=abs(kind-2.)<.5, isRim=abs(kind-8.)<.5;
        specularStrength=isPaint?1.:isGlass?1.8:isRim||abs(kind-3.)<.5?1.4:abs(kind-4.)<.5?1.6:isTyre||isTrim||kind>8.5?.15:.5;
        // Fine dust on the lower body, and a few streaks behind the arches.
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
          vec3 env=mix(street,mix(houses,sky,smoothstep(.06,.4,R.y)),smoothstep(-.25,.02,R.y));
          float fresnel=pow(1.-ndv,4.);
          float mirror=0.;
          bool glass=kind>.5 && kind<1.5;
          if (kind<.5) mirror=.1+.62*fresnel+.2*smoothstep(.2,.95,up);
          else if (glass) mirror=.03+.9*pow(1.-ndv,4.5);
          else if (abs(kind-3.)<.5 || abs(kind-8.)<.5) mirror=.3+.5*fresnel;
          else if (abs(kind-4.)<.5 || abs(kind-5.)<.5) mirror=.1+.6*fresnel;
          else if (kind<2.5 || abs(kind-7.)<.5) mirror=.015+.1*fresnel;
          vec3 base=outgoingLight;
          if (glass) {
            // Glass is nearly black from outside. The sky shows only where the ray leaves upwards; houses opposite are dark.
            env=mix(street*.5,mix(houses*.2,sky*.9,smoothstep(.12,.55,R.y)),smoothstep(-.2,.04,R.y));
            // Behind it: the dashboard a little lighter than the seats, whose head rests stand out against the rear window.
            vec3 inside=vec3(.012,.013,.015)+.02*smoothstep(1.,1.5,vLocal.y);
            inside+=.018*smoothstep(.16,.0,abs(vLocal.y-.98))*step(.2,vLocal.x);
            float seat=smoothstep(.14,.0,abs(abs(vLocal.z)-.4)-.1)*smoothstep(.9,1.05,vLocal.y)*(1.-smoothstep(1.12,1.25,vLocal.y));
            inside=mix(inside,vec3(.006),seat);
            base=inside*(.4+.6*skyL.g)+reflectedLight.directSpecular;
          }
          outgoingLight=mix(base,env,clamp(mirror,0.,.95));
          // Contact with the ground: the lower body is in the shadow of the car itself.
          float down=mix(.32,1.,smoothstep(.15,.62,vLocal.y));
          outgoingLight*=kind<1.5?down:mix(.7,1.,down);
        }
        #include <opaque_fragment>`)}});Re("ombra-auto",e=>{e.onBeforeCompile=t=>{t.vertexShader=`varying vec2 vBlob;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlob=position.xz;`),t.fragmentShader=`varying vec2 vBlob;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(vBlob);
      float e=pow(pow(q.x,3.)+pow(q.y,3.),1./3.);
      diffuseColor.a*=.95*(1.-smoothstep(.6,1.,e));`)}});const Ie=e=>{const t=e.toFixed(4);return t.includes(".")?t:t+"."},[Tt,Pt]=Ja(0,0),[Ro,Eo]=Ja(1,0),Ra=e=>`vec2[${e.length}](${e.map(([t,a])=>`vec2(${Ie(t)},${Ie(a)})`).join(",")})`,Jo=`
vec2 squareTilt=vec2(0.);
float sqHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float sqNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(sqHash(i),sqHash(i+vec2(1.,0.)),f.x),mix(sqHash(i+vec2(0.,1.)),sqHash(i+1.),f.x),f.y);
}
vec2 squareFrame(vec2 p) {
  p-=vec2(${Ie(Tt)},${Ie(Pt)});
  vec2 side=vec2(${Ie(Ro-Tt)},${Ie(Eo-Pt)});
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
  const vec2 lane[${co.length}]=${Ra(co)};
  float off=1e3, along=0., run=0.;
  for (int i=0;i<${co.length-1};i++) {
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
  const vec2 edge[${jt.length}]=${Ra(jt)};
  bool hit=false;
  for (int i=0;i<${jt.length};i++) {
    vec2 a=edge[i], b=edge[i==0?${jt.length-1}:i-1];
    if ((a.y>p.y)!=(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) hit=!hit;
  }
  return hit?vec4(squarePaving(p,px),1.):vec4(0.);
}
`,bn="normal=normalize(normal+mat3(viewMatrix)*vec3(squareTilt.x,0.,squareTilt.y));",kn=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`)};Re("piazza-ciottoli",e=>{e.onBeforeCompile=t=>{kn(t),t.fragmentShader=`varying vec3 vSpot;
`+Jo+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float px=clamp(.55*max(length(dFdx(vSpot.xz)),length(dFdy(vSpot.xz))),.001,.7);
        diffuseColor.rgb*=squarePaving(vSpot.xz,px);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+bn)},e.customProgramCacheKey=()=>"piazza-ciottoli"});Re("piazza-lastre",e=>{e.onBeforeCompile=t=>{kn(t),t.fragmentShader=`varying vec3 vSpot;
`+Jo+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      diffuseColor.rgb+=vec3(.075,.072,.062)*smoothstep(.55,.95,spots)*fine*smoothstep(.3,.8,broad);`)},e.customProgramCacheKey=()=>"piazza-lastre"});Re("colature",e=>{const t=e.onBeforeCompile;e.onBeforeCompile=(o,n)=>{t.call(e,o,n),o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 from=vSpot.xz-vec2(${Ie(Tt)},${Ie(Pt)});
        float h=vSpot.y-${Ie(ti)}, x=dot(vSpot.xz,vec2(${Ie(Ro-Tt)},${Ie(Eo-Pt)}));
        const vec4 ledges=vec4(17.2,9.05,6.92,4.92);
        float stain=0.;
        // Only on the front of the church, not on its sides.
        if (dot(from,vec2(${Ie(Eo-Pt)},${Ie(Tt-Ro)}))>-.4) for (int i=0;i<4;i++) {
          float below=ledges[i]-h, reach=.5+2.3*patches(vec2(x*2.3,float(i)*7.));
          if (below>0. && below<reach) stain=max(stain,(1.-below/reach)*smoothstep(.45,.8,patches(vec2(x*5.5,h*.25+float(i)*3.))));
        }
        diffuseColor.rgb*=1.-vec3(.36,.38,.4)*stain;
      }`)};const a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+"-colature"});const hl=[".2,.2,.2",".15,.15,.145",".25,.235,.205",".2,.195,.18",".27,.245,.2",".25,.18,.115",".09,.12,.04",".2,.17,.085"],pl=[.22,.26,.33,.28,.2,.25,.2,.235],ul=`normal=normalize(mix(normal,normalize(mat3(viewMatrix)*vec3(0.,1.,0.)),.85*gRoad));
`,vl=`
  {
    vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
    float hx=clamp(dFdx(gHeight),-.25,.25), hy=clamp(dFdy(gHeight),-.25,.25);
    vec3 r1=cross(sy,normal), r2=cross(normal,sx);
    float det=dot(sx,r1);
    vec3 grad=sign(det)*(hx*r1+hy*r2);
    normal=normalize(abs(det)*normal-grad*.004*(1.-smoothstep(25.,70.,length(vViewPosition))));
  }`,ml=`
uniform sampler2D groundClasses;
uniform sampler2D groundDetail;
const vec2 groundOrigin=vec2(${tt.west}.,${tt.north}.);
const ivec2 groundCells=ivec2(${tt.columns},${tt.rows});
const vec3 groundAlbedo[8]=vec3[8](${hl.map(e=>`vec3(${e})`).join(",")});
const float groundLuma[8]=float[8](${pl.join(",")});
float gHeight=0.;
float gTurf=0.;
float gConcrete=0.;
float groundByte(ivec2 c) {
  c=clamp(c,ivec2(0),groundCells-1);
  // The picture runs from north to south, the texture from south to north.
  return floor(texelFetch(groundClasses,ivec2(c.x,groundCells.y-1-c.y),0).r*255.+.5);
}
// Brightness of the micro-relief of a class, centred on zero.
float groundGrain(int k, vec4 d) {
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
  if (k==2 || k==3) return c*(1.+.2*(a-.5)+.12*(b-.5));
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
// The ground of the class raster at a point: colour, relative brightness of the sheet there, share of the point that the raster knows.
vec3 groundNear(vec2 p, out float luma, out float known, float dist) {
  // From afar one square is enough, and no grain.
  if (dist>450.) {
    float far=groundByte(ivec2(floor((p-groundOrigin)*.5+(vec2(n2(p*.37),n2(p*.37+9.))-.5)*1.2)));
    int k=int(mod(far,8.)+.5);
    known=k>0?1.:0.;
    luma=groundLuma[k];
    gHeight=0.;
    gTurf=step(128.,far);
    gConcrete=0.;
    return groundPatches(k,groundAlbedo[k],n2(p*.16+3.7),n2(p*.65+9.1));
  }
  vec2 g=(p-groundOrigin)*.5-.5;
  ivec2 i=ivec2(floor(g));
  vec2 f=g-vec2(i);
  vec4 raw=vec4(groundByte(i),groundByte(i+ivec2(1,0)),groundByte(i+ivec2(0,1)),groundByte(i+ivec2(1,1)));
  vec4 kind=mod(raw,8.);
  vec4 coded=mod(floor(raw/8.),16.);
  vec4 flag=step(128.,raw);
  vec4 wall=mix(-.2-.4*(4.-coded),(min(coded,8.)-5.)*.25,step(4.5,coded));
  // The same maps at three scales, so that something shows at every distance: fine grain, clumps and patches.
  #ifdef GROUND_PHONE
  vec4 d=texture2D(groundDetail,p/2.6)-.5;
  #else
  vec4 d=(texture2D(groundDetail,p/1.3)-.5)*.8+(texture2D(groundDetail,mat2(.62,.37,-.37,.62)*p/4.7+.37)-.5)*1.1+(texture2D(groundDetail,p/19.)-.5)*1.3;
  #endif
  float na=n2(p*.16+3.7), nb=n2(p*.65+9.1);
  // The borders between squares follow the noise: patches, not a staircase.
  vec2 w=f+(vec2(n2(p*.9),n2(p*.9+31.7))-.5)*1.1+vec2(d.r,d.g)*.9;
  w=smoothstep(.4,.6,clamp(w,0.,1.));
  vec4 share=vec4((1.-w.x)*(1.-w.y),w.x*(1.-w.y),(1.-w.x)*w.y,w.x*w.y)*step(.5,kind);
  float total=share.x+share.y+share.z+share.w;
  known=smoothstep(0.,.4,total);
  vec3 color=vec3(0.);
  float relief=0.;
  luma=0.;
  if (total>.001) {
    share/=total;
    float r,l;
    for (int m=0;m<4;m++) {
      float s=m==0?share.x:m==1?share.y:m==2?share.z:share.w;
      if (s<.002) continue;
      color+=s*groundCorner(m==0?kind.x:m==1?kind.y:m==2?kind.z:kind.w,d,na,nb,p,r,l);
      relief+=s*r;
      luma+=s*l;
    }
  }
  gHeight=relief;
  gTurf=dot(share,flag);
  gConcrete=dot(share,step(2.5,kind)*(1.-step(3.5,kind)));
  // Where a wall meets the ground: a strip of earth and weeds along its foot.
  float away=mix(mix(wall.x,wall.y,f.x),mix(wall.z,wall.w,f.x),f.y);
  float foot=(1.-smoothstep(.12,.62,away+(nb-.5)*.55))*step(0.,away+.3)*(1.-smoothstep(40.,80.,dist));
  vec3 dirt=vec3(.2,.15,.1)*(.7+.6*d.g);
  vec3 weeds=vec3(.06,.1,.028)*(.8+.8*d.r);
  color=mix(color,mix(dirt,weeds,smoothstep(.55,.75,n2(p*5.1+2.))),foot*.8);
  return color;
}
`;Re("terreno",(e,t,a,o,n=!1)=>{e.customProgramCacheKey=()=>`terrain-${a.length}-${o}-${n}`,e.onBeforeCompile=i=>{i.uniforms.sheet={value:new Ao(t.x,t.z,t.width,t.depth)},i.vertexShader=`uniform vec4 sheet; varying vec2 vGround;
`+i.vertexShader.replace("#include <uv_vertex>","vMapUv = .5+((modelMatrix*vec4(position,1.)).xz-sheet.xy)/vec2(sheet.z,-sheet.w);").replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = (modelMatrix*vec4(position,1.)).xz;`),o&&Object.assign(i.uniforms,{streetIndex:le("strade-indice"),streetData:le("strade-dati"),groundClasses:le("suolo-classi"),groundDetail:le("suolo-dettaglio")});const s=a.map(({photo:d,area:c,opacity:l},r)=>(i.uniforms[`overlayMap${r}`]=le(d),i.uniforms[`overlayArea${r}`]={value:new Ao(c.x,c.z,c.width,c.depth)},i.uniforms[`overlayOpacity${r}`]=l?le(l):{value:1},`if (overlayOpacity${r}>0.) {
        vec4 r=overlayArea${r};
        float edge=min(r.z*.5-abs(vGround.x-r.x),r.w*.5-abs(vGround.y-r.y));
        if (edge>0.) {
          vec2 uv=vec2(.5+(vGround.x-r.x)/r.z,.5-(vGround.y-r.y)/r.w);
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(overlayMap${r},uv).rgb,overlayOpacity${r}*smoothstep(0.,30.,edge));
        }
      }`)).join(`
`);i.fragmentShader=`#define ON_GROUND
      varying vec2 vGround;
      ${a.map((d,c)=>`uniform sampler2D overlayMap${c}; uniform vec4 overlayArea${c}; uniform float overlayOpacity${c};`).join(`
`)}
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      ${o?(n?`#define GROUND_PHONE
`:"")+ml:""}
      ${o?Ls:""}
      ${o?Jo:""}
      `+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      ${s}
      {
        float dist=length(vViewPosition);
        float luma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        ${o?`float classLuma, known;
        vec3 classed=groundNear(vGround,classLuma,known,dist);
        // The sheet only says how much lighter or darker than the average of its class the ground is.
        classed*=mix(1.,clamp(luma/classLuma,.45,1.6),.8);
        // From the air the sheet itself comes back in part, without its cast: the borders of the classes soften and the woods brighten.
        classed=mix(classed,diffuseColor.rgb*vec3(1.05,.92,.68),.55*smoothstep(180.,600.,dist));
        // Concrete on a steep bank is a retaining wall: streaks of water run down it.
        vec3 faceNormal=transpose(mat3(viewMatrix))*normalize(vNormal);
        float faceSteep=1.-clamp(faceNormal.y,0.,1.);
        float streak=n2(vec2(dot(vGround,vec2(-faceNormal.z,faceNormal.x))*4.,dot(vGround,faceNormal.xz)*.12))*.65+.35*n2(vec2(dot(vGround,vec2(-faceNormal.z,faceNormal.x))*17.,3.));
        classed*=1.-.42*streak*smoothstep(.2,.35,faceSteep)*gConcrete*(1.-smoothstep(60.,160.,dist));
        // The large pitches (the flag of the class raster) are saturated green on the sheet: they keep it, with the grain of a lawn.
        float turf=gTurf*smoothstep(1.15,1.45,diffuseColor.g/max(diffuseColor.r,.01));
        vec3 sheet=diffuseColor.rgb*max(.5,1.+gHeight*.5);
        diffuseColor.rgb=mix(mix(diffuseColor.rgb,classed,known),sheet,turf);`:`
        float woody=1.-smoothstep(.07,.16,luma);
        float far=smoothstep(120.,900.,dist)*(1.-smoothstep(3000.,7000.,dist));
        float crowns=(n2(vGround*.16+1.7)-.5)*.5+(n2(vGround*.42+8.3)-.5)*.35;
        diffuseColor.rgb*=1.+crowns*woody*(.45+far)*(.4+far);`}
        ${o?`diffuseColor.rgb=streets(diffuseColor.rgb,vGround,dist);
        vec4 square=squareGround(vGround,clamp(.55*max(length(dFdx(vGround)),length(dFdy(vGround))),.001,.7));
        diffuseColor.rgb=mix(diffuseColor.rgb,square.rgb,square.a);`:""}
      }`),o&&(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+bn+ul+(n?"":vl)))}});Re("acqua",(e,t)=>{const a=o=>({value:new $t(o)});e.onBeforeCompile=o=>{Object.assign(o.uniforms,{seconds:le("secondi"),lips:{value:Array.from({length:64},(n,i)=>new St(...t[i]??[-1,0]))},deep:a("#424637"),shallow:a("#958264"),horizon:a("#deebef"),zenith:a("#779ac1"),foamColor:a("#e4ebe5")}),o.vertexShader=`varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      attribute float depth; attribute float lane;
      `+o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 river = uv; vDepth = depth; vLane = lane;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vWater = (modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`uniform float seconds; uniform vec2 lips[64]; uniform vec3 deep, shallow, horizon, zenith, foamColor;
      varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      `+o.fragmentShader.replace("#include <color_fragment>",`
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
        #include <opaque_fragment>`)}});Re("lastricato",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float style; varying float vStyle; varying vec2 vStone;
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
      }`)}});Re("ciottoli-ad-anello",(e,t,a)=>{e.onBeforeCompile=o=>{o.vertexShader=`varying vec2 paving;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 paving=(modelMatrix*vec4(position,1.)).xz-vec2(`+t+","+a+");"),o.fragmentShader=`varying vec2 paving;
`+o.fragmentShader.replace("#include <color_fragment>",`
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
    `)}});Re("stralli",(e,t)=>{e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a*=min(.6,75./distance(cameraPosition,vec3(${t.map(o=>o.toFixed(2))})));`)},e.customProgramCacheKey=()=>"stralli-"+t});const Se=new URLSearchParams(location.search),gl=location.pathname;window.addEventListener("popstate",()=>{location.pathname!==gl&&location.reload()});const at=new Za,zn=50;let Ea=0;function Et(e){const t=Ea=Math.max(Ea,Math.round(e));Y("loading-progress").value=t,Y("loading-percent").textContent=t+"%"}at.onProgress=(e,t,a)=>Et(zn*t/a);function zo(e,t){return Et(e),Y("loading-phase").textContent=t,new Promise(a=>requestAnimationFrame(()=>setTimeout(a,0)))}function xl(e){return Et(e),rn()}async function wl(e,t){at.itemStart(e);try{const a=await fetch("./"+e);if(!a.ok)throw new Error("Dati mancanti · "+e);return await t(a)}finally{at.itemEnd(e)}}function yl(e,t=!1){return Zo("./data/"+e+".webp",at,t)}const Mo=e=>new URL("./data/"+e+".webp",location.href).href;async function bl(){const e=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=e||innerWidth<700,a=Y("rotate"),o=matchMedia("(orientation:portrait)");let n=0,i=!0,s=()=>{};function d(){const W=e&&o.matches;W&&!a.open?(s(),a.showModal()):!W&&a.open&&a.close(),n=0}a.addEventListener("cancel",W=>W.preventDefault()),o.addEventListener("change",d),window.addEventListener("resize",d),d();const c=new Xn({canvas:Y("view"),alpha:!1,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.shadowMap.type=Qn;const l=new Zn,r=new Ga(59,1,.4,13500),f=Se.has("scala")?te(Number(Se.get("scala"))||1,.3,1):void 0,h=f===void 0&&t&&(!Se.has("check")||Se.has("dinamica"))?Ts():null;let p=f??1;const u=()=>p*Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)));function m(){c.setPixelRatio(u()),c.setSize(innerWidth,innerHeight,!1),r.aspect=innerWidth/innerHeight,r.fov=te(59/Math.min(1,r.aspect)**.35,59,80),r.updateProjectionMatrix()}window.addEventListener("resize",m),m();const x=c.domElement;x.addEventListener("webglcontextlost",()=>Mn("Grafica sospesa. Ricarica la scena per riprendere il volo.")),x.addEventListener("webglcontextrestored",()=>location.reload()),Rr();const b=le("secondi");b.value=0;const k=es(c,r,t,b),g=Ma(c,at,t),v=["city","corso","collegamento","nord","est","valley"],y=Promise.all([...v.map(W=>g.load(W)),g.load("sky",!1)]);y.catch(()=>{});const M="citta/",F=new URL("./"+M,location.href).href,w=Di(F),T=async(W,Q)=>{at.itemStart(W);try{return await Q(W)}finally{at.itemEnd(W)}},L=await wl(M+(t?li:ci),W=>W.json()),{files:q}=L,D=!t&&L.pages?.length?$a(()=>import("./pagine-BkrY9DiQ.js"),__vite__mapDeps([2,1,3,4,5,6,7,8]),import.meta.url).catch(W=>{console.warn("Uso le anteprime per i dettagli locali",W)}):void 0,j=T(L.blocks[0].file,W=>w.read(W));j.catch(()=>{});let C=()=>{};const O=new Promise(W=>{C=W}).then(()=>fetch(F+q.mappa)).then(W=>W.blob()).then(W=>createImageBitmap(W)),[B,A,P,V,R]=await Promise.all([T("branches.webp",()=>Gt("foglie",_a,Mo("branches"),t)).then(La),Wi(L.textures,yl,W=>Zo(F+W,at)),T(q.collisioni,w.plain),T(q.piante,w.read),T(q.strade,w.read)]);await zo(zn,"Preparazione del terreno…");const S=await y,_=S.pop();g.dispose();const $=new Map(v.map((W,Q)=>[W,S[Q]]));for(const[W,Q]of $)Q.colorSpace=Ct,Q.anisotropy=4,le(W).value=Q;_.colorSpace=Ct,_.wrapS=Ka,await Sa(c,[B,...A.filter(W=>W!==null),...$.values(),_]);const H=le("ovest"),N=le("ovest-opacita");H.value=$.get("valley"),N.value=0;let I,E;function U(W,Q){const He=Math.max(0,Math.abs(W-Ut.x)-Ut.width/2),je=Math.max(0,Math.abs(Q-Ut.z)-Ut.depth/2);if(E||Math.hypot(He,je)<=950)return E??=(()=>{const me=Ma(c,new Za,t);return me.load("ovest").finally(me.dispose)})().then(async me=>(me.colorSpace=Ct,me.anisotropy=4,await Sa(c,[me]),H.value=me,I=performance.now(),!0)).catch(me=>(console.error("Impossibile caricare l’ortofoto ovest",me),!1))}const X={offsets:Float32Array.from(R.streams["long:4"]),segments:R.streams["float:32"]};Fs(X),Ar();const z=Ri(L,A,W=>$.get(W),L.textures),{hour:K,day:Z}=Br(Se),{sky:ee,light:G,setTime:ne,shade:Me}=Xr(l,t,_,K,Z);l.add(...Ui(L)),fl(l,V.streams["float:40"],t,B),await zo(60,"Preparazione degli edifici…");const ge=wr(P),J=new cs(ge.floor,[],it),qe=$s(X),Ue=(W,Q)=>qe(W,Q,7)&&ge.footway(W,Q)>ge.floor(W,Q)+.06;let Ae=(W,Q)=>!1;const xe=Promise.all([Gt("classi",Es,Mo("suolo")),w.plain(q.coperto)]).then(([W,Q])=>(Ae=jr(Q),Rs(W))),de=Qs(l,ge.floor,(W,Q)=>qe(W,Q,.9)||Ae(W,Q)||ge.obstacle(W,Q)>-1/0||Ue(W,Q),t,xe,Gt("foglie",_a,Mo("erba"),!1).then(La));Object.assign(J.airspace,ge);const oe=new Oi(l,L,z,w.read,t?{ask:150,drop:350}:{ask:300,drop:600});D?.then(W=>{W&&(oe.pages=new W.Pages(L,z,W.pageSource(c,F),Q=>c.initTexture(Q)))}),await oe.open(j);let re=!1;const se=()=>w.plain(q.cielo).then(W=>Gt("cielo",qr,W)).then(Tr).then(()=>{re=!0},W=>console.warn(W));Se.has("check")&&(await se(),za(0,!0),await de);const he=k.compile(ji(L,z),l);function we(W,Q="centro"){J.reset(W,Q),c.shadowMap.needsUpdate=!0,n=0}const ye=bs(J,r,fs(O),we,K,ne),be=Se.get("view")?.split(",").map(Number),_e=Number(Se.get("t")),st=Se.get("luogo"),Be=st==="piazza-bilotti"?rt.find(W=>W.name==="Piazza Bilotti"):[...dt,...ft,...ht].find(W=>W.id===st),ce=Se.has("corso")?"corso":"centro",ve=Se.has("piedi");if(ve&&(Se.has("tour")||!be&&!Be&&ce==="centro")){const W=Wt.find(Q=>Q.id===Se.get("piedi"))??Wt[0];J.land(It(W.at)),Se.has("tour")&&J.walker&&(J.walker.guided=W.at)}else if(Se.has("tour"))we(0,ce),J.elapsed=0;else if(be?.length===5&&be.every(Number.isFinite)){const[W,Q,He,je,me]=be,[pt,lo]=ls(it,W,He);we({x:pt,y:te(Q,180,550),z:lo,heading:je,pitch:te(me,-90,90)}),ve&&J.land()&&(J.pose.pitch=te(me,-88,75))}else Be?(we(Be.pose),ve&&J.land(Be.walk)):ve&&ce==="corso"?(we(0,"corso"),J.land(rt[0].walk)):Number.isFinite(_e)&&we(te(_e,0,Xe),ce);async function lt(W,Q){we(W,Q),await Qe()}async function Qe(W,Q){const{x:He,y:je,z:me}=J.pose;G(He,me,c.shadowMap,performance.now(),oe),oe.update(new ie(He,je,me)),await oe.settled(W,Q),c.shadowMap.needsUpdate=!0}Se.has("check")&&Object.assign(window,{sim:{flight:J,renderer:c,scene:l,camera:r,blocks:oe,downloaded:()=>w.total.bytes,visit:lt,settle:Qe,walkAt:It,setTime:ne,resolution:()=>({scale:p,level:h?.level}),waitForWest:()=>U(J.pose.x,J.pose.z)??Promise.resolve(!1),westOpacity:()=>N.value}}),s=ye.input.clear,await Qe(Se.has("check")?void 0:120,W=>Et(62+30*W)),await zo(94,"Preparazione della vista…"),await he,await xl(98),document.addEventListener("visibilitychange",()=>{ye.input.clear(),n=0});let ea=J.walker,ta=-1/0,oa=!1;c.setAnimationLoop(W=>{const Q=n?(W-n)*.001:0;if(n=W,a.open||ye.paused()||document.hidden){n=0;return}if(h){Q===0&&h.interrupt();const aa=Q>0?h.frame(Q*1e3):h.scale;aa!==p&&(p=aa,m())}Q>0&&J.step(J.elapsed===null?Math.min(Q,.1):Q,ye.input.read());const He=J.walker?.12:.4;r.near!==He&&(r.near=He,r.updateProjectionMatrix());const{x:je,y:me,z:pt,heading:lo,pitch:Sn}=J.pose;U(je,pt),I!==void 0&&(N.value=te((W-I)/420,0,1),N.value===1&&(I=void 0));const Cn=J.walker&&J.walker===ea&&Q>0;r.position.set(je,Cn?me+(r.position.y-me)*Math.exp(-Q*17):me,pt),ea=J.walker,r.rotation.set(Sn*We,-lo*We,0,"YXZ"),ee.position.copy(r.position),G(je,pt,c.shadowMap,W,oe),W-ta>120&&(oe.update(r.position),ta=W,oe.failures>=12&&!oa&&ye.say("I dettagli della città non arrivano · Controlla la rete o ricarica la pagina",9e3),oa=oe.failures>=12),oe.stale(W,J.speed<1)&&(c.shadowMap.needsUpdate=!0),i||oe.pages?.frame(),b.value+=Math.min(.1,Q),re&&za(W),k(l,oe,Me,me-J.floor(je,pt)),i&&(i=!1,Et(100),Y("loading").hidden=!c.getContext().isContextLost(),Y("hud").hidden=Se.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),C(),re||se(),n=0),ye.update(W,Q)})}function Mn(e){const t=Y("loading");if(t.hidden=!1,Y("loading-meter").hidden=!0,Y("loading-phase").textContent=e,!t.querySelector("button")){const a=document.createElement("button");a.className="primary",a.textContent="Riprova",a.onclick=()=>location.reload(),t.appendChild(a);const o=document.createElement("a");o.href="./index.html?sito",o.textContent="Torna al sito",t.appendChild(o)}}bl().catch(e=>{console.error(e),Mn("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});export{Dr as t,Fr as w};
