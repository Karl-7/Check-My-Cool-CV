// The 3D stage: a Blender-built figure in a long coat, his palm over the ring archive at the exact centre of the screen.
{
const {abs,hypot,atan2,max,min,PI,floor,sin,cos}=Math;
const cvs=document.getElementById('gl'),D=window.FIG,T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),hex=h=>new T.Color(h);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ren;try{ren=new T.WebGLRenderer({canvas:cvs,alpha:true,antialias:true})}catch{}
if(ren){
ren.outputColorSpace=T.LinearSRGBColorSpace;T.ColorManagement.enabled=false;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,20);
const U={uTime:{value:0},uRev:{value:1.3},uCode:{value:0},uWind:{value:still?0:1},uSq:{value:1},uEye:{value:new T.Vector3()},uLit:{value:9},uGl:{value:0},uBand:{value:9},uDb:{value:new T.Vector3(0,-9,0)},uDbI:{value:0},uRim:{value:0},uAS:{value:V(.081,.478,.101)},uAE:{value:V(.168,.353,.284)},uAE2:{value:V(.168,.353,.284)},uAU:{value:new T.Matrix3()},uAF:{value:new T.Matrix3()}};
const JW=V(.080,.368,.514);
/* ---- figure ---- */
const dec=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const geo=k=>{const m=D[k],g=new T.BufferGeometry(),q=dec(m.p,Uint16Array),p=new Float32Array(q.length);for(let i=0;i<q.length;i++)p[i]=m.mn[i%3]+q[i]/65535*(m.mx[i%3]-m.mn[i%3]);
  g.setAttribute('position',new T.BufferAttribute(p,3));
  if(m.k)g.setAttribute('kd',new T.BufferAttribute(dec(m.k,Uint16Array),3,true));if(m.u)g.setAttribute('hu',new T.BufferAttribute(dec(m.u,Uint8Array),1,true));
  if(m.si){g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(dec(m.si,Uint8Array)),4));g.setAttribute('skinWeight',new T.BufferAttribute(dec(m.sw,Uint8Array),4,true))}
  g.setIndex(new T.BufferAttribute(dec(m.i,Uint16Array),1));return g};
/* the figure was lit and rendered in Blender; its picture is thrown back onto the live model from the same camera */
const VS=`varying vec3 vN;
#ifdef HU
attribute float hu;
#endif
#ifdef ARM
attribute vec2 aw;uniform vec3 uAS,uAE,uAE2;uniform mat3 uAU,uAF;
#endif
#ifdef KD
attribute vec3 kd;
#endif
varying vec3 vK;varying vec4 vP;
uniform float uTime,uWind,uSq,uHd;uniform int uK;uniform vec3 uHp,uCp,uCr,uCu,uCf;uniform vec4 uCs;varying vec3 vR,vW;varying float vU;
#include <common>
#include <skinning_pars_vertex>
void main(){vR=position;bool sq=(uK==10||uK==3)&&position.x<-.20;vU=0.;vK=vec3(0.);
vec3 rp=uHd>.5?uHp+(position-uHp)*1.05:position,q=rp-uCp;float d=dot(q,uCf);vP=vec4(dot(q,uCr)*uCs.x*.5+(.5-uCs.y)*d,dot(q,uCu)*uCs.x*.5+(.5-uCs.z)*d,0.,d);
#ifdef KD
vK=vec3(kd.x*1.4-.1,kd.y*1.4-.7,kd.z*5.);
#endif
#ifdef HU
vU=hu;
#endif
vec3 transformed=position;vN=mat3(modelMatrix)*normal;
#include <skinbase_vertex>
#include <skinning_vertex>
#ifdef ARM
vec3 aq=transformed;transformed=mix(aq,uAS+uAU*(aq-uAS),aw.x);transformed=mix(transformed,uAE2+uAF*(aq-uAE),aw.y);
#endif
if(uK==1||uK==7||uK==10){float a=smoothstep(.20,-.30,position.y);a*=a;if(uK==10)a*=1.25;float ph=uTime*1.7+position.y*8.+atan(position.x,position.z)*2.;transformed.x+=a*uWind*(.018*sin(ph)-.012*sin(uTime*.7));transformed.z+=a*uWind*.014*cos(ph*.9+1.);
 float cl=smoothstep(.58,.63,position.y);transformed.x+=cl*uWind*.0016*sin(uTime*2.3+position.x*20.);}
if(uK==4){float a=vU*vU;float ph=uTime*2.1+position.x*22.+position.y*9.;transformed+=vec3(-.0036*(1.+sin(ph)),.0012*sin(ph*1.3),.0014*cos(ph))*a*uWind;}
if(sq){transformed.x=-.20+(transformed.x+.20)*uSq;transformed.z-=.05*(1.-uSq);}vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;varying vec3 vR,vW,vK;varying vec4 vP;varying float vU;uniform float uTime,uRev,uCode,uLit,uGl,uBand;uniform vec3 uEye,uDb;uniform float uDbI,uRim;varying vec3 vN;uniform vec4 uBx;uniform int uK;uniform sampler2D uAtlas,uMap;
float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){
 float hy=(vW.y+.75)/1.5,edge=uRev*1.35-hy-h3(floor(vW*70.))*.32;if(edge<0.)discard;
 float ds=0.;if(uK==10){vec2 g=vR.xy*46.,ci=floor(g);float h=h3(vec3(ci,7.)),e=vK.y+.6-.006,p=pow(clamp(1.-e/(.035+.17*smoothstep(.42,-.25,vR.y)),0.,1.),1.15)*smoothstep(.40,.16,vR.y)*1.12;p+=.05*sin(uTime*.8+h*40.)*step(.03,p);
  if(h<p)discard;vec2 q=abs(fract(g)-.5);ds=smoothstep(.02,.35,p)*smoothstep(.42,.48,max(q.x,q.y));}
 vec2 u=vP.xy/vP.w;u=(u-uBx.xz)/(uBx.yw-uBx.xz);
 vec3 c=texture2D(uMap,u).rgb;float a=1.;if(uK!=0&&uK!=4){float mx=max(c.r,max(c.g,c.b));vec3 w=c.bgr;w=mix(w,vec3(dot(c,vec3(.33)))*vec3(1.08,1.,.92),.72*(1.-smoothstep(.16,.45,mx)));c=w;}if(uK==0)c*=vec3(1.04,.95,.85);   // every light on him burns gold, the cloth itself is plain black
 if(uK==7)c+=vec3(.42,.22,.07)*pow(.5+.5*sin(vR.y*9.+uTime*1.9),10.)*.8;
 if(uK==8)c=mix(c,vec3(1.,.90,.72),.35+.30*sin(uTime*2.4+vR.x*30.));
 c+=vec3(.22,.13,.05)*ds;
 vec2 gu=vec2(vW.x*48.,vW.y*38.),id=floor(gu);float ph=fract(h3(vec3(id.x,9.,2.))+uTime*(.3+.4*h3(vec3(id.x,3.,1.)))+id.y/22.),ch=floor(h3(vec3(id,floor(uTime*4.)))*16.);vec2 fu=gu-id;
 c=mix(c,vec3(1.,.75,.40),texture2D(uAtlas,vec2((ch+fu.x)/16.,fu.y)).r*pow(1.-ph,3.)*uCode);
 c=mix(c,vec3(1.,.86,.6),1.-smoothstep(.0,.05,edge));
 float rh=uK==1||uK==7?smoothstep(-.215,-.255,vR.x)*smoothstep(.02,.06,vR.y):0.;a*=uK==0?1.:mix(smoothstep(uK==10?.02:.03,uK==10?.24:.17,vR.y),1.,rh);if(a<.01)discard;
 {vec3 q=vW-uDb;q.y*=.8;float e=dot(q,q),lm=dot(c,vec3(.3,.6,.1));c+=vec3(1.,.50,.15)*(uK==0?lm*.9*exp(-e*90.):(lm*2.2+.008)*exp(-e*26.))*min(uDbI,1.6);if(uK!=0)c*=1.-.93*min(1.,uDbI*1.4)*smoothstep(.150,.105,abs(vW.x-uDb.x))*smoothstep(.045,-.015,vW.y-uDb.y);}   // behind the database the coat steps back, so the two never read as one
{float nl=length(vN);if(nl>.1&&uK!=6){vec3 N=vN/nl,E=normalize(cameraPosition-vW);float f=pow(1.-abs(dot(N,E)),3.2),sd=.35+.65*smoothstep(.10,-.25,vW.x)+.25*smoothstep(.05,.3,vW.x);c+=vec3(1.,.50,.17)*f*sd*uRim*exp(-pow((vW.y-.30)*2.4,2.))*(uK==4?.07:uK==0?.22:.62);}}if(uK==0)c*=1.+.75*smoothstep(.28,.42,vR.y)*uRim;   // the disc behind him rims his outline in gold
 // the database lights the hand above it and the folds beside it
 // entrance: the glasses light up first, their glow falls on the face, then the light spreads outward
 if(uLit<8.){float d=distance(vW,uEye),m=1.-smoothstep(uLit*.45,uLit,d),l=max(max(c.r,c.g),c.b);bool gl=uK==5||uK==6||uK==8;vec3 g=c*m+(gl?0.:1.)*c*vec3(.98,.96,.94)*uGl*exp(-d*d*150.)*(1.-.8*smoothstep(.0,.05,vW.y-uEye.y));
  if(!gl)g*=mix(smoothstep(.013,.027,distance(vW.xy,uEye.xy+vec2(0.,.010))),1.,uBand);if(gl)g=mix(vec3(uK==8?.02:min(l,.5)*.16),c,uBand)*m;c=g;}
 gl_FragColor=vec4(c,a);}`;
