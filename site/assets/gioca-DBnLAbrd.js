const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-CXuI6Cxv.js","./three-BiNbasmO.js","./pagine-DgaJlWG8.js","./modulepreload-polyfill-B5Qt9EMX.js","./preload-helper-PPVm8Dsz.js","./links-D89TUpeR.js","./geo-BjWIKCOo.js","./gps-CEH0fPxO.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as Ua}from"./preload-helper-PPVm8Dsz.js";import{C as Et,V as se,E as Ln,Q as _n,M as Eo,D as ro,T as ja,L as Dn,a as Wn,b as In,c as Uo,d as St,P as Rn,G as Oa,B as Na,e as jo,I as Oo,f as Va,g as wt,h as Co,S as qo,i as Ba,j as $n,k as nt,l as No,m as En,n as Ha,o as Un,U as Vo,R as jn,H as Ga,p as Bo,q as Ho,r as On,F as Nn,W as na,s as Vn,t as Bn,u as Ct,v as Hn,w as Gn,x as Ka,y as ia,z as Kn,A as Qt,J as Ya,K as Yn,N as Xa,O as Xn,X as Qn,Y as Qa,Z as Za,_ as Ao,$ as Go,a0 as Fe,a1 as Zn,a2 as Jn,a3 as ei,a4 as Ja,a5 as ti,a6 as oi,a7 as ai}from"./three-BiNbasmO.js";import{d as fe,o as xt,e as vt,f as yt,h as Oe,i as Ko,j as it,n as Ft,k as Lt,a as ni,l as ii,m as Ut}from"./links-D89TUpeR.js";import{r as Re,d as si,c as ri,a as Zt,l as fo,o as jt,s as en,p as li}from"./geo-BjWIKCOo.js";import{d as ci}from"./gps-CEH0fPxO.js";const te=(e,t=0,o=1)=>Math.min(o,Math.max(t,e)),ze=(e,t,o)=>e+(t-e)*o,_t=e=>te(e)**2*(3-2*te(e));function To(e,{x:t,z:o,cols:a,rows:n,step:i}){return(r,d)=>{const c=te((r-t)/i,0,a-1),l=te((d-o)/i,0,n-1),s=Math.min(Math.floor(c),a-2),f=Math.min(Math.floor(l),n-2),h=f*a+s,p=c-s,u=l-f;return p+u<=1?e[h]*(1-p-u)+e[h+1]*p+e[h+a]*u:e[h+a+1]*(p+u-1)+e[h+1]*(1-u)+e[h+a]*(1-p)}}const sa=e=>te(e*.52-.52,-1.2,4.2);function di(e,t,o,a){let n=1/0,i;for(let r=Math.max(1,t-4);r<=Math.min(e.length-1,t+5);r++){const d=e[r-1],c=e[r],l=c.x-d.x,s=c.z-d.z,f=te(((o-d.x)*l+(a-d.z)*s)/Math.max(.001,l*l+s*s)),h=o-d.x-f*l,p=a-d.z-f*s,u=Math.hypot(h,p);if(u>=n)continue;n=u;const m=p*l-h*s>0?1:0,g=e.at(-1).along===0?1:0,y=ze(d.along,c.along,f),k=m===g&&y>-11&&y<40,x=d.walls?.[m],v=c.walls?.[m];i={from:u,side:m,y:ze(d.y,c.y,f),half:ze(d.half,c.half,f),wall:!k&&x&&v?[ze(x[0],v[0],f),ze(x[1],v[1],f)]:void 0}}return i}function fi(e,t,o,a){const n=[];for(const[i,r]of t){const{from:d,y:c,half:l,wall:s}=di(i,r,o,a),f=d-l,h=s?d-s[0]-1.5:-1;s&&h>=0?e=Math.max(e,ze(s[1]-.27,e,_t((h-1)/3))):n.push(s?Math.min(e,c+sa(f)):ze(Math.min(e,c+sa(f)),e,_t((f-3)/4)))}return Math.min(e,...n)}function hi(e,t,o){const{x:a,z:n,cols:i,rows:r,step:d,heights:c,waterAbove:l,banks:s,channels:f,owner:h,index:p}=e,u=To(c,e),m=To(l,e),g=(v,b)=>Math.min(r-2,Math.floor((b-n)/d))*i+Math.min(i-2,Math.floor((v-a)/d)),y=(v,b)=>s[g(v,b)]===1;return{ground:(v,b)=>{if(!o(v,b))return t(v,b);const M=u(v,b);if(!y(v,b))return M;const _=new Map,w=g(v,b);for(const T of[w,w+1,w+i,w+i+1])h[T]&&_.set(f[h[T]-1],p[T]);return fi(M,_,v,b)},floor:(v,b)=>{if(!o(v,b))return-1/0;const M=m(v,b);return M>0?u(v,b)+M:-1/0},bank:y}}const pi="indice-6a524a4c49f80b.json",ui="indice-6d8d303ef2a11a.json",vi=({zone:e,at:t})=>[t,...e].join(),mi=1,gi=2,xi=4,yi=8,Po=new Map,ho=new Map;function ae(e){return ho.has(e)||ho.set(e,{value:null}),ho.get(e)}function Pe(e,t){if(Po.has(e))throw new Error("Ricetta già presente · "+e);return Po.set(e,t),(o,...a)=>((o.userData.recipe??=[]).push([e,...a]),t(o,...a),o)}function wi(e,t){for(const[o,...a]of t){const n=Po.get(o);if(!n)throw new Error("Ricetta sconosciuta · "+o);n(e,...a)}return e.userData.recipe=t,e}const bi=e=>{const{r:t,g:o,b:a}=new Et(e);return`vec3(${t.toFixed(4)},${o.toFixed(4)},${a.toFixed(4)})`},bt=(e,t)=>`const vec3 ${e}[${t.length}]=vec3[${t.length}](${t.map(bi).join(",")});`,ki=["#4d5b48","#5d4a3b","#6a403a","#b9b6ae","#8c8a84","#d6d3ca","#a89c8a","#3d4247"],zi=["#f3f1ea","#e6dcc6","#6b4a34","#33363a"],Mi=["#8c8a84","#6e7377","#c9c5bb","#5e5147","#4a5b4f","#a39a8c","#d3b979","#3f4347"],Si=["#4a3426","#33363a","#5a4a3a","#6d7378"],Ci=["#d8d6d0","#8d9094","#6d4d36","#3f5545","#b9b3a6","#7b7e80"],qi=`
  attribute vec4 bay;
  flat varying vec4 vBay;
  varying vec2 vWall;
  varying vec3 vWorld;
`,Ai=`
  vBay=bay;
  vWall=uv;
  vWorld=(modelMatrix*vec4(transformed,1.)).xyz;
`,Ti=`
uniform sampler2D panorama;
uniform float panoramaOffset;
vec3 clouds(vec3 ray) {
  float azimuth=atan(ray.z,ray.x);
  vec2 uv=vec2(panoramaOffset-.5+azimuth*.15915494,asin(clamp(ray.y,0.,1.))*.63661977);
  return textureLod(panorama,uv,1.5).rgb*vec3(.85,1.02,1.06);
}
`,Pi=`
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
${bt("shutterPalette",ki)}
${bt("framePalette",zi)}
${bt("rollerPalette",Mi)}
${bt("doorPalette",Si)}
${bt("garagePalette",Ci)}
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
`,Fi=e=>`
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
`,Li=new Map,ra=32,tn=`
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
    #endif`};new Et(.5,.37,.28);Pe("intemperie",(e,t)=>{e.onBeforeCompile=o=>{o.vertexShader=`varying vec3 vSpot;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(o.uniforms.patina=ae("patina")),o.fragmentShader=`uniform sampler2D patina;
`+tn+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Xt[t])},e.customProgramCacheKey=()=>"weather-"+t});const po=64;Pe("celle",(e,t)=>{const o=e.onBeforeCompile;e.onBeforeCompile=(n,i)=>{o.call(e,n,i),t&&(n.uniforms.historic=ae("plaster"),n.uniforms.patina=ae("patina"),n.fragmentShader=`uniform sampler2D historic;
`+n.fragmentShader.replace(Xt.render,`if (vMapUv.y<4.) { ${Xt.plaster}
        } else { ${Xt.render} }`)),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        ${t?`if (vMapUv.y<4.) {
          vec2 plasterUv=vMapUv;
          if (plasterUv.x<0.) {
            float firstPlain=floor(-plasterUv.x/${ra}.)-1.;
            plasterUv.x=mod(-plasterUv.x,${ra}.)-.5;
            vec2 wall=vec2(.02,.895)+.085*fract(8.*plasterUv);
            vec2 texel=8.*(1.-plasterUv.y)>=firstPlain?wall:plasterUv;
            diffuseColor*=textureGrad(historic,texel,dFdx(plasterUv),dFdy(plasterUv));
          } else diffuseColor*=texture2D(historic,plasterUv);
        } else`:""} {
        float atlasRow=floor(vMapUv.y/32.), down=vMapUv.y-atlasRow*32., u=vMapUv.x;
        // Negative u carries the distance to the threshold, in fractions of a storey.
        float code=u<0. ? ceil(-u/${po}.) : 0.;
        u+=code*${po}.;
        float column=u+floor(down)*4., scaleV=1.;
        float entrance=floor(atlasRow/8.);
        atlasRow=mod(atlasRow,8.);
        if (entrance>.5 && down>=24.) {
          atlasRow=7.;
          column=entrance<1.5?mod(u,4.):2.*entrance+mod(u,2.);
          down-=24.;
          float foot=code>0.?(code-1.)/${po}.:1., head=max(0.,foot-1.);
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
      }`)};const a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+(t?"-mixed-cells":"-cells")});function on(e){e.uniforms.panorama=ae("panorama"),e.uniforms.panoramaOffset=ae("panorama-offset"),e.fragmentShader=Ti+e.fragmentShader}Pe("prospetto",(e,t)=>{e.onBeforeCompile=o=>{o.uniforms.signs=ae("insegne"),o.vertexShader=qi+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Ai),o.fragmentShader=Pi+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Fi(t)),on(o)},e.customProgramCacheKey=()=>"prospetto"+(t?"-phone":"")});Pe("parapetti",e=>{e.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vSpot;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=tn+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      diffuseColor.rgb=c;`),on(t)},e.customProgramCacheKey=()=>"parapetti"});function _i(e,t){return Li.set(e,t),ae(e).value=t,t}const uo=2048,vo=4096,Di=9,la=new Ln,Wi=new _n;new Eo;const ca=new se,da=new se,Ii=new Eo;function Ri(e,t,o){const a=Di*t;return ca.set(e[a]/100,e[a+1]/100,e[a+2]/100),la.set(e[a+4]/uo,e[a+3]/uo,e[a+5]/uo,"YXZ"),da.set(e[a+6]/vo,e[a+7]/vo,e[a+8]/vo),o.compose(ca,Wi.setFromEuler(la),da)}function $i(e,t){const o=new Float32Array(16*t);for(let a=0;a<t;a++)Ri(e,a,Ii).toArray(o,16*a);return o}function Ei(e){const t=new Worker(new URL(""+new URL("lettore-D_7YJnVe.js",import.meta.url).href,import.meta.url),{type:"module"}),o=new Map,a={bytes:0};let n=0;t.onmessage=({data:{id:r,content:d,bytes:c,error:l}})=>{const{resolve:s,reject:f}=o.get(r);o.delete(r),a.bytes+=c??0,d?s(d):f(new Error(l))},t.onerror=r=>{for(const{reject:d}of o.values())d(new Error("Lettura dei blocchi interrotta · "+r.message));o.clear()};const i=(r,d)=>new Promise((c,l)=>{const s=++n;o.set(s,{resolve:c,reject:l}),t.postMessage({id:s,url:e+r,plain:d})});return{total:a,read:r=>i(r),plain:r=>i(r,!0)}}const Ui={MeshLambertMaterial:Uo,MeshPhongMaterial:In,MeshBasicMaterial:Wn,LineBasicMaterial:Dn};async function ji(e,t,o){return Promise.all(e.map(async({picture:a,photo:n,file:i,raw:r,name:d,settings:c,repeat:l})=>{const s=a?await t(a):i?await o(i):r?new ro(Uint8Array.from(atob(r.data),f=>f.charCodeAt(0)),r.width,r.height):new ja;return Object.assign(s,c),l&&s.repeat.set(...l),r&&(s.needsUpdate=!0),d&&_i(d,s),n?null:s}))}function Oi({materials:e},t,o,a){return e.map(({type:n,params:i,maps:r,recipe:d})=>{const c=new Ui[n];for(const[l,s]of Object.entries(i)){const f=c[l];f instanceof Et||f instanceof St?f.fromArray(s):c[l]=s}for(const[l,s]of Object.entries(r))c[l]=t[s]??o(a[s].photo);return d?wi(c,d):c})}const qt=e=>(e.onUpload(()=>{e.array=null}),e);function Ni({streams:e},t,o){const a={};for(const[n,i]of Object.entries(t)){const[r,d]=n.split(":"),c=e[n],l=Number(d)/c.BYTES_PER_ELEMENT,s=c.subarray(i*l,(i+o)*l);if(c instanceof Float32Array)a[r]=qt(new jo(s,l));else{const f=qt(new $n(s,l));a[r]=new nt(f,3,0,!0),r==="position"&&(a.fine=new nt(f,2,2,!0))}}return a}function Vi(e,t,o){const{header:{materials:a,geometries:n,meshes:i,common:r=[]},streams:d}=e,c=new Map,l=({geometry:s,index:[f,h,p]})=>{const{at:u,count:m,sphere:g}=n[s],y=JSON.stringify(u),k=new Na;c.has(y)||c.set(y,Ni(e,u,m));for(const[x,v]of Object.entries(c.get(y)))k.setAttribute(x,v);return k.setIndex(qt(new jo(d[f].subarray(h,h+p),1))),k.boundingSphere=new qo(new se(...g),g[3]),k};return o.push(...r.map(l)),i.map(s=>{const{name:f,material:h,matrix:p,flags:u,order:m,instances:g}=s,y=s.shared?o[s.geometry]:l(s),k=t.get(a[h]);let x;if(g){const v=new Oo(y,k,0),{count:b,at:M,pose:_,tint:w,sphere:T,box:L}=g;v.count=b;const A=_?$i(d["long:36"].subarray(9*M,9*(M+b)),b):d["instances:64"].subarray(16*M,16*(M+b));v.instanceMatrix=qt(new Co(A,16)),w!==void 0&&(v.instanceColor=qt(new Co(d["tints:12"].subarray(3*w,3*(w+b)),3))),v.boundingSphere=new qo(new se(...T),T[3]),v.boundingBox=new Ba(new se(...L),new se(...L.slice(3))),x=v}else x=u&xi?new Va(y,k):new wt(y,k);return f&&(x.name=f),x.castShadow=!!(u&mi),x.receiveShadow=!!(u&gi),x.renderOrder=m??0,p.length===4?x.matrix.makeScale(p[3],p[3],p[3]).setPosition(p[0],p[1],p[2]):x.matrix.fromArray(p),x.matrixAutoUpdate=!1,x.matrixWorld.copy(x.matrix),x.visible=!1,x})}const Bi=({lights:e})=>e.map(({color:t,intensity:o,distance:a,decay:n,at:i})=>{const r=new Rn(new Et(...t),o,a,n);return r.position.set(...i),r});function Hi({programs:e},t){const o=new Oa;for(const{material:a,attributes:n,instanced:i,tinted:r,shaded:d,casts:c}of e){const l=new Na;for(const[f,h]of n)l.setAttribute(f,new jo(new Float32Array(3*h),h));const s=i?new Oo(l,t[a],1):t[a].type.startsWith("Line")?new Va(l,t[a]):new wt(l,t[a]);r&&(s.instanceColor=new Co(new Float32Array(3),3)),s.receiveShadow=!!d,s.castShadow=!!c,s.frustumCulled=!1,o.add(s)}return o}const mo=e=>new Ba(new se(e[0],e[1],e[2]),new se(e[3],e[4],e[5]));class Gi{failures=0;bytes=0;pages;present;state;retry;missed;away;slack;zones;near;common=[];boxes;lit=new Set;arrivals=0;partial=!1;drawn=-1/0;coming=0;eye=new se(1/0,0,0);scene;index;materials;gates;read;reach;constructor(t,o,a,n,i){this.scene=t,this.index=o,this.read=n,this.reach=i;const{blocks:r,gates:d}=o;this.materials=new Map(o.materials.map(({id:c},l)=>[c,a[l]])),this.gates=new Map(d.map((c,l)=>[vi(c),l])),this.present=r.map(()=>[]),this.state=r.map(()=>"absent"),this.retry=r.map(()=>0),this.missed=r.map(()=>0),this.away=new Float32Array(r.length),this.slack=new Float32Array(r.length),this.near=new Uint8Array(d.length),this.zones=d.map(({zone:c})=>c.length===4?new qo(new se(...c),c[3]):mo(c)),this.boxes=r.map(c=>c.cast?mo(c.box):null)}async open(t){this.state[0]="coming",this.place(0,await t)}get loaded(){return this.state.filter(t=>t==="here").length}get pending(){return this.missing(1/0)+(this.pages?.pending??0)}missing(t){return this.wanted().filter(o=>this.state[o]!=="here"&&!this.retry[o]&&(t===1/0||this.slack[o]<0&&this.away[o]<t)).length}wanted(){const t=[];for(let o=1;o<this.state.length;o++)(this.lit.has(o)||this.slack[o]<this.reach.ask)&&t.push(o);return t}update(t){this.eye.copy(t),this.slack.fill(1/0),this.away.fill(1/0);const{gates:o}=this.index;for(let a=0;a<o.length;a++){const n=this.zones[a].distanceToPoint(t),{at:i,blocks:r}=o[a];for(const d of r)this.away[d]=Math.min(this.away[d],n),this.slack[d]=Math.min(this.slack[d],n-i)}this.fetch();for(let a=1;a<this.state.length;a++)this.state[a]==="here"&&this.slack[a]>this.reach.drop&&!this.lit.has(a)&&this.drop(a);this.pages?.update(t,a=>this.state[a]==="here")}fetch(){const t=performance.now(),o=this.wanted().filter(n=>this.state[n]==="absent"&&this.retry[n]<=t),a=n=>this.slack[n]<0?this.away[n]:this.slack[n]<this.reach.ask?1e4+this.slack[n]:1e5;o.sort((n,i)=>a(n)-a(i));for(const n of o){if(this.coming>=10)break;this.ask(n)}}async ask(t){this.state[t]="coming",this.coming++;try{const o=await this.read(this.index.blocks[t].file);this.place(t,o),this.retry[t]=this.missed[t]=this.failures=0}catch(o){console.warn(o instanceof Error?o.message:o),this.failures++,this.state[t]="absent",this.retry[t]=performance.now()+15e3*2**Math.min(this.missed[t]++,4)}finally{this.coming--}this.fetch()}place(t,o){const a=Vi(o,this.materials,this.common),n=o.header.gates.map(i=>this.gates.get(i)+1);this.present[t]=a.map((i,r)=>{const{gates:d,flags:c,box:l}=o.header.meshes[r];return this.scene.add(i),{mesh:i,gates:d.map(s=>Math.sign(s)*n[Math.abs(s)-1]),hidden:!!(c&yi),box:i.castShadow&&l?mo(l):void 0}}),this.state[t]="here",this.bytes+=this.index.blocks[t].bytes,this.present[t].some(i=>i.box)&&this.arrivals++}drop(t){const o=new Set(this.common);for(const{mesh:a}of this.present[t]){a.removeFromParent();const{geometry:n}=a;o.has(n)||n.dispose(),a instanceof Oo&&a.dispose()}this.present[t]=[],this.state[t]="absent",this.bytes-=this.index.blocks[t].bytes}shine(t){this.lit.clear(),this.boxes.forEach((o,a)=>{o&&t.intersectsBox(o)&&this.lit.add(a)}),this.eye.x<1/0&&this.update(this.eye)}lacking(){return[...this.lit].some(t=>this.state[t]!=="here"&&!this.retry[t])}stale(t,o){return!this.arrivals||this.lacking()?!1:this.partial||t-this.drawn>(o?500:5e3)}cast(t,o=!1){o||(this.arrivals=0,this.partial=this.lacking(),this.drawn=performance.now());for(const a of this.present)for(const{mesh:n,box:i}of a)n.visible=n.castShadow=!!i&&t.intersectsBox(i)}seen(t){const{gates:o}=this.index;for(let a=0;a<o.length;a++)this.near[a]=Number(this.zones[a].distanceToPoint(t)<o[a].at&&o[a].blocks.every(n=>this.state[n]==="here"));for(const a of this.present)for(const{mesh:n,gates:i,hidden:r}of a)n.visible=!r&&i.every(d=>d>0?this.near[d-1]===1:this.near[-d-1]===0)}async settled(t=1/0,o){const a=this.missing(t);for(let n=a;n>0;n=this.missing(t))o?.(1-n/a),await new Promise(i=>setTimeout(i,15));this.pages?.update(this.eye,n=>this.state[n]==="here")}}const fa=-1353.9,ha=-2248.4,an=106,pa=110,nn=Math.PI/180,ua=Math.sin(an*nn),va=Math.cos(an*nn),Ki=[252.97,252.54,251.71,250.7,249.53,248.35,247.18,246,244.71,243.77],sn=[253.02,252.88,252.68,252.28,251.8,251.25,250.65,250.1,249.6,249.12,248.5],Yi=[256.6,257,257.7,257.6,257.55,257.35,256.4],mt=13,rn=68,Jt=(e,t)=>{const o=Math.max(0,Math.min(t/12,e.length-1.0001)),a=Math.floor(o);return ze(e[a],e[a+1],o-a)},Xi=e=>Jt(Ki,e),ln=(e,t)=>[(e-fa)*ua-(t-ha)*va,(e-fa)*va+(t-ha)*ua],Ot=(e,t,o,a)=>_t(Math.min(1,Math.max(0,Math.min(e-t,o-e)/a)));function Qi(e){return(t,o)=>{const[a,n]=ln(t,o);if(a<-8||a>124||n<-17||n>22)return e(t,o);const i=e(t,o);return n<mt?ze(i,Jt(sn,a),Ot(a,-8,124,8)*Ot(n,-17,mt+4,4)):ze(i,Jt(Yi,a),Ot(a,-8,rn+6,6)*Ot(n,mt-5,22,5))}}function Zi(e){const t=Xi,o=(i,r,d)=>{const[c,l]=ln(i,r);return c>=0&&c<=(d?pa+6:pa)&&Math.abs(l)<(d?10:4)?t(c)-(d?.45:0):d&&c>-6&&c<rn+4&&l>=mt-1&&l<mt+4?l<mt+2.4?Math.min(e(i,r),Jt(sn,c)-.3):e(i,r)-.3:e(i,r)};return{terrain:(i,r)=>o(i,r,!0),floor:(i,r)=>o(i,r,!1),bed:t}}function Ji(e){return t=>{if(t<=e[0][0])return e[0][1];for(let o=1;o<e.length;o++){if(t>e[o][0])continue;const[a,n]=e[o-1],[i,r]=e[o];return n+(r-n)*(t-a)/(i-a)}return e[e.length-1][1]}}function es(e,t,o){let a=0,n=1/0,i=0,r=0;for(let d=1;d<e.length;d++){const c=e[d-1],l=Math.hypot(e[d][0]-c[0],e[d][1]-c[1]),s=(e[d][0]-c[0])/l,f=(e[d][1]-c[1])/l,h=(t-c[0])*s+(o-c[1])*f,p=(o-c[1])*s-(t-c[0])*f,u=Math.max(d>1?-h:0,d<e.length-1?h-l:0,0),m=Math.hypot(p,u);m<n&&(n=m,i=a+Math.max(d>1?0:h,Math.min(d<e.length-1?l:h,h)),r=p),a+=l}return{s:i,t:r}}function ts({axis:e,w:t,length:o,start:a,end:n,ya:i,yb:r,ha:d,hb:c,profile:l},s,f){const{s:h,t:p}=es(e,s,f);return h<-a||h>o+n||Math.abs(p)>t/2-.45?-1/0:h<0?i+(d-i)*(-h/a):h>o?r+(c-r)*((h-o)/n):l(h)}function os(e){return(t,o)=>{let a=-1/0;for(const n of e)a=Math.max(a,ts(n,t,o));return a}}const as=.01,ns=(e,t,o,a=e(t,o))=>Math.hypot(e(t+.2,o)-a,e(t,o+.2)-a)>.16;function is({inside:e,blocked:t,deck:o,floor:a,ground:n,banks:i,trunk:r,steps:d,sidewalk:c}){return(l,s)=>{if(!e(l,s)||t(l,s)>-1/0)return-1/0;const f=o(l,s);if(f>-1/0)return f;const h=a(l,s);if(i(l,s)>-1/0||h>n(l,s)+.01||r(l,s))return-1/0;const p=d(l,s);return p<=h&&ns(a,l,s,h)?-1/0:Math.max(h,p,c(l,s))}}const ss=1,Je=["plain","overhead","tread","barrier","furniture","posts"],ma=[3,1,5,9,2,2],rs=["terrain","riverbed","water",...Je,"holes","rasters","trunks","pavements","decks"],ls=[!1,!1,!1,!0,!0,!0],cs=[1,2,3,4,6,8,10,13,17,22,30,40,60,90],ds=Uint8Array.from({length:1021},(e,t)=>1+cs.filter(o=>t>=o).length),Ge=-32768,Yo=[32,8,8],fs=32767,hs=.25;class ne{constructor(t){this.b=t}p=0;get done(){return this.p>=this.b.length}byte(){return this.b[this.p++]}varint(){let t=0,o=1,a;for(;(a=this.b[this.p++])>127;)t+=(a&127)*o,o*=128;return t+a*o}zig(){const t=this.varint();return t%2?-(t+1)/2:t/2}}function ga(e){const t=new ne(e),o=t.varint(),a=Array.from({length:o},()=>t.varint());let n=t.p;return a.map(i=>e.subarray(n,n+=i))}class Ee{constructor(t,o,a){this.lo=t,this.hi=o,this.overflow=a}static of(t,o,a){return new Ee(new ne(t),new ne(o),a)}next(){const t=this.lo.byte()|this.hi.byte()<<8,o=t>=65280?this.overflow.varint():t;return o%2?-(o+1)/2:o/2}}const go=18,xo=20;function ps(e,t,o,a){const{cols:n,rows:i}=e,r=n+4,d=new ne(a[0]),c=a[1],l=new Int16Array(r*(i+2)).fill(Ge),s=new Uint8Array(r*(i+2)),f=new Float32Array(n*i),h=new ne(a[2]),p=new ne(a[3]),[u,m,g,y,k]=t,x=[],v=[];let b=0,M=-1,_=0,w=h.done?-1:h.varint(),T=0,L=0,A=0;for(let C=0;C<i;C++){b+=d.zig(),M+=d.zig(),x.push(b),v.push(M);const O=(C+2)*r+2;for(let B=b;B<=M;B++){const q=O+B,P=l[q-1],V=l[q-r],R=l[q-r-1],S=l[q-r+1],F=l[q-2],E=l[q-2*r];let H=0,N;for(P>Ge&&V>Ge&&R>Ge&&S>Ge&&F>Ge&&E>Ge?(H=ds[s[q-1]+s[q-r]+s[q-r+1]+s[q-2]],N=P+(u*(V-P)+m*(R-P)+g*(S-P)+y*(F-P)+k*(E-P)+32>>6)):N=P>Ge?P:V>Ge?V:0;A<=24;)L|=c[T++]<<24-A,A+=8;const W=Math.clz32(~L);let $;if(W<go){const z=o[H];L<<=W+1,$=W<<z|(z?L>>>32-z:0),L<<=z,A-=W+1+z}else{for(L<<=go,A-=go;A<=24;)L|=c[T++]<<24-A,A+=8;$=L>>>32-xo,L<<=xo,A-=xo}const U=$>>>1^-($&1);l[q]=N+U,s[q]=Math.min(255,Math.abs(U));let X=0;_++===w&&(X=p.zig(),w=h.done?-1:w+1+h.varint()),f[C*n+B]=(l[q]*100+X)/1e3}}const D=x.map((C,O)=>C<=v[O]),j=C=>{for(let O=0;;O++){if(C-O>=0&&D[C-O])return C-O;if(C+O<i&&D[C+O])return C+O}};for(let C=0;C<i;C++){const O=j(C);O!==C?f.copyWithin(C*n,O*n,O*n+n):(f.fill(f[C*n+x[C]],C*n,C*n+x[C]),f.fill(f[C*n+v[C]],C*n+v[C]+1,C*n+n))}return f}function us(e,t){const o=Int32Array.from(e.flatMap(n=>[n,n+1,n+t,n+t+1])).sort(),a=[];for(const n of o)n!==a.at(-1)&&a.push(n);return a}function vs(e,t){const{cols:o,rows:a}=e,n=new ne(t[0]),i=new ne(t[1]),r=new ne(t[2]),d=new Uint8Array(o*a),c=new Uint8Array(o*a),l=new Uint16Array(o*a),s=[];let f=-1;for(;!n.done;)f+=1+n.varint(),d[f]=1,s.push(f);let h=0;for(const _ of us(s,o)){const w=i.varint();c[_]=w,w&&(l[_]=h=h+r.zig())}const[p,u,m,g,y,k,x,v,b]=t.slice(3).map(_=>new ne(_)),M=[];for(let _=p.varint();_>0;_--){const w=p.varint(),T=p.zig()/1e3,L=Object.assign(new Array(w),{weirs:[]});let A=0,D=0,j=0,C=0,O=0,B=0,q=0,P=0,V=0,R=0;for(let S=p.varint();S>0;S--){const F=R+p.varint(),E=p.varint();R=F+E;for(let H=F;H<R;H++){A+=u.zig(),D+=m.zig(),j+=g.zig(),C+=y.zig(),O+=k.zig();const N=x.varint(),W=[void 0,void 0];N&1&&(B+=v.zig(),q+=b.zig(),W[0]=[B/1e3,q/1e3]),N&2&&(P+=v.zig(),V+=b.zig(),W[1]=[P/1e3,V/1e3]),L[H]={x:A/1e3,z:D/1e3,y:j/1e3,half:C/1e3,along:O/1e3,walls:W}}}L[w-1]||(L[w-1]={x:0,z:0,y:0,half:0,along:T}),M.push(L)}return{banks:d,owner:c,index:l,channels:M}}function ms(e,t){const o=new Float32Array(e.cols*e.rows),a=new ne(t[0]),n=new ne(t[1]);let i=-1,r=0;for(;!a.done;)i+=1+a.varint(),r+=n.zig(),o[i]=r/1e3;return o}function gs(e,t){const{grid:o}=e,a=ps(o,e.weights,e.rice,t[0]),n={...o,heights:a,waterAbove:ms(o,t[2]),...vs(o,t[1])},i=o.x+(o.cols-1)*o.step,r=o.z+(o.rows-1)*o.step,d=hi(n,(l,s)=>d.ground(te(l,o.x,i),te(s,o.z,r)),(l,s)=>l>=o.x&&l<=i&&s>=o.z&&s<=r),c=Zi(Qi(d.ground)).floor;return{lattice:n,survey:d,ground:c,floor:((l,s)=>Math.max(c(l,s),d.floor(l,s)))}}function xa(e,t,o){const a=new ne(e[0]),n=new ne(e[1]),i=new ne(e[6]),r=Ee.of(e[2],e[3],i),d=Ee.of(e[4],e[5],i),c=new Int32Array(t+1);let l=new Int32Array(1024),s=new Int32Array(1024),f=0,h=0,p=0,u=0;for(let m=0;m<t;m++){const g=a.varint();if(c[m]=f,f+g>l.length){const y=new Int32Array(Math.max(l.length*2,f+g)),k=new Int32Array(y.length);y.set(l),k.set(s),l=y,s=k}for(let y=0;y<g;y++,f++){const k=n.varint();if(k){l[f]=l[f-k],s[f]=s[f-k];continue}const x=y===0?r:d,v=x.next(),b=x.next();y===0?(l[f]=h+v,s[f]=p+b):o&&y===3?(l[f]=l[f-3]+l[f-1]-l[f-2]+v,s[f]=s[f-3]+s[f-1]-s[f-2]+b):o&&y<3&&c[m]-u>y?(l[f]=l[f-1]+l[u+y]-l[u+y-1]+v,s[f]=s[f-1]+s[u+y]-s[u+y-1]+b):(l[f]=l[f-1]+v,s[f]=s[f-1]+b)}u=c[m],h=l[u],p=s[u]}return c[t]=f,{start:c,xs:l.subarray(0,f),zs:s.subarray(0,f)}}function xs({x:e,z:t,r:o,cols:a,rows:n,nearest:i,heights:r},d,c){const l=te((d-e)/o,0,a-1),s=te((c-t)/o,0,n-1);if(i){const y=r[Math.round(s)*a+Math.round(l)];return y===y?y:-1/0}const f=Math.min(Math.floor(l),a-2),h=Math.min(Math.floor(s),n-2),p=h*a+f,u=l-f,m=s-h,g=u+m<=1?r[p]*(1-u-m)+r[p+1]*u+r[p+a]*m:r[p+a+1]*(u+m-1)+r[p+1]*(1-m)+r[p+a]*(1-u);return g===g?g:-1/0}function ys(e,t){const o=t-1&7,a=t-1>>3===1,n=2**o/32,i=e[0]/100,r=e[1]/100;return{x:i,z:r,r:n,nearest:a,cols:Math.ceil((e[2]/100-i)/n)+1,rows:Math.ceil((e[3]/100-r)/n)+1}}function ws(e,t){const o=Je.map(q=>e.counts[q]),a=o.reduce((q,P)=>q+P,0),n=new Float64Array(a),i=new Uint8Array(a),r=new Float64Array(4*a),d=new Int32Array(a+1),c=new Uint8Array(a),l=Je.map((q,P)=>xa(t[P],o[P],ls[P])),s=xa(t[Je.length],e.counts.holes,!1),f=l.reduce((q,P)=>q+P.xs.length,0),h=new Float64Array(f+s.xs.length),p=new Float64Array(h.length);for(let q=0;q<s.xs.length;q++)h[f+q]=s.xs[q]/100,p[f+q]=s.zs[q]/100;const u=new Map;let m=0,g=0,y=0;Je.forEach((q,P)=>{const{xs:V,zs:R,start:S}=l[P],F=t[P],E=Ee.of(F[7],F[8],new ne(F[9])),H=new ne(F[10]),N=new ne(F[11]);let W=0;for(let $=0;$<o[P];$++,m++){d[m]=g;let U=V[S[$]],X=R[S[$]],z=U,K=X;for(let Z=S[$];Z<S[$+1];Z++,g++){const ee=V[Z],G=R[Z];h[g]=ee/100,p[g]=G/100,ee<U?U=ee:ee>z&&(z=ee),G<X?X=G:G>K&&(K=G)}r[4*m]=U/100,r[4*m+1]=X/100,r[4*m+2]=z/100,r[4*m+3]=K/100,ma[P]&5&&(n[m]=(W+=E.next())/100),i[m]=ma[P];for(let Z=H.varint();Z>0;Z--,y++){const ee=u.get(m)??[];ee.push([f+s.start[y],f+s.start[y+1]]),u.set(m,ee)}P===2&&(c[m]=N.varint())}}),d[a]=g;let k;const x=()=>{const q=new Array(a),P=t[Je.length+1][0],V=new ne(t[Je.length+1][1]);let R=0;for(let S=0;S<a;S++){if(!c[S])continue;const F=ys([0,1,2,3].map(U=>Math.round(r[4*S+U]*100)),c[S]),{cols:E,rows:H}=F,N=new Float32Array(E*H),W=new Int32Array(N.length),$=n[S];for(let U=0,X=0;U<H;U++)for(let z=0;z<E;z++,X++){let K=P[R++];K===255&&(K=V.varint()),W[X]=(z>0&&U>0?W[X-1]+W[X-E]-W[X-E-1]:z>0?W[X-1]:U>0?W[X-E]:0)+(K>>>1^-(K&1)),N[X]=W[X]===fs?NaN:$-W[X]/100}q[S]={...F,heights:N}}return k=q},{x:v,z:b,cols:M,rows:_,step:w}=e.grid,T=Yo[0],L=Math.ceil((M-1)*w/T)+1,A=Math.ceil((_-1)*w/T)+1,D=new Int32Array(L*A+1),j=q=>{for(let P=0;P<a;P++){const V=Math.max(0,Math.floor((r[4*P]-1.3-v)/T)),R=Math.min(L-1,Math.floor((r[4*P+2]+1.3-v)/T)),S=Math.max(0,Math.floor((r[4*P+1]-1.3-b)/T)),F=Math.min(A-1,Math.floor((r[4*P+3]+1.3-b)/T));for(let E=S;E<=F;E++)for(let H=V;H<=R;H++)q(P,E*L+H)}};j((q,P)=>D[P+1]++);for(let q=0;q<L*A;q++)D[q+1]+=D[q];const C=new Int32Array(D[L*A]),O=D.slice(0,L*A);j((q,P)=>{C[O[P]++]=q});function B(q,P,V,R,S){let F=!1;for(let E=q,H=P-1;E<P;H=E++){const N=h[H],W=p[H],$=h[E],U=p[E];W>R!=U>R&&V<($-N)*(R-W)/(U-W)+N&&(F=!F);const X=$-N,z=U-W,K=te(((V-N)*X+(R-W)*z)/(X*X+z*z||1));if((V-N-K*X)**2+(R-W-K*z)**2<S**2)return S>0}return F}return(q,P,V,R,S=!1)=>{const F=Math.floor((q-v)/T),E=Math.floor((P-b)/T);if(F<0||E<0||F>=L||E>=A)return-1/0;const H=S?k??x():void 0;let N=-1/0;for(let W=D[E*L+F];W<D[E*L+F+1];W++){const $=C[W];if(!(i[$]&V)||q<r[4*$]-R||q>r[4*$+2]+R||P<r[4*$+1]-R||P>r[4*$+3]+R)continue;const U=H?.[$],X=U?xs(U,q,P):n[$];X>N&&B(d[$],d[$+1],q,P,R)&&!u.get($)?.some(([z,K])=>B(z,K,q,P,-R))&&(N=X)}return N}}function bs(e,t){const o=e.counts.trunks,a=new Float64Array(o),n=new Float64Array(o),i=new Float64Array(o),r=new ne(t[2]),d=Ee.of(t[0],t[1],r),c=Ee.of(t[3],t[4],r),l=new ne(t[5]),s=new ne(t[6]),f=new ne(t[7]);let h=0,p=0,u=0,m=s.done?-1:s.varint();for(let D=0;D<o;D++){h+=d.next(),p+=c.next(),u+=l.zig();let j=0,C=0;D===m&&(j=f.zig(),C=f.zig(),m=s.done?-1:m+1+s.varint()),a[D]=(h*10+j)/100,n[D]=(p*10+C)/100,i[D]=u/2}const{x:g,z:y,cols:k,rows:x,step:v}=e.grid,b=Yo[1],M=Math.ceil((k-1)*v/b)+1,_=Math.ceil((x-1)*v/b)+1,w=new Int32Array(M*_+1),T=new Int32Array(o);for(let D=0;D<o;D++)T[D]=Math.floor((n[D]-y)/b)*M+Math.floor((a[D]-g)/b),w[T[D]+1]++;for(let D=0;D<M*_;D++)w[D+1]+=w[D];const L=new Int32Array(o),A=w.slice(0,M*_);for(let D=0;D<o;D++)L[A[T[D]]++]=D;return(D,j)=>{const C=Math.floor((D-g)/b),O=Math.floor((j-y)/b);for(let B=Math.max(0,O-1);B<=Math.min(_-1,O+1);B++)for(let q=Math.max(0,C-1);q<=Math.min(M-1,C+1);q++)for(let P=w[B*M+q];P<w[B*M+q+1];P++){const V=L[P];if((D-a[V])**2+(j-n[V])**2<(.29+.024*i[V])**2)return!0}return!1}}function ks(e,t,o){const a=e.counts.sections,{x:n,z:i,cols:r,rows:d,step:c}=e.grid,l=To(t,e.grid),s=new ne(o[0]),f=new ne(o[3]),h=new ne(o[8]),p=Ee.of(o[1],o[2],f),u=Ee.of(o[4],o[5],f),m=Ee.of(o[6],o[7],h),g=Ee.of(o[9],o[10],h),y=[new ne(o[11]),new ne(o[12]),new ne(o[13])],k=new Float64Array(2*a),x=new Float64Array(2*a),v=new Float64Array(2*a),b=new Float64Array(3*a),M=new Uint8Array(a);let _=0,w=0,T=0,L=0,A=0;for(;A<a;)for(let R=s.varint(),S=0;S<R;S++,A++){_+=p.next(),w+=u.next(),T+=m.next(),L+=g.next(),M[A]=S>0?1:0;const F=_/100,E=w/100,H=(_+T)/100,N=(w+L)/100,W=Math.min(hs/Math.hypot(H-F,N-E),.5),$=ze(F,H,W),U=ze(E,N,W);k[2*A]=F,k[2*A+1]=E,x[2*A]=$,x[2*A+1]=U,v[2*A]=H,v[2*A+1]=N,b[3*A]=l(F,E)+y[0].zig()/100,b[3*A+1]=l($,U)+y[1].zig()/100,b[3*A+2]=l(H,N)+y[2].zig()/100}const D=Yo[2],j=Math.ceil((r-1)*c/D)+1,C=Math.ceil((d-1)*c/D)+1,O=new Int32Array(j*C+1),B=R=>{for(let S=1;S<a;S++){if(!M[S])continue;const F=Math.floor((Math.min(k[2*S-2],x[2*S-2],v[2*S-2],k[2*S],x[2*S],v[2*S])-n)/D),E=Math.floor((Math.max(k[2*S-2],x[2*S-2],v[2*S-2],k[2*S],x[2*S],v[2*S])-n)/D),H=Math.floor((Math.min(k[2*S-1],x[2*S-1],v[2*S-1],k[2*S+1],x[2*S+1],v[2*S+1])-i)/D),N=Math.floor((Math.max(k[2*S-1],x[2*S-1],v[2*S-1],k[2*S+1],x[2*S+1],v[2*S+1])-i)/D);for(let W=H;W<=N;W++)for(let $=F;$<=E;$++)R(S,W*j+$)}};B((R,S)=>O[S+1]++);for(let R=0;R<j*C;R++)O[R+1]+=O[R];const q=new Int32Array(O[j*C]),P=O.slice(0,j*C);B((R,S)=>{q[P[S]++]=R});const V=(R,S,F,E,H,N,W,$,U,X,z)=>{const K=($-z)*(F-U)+(U-N)*(H-z);if(!K)return-1/0;const Z=(($-z)*(R-U)+(U-N)*(S-z))/K,ee=((z-H)*(R-U)+(F-U)*(S-z))/K;return Z>=-1e-6&&ee>=-1e-6&&Z+ee<=1+1e-6?Z*E+ee*W+(1-Z-ee)*X:-1/0};return(R,S)=>{const F=Math.floor((R-n)/D),E=Math.floor((S-i)/D);if(F<0||E<0||F>=j||E>=C)return-1/0;let H=-1/0;for(let N=O[E*j+F];N<O[E*j+F+1];N++){const W=q[N],$=W-1;H=Math.max(H,V(R,S,k[2*$],b[3*$],k[2*$+1],x[2*$],b[3*$+1],x[2*$+1],k[2*W],b[3*W],k[2*W+1]),V(R,S,k[2*W],b[3*W],k[2*W+1],x[2*$],b[3*$+1],x[2*$+1],x[2*W],b[3*W+1],x[2*W+1]),V(R,S,x[2*$],b[3*$+1],x[2*$+1],v[2*$],b[3*$+2],v[2*$+1],x[2*W],b[3*W+1],x[2*W+1]),V(R,S,x[2*W],b[3*W+1],x[2*W+1],v[2*$],b[3*$+2],v[2*$+1],v[2*W],b[3*W+2],v[2*W+1]))}return H}}function zs(e){const t=new ne(e[0]),o=[];for(let a=t.varint();a>0;a--){const n=[];let i=0,r=0;for(let k=t.varint();k>0;k--)i+=t.zig(),r+=t.zig(),n.push([i/100,r/100]);const[d,c,l,s,f,h,p]=Array.from({length:7},()=>t.zig()/100),u=[];let m=0,g=0;for(let k=t.varint();k>0;k--)m+=t.zig(),g+=t.zig(),u.push([m/1e3,g/1e3]);let y=0;for(let k=1;k<n.length;k++)y+=Math.hypot(n[k][0]-n[k-1][0],n[k][1]-n[k-1][1]);o.push({axis:n,w:d,length:y,start:c,end:l,ya:s,yb:f,ha:h,hb:p,profile:Ji(u)})}return o}const Ms=e=>{let t;return()=>t??=e()};function Ss(e){const[t,...o]=ga(e),a=JSON.parse(new TextDecoder().decode(t));if(a.version!==ss)throw new Error("Collisioni scritte in un altro formato: "+a.version);const n=o.map(ga),i=h=>n[rs.indexOf(h)],{ground:r,floor:d,lattice:c}=gs(a,[i("terrain"),i("riverbed"),i("water")]),l=ws(a,[...Je.map(i),i("holes"),i("rasters")]),s=Ms(()=>({trunk:bs(a,i("trunks")),sidewalk:ks(a,c.heights,i("pavements")),deck:os(zs(i("decks")))}));return{ground:r,floor:d,obstacle:(h,p)=>l(h,p,1,1.3),footway:is({inside:(h,p)=>a.area.some(([u,m,g,y])=>Math.min(g/2-Math.abs(h-u),y/2-Math.abs(p-m))>=0),blocked:(h,p)=>l(h,p,2,.45),deck:(h,p)=>s().deck(h,p),floor:d,ground:r,banks:(h,p)=>l(h,p,8,.35),trunk:(h,p)=>s().trunk(h,p),steps:(h,p)=>l(h,p,4,as,!0),sidewalk:(h,p)=>s().sidewalk(h,p)})}}const Cs={step:4,coarse:2,low:1.5,high:10,base:150,levels:31,west:fe.x-fe.width/2,north:fe.z-fe.depth/2,columns:Math.ceil(fe.width/4),rows:Math.ceil(fe.depth/4)},{step:qs,coarse:Xo,low:ya,high:Nt,base:As,levels:wa,west:Ts,north:Ps,columns:Dt,rows:lo}=Cs,eo=Math.ceil(Dt/Xo)+1,Qo=Math.ceil(lo/Xo)+1;function Fs(e,t,o){const a=e+t-o,n=Math.abs(a-e),i=Math.abs(a-t),r=Math.abs(a-o);return n<=i&&n<=r?e:i<=r?t:o}function ba(e,t,o,a){const n=new Uint8Array(o);for(let i=0;i<o;i++){const r=i%a;n[i]=e[t+i]+Fs(r?n[i-1]:0,i>=a?n[i-a]:0,r&&i>=a?n[i-a-1]:0)}return n}function Ls(e){const t=Dt*lo,o=eo*Qo,[a,n]=[2*t,2*t+o].map(i=>ba(e,i,o,eo));return{shares:[0,t].map(i=>ba(e,i,t,Dt)),ground:Uint16Array.from(a,(i,r)=>i+256*n[r])}}function Fo(e,t,o,a,n){const i=new ro(e,t,o,a,n);return i.magFilter=i.minFilter=Ha,i.unpackAlignment=1,i.needsUpdate=!0,i}const to=ae("cielo-forza");to.value=0;let ka;function _s(){ae("cielo-visto").value=ae("cielo-suolo").value=Fo(new Uint8Array(4),1,1,Ho,Vo);const e=No;if(!e.aomap_pars_fragment.includes("skySeen")){e.aomap_pars_fragment+=`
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
    vec2 cell=(at.xz-vec2(${Ts}.,${Ps}.))/${qs}.;
    vec2 seen=texture2D(skySeen,cell/vec2(${Dt}.,${lo}.)).rg;
    #ifdef ON_GROUND
    float up=0.;
    #else
    float up=at.y-${As}.-texture2D(skyGround,(cell/${Xo}.+.5)/vec2(${eo}.,${Qo}.)).r;
    #endif
    float sky=up<${Nt}.?mix(seen.r,seen.g,clamp((up-${ya})/${Nt-ya},0.,1.)):mix(seen.g,1.,smoothstep(${Nt}.,${3*Nt}.,up));
    // What the sky does not light is lit by the walls and the ground in front, which are darker and warmer.
    reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.43,.405,.375),vec3(1.),sky*sky*(3.-2.*sky)),skyStrength);
  }
  #endif
  `;for(const t of["lambert","phong"])Object.assign(En[t].uniforms,{skySeen:ae("cielo-visto"),skyGround:ae("cielo-suolo"),skyStrength:to})}}function Ds(e){const{shares:[t,o],ground:a}=Ls(e),n=new Uint8Array(2*t.length);for(let i=0;i<t.length;i++)n[2*i]=t[i]*255/wa,n[2*i+1]=o[i]*255/wa;return{both:n,ground:a}}function Ws({both:e,ground:t}){const o=Uint16Array.from({length:t.reduce((a,n)=>Math.max(a,n),0)+1},(a,n)=>Un.toHalfFloat(n/2));ae("cielo-visto").value=Fo(e,Dt,lo,jn,Vo),ae("cielo-suolo").value=Fo(t.map(a=>o[a]),eo,Qo,Bo,Ga)}function za(e,t=!1){to.value!==1&&(ka??=e,to.value=t?1:Math.min(1,(e-ka)/1e3))}const Lo={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};let Is;async function Rs(){if(typeof createImageBitmap!="function")return!1;try{const e=new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),t=document.createElement("canvas");t.width=1,t.height=2,t.getContext("2d").putImageData(e,0,0);const o=await new Promise(i=>t.toBlob(i)),a=await createImageBitmap(o,Lo),n=t.getContext("2d");return n.clearRect(0,0,1,2),n.drawImage(a,0,0),a.close(),n.getImageData(0,0,1,1).data[2]===255}catch{return!1}}async function $s(e,t){if(!await(Is??=Rs()))return new On().loadAsync(e);const o=await fetch(e);if(!o.ok)throw new Error("Dati mancanti · "+e);let a=await createImageBitmap(await o.blob(),Lo);if(t){const i=await createImageBitmap(a,{...Lo,imageOrientation:"from-image",resizeWidth:a.width+1>>1,resizeHeight:a.height+1>>1,resizeQuality:"high"});a.close(),a=i}const n=new ja(a);return n.flipY=!1,n.needsUpdate=!0,n}async function Zo(e,t,o=!1){t.itemStart(e);try{return await $s(e,o)}finally{t.itemEnd(e)}}function Es(e,t){let o;return Promise.race([t,new Promise((a,n)=>{o=setTimeout(n,e,new Error("Trascodifica senza risposta"))})]).finally(()=>clearTimeout(o))}async function Us(e,t,o=3){try{if(typeof WebAssembly!="object")throw new Error("WebAssembly non disponibile");const{KTX2Loader:a}=await Ua(async()=>{const{KTX2Loader:l}=await import("./KTX2Loader-CXuI6Cxv.js");return{KTX2Loader:l}},__vite__mapDeps([0,1]),import.meta.url),n=new a(t).setTranscoderPath("./basis/").setWorkerLimit(o).detectSupport(e),{astcHDRSupported:i,...r}=n.workerConfig;if(!Object.values(r).some(Boolean))throw new Error("Nessun formato di texture compressa supportato");const d=n.init();return d.catch(()=>{}),{loader:n,decode:async l=>(await d,new Promise((s,f)=>n.parse(l,s,f)))}}catch(a){console.warn("Texture compresse non disponibili · "+(a instanceof Error?a.message:a))}}function Ma(e,t,o){const a="./data/";let n=o?Us(e,t):void 0;async function i(r,d){const c=a+"telefono/"+r+".ktx2";t.itemStart(c);let l;try{const s=await fetch(c);if(!s.ok)throw new Error("Dati mancanti · "+c);l=await s.arrayBuffer()}finally{t.itemEnd(c)}return Es(2e4,d.decode(l))}return{async load(r,d=!0){const c=await n;if(c)try{return await i(r,c)}catch(l){console.warn("Uso l’immagine WebP al posto della texture compressa · "+r+" · "+(l instanceof Error?l.message:l))}return Zo(a+r+".webp",t,o&&d)},dispose(){n?.then(r=>r?.loader.dispose()),n=void 0}}}function cn(){const{scheduler:e}=globalThis;return e?.yield?e.yield():new Promise(t=>{const{port1:o,port2:a}=new MessageChannel;o.onmessage=()=>{o.close(),t()},a.postMessage(null)})}async function Sa(e,t){for(const o of t)e.initTexture(o),o.image.close?.(),o.isCompressedTexture&&(o.mipmaps=[]),await cn()}const js=65535,Os=32;function Ns(){const e=No;e.color_vertex.includes("color.rgb")||(e.color_vertex=e.color_vertex.replace("vColor *= color;",`vColor *= color;
 vColor.rgb *= color.rgb;`),e.morphtarget_pars_vertex+=`
