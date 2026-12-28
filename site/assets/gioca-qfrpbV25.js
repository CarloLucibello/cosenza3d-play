const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-BwoqGTW0.js","./three-Bm4IWsdK.js","./pagine-Dy6TPSn8.js","./modulepreload-polyfill-B5Qt9EMX.js","./preload-helper-PPVm8Dsz.js","./areas-XVo7HgXx.js","./geo-DSrj1NEm.js","./gps-Dx3sRe6y.js","./links-Ik6_dlMp.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as Ao}from"./preload-helper-PPVm8Dsz.js";import{C as Tt,D as Po,T as To,L as na,M as ia,a as ra,b as qo,V as ot,P as sa,G as _o,B as Io,c as Yt,I as Xt,d as Lo,e as mt,f as Bt,S as Vt,g as re,h as Fo,i as la,j as at,k as ca,l as da,W as ao,m as fa,n as pa,o as nt,H as ha,U as ua,p as ma,R as Eo,q as va,r as Ro,s as ga,t as xa,u as kt,v as wa,w as Do,x as ya,y as ba,F as za,z as Ma,A as ka,E as Sa,J as Ca,K as Aa,N as no,O as Pa,Q as Ta,X as vt,Y as io,Z as jo,_ as qa,$ as _a,a0 as Ia}from"./three-Bm4IWsdK.js";import{o as Xe,c as He,w as Qe,a as Pe,b as Qt,d as je,n as ct,e as dt,f as Ze,g as gt}from"./areas-XVo7HgXx.js";import{r as ye,d as La,c as Fa,a as Ea,l as _t,o as xt,s as Uo,p as Ra}from"./geo-DSrj1NEm.js";import{d as Da}from"./gps-Dx3sRe6y.js";import{a as ja,p as Ua}from"./links-Ik6_dlMp.js";const ee=(e,t=0,o=1)=>Math.min(o,Math.max(t,e)),de=(e,t,o)=>e+(t-e)*o,ft=e=>ee(e)**2*(3-2*ee(e));function $t(e,{x:t,z:o,cols:a,rows:n,step:s}){return(r,f)=>{const l=ee((r-t)/s,0,a-1),c=ee((f-o)/s,0,n-1),i=Math.min(Math.floor(l),a-2),d=Math.min(Math.floor(c),n-2),p=d*a+i,h=l-i,u=c-d;return h+u<=1?e[p]*(1-h-u)+e[p+1]*h+e[p+a]*u:e[p+a+1]*(h+u-1)+e[p+1]*(1-u)+e[p+a]*(1-h)}}const ro=e=>ee(e*.52-.52,-1.2,4.2);function Ba(e,t,o,a){let n=1/0,s;for(let r=Math.max(1,t-4);r<=Math.min(e.length-1,t+5);r++){const f=e[r-1],l=e[r],c=l.x-f.x,i=l.z-f.z,d=ee(((o-f.x)*c+(a-f.z)*i)/Math.max(.001,c*c+i*i)),p=o-f.x-d*c,h=a-f.z-d*i,u=Math.hypot(p,h);if(u>=n)continue;n=u;const y=h*c-p*i>0?1:0,z=e.at(-1).along===0?1:0,M=de(f.along,l.along,d),b=y===z&&M>-11&&M<40,m=f.walls?.[y],v=l.walls?.[y];s={from:u,side:y,y:de(f.y,l.y,d),half:de(f.half,l.half,d),wall:!b&&m&&v?[de(m[0],v[0],d),de(m[1],v[1],d)]:void 0}}return s}function Va(e,t,o,a){const n=[];for(const[s,r]of t){const{from:f,y:l,half:c,wall:i}=Ba(s,r,o,a),d=f-c,p=i?f-i[0]-1.5:-1;i&&p>=0?e=Math.max(e,de(i[1]-.27,e,ft((p-1)/3))):n.push(i?Math.min(e,l+ro(d)):de(Math.min(e,l+ro(d)),e,ft((d-3)/4)))}return Math.min(e,...n)}function $a(e,t,o){const{x:a,z:n,cols:s,rows:r,step:f,heights:l,waterAbove:c,banks:i,channels:d,owner:p,index:h}=e,u=$t(l,e),y=$t(c,e),z=(v,w)=>Math.min(r-2,Math.floor((w-n)/f))*s+Math.min(s-2,Math.floor((v-a)/f)),M=(v,w)=>i[z(v,w)]===1;return{ground:(v,w)=>{if(!o(v,w))return t(v,w);const S=u(v,w);if(!M(v,w))return S;const L=new Map,g=z(v,w);for(const F of[g,g+1,g+s,g+s+1])p[F]&&L.set(d[p[F]-1],h[F]);return Va(S,L,v,w)},floor:(v,w)=>{if(!o(v,w))return-1/0;const S=y(v,w);return S>0?u(v,w)+S:-1/0},bank:M}}const Oa="indice-6fc662495e66bd.json",Wa="indice-12f419e638e20e.json",Na=({zone:e,at:t})=>[t,...e].join(),Ga=1,Ha=2,Ka=4,Ya=8,Ot=new Map,It=new Map;function ue(e){return It.has(e)||It.set(e,{value:null}),It.get(e)}function Ae(e,t){if(Ot.has(e))throw new Error("Ricetta già presente · "+e);return Ot.set(e,t),(o,...a)=>((o.userData.recipe??=[]).push([e,...a]),t(o,...a),o)}function Xa(e,t){for(const[o,...a]of t){const n=Ot.get(o);if(!n)throw new Error("Ricetta sconosciuta · "+o);n(e,...a)}return e.userData.recipe=t,e}const Qa=new Map,so=32,Za=`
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
`,Mt={tiles:`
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
    #endif`};new Tt(.5,.37,.28);Ae("intemperie",(e,t)=>{e.onBeforeCompile=o=>{o.vertexShader=`varying vec3 vSpot;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(o.uniforms.patina=ue("patina")),o.fragmentShader=`uniform sampler2D patina;
`+Za+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Mt[t])},e.customProgramCacheKey=()=>"weather-"+t});const Lt=64;Ae("celle",(e,t)=>{const o=e.onBeforeCompile;e.onBeforeCompile=(n,s)=>{o.call(e,n,s),t&&(n.uniforms.historic=ue("plaster"),n.uniforms.patina=ue("patina"),n.fragmentShader=`uniform sampler2D historic;
`+n.fragmentShader.replace(Mt.render,`if (vMapUv.y<4.) { ${Mt.plaster}
        } else { ${Mt.render} }`)),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        ${t?`if (vMapUv.y<4.) {
          vec2 plasterUv=vMapUv;
          if (plasterUv.x<0.) {
            float firstPlain=floor(-plasterUv.x/${so}.)-1.;
            plasterUv.x=mod(-plasterUv.x,${so}.)-.5;
            vec2 wall=vec2(.02,.895)+.085*fract(8.*plasterUv);
            vec2 texel=8.*(1.-plasterUv.y)>=firstPlain?wall:plasterUv;
            diffuseColor*=textureGrad(historic,texel,dFdx(plasterUv),dFdy(plasterUv));
          } else diffuseColor*=texture2D(historic,plasterUv);
        } else`:""} {
        float atlasRow=floor(vMapUv.y/32.), down=vMapUv.y-atlasRow*32., u=vMapUv.x;
        // Negative u carries the distance to the threshold, in fractions of a storey.
        float code=u<0. ? ceil(-u/${Lt}.) : 0.;
        u+=code*${Lt}.;
        float column=u+floor(down)*4., scaleV=1.;
        float entrance=floor(atlasRow/8.);
        atlasRow=mod(atlasRow,8.);
        if (entrance>.5 && down>=24.) {
          atlasRow=7.;
          column=entrance<1.5?mod(u,4.):2.*entrance+mod(u,2.);
          down-=24.;
          float foot=code>0.?(code-1.)/${Lt}.:1., head=max(0.,foot-1.);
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
      }`)};const a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+(t?"-mixed-cells":"-cells")});function Ja(e,t){return Qa.set(e,t),ue(e).value=t,t}function en(e){const t=new Worker(new URL(""+new URL("lettore-D_7YJnVe.js",import.meta.url).href,import.meta.url),{type:"module"}),o=new Map,a={bytes:0};let n=0;t.onmessage=({data:{id:r,content:f,bytes:l,error:c}})=>{const{resolve:i,reject:d}=o.get(r);o.delete(r),a.bytes+=l??0,f?i(f):d(new Error(c))},t.onerror=r=>{for(const{reject:f}of o.values())f(new Error("Lettura dei blocchi interrotta · "+r.message));o.clear()};const s=(r,f)=>new Promise((l,c)=>{const i=++n;o.set(i,{resolve:l,reject:c}),t.postMessage({id:i,url:e+r,plain:f})});return{total:a,read:r=>s(r),plain:r=>s(r,!0)}}const tn={MeshLambertMaterial:qo,MeshPhongMaterial:ra,MeshBasicMaterial:ia,LineBasicMaterial:na};async function on(e,t,o){return Promise.all(e.map(async({picture:a,photo:n,file:s,raw:r,name:f,settings:l,repeat:c})=>{const i=a?await t(a):s?await o(s):r?new Po(Uint8Array.from(atob(r.data),d=>d.charCodeAt(0)),r.width,r.height):new To;return Object.assign(i,l),c&&i.repeat.set(...c),r&&(i.needsUpdate=!0),f&&Ja(f,i),n?null:i}))}function an({materials:e},t,o,a){return e.map(({type:n,params:s,maps:r,recipe:f})=>{const l=new tn[n];for(const[c,i]of Object.entries(s)){const d=l[c];d instanceof Tt||d instanceof ot?d.fromArray(i):l[c]=i}for(const[c,i]of Object.entries(r))l[c]=t[i]??o(a[i].photo);return f?Xa(l,f):l})}const it=e=>(e.onUpload(()=>{e.array=null}),e);function nn({streams:e},t,o){const a={};for(const[n,s]of Object.entries(t)){const[r,f]=n.split(":"),l=e[n],c=Number(f)/l.BYTES_PER_ELEMENT,i=l.subarray(s*c,(s+o)*c);if(l instanceof Float32Array)a[r]=it(new Yt(i,c));else{const d=it(new la(i,c));a[r]=new at(d,3,0,!0),r==="position"&&(a.fine=new at(d,2,2,!0))}}return a}function rn(e,t,o){const{header:{materials:a,geometries:n,meshes:s,common:r=[]},streams:f}=e,l=new Map,c=({geometry:i,index:[d,p,h]})=>{const{at:u,count:y,sphere:z}=n[i],M=JSON.stringify(u),b=new Io;l.has(M)||l.set(M,nn(e,u,y));for(const[m,v]of Object.entries(l.get(M)))b.setAttribute(m,v);return b.setIndex(it(new Yt(f[d].subarray(p,p+h),1))),b.boundingSphere=new Vt(new re(...z),z[3]),b};return o.push(...r.map(c)),s.map(i=>{const{name:d,material:p,matrix:h,flags:u,order:y,instances:z}=i,M=i.shared?o[i.geometry]:c(i),b=t.get(a[p]);let m;if(z){const v=new Xt(M,b,0),{count:w,at:S,tint:L,sphere:g,box:F}=z;v.count=w,v.instanceMatrix=it(new Bt(f["instances:64"].subarray(16*S,16*(S+w)),16)),L!==void 0&&(v.instanceColor=it(new Bt(f["tints:12"].subarray(3*L,3*(L+w)),3))),v.boundingSphere=new Vt(new re(...g),g[3]),v.boundingBox=new Fo(new re(...F),new re(...F.slice(3))),m=v}else m=u&Ka?new Lo(M,b):new mt(M,b);return d&&(m.name=d),m.castShadow=!!(u&Ga),m.receiveShadow=!!(u&Ha),m.renderOrder=y??0,h.length===4?m.matrix.makeScale(h[3],h[3],h[3]).setPosition(h[0],h[1],h[2]):m.matrix.fromArray(h),m.matrixAutoUpdate=!1,m.matrixWorld.copy(m.matrix),m.visible=!1,m})}const sn=({lights:e})=>e.map(({color:t,intensity:o,distance:a,decay:n,at:s})=>{const r=new sa(new Tt(...t),o,a,n);return r.position.set(...s),r});function ln({programs:e},t){const o=new _o;for(const{material:a,attributes:n,instanced:s,tinted:r,shaded:f,casts:l}of e){const c=new Io;for(const[d,p]of n)c.setAttribute(d,new Yt(new Float32Array(3*p),p));const i=s?new Xt(c,t[a],1):t[a].type.startsWith("Line")?new Lo(c,t[a]):new mt(c,t[a]);r&&(i.instanceColor=new Bt(new Float32Array(3),3)),i.receiveShadow=!!f,i.castShadow=!!l,i.frustumCulled=!1,o.add(i)}return o}const Ft=e=>new Fo(new re(e[0],e[1],e[2]),new re(e[3],e[4],e[5]));class cn{failures=0;bytes=0;pages;present;state;retry;missed;away;slack;zones;near;common=[];boxes;lit=new Set;arrivals=0;partial=!1;drawn=-1/0;coming=0;eye=new re(1/0,0,0);scene;index;materials;gates;read;reach;constructor(t,o,a,n,s){this.scene=t,this.index=o,this.read=n,this.reach=s;const{blocks:r,gates:f}=o;this.materials=new Map(o.materials.map(({id:l},c)=>[l,a[c]])),this.gates=new Map(f.map((l,c)=>[Na(l),c])),this.present=r.map(()=>[]),this.state=r.map(()=>"absent"),this.retry=r.map(()=>0),this.missed=r.map(()=>0),this.away=new Float32Array(r.length),this.slack=new Float32Array(r.length),this.near=new Uint8Array(f.length),this.zones=f.map(({zone:l})=>l.length===4?new Vt(new re(...l),l[3]):Ft(l)),this.boxes=r.map(l=>l.cast?Ft(l.box):null)}async open(t){this.state[0]="coming",this.place(0,await t)}get loaded(){return this.state.filter(t=>t==="here").length}get pending(){return this.missing(1/0)+(this.pages?.pending??0)}missing(t){return this.wanted().filter(o=>this.state[o]!=="here"&&!this.retry[o]&&(t===1/0||this.slack[o]<0&&this.away[o]<t)).length}wanted(){const t=[];for(let o=1;o<this.state.length;o++)(this.lit.has(o)||this.slack[o]<this.reach.ask)&&t.push(o);return t}update(t){this.eye.copy(t),this.slack.fill(1/0),this.away.fill(1/0);const{gates:o}=this.index;for(let a=0;a<o.length;a++){const n=this.zones[a].distanceToPoint(t),{at:s,blocks:r}=o[a];for(const f of r)this.away[f]=Math.min(this.away[f],n),this.slack[f]=Math.min(this.slack[f],n-s)}this.fetch();for(let a=1;a<this.state.length;a++)this.state[a]==="here"&&this.slack[a]>this.reach.drop&&!this.lit.has(a)&&this.drop(a);this.pages?.update(t,a=>this.state[a]==="here")}fetch(){const t=performance.now(),o=this.wanted().filter(n=>this.state[n]==="absent"&&this.retry[n]<=t),a=n=>this.slack[n]<0?this.away[n]:this.slack[n]<this.reach.ask?1e4+this.slack[n]:1e5;o.sort((n,s)=>a(n)-a(s));for(const n of o){if(this.coming>=10)break;this.ask(n)}}async ask(t){this.state[t]="coming",this.coming++;try{const o=await this.read(this.index.blocks[t].file);this.place(t,o),this.retry[t]=this.missed[t]=this.failures=0}catch(o){console.warn(o instanceof Error?o.message:o),this.failures++,this.state[t]="absent",this.retry[t]=performance.now()+15e3*2**Math.min(this.missed[t]++,4)}finally{this.coming--}this.fetch()}place(t,o){const a=rn(o,this.materials,this.common),n=o.header.gates.map(s=>this.gates.get(s)+1);this.present[t]=a.map((s,r)=>{const{gates:f,flags:l,box:c}=o.header.meshes[r];return this.scene.add(s),{mesh:s,gates:f.map(i=>Math.sign(i)*n[Math.abs(i)-1]),hidden:!!(l&Ya),box:s.castShadow&&c?Ft(c):void 0}}),this.state[t]="here",this.bytes+=this.index.blocks[t].bytes,this.present[t].some(s=>s.box)&&this.arrivals++}drop(t){const o=new Set(this.common);for(const{mesh:a}of this.present[t]){a.removeFromParent();const{geometry:n}=a;o.has(n)||n.dispose(),a instanceof Xt&&a.dispose()}this.present[t]=[],this.state[t]="absent",this.bytes-=this.index.blocks[t].bytes}shine(t){this.lit.clear(),this.boxes.forEach((o,a)=>{o&&t.intersectsBox(o)&&this.lit.add(a)}),this.eye.x<1/0&&this.update(this.eye)}lacking(){return[...this.lit].some(t=>this.state[t]!=="here"&&!this.retry[t])}stale(t,o){return!this.arrivals||this.lacking()?!1:this.partial||t-this.drawn>(o?500:5e3)}cast(t){this.arrivals=0,this.partial=this.lacking(),this.drawn=performance.now();for(const o of this.present)for(const{mesh:a,box:n}of o)a.visible=a.castShadow=!!n&&t.intersectsBox(n)}seen(t){const{gates:o}=this.index;for(let a=0;a<o.length;a++)this.near[a]=Number(this.zones[a].distanceToPoint(t)<o[a].at&&o[a].blocks.every(n=>this.state[n]==="here"));for(const a of this.present)for(const{mesh:n,gates:s,hidden:r}of a)n.visible=!r&&s.every(f=>f>0?this.near[f-1]===1:this.near[-f-1]===0)}async settled(t=1/0,o){const a=this.missing(t);for(let n=a;n>0;n=this.missing(t))o?.(1-n/a),await new Promise(s=>setTimeout(s,15));this.pages?.update(this.eye,n=>this.state[n]==="here")}}const lo=-1353.9,co=-2248.4,Bo=106,fo=110,Vo=Math.PI/180,po=Math.sin(Bo*Vo),ho=Math.cos(Bo*Vo),dn=[252.97,252.54,251.71,250.7,249.53,248.35,247.18,246,244.71,243.77],$o=[253.02,252.88,252.68,252.28,251.8,251.25,250.65,250.1,249.6,249.12,248.5],fn=[256.6,257,257.7,257.6,257.55,257.35,256.4],Ke=13,Oo=68,St=(e,t)=>{const o=Math.max(0,Math.min(t/12,e.length-1.0001)),a=Math.floor(o);return de(e[a],e[a+1],o-a)},pn=e=>St(dn,e),Wo=(e,t)=>[(e-lo)*po-(t-co)*ho,(e-lo)*ho+(t-co)*po],wt=(e,t,o,a)=>ft(Math.min(1,Math.max(0,Math.min(e-t,o-e)/a)));function hn(e){return(t,o)=>{const[a,n]=Wo(t,o);if(a<-8||a>124||n<-17||n>22)return e(t,o);const s=e(t,o);return n<Ke?de(s,St($o,a),wt(a,-8,124,8)*wt(n,-17,Ke+4,4)):de(s,St(fn,a),wt(a,-8,Oo+6,6)*wt(n,Ke-5,22,5))}}function un(e){const t=pn,o=(s,r,f)=>{const[l,c]=Wo(s,r);return l>=0&&l<=(f?fo+6:fo)&&Math.abs(c)<(f?10:4)?t(l)-(f?.45:0):f&&l>-6&&l<Oo+4&&c>=Ke-1&&c<Ke+4?c<Ke+2.4?Math.min(e(s,r),St($o,l)-.3):e(s,r)-.3:e(s,r)};return{terrain:(s,r)=>o(s,r,!0),floor:(s,r)=>o(s,r,!1),bed:t}}function mn(e){return t=>{if(t<=e[0][0])return e[0][1];for(let o=1;o<e.length;o++){if(t>e[o][0])continue;const[a,n]=e[o-1],[s,r]=e[o];return n+(r-n)*(t-a)/(s-a)}return e[e.length-1][1]}}function vn(e,t,o){let a=0,n=1/0,s=0,r=0;for(let f=1;f<e.length;f++){const l=e[f-1],c=Math.hypot(e[f][0]-l[0],e[f][1]-l[1]),i=(e[f][0]-l[0])/c,d=(e[f][1]-l[1])/c,p=(t-l[0])*i+(o-l[1])*d,h=(o-l[1])*i-(t-l[0])*d,u=Math.max(f>1?-p:0,f<e.length-1?p-c:0,0),y=Math.hypot(h,u);y<n&&(n=y,s=a+Math.max(f>1?0:p,Math.min(f<e.length-1?c:p,p)),r=h),a+=c}return{s,t:r}}function gn({axis:e,w:t,length:o,start:a,end:n,ya:s,yb:r,ha:f,hb:l,profile:c},i,d){const{s:p,t:h}=vn(e,i,d);return p<-a||p>o+n||Math.abs(h)>t/2-.45?-1/0:p<0?s+(f-s)*(-p/a):p>o?r+(l-r)*((p-o)/n):c(p)}function xn(e){return(t,o)=>{let a=-1/0;for(const n of e)a=Math.max(a,gn(n,t,o));return a}}function wn({inside:e,blocked:t,deck:o,floor:a,ground:n,banks:s,trunk:r,steps:f,sidewalk:l}){return(c,i)=>{if(!e(c,i)||t(c,i)>-1/0)return-1/0;const d=o(c,i);if(d>-1/0)return d;const p=a(c,i);if(s(c,i)>-1/0||p>n(c,i)+.01||r(c,i))return-1/0;const h=f(c,i);return h<=p&&Math.hypot(a(c+.2,i)-p,a(c,i+.2)-p)>.16?-1/0:Math.max(p,h,l(c,i))}}const yn=1,Re=["plain","overhead","tread","barrier","furniture","posts"],uo=[3,1,5,9,2,2],bn=["terrain","riverbed","water",...Re,"holes","rasters","trunks","pavements","decks"],zn=[!1,!1,!1,!0,!0,!0],Mn=[1,2,3,4,6,8,10,13,17,22,30,40,60,90],kn=Uint8Array.from({length:1021},(e,t)=>1+Mn.filter(o=>t>=o).length),_e=-32768,Zt=[32,8,8],Sn=32767,Cn=.25,An=.01;class oe{constructor(t){this.b=t}p=0;get done(){return this.p>=this.b.length}byte(){return this.b[this.p++]}varint(){let t=0,o=1,a;for(;(a=this.b[this.p++])>127;)t+=(a&127)*o,o*=128;return t+a*o}zig(){const t=this.varint();return t%2?-(t+1)/2:t/2}}function mo(e){const t=new oe(e),o=t.varint(),a=Array.from({length:o},()=>t.varint());let n=t.p;return a.map(s=>e.subarray(n,n+=s))}class Ce{constructor(t,o,a){this.lo=t,this.hi=o,this.overflow=a}static of(t,o,a){return new Ce(new oe(t),new oe(o),a)}next(){const t=this.lo.byte()|this.hi.byte()<<8,o=t>=65280?this.overflow.varint():t;return o%2?-(o+1)/2:o/2}}const Et=18,Rt=20;function Pn(e,t,o,a){const{cols:n,rows:s}=e,r=n+4,f=new oe(a[0]),l=a[1],c=new Int16Array(r*(s+2)).fill(_e),i=new Uint8Array(r*(s+2)),d=new Float32Array(n*s),p=new oe(a[2]),h=new oe(a[3]),[u,y,z,M,b]=t,m=[],v=[];let w=0,S=-1,L=0,g=p.done?-1:p.varint(),F=0,D=0,P=0;for(let T=0;T<s;T++){w+=f.zig(),S+=f.zig(),m.push(w),v.push(S);const I=(T+2)*r+2;for(let X=w;X<=S;X++){const C=I+X,q=c[C-1],H=c[C-r],j=c[C-r-1],k=c[C-r+1],U=c[C-2],B=c[C-2*r];let V=0,$;for(q>_e&&H>_e&&j>_e&&k>_e&&U>_e&&B>_e?(V=kn[i[C-1]+i[C-r]+i[C-r+1]+i[C-2]],$=q+(u*(H-q)+y*(j-q)+z*(k-q)+M*(U-q)+b*(B-q)+32>>6)):$=q>_e?q:H>_e?H:0;P<=24;)D|=l[F++]<<24-P,P+=8;const _=Math.clz32(~D);let A;if(_<Et){const x=o[V];D<<=_+1,A=_<<x|(x?D>>>32-x:0),D<<=x,P-=_+1+x}else{for(D<<=Et,P-=Et;P<=24;)D|=l[F++]<<24-P,P+=8;A=D>>>32-Rt,D<<=Rt,P-=Rt}const N=A>>>1^-(A&1);c[C]=$+N,i[C]=Math.min(255,Math.abs(N));let Q=0;L++===g&&(Q=h.zig(),g=p.done?-1:g+1+p.varint()),d[T*n+X]=(c[C]*100+Q)/1e3}}const R=m.map((T,I)=>T<=v[I]),Y=T=>{for(let I=0;;I++){if(T-I>=0&&R[T-I])return T-I;if(T+I<s&&R[T+I])return T+I}};for(let T=0;T<s;T++){const I=Y(T);I!==T?d.copyWithin(T*n,I*n,I*n+n):(d.fill(d[T*n+m[T]],T*n,T*n+m[T]),d.fill(d[T*n+v[T]],T*n+v[T]+1,T*n+n))}return d}function Tn(e,t){const o=Int32Array.from(e.flatMap(n=>[n,n+1,n+t,n+t+1])).sort(),a=[];for(const n of o)n!==a.at(-1)&&a.push(n);return a}function qn(e,t){const{cols:o,rows:a}=e,n=new oe(t[0]),s=new oe(t[1]),r=new oe(t[2]),f=new Uint8Array(o*a),l=new Uint8Array(o*a),c=new Uint16Array(o*a),i=[];let d=-1;for(;!n.done;)d+=1+n.varint(),f[d]=1,i.push(d);let p=0;for(const L of Tn(i,o)){const g=s.varint();l[L]=g,g&&(c[L]=p=p+r.zig())}const[h,u,y,z,M,b,m,v,w]=t.slice(3).map(L=>new oe(L)),S=[];for(let L=h.varint();L>0;L--){const g=h.varint(),F=h.zig()/1e3,D=Object.assign(new Array(g),{weirs:[]});let P=0,R=0,Y=0,T=0,I=0,X=0,C=0,q=0,H=0,j=0;for(let k=h.varint();k>0;k--){const U=j+h.varint(),B=h.varint();j=U+B;for(let V=U;V<j;V++){P+=u.zig(),R+=y.zig(),Y+=z.zig(),T+=M.zig(),I+=b.zig();const $=m.varint(),_=[void 0,void 0];$&1&&(X+=v.zig(),C+=w.zig(),_[0]=[X/1e3,C/1e3]),$&2&&(q+=v.zig(),H+=w.zig(),_[1]=[q/1e3,H/1e3]),D[V]={x:P/1e3,z:R/1e3,y:Y/1e3,half:T/1e3,along:I/1e3,walls:_}}}D[g-1]||(D[g-1]={x:0,z:0,y:0,half:0,along:F}),S.push(D)}return{banks:f,owner:l,index:c,channels:S}}function _n(e,t){const o=new Float32Array(e.cols*e.rows),a=new oe(t[0]),n=new oe(t[1]);let s=-1,r=0;for(;!a.done;)s+=1+a.varint(),r+=n.zig(),o[s]=r/1e3;return o}function In(e,t){const{grid:o}=e,a=Pn(o,e.weights,e.rice,t[0]),n={...o,heights:a,waterAbove:_n(o,t[2]),...qn(o,t[1])},s=o.x+(o.cols-1)*o.step,r=o.z+(o.rows-1)*o.step,f=$a(n,(c,i)=>f.ground(ee(c,o.x,s),ee(i,o.z,r)),(c,i)=>c>=o.x&&c<=s&&i>=o.z&&i<=r),l=un(hn(f.ground)).floor;return{lattice:n,survey:f,ground:l,floor:((c,i)=>Math.max(l(c,i),f.floor(c,i)))}}function vo(e,t,o){const a=new oe(e[0]),n=new oe(e[1]),s=new oe(e[6]),r=Ce.of(e[2],e[3],s),f=Ce.of(e[4],e[5],s),l=new Int32Array(t+1);let c=new Int32Array(1024),i=new Int32Array(1024),d=0,p=0,h=0,u=0;for(let y=0;y<t;y++){const z=a.varint();if(l[y]=d,d+z>c.length){const M=new Int32Array(Math.max(c.length*2,d+z)),b=new Int32Array(M.length);M.set(c),b.set(i),c=M,i=b}for(let M=0;M<z;M++,d++){const b=n.varint();if(b){c[d]=c[d-b],i[d]=i[d-b];continue}const m=M===0?r:f,v=m.next(),w=m.next();M===0?(c[d]=p+v,i[d]=h+w):o&&M===3?(c[d]=c[d-3]+c[d-1]-c[d-2]+v,i[d]=i[d-3]+i[d-1]-i[d-2]+w):o&&M<3&&l[y]-u>M?(c[d]=c[d-1]+c[u+M]-c[u+M-1]+v,i[d]=i[d-1]+i[u+M]-i[u+M-1]+w):(c[d]=c[d-1]+v,i[d]=i[d-1]+w)}u=l[y],p=c[u],h=i[u]}return l[t]=d,{start:l,xs:c.subarray(0,d),zs:i.subarray(0,d)}}function Ln({x:e,z:t,r:o,cols:a,rows:n,nearest:s,heights:r},f,l){const c=ee((f-e)/o,0,a-1),i=ee((l-t)/o,0,n-1);if(s){const M=r[Math.round(i)*a+Math.round(c)];return M===M?M:-1/0}const d=Math.min(Math.floor(c),a-2),p=Math.min(Math.floor(i),n-2),h=p*a+d,u=c-d,y=i-p,z=u+y<=1?r[h]*(1-u-y)+r[h+1]*u+r[h+a]*y:r[h+a+1]*(u+y-1)+r[h+1]*(1-y)+r[h+a]*(1-u);return z===z?z:-1/0}function Fn(e,t){const o=t-1&7,a=t-1>>3===1,n=2**o/32,s=e[0]/100,r=e[1]/100;return{x:s,z:r,r:n,nearest:a,cols:Math.ceil((e[2]/100-s)/n)+1,rows:Math.ceil((e[3]/100-r)/n)+1}}function En(e,t){const o=Re.map(C=>e.counts[C]),a=o.reduce((C,q)=>C+q,0),n=new Float64Array(a),s=new Uint8Array(a),r=new Float64Array(4*a),f=new Int32Array(a+1),l=new Uint8Array(a),c=Re.map((C,q)=>vo(t[q],o[q],zn[q])),i=vo(t[Re.length],e.counts.holes,!1),d=c.reduce((C,q)=>C+q.xs.length,0),p=new Float64Array(d+i.xs.length),h=new Float64Array(p.length);for(let C=0;C<i.xs.length;C++)p[d+C]=i.xs[C]/100,h[d+C]=i.zs[C]/100;const u=new Map;let y=0,z=0,M=0;Re.forEach((C,q)=>{const{xs:H,zs:j,start:k}=c[q],U=t[q],B=Ce.of(U[7],U[8],new oe(U[9])),V=new oe(U[10]),$=new oe(U[11]);let _=0;for(let A=0;A<o[q];A++,y++){f[y]=z;let N=H[k[A]],Q=j[k[A]],x=N,K=Q;for(let Z=k[A];Z<k[A+1];Z++,z++){const te=H[Z],O=j[Z];p[z]=te/100,h[z]=O/100,te<N?N=te:te>x&&(x=te),O<Q?Q=O:O>K&&(K=O)}r[4*y]=N/100,r[4*y+1]=Q/100,r[4*y+2]=x/100,r[4*y+3]=K/100,uo[q]&5&&(n[y]=(_+=B.next())/100),s[y]=uo[q];for(let Z=V.varint();Z>0;Z--,M++){const te=u.get(y)??[];te.push([d+i.start[M],d+i.start[M+1]]),u.set(y,te)}q===2&&(l[y]=$.varint())}}),f[a]=z;let b;const m=()=>{const C=new Array(a),q=t[Re.length+1][0],H=new oe(t[Re.length+1][1]);let j=0;for(let k=0;k<a;k++){if(!l[k])continue;const U=Fn([0,1,2,3].map(N=>Math.round(r[4*k+N]*100)),l[k]),{cols:B,rows:V}=U,$=new Float32Array(B*V),_=new Int32Array($.length),A=n[k];for(let N=0,Q=0;N<V;N++)for(let x=0;x<B;x++,Q++){let K=q[j++];K===255&&(K=H.varint()),_[Q]=(x>0&&N>0?_[Q-1]+_[Q-B]-_[Q-B-1]:x>0?_[Q-1]:N>0?_[Q-B]:0)+(K>>>1^-(K&1)),$[Q]=_[Q]===Sn?NaN:A-_[Q]/100}C[k]={...U,heights:$}}return b=C},{x:v,z:w,cols:S,rows:L,step:g}=e.grid,F=Zt[0],D=Math.ceil((S-1)*g/F)+1,P=Math.ceil((L-1)*g/F)+1,R=new Int32Array(D*P+1),Y=C=>{for(let q=0;q<a;q++){const H=Math.max(0,Math.floor((r[4*q]-1.3-v)/F)),j=Math.min(D-1,Math.floor((r[4*q+2]+1.3-v)/F)),k=Math.max(0,Math.floor((r[4*q+1]-1.3-w)/F)),U=Math.min(P-1,Math.floor((r[4*q+3]+1.3-w)/F));for(let B=k;B<=U;B++)for(let V=H;V<=j;V++)C(q,B*D+V)}};Y((C,q)=>R[q+1]++);for(let C=0;C<D*P;C++)R[C+1]+=R[C];const T=new Int32Array(R[D*P]),I=R.slice(0,D*P);Y((C,q)=>{T[I[q]++]=C});function X(C,q,H,j,k){let U=!1;for(let B=C,V=q-1;B<q;V=B++){const $=p[V],_=h[V],A=p[B],N=h[B];_>j!=N>j&&H<(A-$)*(j-_)/(N-_)+$&&(U=!U);const Q=A-$,x=N-_,K=ee(((H-$)*Q+(j-_)*x)/(Q*Q+x*x||1));if((H-$-K*Q)**2+(j-_-K*x)**2<k**2)return k>0}return U}return(C,q,H,j,k=!1)=>{const U=Math.floor((C-v)/F),B=Math.floor((q-w)/F);if(U<0||B<0||U>=D||B>=P)return-1/0;const V=k?b??m():void 0;let $=-1/0;for(let _=R[B*D+U];_<R[B*D+U+1];_++){const A=T[_];if(!(s[A]&H)||C<r[4*A]-j||C>r[4*A+2]+j||q<r[4*A+1]-j||q>r[4*A+3]+j)continue;const N=V?.[A],Q=N?Ln(N,C,q):n[A];Q>$&&X(f[A],f[A+1],C,q,j)&&!u.get(A)?.some(([x,K])=>X(x,K,C,q,-j))&&($=Q)}return $}}function Rn(e,t){const o=e.counts.trunks,a=new Float64Array(o),n=new Float64Array(o),s=new Float64Array(o),r=new oe(t[2]),f=Ce.of(t[0],t[1],r),l=Ce.of(t[3],t[4],r),c=new oe(t[5]),i=new oe(t[6]),d=new oe(t[7]);let p=0,h=0,u=0,y=i.done?-1:i.varint();for(let R=0;R<o;R++){p+=f.next(),h+=l.next(),u+=c.zig();let Y=0,T=0;R===y&&(Y=d.zig(),T=d.zig(),y=i.done?-1:y+1+i.varint()),a[R]=(p*10+Y)/100,n[R]=(h*10+T)/100,s[R]=u/2}const{x:z,z:M,cols:b,rows:m,step:v}=e.grid,w=Zt[1],S=Math.ceil((b-1)*v/w)+1,L=Math.ceil((m-1)*v/w)+1,g=new Int32Array(S*L+1),F=new Int32Array(o);for(let R=0;R<o;R++)F[R]=Math.floor((n[R]-M)/w)*S+Math.floor((a[R]-z)/w),g[F[R]+1]++;for(let R=0;R<S*L;R++)g[R+1]+=g[R];const D=new Int32Array(o),P=g.slice(0,S*L);for(let R=0;R<o;R++)D[P[F[R]]++]=R;return(R,Y)=>{const T=Math.floor((R-z)/w),I=Math.floor((Y-M)/w);for(let X=Math.max(0,I-1);X<=Math.min(L-1,I+1);X++)for(let C=Math.max(0,T-1);C<=Math.min(S-1,T+1);C++)for(let q=g[X*S+C];q<g[X*S+C+1];q++){const H=D[q];if((R-a[H])**2+(Y-n[H])**2<(.29+.024*s[H])**2)return!0}return!1}}function Dn(e,t,o){const a=e.counts.sections,{x:n,z:s,cols:r,rows:f,step:l}=e.grid,c=$t(t,e.grid),i=new oe(o[0]),d=new oe(o[3]),p=new oe(o[8]),h=Ce.of(o[1],o[2],d),u=Ce.of(o[4],o[5],d),y=Ce.of(o[6],o[7],p),z=Ce.of(o[9],o[10],p),M=[new oe(o[11]),new oe(o[12]),new oe(o[13])],b=new Float64Array(2*a),m=new Float64Array(2*a),v=new Float64Array(2*a),w=new Float64Array(3*a),S=new Uint8Array(a);let L=0,g=0,F=0,D=0,P=0;for(;P<a;)for(let j=i.varint(),k=0;k<j;k++,P++){L+=h.next(),g+=u.next(),F+=y.next(),D+=z.next(),S[P]=k>0?1:0;const U=L/100,B=g/100,V=(L+F)/100,$=(g+D)/100,_=Math.min(Cn/Math.hypot(V-U,$-B),.5),A=de(U,V,_),N=de(B,$,_);b[2*P]=U,b[2*P+1]=B,m[2*P]=A,m[2*P+1]=N,v[2*P]=V,v[2*P+1]=$,w[3*P]=c(U,B)+M[0].zig()/100,w[3*P+1]=c(A,N)+M[1].zig()/100,w[3*P+2]=c(V,$)+M[2].zig()/100}const R=Zt[2],Y=Math.ceil((r-1)*l/R)+1,T=Math.ceil((f-1)*l/R)+1,I=new Int32Array(Y*T+1),X=j=>{for(let k=1;k<a;k++){if(!S[k])continue;const U=Math.floor((Math.min(b[2*k-2],m[2*k-2],v[2*k-2],b[2*k],m[2*k],v[2*k])-n)/R),B=Math.floor((Math.max(b[2*k-2],m[2*k-2],v[2*k-2],b[2*k],m[2*k],v[2*k])-n)/R),V=Math.floor((Math.min(b[2*k-1],m[2*k-1],v[2*k-1],b[2*k+1],m[2*k+1],v[2*k+1])-s)/R),$=Math.floor((Math.max(b[2*k-1],m[2*k-1],v[2*k-1],b[2*k+1],m[2*k+1],v[2*k+1])-s)/R);for(let _=V;_<=$;_++)for(let A=U;A<=B;A++)j(k,_*Y+A)}};X((j,k)=>I[k+1]++);for(let j=0;j<Y*T;j++)I[j+1]+=I[j];const C=new Int32Array(I[Y*T]),q=I.slice(0,Y*T);X((j,k)=>{C[q[k]++]=j});const H=(j,k,U,B,V,$,_,A,N,Q,x)=>{const K=(A-x)*(U-N)+(N-$)*(V-x);if(!K)return-1/0;const Z=((A-x)*(j-N)+(N-$)*(k-x))/K,te=((x-V)*(j-N)+(U-N)*(k-x))/K;return Z>=-1e-6&&te>=-1e-6&&Z+te<=1+1e-6?Z*B+te*_+(1-Z-te)*Q:-1/0};return(j,k)=>{const U=Math.floor((j-n)/R),B=Math.floor((k-s)/R);if(U<0||B<0||U>=Y||B>=T)return-1/0;let V=-1/0;for(let $=I[B*Y+U];$<I[B*Y+U+1];$++){const _=C[$],A=_-1;V=Math.max(V,H(j,k,b[2*A],w[3*A],b[2*A+1],m[2*A],w[3*A+1],m[2*A+1],b[2*_],w[3*_],b[2*_+1]),H(j,k,b[2*_],w[3*_],b[2*_+1],m[2*A],w[3*A+1],m[2*A+1],m[2*_],w[3*_+1],m[2*_+1]),H(j,k,m[2*A],w[3*A+1],m[2*A+1],v[2*A],w[3*A+2],v[2*A+1],m[2*_],w[3*_+1],m[2*_+1]),H(j,k,m[2*_],w[3*_+1],m[2*_+1],v[2*A],w[3*A+2],v[2*A+1],v[2*_],w[3*_+2],v[2*_+1]))}return V}}function jn(e){const t=new oe(e[0]),o=[];for(let a=t.varint();a>0;a--){const n=[];let s=0,r=0;for(let b=t.varint();b>0;b--)s+=t.zig(),r+=t.zig(),n.push([s/100,r/100]);const[f,l,c,i,d,p,h]=Array.from({length:7},()=>t.zig()/100),u=[];let y=0,z=0;for(let b=t.varint();b>0;b--)y+=t.zig(),z+=t.zig(),u.push([y/1e3,z/1e3]);let M=0;for(let b=1;b<n.length;b++)M+=Math.hypot(n[b][0]-n[b-1][0],n[b][1]-n[b-1][1]);o.push({axis:n,w:f,length:M,start:l,end:c,ya:i,yb:d,ha:p,hb:h,profile:mn(u)})}return o}const Un=e=>{let t;return()=>t??=e()};function Bn(e){const[t,...o]=mo(e),a=JSON.parse(new TextDecoder().decode(t));if(a.version!==yn)throw new Error("Collisioni scritte in un altro formato: "+a.version);const n=o.map(mo),s=p=>n[bn.indexOf(p)],{ground:r,floor:f,lattice:l}=In(a,[s("terrain"),s("riverbed"),s("water")]),c=En(a,[...Re.map(s),s("holes"),s("rasters")]),i=Un(()=>({trunk:Rn(a,s("trunks")),sidewalk:Dn(a,l.heights,s("pavements")),deck:xn(jn(s("decks")))}));return{ground:r,floor:f,obstacle:(p,h)=>c(p,h,1,1.3),footway:wn({inside:(p,h)=>a.area.some(([u,y,z,M])=>Math.min(z/2-Math.abs(p-u),M/2-Math.abs(h-y))>=0),blocked:(p,h)=>c(p,h,2,.45),deck:(p,h)=>i().deck(p,h),floor:f,ground:r,banks:(p,h)=>c(p,h,8,.35),trunk:(p,h)=>i().trunk(p,h),steps:(p,h)=>c(p,h,4,An,!0),sidewalk:(p,h)=>i().sidewalk(p,h)})}}const Wt={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};let Vn;async function $n(){if(typeof createImageBitmap!="function")return!1;try{const e=new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),t=document.createElement("canvas");t.width=1,t.height=2,t.getContext("2d").putImageData(e,0,0);const o=await new Promise(s=>t.toBlob(s)),a=await createImageBitmap(o,Wt),n=t.getContext("2d");return n.clearRect(0,0,1,2),n.drawImage(a,0,0),a.close(),n.getImageData(0,0,1,1).data[2]===255}catch{return!1}}async function On(e,t){if(!await(Vn??=$n()))return new ca().loadAsync(e);const o=await fetch(e);if(!o.ok)throw new Error("Dati mancanti · "+e);let a=await createImageBitmap(await o.blob(),Wt);if(t){const s=await createImageBitmap(a,{...Wt,imageOrientation:"from-image",resizeWidth:a.width+1>>1,resizeHeight:a.height+1>>1,resizeQuality:"high"});a.close(),a=s}const n=new To(a);return n.flipY=!1,n.needsUpdate=!0,n}async function Jt(e,t,o=!1){t.itemStart(e);try{return await On(e,o)}finally{t.itemEnd(e)}}function Wn(e,t){let o;return Promise.race([t,new Promise((a,n)=>{o=setTimeout(n,e,new Error("Trascodifica senza risposta"))})]).finally(()=>clearTimeout(o))}async function Nn(e,t,o=3){try{if(typeof WebAssembly!="object")throw new Error("WebAssembly non disponibile");const{KTX2Loader:a}=await Ao(async()=>{const{KTX2Loader:c}=await import("./KTX2Loader-BwoqGTW0.js");return{KTX2Loader:c}},__vite__mapDeps([0,1]),import.meta.url),n=new a(t).setTranscoderPath("./basis/").setWorkerLimit(o).detectSupport(e),{astcHDRSupported:s,...r}=n.workerConfig;if(!Object.values(r).some(Boolean))throw new Error("Nessun formato di texture compressa supportato");const f=n.init();return f.catch(()=>{}),{loader:n,decode:async c=>(await f,new Promise((i,d)=>n.parse(c,i,d)))}}catch(a){console.warn("Texture compresse non disponibili · "+(a instanceof Error?a.message:a))}}function go(e,t,o){const a="./data/";let n=o?Nn(e,t):void 0;async function s(r,f){const l=a+"telefono/"+r+".ktx2";t.itemStart(l);let c;try{const i=await fetch(l);if(!i.ok)throw new Error("Dati mancanti · "+l);c=await i.arrayBuffer()}finally{t.itemEnd(l)}return Wn(2e4,f.decode(c))}return{async load(r,f=!0){const l=await n;if(l)try{return await s(r,l)}catch(c){console.warn("Uso l’immagine WebP al posto della texture compressa · "+r+" · "+(c instanceof Error?c.message:c))}return Jt(a+r+".webp",t,o&&f)},dispose(){n?.then(r=>r?.loader.dispose()),n=void 0}}}function No(){const{scheduler:e}=globalThis;return e?.yield?e.yield():new Promise(t=>{const{port1:o,port2:a}=new MessageChannel;o.onmessage=()=>{o.close(),t()},a.postMessage(null)})}async function xo(e,t){for(const o of t)e.initTexture(o),o.image.close?.(),o.isCompressedTexture&&(o.mipmaps=[]),await No()}const Gn=65535,Hn=32;function Kn(){const e=da;e.color_vertex.includes("color.rgb")||(e.color_vertex=e.color_vertex.replace("vColor *= color;",`vColor *= color;
 vColor.rgb *= color.rgb;`),e.morphtarget_pars_vertex+=`
#define COMPACT_POSITIONS
attribute vec2 fine;
`,e.begin_vertex=e.begin_vertex.replace("vec3 transformed = vec3( position );",`vec3 transformed = vec3( position );
    #ifdef COMPACT_POSITIONS
      uint bits = uint( fine.y * 65535. + .5 );
      transformed += vec3( float( bits & 31u ), float( ( bits >> 5u ) & 31u ), float( ( bits >> 10u ) & 31u ) ) / ${Hn*Gn}.;
    #endif`))}const Ye={from:8,to:18,step:.25,start:9},Go="2026-04-22",yt=39.292*ye,Yn=16.26,Xn=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour:"2-digit",hourCycle:"h23"});function Qn(e){const t=Math.round(e*60);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function Zn(e){const[,t,o="0"]=e.get("ora")?.match(/^(\d{1,2})(?::([0-5]\d))?$/)??[],a=e.get("giorno")??"";return{hour:t===void 0?Ye.start:ee(Number(t)+Number(o)/60,Ye.from,Ye.to),day:/^\d{4}-\d{2}-\d{2}$/.test(a)&&Number.isFinite(Date.parse(a))?a:Go}}function Jn(e,t=Go){const o=Date.parse(t),a=Number(Xn.format(o+12*36e5))-12,n=(o+(e-a)*36e5-Date.UTC(2e3,0,1,12))/864e5,s=(357.529+.98560028*n)*ye,r=(280.459+.98564736*n+1.915*Math.sin(s)+.02*Math.sin(2*s))*ye,f=23.436*ye,l=Math.atan2(Math.cos(f)*Math.sin(r),Math.cos(r)),c=Math.asin(Math.sin(f)*Math.sin(r)),i=(280.46062+360.98564737*n+Yn)*ye-l,d=Math.asin(Math.sin(yt)*Math.sin(c)+Math.cos(yt)*Math.cos(c)*Math.cos(i)),p=Math.atan2(-Math.sin(i),Math.tan(c)*Math.cos(yt)-Math.sin(yt)*Math.cos(i));return{altitude:Math.max(d,8*ye),bearing:(p+2*Math.PI)%(2*Math.PI)}}const $e=new re,ei=[.1,.16,.28],ti=1.41;function oi(e,t,o,a,n){const s=new ga(16772046),r=s.color.toArray(),f=new xa(12836605,15912109);s.castShadow=!0;const l=t?1536:4096;s.shadow.mapSize.set(l,l),s.shadow.normalBias=t?.38:.19,s.shadow.bias=-47e-6,e.add(s,s.target,f);const c=[Xe,He,Qe],i=t?350:120;let d=1/0,p=1/0,h=!1,u=-1/0;function y(v,w,S,L,g){const F=c.filter(B=>Pe(B,v,w)).at(-1),D=F?.x??Math.round(v/500)*500,P=F?.z??Math.round(w/500)*500;if(D===d&&P===p&&!(h&&L-u>i))return;d=D,p=P,h=!1,u=L;const{x:R,y:Y,z:T}=$e,I=Math.hypot(R,T),X=t?635:685,C=(F?.width??1e3)/2,q=(F?.depth??1e3)/2,H=Math.max(X,(C*Math.abs(T)+q*Math.abs(R))/I+40),j=Math.max(X,(C*Math.abs(R)+q*Math.abs(T))/I+40),k=j*Y+(F===He?50:115)*I,U=Math.max(1100,j*1.35);s.target.position.set(D,F===He?233:276,P),s.position.copy(s.target.position).addScaledVector($e,U),s.target.updateMatrixWorld(),Object.assign(s.shadow.camera,{near:40,far:U*2,left:-H,right:H,top:k,bottom:-k}),s.shadow.camera.updateProjectionMatrix(),s.updateMatrixWorld(),s.shadow.updateMatrices(s),g?.shine(s.shadow.getFrustum()),S.needsUpdate=!0}o.wrapS=kt,o.colorSpace=nt;const z={value:0},M=Math.PI*110/180,b=new mt(new wa(9400,48,31,0,2*Math.PI,0,M),new Do({side:ya,depthWrite:!1,uniforms:{clouds:{value:o},offset:z,sun:{value:$e}},vertexShader:`
      varying vec3 ray;
      varying vec2 coord;
      uniform float offset;
      void main(){
        ray=position;
        coord=vec2(offset-uv.x,1.-${(2*M/Math.PI).toFixed(6)}*(1.-uv.y));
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
      }`}));b.renderOrder=-5,b.frustumCulled=!1,e.add(b);function m(v){const{altitude:w,bearing:S}=Jn(v,n);$e.set(Math.sin(S)*Math.cos(w),Math.sin(w),-Math.cos(S)*Math.cos(w)),z.value=.59509+.5-Math.atan2($e.z,$e.x)/(2*Math.PI);const L=1/Math.sin(w)-ti;s.color.setRGB(...ei.map((F,D)=>r[D]*Math.exp(-F*L)));const g=(.714/Math.sin(w))**.3;s.intensity=4.3*g,f.intensity=2.2*g,h=!0}return m(a),{sky:b,light:y,setTime:m,lit:s.shadow.getFrustum()}}const Ho=`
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
`,Ko=`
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
`,ai=`
  ${Ho}
  ${Ko}
  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec3 p=pointAt(uv);
    float ao=length(p)<1200.?occlusion(uv,p):1.;
    gl_FragColor=vec4(ao,0.,0.,1.);
  }
`,ni=`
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
`,ii=`
  ${Ho}
  #ifdef FILTER_AO
    ${ni}
  #else
    ${Ko}
  #endif
  uniform sampler2D frame;
  uniform mat4 viewToWorld;
  uniform vec3 sun;
  uniform float seconds;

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
    rgb=mix(vec3(dot(rgb,vec3(.2126,.7152,.0722))),rgb,1.08);
    rgb*=1.08-.21*dot(uv-.5,uv-.5);
    gl_FragColor=vec4(expose(rgb),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain()-.5)/255.;
  }
`;function ri(e,t,o,a){const n=!o&&e.extensions.has("EXT_color_buffer_float"),s=e.getContext(),r=s.getInternalformatParameter(s.RENDERBUFFER,n?s.RGBA16F:s.SRGB8_ALPHA8,s.SAMPLES),f=new ao(1,1,{type:n?ha:ua,colorSpace:n?pa:nt,depthTexture:new fa(1,1),samples:o?0:Math.max(0,...r.filter(v=>v<=4))}),l=new ot,c=new ot,i=new ot(t.near,t.far),d={depths:{value:f.depthTexture},clip:{value:i},pixel:{value:l},inverseLens:{value:c}},p=new ma(2,2);function h(v,w,S={}){const L=new mt(p,new Do({depthWrite:!1,depthTest:!1,uniforms:{...d,...S},defines:w,fragmentShader:v,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return L.frustumCulled=!1,L}const u=o?{target:new ao(1,1,{format:Eo,depthBuffer:!1}),quad:h(ai,{TAPS:6})}:null,y=h(ii,u?{FILTER_AO:1}:{TAPS:24,REFLECTIONS:1},{frame:{value:f.texture},mask:{value:u?.target.texture},viewToWorld:{value:t.matrixWorld},sun:{value:$e},seconds:a}),z=new va,M=new Ro(1,1,.01,.02);e.info.autoReset=!1;const b=(v,w,S)=>{e.getDrawingBufferSize(l),f.setSize(l.x,l.y),u?.target.setSize(l.x,l.y),l.set(1/l.x,1/l.y);const L=t.projectionMatrix.elements;i.set(t.near,t.far),c.set(1/L[0],1/L[5]),e.info.reset(),e.setRenderTarget(f),e.shadowMap.needsUpdate&&(w.cast(S),M.position.copy(t.position),e.render(v,M)),w.seen(t.position),e.render(v,t),u&&(e.setRenderTarget(u.target),e.render(u.quad,z)),e.setRenderTarget(null),e.render(y,z)};async function m(v,w){e.setRenderTarget(f);const S=[e.compileAsync(v,t,w),e.compileAsync(w,t)];u&&(e.setRenderTarget(u.target),S.push(e.compileAsync(u.quad,z))),e.setRenderTarget(null),await Promise.all([...S,e.compileAsync(y,z)])}return Object.assign(b,{compile:m})}const si=[[-78,-203.5],[-45,-194.5],[-32.6,-191.1],[-26.2,-188.7],[-9,-175],[4,-163],[17.1,-151.9],[23.4,-143.8],[29,-136.9],[41.7,-117.2],[53.7,-95.2],[64.4,-72.9],[72.5,-55.1],[75.5,-42.4],[75.6,-36.5],[71.1,-13.7],[65.8,11.3],[65.6,20],[67.6,29.5],[70.8,35],[73.6,40],[77.6,46.4],[81.6,50.8],[86.6,56.6],[94.6,64.6],[99.8,68.8],[148.5,104.1],[167.3,122.1],[179.8,146.7],[189.7,164],[220,204],[252,247],[283.8,288.3]],li=[[32.9,-282.7],[26.7,-281.3],[24.3,-277.3],[19.6,-272],[8.7,-262.1],[-4,-254.4],[-17.1,-244.6],[-34,-235],[-38.3,-232.5],[-47,-227.5],[-64.4,-217.1],[-73.2,-213],[-78,-209]],qe=[...li,...si,[284,301],[281,309],[274,318]],Ie=[0];for(let e=1;e<qe.length;e++)Ie.push(Ie[e-1]+La(qe[e-1],qe[e]));const Te=Ie.at(-1);function Dt(e){e=ee(e,0,Te);let t=1;for(;Ie[t]<e;)t++;const o=(e-Ie[t-1])/(Ie[t]-Ie[t-1]),a=qe[t-1],n=qe[t];return[de(a[0],n[0],o),de(a[1],n[1],o)]}function pt(e){const[t,o]=Dt(e),a=Dt(e-4),n=Dt(e+4),s=Math.atan2(n[0]-a[0],a[1]-n[1])/ye,r=ft(1-Math.hypot(t-80,o-48)/23),f=ft((e-Te+26)/26),l=c=>(c-s+540)%360-180;return{x:t,z:o,heading:s+r*l(111)+f*l(210),pitch:4+r*12+f*15}}function Ct(e,t){let o=1/0,a=0;for(let n=1;n<qe.length;n++){const[s,r]=qe[n-1],f=qe[n][0]-s,l=qe[n][1]-r,c=ee(((e-s)*f+(t-r)*l)/(f*f+l*l)),i=Math.hypot(e-s-c*f,t-r-c*l);i<o&&(a=de(Ie[n-1],Ie[n],c),o=i)}return{distance:o,along:a}}const ht=[{id:"confluenza",name:"Confluenza",at:0},{id:"telesio",name:"Corso Telesio",at:Ct(-44,-194).along},{id:"duomo",name:"Piazza Duomo",at:Ct(77,48).along},{id:"rendano",name:"Teatro Rendano",at:Te}],Nt=1.7;function ci(e,t){const{x:o,z:a,heading:n,pitch:s}=t,r=(l,c,i)=>({x:l,z:c,heading:n,pitch:ee(s,-15,25),y:i+Nt}),f=e(o,a);if(Number.isFinite(f))return r(o,a,f);for(let l=1;l<=45;l++)for(let c=0;c<8*l;c++){const i=c*Math.PI/(4*l),d=o+l*Math.sin(i),p=a-l*Math.cos(i),h=e(d,p);if(Number.isFinite(h)&&[e(d+.6,p),e(d-.6,p),e(d,p+.6),e(d,p-.6)].every(u=>Math.abs(u-h)<.34))return r(d,p,h)}}class di{surface;guided=null;distance=0;constructor(t){this.surface=t}step(t,o,a){(o.forward||o.right||o.turn||o.tilt)&&(this.guided=null);const n=(o.boost?30:20)/3.6;if(this.guided!==null){const u=Math.min(Te,this.guided+n*t),y=pt(u),z=this.surface(y.x,y.z)+Nt;return Number.isFinite(z)&&Math.abs(z-a.y)<.5?(this.distance+=u-this.guided,this.guided=u===Te?null:u,Object.assign(a,y,{y:z}),this.guided===null?0:n):(this.guided=null,0)}if(a.heading+=o.turn*t*87,a.pitch=ee(a.pitch+o.tilt*t*64,-88,75),!o.forward&&!o.right)return 0;const s=a.heading*ye,r=n*t/Math.max(1,Math.hypot(o.forward,o.right)),f=r*(o.forward*Math.sin(s)+o.right*Math.cos(s)),l=r*(-o.forward*Math.cos(s)+o.right*Math.sin(s)),c=Math.ceil(Math.hypot(f,l)/.14),{x:i,z:d}=a,p=(u,y)=>{const z=this.surface(u,y)+Nt;return!Number.isFinite(z)||Math.abs(z-a.y)>.36?!1:(a.x=u,a.z=y,a.y=z,!0)};for(let u=0;u<c;u++){const y=a.x+f/c,z=a.z+l/c;p(y,z)||(f&&p(y,a.z),l&&p(a.x,z))}const h=Math.hypot(a.x-i,a.z-d);return this.distance+=h,h/t}}const fi=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),Le=90,pi={centro:[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]],corso:[[0,-206,290,-372,337,-20],[8,-232,271,-442,338,-15],[16,-268,254,-530,338,-9],[25,-312,249,-640,338,-6],[34,-354,249,-750,339,-5],[43,-396,250,-865,340,-5],[51,-425,255,-962,343,-9],[59,-453,250,-1066,345,-6],[67,-480,251,-1166,342,-6],[75,-515,261,-1265,333,-13],[82,-560,285,-1350,285,-23],[90,-608,322,-1432,165,-21]]};function rt(e,t="centro"){const o=ee(e,0,Le),a=pi[t];let n=0;for(;n<a.length-2&&o>a[n+1][0];)n++;const s=a[Math.max(n-1,0)],r=a[n],f=a[n+1],l=a[Math.min(n+2,a.length-1)],c=f[0]-r[0],i=(o-r[0])/c,d=p=>{const h=n===0?0:c*(f[p]-s[p])/(f[0]-s[0]),u=n===a.length-2?0:c*(l[p]-r[p])/(l[0]-r[0]);return de(r[p],f[p],i*i*(3-2*i))+h*i*(1-i)**2-u*i*i*(1-i)};return{x:d(1),y:d(2),z:d(3),heading:d(4),pitch:d(5)}}function wo(e,t,o,a){let n=!1;for(let s=0,r=o.length-1;s<o.length;r=s++){const[f,l]=o[r],[c,i]=o[s];l>t!=i>t&&e<(c-f)*(t-l)/(i-l)+f&&(n=!n);const d=c-f,p=i-l,h=ee(((e-f)*d+(t-l)*p)/(d*d+p*p||1));if((e-f-h*d)**2+(t-l-h*p)**2<a**2)return a>0}return n}function hi(e,t=1.3){const o=new Map,a=n=>Math.floor(n/32);for(const n of e){const s=n.ring.map(f=>f[0]),r=n.ring.map(f=>f[1]);for(let f=a(Math.min(...s)-t);f<=a(Math.max(...s)+t);f++)for(let l=a(Math.min(...r)-t);l<=a(Math.max(...r)+t);l++){const c=f+4096*l;o.has(c)||o.set(c,[]),o.get(c).push(n)}}return(n,s)=>{let r=-1/0;const f=o.get(a(n)+4096*a(s));if(f)for(const{ring:l,top:c,holes:i}of f){const d=typeof c=="number"?c:c(n,s);d>r&&wo(n,s,l,t)&&!i?.some(p=>wo(n,s,p,-t))&&(r=d)}return r}}function yo(e,t,o){const n=(e.parts??[e]).map(({x:s,z:r,width:f,depth:l})=>[[s,f/2],[r,l/2]]).filter(s=>Math.abs(o-s[1-t][0])<=s[1-t][1]).map(s=>s[t]);return[Math.min(...n.map(([s,r])=>s-r)),Math.max(...n.map(([s,r])=>s+r))]}function ui(e,t,o){return Pe(e,t,o)?[t,o]:(e.parts??[e]).map(n=>[ee(t,n.x-n.width/2,n.x+n.width/2),ee(o,n.z-n.depth/2,n.z+n.depth/2)]).sort((n,s)=>Math.hypot(n[0]-t,n[1]-o)-Math.hypot(s[0]-t,s[1]-o))[0]}class mi{pose=rt(0);speed=0;elapsed=null;route="centro";completed=!1;warning="";vx=0;vy=0;vz=0;airspace;walker=null;constructor(t,o,a=Qt){this.airspace={area:a,floor:t,obstacle:hi(o)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(t=0,o="centro"){this.walker=null,this.route=o,this.pose=typeof t=="number"?rt(t,o):{...t};const a=this.pose;a.y=Math.max(a.y,this.floor(a.x,a.z)+3,this.obstacle(a.x,a.z)+2),this.stop()}stop(){this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}land(t=this.pose){const o=this.airspace.footway,a=o&&ci(o,t);return a?(this.stop(),this.pose=a,this.walker=new di(o),!0):!1}look(t,o){this.elapsed=null,this.walker&&(this.walker.guided=null),this.pose.heading+=t,this.pose.pitch=ee(this.pose.pitch+o,-88,75)}step(t,o){if(this.warning="",this.completed=!1,this.walker){this.speed=this.walker.step(t,o,this.pose);return}if((o.forward||o.right||o.climb||o.turn||o.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(Le,this.elapsed+t);const d=rt(this.elapsed,this.route);d.y=Math.max(d.y,this.floor(d.x,d.z)+3,this.obstacle(d.x,d.z)+2),this.speed=Math.hypot(d.x-this.pose.x,d.z-this.pose.z,d.y-this.pose.y)/t,this.pose=d,this.elapsed>=Le&&(this.completed=!0,this.elapsed=null);return}this.look(o.turn*t*78,o.tilt*t*57);const a=this.pose,n=a.heading*ye,s=(o.boost?35:18)/Math.max(1,Math.hypot(o.forward,o.right)),r=s*(o.forward*Math.sin(n)+o.right*Math.cos(n)),f=s*(-o.forward*Math.cos(n)+o.right*Math.sin(n)),l=1-Math.exp(-t*5.6);this.vx=de(this.vx,r,l),this.vz=de(this.vz,f,l),this.vy=de(this.vy,o.climb*(o.boost?21:11),l);const c=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),i=t/c;for(let d=0;d<c;d++){let p=a.x+this.vx*i,h=a.z+this.vz*i;const[u,y]=yo(this.area,0,a.z);(p<u||p>y)&&(this.warning="Limite dell’area di volo",this.vx=0,p=ee(p,u,y));const z=(w,S)=>this.obstacle(w,S)+1.5<=a.y+.001;z(p,a.z)?a.x=p:(this.vx=0,this.warning="Ostacolo · Prendi quota");const[M,b]=yo(this.area,1,a.x);(h<M||h>b)&&(this.warning="Limite dell’area di volo",this.vz=0,h=ee(h,M,b)),z(a.x,h)?a.z=h:(this.vz=0,this.warning="Ostacolo · Prendi quota");const m=Math.max(this.floor(a.x,a.z)+2.5,this.obstacle(a.x,a.z)+1.5),v=a.y+this.vy*i;a.y=ee(v,m,550),(v<m||v>550)&&(this.vy=0,o.climb&&(this.warning=v>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function vi(e,t,o){const a=new Set,n=[{x:0,y:0},{x:0,y:0}],s="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let r;window.addEventListener("keydown",i=>{i.altKey||i.ctrlKey||i.metaKey||o()||!s.includes(i.code)||i.code==="Space"&&i.target instanceof HTMLButtonElement||i.code.startsWith("Arrow")&&i.target instanceof HTMLInputElement||(i.preventDefault(),a.add(i.code))}),window.addEventListener("keyup",i=>a.delete(i.code));const f=[...document.querySelectorAll(".stick")];function l(){a.clear(),r=void 0,f.forEach((i,d)=>{n[d].x=n[d].y=0,i.querySelector(".knob").style.transform="",delete i.dataset.active})}window.addEventListener("blur",l),f.forEach((i,d)=>{const p=i.querySelector(".knob");function h(u){if(i.dataset.active!==String(u.pointerId))return;const y=i.getBoundingClientRect(),z=y.width*.31,M=u.clientX-y.x-y.width*.5,b=u.clientY-y.y-y.height*.5,m=Math.max(z,Math.hypot(M,b));n[d].x=M/m,n[d].y=b/m,p.style.transform="translate("+M*z/m+"px,"+b*z/m+"px)"}i.onpointerdown=u=>{i.dataset.active||o()||(i.dataset.active=String(u.pointerId),i.setPointerCapture(u.pointerId),h(u))},i.onpointermove=h,i.onlostpointercapture=i.onpointercancel=i.onpointerup=u=>{i.dataset.active===String(u.pointerId)&&(delete i.dataset.active,n[d].x=n[d].y=0,p.style.transform="")}});for(const i of[e,...f])i.addEventListener("touchstart",d=>{d.cancelable&&d.preventDefault()},{passive:!1});e.onpointerdown=i=>{r||o()||i.button!==0||(e.setPointerCapture(i.pointerId),r={id:i.pointerId,x:i.clientX,y:i.clientY})},e.onpointermove=i=>{if(o()||!r||r.id!==i.pointerId)return;const d=i.pointerType==="touch"?.21:.145;t.look((i.clientX-r.x)*d,(r.y-i.clientY)*d),r.x=i.clientX,r.y=i.clientY},e.onlostpointercapture=e.onpointerup=e.onpointercancel=i=>{r?.id===i.pointerId&&(r=void 0)},e.addEventListener("wheel",i=>{o()||i.ctrlKey||(i.preventDefault(),t.look(0,-i.deltaY*.052))},{passive:!1});const c=(...i)=>Number(i.some(d=>a.has(d)));return{clear:l,read:()=>o()?fi():{forward:c("KeyW")-c("KeyS")-n[0].y,right:c("KeyD")-c("KeyA")+n[0].x,climb:t.walker?0:c("KeyE","Space")-c("KeyQ","KeyC")-n[1].y,turn:c("ArrowRight")-c("ArrowLeft")+n[1].x,tilt:c("ArrowUp")-c("ArrowDown")-(t.walker?n[1].y:0),boost:!!c("ShiftLeft","ShiftRight")}}}const bt=300,At=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],Pt=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],Ue=[{name:"Piazza dei Bruzi",x:-222,z:-425,pose:{x:-205,y:262,z:-478,heading:190,pitch:-24},walk:{x:-225,z:-458,heading:170,pitch:6},label:["Piazza dei Bruzi",22,14,"left"]},{name:"Corso Mazzini",x:-333,z:-690,pose:{x:-262,y:266,z:-512,heading:338,pitch:-17},walk:{x:-310,z:-642,heading:338,pitch:6},label:["Corso Mazzini",24,12,"left"]},{name:"Piazza XI Settembre",x:-440,z:-922,pose:{x:-398,y:262,z:-850,heading:330,pitch:-22},walk:{x:-412,z:-891,heading:320,pitch:10},label:["XI Settembre",24,12,"left"]},{name:"Piazza Kennedy",x:-506,z:-1205,pose:{x:-489,y:255,z:-1172,heading:343,pitch:-19},walk:{x:-490,z:-1176,heading:331,pitch:6},label:["Piazza Kennedy",24,12,"left"]},{name:"Piazza Bilotti",x:-592,z:-1420,pose:{x:-545,y:270,z:-1350,heading:322,pitch:-22},walk:{x:-578,z:-1405,heading:330,pitch:6},label:["Piazza Bilotti",26,12,"left"]}],Yo=e=>!Pe(Xe,e.x,e.z)&&Pe(Qt,e.x,e.z)||Math.hypot(e.x+222,e.z+425)<66,We=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},walk:{x:-1404,z:-2268,heading:104,pitch:4},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},walk:{x:-2122,z:-2210,heading:249,pitch:3},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},walk:{x:-2430.62,z:-2243.5,heading:78,pitch:3},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},walk:{x:-2644,z:-2128,heading:49,pitch:1},label:["Campo Scuola",0,108]}],Ne=[{id:"vaglio-lise",name:"Stazione di Vaglio Lise",x:26,z:-3162,lift:16,pose:{x:-118,y:248,z:-3150,heading:52,pitch:-17},walk:{x:12,z:-3215.8,heading:91,pitch:8},label:["Vaglio Lise",0,-24]},{id:"torre-alta",name:"Torre Alta",x:-937,z:-3355,lift:20,pose:{x:-860,y:300,z:-3220,heading:325,pitch:-20},walk:{x:-900,z:-3300,heading:325,pitch:4},label:["Torre Alta",0,-24]},{id:"parco-green",name:"Parco Nicholas Green",x:-938,z:-3793,lift:6,pose:{x:-780,y:240,z:-3745,heading:321,pitch:-34},walk:{x:-808,z:-3783,heading:315,pitch:0},label:["Parco Green",0,-24]},{id:"piscina",name:"Piscina comunale",x:-1325,z:-3507,lift:8,pose:{x:-1215,y:265,z:-3425,heading:320,pitch:-34},walk:{x:-1252.6,z:-3454,heading:348,pitch:2},label:["Piscina",0,-24]}],Ge=[{id:"cimitero",name:"Cimitero di Cosenza",x:1300,z:-520,lift:10,pose:{x:1390,y:420,z:-600,heading:225,pitch:-25},walk:{x:1335,z:-540,heading:260,pitch:2},label:["Cimitero",20,-24,"right"]},{id:"palasport",name:"Palasport di Casali",x:879,z:169,lift:14,pose:{x:823,y:297,z:225,heading:45,pitch:-27},walk:{x:913,z:168,heading:269,pitch:4},label:["Palasport",30,-40,"left"]},{id:"stazione-casali",name:"Stazione di Casali",x:649,z:153,lift:12,pose:{x:600,y:285,z:215,heading:38,pitch:-23},walk:{x:634,z:157.6,heading:98,pitch:3},label:["Stazione",0,60]}];function zt(e,t=!1){if(t&&Pe(Qt,e.x,e.z)){const{along:a,distance:n}=Ct(e.x,e.z);if(n<18)return a<139?"Confluenza":Math.abs(a-ht[2].at)<34?"Piazza Duomo":a>790?"Piazza XV Marzo":"Corso Telesio"}if(Pe(Qe,e.x,e.z)){const a=We.find(n=>Math.hypot(e.x-n.pose.x,e.z-n.pose.z)<45);return a?a.id==="marulla"?"Stadio Marulla":a.name:Math.hypot(e.x+2429,e.z+2239)<145?"Stadio Marulla":Math.hypot(e.x+2600,e.z+2114)<130?"Campo Scuola":e.x>-1660&&e.x<-1140&&e.z<-2e3?"Città 2000":"Via degli Stadi"}if(Pe(ct,e.x,e.z)){const a=Ne.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<170);return a?a.id==="vaglio-lise"?"Vaglio Lise":a.name:e.x>-420?"Via Popilia":"Torre Alta"}if(Pe(dt,e.x,e.z)){const a=Ge.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<(n.id==="cimitero"?130:80));return a?a.name:e.z>-60?"Casali":e.z>-240?"Vallone di Rovito":e.z<-580?"SS107 Silana":e.x>790?"Cimitero di Cosenza":"Via Gravina"}if(Yo(e)){const[a]=Ue.filter(n=>n.name!=="Corso Mazzini").map(n=>({name:n.name,d:Math.hypot(e.x-n.x,e.z-n.z)})).sort((n,s)=>n.d-s.d);return a.d<90?a.name:Math.abs(e.x+240-.35*(e.z+450))<60&&e.z>-1380?"Corso Mazzini":"Città nuova"}const o=Pt.find(a=>Math.hypot(e.x-a.x,e.z-a.z)<85);return o?o.name:Math.hypot(e.x-30,e.z+344)<175?"Confluenza":Math.hypot(e.x+77,e.z-346)<174?"Castello":Math.hypot(e.x-130,e.z-71)<125?"Piazza Duomo":Pe(Xe,e.x,e.z)?"Centro storico":"Cosenza"}function gi(e){let t,o;e.then(m=>{t=m,o?.()},()=>{});const{x:a,z:n,width:s,depth:r}=je,f=a-s/2,l=n-r/2,c=new Path2D;for(const m of["centro","corso"])for(let v=0;v<=Le;v++){const w=rt(v,m);v===0?c.moveTo(w.x,w.z):c.lineTo(w.x,w.z)}const i=new Path2D;for(const[m,v]of qe)i.lineTo(m,v);const d=ht.map(({at:m,name:v})=>({...pt(m),label:[v,0,-28]})),p=Ue.map(({walk:m,label:v})=>({...m,label:v})),h=We.map(({walk:m,label:v})=>({...m,label:v})),u=Ne.map(({walk:m,label:v})=>({...m,label:v})),y=Ge.map(({walk:m,label:v})=>({...m,label:v})),z=[...d,...p,...h,...u,...y],M=[...At,...Pt,...Ue,...We,...Ne,...Ge],b=new Set(["Confluenza","Duomo","Castello","Corso Mazzini","Piazza Bilotti","Città 2000","Marulla","Campo Scuola","Vaglio Lise","Torre Alta","Cimitero","Stazione"]);return function m(v,w,S,L=!1){S&&!t&&(o=()=>m(v,w,S,L));const g=v.getContext("2d"),F=v.width,D=v.height,P=S?Math.min(F/(S.width+120),D/(S.depth+120)):F/(L?142:544),R=S?S.x:ee(w.x,f+20,f+s-20),Y=S?S.z:ee(w.z+(L?6:24),l+20,l+r-20),T=S===je,I=T?1/P:S?Math.max(S.width,S.depth)/1e3:L?.28:1;if(g.save(),g.translate(F/2-R*P,D/2-Y*P),g.scale(P,P),g.fillStyle="#243b41",g.fillRect(R-F/P,Y-D/P,2*F/P,2*D/P),t&&g.drawImage(t,f-bt,l-bt,s+2*bt,r+2*bt),[Qe,ct,dt].includes(S)||(g.save(),g.strokeStyle=L?"#9df4c8":"#ffda65",g.lineWidth=T?1.5*I:(L?5:3.6)*I,g.lineCap="round",L||g.setLineDash([6,9]),g.stroke(L?i:c),g.restore()),S){g.lineWidth=2,g.strokeStyle="#a1b5b69a";const j=S.parts??[S],k=({x:U,z:B,width:V,depth:$},_=0)=>[U-V/2-_,B-$/2-_,V+2*_,$+2*_];for(const U of j){const B=new Path2D;B.rect(...k(S,100));for(const V of j)V!==U&&B.rect(...k(V,2));g.save(),g.clip(B,"evenodd"),g.strokeRect(...k(U)),g.restore()}}const X=S===He?L?p:Ue:S===Qe?L?h:We:S===ct?L?u:Ne:S===dt?L?y:Ge:S===Xe?L?d:[...At,...Pt]:L?z:M;for(const{x:j,z:k,label:[U,B,V,$]}of X)if(g.beginPath(),g.arc(j,k,(T?4.5:S?10:8)*I,0,Math.PI*2),g.fillStyle="#ffcf54",g.fill(),g.lineWidth=(T?1.5:S?4:3)*I,g.strokeStyle="#192e36",g.stroke(),S&&(!T||b.has(U))){const _=T&&$==="left",A=T?I*.45:1,N=j+(_?-B:B)*A,Q=k+V*A;g.font="800 "+(T?24:38)*I+"px Manrope",g.textAlign=_?"right":$??"center",g.strokeStyle="#16252f",g.lineWidth=(T?4:8)*I,g.strokeText(U,N,Q),g.fillStyle="#fff",g.fillText(U,N,Q)}if(!Pe(S??je,w.x,w.z)){g.restore();return}g.translate(w.x,w.z),g.scale(I,I),g.rotate(w.heading*ye);const C=g.createRadialGradient(0,0,1,0,0,112);C.addColorStop(0,"#ffdc76a6"),C.addColorStop(1,"#ffdc7600"),g.fillStyle=C,g.beginPath(),g.moveTo(0,0),g.arc(0,0,T?46:112,-2.16,-.98),g.fill(),g.beginPath();const q=T?11:24,H=T?7:17;g.moveTo(0,-q),g.lineTo(H,q*.7),g.lineTo(0,q*.38),g.lineTo(-H,q*.7),g.closePath(),g.fillStyle="#ffcb40",g.strokeStyle="#fff",g.lineWidth=T?2:4,g.shadowColor="#12212b",g.shadowBlur=6,g.fill(),g.stroke(),g.restore()}}const tt="Non disponibile";function xi(e,t){for(const a of["Microsoft Edge","Google Chrome","Opera","Samsung Internet","Chromium"]){const n=t?.find(s=>s.brand===a);if(n?.version)return a.replace("Google ","").replace("Microsoft ","")+" "+n.version}const o=[["Edge",/Edg(?:A|iOS)?\/([\d.]+)/],["Opera",/OPR\/([\d.]+)/],["Samsung Internet",/SamsungBrowser\/([\d.]+)/],["Firefox",/(?:FxiOS|Firefox)\/([\d.]+)/],["Chrome",/(?:Chrome|CriOS)\/([\d.]+)/],["Safari",/Version\/([\d.]+).*Safari\//]];for(const[a,n]of o){const s=e.match(n)?.[1];if(s)return a+" "+s.replace(/\.0\.0\.0$/,"")}return tt}async function wi(e=navigator){const{userAgent:t,userAgentData:o}=e;let a={};try{o&&(a=await o.getHighEntropyValues(["model","platformVersion","fullVersionList"]))}catch{}const n=xi(t,a.fullVersionList),s=t.match(/\b(iPhone|iPad|iPod)\b/)?.[1]||(/Macintosh/.test(t)&&e.maxTouchPoints>1?"iPad":"");if(s){const l=t.match(/OS ([\d_]+)/)?.[1].replaceAll("_",".");return{model:s,system:[s==="iPad"?"iPadOS":"iOS",l].join(" ").trim(),browser:n}}if(o?.platform==="Android"||/Android/.test(t)){const l=t.match(/Android ([\d.]+); ([^;)]+?) Build\//),c=a.model?.trim()||l?.[2]||tt,i=a.platformVersion?.replace(/\.0\.0$/,"")||l?.[1];return{model:c,system:["Android",i].join(" ").trim(),browser:n}}const r=o?.platform||(/Macintosh/.test(t)?"macOS":t.match(/Windows|Linux/)?.[0])||tt;return{model:a.model?.trim()||(r==="macOS"?"Mac":r===tt?tt:"Computer"),system:r,browser:n}}function yi(e,t,o,a){t.sort((z,M)=>z-M);const n=z=>t[Math.ceil(z*t.length)-1],s=z=>z.toFixed(1).replace(".",","),r=s(n(.95))+" ms",[f,...l]=[...o].sort((z,M)=>M[1]-z[1]).map(([z])=>z),c=document.createElement("dl");function i(z,M){const b=document.createElement("div");b.className="line";const m=document.createElement("dt"),v=document.createElement("dd");return m.textContent=z,v.textContent=M,b.append(m,v),c.append(b),v}i("FPS mediani",s(1e3/n(.5))),i("Tempo per fotogramma · p95",r),i("Fotogrammi oltre 100 ms",String(t.filter(z=>z>100).length)),i(l.length?"Risoluzione più frequente":"Risoluzione",f);const d=i("Dispositivo","…"),p=i("Sistema","…"),h=i("Browser","…");i("Commit","ef0b5b1");const u=document.createElement("p");u.textContent=t.length+" fotogrammi in "+a+" secondi di volo. Il 95% ha richiesto al massimo "+r+".",l.length&&u.append(document.createElement("br"),"Altre risoluzioni · "+l.join(", "));const y=document.createElement("button");y.textContent="Copia risultati",y.setAttribute("aria-live","polite"),y.disabled=!0,e.append(c,u,y),wi().then(z=>{d.textContent=z.model,p.textContent=z.system,h.textContent=z.browser,y.disabled=!1}),y.onclick=async()=>{const z=[...c.children].map(M=>[...M.children].map(b=>b.textContent).join(" · "));try{await navigator.clipboard.writeText(["Cosenza3d · Prestazioni in volo",...z,u.innerText].join(`
`)),y.textContent="Risultati copiati"}catch{y.textContent="Copia non disponibile"}}}const W=e=>document.getElementById(e),Ve=e=>'<svg><use href="#i-'+e+'"/></svg>',bo="Nessun punto libero qui vicino",bi=e=>Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0");function xe(e,t){const o=W(e);o.textContent!==t&&(o.textContent=t)}function zi(e){const t=(e%360+360)%360,o=["N","NE","E","SE","S","SO","O","NO"],a=W("compass").getContext("2d");a.clearRect(0,0,720,104),a.textAlign="center",a.font="bold 25px Plex, monospace";for(let n=Math.floor((t-56)/5)*5;n<=t+56;n+=5){const s=360+(n-t)*6.8;a.fillStyle=n%90===0?"#ffda6f":"#fff",n%45===0&&a.fillText(o[(n/45+8)%8],s,27);const r=n%15===0;a.fillRect(s-1,39,r?3:2,r?15:8)}xe("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const Mi=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi in volo","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera o corri","Maiusc"],["Ritorna al punto di partenza","R"],["Passa a piedi o in volo","T"],["Mappa e punti di partenza","M"],["Etichette in volo","L"],["Cambia l’ora del giorno","O ← →"],["Segui o interrompi il percorso","G"],["Pausa","P"]],Xo="<p>Scegli <b>A piedi</b> per scendere a terra. Segui la linea verde sulla mappa o avvia <b>Passeggiata</b> per percorrere Corso Telesio fino al Rendano. Muoviti per riprendere i comandi. Con <b>Vola</b> riparti dal punto in cui sei.</p><p>Se sei a Cosenza, apri la mappa e scegli <b>Localizzami a piedi</b> per partire da dove sei. Il gioco legge la posizione una sola volta. Per allegare una foto, scegli <b>Pausa → Segnala qui</b>.</p>",ki="<p>Muoviti con la leva sinistra. Con la destra ruoti e regoli la quota in volo o inclini lo sguardo a piedi. Puoi anche trascinare un dito sul paesaggio.</p>"+Xo+"<p>Tocca la mappa per cambiare partenza o la casa per tornare alla confluenza. Con il sole in alto scegli l’ora del giorno.</p>",Si="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera.</p>"+Xo+Mi.map(([e,t])=>'<div class="line"><span>'+e+"</span><span>"+t.split(" ").map(o=>"<kbd>"+o+"</kbd>").join("")+"</span></div>").join(""),Ci=`
  <p>Circa 11,8 km² da esplorare in volo e a piedi, dal centro storico a via degli Stadi. Terreno, altezze e tetti derivano da un rilievo laser del 2009–2014. Colori e finestre di molte case sono verosimili. Alcune botteghe di Corso Telesio sono ricostruite dalle foto. Altre botteghe e gli arredi sono indicativi.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo laser a 1 m del <a href="https://sim.mase.gov.it/pst">Ministero dell’Ambiente e della Sicurezza Energetica</a>, Piano Straordinario di Telerilevamento, riproiettato e ricampionato · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Per i monti intorno, Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function Ai(e,t,o,a,n,s){const r=W("panel"),f=W("hud"),l=W("rotate"),c=vi(W("view"),e,()=>r.open||l.open),i=W("reticle"),d=W("map");let p=!0,h=!1,u=!1,y=-1/0,z=-1/0,M="",b=0,m=null;const v=new Map,w=W("view"),S=[...At,...We,...Ne,...Ge,...Ue.map(x=>({...x,lift:20}))].map((x,K)=>{const Z=document.createElement("button");Z.className=K===0?"mark river":"mark",Z.innerHTML="<span>"+x.name+"<em></em></span>",Z.title="Vai a "+x.name,Z.onclick=()=>F("t"in x?x.t:x.pose),W("marks").append(Z);const te=new re(x.x,0,x.z);return{button:Z,distance:Z.querySelector("em"),target:te,lift:x.lift,width:[152,110,239,135,162,251,153,215,120,205,155,185,182,172,150,145,175,145,130][K],river:K===0}});function L(x,K){M=x,b=performance.now()+K}function g(){c.clear(),m=null,b=0,r.open&&r.close(),z=y=-1/0}function F(x=0,K="centro"){a(x,K),g()}function D(x){return e.land(x)?(g(),!0):(r.open||L(bo,2400),!1)}function P(x=0,K=!1){F(),D(pt(x)),K&&e.walker&&(e.walker.guided=x)}function R(){e.walker?P():F()}function Y(){const x=e.pose,K=rt(0);e.walker?F(x):Math.hypot(x.x-K.x,x.z-K.z)<1?P():D({...x,pitch:1})}function T(){if(c.clear(),m=null,e.walker){if(e.walker.guided!==null)e.walker.guided=null;else{const{distance:x,along:K}=Ct(e.pose.x,e.pose.z);x<.01&&K<Te-3?e.walker.guided=K:P(x<12&&K<Te-3?K:0,!0)}return}e.elapsed===null?(F(0,Yo(e.pose)?"corso":"centro"),e.elapsed=0):e.elapsed=null}function I(){F(),e.elapsed=0,m=[],v.clear(),y=-1/0}function X(){p=!p,W("pins").setAttribute("aria-pressed",String(p)),W("marks").hidden=!p}const C=W("hour"),q=W("daytime");Object.assign(C,{min:Ye.from,max:Ye.to,step:Ye.step,value:n});function H(){const x=Qn(Number(C.value));xe("clock",x),C.setAttribute("aria-valuetext",x)}H(),C.oninput=()=>{H(),s(Number(C.value))},C.onpointerup=()=>C.blur();function j(x=q.hidden){q.hidden=!x,W("sun").setAttribute("aria-expanded",String(x)),x?C.focus({preventScroll:!0}):C.blur()}const k=W("full"),U=matchMedia("(pointer:coarse)"),B=!document.fullscreenElement&&matchMedia("(display-mode: fullscreen)").matches;k.hidden=!document.fullscreenEnabled||U.matches&&B;function V(x){f.hidden||l.open||r.open||x.touches.length||k.contains(x.target)||$("auto")}U.matches&&!k.hidden&&!document.fullscreenElement&&document.addEventListener("touchend",V);async function $(x="toggle"){if(document.removeEventListener("touchend",V),!k.hidden)try{document.fullscreenElement?x==="toggle"&&await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{x==="toggle"&&L("Schermo intero non disponibile.",3e3)}}function _(){const x=!!document.fullscreenElement,K=x?"Esci dallo schermo intero":"Schermo intero";k.innerHTML=Ve(x?"small":"full"),k.setAttribute("aria-label",K),k.title=K+" (F)"}_(),document.addEventListener("fullscreenchange",()=>{_(),b=0});function A(x){c.clear();const K={pause:e.walker?"Passeggiata in pausa":"Volo in pausa",help:"Comandi",map:"Mappa e punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"};xe("title",K[x]);const Z=W("content");r.classList.toggle("atlas",x==="map"),r.classList.toggle("results",x==="results"),Z.replaceChildren();let te=Z;const O=(le,he,J,ie="")=>{const be=document.createElement("button");be.className="link",be.innerHTML=Ve(le)+he+"<small>"+ie+"</small>",be.onclick=J,te.appendChild(be)};if(x==="pause")O("camera","Segnala qui",()=>location.assign(ja({name:zt(e.pose,!!e.walker),view:Ua(e.pose),walking:!!e.walker}))),O("home","Torna alla partenza",R,"R"),O("map","Mappa e punti di partenza",()=>A("map"),"M"),O("keys","Comandi",()=>A("help"),"?"),O("speed","Prova prestazioni",I,Le+" s"),O("info","Fonti e crediti",()=>A("info")),O("info","Torna al sito",()=>location.assign("./index.html?sito"));else if(x==="results"&&m?.length)yi(Z,m,v,Le),O("speed","Ripeti la prova",I);else if(x==="map"){let le=function(ae){Me++,ze.disabled=!1,ve.textContent="",me=ae,J.forEach((G,ne)=>G.setAttribute("aria-pressed",String(fe===(ne===1))));const se=ae===je,Fe=se||ae===Xe,ke=se||ae===He;ge.forEach((G,ne)=>he[ne].setAttribute("aria-pressed",String(G===ae))),be.replaceChildren(),be.scrollTop=0;const Ee=ae.width+120,Be=ae.depth+120,Je=880/Math.max(Ee,Be);ie.width=Math.round(Ee*Je),ie.height=Math.round(Be*Je),o(ie,e.pose,ae,fe);const E=[...ke?Ue:[],...se||ae===Qe?We:[],...se||ae===ct?Ne:[],...se||ae===dt?Ge:[]];if(fe){if(Fe){for(const{at:G,name:ne}of ht)O("walk",ne,()=>P(G),"↗");O("play","Passeggiata guidata",()=>P(0,!0),Math.round(Te)+" m")}for(const{pose:G,walk:ne,name:Se}of E)O("walk",Se,()=>{F(G),D(ne)},"↗");return}if(Fe){for(const{t:G,name:ne}of At)O("goto",ne,()=>F(G),"↗");for(const{pose:G,name:ne}of Pt)O("goto",ne,()=>F(G),"↗");O("goto","Panorama sulla città moderna",()=>F(Le),"↗")}for(const{pose:G,name:ne}of E)O("goto",ne,()=>F(G),"↗");ke&&O("play","Volo guidato sul Corso",()=>{F(0,"corso"),e.elapsed=0})};Z.innerHTML='<div id="locate-status" role="status"></div><div id="areas"><button>Tutta Cosenza</button><button>Centro storico</button><button>Corso Mazzini</button><button>Città 2000 e via degli Stadi</button><button>Torre Alta e Vaglio Lise</button><button>Casali e cimitero</button></div><canvas id="atlas" aria-label="Mappa di Cosenza"></canvas><div id="destinations"><div id="travel"><button>'+Ve("drone")+"In volo</button><button>"+Ve("walk")+'A piedi</button></div><div id="locations" aria-live="polite"></div></div>';const he=Z.querySelectorAll("#areas button"),J=Z.querySelectorAll("#travel button"),ie=W("atlas"),be=W("locations");te=be;const ge=[je,Xe,He,Qe,ct,dt];let fe=!!e.walker,me=je;const ze=W("locate"),ve=W("locate-status");let Me=0;ze.onclick=async()=>{const ae=++Me;ze.disabled=!0,ve.textContent="Ricerca della posizione…";const{coords:se,error:Fe}=await Da();if(ae!==Me||!r.open||!ve.isConnected)return;if(ze.disabled=!1,!se){ve.textContent=Fe;return}const ke=Fa(se.latitude,se.longitude);if(!ke){ve.textContent="La posizione è fuori dall’area esplorabile di Cosenza.";return}if(!D({...ke,heading:e.pose.heading,pitch:0})){ve.textContent=bo;return}const Ee=Math.round(Math.hypot(e.pose.x-ke.x,e.pose.z-ke.z)),Be=Ee?"Punto libero a "+Ee+" m":zt(e.pose,!0);L(Be+" · Precisione ±"+Math.ceil(se.accuracy)+" m",3500)},ge.forEach((ae,se)=>{he[se].onclick=()=>le(ae)}),J.forEach((ae,se)=>ae.onclick=()=>{fe=se===1,le(me)}),le(me)}else Z.innerHTML=x==="help"?U.matches?ki:Si:Ci,Z.querySelectorAll("a").forEach(le=>{le.target="_blank",le.rel="noopener"});r.open||r.showModal(),r.scrollTop=0}W("pause").onclick=()=>A("pause"),W("help").onclick=()=>A("help"),W("info").onclick=()=>A("info"),W("mini").onclick=()=>A("map"),W("pins").onclick=X,W("sun").onclick=()=>j(),k.onclick=()=>$(),W("guide").onclick=T,W("walk").onclick=Y,W("home").onclick=R,W("close").onclick=W("resume").onclick=()=>r.close(),r.onclick=x=>{x.target===r&&r.close()},r.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",x=>{x.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",x=>{if(!(l.open||x.altKey||x.ctrlKey||x.metaKey||x.repeat)){if(r.open){(x.code==="KeyP"||x.code==="KeyM"||x.key==="?")&&r.close();return}if(x.code==="Escape"&&!q.hidden){x.preventDefault(),j(!1);return}x.code==="KeyO"&&j(),(x.code==="KeyP"||x.code==="Escape")&&(x.preventDefault(),A("pause")),x.key==="?"&&A("help"),x.code==="KeyM"&&A("map"),x.code==="KeyL"&&!e.walker&&X(),x.code==="KeyR"&&R(),x.code==="KeyT"&&Y(),x.code==="KeyG"&&T(),x.code==="KeyF"&&$()}});const N=new re;function Q(x,K){if(f.hidden)return;if(m){if(K>0){m.push(K*1e3);const O=w.width+" × "+w.height;v.set(O,(v.get(O)??0)+1)}e.elapsed===null&&(e.completed&&A("results"),m=null)}const Z=e.elapsed!==null||e.walker?.guided!=null;if(h!==Z||u!==!!e.walker){h=Z,u=!!e.walker,f.classList.toggle("guiding",h),f.classList.toggle("walking",u),xe("mode",u?h?"Passeggiata":"A piedi":h?"Volo guidato":"Volo libero"),f.querySelector(".brand use").setAttribute("href",u?"#i-walk":"#i-drone");const O=W("walk"),le=u?"Passa in volo":"Passa a piedi";O.innerHTML=Ve(u?"drone":"walk")+"<span>"+(u?"Vola":"A piedi")+"</span>",O.title=le+" (T)",O.setAttribute("aria-label",le),xe("meter-title",u?"Percorsi":"Quota"),W("meter-icon").innerHTML='<use href="#i-'+(u?"walk":"height")+'"/>';const he=W("right-stick"),J=u?"Guarda intorno":"Quota e rotazione";he.querySelector("span").textContent=J,he.setAttribute("aria-label","Leva · "+J),W("resume").innerHTML=Ve("play")+(u?"Riprendi la passeggiata":"Riprendi il volo"),W("guide").innerHTML=Ve(h?"stop":"play")+"<span>"+(h?"Interrompi":u?"Passeggiata":"Volo guidato")+"</span>",W("route").hidden=!h,W("progress").max=u?Te:Le,z=y=-1/0}const te=e.pose;if(!u){const O=(1+Math.tan(te.pitch*ye)*t.projectionMatrix.elements[5])*50;i.hidden=O<=0||O>=100,i.hidden||(i.style.top=O+"%")}if(p){const O=[];for(const{button:le,target:he,lift:J,distance:ie,width:be,river:ge}of S){if(u){le.hidden=!0;continue}he.y=e.floor(he.x,he.z)+J,N.copy(he).project(t);const fe=(N.x+1)*innerWidth/2,me=(1-N.y)*innerHeight/2,ze=t.position.distanceTo(he),ve=be*(innerWidth<740?.44:.51);if(le.hidden=N.z>=1||N.z<=-1||fe<ve+8||fe>innerWidth-ve-8||me<(innerWidth<620?180:125)||me>innerHeight-(ge?140:100)||ze<(ge?45:109)||ze>1500||h&&me<210&&Math.abs(fe-innerWidth/2)<185||O.some(([ae,se,Fe])=>Math.abs(fe-ae)<Fe+ve+10&&Math.abs(me-se)<47),le.hidden)continue;O.push([fe,me,ve]),le.style.left=fe.toFixed(1)+"px",le.style.top=me.toFixed(1)+"px";const Me=Math.round(ze)+" m";ie.textContent!==Me&&(ie.textContent=Me)}}if(!(x-y<40)){if(y=x,xe("height",String(Math.round(e.walker?.distance??te.y-e.floor(te.x,te.z)))),xe("speed",String(Math.round(e.speed*3.6))),xe("notice",x<b?M:e.warning),zi(te.heading),e.walker?.guided!=null){const O=e.walker.guided;xe("leg",O<140?"Lungo il Busento":O<445?"Corso Telesio":O<512?"Piazza Duomo":"Verso il Rendano"),xe("timer",Math.round(O)+" / "+Math.round(Te)+" m"),W("progress").value=O}else if(e.elapsed!==null){const O=e.elapsed;xe("leg",m?"Prova prestazioni":e.route==="corso"?zt(te):O<16?"Crati e Busento":O<46?"Verso il Duomo":O<75?"Salita al Castello":"Panorama sulla valle"),xe("timer",bi(O)+" / 1:30"),W("progress").value=O}x-z<95||(z=x,xe("location",zt(te,u)),o(d,te,void 0,u))}}return{update:Q,input:c,say:L,paused:()=>r.open}}const Pi=[1,.85,.7,.6],Ti={steps:Pi,target:1e3/30,slow:1e3/30*1.2,warmup:6e3,settle:700,pause:1500,frames:40,window:1500,gain:.08,raiseAfter:12e3,probation:2e4,backoff:3,lock:6e4,longest:6e5},zo=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))];function qi(e={}){const t={...Ti,...e},o=t.steps.length-1;let a=0,n=0,s=t.warmup,r=[],f=0,l=null,c=0,i=0,d=0,p=null;function h(M){a=M,r=[],f=0,s=n+t.settle,l=null}const u=()=>Math.min(t.longest,t.raiseAfter*t.backoff**c);function y(M){const b=M.slice().sort((w,S)=>w-S),m=zo(b,.5),v=m<=t.slow&&zo(b,.75)<=1.3*m;if(p?.kind==="lower"){const{from:w,before:S}=p;if(p=null,m>S*(1-t.gain))return i++,d=n+Math.min(t.longest,t.lock*2**(i-1)),h(w)}if(m>t.slow){if(p?.kind==="raise"){c++;const{from:w}=p;return p=null,h(w)}if(n>=d&&a<o)return c++,p={kind:"lower",from:a,before:m,until:0},h(Math.min(o,a+(m>2*t.target?2:1)));l=null;return}if(p?.kind==="raise"){if(m>1.25*p.before){c++;const{from:w}=p;return p=null,h(w)}n>=p.until&&(p=null,c=Math.max(0,c-1));return}if(!v){l=null;return}l??=n,a>0&&n-l>=u()&&(p={kind:"raise",from:a,before:m,until:n+t.probation},h(a-1))}function z(){r=[],f=0,s=Math.max(s,n+t.pause)}return{frame(M){if(!(M>0)||M>250)return z(),t.steps[a];if(n+=M,n<s)return t.steps[a];if(r.push(M),f+=M,r.length>=t.frames||f>=t.window&&r.length>=10){const b=r;r=[],f=0,y(b)}return t.steps[a]},interrupt:z,get scale(){return t.steps[a]},get level(){return a}}}const _i=["base","service","street","roundabout","single","avenue","motorway","magna","umberto","stadi","paving","steps","mancini"],eo=16,Gt=1024,Ii=Ze.x-Ze.width/2,Li=Ze.z-Ze.depth/2,Fi=Math.ceil(Ze.width/eo),Ei=Math.ceil(Ze.depth/eo),Ri=`
uniform highp sampler2D streetIndex, streetData;
uniform sampler2D asphaltMap;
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
  vec2 axis=vec2(0.);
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
      best=score; kind=k; edge=depth; radius=info.y;
      along=info.w+s;
      across=sign(d)*(info.y-depth);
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
  vec2 broken=point/3.2+vec2(.31*broad,.19*wear);
  float grain=textureGrad(asphaltMap,broken,gx/3.2,gy/3.2).g*9.3-1.;
  grain=max(grain,-.32+min(.0,wear*.83));
  vec3 color;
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
    float base=kind==road_stadi?.106:kind==road_magna?.18:kind==road_street?.154:.141;
    float roundabout=length(point-vec2(-1381.1,-2259.1));
    base=mix(.078,base,smoothstep(29.,50.,roundabout));
    float lane=radius*.51;
    float tracks=band(abs(dist-lane)-.79,.25,.32);
    mat2 bias=mat2(.113,.06,-.06,.113);
    float grit=textureGrad(asphaltMap,bias*point,bias*gx,bias*gy).r*9.-1.;
    color=vec3(.99,1.,1.02)*base*(1.+grain*.61+grit*.24+wear*.29+broad*.37-.12*tracks);
    color*=1.-.22*band(edge-.08,.13,px+.07);
    if (kind!=road_motorway && kind!=road_roundabout && !junction && crossing>2.1) {
      float offset=along+sign(across)*6.;
      float patchSize=h21(vec2(floor(offset/43.),radius*sign(across)));
      vec2 repairUV=vec2(mod(offset,43.)-9.-22.*patchSize,edge-.66-1.2*patchSize)+.29*vec2(wear,broad);
      float repair=band(repairUV.x,.66+2.6*patchSize,.04+px)*band(repairUV.y,.39+.8*patchSize,.04+px);
      color*=1.-repair*(.32+wear*.18)-.84*ironwork(vec2(mod(offset,27.)-12.,edge-.52),px);
    }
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
    vec3 kerb=vec3(.49,.461,.405)*(1.-.46*band(fract(along*.98)-.5,.012,px));
    sidewalk=mix(sidewalk,median?.5*kerb:kerb,band(edge+.111,.111,px));
    sidewalk*=1.+wear*.25+grain*.18;
    color=mix(sidewalk,color,smoothstep(-px,px,edge));
    color*=1.-.46*band(edge-.015,.035,px);
  }
  return mix(ground,color,cover);
}
`,Di=_i.map((e,t)=>`const int road_${e} = ${t};`).join(`
`)+`
      const int streetStride=${Gt};
      const ivec2 streetGrid=ivec2(${Fi},${Ei});
      const vec2 streetOrigin=vec2(${Ii}.,${Li}.);
      const float streetCell=${eo}.;
      `+Ri;function ji({offsets:e,segments:t}){for(const[o,a,n,s]of[["strade-indice",e,1,Eo],["strade-dati",t,4,ba]]){const r=new Po(a,Gt,a.length/(Gt*n),s,za);r.needsUpdate=!0,ue(o).value=r}}const Oe=10,Qo=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,Ui=`
attribute vec3 offset;
attribute vec4 shape;
attribute vec3 tint;
attribute float part;
varying vec4 vTree;
varying vec3 vLocal;
varying vec3 vTint;
${Qo}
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
`;function Mo(e,t,o){e.onBeforeCompile=a=>{o&&(a.uniforms.foliageMask={value:o});const n=o?"varying vec2 vMaskUv; varying float vMaskPart;":"",s=o?"vMaskUv=foliageUv; vMaskPart=part;":"",r="float tv; vec3 treeP=treeLocal(position,part,shape,tv);",f="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+s;a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+Ui+"attribute vec2 foliageUv;"+n),o&&(a.fragmentShader="uniform sampler2D foliageMask;"+n+`
`+a.fragmentShader.replace("#include <alphamap_fragment>",`
        if (vMaskPart>1.5) {
          vec4 leaf=texture2D(foliageMask,vMaskUv);
          diffuseColor*=vec4(leaf.rgb*2.85,leaf.a);
        }`)),t?a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",r+f):(a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",r+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)),shape.w);`).replace("#include <begin_vertex>",f+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP; vTint=tint;"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          ${Qo}`).replace("#include <color_fragment>",`
          float tdist=length(vViewPosition);
          float tnear=${o?"1.-smoothstep(50.,190.,tdist)":"0."};
          if (vTree.z<.5) diffuseColor.rgb=vec3(.11,.085,.065)*(.75+.5*vTree.x);
          else {
            float vert=clamp(vTree.x,0.,1.), seed=vTree.y; // multisampling can extrapolate below zero
            float c=vnoise(vLocal*.48+seed*3.), seam=vnoise(vLocal*1.35+seed*7.);
            c=mix(c,seam,.42);
            float ao=mix(.5,1.08,pow(vert,.65));
            float s=ao*(.48+1.14*c)*(.74+.52*seam);
            vec3 warm=vec3(1.05,1.01,.86), cool=vec3(.78,.9,.92);
            diffuseColor.rgb*=vTint*s*mix(cool,warm,smoothstep(.3,.85,vert*.5+c*.6));
            ${o?`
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
          ${o?`if (vTree.z>.5 && tnear>.001) {
            vec3 q=vLocal*1.1+vTree.y*7., q2=vLocal*4.4+vTree.y*3.;
            normal=normalize(normal+(vec3(vnoise(q),vnoise(q+17.1),vnoise(q+31.7))-.5)*1.1*tnear
              +(vec3(vnoise(q2),vnoise(q2+17.1),vnoise(q2+31.7))-.5)*1.5*(1.-smoothstep(30.,110.,length(vViewPosition))));
          }`:""}`))},e.customProgramCacheKey=()=>(t?"d":"l")+(o?"1":"0")}function Bi(e){const t=(1+Math.sqrt(5))/2,o=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let n=0;n<e;n++){const s=new Map,r=[],f=(l,c)=>{const i=l<c?l+"_"+c:c+"_"+l;return s.has(i)||(s.set(i,o.length),o.push(o[l].map((d,p)=>(d+o[c][p])/2))),s.get(i)};for(const[l,c,i]of a){const d=f(l,c),p=f(c,i),h=f(i,l);r.push([l,d,h],[c,p,d],[i,h,p],[d,p,h])}a=r}return{pos:o,faces:a}}const Vi=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],$i={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function Oi(e,t){const o=[],a=[],n=[],s=[],r=[],f=e==="near"?Vi:[[0,0,0,1,0]];for(const[d,p,h,u,y]of f){const{pos:z,faces:M}=t<0?$i:Bi(e==="near"?y??0:t),b=o.length/3;for(const m of z){const v=Math.hypot(...m),w=[m[0]/v,m[1]/v,m[2]/v],S=[d+w[0]*u,p+w[1]*u,h+w[2]*u],L=Math.hypot(...S)||1;o.push(...S),n.push(0,0);const g=w[0]*.55+S[0]/L*.45,F=w[1]*.55+S[1]/L*.45,D=w[2]*.55+S[2]/L*.45,P=Math.hypot(g,F,D);a.push(g/P,F/P,D/P),s.push(1)}for(const m of M)r.push(m[0]+b,m[1]+b,m[2]+b)}if(e!=="far"){const d=Ea(e==="near"?827:t<1?431:973),p=e==="near"?42:t<1?9:16;for(let h=0;h<p;h++){const u=d()*Math.PI*2,y=(d()-.49)*1.68,z=.86*Math.sqrt(1-y*y),M=[Math.cos(u)*z,y,Math.sin(u)*z],b=new re(...M).normalize();let m=new re().crossVectors(b,new re(0,1,0));m.lengthSq()<.01&&m.set(1,0,0),m.normalize();const v=new re().crossVectors(b,m).normalize(),w=Math.floor(d()*4),S=w%2,L=Math.floor(w/2),g=o.length/3,F=.21+d()*.1,D=.24+d()*.11;for(let P=0;P<2;P++){const R=P*Math.PI*.56+d()*.35,Y=m.clone().multiplyScalar(Math.cos(R)).addScaledVector(v,Math.sin(R)),T=new re().crossVectors(b,Y).addScaledVector(b,P===0?.85:-1.6).normalize(),I=new re(...M),X=[I.clone().addScaledVector(Y,-F).addScaledVector(T,-D),I.clone().addScaledVector(Y,F).addScaledVector(T,-D),I.clone().addScaledVector(Y,F).addScaledVector(T,D),I.clone().addScaledVector(Y,-F).addScaledVector(T,D)];for(const[C,q]of X.entries()){o.push(q.x,q.y,q.z),a.push(b.x,b.y,b.z),s.push(2);const H=C===1||C===2?1:0,j=C>=2?1:0;n.push((S+.02+H*.96)/2,(L+.02+j*.96)/2)}r.push(g+4*P,g+4*P+1,g+4*P+2,g+4*P,g+4*P+2,g+4*P+3)}}}const l=o.length/3,c=(d,p,h,u,y)=>{o.push(d,p,h),a.push(u,0,y),n.push(.125,.125),s.push(0)};if(e==="near"){for(const d of[0,1])for(let p=0;p<4;p++){const h=p*Math.PI/2+Math.PI/4;c(Math.cos(h),d,Math.sin(h),Math.cos(h),Math.sin(h))}for(let d=0;d<4;d++){const p=(d+1)%4;r.push(l+d,l+p,l+4+d,l+p,l+4+p,l+4+d)}}else if(e==="mid"){for(const d of[0,Math.PI/2])for(const p of[0,1])for(const h of[-1,1])c(Math.cos(d)*h,p,Math.sin(d)*h,Math.cos(d)*h,Math.sin(d)*h);for(const d of[0,4])r.push(l+d,l+d+1,l+d+3,l+d,l+d+3,l+d+2)}const i=new Ta;return i.setAttribute("position",new vt(o,3)),i.setAttribute("normal",new vt(a,3)),i.setAttribute("foliageUv",new vt(n,2)),i.setAttribute("part",new vt(s,1)),i.setIndex(r),i}function jt(e,t,o,a){const n=Oi(e,o),s=new Sa(new Float32Array(t*Oe),Oe);s.setUsage(Ca),n.setAttribute("offset",new at(s,3,0)),n.setAttribute("shape",new at(s,4,3)),n.setAttribute("tint",new at(s,3,7)),n.instanceCount=0;const r=e==="far"?{FAR:1,VFAR:1}:e==="mid"&&o<1?{FAR:1}:void 0,f=new qo,l=new Aa({depthPacking:Pa,side:no});if(a)for(const i of[f,l])i.alphaTest=.31,i.side=no;if(r)for(const i of[f,l])Object.assign(i,{defines:r});Mo(f,!1,a),Mo(l,!0,a);const c=new mt(n,f);return c.customDepthMaterial=l,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,{mesh:c,buffer:s,geometry:n,array:s.array,count:0,capacity:t}}function Wi(e,t,o,a){a.wrapS=a.wrapT=kt;const n=t.length/Oe,s=o?0:230,r=o?330:480,f=o?1100:1500,l={near:jt("near",o?1:4200,0,a),mid:jt("mid",n,o?0:1,a),far:jt("far",n,o?-1:0)},c=new _o;c.name="Alberi",c.userData.sets=l;for(const g of Object.values(l))c.add(g.mesh);e.add(c);const i=new Ma,d=new ka,p=new re(1/0,0,0),h=new re,u=new re,y=new re;let z=0,M=!0,b=!1;const m=Math.cos((o?3:1.4)*Math.PI/180),v=o?9:4,w=o?.05:.025;function S(g){const F=g.projectionMatrix.elements,D=F[0]+F[5]*7.3;g.getWorldDirection(h);const{x:P,y:R,z:Y}=g.getWorldPosition(y);if(!M&&!b&&D===z&&h.dot(u)>m&&(P-p.x)**2+(R-p.y)**2+(Y-p.z)**2<v*v)return;p.set(P,R,Y),u.copy(h),z=D,i.setFromProjectionMatrix(d.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse));const T=i.planes.map(I=>[I.normal.x,I.normal.y,I.normal.z,I.constant]);for(const I of Object.values(l))I.count=0;for(let I=0;I<n;I++){const X=I*Oe,C=t[X],q=t[X+1],H=t[X+2],j=C-P,k=q-R,U=H-Y,B=Math.sqrt(j*j+k*k+U*U);if(B>f+350*t[X+6])continue;let V=l.far;if(!M){const A=Math.max(t[X+4],t[X+5])+3+B*w;let N=!0;for(let Q=0;Q<6;Q++){const x=T[Q];if(x[0]*C+x[1]*(q+t[X+4]*.5)+x[2]*H+x[3]<-A){N=!1;break}}if(!N)continue;V=B<s&&l.near.count<l.near.capacity?l.near:B<r?l.mid:l.far}const $=V.count++*Oe,_=V.array;for(let A=0;A<Oe;A++)_[$+A]=t[X+A]}b=M,M=!1;for(const I of Object.values(l))I.geometry.instanceCount=I.count,I.buffer.clearUpdateRanges(),I.buffer.addUpdateRange(0,Math.max(1,I.count)*Oe),I.buffer.needsUpdate=!0}const L=e.onBeforeRender;e.onBeforeRender=function(...g){L.apply(this,g),g[0].shadowMap.needsUpdate&&(M=!0),S(g[2])}}const we=e=>{const t=e.toFixed(4);return t.includes(".")?t:t+"."},[st,lt]=Uo(0,0),[Ht,Kt]=Uo(1,0),ko=e=>`vec2[${e.length}](${e.map(([t,o])=>`vec2(${we(t)},${we(o)})`).join(",")})`,to=`
vec2 squareTilt=vec2(0.);
float sqHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float sqNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(sqHash(i),sqHash(i+vec2(1.,0.)),f.x),mix(sqHash(i+vec2(0.,1.)),sqHash(i+1.),f.x),f.y);
}
vec2 squareFrame(vec2 p) {
  p-=vec2(${we(st)},${we(lt)});
  vec2 side=vec2(${we(Ht-st)},${we(Kt-lt)});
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
  const vec2 lane[${_t.length}]=${ko(_t)};
  float off=1e3, along=0., run=0.;
  for (int i=0;i<${_t.length-1};i++) {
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
  const vec2 edge[${xt.length}]=${ko(xt)};
  bool hit=false;
  for (int i=0;i<${xt.length};i++) {
    vec2 a=edge[i], b=edge[i==0?${xt.length-1}:i-1];
    if ((a.y>p.y)!=(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) hit=!hit;
  }
  return hit?vec4(squarePaving(p,px),1.):vec4(0.);
}
`,Zo="normal=normalize(normal+mat3(viewMatrix)*vec3(squareTilt.x,0.,squareTilt.y));",Jo=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`)};Ae("piazza-ciottoli",e=>{e.onBeforeCompile=t=>{Jo(t),t.fragmentShader=`varying vec3 vSpot;
`+to+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float px=clamp(.55*max(length(dFdx(vSpot.xz)),length(dFdy(vSpot.xz))),.001,.7);
        diffuseColor.rgb*=squarePaving(vSpot.xz,px);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Zo)},e.customProgramCacheKey=()=>"piazza-ciottoli"});Ae("piazza-lastre",e=>{e.onBeforeCompile=t=>{Jo(t),t.fragmentShader=`varying vec3 vSpot;
`+to+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      diffuseColor.rgb+=vec3(.075,.072,.062)*smoothstep(.55,.95,spots)*fine*smoothstep(.3,.8,broad);`)},e.customProgramCacheKey=()=>"piazza-lastre"});Ae("colature",e=>{const t=e.onBeforeCompile;e.onBeforeCompile=(a,n)=>{t.call(e,a,n),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 from=vSpot.xz-vec2(${we(st)},${we(lt)});
        float h=vSpot.y-${we(Ra)}, x=dot(vSpot.xz,vec2(${we(Ht-st)},${we(Kt-lt)}));
        const vec4 ledges=vec4(17.2,9.05,6.92,4.92);
        float stain=0.;
        // Only on the front of the church, not on its sides.
        if (dot(from,vec2(${we(Kt-lt)},${we(st-Ht)}))>-.4) for (int i=0;i<4;i++) {
          float below=ledges[i]-h, reach=.5+2.3*patches(vec2(x*2.3,float(i)*7.));
          if (below>0. && below<reach) stain=max(stain,(1.-below/reach)*smoothstep(.45,.8,patches(vec2(x*5.5,h*.25+float(i)*3.))));
        }
        diffuseColor.rgb*=1.-vec3(.36,.38,.4)*stain;
      }`)};const o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"-colature"});Ae("terreno",(e,t,o,a)=>{e.customProgramCacheKey=()=>`terrain-${o.length}-${a}`,e.onBeforeCompile=n=>{n.uniforms.sheet={value:new io(t.x,t.z,t.width,t.depth)},n.vertexShader=`uniform vec4 sheet; varying vec2 vGround;
`+n.vertexShader.replace("#include <uv_vertex>","vMapUv = .5+((modelMatrix*vec4(position,1.)).xz-sheet.xy)/vec2(sheet.z,-sheet.w);").replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = (modelMatrix*vec4(position,1.)).xz;`),n.uniforms.soil=ue("soil"),a&&Object.assign(n.uniforms,{streetIndex:ue("strade-indice"),streetData:ue("strade-dati"),asphaltMap:ue("asphalt")});const s=o.map(({photo:r,area:f,opacity:l},c)=>(n.uniforms[`overlayMap${c}`]=ue(r),n.uniforms[`overlayArea${c}`]={value:new io(f.x,f.z,f.width,f.depth)},n.uniforms[`overlayOpacity${c}`]=l?ue(l):{value:1},`if (overlayOpacity${c}>0.) {
        vec4 r=overlayArea${c};
        float edge=min(r.z*.5-abs(vGround.x-r.x),r.w*.5-abs(vGround.y-r.y));
        if (edge>0.) {
          vec2 uv=vec2(.5+(vGround.x-r.x)/r.z,.5-(vGround.y-r.y)/r.w);
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(overlayMap${c},uv).rgb,overlayOpacity${c}*smoothstep(0.,30.,edge));
        }
      }`)).join(`
`);n.fragmentShader=`varying vec2 vGround;
      uniform sampler2D soil;
      ${o.map((r,f)=>`uniform sampler2D overlayMap${f}; uniform vec4 overlayArea${f}; uniform float overlayOpacity${f};`).join(`
`)}
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      ${a?Di:""}
      ${a?to:""}
      `+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      ${s}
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
        ${a?`diffuseColor.rgb=streets(diffuseColor.rgb,vGround,dist);
        vec4 square=squareGround(vGround,clamp(.55*max(length(dFdx(vGround)),length(dFdy(vGround))),.001,.7));
        diffuseColor.rgb=mix(diffuseColor.rgb,square.rgb,square.a);`:""}
      }`),a&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Zo))}});Ae("acqua",(e,t)=>{const o=a=>({value:new Tt(a)});e.onBeforeCompile=a=>{Object.assign(a.uniforms,{seconds:ue("secondi"),lips:{value:Array.from({length:64},(n,s)=>new ot(...t[s]??[-1,0]))},deep:o("#424637"),shallow:o("#958264"),horizon:o("#deebef"),zenith:o("#779ac1"),foamColor:o("#e4ebe5")}),a.vertexShader=`varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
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
        #include <opaque_fragment>`)}});Ae("lastricato",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float style; varying float vStyle; varying vec2 vStone;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStyle=style; vStone=uv;`),t.fragmentShader=`varying float vStyle; varying vec2 vStone;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      `+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        bool arcs=vStyle>.5 && vStyle<1.5;
        bool seamless=vStyle>5.5;
        bool setts=arcs || (vStyle>4.5 && !seamless);
        vec2 size=setts?vec2(.1):vStyle>3.5?vec2(1./3.):vStyle>2.5?vec2(.3,.6):vec2(.55,.27);
        vec2 q=vStone/size, pixel=fwidth(q);
        if (arcs) {
          // Circular courses with radial joints, staggered by half a stone.
          float x=mod(vStone.x+.7,1.4)-.7;
          q.y+=sqrt(1.12-x*x)/size.y;
          q.x-=(fract(q.y)-.5)*x;
        }
        if (vStyle<2.5) q.x+=.5*mod(floor(q.y),2.);
        float detail=1.-smoothstep(.32,1.35,max(pixel.x,pixel.y));
        vec2 edge=.5-abs(fract(q)-.5);
        float chip=h21(floor(vStone*96.))-.5;
        float gap=min(edge.x,edge.y)+(setts?.045:.009)*chip;
        float joint=1.-smoothstep(.0,setts?.10:.027,gap);
        float shade=h21(floor(q))-.5, hue=h21(floor(q)+71.)-.5;
        vec3 stone=vec3(shade*(setts?.52:.29))+hue*vec3(.21,.015,-.09);
        if (!setts && (vStyle>2.5 || vStyle<.5)) stone*=.38;
        if (seamless) { stone=vec3(.55*chip*(1.-smoothstep(.004,.03,max(fwidth(vStone.x),fwidth(vStone.y))))); joint=0.; }
        if (vStyle>2.5 && vStyle<3.5)
          stone+=.09*cos(vStone.x*125.664)*(1.-smoothstep(.03,.16,pixel.x));
        diffuseColor.rgb*=1.+detail*(stone+chip*.09+joint*(setts?.32:-.33));
      }`)}});Ae("ciottoli-ad-anello",(e,t,o)=>{e.onBeforeCompile=a=>{a.vertexShader=`varying vec2 paving;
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
    `)}});Ae("auto-semplice",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float painted;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
      #ifdef USE_INSTANCING_COLOR
        vColor.xyz=color*color*mix(vec3(1.),instanceColor,painted);
      #endif`)}});Ae("stralli",(e,t)=>{e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a*=min(.6,75./distance(cameraPosition,vec3(${t.map(a=>a.toFixed(2))})));`)},e.customProgramCacheKey=()=>"stralli-"+t});const pe=new URLSearchParams(location.search),Ni=location.pathname;window.addEventListener("popstate",()=>{location.pathname!==Ni&&location.reload()});const De=new jo,ea=50;let So=0;function ut(e){const t=So=Math.max(So,Math.round(e));W("loading-progress").value=t,W("loading-percent").textContent=t+"%"}De.onProgress=(e,t,o)=>ut(ea*t/o);function Ut(e,t){return ut(e),W("loading-phase").textContent=t,new Promise(o=>requestAnimationFrame(()=>setTimeout(o,0)))}function Gi(e){return ut(e),No()}async function Hi(e,t){De.itemStart(e);try{const o=await fetch("./"+e);if(!o.ok)throw new Error("Dati mancanti · "+e);return await t(o)}finally{De.itemEnd(e)}}function Co(e,t=!1){return Jt("./data/"+e+".webp",De,t)}async function Ki(){const e=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=e||innerWidth<700,o=W("rotate"),a=matchMedia("(orientation:portrait)");let n=0,s=!0,r=()=>{};function f(){const E=e&&a.matches;E&&!o.open?(r(),o.showModal()):!E&&o.open&&o.close(),n=0}o.addEventListener("cancel",E=>E.preventDefault()),a.addEventListener("change",f),window.addEventListener("resize",f),f();const l=new qa({canvas:W("view"),alpha:!1,powerPreference:"high-performance"});l.shadowMap.enabled=!0,l.shadowMap.autoUpdate=!1,l.shadowMap.type=_a;const c=new Ia,i=new Ro(59,1,.4,13500),d=pe.has("scala")?ee(Number(pe.get("scala"))||1,.3,1):void 0,p=d===void 0&&t&&(!pe.has("check")||pe.has("dinamica"))?qi():null;let h=d??1;const u=()=>h*Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)));function y(){l.setPixelRatio(u()),l.setSize(innerWidth,innerHeight,!1),i.aspect=innerWidth/innerHeight,i.fov=ee(59/Math.min(1,i.aspect)**.35,59,80),i.updateProjectionMatrix()}window.addEventListener("resize",y),y();const z=l.domElement;z.addEventListener("webglcontextlost",()=>ta("Grafica sospesa. Ricarica la scena per riprendere il volo.")),z.addEventListener("webglcontextrestored",()=>location.reload()),Kn();const M=ue("secondi");M.value=0;const b=ri(l,i,t,M),m=go(l,De,t),v=["city","corso","collegamento","nord","est","valley"],w=Promise.all([...v.map(E=>m.load(E)),m.load("sky",!1)]);w.catch(()=>{});const S="citta/",L=new URL("./"+S,location.href).href,g=en(L),F=async(E,G)=>{De.itemStart(E);try{return await G(E)}finally{De.itemEnd(E)}},D=await Hi(S+(t?Oa:Wa),E=>E.json()),{files:P}=D,R=!t&&D.pages?.length?Ao(()=>import("./pagine-Dy6TPSn8.js"),__vite__mapDeps([2,1,3,4,5,6,7,8]),import.meta.url).catch(E=>{console.warn("Uso le anteprime per i dettagli locali",E)}):void 0,Y=F(D.blocks[0].file,E=>g.read(E));Y.catch(()=>{});let T=()=>{};const I=new Promise(E=>{T=E}).then(()=>fetch(L+P.mappa)).then(E=>E.blob()).then(E=>createImageBitmap(E)),[X,C,q,H,j]=await Promise.all([Co("branches"),on(D.textures,E=>Co(E,t&&E==="asphalt"),E=>Jt(L+E,De)),F(P.collisioni,g.plain),F(P.piante,g.read),F(P.strade,g.read)]);await Ut(ea,"Preparazione del terreno…"),X.wrapS=X.wrapT=kt;const k=await w,U=k.pop();m.dispose();const B=new Map(v.map((E,G)=>[E,k[G]]));for(const[E,G]of B)G.colorSpace=nt,G.anisotropy=4,ue(E).value=G;U.colorSpace=nt,U.wrapS=kt,await xo(l,[X,...C.filter(E=>E!==null),...B.values(),U]);const V=ue("ovest"),$=ue("ovest-opacita");V.value=B.get("valley"),$.value=0;let _,A;function N(E,G){const ne=Math.max(0,Math.abs(E-gt.x)-gt.width/2),Se=Math.max(0,Math.abs(G-gt.z)-gt.depth/2);if(A||Math.hypot(ne,Se)<=950)return A??=(()=>{const ce=go(l,new jo,t);return ce.load("ovest").finally(ce.dispose)})().then(async ce=>(ce.colorSpace=nt,ce.anisotropy=4,await xo(l,[ce]),V.value=ce,_=performance.now(),!0)).catch(ce=>(console.error("Impossibile caricare l’ortofoto ovest",ce),!1))}ji({offsets:Float32Array.from(j.streams["long:4"]),segments:j.streams["float:32"]});const Q=an(D,C,E=>B.get(E),D.textures),{hour:x,day:K}=Zn(pe),{sky:Z,light:te,setTime:O,lit:le}=oi(c,t,U,x,K);c.add(...sn(D)),Wi(c,H.streams["float:40"],t,X),await Ut(60,"Preparazione degli edifici…");const he=Bn(q),J=new mi(he.floor,[],je);Object.assign(J.airspace,he);const ie=new cn(c,D,Q,g.read,t?{ask:150,drop:350}:{ask:300,drop:600});R?.then(E=>{E&&(ie.pages=new E.Pages(D,Q,E.pageSource(l,L),G=>l.initTexture(G)))}),await ie.open(Y);const be=b.compile(ln(D,Q),c);function ge(E,G="centro"){J.reset(E,G),l.shadowMap.needsUpdate=!0,n=0}const fe=Ai(J,i,gi(I),ge,x,O),me=pe.get("view")?.split(",").map(Number),ze=Number(pe.get("t")),ve=pe.get("luogo"),Me=ve==="piazza-bilotti"?Ue.find(E=>E.name==="Piazza Bilotti"):[...We,...Ne,...Ge].find(E=>E.id===ve),ae=pe.has("corso")?"corso":"centro",se=pe.has("piedi");if(se&&(pe.has("tour")||!me&&!Me&&ae==="centro")){const E=ht.find(G=>G.id===pe.get("piedi"))??ht[0];J.land(pt(E.at)),pe.has("tour")&&J.walker&&(J.walker.guided=E.at)}else if(pe.has("tour"))ge(0,ae),J.elapsed=0;else if(me?.length===5&&me.every(Number.isFinite)){const[E,G,ne,Se,ce]=me,[et,qt]=ui(je,E,ne);ge({x:et,y:ee(G,180,550),z:qt,heading:Se,pitch:ee(ce,-90,90)}),se&&J.land()&&(J.pose.pitch=ee(ce,-88,75))}else Me?(ge(Me.pose),se&&J.land(Me.walk)):se&&ae==="corso"?(ge(0,"corso"),J.land(Ue[0].walk)):Number.isFinite(ze)&&ge(ee(ze,0,Le),ae);async function Fe(E,G){ge(E,G),await ke()}async function ke(E,G){const{x:ne,y:Se,z:ce}=J.pose;te(ne,ce,l.shadowMap,performance.now(),ie),ie.update(new re(ne,Se,ce)),await ie.settled(E,G),l.shadowMap.needsUpdate=!0}pe.has("check")&&Object.assign(window,{sim:{flight:J,renderer:l,scene:c,camera:i,blocks:ie,downloaded:()=>g.total.bytes,visit:Fe,settle:ke,walkAt:pt,setTime:O,resolution:()=>({scale:h,level:p?.level}),waitForWest:()=>N(J.pose.x,J.pose.z)??Promise.resolve(!1),westOpacity:()=>$.value}}),r=fe.input.clear,await ke(pe.has("check")?void 0:120,E=>ut(62+30*E)),await Ut(94,"Preparazione della vista…"),await be,await Gi(98),document.addEventListener("visibilitychange",()=>{fe.input.clear(),n=0});let Ee=J.walker,Be=-1/0,Je=!1;l.setAnimationLoop(E=>{const G=n?(E-n)*.001:0;if(n=E,o.open||fe.paused()||document.hidden){n=0;return}if(p){G===0&&p.interrupt();const oo=G>0?p.frame(G*1e3):p.scale;oo!==h&&(h=oo,y())}G>0&&J.step(J.elapsed===null?Math.min(G,.1):G,fe.input.read());const ne=J.walker?.12:.4;i.near!==ne&&(i.near=ne,i.updateProjectionMatrix());const{x:Se,y:ce,z:et,heading:qt,pitch:oa}=J.pose;N(Se,et),_!==void 0&&($.value=ee((E-_)/420,0,1),$.value===1&&(_=void 0));const aa=J.walker&&J.walker===Ee&&G>0;i.position.set(Se,aa?ce+(i.position.y-ce)*Math.exp(-G*17):ce,et),Ee=J.walker,i.rotation.set(oa*ye,-qt*ye,0,"YXZ"),Z.position.copy(i.position),te(Se,et,l.shadowMap,E,ie),E-Be>120&&(ie.update(i.position),Be=E,ie.failures>=12&&!Je&&fe.say("I dettagli della città non arrivano · Controlla la rete o ricarica la pagina",9e3),Je=ie.failures>=12),ie.stale(E,J.speed<1)&&(l.shadowMap.needsUpdate=!0),s||ie.pages?.frame(),M.value+=Math.min(.1,G),b(c,ie,le),s&&(s=!1,ut(100),W("loading").hidden=!l.getContext().isContextLost(),W("hud").hidden=pe.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),T(),n=0),fe.update(E,G)})}function ta(e){const t=W("loading");if(t.hidden=!1,W("loading-meter").hidden=!0,W("loading-phase").textContent=e,!t.querySelector("button")){const o=document.createElement("button");o.className="primary",o.textContent="Riprova",o.onclick=()=>location.reload(),t.appendChild(o);const a=document.createElement("a");a.href="./index.html?sito",a.textContent="Torna al sito",t.appendChild(a)}}Ki().catch(e=>{console.error(e),ta("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});export{Nn as t,Wn as w};