const at=document.createElement('canvas');at.width=512;at.height=32;{const g=at.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,32);g.fillStyle='#fff';g.font='bold 27px monospace';g.textAlign='center';[...'アウカキサシツテ01234579'].forEach((c,i)=>g.fillText(c,i*32+16,26))}
const atlas=new T.CanvasTexture(at),OFF=(()=>{const w=D.rig.wrist,f=D.rig.fj[6],px=(w[0]+f[0]*2)/3,py=(w[1]+f[1]*2)/3,pz=(w[2]+f[2]*2)/3;return V(-px*.93,-(py-.040),-pz+.045)})();
const fig=new T.Group(),headG=new T.Group(),skR=new T.Group();fig.position.copy(OFF);scene.add(fig,skR);const hp=V(...D.rig.head);headG.position.copy(hp);headG.scale.setScalar(1.05);fig.add(headG);
let texN=0;const tex=f=>{const t=new T.TextureLoader().load(f,()=>{texN++;if(still&&window.STAGE)STAGE.frame(1)},undefined,()=>texN++);t.anisotropy=8;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;return t},MAPS={handL:tex('hand-left.webp'),handR:tex('hand-right.webp')},SHR={gem:'metal',buckle:'metal',ring:'inner',belt:'inner',cap:'hair'},mapOf=k=>SHR[k]||k;for(const k of['coat','pauld','metal','inner','cape','glow','head','hair','frame','visor','band'])MAPS[k]=tex(`t-${k}.webp`);   // every piece has a picture of its own, so nothing prints itself on its neighbour
const CM=D.cam,CO=V(...CM.off),CP=V(0,.07,CM.d).sub(CO),CFw=V(0,0,0).sub(CO).sub(CP).normalize(),CR=CFw.clone().cross(V(0,1,0)).normalize(),CU2=CR.clone().cross(CFw);
Object.assign(U,{uHp:{value:hp},uCp:{value:CP},uCr:{value:CR},uCu:{value:CU2},uCf:{value:CFw},uCs:{value:new T.Vector4(CM.d/CM.h,CM.sx,CM.sy,0)},});
// how much each point of the sleeve follows the upper arm and the forearm
const ARMP={coat:1,glow:1,gem:1},sst=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},arms=g=>{const p=g.attributes.position,n=p.count,A=new Float32Array(n*2),S=U.uAS.value,E=U.uAE.value,u=E.clone().sub(S),f=JW.clone().sub(E),q=V(0,0,0),c=V(0,0,0),lu=u.lengthSq(),lf=f.lengthSq();
 for(let i=0;i<n;i++){q.fromBufferAttribute(p,i);const tu=c.copy(q).sub(S).dot(u)/lu,tf=c.copy(q).sub(E).dot(f)/lf,du=c.copy(S).addScaledVector(u,min(1,max(0,tu))).distanceTo(q),df=c.copy(E).addScaledVector(f,min(1.3,max(0,tf))).distanceTo(q),m=max(1-sst(.080,.105,du),1-sst(.10,.14,df),q.z>.31?1:0);A[i*2]=m*max(sst(.12,.60,tu),sst(-.1,.1,tf)*(q.z>.24?1:0));A[i*2+1]=(q.z>.31?1:1-sst(.10,.14,df))*sst(-.16,.20,tf)}
 g.setAttribute('aw',new T.BufferAttribute(A,2))};
const parts=[];const mk=(k,uK,par,o={})=>{const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,side:o.side??T.FrontSide,polygonOffset:uK===7||uK===8,polygonOffsetFactor:-6,polygonOffsetUnits:-600,defines:{...(ARMP[k]&&{ARM:1}),...(D[k].u&&{HU:1}),...(D[k].k&&{KD:1})},uniforms:{...U,uK:{value:uK},uAtlas:{value:atlas},uHd:{value:par===headG?1:0},uBx:{value:new T.Vector4(...CM.box[mapOf(k,par)])},uMap:{value:MAPS[mapOf(k,par)]}}});
  const g=geo(k);if(ARMP[k])arms(g);let e;if(o.sk){e=new T.SkinnedMesh(g,m);e.bind(o.sk,new T.Matrix4());e.bindMode='detached'}else{e=new T.Mesh(g,m);if(par===headG)e.position.copy(hp).negate()}if(!o.sk)g.computeVertexNormals();else g.setAttribute('normal',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3));e.frustumCulled=false;e.renderOrder=o.r??1;par.add(e);parts.push([e,k]);return e};
mk('head',0,headG);mk('cap',4,headG);mk('hair',4,headG);mk('frame',5,headG,{r:2});mk('visor',6,headG,{r:2});mk('band',8,headG,{r:2});
mk('cape',10,fig,{side:T.DoubleSide,r:0});mk('pauld',9,fig,{side:T.DoubleSide,r:3});mk('gem',3,fig,{side:T.DoubleSide,r:4});mk('inner',2,fig);mk('ring',2,fig);mk('belt',13,fig);mk('buckle',3,fig);mk('handR',0,fig);mk('coat',1,fig,{r:3,side:T.DoubleSide});mk('glow',7,fig,{r:4});
/* left hand: MakeHuman finger weights on fifteen joints */
const handG=new T.Group(),wr=new T.Bone(),wp=V(...D.rig.wrist),fb=[],fing=[];scene.add(handG);handG.add(wr);
D.rig.tips.forEach((t,i)=>{const js=[0,1,2].map(k=>V(...D.rig.fj[i*3+k])),bs=[];let par=wr,prev=wp;js.forEach(p=>{const b=new T.Bone();b.position.copy(p).sub(prev);par.add(b);par=b;prev=p;bs.push(b);fb.push(b)});const tip=new T.Object3D();tip.position.set(...t).sub(prev);par.add(tip);fing.push({bs,tip,dir:V(...t).sub(js[0]).normalize(),c:0})});
const across=V(...D.rig.fj[3]).sub(V(...D.rig.fj[12])).normalize();for(const g of fing){g.ax=across.clone().addScaledVector(g.dir,-across.dot(g.dir)).normalize();if(g.ax.clone().cross(g.dir).y>0)g.ax.negate()}
handG.position.copy(wp);handG.updateMatrixWorld(true);const skH=new T.Skeleton([wr,...fb]);mk('handL',0,skR,{sk:skH});
const CV_=`attribute vec4 iA,iB;attribute vec3 iR;varying vec3 vN;varying float vA,vL,vK,vS;uniform float uT,uTime,uSize,uIc,uHov,uIdle,uEnd,uRibK;uniform vec3 uRib;uniform vec3 uCtr;
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t);vec3 k=a*(1.-c);return mat3(c+k.x*a.x,k.x*a.y+s*a.z,k.x*a.z-s*a.y,k.y*a.x-s*a.z,c+k.y*a.y,k.y*a.z+s*a.x,k.z*a.x+s*a.y,k.z*a.y-s*a.x,c+k.z*a.z);}
vec3 orb(vec3 p,vec3 r){vec3 ax=normalize(vec3(r.x-.5,1.1,r.z-.5));float sp=(.16+.34*r.y)*(r.z>.82?-1.:1.);p=rot(ax,uTime*sp)*p;
 float w=sin(p.y*26.+uTime*1.6+p.x*14.)*sin(p.z*21.-uTime*1.1);float fl=pow(max(0.,sin(uTime*.6+r.x*60.)),22.);return p*(1.+.045*w+.028*sin(uTime*1.25)+fl*.34*step(r.y,.3));}
void main(){float ord=clamp(iR.x*.3+(iB.y-uCtr.y+uRib.y)/(2.*uRib.y)*.7,0.,1.);
 float t=clamp((uT*1.8-ord*.8),0.,1.),e=t*t*(3.-2.*t),k=sin(3.14159*t);
 float lay=floor(iB.w),acc=fract(iB.w)*2.;vec3 A=iA.xyz,B=iB.xyz;if(iA.w>15.5)A=orb(A,iR);if(iB.w>15.5)B=orb(B,iR);float oA=step(15.5,iA.w),oB=step(15.5,iB.w);
 float hv=(1.-step(.5,abs(lay-uHov)))*step(.999,uT);
 vec3 p=mix(A,B,e);float an=t*6.6+ord*7.+iR.y*.9;
 vec3 rb=uCtr+vec3(cos(an)*(.88+.12*sin(ord*6.+t*2.)),(ord-.5)*1.3+.28*sin(an*2.),sin(an))*uRib+(iR-.5)*uRib*.15;
 p=mix(p,rb,pow(k,.65)*.94*uRibK);
 float fl=pow(max(0.,sin(uTime*.9+iR.x*50.)),26.)*uIdle*step(iR.z,.12);p+=normalize(B-uCtr+.001)*fl*.05;
 float sc=uSize*mix(iA.w<7.5?uIc:1.,iB.w<7.5?uIc:1.,e)*mix(mix(1.,.38+.58*iR.x,oA),mix(1.,.38+.58*iR.x,oB),e)*mix(step(0.,iA.w),step(0.,iB.w),smoothstep(.35,.65,t))*mix(1.,.55+iR.z*1.3,k)*(1.-uEnd*smoothstep(.9,1.,t));
 mat3 R=rot(normalize(iR-.5+.001),(k+fl*.4)*7.*(iR.y+.4)+mix(oA,oB,e)*(iR.x*6.+uTime*(.3+iR.y)));
 vN=normalize(mat3(modelMatrix)*(R*normal));vA=max(acc,step(.93,iR.z)*k);vL=hv;vK=k;vS=iR.y;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p+R*position*sc,1.);}`;
const CF=`precision highp float;varying vec3 vN;varying float vA,vL,vK,vS;uniform float uTime,uAl;uniform vec3 uC1,uC2,uC3;
void main(){vec3 n=normalize(vN);float top=smoothstep(.4,.7,n.y),f=smoothstep(.1,.5,n.z);vec3 c=mix(mix(uC3,uC2,f),uC1,top);float a=mix(.16,.32,f)+top*.12;
 c=mix(c,vec3(.55,.90,1.),vA);a=mix(a,.80,vA);c=mix(c,vec3(.62,.93,1.),vL*.6);a=mix(a,.85,vL*.7);a=mix(a,.62,vK*.7);gl_FragColor=vec4(c,a*uAl);}`;
const box=new T.BoxGeometry(1,1,1);
function voxels(n,size,rib,ctr,cols){const g=new T.InstancedBufferGeometry();g.index=box.index;g.attributes.position=box.attributes.position;g.attributes.normal=box.attributes.normal;g.instanceCount=n;
  const R=new Float32Array(n*3).map(()=>Math.random()),A=new Float32Array(n*4),B=new Float32Array(n*4);
  const a=new T.InstancedBufferAttribute(A,4),b=new T.InstancedBufferAttribute(B,4);g.setAttribute('iA',a);g.setAttribute('iB',b);g.setAttribute('iR',new T.InstancedBufferAttribute(R,3));
  const m=new T.ShaderMaterial({transparent:true,vertexShader:CV_,fragmentShader:CF,uniforms:{uTime:U.uTime,uT:{value:1},uSize:{value:size},uIc:{value:.84},uHov:{value:-9},uIdle:{value:0},uRibK:{value:1},uEnd:{value:0},uRib:{value:rib},uCtr:{value:ctr},uAl:{value:1},uC1:{value:hex(cols[0])},uC2:{value:hex(cols[1])},uC3:{value:hex(cols[2])}}});
  const o=new T.Mesh(g,m);o.frustumCulled=false;return{o,A,B,a,b,u:m.uniforms,n,set(s){A.set(B);B.set(s);a.needsUpdate=b.needsUpdate=true}}}