#define COMPACT_POSITIONS
attribute vec2 fine;
`,e.begin_vertex=e.begin_vertex.replace("vec3 transformed = vec3( position );",`vec3 transformed = vec3( position );
    #ifdef COMPACT_POSITIONS
      uint bits = uint( fine.y * 65535. + .5 );
      transformed += vec3( float( bits & 31u ), float( ( bits >> 5u ) & 31u ), float( ( bits >> 10u ) & 31u ) ) / ${Os*js}.;
    #endif`))}const dn=["base","service","street","roundabout","single","avenue","motorway","magna","umberto","stadi","bus","aisle","paving","steps","mancini"],fn=1.6,Vs={origin:[-2190,-2189],axis:[.929,-.371],rects:[[-19,19,-22.9,-5.1]],size:[.24,.16],color:[.236,.224,.205]},Bs=[Vs,{origin:[-2468.03,-2678.95],axis:[.952,-.306],rects:[[0,27,-.3,30],[25,39,23,41]],size:[.22,.13],color:[.277,.236,.192]}];function Hs({origin:e,axis:t,rects:o,size:a,color:n}){const[i,r]=t,d=Math.max(...o.map(([s,f,h,p])=>Math.max(s*s,f*f)+Math.max(h*h,p*p)))+100,c=(s,f,h)=>`band(uv.${s}-(${((f+h)/2).toFixed(3)}),${((h-f)/2).toFixed(3)},px)`,l=o.map(([s,f,h,p])=>`apron=max(apron,${c("x",s,f)}*${c("y",h,p)});`);return`{
    vec2 court=point-vec2(${e});
    if (dot(court,court)<${d.toFixed(2)}) {
      vec2 uv=vec2(dot(court,vec2(${i},${r})),dot(court,vec2(${-r},${i})));
      float apron=0.;
      ${l.join(`
`)}
      vec3 paving=vec3(${n})*slabs(uv,vec2(${a}),px);
      ground=mix(ground,paving*(.73+.5*n2(uv*.32)),fade*apron);
    }
  }`}const Wt=16,_o=1024,hn=fe.x-fe.width/2,pn=fe.z-fe.depth/2,Do=Math.ceil(fe.width/Wt),un=Math.ceil(fe.depth/Wt),Gs=`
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