const VX=.0155,NC=4200;
const core=voxels(NC,VX*.93,V(.25,.24,.25),V(0,0,0),['#5fc3f5','#2f86c9','#15497c']);const coreG=new T.Group();coreG.add(core.o);scene.add(coreG);core.u.uIdle.value=0;
// shapes: list lattice cells inside a test, keep the shell, resample to NC
const gap=.115;
function lattice(lo,hi,f){const c=[],S=VX,has=(x,y,z)=>f(x,y,z);for(let x=lo[0];x<=hi[0];x+=S)for(let y=lo[1];y<=hi[1];y+=S)for(let z=lo[2];z<=hi[2];z+=S){const r=has(x,y,z);if(!r)continue;
   if(has(x+S,y,z)&&has(x-S,y,z)&&has(x,y+S,z)&&has(x,y-S,z)&&has(x,y,z+S)&&has(x,y,z-S))continue;c.push([x,y,z,8+(r===2?.5:0)])}return c}
function fit(c){const o=new Float32Array(NC*4);for(let i=c.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[c[i],c[j]]=[c[j],c[i]]}if(c.length>NC)console.warn('shape trimmed',c.length);for(let i=0;i<NC;i++){o.set(c[i%c.length],i*4);if(i>=c.length)o[i*4+3]=-1};return o}
 
// four icons, one per corner: experience, awards and projects, education, contact
const ICON=[`     #####     
     #   #     
###############
#+++++++++++++#
#+++++++++++++#
#+++++###+++++#
#######+#######
#+++++###+++++#
#+++++++++++++#
#+++++++++++++#
###############`,`  ###########  
  #+++++++++#  
####+++++++####
# #+++++++++# #
# #+++++++++# #
 ##+++++++++## 
   #+++++++#   
    #+++++#    
     #####     
       #       
      ###      
    #######    `,`       #       
     ##+##     
   ##+++++##   
 ##+++++++++## 
#+++++++++++++#
 ##+++++++++## 
   ##+++++## # 
   #+##+##+# # 
   #+++#+++# # 
   ##+++++## # 
     #####   # 
            ###`,`###############
##+++++++++++##
#+#+++++++++#+#
#++##+++++##++#
#++++##+##++++#
#+++++###+++++#
#++++#+++#++++#
#++##+++++##++#
#+#+++++++++#+#
###############`].map(s=>s.split('\n'));
const QP=[0,1,2,3].map(()=>V(0,0,0));
const SHAPE={
 // the cubes wait unseen inside the database until something is opened
 db(){const c=[],S=VX*core.u.uIc.value;ICON.forEach((m,k)=>m.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!==' ')for(let d=0;d<2;d++)c.push([QP[k].x+(i-(r.length-1)/2)*S,QP[k].y+((m.length-1)/2-j)*S,QP[k].z-d*S,k+(ch==='#'?.5:0)])})));return c},
 orb(){const c=[];for(let i=0;i<NC;i++){const a=Math.random()*6.283,r=.13*Math.sqrt(Math.random());c.push([cos(a)*r,(Math.random()-.5)*.28,sin(a)*r,-1])}return c},
 projects:()=>lattice([-.25,-.27,-.2],[.25,.27,.2],(x,y,z)=>{const r=hypot(x,z);if(y<-.2)return max(abs(x),abs(z))<.115?(abs(y+.225)<.01?2:1):0;if(y<-.165)return r<.075;if(y<-.03)return r<.026+.05*max(0,(y+.09)/.06)**2;
   const R=.07+.085*Math.sqrt(max(0,min(1,(y+.04)/.2)));if(y<.23&&r<R&&(y<-.01||r>R-.03))return y>.2||(z>0&&hypot(x,y-.09)<.045&&r>R-.02)?2:1;
   const h=hypot(abs(x)-.15,(y-.1)*.95);return abs(z)<.018&&abs(x)>.13&&h>.056&&h<.082?1:0}),
 work:()=>lattice([-.25,-.2,-.09],[.25,.22,.09],(x,y,z)=>{if(abs(x)<.215&&y>-.19&&y<.105&&abs(z)<.07){if(abs(x)<.03&&abs(y+.02)<.03&&z>.045)return 2;return abs(y+.02)<.009||abs(x)>.2||y>.09||y<-.175?2:1}return y>=.105&&y<.18&&abs(z)<.02&&abs(x)<.09&&(y>.155||abs(x)>.065)?2:0}),
 edu:()=>lattice([-.27,-.2,-.27],[.27,.16,.27],(x,y,z)=>{if(abs(y-.08)<.013&&abs(x)+abs(z)<.265)return abs(x)+abs(z)>.24?2:1;if(y<.07&&y>-.1){const r=hypot(x,z);return r<.125&&r>.09?(y<-.075?2:1):0}if(abs(z-.02)<.012&&abs(x-.2)<.012&&y<.08&&y>-.09)return 2;if(hypot(x-.2,z-.02)<.026&&y<=-.09&&y>-.16)return 2;return hypot(x,z)<.02&&y>.08&&y<.12?2:0}),
 contact:()=>lattice([-.25,-.17,-.04],[.25,.17,.05],(x,y,z)=>{if(abs(x)>.235||abs(y)>.155||abs(z)>.032)return 0;const d=abs(y-(.15-(.235-abs(x))*.75)),e=abs(y-(-.15+(.235-abs(x))*.75));return z>.012&&(d<.013&&abs(x)<.235||(e<.009&&abs(x)>.115))||abs(x)>.22||abs(y)>.14?2:1})
};
const cache={};const shape=k=>cache[k]??=fit(SHAPE[k]());

/* ---- the orrery in his hand: a small star, and four brass rings that carry the four sections ---- */
const dbG=new T.Group(),plat=[],beads=[],HS=HOLO.state();coreG.add(dbG);let dbK=1;
const DBU={uTime:U.uTime,uAl:{value:1},uCut:{value:9}},ADD={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,side:T.DoubleSide};
const HV=`varying vec3 vL,vN,vW;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`,HH=`precision highp float;varying vec3 vL,vN,vW;uniform float uTime,uAl,uCut,uHit,uOn,uSeed;${HOLO.PN}`,END='gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}';
const om=(g,fs,seed,o)=>{const m=new T.ShaderMaterial({vertexShader:HV,fragmentShader:HH+fs,...o,uniforms:{...DBU,uHit:{value:0},uOn:{value:0},uSeed:{value:seed}}}),q=new T.Mesh(g,m);q.frustumCulled=false;return q};
const starG=new T.Group();dbG.add(starG);
const star=om(new T.SphereGeometry(.043,40,28),`void main(){if(uCut<vW.y)discard;vec3 n=normalize(vL),E=normalize(cameraPosition-vW);float m=abs(dot(normalize(vN),E)),a=pf(n*3.2+vec3(0.,uTime*.10,uTime*.06)),b=pf(n*9.+a*2.5-uTime*.12),k=smoothstep(.25,.75,a*.55+b*.45);vec3 c=mix(vec3(1.,.34,.05),vec3(1.,.72,.30),k);c=mix(c,vec3(1.,.95,.82),smoothstep(.35,1.,m)*(.45+.5*k));c*=(.72+.5*m)*(1.+.5*uHit);gl_FragColor=vec4(min(c,1.),1.);}`,0,{});star.renderOrder=5;starG.add(star);
const corona=new T.Mesh(new T.PlaneGeometry(.62,.62),new T.ShaderMaterial({...ADD,depthTest:false,uniforms:{...DBU,uHit:star.material.uniforms.uHit,uShow:{value:1}},vertexShader:'varying vec2 v;void main(){v=position.xy;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[1].xyz);gl_Position=projectionMatrix*(c+vec4(position.xy*s,0.,0.));}',
 fragmentShader:`precision highp float;varying vec2 v;uniform float uTime,uHit,uShow,uAl;${HOLO.PN}void main(){float r=length(v),d=max(r-.041,0.);vec2 e=v/max(r,1e-4);float s=pf(vec3(e*2.6,uTime*.10+r*5.)),q=pf(vec3(e*6.5,uTime*.16-r*9.));vec3 c=(vec3(1.,.62,.24)*exp(-d*62.)*(.38+.8*s)+vec3(1.,.40,.09)*exp(-d*19.)*.55*(.25+1.1*s*q*2.))*step(.040,r)*(1.+.6*uHit);c+=vec3(1.,.38,.08)*exp(-r*9.)*.10;c*=smoothstep(.31,.20,r)*uShow*uAl;${END}`}));corona.frustumCulled=false;corona.renderOrder=4;starG.add(corona);
// the schools and employers ride the rings as seals: [picture, place on the ring]
const SEAL=[[[0,0],[1,PI*6/7]],[[2,0],[5,PI*8/7]],[[3,0],[6,PI*8/7]],[[4,0]]],SM=tex('seals.webp'),SG=new T.PlaneGeometry(.086,.086);
const RR=[.270,.238,.206,.172],TILT=[[.10,.16],[-.42,-.30],[.62,.34],[-.20,-.86]],TQ=TILT.map(([a,b])=>new T.Quaternion().setFromEuler(new T.Euler(a,0,b))),BR=[.0088,.0118,.0098,.0072],BC=['1.,.72,.38','1.,.72,.38','1.,.72,.38','1.,.72,.38'];
for(let i=0;i<4;i++){const R=RR[i],t=new T.Group(),g=new T.Group();t.quaternion.copy(TQ[i]);dbG.add(t);t.add(g);
 const flat=new T.RingGeometry(R*.925,R,160,1);flat.rotateX(-PI/2);const r=om(flat,`float ln(float d,float w){float p=fwidth(d)*.8+1e-6;return smoothstep(w+p,w-p*.3,abs(d))*min(1.,(w*2.+p*.4)/(p*1.4));}void main(){if(uCut<vW.y)discard;float r=length(vL.xz)/${R.toFixed(4)},a=atan(vL.x,vL.z)/6.28318+.5,n=${[96,72,60,48][i]}.,f=fract(a*n),m=fract(a*n/6.);
  float q=min(f,1.-f),t=ln(q,.05)*step(.955,r)+ln(min(m,1.-m)*6.,.09)*step(.935,r);float k=ln(r-.994,.006)*1.1+ln(r-.931,.003)*.6+t*.65;vec3 c=mix(vec3(.80,.40,.12),vec3(1.,.80,.48),.35+.4*uOn+.3*uHit)*k*(.85+1.1*uHit+.7*uOn)+vec3(1.,.45,.12)*(.05+.30*uHit+.20*uOn);c*=uAl;`+END,i+1,ADD);r.renderOrder=6;g.add(r);
 for(const[n,a]of SEAL[i]){const b=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,uniforms:{...DBU,uM:{value:SM},uN:{value:n},uP:{value:V(Math.cos(a)*R*.963,0,Math.sin(a)*R*.963)},uHit:r.material.uniforms.uHit,uOn:r.material.uniforms.uOn},vertexShader:'uniform vec3 uP;varying vec2 v;varying float y,d;void main(){v=uv;vec4 c=modelMatrix*vec4(0.,0.,0.,1.);y=c.y;float s=length(modelMatrix[1].xyz);vec4 e=viewMatrix*c;d=clamp((e.z-(viewMatrix*modelMatrix*vec4(-uP,1.)).z)/(length(uP)*s),-1.,1.);gl_Position=projectionMatrix*(e+vec4(position.xy*s*exp(d*.52),0.,0.));}',
  fragmentShader:'precision highp float;varying vec2 v;varying float y,d;uniform sampler2D uM;uniform float uN,uCut,uHit,uOn;void main(){if(uCut<y)discard;vec4 c=texture2D(uM,vec2((uN+v.x)/7.,v.y));if(c.a<.3)discard;gl_FragColor=vec4(c.rgb*(1.+.35*uHit+.25*uOn)*mix(.5,1.,smoothstep(-1.,.35,d)),c.a);}'}));b.position.set(Math.cos(a)*R*.963,0,Math.sin(a)*R*.963);b.frustumCulled=false;b.renderOrder=7;g.add(b);if(!a)beads.push(b)}plat.push(g);g.u=r.material.uniforms}
const NP=60,pp=new Float32Array(NP*3),ps=[...Array(NP)].map(()=>[Math.random()*6.283,.05+.13*Math.sqrt(Math.random()),(Math.random()-.5)*.8,.10+.25*Math.random()]),pgm=new T.BufferGeometry();pgm.setAttribute('position',new T.BufferAttribute(pp,3));
const motes=new T.Points(pgm,new T.PointsMaterial({color:'#ffc275',size:.0024,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));motes.frustumCulled=false;motes.renderOrder=5;dbG.add(motes);
/* entrance: embers rise from below the screen, close into the star and its rings */
const NR=3400,rise3=(()=>{const g=new T.BufferGeometry(),A=new Float32Array(NR*3),R=new Float32Array(NR*4),q=V(0,0,0);for(let i=0;i<NR;i++){if(i%5===0){q.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(.043)}else{const l=i%4,a=Math.random()*2*PI,r=RR[l]*(Math.random()<.6?.995:.93);q.set(cos(a)*r,0,sin(a)*r).applyQuaternion(TQ[l])}
 A.set([q.x,q.y,q.z],i*3);R.set([Math.random(),Math.random(),Math.random(),Math.random()],i*4)}g.setAttribute('position',new T.BufferAttribute(A,3));g.setAttribute('iR',new T.BufferAttribute(R,4));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{uP:{value:0},uY:{value:-.8},uPx:{value:3}},
 vertexShader:`attribute vec4 iR;uniform float uP,uY,uPx;varying float vA,vB;void main(){float d=(position.y+.14)/.28*.50+iR.x*.24,k=clamp((uP*1.30-d)/.52,0.,1.),e=1.-pow(1.-k,2.6);
  float an=(1.-e)*(2.4+2.*iR.y),c=cos(an),s=sin(an),w=1.+(1.-e)*(.5+2.2*iR.z);vec3 q=vec3((position.x*c-position.z*s)*w,mix(uY-.25*iR.w,position.y,e),(position.x*s+position.z*c)*w);
  vA=smoothstep(0.,.06,k)*(1.-smoothstep(.90,1.,k)*smoothstep(.0,.12,uP*1.30-d-.52));vB=e;vec4 mv=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uPx*(.7+1.1*iR.w*iR.w)*(1.35-.45*e);}`,
 fragmentShader:`precision highp float;varying float vA,vB;void main(){vec2 p=abs(gl_PointCoord-.5);float b=1.-smoothstep(.30,.46,length(p));vec3 c=mix(vec3(1.,.36,.06),vec3(1.,.66,.26),vB)*b*vA*(.95-.55*vB);gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}`});
 const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=6;o.visible=false;dbG.add(o);return o})();
const pulse=[2,2,2,2],surge=[0,0,0,0],qp=[0,0,0,0];window.SURGE=(i,k)=>{surge[i]=k};
function ratchet(dt,t,hov,show){for(let i=0;i<4;i++){const on=hov===i?1:0,o=plat[i];HOLO.beat(HS,i,dt,on,still);{const q=HS.c[i]%9;if(q>=8.3&&qp[i]<8.3)pulse[i]=0;qp[i]=q}   // the pulse leaves just before the turn, so it lands as the block starts to move
 surge[i]*=Math.exp(-dt*2.6);o.rotation.y=(i%2?-1:1)*(HS.a[i]+drag(i,dt))*2*PI-t*.13-[0,1,2,4][i]*PI*2/7;o.u.uHit.value=min(1.6,HS.h[i]+surge[i]);o.u.uOn.value=HS.o[i];const s=1+.05*HS.o[i]+.012*HS.h[i]+.07*surge[i];o.scale.set(s,s,s)}{let m=0;for(let i=0;i<4;i++)m=max(m,HS.h[i]*.4+surge[i]);star.material.uniforms.uHit.value=m}star.rotation.y=t*.12;corona.material.uniforms.uShow.value=DBU.uCut.value>8?1:min(1,max(0,(DBU.uCut.value-P.c.y)/.04+.3));
 ps.forEach((q,i)=>{const a=q[0]+t*q[3];pp[i*3]=cos(a)*q[1];pp[i*3+1]=q[2]*q[1]*sin(a+q[0]);pp[i*3+2]=sin(a)*q[1]});pgm.attributes.position.needsUpdate=true;
 dbK+=(show-dbK)*(still?1:min(1,dt*(show?5:9)));dbG.visible=dbK>.02;const k=dbK*dbK*(3-2*dbK);dbG.scale.setScalar(k*1.36);dbG.rotation.set(.16,(1-k)*2.6,0);DBU.uAl.value=min(1,dbK*1.6)*1;motes.material.opacity=.75*DBU.uAl.value}
/* figure cubes for the break-apart effect */
const NB=4600,FC=V(OFF.x,.1,OFF.z),figv=voxels(NB,.0165,V(.42,.40,.36),FC,['#ffc46b','#b8752a','#3a2210']);figv.u.uEnd.value=1;figv.o.visible=false;figv.u.uAl.value=1.5;scene.add(figv.o);
/* cloak cubes: the far edge of the cloak breaks up and drifts off */
const drift=(()=>{const e=parts.find(q=>q[1]==='cape');if(!e||!e[0].geometry.attributes.kd)return null;const p=e[0].geometry.attributes.position,k=e[0].geometry.attributes.kd,c=[];for(let i=0;i<p.count;i++){const d=k.getY(i)*1.4-.7+.6;if(d<.10&&p.getY(i)<.33&&p.getY(i)>-.30)c.push(i)}if(!c.length)return null;
 const N=110,g=new T.InstancedBufferGeometry();g.index=box.index;g.attributes.position=box.attributes.position;g.attributes.normal=box.attributes.normal;g.instanceCount=N;const A=new Float32Array(N*3),R=new Float32Array(N*4);
 for(let i=0;i<N;i++){const j=c[Math.random()*c.length|0];A.set([p.getX(j),p.getY(j),p.getZ(j)],i*3);for(let q=0;q<4;q++)R[i*4+q]=Math.random()}
 g.setAttribute('iP',new T.InstancedBufferAttribute(A,3));g.setAttribute('iR',new T.InstancedBufferAttribute(R,4));
 const m=new T.ShaderMaterial({transparent:true,uniforms:{uTime:U.uTime,uSq:U.uSq,uAl:{value:1},uC1:{value:hex('#ffb45a')},uC2:{value:hex('#a84a14')},uC3:{value:hex('#2a0f05')}},vertexShader:`attribute vec3 iP;attribute vec4 iR;uniform float uTime,uSq;varying vec3 vN;varying float vF;
 void main(){float t=fract(iR.x+uTime*(.028+.035*iR.y)),k=t*t;vec3 p=iP+vec3(-.03*t-.12*k*(.4+iR.z),.05*t+.20*k*iR.w+.012*sin(uTime*.9+iR.x*40.),.06*t*(iR.z-.3));float a=iR.x*6.+t*(3.+4.*iR.y),b=iR.w*6.+t*3.;mat3 X=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
 if(p.x<-.20){p.x=-.20+(p.x+.20)*uSq;p.z-=.05*(1.-uSq);}vF=smoothstep(0.,.06,t)*(1.-smoothstep(.45,1.,t))*smoothstep(-.06,.10,p.y);vN=normalize(mat3(modelMatrix)*(X*normal));gl_Position=projectionMatrix*modelViewMatrix*vec4(p+X*position*(.0045+.0070*iR.y*iR.y)*(1.-.45*t),1.);}`,
 fragmentShader:`precision highp float;varying vec3 vN;varying float vF;uniform float uAl;uniform vec3 uC1,uC2,uC3;void main(){vec3 n=normalize(vN);vec3 c=mix(mix(uC3,uC2,smoothstep(-.6,.5,-n.x)),uC1,smoothstep(.3,.8,n.y));gl_FragColor=vec4(c,vF*uAl*.92);}`});
 const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=2;fig.add(o);return o})();