vec3 streets(vec3 ground, vec2 point, float range, float steep) {
  vec2 gx=dFdx(point), gy=dFdy(point);
  float px=clamp(.55*max(length(gx),length(gy)),.001,.7);
  ivec2 cell=ivec2(floor((point-streetOrigin)/streetCell));
  if (range>620. || any(lessThan(cell,ivec2(0))) || any(greaterThanEqual(cell,streetGrid))) return ground;
  float fade=1.-smoothstep(350.,620.,range);
  ${Bs.map(Hs).join(`
`)}
  int i=cell.x+streetGrid.x*cell.y, first=streetAt(i), last=streetAt(i+1);
  float best=-100., edge=-100., radius=0., across=0., along=0., zebra=0., crossing=100.;
  float branch=-100., mainDepth=-100., cap=0.;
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
    if (k<0) {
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
  if (walk) width=kind==road_mancini?(across>0.?${fn}:.23):.38;
  if (kind==road_motorway) width=.55;
  if (median) width=4.8;
  float cover=smoothstep(-width-.055-lateral,-width+.055+lateral,edge)*fade;
  if (!walk && !median)
    cover*=1.-smoothstep(.10,.31,steep)*(1.-smoothstep(.0,.63*radius,edge));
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
    float roundabout=length(point-vec2(-1381.1,-2259.1));
    base=mix(.078,base,smoothstep(29.,50.,roundabout));
    float lane=kind==road_single || radius<2.6?0.:radius*.51;
    float tracks=band(abs(dist-lane)-.79,.25,.32);
    mat2 bias=mat2(.113,.06,-.06,.113);
    float grit=(textureGrad(groundDetail,bias*point,bias*gx,bias*gy).a-.5)*2.4;
    // Where the road meets a paved place, a pavement or a wall it has a kerb or a concrete channel; against grass, earth and
    // uncultivated land the asphalt crumbles into the verge.
    // Decided for stretches of 9 m, so that a single paved square does not leave a splinter of kerb.
    if (!median && kind!=road_motorway && edge<1.2) {
      vec2 middle=point+outward*(edge+1.5)+heading*((floor(along/9.)+.5)*9.-along);
      float paved=0.;
      for (int i=-1;i<=1;i++) paved+=step(mod(groundByte(ivec2(floor((middle+heading*(3.6*float(i))-groundOrigin)*.5))),8.),3.5);
      kerbed=step(2.5,paved);
    }
    float style=h21(vec2(floor(along/90.),radius));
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
    bool bruzi=kind==road_umberto && point.x> -265. && point.x< -180.;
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
    sidewalk=mix(sidewalk,median?.5*kerb:mix(channel,kerb,lowKerb),band(edge+mix(.15,.07,lowKerb),mix(.15,.07,lowKerb),lateral));
    sidewalk*=1.+wear*.25+grain*.18;
    float wash=(n2(point*.78)-.5)*.5+(n2(point*3.1)-.5)*.29;
    vec3 verge=mix(ground,vec3(.235,.207,.153)*(.8+.32*grit+.4*wear+.51*grain),.54*smoothstep(-.61,-.02,edge+wash));
    sidewalk=mix(verge,sidewalk,kerbed);
    float ragged=(n2(point*2.3)-.5)*.29+(n2(point*9.)-.5)*.13+.45*wash;
    color=mix(sidewalk,color,smoothstep(-lateral,lateral,edge+ragged*(1.-kerbed)));
    color*=1.-.46*band(edge-.015,.035,lateral)*kerbed;
  }
  gRoad=cover*step(.5,float(kind<road_paving));
  return mix(ground,color,cover);
}
`,Ks=dn.map((e,t)=>`const int road_${e} = ${t};`).join(`
`)+`
      const int streetStride=${_o};
      const ivec2 streetGrid=ivec2(${Do},${un});
      const vec2 streetOrigin=vec2(${hn}.,${pn}.);
      const float streetCell=${Wt}.;
      `+Gs;function Ys({offsets:e,segments:t}){for(const[o,a,n,i]of[["strade-indice",e,1,Bo],["strade-dati",t,4,Ho]]){const r=new ro(a,_o,a.length/(_o*n),i,Nn);r.needsUpdate=!0,ae(o).value=r}}const Xs=fe.x-fe.width/2,Qs=fe.z-fe.depth/2,Ca=Math.ceil(fe.width/8)*8,Zs=Math.ceil(fe.depth),Js=e=>(t,o)=>{const a=Math.floor(t-Xs),n=Math.floor(o-Qs);return a>=0&&n>=0&&a<Ca&&n<Zs&&(e[n*Ca+a>>3]>>(a&7)&1)===1},gt={from:8,to:18,step:.25,start:9},vn="2026-04-22",Vt=39.292*Re,er=16.26,tr=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour:"2-digit",hourCycle:"h23"});function or(e){const t=Math.round(e*60);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function ar(e){const[,t,o="0"]=e.get("ora")?.match(/^(\d{1,2})(?::([0-5]\d))?$/)??[],a=e.get("giorno")??"";return{hour:t===void 0?gt.start:te(Number(t)+Number(o)/60,gt.from,gt.to),day:/^\d{4}-\d{2}-\d{2}$/.test(a)&&Number.isFinite(Date.parse(a))?a:vn}}function nr(e,t=vn){const o=Date.parse(t),a=Number(tr.format(o+12*36e5))-12,n=(o+(e-a)*36e5-Date.UTC(2e3,0,1,12))/864e5,i=(357.529+.98560028*n)*Re,r=(280.459+.98564736*n+1.915*Math.sin(i)+.02*Math.sin(2*i))*Re,d=23.436*Re,c=Math.atan2(Math.cos(d)*Math.sin(r),Math.cos(r)),l=Math.asin(Math.sin(d)*Math.sin(r)),s=(280.46062+360.98564737*n+er)*Re-c,f=Math.asin(Math.sin(Vt)*Math.sin(l)+Math.cos(Vt)*Math.cos(l)*Math.cos(s)),h=Math.atan2(-Math.sin(s),Math.tan(l)*Math.cos(Vt)-Math.sin(Vt)*Math.cos(s));return{altitude:Math.max(f,8*Re),bearing:(h+2*Math.PI)%(2*Math.PI)}}const Ze=new se,ir=[.1,.16,.28],sr=1.41;function rr(){const e=No,t="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )";if(!e.lights_fragment_begin.includes(t))throw new Error("Ombre · versione di Three.js diversa da quella attesa");e.lights_fragment_begin=e.lights_fragment_begin.replace("directLight.color *= ( directLight.visible && receiveShadow ) ? "+t+" : 1.0;",`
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
    #endif`)}function lr(e,t,o,a,n){const i=new ia(16772046),r=i.color.toArray(),d=new Kn(13623541,12364695);i.castShadow=!0;const c=t?1536:4096;i.shadow.mapSize.set(c,c),i.shadow.normalBias=t?.38:.19,i.shadow.bias=-47e-6,e.add(i,i.target,d);const l=new ia(0),s=t?.078:.055;rr(),i.shadow.autoUpdate=l.shadow.autoUpdate=!1,l.castShadow=!0,l.shadow.mapSize.setScalar(t?1024:2048),l.shadow.normalBias=.8*s,l.shadow.bias=-9e-5,e.add(l,l.target);const f=new Qt(1/0,0,0,1);function h({x:w,y:T,z:L},A,D){if(t&&A>4)return f.x=1/0,l.shadow.matrix.makeTranslation(9,9,9),!1;const j=t?40:Math.min(170,56+.9*Math.max(0,A-2)),C=T-A;if(!D&&Math.hypot(w-f.x,C-f.y,L-f.z)<.22*f.w&&Math.abs(j/f.w-1)<.25)return!1;f.set(w,C,L,j),l.target.position.set(w,C+4,L),l.position.copy(l.target.position).addScaledVector(Ze,400),Object.assign(l.shadow.camera,{near:40,far:760,left:-j,right:j,top:j,bottom:-j}),l.shadow.camera.updateProjectionMatrix();for(const O of[l,l.target])O.updateMatrixWorld();return l.shadow.updateMatrices(l),l.shadow.needsUpdate=!0}const p=[xt,vt,yt],u=t?350:120;let m=1/0,g=1/0,y=!1,k=-1/0;function x(w,T,L,A,D){const j=p.filter($=>Oe($,w,T)).at(-1),C=j?.x??Math.round(w/500)*500,O=j?.z??Math.round(T/500)*500;if(C===m&&O===g&&!(y&&A-k>u))return;m=C,g=O,y=!1,k=A;const{x:B,y:q,z:P}=Ze,V=Math.hypot(B,P),R=t?635:685,S=(j?.width??1e3)/2,F=(j?.depth??1e3)/2,E=Math.max(R,(S*Math.abs(P)+F*Math.abs(B))/V+40),H=Math.max(R,(S*Math.abs(B)+F*Math.abs(P))/V+40),N=H*q+(j===vt?50:115)*V,W=Math.max(1100,H*1.35);i.target.position.set(C,j===vt?233:276,O),i.position.copy(i.target.position).addScaledVector(Ze,W),i.target.updateMatrixWorld(),Object.assign(i.shadow.camera,{near:40,far:W*2,left:-E,right:E,top:N,bottom:-N}),i.shadow.camera.updateProjectionMatrix(),i.updateMatrixWorld(),i.shadow.updateMatrices(i),D?.shine(i.shadow.getFrustum()),L.needsUpdate=!0}o.wrapS=Ya,o.colorSpace=Ct,ae("panorama").value=o;const v=ae("panorama-offset"),b=Math.PI*110/180,M=new wt(new Yn(9400,48,31,0,2*Math.PI,0,b),new Xa({side:Xn,depthWrite:!1,uniforms:{clouds:{value:o},offset:v,sun:{value:Ze}},vertexShader:`
      varying vec3 ray;
      varying vec2 coord;
      uniform float offset;
      void main(){
        ray=position;
        coord=vec2(offset-uv.x,1.-${(2*b/Math.PI).toFixed(6)}*(1.-uv.y));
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
      }`}));M.renderOrder=-5,M.frustumCulled=!1,e.add(M);function _(w){const{altitude:T,bearing:L}=nr(w,n);Ze.set(Math.sin(L)*Math.cos(T),Math.sin(T),-Math.cos(L)*Math.cos(T)),v.value=.59509+.5-Math.atan2(Ze.z,Ze.x)/(2*Math.PI);const A=1/Math.sin(T)-sr;i.color.setRGB(...ir.map((j,C)=>r[C]*Math.exp(-j*A)));const D=(.714/Math.sin(T))**.3;i.intensity=4.3*D,d.intensity=2.2*D,y=!0}return _(a),{sky:M,light:x,setTime:_,shade:{wide:i.shadow,close:l.shadow,follow:h}}}const mn=`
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
`,gn=`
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
`,cr=`
  ${mn}
  ${gn}
  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec3 p=pointAt(uv);
    float ao=length(p)<1200.?occlusion(uv,p):1.;
    gl_FragColor=vec4(ao,0.,0.,1.);
  }