/* light stream from the active finger */
const NT=22,thr=new T.InstancedMesh(new T.BoxGeometry(.0042,.0042,.0042),new T.MeshBasicMaterial({color:'#ffd9a0',transparent:true,opacity:.9}),NT);thr.frustumCulled=false;scene.add(thr);
/* HUD arcs behind him */
const hud=new T.Group(),arcs=[];scene.add(hud);const arc=(r,w,s,l,o,v)=>{const m=new T.Mesh(new T.RingGeometry(r,r+w,120,1,s,l),new T.MeshBasicMaterial({color:'#c98a3a',transparent:true,opacity:o*.45,side:T.DoubleSide,depthWrite:false}));m.userData.v=v;hud.add(m);arcs.push(m)};
hud.position.set(0,.12,-.75);
const base=new T.Mesh(new T.RingGeometry(.205,.2068,96),new T.MeshBasicMaterial({color:'#c98a3a',transparent:true,opacity:.16,side:T.DoubleSide}));base.rotation.x=-PI/2;scene.add(base);
/* ---- the black hole behind him: the one big thing on the page. Light paths are traced once into a small map, then only the disc moves ---- */
const EC=(()=>{const vs='varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',rt=new T.WebGLRenderTarget(1152,720,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;varying vec2 v;'+HOLO.TRACE}));q.frustumCulled=false;const s=new T.Scene();s.add(q);ren.setRenderTarget(rt);ren.render(s,new T.OrthographicCamera(-1,1,1,-1,0,1));ren.setRenderTarget(null);
 return new T.Mesh(new T.PlaneGeometry(5.6,3.8),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{uMapH:{value:rt.texture},uT:{value:0},uR:{value:.3},uOn:{value:0},uA0:{value:0},uG:{value:0},uDim:{value:1},uD:{value:new T.Vector2()},uW:{value:-1}},vertexShader:vs,
 fragmentShader:`precision highp float;varying vec2 v;uniform sampler2D uMapH;uniform float uT,uR,uOn,uA0,uG,uDim,uW;uniform vec2 uD;
${HOLO.DISC}
 void main(){float co=cos(uA0),si=sin(uA0);vec2 p=mat2(co,-si,si,co)*v/uR*2.6;float l=length(p);vec4 m=texture2D(uMapH,p/vec2(32.,20.)+.5);
  float in_=step(abs(p.x),15.8)*step(abs(p.y),9.8);vec3 c=vec3(0.);if(in_>.5)c=disc(m.xy)+disc(m.zw)*.85;
  float o=smoothstep(.15,.8,uOn),sh=1.-smoothstep(2.50,2.62,l);
  c+=(vec3(1.,.42,.10)*(exp(-abs(l-2.75)*1.1)*.13*(1.-sh)+exp(-abs(p.y)*1.15)*exp(-abs(p.x)*.20)*.13*(1.-sh))+vec3(.16,.085,.04)*exp(-l*.17)*.42*smoothstep(3.,5.5,l))*o*(1.+uG*.5);
  {vec2 z=v*26.,i=floor(z),f=fract(z)-.5;float a=h(i+3.7);if(a>.86){vec2 e=f-(vec2(h(i+1.1),h(i+8.3))-.5)*.7;c+=mix(vec3(.6,.8,1.),vec3(1.,.85,.6),h(i+5.))*exp(-dot(e,e)*(900.+2600.*h(i+2.)))*(.35+.65*h(i+9.))*(.7+.3*sin(uT*1.3+a*90.))*o*step(3.2,l);}}
  if(uW>=0.){vec2 z=v-uD;z.y*=1.5;float f=length(z)-uW*2.3;c+=vec3(1.,.70,.36)*(exp(-abs(f)*60.)*.8+exp(-max(-f,0.)*8.)*step(f,0.)*.16)*pow(1.-uW,1.5);}
  c*=uDim*smoothstep(2.75,1.6,abs(v.x))*smoothstep(1.88,1.2,abs(v.y));c+=(h(gl_FragCoord.xy)-.5)/255.*step(.004,c.r+c.b);c=1.-exp(-max(c,0.)*1.35);gl_FragColor=vec4(c,min(1.,max(max(c.r,max(c.g,c.b)),sh*o)));}`}))})();EC.frustumCulled=false;EC.layers.set(2);scene.add(EC);