`,dr=`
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
`,fr=`
  ${mn}
  #ifdef FILTER_AO
    ${dr}
  #else
    ${gn}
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
`;function hr(e,t,o,a){const n=!o&&e.extensions.has("EXT_color_buffer_float"),i=e.getContext(),r=i.getInternalformatParameter(i.RENDERBUFFER,n?i.RGBA16F:i.SRGB8_ALPHA8,i.SAMPLES),d=new na(1,1,{type:n?Ga:Vo,colorSpace:n?Bn:Ct,depthTexture:new Vn(1,1),samples:o?0:Math.max(0,...r.filter(v=>v<=4))}),c=new St,l=new St,s=new St(t.near,t.far),f={depths:{value:d.depthTexture},clip:{value:s},pixel:{value:c},inverseLens:{value:l}},h=new Hn(2,2);function p(v,b,M={}){const _=new wt(h,new Xa({depthWrite:!1,depthTest:!1,uniforms:{...f,...M},defines:b,fragmentShader:v,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return _.frustumCulled=!1,_}const u=o?{target:new na(1,1,{format:Bo,depthBuffer:!1}),quad:p(cr,{TAPS:6})}:null,m=p(fr,u?{FILTER_AO:1}:{TAPS:24,REFLECTIONS:1},{frame:{value:d.texture},mask:{value:u?.target.texture},viewToWorld:{value:t.matrixWorld},sun:{value:Ze},seconds:a}),g=new Gn,y=new Ka(1,1,.01,.02);e.info.autoReset=!1;const k=(v,b,{wide:M,close:_,follow:w},T)=>{e.getDrawingBufferSize(c),d.setSize(c.x,c.y),u?.target.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const L=t.projectionMatrix.elements;s.set(t.near,t.far),l.set(1/L[0],1/L[5]),e.info.reset(),e.setRenderTarget(d);const A=e.shadowMap.needsUpdate;y.position.copy(t.position),A&&(M.needsUpdate=!0,b.cast(M.getFrustum()),e.render(v,y)),w(t.position,T,A)&&(e.shadowMap.needsUpdate=!0,b.cast(_.getFrustum(),!0),e.render(v,y)),b.seen(t.position),e.render(v,t),u&&(e.setRenderTarget(u.target),e.render(u.quad,g)),e.setRenderTarget(null),e.render(m,g)};async function x(v,b){e.setRenderTarget(d);const M=[e.compileAsync(v,t,b),e.compileAsync(b,t)];u&&(e.setRenderTarget(u.target),M.push(e.compileAsync(u.quad,g))),e.setRenderTarget(null),await Promise.all([...M,e.compileAsync(m,g)])}return Object.assign(k,{compile:x})}const pr=[[-78,-203.5],[-45,-194.5],[-32.6,-191.1],[-26.2,-188.7],[-9,-175],[4,-163],[17.1,-151.9],[23.4,-143.8],[29,-136.9],[41.7,-117.2],[53.7,-95.2],[64.4,-72.9],[72.5,-55.1],[75.5,-42.4],[75.6,-36.5],[71.1,-13.7],[65.8,11.3],[65.6,20],[67.6,29.5],[70.8,35],[73.6,40],[77.6,46.4],[81.6,50.8],[86.6,56.6],[94.6,64.6],[99.8,68.8],[148.5,104.1],[167.3,122.1],[179.8,146.7],[189.7,164],[220,204],[252,247],[283.8,288.3]],ur=[[32.9,-282.7],[26.7,-281.3],[24.3,-277.3],[19.6,-272],[8.7,-262.1],[-4,-254.4],[-17.1,-244.6],[-34,-235],[-38.3,-232.5],[-47,-227.5],[-64.4,-217.1],[-73.2,-213],[-78,-209]],Ve=[...ur,...pr,[284,301],[281,309],[274,318]],Ye=[0];for(let e=1;e<Ve.length;e++)Ye.push(Ye[e-1]+si(Ve[e-1],Ve[e]));const Ne=Ye.at(-1);function yo(e){e=te(e,0,Ne);let t=1;for(;Ye[t]<e;)t++;const o=(e-Ye[t-1])/(Ye[t]-Ye[t-1]),a=Ve[t-1],n=Ve[t];return[ze(a[0],n[0],o),ze(a[1],n[1],o)]}function It(e){const[t,o]=yo(e),a=yo(e-4),n=yo(e+4),i=Math.atan2(n[0]-a[0],a[1]-n[1])/Re,r=_t(1-Math.hypot(t-80,o-48)/23),d=_t((e-Ne+26)/26),c=l=>(l-i+540)%360-180;return{x:t,z:o,heading:i+r*c(111)+d*c(210),pitch:4+r*12+d*15}}function oo(e,t){let o=1/0,a=0;for(let n=1;n<Ve.length;n++){const[i,r]=Ve[n-1],d=Ve[n][0]-i,c=Ve[n][1]-r,l=te(((e-i)*d+(t-r)*c)/(d*d+c*c)),s=Math.hypot(e-i-l*d,t-r-l*c);s<o&&(a=ze(Ye[n-1],Ye[n],l),o=s)}return{distance:o,along:a}}const Rt=[{id:"confluenza",name:"Confluenza",at:0},{id:"telesio",name:"Corso Telesio",at:oo(-44,-194).along},{id:"duomo",name:"Piazza Duomo",at:oo(77,48).along},{id:"rendano",name:"Teatro Rendano",at:Ne}],Wo=1.7;function vr(e,t){const{x:o,z:a,heading:n,pitch:i}=t,r=(c,l,s)=>({x:c,z:l,heading:n,pitch:te(i,-15,25),y:s+Wo}),d=e(o,a);if(Number.isFinite(d))return r(o,a,d);for(let c=1;c<=45;c++)for(let l=0;l<8*c;l++){const s=l*Math.PI/(4*c),f=o+c*Math.sin(s),h=a-c*Math.cos(s),p=e(f,h);if(Number.isFinite(p)&&[e(f+.6,h),e(f-.6,h),e(f,h+.6),e(f,h-.6)].every(u=>Math.abs(u-p)<.34))return r(f,h,p)}}class mr{surface;guided=null;distance=0;constructor(t){this.surface=t}step(t,o,a){(o.forward||o.right||o.turn||o.tilt)&&(this.guided=null);const n=(o.boost?30:20)/3.6;if(this.guided!==null){const u=Math.min(Ne,this.guided+n*t),m=It(u),g=this.surface(m.x,m.z)+Wo;return Number.isFinite(g)&&Math.abs(g-a.y)<.5?(this.distance+=u-this.guided,this.guided=u===Ne?null:u,Object.assign(a,m,{y:g}),this.guided===null?0:n):(this.guided=null,0)}if(a.heading+=o.turn*t*87,a.pitch=te(a.pitch+o.tilt*t*64,-88,75),!o.forward&&!o.right)return 0;const i=a.heading*Re,r=n*t/Math.max(1,Math.hypot(o.forward,o.right)),d=r*(o.forward*Math.sin(i)+o.right*Math.cos(i)),c=r*(-o.forward*Math.cos(i)+o.right*Math.sin(i)),l=Math.ceil(Math.hypot(d,c)/.14),{x:s,z:f}=a,h=(u,m)=>{const g=this.surface(u,m)+Wo;return!Number.isFinite(g)||Math.abs(g-a.y)>.36?!1:(a.x=u,a.z=m,a.y=g,!0)};for(let u=0;u<l;u++){const m=a.x+d/l,g=a.z+c/l;h(m,g)||(d&&h(m,a.z),c&&h(a.x,g))}const p=Math.hypot(a.x-s,a.z-f);return this.distance+=p,p/t}}const gr=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),Xe=90,xr={centro:[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]],corso:[[0,-206,290,-372,337,-20],[8,-232,271,-442,338,-15],[16,-268,254,-530,338,-9],[25,-312,249,-640,338,-6],[34,-354,249,-750,339,-5],[43,-396,250,-865,340,-5],[51,-425,255,-962,343,-9],[59,-453,250,-1066,345,-6],[67,-480,251,-1166,342,-6],[75,-515,261,-1265,333,-13],[82,-560,285,-1350,285,-23],[90,-608,322,-1432,165,-21]]};function At(e,t="centro"){const o=te(e,0,Xe),a=xr[t];let n=0;for(;n<a.length-2&&o>a[n+1][0];)n++;const i=a[Math.max(n-1,0)],r=a[n],d=a[n+1],c=a[Math.min(n+2,a.length-1)],l=d[0]-r[0],s=(o-r[0])/l,f=h=>{const p=n===0?0:l*(d[h]-i[h])/(d[0]-i[0]),u=n===a.length-2?0:l*(c[h]-r[h])/(c[0]-r[0]);return ze(r[h],d[h],s*s*(3-2*s))+p*s*(1-s)**2-u*s*s*(1-s)};return{x:f(1),y:f(2),z:f(3),heading:f(4),pitch:f(5)}}function qa(e,t,o,a){let n=!1;for(let i=0,r=o.length-1;i<o.length;r=i++){const[d,c]=o[r],[l,s]=o[i];c>t!=s>t&&e<(l-d)*(t-c)/(s-c)+d&&(n=!n);const f=l-d,h=s-c,p=te(((e-d)*f+(t-c)*h)/(f*f+h*h||1));if((e-d-p*f)**2+(t-c-p*h)**2<a**2)return a>0}return n}function yr(e,t=1.3){const o=new Map,a=n=>Math.floor(n/32);for(const n of e){const i=n.ring.map(d=>d[0]),r=n.ring.map(d=>d[1]);for(let d=a(Math.min(...i)-t);d<=a(Math.max(...i)+t);d++)for(let c=a(Math.min(...r)-t);c<=a(Math.max(...r)+t);c++){const l=d+4096*c;o.has(l)||o.set(l,[]),o.get(l).push(n)}}return(n,i)=>{let r=-1/0;const d=o.get(a(n)+4096*a(i));if(d)for(const{ring:c,top:l,holes:s}of d){const f=typeof l=="number"?l:l(n,i);f>r&&qa(n,i,c,t)&&!s?.some(h=>qa(n,i,h,-t))&&(r=f)}return r}}function Aa(e,t,o){const n=(e.parts??[e]).map(({x:i,z:r,width:d,depth:c})=>[[i,d/2],[r,c/2]]).filter(i=>Math.abs(o-i[1-t][0])<=i[1-t][1]).map(i=>i[t]);return[Math.min(...n.map(([i,r])=>i-r)),Math.max(...n.map(([i,r])=>i+r))]}function wr(e,t,o){return Oe(e,t,o)?[t,o]:(e.parts??[e]).map(n=>[te(t,n.x-n.width/2,n.x+n.width/2),te(o,n.z-n.depth/2,n.z+n.depth/2)]).sort((n,i)=>Math.hypot(n[0]-t,n[1]-o)-Math.hypot(i[0]-t,i[1]-o))[0]}class br{pose=At(0);speed=0;elapsed=null;route="centro";completed=!1;warning="";vx=0;vy=0;vz=0;airspace;walker=null;constructor(t,o,a=Ko){this.airspace={area:a,floor:t,obstacle:yr(o)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(t=0,o="centro"){this.walker=null,this.route=o,this.pose=typeof t=="number"?At(t,o):{...t};const a=this.pose;a.y=Math.max(a.y,this.floor(a.x,a.z)+3,this.obstacle(a.x,a.z)+2),this.stop()}stop(){this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}land(t=this.pose){const o=this.airspace.footway,a=o&&vr(o,t);return a?(this.stop(),this.pose=a,this.walker=new mr(o),!0):!1}look(t,o){this.elapsed=null,this.walker&&(this.walker.guided=null),this.pose.heading+=t,this.pose.pitch=te(this.pose.pitch+o,-88,75)}step(t,o){if(this.warning="",this.completed=!1,this.walker){this.speed=this.walker.step(t,o,this.pose);return}if((o.forward||o.right||o.climb||o.turn||o.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(Xe,this.elapsed+t);const f=At(this.elapsed,this.route);f.y=Math.max(f.y,this.floor(f.x,f.z)+3,this.obstacle(f.x,f.z)+2),this.speed=Math.hypot(f.x-this.pose.x,f.z-this.pose.z,f.y-this.pose.y)/t,this.pose=f,this.elapsed>=Xe&&(this.completed=!0,this.elapsed=null);return}this.look(o.turn*t*78,o.tilt*t*57);const a=this.pose,n=a.heading*Re,i=(o.boost?35:18)/Math.max(1,Math.hypot(o.forward,o.right)),r=i*(o.forward*Math.sin(n)+o.right*Math.cos(n)),d=i*(-o.forward*Math.cos(n)+o.right*Math.sin(n)),c=1-Math.exp(-t*5.6);this.vx=ze(this.vx,r,c),this.vz=ze(this.vz,d,c),this.vy=ze(this.vy,o.climb*(o.boost?21:11),c);const l=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),s=t/l;for(let f=0;f<l;f++){let h=a.x+this.vx*s,p=a.z+this.vz*s;const[u,m]=Aa(this.area,0,a.z);(h<u||h>m)&&(this.warning="Limite dell’area di volo",this.vx=0,h=te(h,u,m));const g=(b,M)=>this.obstacle(b,M)+1.5<=a.y+.001;g(h,a.z)?a.x=h:(this.vx=0,this.warning="Ostacolo · Prendi quota");const[y,k]=Aa(this.area,1,a.x);(p<y||p>k)&&(this.warning="Limite dell’area di volo",this.vz=0,p=te(p,y,k)),g(a.x,p)?a.z=p:(this.vz=0,this.warning="Ostacolo · Prendi quota");const x=Math.max(this.floor(a.x,a.z)+2.5,this.obstacle(a.x,a.z)+1.5),v=a.y+this.vy*s;a.y=te(v,x,550),(v<x||v>550)&&(this.vy=0,o.climb&&(this.warning=v>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function kr(e,t,o){const a=new Set,n=[{x:0,y:0},{x:0,y:0}],i="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let r;window.addEventListener("keydown",s=>{s.altKey||s.ctrlKey||s.metaKey||o()||!i.includes(s.code)||s.code==="Space"&&s.target instanceof HTMLButtonElement||s.code.startsWith("Arrow")&&s.target instanceof HTMLInputElement||(s.preventDefault(),a.add(s.code))}),window.addEventListener("keyup",s=>a.delete(s.code));const d=[...document.querySelectorAll(".stick")];function c(){a.clear(),r=void 0,d.forEach((s,f)=>{n[f].x=n[f].y=0,s.querySelector(".knob").style.transform="",delete s.dataset.active})}window.addEventListener("blur",c),d.forEach((s,f)=>{const h=s.querySelector(".knob");function p(u){if(s.dataset.active!==String(u.pointerId))return;const m=s.getBoundingClientRect(),g=m.width*.31,y=u.clientX-m.x-m.width*.5,k=u.clientY-m.y-m.height*.5,x=Math.max(g,Math.hypot(y,k));n[f].x=y/x,n[f].y=k/x,h.style.transform="translate("+y*g/x+"px,"+k*g/x+"px)"}s.onpointerdown=u=>{s.dataset.active||o()||(s.dataset.active=String(u.pointerId),s.setPointerCapture(u.pointerId),p(u))},s.onpointermove=p,s.onlostpointercapture=s.onpointercancel=s.onpointerup=u=>{s.dataset.active===String(u.pointerId)&&(delete s.dataset.active,n[f].x=n[f].y=0,h.style.transform="")}});for(const s of[e,...d])s.addEventListener("touchstart",f=>{f.cancelable&&f.preventDefault()},{passive:!1});e.onpointerdown=s=>{r||o()||s.button!==0||(e.setPointerCapture(s.pointerId),r={id:s.pointerId,x:s.clientX,y:s.clientY})},e.onpointermove=s=>{if(o()||!r||r.id!==s.pointerId)return;const f=s.pointerType==="touch"?.21:.145;t.look((s.clientX-r.x)*f,(r.y-s.clientY)*f),r.x=s.clientX,r.y=s.clientY},e.onlostpointercapture=e.onpointerup=e.onpointercancel=s=>{r?.id===s.pointerId&&(r=void 0)},e.addEventListener("wheel",s=>{o()||s.ctrlKey||(s.preventDefault(),t.look(0,-s.deltaY*.052))},{passive:!1});const l=(...s)=>Number(s.some(f=>a.has(f)));return{clear:c,read:()=>o()?gr():{forward:l("KeyW")-l("KeyS")-n[0].y,right:l("KeyD")-l("KeyA")+n[0].x,climb:t.walker?0:l("KeyE","Space")-l("KeyQ","KeyC")-n[1].y,turn:l("ArrowRight")-l("ArrowLeft")+n[1].x,tilt:l("ArrowUp")-l("ArrowDown")-(t.walker?n[1].y:0),boost:!!l("ShiftLeft","ShiftRight")}}}const Bt=300,ao=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],no=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],st=[{name:"Piazza dei Bruzi",x:-222,z:-425,pose:{x:-205,y:262,z:-478,heading:190,pitch:-24},walk:{x:-225,z:-458,heading:170,pitch:6},label:["Piazza dei Bruzi",22,14,"left"]},{name:"Corso Mazzini",x:-333,z:-690,pose:{x:-262,y:266,z:-512,heading:338,pitch:-17},walk:{x:-310,z:-642,heading:338,pitch:6},label:["Corso Mazzini",24,12,"left"]},{name:"Piazza XI Settembre",x:-440,z:-922,pose:{x:-398,y:262,z:-850,heading:330,pitch:-22},walk:{x:-412,z:-891,heading:320,pitch:10},label:["XI Settembre",24,12,"left"]},{name:"Piazza Kennedy",x:-506,z:-1205,pose:{x:-489,y:255,z:-1172,heading:343,pitch:-19},walk:{x:-490,z:-1176,heading:331,pitch:6},label:["Piazza Kennedy",24,12,"left"]},{name:"Piazza Bilotti",x:-592,z:-1420,pose:{x:-545,y:270,z:-1350,heading:322,pitch:-22},walk:{x:-578,z:-1405,heading:330,pitch:6},label:["Piazza Bilotti",26,12,"left"]}],xn=e=>!Oe(xt,e.x,e.z)&&Oe(Ko,e.x,e.z)||Math.hypot(e.x+222,e.z+425)<66,dt=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},walk:{x:-1404,z:-2268,heading:104,pitch:4},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},walk:{x:-2122,z:-2210,heading:249,pitch:3},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},walk:{x:-2430.62,z:-2243.5,heading:78,pitch:3},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},walk:{x:-2644,z:-2128,heading:49,pitch:1},label:["Campo Scuola",0,108]}],ft=[{id:"vaglio-lise",name:"Stazione di Vaglio Lise",x:26,z:-3162,lift:16,pose:{x:-118,y:248,z:-3150,heading:52,pitch:-17},walk:{x:12,z:-3215.8,heading:91,pitch:8},label:["Vaglio Lise",0,-24]},{id:"torre-alta",name:"Torre Alta",x:-937,z:-3355,lift:20,pose:{x:-860,y:300,z:-3220,heading:325,pitch:-20},walk:{x:-900,z:-3300,heading:325,pitch:4},label:["Torre Alta",0,-24]},{id:"parco-green",name:"Parco Nicholas Green",x:-938,z:-3793,lift:6,pose:{x:-780,y:240,z:-3745,heading:321,pitch:-34},walk:{x:-808,z:-3783,heading:315,pitch:0},label:["Parco Green",0,-24]},{id:"piscina",name:"Piscina comunale",x:-1325,z:-3507,lift:8,pose:{x:-1215,y:265,z:-3425,heading:320,pitch:-34},walk:{x:-1252.6,z:-3454,heading:348,pitch:2},label:["Piscina",0,-24]}],ht=[{id:"cimitero",name:"Cimitero di Cosenza",x:1300,z:-520,lift:10,pose:{x:1390,y:420,z:-600,heading:225,pitch:-25},walk:{x:1335,z:-540,heading:260,pitch:2},label:["Cimitero",20,-24,"right"]},{id:"palasport",name:"Palasport di Casali",x:879,z:169,lift:14,pose:{x:823,y:297,z:225,heading:45,pitch:-27},walk:{x:913,z:168,heading:269,pitch:4},label:["Palasport",30,-40,"left"]},{id:"stazione-casali",name:"Stazione di Casali",x:649,z:153,lift:12,pose:{x:600,y:285,z:215,heading:38,pitch:-23},walk:{x:634,z:157.6,heading:98,pitch:3},label:["Stazione",0,60]}];function Ht(e,t=!1){if(t&&Oe(Ko,e.x,e.z)){const{along:a,distance:n}=oo(e.x,e.z);if(n<18)return a<139?"Confluenza":Math.abs(a-Rt[2].at)<34?"Piazza Duomo":a>790?"Piazza XV Marzo":"Corso Telesio"}if(Oe(yt,e.x,e.z)){const a=dt.find(n=>Math.hypot(e.x-n.pose.x,e.z-n.pose.z)<45);return a?a.id==="marulla"?"Stadio Marulla":a.name:Math.hypot(e.x+2429,e.z+2239)<145?"Stadio Marulla":Math.hypot(e.x+2600,e.z+2114)<130?"Campo Scuola":e.x>-1660&&e.x<-1140&&e.z<-2e3?"Città 2000":"Via degli Stadi"}if(Oe(Ft,e.x,e.z)){const a=ft.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<170);return a?a.id==="vaglio-lise"?"Vaglio Lise":a.name:e.x>-420?"Via Popilia":"Torre Alta"}if(Oe(Lt,e.x,e.z)){const a=ht.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<(n.id==="cimitero"?130:80));return a?a.name:e.z>-60?"Casali":e.z>-240?"Vallone di Rovito":e.z<-580?"SS107 Silana":e.x>790?"Cimitero di Cosenza":"Via Gravina"}if(xn(e)){const[a]=st.filter(n=>n.name!=="Corso Mazzini").map(n=>({name:n.name,d:Math.hypot(e.x-n.x,e.z-n.z)})).sort((n,i)=>n.d-i.d);return a.d<90?a.name:Math.abs(e.x+240-.35*(e.z+450))<60&&e.z>-1380?"Corso Mazzini":"Città nuova"}const o=no.find(a=>Math.hypot(e.x-a.x,e.z-a.z)<85);return o?o.name:Math.hypot(e.x-30,e.z+344)<175?"Confluenza":Math.hypot(e.x+77,e.z-346)<174?"Castello":Math.hypot(e.x-130,e.z-71)<125?"Piazza Duomo":Oe(xt,e.x,e.z)?"Centro storico":"Cosenza"}function zr(e){let t,o;e.then(x=>{t=x,o?.()},()=>{});const{x:a,z:n,width:i,depth:r}=it,d=a-i/2,c=n-r/2,l=new Path2D;for(const x of["centro","corso"])for(let v=0;v<=Xe;v++){const b=At(v,x);v===0?l.moveTo(b.x,b.z):l.lineTo(b.x,b.z)}const s=new Path2D;for(const[x,v]of Ve)s.lineTo(x,v);const f=Rt.map(({at:x,name:v})=>({...It(x),label:[v,0,-28]})),h=st.map(({walk:x,label:v})=>({...x,label:v})),p=dt.map(({walk:x,label:v})=>({...x,label:v})),u=ft.map(({walk:x,label:v})=>({...x,label:v})),m=ht.map(({walk:x,label:v})=>({...x,label:v})),g=[...f,...h,...p,...u,...m],y=[...ao,...no,...st,...dt,...ft,...ht],k=new Set(["Confluenza","Duomo","Castello","Corso Mazzini","Piazza Bilotti","Città 2000","Marulla","Campo Scuola","Vaglio Lise","Torre Alta","Cimitero","Stazione"]);return function x(v,b,M,_=!1){M&&!t&&(o=()=>x(v,b,M,_));const w=v.getContext("2d"),T=v.width,L=v.height,A=M?Math.min(T/(M.width+120),L/(M.depth+120)):T/(_?142:544),D=M?M.x:te(b.x,d+20,d+i-20),j=M?M.z:te(b.z+(_?6:24),c+20,c+r-20),C=M===it,O=C?1/A:M?Math.max(M.width,M.depth)/1e3:_?.28:1;if(w.save(),w.translate(T/2-D*A,L/2-j*A),w.scale(A,A),w.fillStyle="#243b41",w.fillRect(D-T/A,j-L/A,2*T/A,2*L/A),t&&w.drawImage(t,d-Bt,c-Bt,i+2*Bt,r+2*Bt),[yt,Ft,Lt].includes(M)||(w.save(),w.strokeStyle=_?"#9df4c8":"#ffda65",w.lineWidth=C?1.5*O:(_?5:3.6)*O,w.lineCap="round",_||w.setLineDash([6,9]),w.stroke(_?s:l),w.restore()),M){w.lineWidth=2,w.strokeStyle="#a1b5b69a";const R=M.parts??[M],S=({x:F,z:E,width:H,depth:N},W=0)=>[F-H/2-W,E-N/2-W,H+2*W,N+2*W];for(const F of R){const E=new Path2D;E.rect(...S(M,100));for(const H of R)H!==F&&E.rect(...S(H,2));w.save(),w.clip(E,"evenodd"),w.strokeRect(...S(F)),w.restore()}}const B=M===vt?_?h:st:M===yt?_?p:dt:M===Ft?_?u:ft:M===Lt?_?m:ht:M===xt?_?f:[...ao,...no]:_?g:y;for(const{x:R,z:S,label:[F,E,H,N]}of B)if(w.beginPath(),w.arc(R,S,(C?4.5:M?10:8)*O,0,Math.PI*2),w.fillStyle="#ffcf54",w.fill(),w.lineWidth=(C?1.5:M?4:3)*O,w.strokeStyle="#192e36",w.stroke(),M&&(!C||k.has(F))){const W=C&&N==="left",$=C?O*.45:1,U=R+(W?-E:E)*$,X=S+H*$;w.font="800 "+(C?24:38)*O+"px Manrope",w.textAlign=W?"right":N??"center",w.strokeStyle="#16252f",w.lineWidth=(C?4:8)*O,w.strokeText(F,U,X),w.fillStyle="#fff",w.fillText(F,U,X)}if(!Oe(M??it,b.x,b.z)){w.restore();return}w.translate(b.x,b.z),w.scale(O,O),w.rotate(b.heading*Re);const q=w.createRadialGradient(0,0,1,0,0,112);q.addColorStop(0,"#ffdc76a6"),q.addColorStop(1,"#ffdc7600"),w.fillStyle=q,w.beginPath(),w.moveTo(0,0),w.arc(0,0,C?46:112,-2.16,-.98),w.fill(),w.beginPath();const P=C?11:24,V=C?7:17;w.moveTo(0,-P),w.lineTo(V,P*.7),w.lineTo(0,P*.38),w.lineTo(-V,P*.7),w.closePath(),w.fillStyle="#ffcb40",w.strokeStyle="#fff",w.lineWidth=C?2:4,w.shadowColor="#12212b",w.shadowBlur=6,w.fill(),w.stroke(),w.restore()}}const kt="Non disponibile";function Mr(e,t){for(const a of["Microsoft Edge","Google Chrome","Opera","Samsung Internet","Chromium"]){const n=t?.find(i=>i.brand===a);if(n?.version)return a.replace("Google ","").replace("Microsoft ","")+" "+n.version}const o=[["Edge",/Edg(?:A|iOS)?\/([\d.]+)/],["Opera",/OPR\/([\d.]+)/],["Samsung Internet",/SamsungBrowser\/([\d.]+)/],["Firefox",/(?:FxiOS|Firefox)\/([\d.]+)/],["Chrome",/(?:Chrome|CriOS)\/([\d.]+)/],["Safari",/Version\/([\d.]+).*Safari\//]];for(const[a,n]of o){const i=e.match(n)?.[1];if(i)return a+" "+i.replace(/\.0\.0\.0$/,"")}return kt}async function Sr(e=navigator){const{userAgent:t,userAgentData:o}=e;let a={};try{o&&(a=await o.getHighEntropyValues(["model","platformVersion","fullVersionList"]))}catch{}const n=Mr(t,a.fullVersionList),i=t.match(/\b(iPhone|iPad|iPod)\b/)?.[1]||(/Macintosh/.test(t)&&e.maxTouchPoints>1?"iPad":"");if(i){const c=t.match(/OS ([\d_]+)/)?.[1].replaceAll("_",".");return{model:i,system:[i==="iPad"?"iPadOS":"iOS",c].join(" ").trim(),browser:n}}if(o?.platform==="Android"||/Android/.test(t)){const c=t.match(/Android ([\d.]+); ([^;)]+?) Build\//),l=a.model?.trim()||c?.[2]||kt,s=a.platformVersion?.replace(/\.0\.0$/,"")||c?.[1];return{model:l,system:["Android",s].join(" ").trim(),browser:n}}const r=o?.platform||(/Macintosh/.test(t)?"macOS":t.match(/Windows|Linux/)?.[0])||kt;return{model:a.model?.trim()||(r==="macOS"?"Mac":r===kt?kt:"Computer"),system:r,browser:n}}function Cr(e,t,o,a){t.sort((g,y)=>g-y);const n=g=>t[Math.ceil(g*t.length)-1],i=g=>g.toFixed(1).replace(".",","),r=i(n(.95))+" ms",[d,...c]=[...o].sort((g,y)=>y[1]-g[1]).map(([g])=>g),l=document.createElement("dl");function s(g,y){const k=document.createElement("div");k.className="line";const x=document.createElement("dt"),v=document.createElement("dd");return x.textContent=g,v.textContent=y,k.append(x,v),l.append(k),v}s("FPS mediani",i(1e3/n(.5))),s("Tempo per fotogramma · p95",r),s("Fotogrammi oltre 100 ms",String(t.filter(g=>g>100).length)),s(c.length?"Risoluzione più frequente":"Risoluzione",d);const f=s("Dispositivo","…"),h=s("Sistema","…"),p=s("Browser","…");s("Commit","11ad67d");const u=document.createElement("p");u.textContent=t.length+" fotogrammi in "+a+" secondi di volo. Il 95% ha richiesto al massimo "+r+".",c.length&&u.append(document.createElement("br"),"Altre risoluzioni · "+c.join(", "));const m=document.createElement("button");m.textContent="Copia risultati",m.setAttribute("aria-live","polite"),m.disabled=!0,e.append(l,u,m),Sr().then(g=>{f.textContent=g.model,h.textContent=g.system,p.textContent=g.browser,m.disabled=!1}),m.onclick=async()=>{const g=[...l.children].map(y=>[...y.children].map(k=>k.textContent).join(" · "));try{await navigator.clipboard.writeText(["Cosenza3d · Prestazioni in volo",...g,u.innerText].join(`
`)),m.textContent="Risultati copiati"}catch{m.textContent="Copia non disponibile"}}}const Y=e=>document.getElementById(e),ct=e=>'<svg><use href="#i-'+e+'"/></svg>',Ta="Nessun punto libero qui vicino",qr=e=>Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0");function De(e,t){const o=Y(e);o.textContent!==t&&(o.textContent=t)}function Ar(e){const t=(e%360+360)%360,o=["N","NE","E","SE","S","SO","O","NO"],a=Y("compass").getContext("2d");a.clearRect(0,0,720,104),a.textAlign="center",a.font="bold 25px Plex, monospace";for(let n=Math.floor((t-56)/5)*5;n<=t+56;n+=5){const i=360+(n-t)*6.8;a.fillStyle=n%90===0?"#ffda6f":"#fff",n%45===0&&a.fillText(o[(n/45+8)%8],i,27);const r=n%15===0;a.fillRect(i-1,39,r?3:2,r?15:8)}De("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const Tr=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi in volo","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera o corri","Maiusc"],["Ritorna al punto di partenza","R"],["Passa a piedi o in volo","T"],["Mappa e punti di partenza","M"],["Etichette in volo","L"],["Cambia l’ora del giorno","O ← →"],["Segui o interrompi il percorso","G"],["Pausa","P"]],yn="<p>Scegli <b>A piedi</b> per scendere a terra. Segui la linea verde sulla mappa o avvia <b>Passeggiata</b> per percorrere Corso Telesio fino al Rendano. Muoviti per riprendere i comandi. Con <b>Vola</b> riparti dal punto in cui sei.</p><p>Se sei a Cosenza, apri la mappa e scegli <b>Localizzami a piedi</b> per partire da dove sei. Il gioco legge la posizione una sola volta. Per allegare una foto, scegli <b>Pausa → Segnala qui</b>.</p>",Pr="<p>Muoviti con la leva sinistra. Con la destra ruoti e regoli la quota in volo o inclini lo sguardo a piedi. Puoi anche trascinare un dito sul paesaggio.</p>"+yn+"<p>Tocca la mappa per cambiare partenza o la casa per tornare alla confluenza. Con il sole in alto scegli l’ora del giorno.</p>",Fr="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera.</p>"+yn+Tr.map(([e,t])=>'<div class="line"><span>'+e+"</span><span>"+t.split(" ").map(o=>"<kbd>"+o+"</kbd>").join("")+"</span></div>").join(""),Lr=`
  <p>Circa 17,1 km² da esplorare in volo e a piedi, da Vaglio Lise a Casali e a via degli Stadi. Terreno, altezze e tetti derivano da un rilievo laser del 2009–2014. Colori e finestre di molte case sono verosimili. Alcune botteghe di Corso Telesio sono ricostruite dalle foto. Altre botteghe e gli arredi sono indicativi.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo laser a 1 m del <a href="https://sim.mase.gov.it/pst">Ministero dell’Ambiente e della Sicurezza Energetica</a>, Piano Straordinario di Telerilevamento, riproiettato e ricampionato · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Per i monti intorno, Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p>Colori dei tetti, alberi e auto letti sull’<a href="https://geoportale.agea.gov.it/">ortofoto AGEA 2024</a>, © AGEA · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./crediti.html">Fonti e crediti completi</a> · Three.js · Manrope · IBM Plex Mono</p>`;function _r(e,t,o,a,n,i){const r=Y("panel"),d=Y("hud"),c=Y("rotate"),l=kr(Y("view"),e,()=>r.open||c.open),s=Y("reticle"),f=Y("map");let h=!0,p=!1,u=!1,m=-1/0,g=-1/0,y="",k=0,x=null;const v=new Map,b=Y("view"),M=[...ao,...dt,...ft,...ht,...st.map(z=>({...z,lift:20}))].map((z,K)=>{const Z=document.createElement("button");Z.className=K===0?"mark river":"mark",Z.innerHTML="<span>"+z.name+"<em></em></span>",Z.title="Vai a "+z.name,Z.onclick=()=>T("t"in z?z.t:z.pose),Y("marks").append(Z);const ee=new se(z.x,0,z.z);return{button:Z,distance:Z.querySelector("em"),target:ee,lift:z.lift,width:[152,110,239,135,162,251,153,215,120,205,155,185,182,172,150,145,175,145,130][K],river:K===0}});function _(z,K){y=z,k=performance.now()+K}function w(){l.clear(),x=null,k=0,r.open&&r.close(),g=m=-1/0}function T(z=0,K="centro"){a(z,K),w()}function L(z){return e.land(z)?(w(),!0):(r.open||_(Ta,2400),!1)}function A(z=0,K=!1){T(),L(It(z)),K&&e.walker&&(e.walker.guided=z)}function D(){e.walker?A():T()}function j(){const z=e.pose,K=At(0);e.walker?T(z):Math.hypot(z.x-K.x,z.z-K.z)<1?A():L({...z,pitch:1})}function C(){if(l.clear(),x=null,e.walker){if(e.walker.guided!==null)e.walker.guided=null;else{const{distance:z,along:K}=oo(e.pose.x,e.pose.z);z<.01&&K<Ne-3?e.walker.guided=K:A(z<12&&K<Ne-3?K:0,!0)}return}e.elapsed===null?(T(0,xn(e.pose)?"corso":"centro"),e.elapsed=0):e.elapsed=null}function O(){T(),e.elapsed=0,x=[],v.clear(),m=-1/0}function B(){h=!h,Y("pins").setAttribute("aria-pressed",String(h)),Y("marks").hidden=!h}const q=Y("hour"),P=Y("daytime");Object.assign(q,{min:gt.from,max:gt.to,step:gt.step,value:n});function V(){const z=or(Number(q.value));De("clock",z),q.setAttribute("aria-valuetext",z)}V(),q.oninput=()=>{V(),i(Number(q.value))},q.onpointerup=()=>q.blur();function R(z=P.hidden){P.hidden=!z,Y("sun").setAttribute("aria-expanded",String(z)),z?q.focus({preventScroll:!0}):q.blur()}const S=Y("full"),F=matchMedia("(pointer:coarse)"),E=!document.fullscreenElement&&matchMedia("(display-mode: fullscreen)").matches;S.hidden=!document.fullscreenEnabled||F.matches&&E;function H(z){d.hidden||c.open||r.open||z.touches.length||S.contains(z.target)||N("auto")}F.matches&&!S.hidden&&!document.fullscreenElement&&document.addEventListener("touchend",H);async function N(z="toggle"){if(document.removeEventListener("touchend",H),!S.hidden)try{document.fullscreenElement?z==="toggle"&&await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{z==="toggle"&&_("Schermo intero non disponibile.",3e3)}}function W(){const z=!!document.fullscreenElement,K=z?"Esci dallo schermo intero":"Schermo intero";S.innerHTML=ct(z?"small":"full"),S.setAttribute("aria-label",K),S.title=K+" (F)"}W(),document.addEventListener("fullscreenchange",()=>{W(),k=0});function $(z){l.clear();const K={pause:e.walker?"Passeggiata in pausa":"Volo in pausa",help:"Comandi",map:"Mappa e punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"};De("title",K[z]);const Z=Y("content");r.classList.toggle("atlas",z==="map"),r.classList.toggle("results",z==="results"),Z.replaceChildren();let ee=Z;const G=(ie,Me,ge,J="")=>{const Ae=document.createElement("button");Ae.className="link",Ae.innerHTML=ct(ie)+Me+"<small>"+J+"</small>",Ae.onclick=ge,ee.appendChild(Ae)};if(z==="pause")G("camera","Segnala qui",()=>location.assign(ni({name:Ht(e.pose,!!e.walker),view:ii(e.pose),walking:!!e.walker}))),G("home","Torna alla partenza",D,"R"),G("map","Mappa e punti di partenza",()=>$("map"),"M"),G("keys","Comandi",()=>$("help"),"?"),G("speed","Prova prestazioni",O,Xe+" s"),G("info","Fonti e crediti",()=>$("info")),G("info","Torna al sito",()=>location.assign("./index.html?sito"));else if(z==="results"&&x?.length)Cr(Z,x,v,Xe),G("speed","Ripeti la prova",O);else if(z==="map"){let ie=function(le){re++,de.disabled=!1,oe.textContent="",xe=le,ge.forEach((ce,ve)=>ce.setAttribute("aria-pressed",String(qe===(ve===1))));const he=le===it,ye=he||le===xt,we=he||le===vt;Ue.forEach((ce,ve)=>Me[ve].setAttribute("aria-pressed",String(ce===le))),Ae.replaceChildren(),Ae.scrollTop=0;const be=le.width+120,Le=le.depth+120,rt=880/Math.max(be,Le);J.width=Math.round(be*rt),J.height=Math.round(Le*rt),o(J,e.pose,le,qe);const Be=[...we?st:[],...he||le===yt?dt:[],...he||le===Ft?ft:[],...he||le===Lt?ht:[]];if(qe){if(ye){for(const{at:ce,name:ve}of Rt)G("walk",ve,()=>A(ce),"↗");G("play","Passeggiata guidata",()=>A(0,!0),Math.round(Ne)+" m")}for(const{pose:ce,walk:ve,name:lt}of Be)G("walk",lt,()=>{T(ce),L(ve)},"↗");return}if(ye){for(const{t:ce,name:ve}of ao)G("goto",ve,()=>T(ce),"↗");for(const{pose:ce,name:ve}of no)G("goto",ve,()=>T(ce),"↗");G("goto","Panorama sulla città moderna",()=>T(Xe),"↗")}for(const{pose:ce,name:ve}of Be)G("goto",ve,()=>T(ce),"↗");we&&G("play","Volo guidato sul Corso",()=>{T(0,"corso"),e.elapsed=0})};Z.innerHTML='<div id="locate-status" role="status"></div><div id="areas"><button>Tutta Cosenza</button><button>Centro storico</button><button>Corso Mazzini</button><button>Città 2000 e via degli Stadi</button><button>Torre Alta e Vaglio Lise</button><button>Casali e cimitero</button></div><canvas id="atlas" aria-label="Mappa di Cosenza"></canvas><div id="destinations"><div id="travel"><button>'+ct("drone")+"In volo</button><button>"+ct("walk")+'A piedi</button></div><div id="locations" aria-live="polite"></div></div>';const Me=Z.querySelectorAll("#areas button"),ge=Z.querySelectorAll("#travel button"),J=Y("atlas"),Ae=Y("locations");ee=Ae;const Ue=[it,xt,vt,yt,Ft,Lt];let qe=!!e.walker,xe=it;const de=Y("locate"),oe=Y("locate-status");let re=0;de.onclick=async()=>{const le=++re;de.disabled=!0,oe.textContent="Ricerca della posizione…";const{coords:he,error:ye}=await ci();if(le!==re||!r.open||!oe.isConnected)return;if(de.disabled=!1,!he){oe.textContent=ye;return}const we=ri(he.latitude,he.longitude);if(!we){oe.textContent="La posizione è fuori dall’area esplorabile di Cosenza.";return}if(!L({...we,heading:e.pose.heading,pitch:0})){oe.textContent=Ta;return}const be=Math.round(Math.hypot(e.pose.x-we.x,e.pose.z-we.z)),Le=be?"Punto libero a "+be+" m":Ht(e.pose,!0);_(Le+" · Precisione ±"+Math.ceil(he.accuracy)+" m",3500)},Ue.forEach((le,he)=>{Me[he].onclick=()=>ie(le)}),ge.forEach((le,he)=>le.onclick=()=>{qe=he===1,ie(xe)}),ie(xe)}else Z.innerHTML=z==="help"?F.matches?Pr:Fr:Lr,Z.querySelectorAll("a").forEach(ie=>{ie.target="_blank",ie.rel="noopener"});r.open||r.showModal(),r.scrollTop=0}Y("pause").onclick=()=>$("pause"),Y("help").onclick=()=>$("help"),Y("info").onclick=()=>$("info"),Y("mini").onclick=()=>$("map"),Y("pins").onclick=B,Y("sun").onclick=()=>R(),S.onclick=()=>N(),Y("guide").onclick=C,Y("walk").onclick=j,Y("home").onclick=D,Y("close").onclick=Y("resume").onclick=()=>r.close(),r.onclick=z=>{z.target===r&&r.close()},r.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",z=>{z.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",z=>{if(!(c.open||z.altKey||z.ctrlKey||z.metaKey||z.repeat)){if(r.open){(z.code==="KeyP"||z.code==="KeyM"||z.key==="?")&&r.close();return}if(z.code==="Escape"&&!P.hidden){z.preventDefault(),R(!1);return}z.code==="KeyO"&&R(),(z.code==="KeyP"||z.code==="Escape")&&(z.preventDefault(),$("pause")),z.key==="?"&&$("help"),z.code==="KeyM"&&$("map"),z.code==="KeyL"&&!e.walker&&B(),z.code==="KeyR"&&D(),z.code==="KeyT"&&j(),z.code==="KeyG"&&C(),z.code==="KeyF"&&N()}});const U=new se;function X(z,K){if(d.hidden)return;if(x){if(K>0){x.push(K*1e3);const G=b.width+" × "+b.height;v.set(G,(v.get(G)??0)+1)}e.elapsed===null&&(e.completed&&$("results"),x=null)}const Z=e.elapsed!==null||e.walker?.guided!=null;if(p!==Z||u!==!!e.walker){p=Z,u=!!e.walker,d.classList.toggle("guiding",p),d.classList.toggle("walking",u),De("mode",u?p?"Passeggiata":"A piedi":p?"Volo guidato":"Volo libero"),d.querySelector(".brand use").setAttribute("href",u?"#i-walk":"#i-drone");const G=Y("walk"),ie=u?"Passa in volo":"Passa a piedi";G.innerHTML=ct(u?"drone":"walk")+"<span>"+(u?"Vola":"A piedi")+"</span>",G.title=ie+" (T)",G.setAttribute("aria-label",ie),De("meter-title",u?"Percorsi":"Quota"),Y("meter-icon").innerHTML='<use href="#i-'+(u?"walk":"height")+'"/>';const Me=Y("right-stick"),ge=u?"Guarda intorno":"Quota e rotazione";Me.querySelector("span").textContent=ge,Me.setAttribute("aria-label","Leva · "+ge),Y("resume").innerHTML=ct("play")+(u?"Riprendi la passeggiata":"Riprendi il volo"),Y("guide").innerHTML=ct(p?"stop":"play")+"<span>"+(p?"Interrompi":u?"Passeggiata":"Volo guidato")+"</span>",Y("route").hidden=!p,Y("progress").max=u?Ne:Xe,g=m=-1/0}const ee=e.pose;if(!u){const G=(1+Math.tan(ee.pitch*Re)*t.projectionMatrix.elements[5])*50;s.hidden=G<=0||G>=100,s.hidden||(s.style.top=G+"%")}if(h){const G=[];for(const{button:ie,target:Me,lift:ge,distance:J,width:Ae,river:Ue}of M){if(u){ie.hidden=!0;continue}Me.y=e.floor(Me.x,Me.z)+ge,U.copy(Me).project(t);const qe=(U.x+1)*innerWidth/2,xe=(1-U.y)*innerHeight/2,de=t.position.distanceTo(Me),oe=Ae*(innerWidth<740?.44:.51);if(ie.hidden=U.z>=1||U.z<=-1||qe<oe+8||qe>innerWidth-oe-8||xe<(innerWidth<620?180:125)||xe>innerHeight-(Ue?140:100)||de<(Ue?45:109)||de>1500||p&&xe<210&&Math.abs(qe-innerWidth/2)<185||G.some(([le,he,ye])=>Math.abs(qe-le)<ye+oe+10&&Math.abs(xe-he)<47),ie.hidden)continue;G.push([qe,xe,oe]),ie.style.left=qe.toFixed(1)+"px",ie.style.top=xe.toFixed(1)+"px";const re=Math.round(de)+" m";J.textContent!==re&&(J.textContent=re)}}if(!(z-m<40)){if(m=z,De("height",String(Math.round(e.walker?.distance??ee.y-e.floor(ee.x,ee.z)))),De("speed",String(Math.round(e.speed*3.6))),De("notice",z<k?y:e.warning),Ar(ee.heading),e.walker?.guided!=null){const G=e.walker.guided;De("leg",G<140?"Lungo il Busento":G<445?"Corso Telesio":G<512?"Piazza Duomo":"Verso il Rendano"),De("timer",Math.round(G)+" / "+Math.round(Ne)+" m"),Y("progress").value=G}else if(e.elapsed!==null){const G=e.elapsed;De("leg",x?"Prova prestazioni":e.route==="corso"?Ht(ee):G<16?"Crati e Busento":G<46?"Verso il Duomo":G<75?"Salita al Castello":"Panorama sulla valle"),De("timer",qr(G)+" / 1:30"),Y("progress").value=G}z-g<95||(g=z,De("location",Ht(ee,u)),o(f,ee,void 0,u))}}return{update:X,input:l,say:_,paused:()=>r.open}}async function wn(e,t={}){const o=await fetch(e);if(!o.ok)throw new Error("Dati mancanti · "+e);return createImageBitmap(await o.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...t})}function bn(e,t){return(typeof document>"u"?new OffscreenCanvas(e,t):Object.assign(document.createElement("canvas"),{width:e,height:t})).getContext("2d",{willReadFrequently:!0})}const We=4;function Dr(e,t=.012){const o=e%We,a=Math.floor(e/We),n=1/We;return[(o+t)*n,1-(a+1-t)*n,(o+1-t)*n,1-(a+t)*n]}const kn=128;function Wr(e,t,o){let a=new Uint8Array(t*o);for(let n=0;n<a.length;n++)a[n]=e[n*4+3]>=kn?1:0;for(let n=0;n<5;n++){const i=a.slice(),r=e.slice();for(let d=0;d<o;d++)for(let c=0;c<t;c++){const l=d*t+c;if(a[l])continue;let s=0,f=0,h=0,p=0;for(let u=-1;u<=1;u++){const m=d+u;if(!(m<0||m>=o))for(let g=-1;g<=1;g++){const y=c+g;if(y<0||y>=t)continue;const k=m*t+y;a[k]&&(s+=r[k*4],f+=r[k*4+1],h+=r[k*4+2],p++)}}p&&(e[l*4]=s/p,e[l*4+1]=f/p,e[l*4+2]=h/p,i[l]=1)}a=i}}function Pa(e,t){const o=kn/t;let a=0;for(let n=0;n<e.length;n++)e[n]>=o&&a++;return a/e.length}function Ir(e,t,o){const a=[{data:new Uint8Array(e.buffer.slice(0)),width:t,height:o}],n=t/We,i=[];for(let r=0;r<We*We;r++){const d=new Uint8Array(n*n);for(let c=0;c<n;c++)for(let l=0;l<n;l++)d[c*n+l]=e[((Math.floor(r/We)*n+c)*t+r%We*n+l)*4+3];i.push(Pa(d,1))}for(let r=t,d=o,c=1;r>1||d>1;c++){const l=a[c-1],s=Math.max(1,r>>1),f=Math.max(1,d>>1),h=new Uint8Array(s*f*4);for(let u=0;u<f;u++)for(let m=0;m<s;m++){let g=0,y=0,k=0,x=0;for(let b=0;b<4;b++){const M=Math.min(r-1,m*2+(b&1)),_=Math.min(d-1,u*2+(b>>1)),w=(_*r+M)*4,T=l.data[w+3];g+=l.data[w]*T,y+=l.data[w+1]*T,k+=l.data[w+2]*T,x+=T}const v=(u*s+m)*4;x>0&&(h[v]=g/x,h[v+1]=y/x,h[v+2]=k/x),h[v+3]=x/4}const p=s/We;if(p>=1)for(let u=0;u<We*We;u++){const m=u%We*p,g=Math.floor(u/We)*p,y=new Uint8Array(p*p);for(let v=0;v<p;v++)for(let b=0;b<p;b++)y[v*p+b]=h[((g+v)*s+m+b)*4+3];let k=.25,x=8;for(let v=0;v<14;v++){const b=(k+x)/2;Pa(y,b)<i[u]?k=b:x=b}for(let v=0;v<p;v++)for(let b=0;b<p;b++){const M=((g+v)*s+m+b)*4+3;h[M]=Math.min(255,h[M]*x)}}a.push({data:h,width:s,height:f}),r=s,d=f}return a}async function Fa(e,t){const o=await wn(e,t?{resizeWidth:512,resizeHeight:512,resizeQuality:"high"}:{}),{width:a,height:n}=o,i=bn(a,n);i.drawImage(o,0,0),o.close();const{data:r}=i.getImageData(0,0,a,n);Wr(r,a,n);const d=new Uint8ClampedArray(r.length);for(let c=0;c<n;c++)d.set(r.subarray(c*a*4,(c+1)*a*4),(n-1-c)*a*4);return Ir(d,a,n)}function La(e){const{data:t,width:o,height:a}=e[0],n=new ro(t,o,a,Ho);return n.mipmaps=e,n.generateMipmaps=!1,n.minFilter=Qn,n.magFilter=Ha,n.anisotropy=4,n.needsUpdate=!0,n}let zt,Rr=0;const Mt=new Map;function $r(){if(typeof OffscreenCanvas!="function"||!new OffscreenCanvas(1,1).getContext("2d"))return null;const e=new Worker(new URL(""+new URL("officina.worker-Du7z-4KE.js",import.meta.url).href,import.meta.url),{type:"module"});return e.onerror=()=>{zt=null;for(const{here:t}of Mt.values())t();Mt.clear()},e.onmessage=({data:{id:t,output:o,error:a}})=>{const n=Mt.get(t);Mt.delete(t),a?n?.here():n?.resolve(o)},e}function Gt(e,t,...o){return zt===void 0&&(zt=$r()),zt?new Promise((a,n)=>{const i=++Rr;Mt.set(i,{resolve:r=>a(r),here:()=>{new Promise(r=>r(t(...o))).then(a,n)}}),zt.postMessage({id:i,task:e,input:o})}):Promise.resolve(t(...o))}const Er=[1,.85,.7,.6],Ur={steps:Er,target:1e3/30,slow:1e3/30*1.2,warmup:6e3,settle:700,pause:1500,frames:40,window:1500,gain:.08,raiseAfter:12e3,probation:2e4,backoff:3,lock:6e4,longest:6e5},_a=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))];function jr(e={}){const t={...Ur,...e},o=t.steps.length-1;let a=0,n=0,i=t.warmup,r=[],d=0,c=null,l=0,s=0,f=0,h=null;function p(y){a=y,r=[],d=0,i=n+t.settle,c=null}const u=()=>Math.min(t.longest,t.raiseAfter*t.backoff**l);function m(y){const k=y.slice().sort((b,M)=>b-M),x=_a(k,.5),v=x<=t.slow&&_a(k,.75)<=1.3*x;if(h?.kind==="lower"){const{from:b,before:M}=h;if(h=null,x>M*(1-t.gain))return s++,f=n+Math.min(t.longest,t.lock*2**(s-1)),p(b)}if(x>t.slow){if(h?.kind==="raise"){l++;const{from:b}=h;return h=null,p(b)}if(n>=f&&a<o)return l++,h={kind:"lower",from:a,before:x,until:0},p(Math.min(o,a+(x>2*t.target?2:1)));c=null;return}if(h?.kind==="raise"){if(x>1.25*h.before){l++;const{from:b}=h;return h=null,p(b)}n>=h.until&&(h=null,l=Math.max(0,l-1));return}if(!v){c=null;return}c??=n,a>0&&n-c>=u()&&(h={kind:"raise",from:a,before:x,until:n+t.probation},p(a-1))}function g(){r=[],d=0,i=Math.max(i,n+t.pause)}return{frame(y){if(!(y>0)||y>250)return g(),t.steps[a];if(n+=y,n<i)return t.steps[a];if(r.push(y),d+=y,r.length>=t.frames||d>=t.window&&r.length>=10){const k=r;r=[],d=0,m(k)}return t.steps[a]},interrupt:g,get scale(){return t.steps[a]},get level(){return a}}}const Or=["ignoto","asfalto","lastre","cemento","ghiaia","terra","erba","incolto"],tt={step:2,west:fe.x-fe.width/2,north:fe.z-fe.depth/2,columns:Math.ceil(fe.width/2),rows:Math.ceil(fe.depth/2)},pe={lawn:0,dry:1,green:2,rosette:3,flower:4,stalks:5},ot=8,ut=10,wo=e=>Or[e&7]??"ignoto",Nr=e=>(e&8)!==0;function Vr(e){const t=new Uint8Array(Math.ceil(tt.columns*tt.rows/2));for(let o=0;o<2*t.length;o++){const a=e[o]??0,n=a>>3&15;t[o>>1]|=(a&7|(n>=5&&n<=8?8:0))<<(o&1)*4}return t}function Br(e){const{columns:t,rows:o,step:a,west:n,north:i}=tt;return{read:(r,d)=>{const c=Math.floor((r-n)/a),l=Math.floor((d-i)/a);if(c<0||l<0||c>=t||l>=o)return 0;const s=c+t*l;return e[s>>1]>>(s&1)*4&15}}}async function Hr(e){const t=await wn(e),{columns:o,rows:a}=tt,n=256;if(t.width!==o||t.height!==a)throw new Error("suolo.webp non ha le dimensioni attese");const i=bn(o,n),r=new Uint8Array(o*a);for(let d=0;d<a;d+=n){const c=Math.min(n,a-d);i.clearRect(0,0,o,n),i.drawImage(t,0,d,o,c,0,0,o,c);const{data:l}=i.getImageData(0,0,o,c);for(let s=0;s<o*c;s++)r[d*o+s]=l[4*s]}return t.close(),Vr(r)}function Gr({offsets:e,segments:t}){const o=dn.indexOf("mancini");return(a,n,i)=>{const r=Math.floor((a-hn)/Wt),d=Math.floor((n-pn)/Wt);if(r<0||r>=Do||d<0||d>=un)return!1;const c=d*Do+r;for(let l=e[c];l<e[c+1];l++){const s=e[l]*4,f=t[s+4],h=t[s+5];if(!f||t[s+6]<0)continue;const p=a-t[s],u=n-t[s+1],m=t[s+2],g=t[s+3],y=te(p*m+u*g,0,f),k=t[s+6]===o&&m*u>g*p?fn:0;if((p-m*y)**2+(u-g*y)**2<(h+Math.max(i,k))**2)return!0}return!1}}const bo=new Set(["asfalto","lastre","cemento","ignoto"]),Kr=[{tile:0,variants:4,aspect:2.2},{tile:4,variants:4,aspect:.85},{tile:8,variants:2,aspect:.85},{tile:10,variants:2,aspect:1.7},{tile:12,variants:2,aspect:.75},{tile:14,variants:2,aspect:.7}],Ke=[1,1,.95],Yr=[2.1,1.45,.6],Xr=[2.3,1.6,.9],Qr={erba:[[pe.lawn,.85,.045,.09,Ke],[pe.green,.04,.12,.22,Ke],[pe.dry,.03,.2,.35,[1.3,1.1,.8]],[pe.rosette,.03,.05,.09,Ke],[pe.flower,.03,.1,.18,Ke]],incolto:[[pe.dry,.4,.22,.45,[1,1,1]],[pe.lawn,.25,.05,.09,Yr],[pe.green,.08,.12,.25,[1.4,1.15,.7]],[pe.rosette,.1,.05,.1,Ke],[pe.stalks,.08,.15,.3,[1,1,1]],[pe.flower,.04,.1,.18,Ke]],terra:[[pe.stalks,.12,.12,.28,[1,1,1]],[pe.rosette,.1,.04,.08,[1.5,1.2,.8]],[pe.lawn,.08,.04,.07,Xr]],ghiaia:[[pe.rosette,.06,.04,.08,[1.4,1.15,.8]],[pe.stalks,.03,.1,.2,[1,1,1]]]},Zr=[[pe.dry,.4,.18,.35,[1,1,1]],[pe.stalks,.2,.12,.25,[1,1,1]],[pe.rosette,.2,.06,.12,Ke],[pe.green,.1,.12,.2,[1.3,1.1,.75]]],Jr=[[pe.rosette,.45,.08,.14,Ke],[pe.green,.3,.15,.3,Ke],[pe.dry,.25,.2,.4,[1.2,1.1,.8]]];function el(e,t,o,a,n,i=()=>!1){const r=Zt(Math.imul(e+4096,73856093)^Math.imul(t+4096,19349663)),d=[],c=(f,h,[p,,u,m,g],y)=>{d.push(f,a(f,h)-.01,h,p,u+(m-u)*r(),r(),r(),g[0]*y,g[1]*y,g[2]*y)},l=(f,h)=>{let p=0;for(const u of f)if(p+=u[1],h<p)return u},s=n*2;for(let f=0;f<ot;f+=s)for(let h=0;h<ot;h+=s){const p=e*ot+f+s/2,u=t*ot+h+s/2,m=o.read(p,u),g=wo(m);if(bo.has(g)||i(p,u))continue;const y=[[1,1],[-1,1],[1,-1],[-1,-1]].some(([x,v])=>bo.has(wo(o.read(p+x*.8,u+v*.8))));if(y&&[[1,1],[-1,1],[1,-1],[-1,-1]].some(([x,v])=>i(p+x*.6,u+v*.6)))continue;const k=Nr(m)?Jr:y?Zr:Qr[g];if(k)for(let x=0;x<2;x++)for(let v=0;v<2;v++){const b=p+(x-.5)*n+(r()-.5)*n*.9,M=u+(v-.5)*n+(r()-.5)*n*.9,_=l(k,r());_&&!bo.has(wo(o.read(b,M)))&&!i(b,M)?c(b,M,_,.8+r()*.4):(r(),r(),r(),r())}}return d}function tl(){const e=[],t=[],o=[];for(let n=0;n<2;n++){const i=e.length/2;for(const[r,d]of[[0,0],[1,0],[1,1],[0,1]])e.push(r,d),t.push(n);o.push(i,i+1,i+2,i,i+2,i+3)}const a=new Go;return a.setAttribute("position",new Fe(new Float32Array(e.length/2*3),3)),a.setAttribute("corner",new Fe(e,2)),a.setAttribute("plane",new Fe(t,1)),a.setIndex(o),a}const ol=`const vec4 cards[6]=vec4[6](${Kr.map(e=>`vec4(${e.tile}.,${e.variants}.,${e.aspect},0.)`).join(",")});`,al=`