const QL={lv:0,n:0,s:0,k:0,pr:()=>min(devicePixelRatio,[port?1.75:2,1.35,1][QL.lv]),ec:()=>[port?1:.8,.75,.6][QL.lv]},ER=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),EQ=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{t:{value:ER.texture}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}'}));EQ.frustumCulled=false;EQ.renderOrder=-5;EQ.visible=false;scene.add(EQ);
const hole=()=>{EQ.visible=EC.visible;if(!EC.visible||(QL.k^=1)&&ect>2&&!window.HOLD)return;const k=QL.ec(),w=Math.round(W*k),h=Math.round(H*k);if(ER.width!==w||ER.height!==h)ER.setSize(w,h);const m=cam.layers.mask;cam.layers.set(2);ren.setRenderTarget(ER);ren.clear();ren.render(scene,cam);ren.setRenderTarget(null);cam.layers.mask=m};
// still too slow after two seconds: one step simpler, at most twice
const watch=dt=>{if(IT.t<IT.end||QL.lv>1)return;QL.s+=dt;if(++QL.n>=90){if(QL.s/QL.n>.022){QL.lv++;lay()}QL.n=QL.s=0}};
const EU=EC.material.uniforms;let ect=0;
/* ---- four things that say what each section holds: a briefcase, a trophy, a graduation cap, a letter. Same brass as the rings, lit by the disc ---- */
const PLN=(()=>{const RB=(w,h,d,r,b)=>{const s=new T.Shape(),x=w/2-b,y=h/2-b;r=min(r,x,y);s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,PI/2,PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,PI,PI*1.5);const g=new T.ExtrudeGeometry(s,{depth:max(.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:10});g.translate(0,0,-(d-2*b)/2);return g};
 const TB=(p,r,c)=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>V(...q)),!!c),p.length*10,r,10,!!c),at=(g,x,y,z)=>g.translate(x,y,z),LA=(p,n=56)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n);
 // [geometry, colour]: 0 bright gold, 1 dark bronze, 2 ivory
 const SET=[
  [[at(RB(1.70,1.12,.46,.13,.045),0,-.14,0),1],[TB([[-.80,-.66,.235],[-.80,.38,.235],[.80,.38,.235],[.80,-.66,.235]].flatMap((p,i,a)=>{const n=a[(i+1)%4];return[.03,.10,.35,.65,.90,.97].map(k=>[p[0]*(1-k)+n[0]*k,p[1]*(1-k)+n[1]*k,p[2]])}),.032,1),0],[at(RB(1.735,.07,.49,.02,.012),0,.10,0),0],[at(RB(.26,.24,.10,.04,.02),0,.08,.235),0],[TB([[-.33,.41,0],[-.33,.60,0],[-.24,.70,0],[.24,.70,0],[.33,.60,0],[.33,.41,0]],.045),0],...[-1,1].flatMap(s=>[-1,1].map(q=>[at(RB(.20,.20,.50,.05,.02),s*.775,-.14+q*.485,0),0]))],
  [[LA([[0,-.96],[.44,-.96],[.46,-.93],[.46,-.80],[.43,-.77],[.34,-.76],[.33,-.60],[.30,-.57],[.14,-.54],[.08,-.44],[.075,-.30],[.12,-.24],[.12,-.20],[.075,-.16],[.16,-.09],[.36,.06],[.49,.30],[.55,.60],[.58,.88],[.61,.92],[.60,.95],[.55,.93],[.51,.60],[.44,.30],[.30,.10],[0,.02]]),0],[LA([[.462,-.915],[.468,-.90],[.468,-.83],[.462,-.815]]),1],...[-1,1].map(s=>[TB([[s*.52,.74,0],[s*.80,.80,0],[s*.92,.60,0],[s*.80,.32,0],[s*.44,.18,0]],.045),0])],
  [[(()=>{const g=RB(1.36,1.36,.075,.03,.02);g.rotateZ(PI/4);g.rotateX(-PI/2);return at(g,0,.26,0)})(),1],[(()=>{const g=TB([[0,.26,.965],[.965,.26,0],[0,.26,-.965],[-.965,.26,0]].flatMap((p,i,a)=>{const n=a[(i+1)%4];return[.02,.25,.5,.75,.98].map(k=>[p[0]*(1-k)+n[0]*k,.26,p[2]*(1-k)+n[2]*k])}),.036,1);return g})(),0],[LA([[.50,-.42],[.535,-.44],[.55,-.40],[.52,.0],[.50,.23]]),1],[LA([[.552,-.425],[.568,-.41],[.556,-.27],[.545,-.26]]),0],[at(new T.SphereGeometry(.06,18,12),0,.32,0),0],[TB([[0,.33,0],[.35,.325,.16],[.68,.315,.30],[.745,.24,.33],[.75,-.08,.335]],.026),0],[at(LA([[0,.09],[.045,.07],[.05,.0],[.085,-.30],[0,-.31]],20),.75,-.12,.335),0]],
  [[RB(1.80,1.20,.10,.05,.028),2],[TB([[-.84,.545,.055],[-.42,.22,.062],[0,-.09,.066],[.42,.22,.062],[.84,.545,.055]].flatMap((p,i,a)=>i<a.length-1?[p,[(p[0]*2+a[i+1][0])/3,(p[1]*2+a[i+1][1])/3,.06]]:[p]),.022),0],[TB([[-.84,-.545,.052],[-.60,-.36,.055],[-.30,-.12,.058]],.014),0],[TB([[.84,-.545,.052],[.60,-.36,.055],[.30,-.12,.058]],.014),0],[(()=>{const g=new T.CylinderGeometry(.19,.20,.06,40);g.rotateX(PI/2);return at(g,0,-.06,.085)})(),1],[(()=>{const g=new T.TorusGeometry(.125,.016,10,36);return at(g,0,-.06,.118)})(),0]]];
 return SET.map((L,i)=>{const U1={uA:{value:0},uH:{value:0},uR:{value:0},uL:{value:V(0,1,.4)},uT:U.uTime},m=new T.Group(),k=new T.Group();m.material={uniforms:U1};m.add(k);
  for(const[g,c]of L){const q=new T.Mesh(g,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{...U1,uC:{value:c}},vertexShader:'varying vec3 vN,vW,vO;void main(){vO=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:`precision highp float;varying vec3 vN,vW,vO;uniform float uA,uH;uniform int uC;uniform vec3 uL;${HOLO.PN}
   // what the metal mirrors: the bright band of the disc, a dark sky, a faint glow from the star below
   vec3 env(vec3 r,vec3 L){float b=dot(r,L),h=dot(r,normalize(vec3(-.18,1.,.12)));vec3 c=vec3(.030,.020,.014);c+=vec3(1.,.70,.36)*(exp(-pow(h*5.5,2.))*.55*smoothstep(-.5,.7,b)+pow(max(b,0.),5.)*1.25);c+=vec3(1.,.93,.80)*pow(max(b,0.),42.)*2.6;c+=vec3(1.,.52,.20)*pow(max(0.,-r.y),2.)*.20;c+=vec3(.50,.44,.38)*pow(max(0.,dot(r,normalize(vec3(.1,.45,1.)))),7.)*.75;return c;}
   void main(){vec3 n=normalize(vN),E=normalize(cameraPosition-vW);if(dot(n,E)<0.)n=-n;vec3 L=normalize(uL),r=reflect(-E,n);float g=pf(vO*vec3(9.,9.,9.)),f=pow(1.-max(0.,dot(n,E)),4.),l=max(0.,dot(n,L))*.75+max(0.,dot(n,normalize(vec3(.1,.4,1.))))*.42+.05;r=normalize(r+(g-.5)*.03);
    vec3 a=uC==0?vec3(1.,.70,.34):uC==1?vec3(.075,.062,.054):vec3(1.,.90,.74);float mt=uC==0?1.25:uC==1?1.:.22;
    vec3 e=env(r,L);vec3 c=(uC==1?vec3(.42,.36,.31):a)*e*mt*1.35+a*l*(uC==0?.62:uC==1?1.5:.86)*(.94+.12*g)*vec3(1.,.90,.76)+e*f*.9;c*=1.+uH*.75;c+=a*uH*.10;c=1.-exp(-c*1.5);gl_FragColor=vec4(c*uA,uA);}`,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor}));q.frustumCulled=false;q.renderOrder=12;k.add(q)}
  scene.add(m);return m})})();
/* ---- layout ---- */
const btns=[...document.querySelectorAll('#layers .q')];let paint,W,H,port,P,mode='orb',hov=-1,lx=0,ly=0,tx=0,ty=0,spin=0,sv=0,flick=0,rise=0;const box4=[];const SK=['work','projects','edu','contact'],scr=SK.map(()=>({x:0,y:0}));let la=0,near=false;
function lay(){W=innerWidth;H=innerHeight;port=MOBILE.matches;ren.setPixelRatio(QL.pr());ren.setSize(W,H,false);
 btns.forEach((b,i)=>{const r=b.querySelector('.pl').getBoundingClientRect();box4[i]=r;turn(i,HS.a[i]+drag(i,0),b.clientWidth)});
 // the figure and the database fill a band: the top half on a phone, the middle of a wide screen
 const y0=port?H*.105:H*.115,y1=port?btns[0].getBoundingClientRect().top-10:H*.76,fit1=(a,b)=>{const vh=max((port?.80:.84)*H/max(80,b-a),port?.56/(W/H):0);return[vh,H/2-(a+b)/2-.07*H/vh]};
 U.uSq.value=port?.80:1;const[v1,o1]=fit1(y0,y1),[v2,o2]=port?fit1(56,H*.38-14):[v1*1.04,o1*.96];P={vh:v1,oy:o1,k2:v2/v1-1,oy2:o2,s:port?.64:.68};
 {const w=P.vh*W/H;EU.uR.value=port?min(.30,w*.24):.31;EC.position.set(-.02,.315,-.55)}
 P.dx=port?.035:0;P.c=V(0,-.160,0);cam.aspect=W/H;cam.updateProjectionMatrix();coreG.scale.setScalar(P.s);
 cam.clearViewOffset();cam.position.set(0,.07,P.vh/2/Math.tan(cam.fov*PI/360));cam.lookAt(0,0,0);cam.updateMatrixWorld(true);
 core.u.uIc.value=port?.66:.84;const qx=port?.35:min(.31,.52*H/W),yT=port?.15:.30,yB=port?.72:.70;QP.forEach((q,i)=>{q.set((i%2?1:-1)*qx*2,1-2*(i<2?yT:yB),.5).unproject(cam).sub(cam.position);q.multiplyScalar((.12-cam.position.z)/q.z).add(cam.position).sub(P.c).divideScalar(P.s)});
 PLN.forEach((m,i)=>{const r=box4[i],z=.12,q=m.position,k=(cam.position.z-z)/cam.position.z;q.set((r.left+r.width/2)/W*2-1,1-2*(r.top+r.height/2+P.oy)/H,.5).unproject(cam).sub(cam.position);q.multiplyScalar((z-cam.position.z)/q.z).add(cam.position);m.scale.setScalar(r.width/2*P.vh/H*k);m.quaternion.copy(cam.quaternion);m.userData.s=m.scale.x;m.material.uniforms.uL.value.set(EC.position.x-q.x,EC.position.y-q.y,0).normalize().setZ(.75)});
 cache.db=fit(SHAPE.db());if(mode==='db'){core.B.set(cache.db);core.b.needsUpdate=true}
 base.position.y=P.c.y-.176*P.s-.004;pose(0,true);bake()}
const tmp=V(0,0,0),tips=fing.map(()=>V(0,0,0));
// entrance pose: he stands facing the visitor with the arm down, then turns and raises the hand
let bodyY=0,armU=0,armF=0;const tm2=V(0,0,0),qY=new T.Quaternion(),qI=new T.Quaternion(),qU=new T.Quaternion(),qF=new T.Quaternion(),m4a=new T.Matrix4(),
 lowU=new T.Quaternion().setFromUnitVectors(U.uAE.value.clone().sub(U.uAS.value).normalize(),V(.34,-.80,.46).normalize()),lowF=new T.Quaternion().setFromUnitVectors(JW.clone().sub(U.uAE.value).normalize(),V(-.20,-.74,.64).normalize());
function arm(){qU.slerpQuaternions(qI,lowU,armU);qF.slerpQuaternions(qI,lowF,armF);U.uAU.value.setFromMatrix4(m4a.makeRotationFromQuaternion(qU));U.uAF.value.setFromMatrix4(m4a.makeRotationFromQuaternion(qF));U.uAE2.value.copy(U.uAE.value).sub(U.uAS.value).applyQuaternion(qU).add(U.uAS.value)}
function pose(t,force){const br=still?0:sin(t*1.4);
 fig.rotation.y=lx*.09+bodyY;fig.position.x=OFF.x+P.dx;fig.position.y=OFF.y+br*.0022+rise;
 headG.rotation.set(.15-ly*.09,lx*.20-bodyY,sin(t*.6)*.012*(still?0:1));
 skR.rotation.y=0;arm();tmp.copy(JW).sub(U.uAE.value).applyQuaternion(qF).add(U.uAE2.value).add(tm2.copy(wp).sub(JW).applyQuaternion(qF));tmp.applyAxisAngle(V(0,1,0),fig.rotation.y);handG.position.set(tmp.x+fig.position.x,tmp.y+fig.position.y,tmp.z+OFF.z);
 handG.rotation.set(flick*.10,0,(still?0:sin(t*1.1)*.012)+flick*.07);handG.quaternion.premultiply(qF).premultiply(qY.setFromAxisAngle(V(0,1,0),fig.rotation.y));
 fing.forEach((g,i)=>{const on=hov===i||(!light(mode)&&SK[i]===mode),go=(on?.42:0)+(still?0:sin(t*1.2+i*.9)*.035)-flick*.22;g.c+=(go-g.c)*(force?1:.14);g.bs.forEach((b,k)=>b.quaternion.setFromAxisAngle(g.ax,g.c*[.9,.7,.4][k]))});
 handG.updateMatrixWorld(true);fing.forEach((g,i)=>g.tip.getWorldPosition(tips[i]));skH.update()}
function bake(){const all=[],v=V(0,0,0);scene.updateMatrixWorld(true);const n={cape:900,pauld:500,coat:2200,head:420,hair:700,handL:240,handR:160,inner:300,frame:80};
 for(const[o,k]of parts){const pa=o.geometry.attributes.position;for(let i=0,q=0;i<(n[k]||0)&&q<n[k]*4;q++){const j=Math.random()*pa.count|0;if(pa.getY(j)<-.05)continue;v.fromBufferAttribute(pa,j);if(o.isSkinnedMesh)o.applyBoneTransform(j,v);else v.applyMatrix4(o.matrixWorld);all.push([v.x,v.y,v.z,Math.random()<.06?.5:0]);i++}}
 for(let i=0;i<NB;i++){figv.B.set(all[i%all.length],i*4);const a=i*.05,r=.8+Math.random();figv.A.set([cos(a)*r,1.2+Math.random()*.9,-1.6+sin(a)*.6,0],i*4)}figv.a.needsUpdate=figv.b.needsUpdate=true}
/* ---- transform control ---- */
let ct=1,cdir=1,cd=1.25,ft=1,fdir=1,shift=0,open=false,prev='orb',hold=0;
const light=k=>k==='orb'||k==='db';
function morph(k){if(k===mode)return;
 if(ct<1&&k===prev){[mode,prev]=[prev,mode];cdir=-cdir}      // changed our mind half-way: run it back
 else{if(cdir<0){core.set(shape(prev===mode?prev:mode));}prev=mode;mode=k;core.set(shape(k));if(prev!==k){core.A.set(shape(prev));core.a.needsUpdate=true}ct=still?1:0;cdir=1}
 const soft=light(k)&&light(prev);cd=soft?.75:1.25;core.u.uRibK.value=soft?.22:1;
 if(!soft){flick=still?0:1;U.uCode.value=still?0:.45;window.RAIN&&(RAIN.boost=1.3)}else flick=still?0:.35;
 document.body.classList.toggle('db',k==='db');if(still)frame(1)}
const settle=()=>{if(!open)morph('orb')};
addEventListener('section',e=>{const k=e.detail;open=!!k;if(k&&IT.t<IT.end)IT.t=IT.end-.001;hov=-1;morph(k&&SHAPE[k]?k:'orb');paint();if(still)frame(1)});
const refig=()=>{if(still||ft<1)return;fdir=-1;U.uCode.value=.8;window.RAIN&&(RAIN.boost=1.6)};
/* ---- pointer ---- */
paint=()=>btns.forEach((b,i)=>b.classList.toggle('on',i===hov));
btns.forEach((b,i)=>{b.onpointerenter=e=>{if(IT.t<IT.end||e.pointerType!=='mouse')return;hov=i;paint()};b.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){hov=i;paint()}});b.onpointerleave=()=>{hov=-1;paint()};b.addEventListener('focusout',()=>{hov=-1;paint()})});
const rc=new T.Raycaster(),pt=new T.Vector2(),hitB=new T.Box3(),hv=V(0,0,0);
const hit=e=>{pt.set(e.clientX/W*2-1,1-e.clientY/H*2);rc.setFromCamera(pt,cam);
    hitB.setFromCenterAndSize(P.c,tmp.set(.30,.30,.30));if(rc.ray.intersectsBox(hitB)){if(!light(mode))return 8;const o=rc.ray.origin,d=rc.ray.direction,y=o.y-d.y*o.z/d.z;let b=0,m=9;beads.forEach((q,i)=>{const e=rc.ray.distanceToPoint(q.getWorldPosition(hv));if(e<m){m=e;b=i}});return b}
  hitB.setFromCenterAndSize(hv.set(OFF.x,.25,OFF.z),tmp.set(.50,.95,.24));return rc.ray.intersectsBox(hitB)?9:-1};
let dn=null;
addEventListener('pointermove',e=>{tx=e.clientX/W*2-1;ty=1-e.clientY/H*2;if(dn){sv=(e.clientX-dn.l)*.01;spin+=sv;dn.l=e.clientX}else if(e.target===cvs&&IT.t>=IT.end){const i=hit(e);cvs.classList.toggle('hit',i>=0);const h=i<4&&e.pointerType==='mouse'?i:-1;if(h!==hov){hov=h;paint()}}});
cvs.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY,l:e.clientX};try{cvs.setPointerCapture(e.pointerId)}catch{}});
const upE=e=>{if(IT.sp>2){dn=null;IT.sp=IT.t<IT.end?6:1.2;return}if(!dn)return;const m=hypot(e.clientX-dn.x,e.clientY-dn.y);dn=null;if(e.type==='pointerup'&&m<8){const i=hit(e);if(open){if(i===8)go(null);else if(i===9)refig()}else if(i>=0&&i<4)openCard(i);else if(i===9)refig()}};
cvs.addEventListener('pointerup',upE);cvs.addEventListener('pointercancel',upE);
/* ---- entrance: black, a light slides across the glasses and draws a line, the head appears, the camera pulls back ---- */
const IT={t:still||location.hash.length>3&&location.hash!=='#3d'?99:0,sp:1.2,end:7.5},sm=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},eye=V(0,0,0),eyeL=(()=>{const g=parts.find(q=>q[1]==='visor')[0];g.geometry.computeBoundingBox();return g.geometry.boundingBox.getCenter(V(0,0,0)).add(g.position)})();
// the light sits on top of the frame, in the middle, where the two bands meet
const topL=(()=>{const g=parts.find(q=>q[1]==='frame')[0],p=g.geometry.attributes.position,b=V(0,-9,0),q=V(0,0,0);for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);if(abs(q.x+g.position.x-eyeL.x)<.012&&q.y>b.y)b.copy(q)}return b.add(g.position)})(),tp=V(0,0,0);
const flr=new T.Mesh(new T.PlaneGeometry(1.6,.5),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{uX:{value:0},uW:{value:0},uI:{value:0},uP:{value:0},uC:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`precision highp float;varying vec2 v;uniform float uX,uW,uI,uP,uC;void main(){float y=abs(v.y),x=abs(v.x-uC),e=1.-smoothstep(uW*.25,uW+.0001,x);
 vec3 c=(vec3(.80,.97,1.)*exp(-y*y*1.1e6)*1.3+vec3(.16,.55,1.)*exp(-y*240.)*.75+vec3(.05,.22,.6)*exp(-y*45.)*.30)*e*uI;
 float d=length(vec2((v.x-uX)*.55,v.y)),s=exp(-y*420.)*exp(-abs(v.x-uX)*26.);c+=(vec3(.85,.98,1.)*exp(-d*d*9e4)*1.6+vec3(.15,.55,1.)*exp(-d*70.)*.8+vec3(.3,.75,1.)*s*.9)*uP;
 c=c.bgr;c=c/(1.+.25*max(c.r,max(c.g,c.b)));gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}`}));flr.frustumCulled=false;flr.renderOrder=20;scene.add(flr);
const FU=flr.material.uniforms,dimmed=[];hud.traverse(o=>o.material&&dimmed.push([o.material,o.material.opacity]));dimmed.push([base.material,base.material.opacity]);
if(IT.t<IT.end){document.body.classList.add('intro');const sk=()=>{IT.sp=IT.t<IT.end?6:1.2};addEventListener('pointerdown',sk);addEventListener('keydown',sk)}
const BY=.52;if(IT.t<IT.end){bodyY=BY;armU=armF=1}
function act(){const t=IT.t;bodyY=BY*(1-sm(3.3,5.0,t));armU=.5*(1-sm(4.0,5.4,t));const f=sm(4.2,5.8,t);armF=.9*(1-f)-.05*Math.sin(PI*sm(5.3,6.5,t));
 const b=min(1,max(0,(t-5.35)/2.05));rise3.visible=b>0;rise3.material.uniforms.uP.value=b;rise3.material.uniforms.uY.value=(-(.5+P.oy/H)*P.vh-.03-P.c.y)/P.s;rise3.material.uniforms.uPx.value=H/P.vh*.0062*ren.getPixelRatio();
 DBU.uCut.value=P.c.y+P.s*(-.22+.42*sm(.46,.98,b));if(t>5.4&&t-.2<5.4&&!IT.fl){IT.fl=1;flick=.5}}
function entrance(dt){if(IT.t>=IT.end)return;if(texN>13)IT.t+=dt*IT.sp;const t=IT.t,k=IT.t>=IT.end;headG.updateWorldMatrix(true,false);eye.copy(eyeL).applyMatrix4(headG.matrixWorld);U.uEye.value.copy(eye);
 const fl=t>1.62&&t<2.05?(sin(t*88)>-.2?1:.25):1,on=sm(1.45,1.72,t);
 FU.uP.value=sm(.45,.70,t)*(1-.45*sm(1.6,2.2,t))*(1-sm(2.6,3.9,t));const gw=sm(.95,1.55,t);
 FU.uI.value=(gw*.8+on*.7)*fl*(1-sm(2.5,3.9,t));FU.uW.value=t<.95?0:.004+.085*gw+.42*sm(1.55,1.95,t)-.18*sm(2.4,3.6,t);   // the light opens from the middle to both sides
 flr.position.copy(tp.copy(topL).applyMatrix4(headG.matrixWorld));flr.position.z+=.012;
 U.uBand.value=sm(6.0,7.1,t);U.uGl.value=1.25*sm(2.2,3.0,t)*(1-sm(3.4,5.4,t));U.uLit.value=t<2.15?.0001:.02+.34*sm(2.15,3.6,t)+1.6*Math.pow(sm(3.0,5.6,t),1.35);
 const q=sm(4.2,6.2,t);for(const[m,o]of dimmed)m.opacity=o*q;if(drift)drift.material.uniforms.uAl.value*=q;
 if(t>6.9)document.body.classList.remove('intro');if(k){IT.t=99;bodyY=armU=armF=0;DBU.uCut.value=9;rise3.visible=false;U.uLit.value=9;U.uGl.value=0;U.uBand.value=9;flr.visible=false;for(const[m,o]of dimmed)m.opacity=o}}
/* ---- glow: only the light sources are drawn again, small and blurred, and laid over the picture ---- */
const bloom=(()=>{scene.traverse(o=>{if(o===core.o||o===thr||o===flr)o.layers.enable(1)});dbG.traverse(o=>{if(!o.isPoints)o.layers.enable(1)});   // loose dots would swell into a white cloud at this size

 const mk=()=>new T.WebGLRenderTarget(4,4,{depthBuffer:false,type:T.HalfFloatType}),A=mk(),B=mk(),C=mk(),D2=mk(),q=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;qs.add(q);
 const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',bl=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},d:{value:new T.Vector2()}},vertexShader:vs,fragmentShader:'precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,v)*.1964;c+=(texture2D(t,v+d*1.411)+texture2D(t,v-d*1.411))*.2969;c+=(texture2D(t,v+d*3.294)+texture2D(t,v-d*3.294))*.0945;c+=(texture2D(t,v+d*5.176)+texture2D(t,v-d*5.176))*.0104;gl_FragColor=c;}'}),
 mx=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{a:{value:A.texture},b:{value:C.texture},k:{value:1}},vertexShader:vs,fragmentShader:'precision highp float;varying vec2 v;uniform sampler2D a,b;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 c=(texture2D(a,v).rgb*.55+texture2D(b,v).rgb*.95)*k;c=max(vec3(0.),c+(h(gl_FragCoord.xy)-.5)/255.*step(.002,c.b));gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}'});
 let w0=0,h0=0,on=!still,n=0,sum=0;const pass=(m,to)=>{q.material=m;ren.setRenderTarget(to);ren.render(qs,qc)},blur=(s,t,x,y)=>{bl.uniforms.t.value=s.texture;bl.uniforms.d.value.set(x/s.width,y/s.height);pass(bl,t)};
 return dt=>{if(!on||!dbG.visible&&!flr.visible)return;
  if(IT.t>=IT.end&&!window.HOLD){sum+=dt;if(++n===150){if(sum/n>.030)on=false;n=0;sum=0}}      // a slow phone goes without
  const w=Math.max(8,Math.round(ren.domElement.width/5)),h=Math.max(8,Math.round(ren.domElement.height/5));if(w!==w0||h!==h0){w0=w;h0=h;A.setSize(w,h);B.setSize(w,h);C.setSize(w>>1,h>>1);D2.setSize(w>>1,h>>1)}
  const m=cam.layers.mask;cam.layers.set(1);ren.setRenderTarget(A);ren.clear();ren.render(scene,cam);cam.layers.mask=m;
  blur(A,B,1,0);blur(B,A,0,1);blur(A,C,1.2,0);blur(C,D2,0,1.6);blur(D2,C,2.4,0);blur(C,D2,0,2.8);blur(D2,C,3.4,0);
  mx.uniforms.k.value=.55+.36*glow;ren.autoClear=false;pass(mx,null);ren.autoClear=true}})();
let glow=0;
/* ---- frame ---- */
const m4=new T.Matrix4(),p0=V(0,0,0),p1=V(0,0,0),p2=V(0,0,0),pv=V(0,0,0),ez=(a,b,d,s)=>a+(b-a)*(1-Math.exp(-d*s));
function frame(dt,skip){
 if(IT.t<IT.end)tx=ty=0;U.uTime.value+=still?0:dt;const t=U.uTime.value;lx=ez(lx,still||open?0:tx,dt,4);ly=ez(ly,still||open?0:ty,dt,4);
 if(hold>0&&!open){hold-=dt;if(hold<=0){hold=0;settle()}}
 if(cdir>0){if(ct<1&&IT.t>4.9)ct=min(1,ct+dt/cd)}else{ct=max(0,ct-dt/cd);if(ct<=0){core.A.set(shape(mode));core.set(shape(mode));core.A.set(shape(mode));core.a.needsUpdate=true;ct=1;cdir=1;prev=mode}}
 core.u.uT.value=ct;core.u.uHov.value=-9;
 if(fdir<0){ft-=dt/1.1;if(ft<=0){ft=0;fdir=1}}else if(ft<1&&texN>13)ft=min(1,ft+dt/2.1);
 if(drift)drift.material.uniforms.uAl.value=ft>=1?1:max(0,ft*2-1);figv.o.visible=ft<1;figv.u.uT.value=ft;U.uRev.value=ft>=1?1.3:max(0,(ft-.42)/.58);
 flick=ez(flick,0,dt,3.2);rise=still?(mode==='db'?.012:0):ez(rise,mode==='db'?.012:0,dt,4);U.uCode.value=ez(U.uCode.value,0,dt,1);
 if(light(mode)){sv=0;spin-=2*PI*Math.round(spin/(2*PI));spin=ez(spin,0,dt,6)}sv*=dn?1:.94;if(!dn)spin+=sv;if(!still&&!light(mode))spin+=dt*.22;
 coreG.rotation.y=mode==='projects'||mode==='contact'||mode==='work'?sin(spin*.8)*.75:spin;coreG.rotation.x=mode==='edu'?.30:0;coreG.position.copy(P.c);if(IT.t<IT.end)dbK=1;ratchet(still||IT.t<7.2||open||document.getElementById('card').open?0:dt,t,light(mode)?hov:SK.indexOf(mode),1);dbG.visible=dbG.visible&&IT.t>5.3;motes.visible=IT.t>7;core.o.visible=false;{const a0=IT.t<IT.end?sm(6.7,7.5,IT.t):1;PLN.forEach((m,i)=>{const M=m.material.uniforms;M.uA.value=ez(M.uA.value,open?0:a0,dt,open?9:5);m.visible=M.uA.value>.01;{const k=m.children[0],a=(i%2?-1:1)*-(HS.a[i]+drag(i,0))*2*PI;k.rotation.set([.16,.10,.42,.10][i]+.05*sin(t*.8+i*2.),a+[-.42,.35,.30,.36][i]*(1+(still?0:.35*sin(t*.55+i*1.7))),[.05,-.06,-.10,.09][i]+.04*sin(t*.7+i));k.position.y=still?0:.045*sin(t*.9+i*1.9)}M.uH.value=min(1.2,surge[i]+.35*HS.o[i]);m.scale.setScalar(m.userData.s*(.6+.4*M.uA.value)*(1+.06*HS.o[i]+.05*surge[i]))})}
 {let g=0;for(let i=0;i<4;i++)g+=surge[i]+.35*HS.h[i];glow=min(1.4,g)}U.uDb.value.copy(P.c).addScaledVector(V(0,1,0),.02*P.s);U.uDbI.value=dbG.visible?(IT.t<IT.end?sm(5.6,7.4,IT.t):1)*(.75+.10*sin(t*1.7)+.7*glow):.35;
 {if(still||location.hash.length>3&&IT.t>98&&!ect)ect=9;else if(IT.t>6.35)ect+=dt;EC.visible=ect>0;const e=min(1,ect/1.25);EU.uT.value=t;EU.uOn.value=e*e*(3-2*e);EU.uW.value=ect<1.5?ect/1.5:-1;EU.uG.value=ez(EU.uG.value,glow+1.4*Math.max(0,1-Math.abs(ect-1.35)*2.2),dt,9);EU.uA0.value=.17+.03*sin(t*.11)-lx*.06;U.uRim.value=e*(1.+.5*EU.uG.value)*EU.uDim.value;EU.uDim.value=ez(EU.uDim.value,light(mode)?1:.55,dt,4);EU.uD.value.set(P.c.x-EC.position.x,P.c.y-EC.position.y)}
 for(const a of arcs)a.rotation.z=t*a.userData.v;
 if(IT.t<IT.end)act();pose(t);if(IT.t<IT.end){headG.rotation.x+=.17*(1-sm(1.9,3.3,IT.t));entrance(dt)}
 const ai=light(mode)?hov:SK.indexOf(mode);thr.visible=ai>=0&&ft>=1;if(thr.visible){p0.copy(tips[ai]);beads[ai].getWorldPosition(p2);p1.set((p0.x+p2.x)/2,(p0.y+p2.y)/2,p0.z+.05);
  for(let j=0;j<NT;j++){const k=(j/NT+t*.5)%1,a=(1-k)*(1-k),b=2*k*(1-k),c=k*k;pv.set(p0.x*a+p1.x*b+p2.x*c,p0.y*a+p1.y*b+p2.y*c,p0.z*a+p1.z*b+p2.z*c);const s=min(1,min(k,1-k)*8);m4.makeScale(s,s,s).setPosition(pv);thr.setMatrixAt(j,m4)}thr.instanceMatrix.needsUpdate=true}
 const sg=open?1:0;shift=still?sg:ez(shift,sg,dt,5);
 const z=P.vh/2/Math.tan(cam.fov*PI/360),zz=z*(1+P.k2*shift);cam.position.set(lx*.05,.07+ly*.03,zz);cam.lookAt(0,0,0);
 if(IT.t<IT.end){const v0=port?.235/(W/H):.27,d0=v0/2/Math.tan(cam.fov*PI/360)+.05,e=sm(3.0,6.5,IT.t),D=Math.exp(Math.log(d0*(1+.10*sm(1.9,3.4,IT.t)))*(1-e)+Math.log(zz)*e),w=min(1,max(0,(D-d0)/(zz-d0)));
  pv.set(eye.x,eye.y+.006,eye.z);p0.copy(cam.position);p1.set(eye.x,eye.y-.012*(1-e),eye.z+d0);cam.position.lerpVectors(p1,p0,w);pv.multiplyScalar(1-w);cam.lookAt(pv)}
 const pw=port?0:min(520,W*.46),oy=(P.oy+(P.oy2-P.oy)*shift)*(IT.t<IT.end?sm(3.0,6.5,IT.t):1);cam.setViewOffset(W,H,pw/2*shift,oy,W,H);
 cam.updateMatrixWorld(true);if(!skip){hole();ren.render(scene,cam);if(QL.lv<2)bloom(dt)}
 if(!open)for(let i=0;i<4;i++)turn(i,HS.a[i]+drag(i,0),0);
 wire(dt)}
// a line from every platter to its section; a finished turn sends a pulse along it, and the entry changes when it lands
const wires=[...document.querySelectorAll('#wires g')].map(g=>[...g.children]);
function wire(dt){if(open)return;for(let i=0;i<4;i++){const L=i%2?1:-1,r4=box4[i],mid=r4.top+r4.height/2;
  if(port&&i>1)pv.copy(P.c).setX(P.c.x+L*.012).setY(P.c.y-.075).project(cam);else beads[i].getWorldPosition(pv).project(cam);const x=(pv.x+1)/2*W,y=(1-pv.y)/2*H,X=r4.left+r4.width/2,Y=mid,cx=port?(i<2?X+(x-X)*.12:W/2+L*3):X+(x-X)*.22,cy=port?(i<2?y+(Y-y)*.25:Y-r4.height*.9):y+(Y-y)*(i<2?-.06:.12),e=Math.hypot(X-cx,Y-cy)||1,g0=r4.width*.66,d=`M${x} ${y}Q${cx} ${cy} ${X-(X-cx)/e*g0} ${Y-(Y-cy)/e*g0}`;
  const[p,r]=wires[i];p.setAttribute('d',d);p.style.opacity=hov===i?.9:.42;if(pulse[i]<1){pulse[i]+=dt/.75;r.setAttribute('d',d);const l=p.getTotalLength(),g=min(70,l*.4),k=min(1,pulse[i]);r.setAttribute('stroke-dasharray',`${g} ${l+g}`);r.setAttribute('stroke-dashoffset',g-k*(l+g));r.style.opacity=1;if(pulse[i]>=1){r.style.opacity=0;surge[i]=.6;lit(i)}}}}
lay();addEventListener('resize',()=>{lay();if(still)frame(1)});
core.B.set(shape('orb'));core.set(shape('orb'));
{let h=location.hash.slice(1);h={award:'projects',skills:'edu'}[h]||h;if(SECTIONS[h]){open=true;mode=prev=SHAPE[h]?h:'db';core.B.set(shape(mode))}}
if(!still&&IT.t>=IT.end){for(let i=0;i<NC;i++){const a=i*.013;core.A.set([cos(a)*1.4,1.6+Math.random()*.6,-1.2+sin(a),8],i*4)}core.a.needsUpdate=true;ct=0;cd=2}
setTimeout(()=>['db',...SK].forEach((k,i)=>setTimeout(()=>shape(k),i*60)),2300);
const rdy=()=>texN>13?window.HEAD_READY=1:setTimeout(rdy,50);rdy();window.STAGE={IT,skip(){IT.t=IT.end-.001;frame(.01)},frame,open:()=>{hold=9;morph('db')},step(n,dt=.05){for(let i=0;i<n;i++)frame(dt,i<n-1)},refig};
if(still)frame(1);else if(!window.HOLD){let q=performance.now();const loop=n=>{requestAnimationFrame(loop);if(n-q<12)return;const dt=min(.05,(n-q)/1000);q=n;if(!document.hidden&&document.body.classList.contains('three')){frame(dt);watch(dt)}};requestAnimationFrame(loop)}
}else{ // no WebGL: keep the sections reachable
 [...document.querySelectorAll('#layers button')].forEach((b,i)=>b.style.transform=`translate(${innerWidth*(i%2?.62:.08)}px,${innerHeight*(i<2?.2:.7)}px)`)}
}