attribute vec3 offset;
attribute vec4 info;
attribute vec3 tone;
attribute vec2 corner;
attribute float plane;
uniform float seconds;
varying vec2 vCard;
varying vec3 vTone;
${ol}
`,nl=`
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
`;function il(e,t,o,a,n,i){const r=a?12:22,d=a?.4:.3,c=r+4,l=a?3200:22e3,s=new Map,f=tl(),h=new Qa(new Float32Array(l*ut),ut);h.setUsage(Za),f.setAttribute("offset",new nt(h,3,0)),f.setAttribute("info",new nt(h,4,3)),f.setAttribute("tone",new nt(h,3,7)),f.instanceCount=0;const p=new Uo({side:Ao,alphaTest:.5});p.alphaToCoverage=!a,Object.assign(p,{defines:{RANGE:r.toFixed(1)}});const u={value:null};p.onBeforeCompile=w=>{w.uniforms.seconds=ae("secondi"),w.uniforms.grassMap=u,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
`+al).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",nl),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D grassMap;
      varying vec2 vCard;
      varying vec3 vTone;`).replace("#include <color_fragment>",`
      vec4 strand=texture2D(grassMap,vCard);
      diffuseColor=vec4(pow(strand.rgb,vec3(2.2))*vTone,strand.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)},p.customProgramCacheKey=()=>"erba"+(a?"m":"c");const m=new wt(f,p);m.frustumCulled=!1,m.receiveShadow=!0,m.visible=!1,m.name="Erba",e.add(m);let g,y=1/0,k=1/0,x=!1;const v=new se;function b(w){if(!g||!u.value||(w.getWorldPosition(v),!x&&Math.hypot(v.x-y,v.z-k)<2))return;const T=Math.floor((v.x-c)/ot),L=Math.floor((v.x+c)/ot),A=Math.floor((v.z-c)/ot),D=Math.floor((v.z+c)/ot),j=h.array;let C=0;const O=performance.now();x=!1;for(let B=A;B<=D;B++)for(let q=T;q<=L;q++){const P=q+4096+(B+4096)*8192;let V=s.get(P);if(!V){if(performance.now()-O>1.5){x=!0;continue}V=Float32Array.from(el(q,B,g,t,d,o)),s.set(P,V)}for(let R=0;R<V.length&&C<l;R+=ut){const S=V[R]-v.x,F=V[R+2]-v.z;S*S+F*F>c*c||(j.set(V.subarray(R,R+ut),C*ut),C++)}}if(s.size>500)for(const B of[...s.keys()].slice(0,s.size-350))s.delete(B);f.instanceCount=C,m.visible=C>0,h.clearUpdateRanges(),h.addUpdateRange(0,Math.max(1,C)*ut),h.needsUpdate=!0,x||(y=v.x,k=v.z)}const M=Promise.all([n,i]).then(([w,T])=>{g=w,u.value=T},w=>console.warn("Erba · manca un dato",w)),_=e.onBeforeRender;return e.onBeforeRender=function(...w){_.apply(this,w),w[0].shadowMap.needsUpdate||b(w[2])},M}const Ce=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],et=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ue=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ko=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],io=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],sl=e=>Math.hypot(e[0],e[1],e[2]),Te=e=>{const t=sl(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},so=(e,t,o)=>e+(t-e)*o,Da=[[10,4],[12,4.4],[10,1.3],[5,2.4],[15,2],[9,3.8],[1.4,.8],[3,.8]],_e=(e,t,o,a=1)=>({c:e,r:t,n:o,shade:a});function zn(e,t=.5){for(;;){const o=e()*2-1,a=e()*Math.PI*2,n=Math.sqrt(1-o*o);if(!(o<-.35&&e()<t))return[Math.cos(a)*n,o,Math.sin(a)*n]}}function rl(e,t){const o=(n,i)=>Array.from({length:n},(r,d)=>i+d*Math.PI*2/n+(t()-.5)*.5),a=(n,i,r,d,c,l,s=0)=>{const f=[Math.cos(i)*r,n[1]+d,Math.sin(i)*r];n=[n[0],n[1]-.25,n[2]];const h=[f[0]*.3,n[1]+d*.8+s,f[2]*.3];return{path:[n,h,f],r0:c,r1:l}};if(e===0){const n=o(5,t()*6),i=[],r=[];return n.forEach((d,c)=>{const l=1.8+t()*.8,s=2.7+t()*1.2;i.push(a([0,2+c*.14,0],d,l,s,.13,.04)),r.push(_e([Math.cos(d)*(l+.2),2+c*.14+s+.2,Math.sin(d)*(l+.2)],[2.1,1.7,2.1],32,.85+t()*.3))}),i.push({path:[[0,2.3,0],[.05,5.4,0],[0,7.6,.05]],r0:.15,r1:.05}),r.push(_e([0,8.1,0],[2.2,1.9,2.2],36,1.1)),{trunk:{r:.25,top:2.6,taper:.5,flare:.55,wobble:.1},limbs:i,lobes:r,cards:{tiles:[0,1,0,1,2,3],size:[.8,1.5],mode:"out",roll:3.1},dense:1.7}}if(e===1){const n=o(6,t()*6),i=[],r=[];return n.forEach((d,c)=>{const l=2.4+t()*.9,s=9.7+t()*.8;i.push(a([0,7.6+c*.1,0],d,l,s-7.6,.12,.05,.6)),r.push(_e([Math.cos(d)*(l+.2),s+.1,Math.sin(d)*(l+.2)],[2,.75,2],22,.9+t()*.2))}),r.push(_e([0,11.1,0],[2.6,.8,2.6],26,1.1)),i.push({path:[[0,7.6,0],[0,9.4,0],[0,11,0]],r0:.15,r1:.06}),{trunk:{r:.3,top:8,taper:.48,flare:.5,wobble:.5},limbs:i,lobes:r,cards:{tiles:[8,9],size:[1.5,2.1],mode:"flat",roll:1.4},dense:1.4}}if(e===2){const n=[];for(let i=0;i<8;i++){const r=1.3+i*1.05,d=r/10,c=Math.pow(1-d,.62)*(.55+.45*Math.min(1,d/.35)),l=Math.max(.22,1.05*c);n.push(_e([(t()-.5)*.1,r,(t()-.5)*.1],[l,.95,l],i===7?14:26,.9+t()*.2))}return{trunk:{r:.1,top:1.4,taper:.7,flare:.3,wobble:.02},limbs:[],lobes:n,cards:{tiles:[10,11],size:[.55,.85],mode:"up",roll:.25},core:{c:[0,5.4,0],r:[.7,4.4,.7]},dense:1.9,inner:.3}}if(e===3){const n=o(3,t()*6),i=[],r=[];return n.forEach((d,c)=>{const l=1.1+t()*.6,s=1.7+t()*.7;i.push(a([0,1.5,0],d,l,s,.1,.035,.1)),r.push(_e([Math.cos(d)*(l+.15),1.5+s+.2,Math.sin(d)*(l+.15)],[1.35,.95,1.35],28,.9+t()*.2))}),r.push(_e([0,3.9,0],[1.3,.9,1.3],24,1.1)),i.push({path:[[0,1.25,0],[.1,2.9,0],[0,3.7,0]],r0:.1,r1:.04}),{trunk:{r:.22,top:1.5,taper:.5,flare:.5,wobble:.05,twist:.7},limbs:i,lobes:r,cards:{tiles:[6,7],size:[.8,1.3],mode:"out",roll:3.1},dense:2}}if(e===4){const n=[];for(let i=0;i<8;i++){const r=3+i*1.5,d=r/15,c=Math.pow(1-d,.42)*(.62+.38*Math.min(1,d/.3)),l=Math.max(.3,1.6*c);n.push(_e([(t()-.5)*.3,r,(t()-.5)*.3],[l,1.4,l],i===7?16:22,.9+t()*.2))}return{trunk:{r:.24,top:4,taper:.6,flare:.5,wobble:.08},limbs:[],lobes:n,cards:{tiles:[13],size:[.8,1.2],mode:"up",roll:.5},core:{c:[0,8,0],r:[.65,5.3,.65]},dense:1.6}}if(e===5){const n=o(5,t()*6),i=[],r=[];return n.forEach(d=>{const c=2+t()*.8,l=1.7+t()*.8;i.push(a([0,2.2,0],d,c,l,.14,.05,.4)),r.push(_e([Math.cos(d)*(c+.4),2.2+l+.4,Math.sin(d)*(c+.4)],[1.6,1.7,1.6],26,.9+t()*.2))}),r.push(_e([0,6.3,0],[1.8,1.5,1.8],24,1.1)),i.push({path:[[0,2.3,0],[0,4.2,0],[0,5.7,0]],r0:.15,r1:.05}),{trunk:{r:.3,top:2.6,taper:.5,flare:.6,wobble:.2},limbs:i,lobes:r,cards:{tiles:[14],size:[1.5,2],mode:"down",roll:.3}}}if(e===6){const n=[],i=[];return o(4,t()*6).forEach(r=>{n.push({path:[[0,0,0],[Math.cos(r)*.2,.35,Math.sin(r)*.2],[Math.cos(r)*.4,.7,Math.sin(r)*.4]],r0:.025,r1:.01}),i.push(_e([Math.cos(r)*.42,.72,Math.sin(r)*.42],[.55,.45,.55],11,.85+t()*.3))}),i.push(_e([0,.9,0],[.6,.45,.6],10,1.1)),{limbs:n,lobes:i,cards:{tiles:[12,1,12,4],size:[.5,.75],mode:"out",roll:3.1}}}return{limbs:[],lobes:[_e([0,1.2,0],[.45,1.3,.45],16)],cards:{tiles:[15],size:[.8,1.2],mode:"up",roll:.3}}}class ll{position=[];normal=[];uv=[];anchor=[];aux=[];part=[];index=[];vertex(t,o,a,n,i,r){return this.position.push(...t),this.normal.push(...o),this.uv.push(...a),this.anchor.push(...n),this.aux.push(...i),this.part.push(r),this.position.length/3-1}get size(){return this.position.length/3}}function zo(e,t,o,a,n){const i=e.size,r=[];t.forEach((l,s)=>{const f=Te(et(t[Math.min(t.length-1,s+1)],t[Math.max(0,s-1)])),h=Math.abs(f[2])>.95?[1,0,0]:[0,0,1],p=Te(io(f,h));r.push([p,io(f,p)])}),t.forEach((l,s)=>{const[f,h]=r[s];for(let p=0;p<a;p++){const u=p/a*Math.PI*2,m=Ce(ue(f,Math.cos(u)),ue(h,Math.sin(u)));e.vertex(Ce(l,ue(m,o[s])),m,[p/a,s/(t.length-1)],l,[n?1:0,0,0],0)}});for(let l=0;l<t.length-1;l++)for(let s=0;s<a;s++){const f=(s+1)%a,h=i+l*a+s,p=i+l*a+f,u=i+(l+1)*a+s,m=i+(l+1)*a+f;e.index.push(h,u,p,p,u,m)}const d=t[t.length-1],c=e.vertex(Ce(d,ue(Te(et(d,t[t.length-2])),o[o.length-1]*.8)),Te(et(d,t[t.length-2])),[0,1],d,[n?1:0,0,0],0);for(let l=0;l<a;l++)e.index.push(i+(t.length-1)*a+l,c,i+(t.length-1)*a+(l+1)%a)}function Wa(e,t,o,a,n,i=!1){const{pos:r,faces:d}=Mn(a),c=e.size;for(const l of r){const s=Te(l),f=1+(n()-.5)*.25,h=Ce(t,[s[0]*o[0]*f,s[1]*o[1]*f,s[2]*o[2]*f]);e.vertex(h,s,[0,0],h,[0,0,i?1:0],1)}for(const l of d)e.index.push(l[0]+c,l[1]+c,l[2]+c)}function cl(e,t,o,a,n,i,r){const{tiles:d,size:c,mode:l,roll:s}=t.cards;for(let f=0;f<a;f++){const h=zn(n,l==="flat"?.9:.5),p=n()<(t.inner??.22)?.3+.45*n():.8+.3*Math.sqrt(n()),u=Ce(o.c,[h[0]*o.r[0]*p,h[1]*o.r[1]*p,h[2]*o.r[2]*p]),m=Te(Ce(h,[(n()-.5)*1.4,(n()-.5)*1.4,(n()-.5)*1.4]));let g,y;if(l==="flat"){g=Te([(n()-.5)*.5,1,(n()-.5)*.5]);const F=Math.atan2(h[2],h[0])+(n()-.5)*2;y=Te(et([Math.cos(F),.15,Math.sin(F)],ue(g,ko([Math.cos(F),.15,Math.sin(F)],g))))}else if(l==="up"||l==="down")g=Te([m[0],m[1]*.3,m[2]]),y=Te(et([0,1,0],ue(g,ko([0,1,0],g)))),l==="up"&&(y=Te([y[0]+(n()-.5)*.5,y[1],y[2]+(n()-.5)*.5]));else{g=m;const F=[0,1,0],E=Math.abs(g[1])>.95?[1,0,0]:F;y=Te(et(E,ue(g,ko(E,g))))}const k=Te(io(y,g)),x=(n()*2-1)*s,v=Math.cos(x),b=Math.sin(x),M=Ce(ue(k,v),ue(y,b)),_=et(ue(y,v),ue(k,b)),w=io(M,_),T=Te(Ce(Ce(ue(h,.5),ue(Te(et(u,i)),.4)),[0,.3,0])),L=so(c[0],c[1],n())*.5,A=L*1.04,D=[Math.max(0,Math.min(1,(p-.3)/.8)),n(),o.shade],j=d[Math.floor(n()*d.length)],[C,O,B,q]=Dr(j),P=Ce(u,ue(_,A*.2)),V=e.size,R=(n()-.5)*.7*A,S=r?[-1,0,1]:[-1,1];for(const F of S){const E=r?R*(1-F*F)+R*.5*Math.max(0,F):0,H=so(O,q,(F+1)/2);for(const N of[-1,1])e.vertex(Ce(Ce(Ce(P,ue(M,N*L)),ue(_,F*A)),ue(w,E)),T,[N<0?C:B,H],P,D,2)}for(let F=0;F<S.length-1;F++){const E=V+2*F;e.index.push(E,E+1,E+3,E,E+3,E+2)}}}function Mn(e){const t=(1+Math.sqrt(5))/2,o=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let n=0;n<e;n++){const i=new Map,r=[],d=(c,l)=>{const s=c<l?c+"_"+l:l+"_"+c;return i.has(s)||(i.set(s,o.length),o.push(o[c].map((f,h)=>(f+o[l][h])/2))),i.get(s)};for(const[c,l,s]of a){const f=d(c,l),h=d(l,s),p=d(s,c);r.push([c,f,p],[l,h,f],[s,p,h],[f,h,p])}a=r}return{pos:o,faces:a}}function dl(e,t,o=0){const a=Zt(5171+97*e+o),n=rl(e,a),i=new ll,r=t<1?4:6;if(n.trunk){const{r:s,top:f,taper:h,flare:p,wobble:u,twist:m=0}=n.trunk,g=t<1?[0,.1,.4,1]:[0,.05,.15,.35,.65,1],y=[],k=[],x=a()*6.28;for(const v of g){const b=u*v*v,M=x+v*m*Math.PI;y.push([Math.cos(M)*b,v*f,Math.sin(M)*b]),k.push(s*so(1,1-h,v)*(1+p*Math.pow(Math.max(0,1-v*7),2)))}y[0]=[y[0][0],-.15,y[0][2]],zo(i,y,k,r+3,!1)}for(const{path:s,r0:f,r1:h}of n.limbs){const[p,u,m]=s,g=t<1?3:5,y=[],k=[];for(let x=0;x<g;x++){const v=x/(g-1),b=1-v;y.push(Ce(Ce(ue(p,b*b),ue(u,2*b*v)),ue(m,v*v))),k.push(so(f,h,v))}zo(i,y,k,t<1?4:6,!0)}const d=n.lobes.reduce((s,f)=>Ce(s,ue(f.c,1/n.lobes.length)),[0,0,0]);if(t>=1&&e!==2&&e!==4)for(const s of n.lobes)for(let f=0;f<2;f++){const h=zn(a,.8),p=Ce(s.c,ue([h[0]*s.r[0],h[1]*s.r[1],h[2]*s.r[2]],-.15)),u=Ce(s.c,[h[0]*s.r[0]*.5,h[1]*s.r[1]*.5,h[2]*s.r[2]*.5]);zo(i,[p,u],[.03,.012],3,!0)}if(n.core)Wa(i,n.core.c,n.core.r,t<1?0:1,a);else if(e!==7){const s=[0,1,2].map(h=>Math.min(...n.lobes.map(p=>p.c[h]-p.r[h]))),f=[0,1,2].map(h=>Math.max(...n.lobes.map(p=>p.c[h]+p.r[h])));Wa(i,[0,1,2].map(h=>(s[h]+f[h])/2),[0,1,2].map(h=>.5*(f[h]-s[h])*.62),t<1?0:1,a,!0)}const c=n.lobes.reduce((s,f)=>s+f.n,0),l=Math.round(c*t*(n.dense??1.6));for(const s of n.lobes)cl(i,n,s,Math.max(3,Math.round(s.n*l/c)),a,d,t>=1);return i}const $e={broadleaf:0,pine:1,cypress:2,olive:3,poplar:4,willow:5,shrub:6},ke=10,Io=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,fl=[0,2,8,9,10,11,6,7,13,13,14,14,12,1,15,15],Sn=`
const int kindTiles[16]=int[16](${fl.join(",")});
vec2 tileUv(float kind, float slot, vec2 local) {
  int tile=kindTiles[int(kind+.5)*2+(slot>.5?1:0)];
  float col=float(tile-tile/4*4), row=float(tile/4);
  return vec2((col+.012+local.x*.976)*.25,1.-(row+1.-.012-local.y*.976)*.25);
}
`,hl=`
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
${Io}${Sn}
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
`,pl=`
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
`;function Ia(e,t,o,a,n){const i=o==="near";e.onBeforeCompile=r=>{r.uniforms.foliageMask={value:a},r.uniforms.seconds=ae("secondi");const d=i?"float tv; vec3 treeP=nearLocal(tv);":"float tv; vec3 treeP=treeLocal(position,part,shape,tv);",c=t&&!i?"if (part>.5 && part<1.5) treeP.xz*=.88;":"",s="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+(i?"vMaskUv=foliageUv;":"vMaskUv=tileUv(shape.x,aux.x,foliageUv);")+"vAux=aux;";if(r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+hl),r.fragmentShader=`uniform sampler2D foliageMask;
varying vec2 vMaskUv;
varying vec3 vAux;
`+r.fragmentShader.replace("#include <alphamap_fragment>",`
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
        }`:""}`),t)r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",d+c+s+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP;"),r.fragmentShader=`varying vec4 vTree;
varying vec3 vLocal;
`+Io+r.fragmentShader;else{r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",d+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+${i?"vec3(0.)":"vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)"}),shape.w);`).replace("#include <begin_vertex>",s+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP; vTint=tint;");const f=i?`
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
          }`;r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          ${Io}${Sn}${i?pl:""}`).replace("#include <color_fragment>",f).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
          #include <opaque_fragment>`)}},e.customProgramCacheKey=()=>o+(t?"d":"l")+(n?"m":"c")+(e.defines?.KIND??"")}const ul=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],vl={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function ml(e,t){const o=[],a=[],n=[],i=[],r=[],d=[],c=(p,u,m,g,y,k=0)=>{o.push(...p),a.push(...u),n.push(m,g),i.push(y),r.push(k,0,0)},l=e==="lobe"?ul:[[0,0,0,e==="mid"&&t<1?.55:1,0]];for(const[p,u,m,g,y]of l){const{pos:k,faces:x}=t<0?vl:Mn(e==="lobe"?y??0:t),v=o.length/3;for(const b of k){const M=Math.hypot(...b),_=[b[0]/M,b[1]/M,b[2]/M],w=[p+_[0]*g,u+_[1]*g,m+_[2]*g],T=Math.hypot(...w)||1,L=_[0]*.55+w[0]/T*.45,A=_[1]*.55+w[1]/T*.45,D=_[2]*.55+w[2]/T*.45,j=Math.hypot(L,A,D);c(w,[L/j,A/j,D/j],0,0,1)}for(const b of x)d.push(b[0]+v,b[1]+v,b[2]+v)}if(e==="mid"&&t<1){const p=Zt(431),u=10;for(let m=0;m<u;m++){const g=.85-1.2*m/(u-1),y=m*2.399963+p()*.4,k=Math.sqrt(1-g*g),x=new se(Math.cos(y)*k,g,Math.sin(y)*k),v=new se().crossVectors(x,new se(0,1,0));v.lengthSq()<.01&&v.set(1,0,0),v.normalize();const b=new se().crossVectors(x,v).normalize(),M=m%2,_=.56+p()*.14,w=.58+p()*.1,T=p()*Math.PI;for(let L=0;L<2;L++){const A=T+L*Math.PI/2,D=v.clone().multiplyScalar(Math.cos(A)).addScaledVector(b,Math.sin(A)),j=x.clone().multiplyScalar(.28+w),C=o.length/3,O=[j.clone().addScaledVector(D,-_).addScaledVector(x,-w),j.clone().addScaledVector(D,_).addScaledVector(x,-w),j.clone().addScaledVector(D,_).addScaledVector(x,w*.6),j.clone().addScaledVector(D,-_).addScaledVector(x,w*.6)];for(const[B,q]of O.entries())c([q.x,q.y,q.z],[x.x,x.y,x.z],B===1||B===2?1:0,B>=2?1:0,2,M);d.push(C,C+1,C+2,C,C+2,C+3)}}}else if(e!=="far"){const p=Zt(e==="lobe"?827:973),u=e==="lobe"?68:22;for(let m=0;m<u;m++){const g=p()*Math.PI*2,y=(p()-.49)*1.68,k=.86*Math.sqrt(1-y*y),x=[Math.cos(g)*k,y,Math.sin(g)*k],v=new se(...x).normalize(),b=new se().crossVectors(v,new se(0,1,0));b.lengthSq()<.01&&b.set(1,0,0),b.normalize();const M=new se().crossVectors(v,b).normalize(),_=p()<.5?0:1,w=o.length/3,T=.24+p()*.12,L=.27+p()*.12;for(let A=0;A<2;A++){const D=A*Math.PI*.56+p()*.35,j=b.clone().multiplyScalar(Math.cos(D)).addScaledVector(M,Math.sin(D)),C=new se().crossVectors(v,j).addScaledVector(v,A===0?.85:-1.6).normalize(),O=new se(...x),B=[O.clone().addScaledVector(j,-T).addScaledVector(C,-L),O.clone().addScaledVector(j,T).addScaledVector(C,-L),O.clone().addScaledVector(j,T).addScaledVector(C,L),O.clone().addScaledVector(j,-T).addScaledVector(C,L)];for(const[q,P]of B.entries())c([P.x,P.y,P.z],[v.x,v.y,v.z],q===1||q===2?1:0,q>=2?1:0,2,_);d.push(w+4*A,w+4*A+1,w+4*A+2,w+4*A,w+4*A+2,w+4*A+3)}}}const s=o.length/3,f=(p,u,m,g,y)=>c([p,u,m],[g,0,y],.125,.125,0);if(e==="lobe"){for(const p of[0,1])for(let u=0;u<4;u++){const m=u*Math.PI/2+Math.PI/4;f(Math.cos(m),p,Math.sin(m),Math.cos(m),Math.sin(m))}for(let p=0;p<4;p++){const u=(p+1)%4;d.push(s+p,s+u,s+4+p,s+u,s+4+u,s+4+p)}}else if(e==="mid"){for(const p of[0,Math.PI/2])for(const u of[0,1])for(const m of[-1,1])f(Math.cos(p)*m,u,Math.sin(p)*m,Math.cos(p)*m,Math.sin(p)*m);for(const p of[0,4])d.push(s+p,s+p+1,s+p+3,s+p,s+p+3,s+p+2)}const h=new Go;return h.setAttribute("position",new Fe(o,3)),h.setAttribute("normal",new Fe(a,3)),h.setAttribute("foliageUv",new Fe(n,2)),h.setAttribute("part",new Fe(i,1)),h.setAttribute("aux",new Fe(r,3)),h.setIndex(d),h}function gl(e,t){const o=dl(e,t?.55:1),a=new Go;return a.setAttribute("position",new Fe(o.position,3)),a.setAttribute("normal",new Fe(o.normal,3)),a.setAttribute("foliageUv",new Fe(o.uv,2)),a.setAttribute("anchor",new Fe(o.anchor,3)),a.setAttribute("aux",new Fe(o.aux,3)),a.setAttribute("part",new Fe(o.part,1)),a.setIndex(o.index),a}function Kt(e,t,o,a,n,i=0){const r=e==="near"?gl(i,n):ml(e,o),d=new Qa(new Float32Array(t*ke),ke);d.setUsage(Za),r.setAttribute("offset",new nt(d,3,0)),r.setAttribute("shape",new nt(d,4,3)),r.setAttribute("tint",new nt(d,3,7)),r.instanceCount=0;const c=e==="near"?{NEAR:1,KIND:i,REF_H:Da[i][0],REF_W:Da[i][1]}:e==="far"?{FAR:1,VFAR:1}:e==="mid"&&o<1?{FAR:1}:void 0,l=new Uo,s=new Jn({depthPacking:ei,side:Ao});for(const h of[l,s])h.alphaTest=e==="near"?.5:.31,h.side=Ao;if(l.alphaToCoverage=!n&&e!=="far",c)for(const h of[l,s])Object.assign(h,{defines:c});Ia(l,!1,e,a,n),Ia(s,!0,e,a,n);const f=new wt(r,l);return f.customDepthMaterial=s,f.castShadow=!0,f.receiveShadow=!0,f.frustumCulled=!1,f.visible=!1,{mesh:f,buffer:d,geometry:r,array:d.array,count:0,capacity:t}}const Yt=96;function xl(e){const t=e.length/ke;let o=1/0,a=1/0,n=-1/0,i=-1/0;for(let u=0;u<t;u++){const m=e[u*ke],g=e[u*ke+2];m<o&&(o=m),m>n&&(n=m),g<a&&(a=g),g>i&&(i=g)}t||(o=a=n=i=0);const r=Math.floor((n-o)/Yt)+1,d=Math.floor((i-a)/Yt)+1,c=new Uint32Array(t),l=new Uint32Array(r*d+1);for(let u=0;u<t;u++)c[u]=Math.floor((e[u*ke+2]-a)/Yt)*r+Math.floor((e[u*ke]-o)/Yt),l[c[u]+1]++;for(let u=0;u<r*d;u++)l[u+1]+=l[u];const s=l.slice(0,r*d),f=new Float32Array(e.length);for(let u=0;u<t;u++)f.set(e.subarray(u*ke,u*ke+ke),s[c[u]]++*ke);const h=[],p=[];for(let u=0;u<r*d;u++){if(l[u]===l[u+1])continue;let m=[1/0,1/0,1/0],g=[-1/0,-1/0,-1/0],y=0;for(let k=l[u];k<l[u+1];k++){const x=k*ke,v=f[x],b=f[x+1]+f[x+4]*.5,M=f[x+2];m=[Math.min(m[0],v),Math.min(m[1],b),Math.min(m[2],M)],g=[Math.max(g[0],v),Math.max(g[1],b),Math.max(g[2],M)],y=Math.max(y,Math.max(f[x+4],f[x+5])+3)}h.push(l[u],l[u+1]),p.push(m[0],m[1],m[2],g[0],g[1],g[2],y)}return{data:f,cells:Uint32Array.from(h),boxes:Float32Array.from(p)}}function yl(e,t,o,a){const{data:n,cells:i,boxes:r}=xl(t),d=n.length/ke,c=o?28:60,l=o?25:160,s=o?0:200,f=o?120:480,h=o?1100:1500,p=o?[$e.broadleaf,$e.pine,$e.cypress,$e.olive]:[$e.broadleaf,$e.pine,$e.cypress,$e.olive,$e.poplar,$e.willow,$e.shrub],u=new Map(p.map(B=>[B,Kt("near",l,0,a,o,B)])),m={lobe:Kt("lobe",o?1:4200,0,a,o),mid:Kt("mid",d,o?-1:1,a,o),far:Kt("far",d,o?-1:0,a,o)},g=[...u.values(),...Object.values(m)],y=new Oa;y.name="Alberi",y.userData.sets={...m,near:u},y.userData.atlas=a;for(const B of g)y.add(B.mesh);e.add(y);const k=new Zn,x=new Eo,v=new se(1/0,0,0),b=new se,M=new se,_=new se;let w=0,T=!0,L=!1;const A=Math.cos((o?3:1.4)*Math.PI/180),D=o?9:4,j=o?.05:.025;function C(B,q,P){const V=B.projectionMatrix.elements,R=V[0]+V[5]*7.3;B.getWorldDirection(b);const{x:S,y:F,z:E}=B.getWorldPosition(_);if(!P&&!T&&!L&&R===w&&b.dot(M)>A&&(S-v.x)**2+(F-v.y)**2+(E-v.z)**2<D*D)return;v.set(S,F,E),M.copy(b),w=R,k.setFromProjectionMatrix(x.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse));const H=k.planes.map(U=>[U.normal.x,U.normal.y,U.normal.z,U.constant]);for(const U of g)U.count=0;const N=[];for(let U=0;U<i.length;U+=2){const X=U*3.5,z=r[X],K=r[X+1],Z=r[X+2],ee=r[X+3],G=r[X+4],ie=r[X+5],Me=r[X+6],ge=Math.max(z-S,0,S-ee),J=Math.max(K-F,0,F-G),Ae=Math.max(Z-E,0,E-ie),Ue=Math.sqrt(ge*ge+J*J+Ae*Ae);if(Ue>h+350+Me)continue;let qe=!0;if(!T){const xe=Me+Ue*j;let de=!1;for(let oe=0;oe<6;oe++){const re=H[oe],le=re[0]>0?ee:z,he=re[1]>0?G:K,ye=re[2]>0?ie:Z;if(re[0]*le+re[1]*he+re[2]*ye+re[3]<-xe){de=!0;break}const we=re[0]>0?z:ee,be=re[1]>0?K:G,Le=re[2]>0?Z:ie;re[0]*we+re[1]*be+re[2]*Le+re[3]<xe&&(qe=!1)}if(de)continue}for(let xe=i[U];xe<i[U+1];xe++){const de=xe*ke,oe=n[de],re=n[de+1],le=n[de+2],he=oe-S,ye=re-F,we=le-E,be=Math.sqrt(he*he+ye*ye+we*we);if(be>h+350*n[de+6])continue;let Le=m.far;if(!T){if(!qe){const ce=Math.max(n[de+4],n[de+5])+3+be*j;let ve=!0;for(let lt=0;lt<6;lt++){const Qe=H[lt];if(Qe[0]*oe+Qe[1]*(re+n[de+4]*.5)+Qe[2]*le+Qe[3]<-ce){ve=!1;break}}if(!ve)continue}if(be<c&&u.has(n[de+3])){N.push(de,be);continue}Le=be<s&&m.lobe.count<m.lobe.capacity?m.lobe:be<f?m.mid:m.far}const rt=Le.count++*ke,Be=Le.array;for(let ce=0;ce<ke;ce++)Be[rt+ce]=n[de+ce]}}const W=N.length/2,$=Array.from({length:W},(U,X)=>X);W>l&&$.sort((U,X)=>N[2*U+1]-N[2*X+1]),$.forEach((U,X)=>{const z=N[2*U],K=N[2*U+1],Z=X<l?u.get(n[z+3]):K<s&&m.lobe.count<m.lobe.capacity?m.lobe:K<f?m.mid:m.far,ee=Z.count++*ke,G=Z.array;for(let ie=0;ie<ke;ie++)G[ee+ie]=n[z+ie]}),L=T||P,T=!1;for(const U of g)U.geometry.instanceCount=U.count,U.mesh.visible=U.count>0,U.buffer.clearUpdateRanges(),U.buffer.addUpdateRange(0,Math.max(1,U.count)*ke),U.buffer.needsUpdate=!0}const O=e.onBeforeRender;e.onBeforeRender=function(...B){O.apply(this,B);const[q,,P]=B;if(q.shadowMap.needsUpdate){const V=e.children.filter(R=>R.isDirectionalLight&&R.castShadow&&R.shadow.needsUpdate);if(V.length===1&&V[0].color.getHex()===0)return C(P,V[0].shadow.camera,!0);T=!0}C(P,P,!1)}}const Ra=`
  varying vec2 vKind;
  varying vec3 vLocal;
  varying vec3 vSight;
  varying float vDust;
`,wl=`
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
`;Pe("vernice",e=>{e.onBeforeCompile=t=>{t.vertexShader=Ra+`attribute vec2 kind;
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
        #endif`),t.fragmentShader=Ra+wl+t.fragmentShader.replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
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
        #include <opaque_fragment>`)}});Pe("ombra-auto",e=>{e.onBeforeCompile=t=>{t.vertexShader=`varying vec2 vBlob;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlob=position.xz;`),t.fragmentShader=`varying vec2 vBlob;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(vBlob);
      float e=pow(pow(q.x,3.)+pow(q.y,3.),1./3.);
      diffuseColor.a*=.95*(1.-smoothstep(.6,1.,e));`)}});const Ie=e=>{const t=e.toFixed(4);return t.includes(".")?t:t+"."},[Tt,Pt]=en(0,0),[Ro,$o]=en(1,0),$a=e=>`vec2[${e.length}](${e.map(([t,o])=>`vec2(${Ie(t)},${Ie(o)})`).join(",")})`,Jo=`
vec2 squareTilt=vec2(0.);
float sqHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float sqNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(sqHash(i),sqHash(i+vec2(1.,0.)),f.x),mix(sqHash(i+vec2(0.,1.)),sqHash(i+1.),f.x),f.y);
}
vec2 squareFrame(vec2 p) {
  p-=vec2(${Ie(Tt)},${Ie(Pt)});
  vec2 side=vec2(${Ie(Ro-Tt)},${Ie($o-Pt)});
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
  const vec2 lane[${fo.length}]=${$a(fo)};
  float off=1e3, along=0., run=0.;
  for (int i=0;i<${fo.length-1};i++) {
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
  const vec2 edge[${jt.length}]=${$a(jt)};
  bool hit=false;
  for (int i=0;i<${jt.length};i++) {
    vec2 a=edge[i], b=edge[i==0?${jt.length-1}:i-1];
    if ((a.y>p.y)!=(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) hit=!hit;
  }
  return hit?vec4(squarePaving(p,px),1.):vec4(0.);
}
`,Cn="normal=normalize(normal+mat3(viewMatrix)*vec3(squareTilt.x,0.,squareTilt.y));",qn=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`)};Pe("piazza-ciottoli",e=>{e.onBeforeCompile=t=>{qn(t),t.fragmentShader=`varying vec3 vSpot;
`+Jo+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float px=clamp(.55*max(length(dFdx(vSpot.xz)),length(dFdy(vSpot.xz))),.001,.7);
        diffuseColor.rgb*=squarePaving(vSpot.xz,px);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Cn)},e.customProgramCacheKey=()=>"piazza-ciottoli"});Pe("piazza-lastre",e=>{e.onBeforeCompile=t=>{qn(t),t.fragmentShader=`varying vec3 vSpot;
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
      diffuseColor.rgb+=vec3(.075,.072,.062)*smoothstep(.55,.95,spots)*fine*smoothstep(.3,.8,broad);`)},e.customProgramCacheKey=()=>"piazza-lastre"});Pe("colature",e=>{const t=e.onBeforeCompile;e.onBeforeCompile=(a,n)=>{t.call(e,a,n),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 from=vSpot.xz-vec2(${Ie(Tt)},${Ie(Pt)});
        float h=vSpot.y-${Ie(li)}, x=dot(vSpot.xz,vec2(${Ie(Ro-Tt)},${Ie($o-Pt)}));
        const vec4 ledges=vec4(17.2,9.05,6.92,4.92);
        float stain=0.;
        // Only on the front of the church, not on its sides.
        if (dot(from,vec2(${Ie($o-Pt)},${Ie(Tt-Ro)}))>-.4) for (int i=0;i<4;i++) {
          float below=ledges[i]-h, reach=.5+2.3*patches(vec2(x*2.3,float(i)*7.));
          if (below>0. && below<reach) stain=max(stain,(1.-below/reach)*smoothstep(.45,.8,patches(vec2(x*5.5,h*.25+float(i)*3.))));
        }
        diffuseColor.rgb*=1.-vec3(.36,.38,.4)*stain;
      }`)};const o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"-colature"});const bl=[".2,.2,.2",".15,.15,.145",".25,.235,.205",".2,.195,.18",".27,.245,.2",".25,.18,.115",".09,.12,.04",".2,.17,.085"],kl=[.22,.26,.33,.28,.2,.25,.2,.235],zl=`normal=normalize(mix(normal,normalize(mat3(viewMatrix)*vec3(0.,1.,0.)),.85*gRoad));
`,Ml=`
  {
    vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
    float hx=clamp(dFdx(gHeight),-.25,.25), hy=clamp(dFdy(gHeight),-.25,.25);
    vec3 r1=cross(sy,normal), r2=cross(normal,sx);
    float det=dot(sx,r1);
    vec3 grad=sign(det)*(hx*r1+hy*r2);
    normal=normalize(abs(det)*normal-grad*.004*(1.-smoothstep(25.,70.,length(vViewPosition))));
  }`,Sl=`
uniform sampler2D groundClasses;
uniform sampler2D groundDetail;
const vec2 groundOrigin=vec2(${tt.west}.,${tt.north}.);
const ivec2 groundCells=ivec2(${tt.columns},${tt.rows});
const vec3 groundAlbedo[8]=vec3[8](${bl.map(e=>`vec3(${e})`).join(",")});
const float groundLuma[8]=float[8](${kl.join(",")});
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
`;Pe("terreno",(e,t,o,a,n=!1)=>{e.customProgramCacheKey=()=>`terrain-${o.length}-${a}-${n}`,e.onBeforeCompile=i=>{i.uniforms.sheet={value:new Qt(t.x,t.z,t.width,t.depth)},i.vertexShader=`uniform vec4 sheet; varying vec2 vGround;
`+i.vertexShader.replace("#include <uv_vertex>","vMapUv = .5+((modelMatrix*vec4(position,1.)).xz-sheet.xy)/vec2(sheet.z,-sheet.w);").replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = (modelMatrix*vec4(position,1.)).xz;`),a&&Object.assign(i.uniforms,{streetIndex:ae("strade-indice"),streetData:ae("strade-dati"),groundClasses:ae("suolo-classi"),groundDetail:ae("suolo-dettaglio")});const r=o.map(({photo:d,area:c,opacity:l},s)=>(i.uniforms[`overlayMap${s}`]=ae(d),i.uniforms[`overlayArea${s}`]={value:new Qt(c.x,c.z,c.width,c.depth)},i.uniforms[`overlayOpacity${s}`]=l?ae(l):{value:1},`if (overlayOpacity${s}>0.) {
        vec4 r=overlayArea${s};
        float edge=min(r.z*.5-abs(vGround.x-r.x),r.w*.5-abs(vGround.y-r.y));
        if (edge>0.) {
          vec2 uv=vec2(.5+(vGround.x-r.x)/r.z,.5-(vGround.y-r.y)/r.w);
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(overlayMap${s},uv).rgb,overlayOpacity${s}*smoothstep(0.,30.,edge));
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
`:"")+Sl:""}
      ${a?Ks:""}
      ${a?Jo:""}
      `+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      ${r}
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
`+Cn+zl+(n?"":Ml)))}});Pe("lastroni",(e,t,o,a=!1)=>{e.customProgramCacheKey=()=>"lastroni-"+a,e.onBeforeCompile=n=>{n.uniforms.groundDetail=ae("suolo-dettaglio"),n.uniforms.alignment={value:new Qt(...t,...o)},n.vertexShader=`varying vec2 vPaving; uniform vec4 alignment;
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
      }`)}});Pe("acqua",(e,t)=>{const o=a=>({value:new Et(a)});e.onBeforeCompile=a=>{Object.assign(a.uniforms,{seconds:ae("secondi"),lips:{value:Array.from({length:64},(n,i)=>new St(...t[i]??[-1,0]))},deep:o("#424637"),shallow:o("#958264"),horizon:o("#deebef"),zenith:o("#779ac1"),foamColor:o("#e4ebe5")}),a.vertexShader=`varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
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
        #include <opaque_fragment>`)}});Pe("lastricato",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float style; varying float vStyle; varying vec2 vStone;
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
      }`)}});Pe("ciottoli-ad-anello",(e,t,o)=>{e.onBeforeCompile=a=>{a.vertexShader=`varying vec2 paving;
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
    `)}});Pe("stralli",(e,t)=>{e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a*=min(.6,75./distance(cameraPosition,vec3(${t.map(a=>a.toFixed(2))})));`)},e.customProgramCacheKey=()=>"stralli-"+t});const Se=new URLSearchParams(location.search),Cl=location.pathname;window.addEventListener("popstate",()=>{location.pathname!==Cl&&location.reload()});const at=new Ja,An=50;let Ea=0;function $t(e){const t=Ea=Math.max(Ea,Math.round(e));Y("loading-progress").value=t,Y("loading-percent").textContent=t+"%"}at.onProgress=(e,t,o)=>$t(An*t/o);function Mo(e,t){return $t(e),Y("loading-phase").textContent=t,new Promise(o=>requestAnimationFrame(()=>setTimeout(o,0)))}function ql(e){return $t(e),cn()}async function Al(e,t){at.itemStart(e);try{const o=await fetch("./"+e);if(!o.ok)throw new Error("Dati mancanti · "+e);return await t(o)}finally{at.itemEnd(e)}}function Tl(e,t=!1){return Zo("./data/"+e+".webp",at,t)}const So=e=>new URL("./data/"+e+".webp",location.href).href;async function Pl(){const e=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=e||innerWidth<700,o=Y("rotate"),a=matchMedia("(orientation:portrait)");let n=0,i=!0,r=()=>{};function d(){const I=e&&a.matches;I&&!o.open?(r(),o.showModal()):!I&&o.open&&o.close(),n=0}o.addEventListener("cancel",I=>I.preventDefault()),a.addEventListener("change",d),window.addEventListener("resize",d),d();const c=new ti({canvas:Y("view"),alpha:!1,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.shadowMap.type=oi;const l=new ai,s=new Ka(59,1,.4,13500),f=Se.has("scala")?te(Number(Se.get("scala"))||1,.3,1):void 0,h=f===void 0&&t&&(!Se.has("check")||Se.has("dinamica"))?jr():null;let p=f??1;const u=()=>p*Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)));function m(){c.setPixelRatio(u()),c.setSize(innerWidth,innerHeight,!1),s.aspect=innerWidth/innerHeight,s.fov=te(59/Math.min(1,s.aspect)**.35,59,80),s.updateProjectionMatrix()}window.addEventListener("resize",m),m();const g=c.domElement;g.addEventListener("webglcontextlost",()=>Tn("Grafica sospesa. Ricarica la scena per riprendere il volo.")),g.addEventListener("webglcontextrestored",()=>location.reload()),Ns();const y=ae("secondi");y.value=0;const k=hr(c,s,t,y),x=Ma(c,at,t),v=["city","corso","collegamento","nord","est","valley"],b=Promise.all([...v.map(I=>x.load(I)),x.load("sky",!1)]);b.catch(()=>{});const M="citta/",_=new URL("./"+M,location.href).href,w=Ei(_),T=async(I,Q)=>{at.itemStart(I);try{return await Q(I)}finally{at.itemEnd(I)}},L=await Al(M+(t?pi:ui),I=>I.json()),{files:A}=L,D=!t&&L.pages?.length?Ua(()=>import("./pagine-DgaJlWG8.js"),__vite__mapDeps([2,1,3,4,5,6,7]),import.meta.url).catch(I=>{console.warn("Uso le anteprime per i dettagli locali",I)}):void 0,j=T(L.blocks[0].file,I=>w.read(I));j.catch(()=>{});let C=()=>{};const O=new Promise(I=>{C=I}).then(()=>fetch(_+A.mappa)).then(I=>I.blob()).then(I=>createImageBitmap(I)),[B,q,P,V,R]=await Promise.all([T("branches.webp",()=>Gt("foglie",Fa,So("branches"),t)).then(La),ji(L.textures,Tl,I=>Zo(_+I,at)),T(A.collisioni,w.plain),T(A.piante,w.read),T(A.strade,w.read)]);await Mo(An,"Preparazione del terreno…");const S=await b,F=S.pop();x.dispose();const E=new Map(v.map((I,Q)=>[I,S[Q]]));for(const[I,Q]of E)Q.colorSpace=Ct,Q.anisotropy=4,ae(I).value=Q;F.colorSpace=Ct,F.wrapS=Ya,await Sa(c,[B,...q.filter(I=>I!==null),...E.values(),F]);const H=ae("ovest"),N=ae("ovest-opacita");H.value=E.get("valley"),N.value=0;let W,$;function U(I,Q){const He=Math.max(0,Math.abs(I-Ut.x)-Ut.width/2),je=Math.max(0,Math.abs(Q-Ut.z)-Ut.depth/2);if($||Math.hypot(He,je)<=950)return $??=(()=>{const me=Ma(c,new Ja,t);return me.load("ovest").finally(me.dispose)})().then(async me=>(me.colorSpace=Ct,me.anisotropy=4,await Sa(c,[me]),H.value=me,W=performance.now(),!0)).catch(me=>(console.error("Impossibile caricare l’ortofoto ovest",me),!1))}const X={offsets:Float32Array.from(R.streams["long:4"]),segments:R.streams["float:32"]};Ys(X),_s();const z=Oi(L,q,I=>E.get(I),L.textures),{hour:K,day:Z}=ar(Se),{sky:ee,light:G,setTime:ie,shade:Me}=lr(l,t,F,K,Z);l.add(...Bi(L)),yl(l,V.streams["float:40"],t,B),await Mo(60,"Preparazione degli edifici…");const ge=Ss(P),J=new br(ge.floor,[],it),Ae=Gr(X),Ue=(I,Q)=>Ae(I,Q,7)&&ge.footway(I,Q)>ge.floor(I,Q)+.06;let qe=(I,Q)=>!1;const xe=Promise.all([Gt("classi",Hr,So("suolo")),w.plain(A.coperto)]).then(([I,Q])=>(qe=Js(Q),Br(I))),de=il(l,ge.floor,(I,Q)=>Ae(I,Q,.9)||qe(I,Q)||ge.obstacle(I,Q)>-1/0||Ue(I,Q),t,xe,Gt("foglie",Fa,So("erba"),!1).then(La));Object.assign(J.airspace,ge);const oe=new Gi(l,L,z,w.read,t?{ask:150,drop:350}:{ask:300,drop:600});D?.then(I=>{I&&(oe.pages=new I.Pages(L,z,I.pageSource(c,_),Q=>c.initTexture(Q)))}),await oe.open(j);let re=!1;const le=()=>w.plain(A.cielo).then(I=>Gt("cielo",Ds,I)).then(Ws).then(()=>{re=!0},I=>console.warn(I));Se.has("check")&&(await le(),za(0,!0),await de);const he=k.compile(Hi(L,z),l);function ye(I,Q="centro"){J.reset(I,Q),c.shadowMap.needsUpdate=!0,n=0}const we=_r(J,s,zr(O),ye,K,ie),be=Se.get("view")?.split(",").map(Number),Le=Number(Se.get("t")),rt=Se.get("luogo"),Be=rt==="piazza-bilotti"?st.find(I=>I.name==="Piazza Bilotti"):[...dt,...ft,...ht].find(I=>I.id===rt),ce=Se.has("corso")?"corso":"centro",ve=Se.has("piedi");if(ve&&(Se.has("tour")||!be&&!Be&&ce==="centro")){const I=Rt.find(Q=>Q.id===Se.get("piedi"))??Rt[0];J.land(It(I.at)),Se.has("tour")&&J.walker&&(J.walker.guided=I.at)}else if(Se.has("tour"))ye(0,ce),J.elapsed=0;else if(be?.length===5&&be.every(Number.isFinite)){const[I,Q,He,je,me]=be,[pt,co]=wr(it,I,He);ye({x:pt,y:te(Q,180,550),z:co,heading:je,pitch:te(me,-90,90)}),ve&&J.land()&&(J.pose.pitch=te(me,-88,75))}else Be?(ye(Be.pose),ve&&J.land(Be.walk)):ve&&ce==="corso"?(ye(0,"corso"),J.land(st[0].walk)):Number.isFinite(Le)&&ye(te(Le,0,Xe),ce);async function lt(I,Q){ye(I,Q),await Qe()}async function Qe(I,Q){const{x:He,y:je,z:me}=J.pose;G(He,me,c.shadowMap,performance.now(),oe),oe.update(new se(He,je,me)),await oe.settled(I,Q),c.shadowMap.needsUpdate=!0}Se.has("check")&&Object.assign(window,{sim:{flight:J,renderer:c,scene:l,camera:s,blocks:oe,downloaded:()=>w.total.bytes,visit:lt,settle:Qe,walkAt:It,setTime:ie,resolution:()=>({scale:p,level:h?.level}),waitForWest:()=>U(J.pose.x,J.pose.z)??Promise.resolve(!1),westOpacity:()=>N.value}}),r=we.input.clear,await Qe(Se.has("check")?void 0:120,I=>$t(62+30*I)),await Mo(94,"Preparazione della vista…"),await he,await ql(98),document.addEventListener("visibilitychange",()=>{we.input.clear(),n=0});let ea=J.walker,ta=-1/0,oa=!1;c.setAnimationLoop(I=>{const Q=n?(I-n)*.001:0;if(n=I,o.open||we.paused()||document.hidden){n=0;return}if(h){Q===0&&h.interrupt();const aa=Q>0?h.frame(Q*1e3):h.scale;aa!==p&&(p=aa,m())}Q>0&&J.step(J.elapsed===null?Math.min(Q,.1):Q,we.input.read());const He=J.walker?.12:.4;s.near!==He&&(s.near=He,s.updateProjectionMatrix());const{x:je,y:me,z:pt,heading:co,pitch:Pn}=J.pose;U(je,pt),W!==void 0&&(N.value=te((I-W)/420,0,1),N.value===1&&(W=void 0));const Fn=J.walker&&J.walker===ea&&Q>0;s.position.set(je,Fn?me+(s.position.y-me)*Math.exp(-Q*17):me,pt),ea=J.walker,s.rotation.set(Pn*Re,-co*Re,0,"YXZ"),ee.position.copy(s.position),G(je,pt,c.shadowMap,I,oe),I-ta>120&&(oe.update(s.position),ta=I,oe.failures>=12&&!oa&&we.say("I dettagli della città non arrivano · Controlla la rete o ricarica la pagina",9e3),oa=oe.failures>=12),oe.stale(I,J.speed<1)&&(c.shadowMap.needsUpdate=!0),i||oe.pages?.frame(),y.value+=Math.min(.1,Q),re&&za(I),k(l,oe,Me,me-J.floor(je,pt)),i&&(i=!1,$t(100),Y("loading").hidden=!c.getContext().isContextLost(),Y("hud").hidden=Se.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),C(),re||le(),n=0),we.update(I,Q)})}function Tn(e){const t=Y("loading");if(t.hidden=!1,Y("loading-meter").hidden=!0,Y("loading-phase").textContent=e,!t.querySelector("button")){const o=document.createElement("button");o.className="primary",o.textContent="Riprova",o.onclick=()=>location.reload(),t.appendChild(o);const a=document.createElement("a");a.href="./index.html?sito",a.textContent="Torna al sito",t.appendChild(a)}}Pl().catch(e=>{console.error(e),Tn("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});export{Us as t,Es as w};
