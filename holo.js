// Shared by the 3D scene and the homepage: the black hole, some noise, and the slow beat that turns the four sections.
window.HOLO={TRACE:`void main(){float a=.165,sa=sin(a),ca=cos(a);vec2 s=v*vec2(16.,10.);vec3 p=vec3(s.x,s.y*ca+66.*sa,-s.y*sa+66.*ca),d=vec3(0.,-sa,-ca),L=cross(p,d);float h2=dot(L,L);vec2 A=vec2(60.),B=vec2(60.);float n=0.;bool cap=false;
  for(int i=0;i<380;i++){float r=length(p);if(r<1.03){cap=true;break;}if(r>68.&&dot(p,d)>0.)break;float dt=clamp(.05*r,.03,4.);vec3 dm=d-.75*dt*h2*p/pow(r,5.),pn=p+dm*dt;float rn=length(pn);d=dm-.75*dt*h2*pn/pow(rn,5.);
   if(p.y*pn.y<=0.&&p.y!=pn.y){vec3 x=mix(p,pn,p.y/(p.y-pn.y));if(n<.5)A=x.xz;else if(n<1.5)B=x.xz;n+=1.;}p=pn;}
  if(cap){if(n<.5)A=vec2(0.);if(n<1.5)B=vec2(0.);}gl_FragColor=vec4(A,B);}`,DISC:` float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p,float m){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,m),b=mod(i.x+1.,m);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}
 float fw;float gas(float k,float r,float t){k=fract(k+.115*pow(3./r,1.5)*t);return n(vec2(k*8.,r*2.3),8.)*.45+mix(.5,n(vec2(k*21.,r*6.5+7.),21.),smoothstep(.22,.08,fw))*.35+mix(.5,n(vec2(k*46.,r*15.),46.),smoothstep(.09,.03,fw))*.20;}
 vec3 disc(vec2 q){float r=length(q);fw=fwidth(r);if(r<2.4||r>13.5)return vec3(0.);float k=atan(q.y,q.x)/6.28318+.5,ta=mod(uT,14.),tb=mod(uT+7.,14.),wa=1.-abs(ta/7.-1.);float g0=mix(gas(k,r,tb),gas(k+.37,r,ta),wa);
  float I=smoothstep(2.55,3.25,r)*pow(3.2/r,1.55)*(1.-smoothstep(6.,13.,r))*(.16+3.1*g0*g0*g0*1.7);
  float g=1./(1.+.44*sqrt(3./r)*q.x/r)*.95;I*=g*g*g;
  float f=mix(2.4,14.5,uOn),on=1.-smoothstep(f-1.2,f,r),hd=exp(-pow((r-f+.6)*1.3,2.))*step(.001,uOn)*(1.-uOn);
  float wv=mod(uT*2.4,13.);I=I*on*(1.+uG*1.1)+hd*1.6*smoothstep(2.5,3.,r);
  float te=pow(3.1/r,.85)*g*(.62+.75*g0);vec3 c=mix(vec3(.95,.13,.02),vec3(1.,.47,.10),smoothstep(.25,.62,te));c=mix(c,vec3(1.,.80,.48),smoothstep(.6,1.05,te));c=mix(c,vec3(.93,.96,1.),smoothstep(1.05,1.7,te));return c*I*1.25;}
`,PN:`
float ph3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float pn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(ph3(i),ph3(i+vec3(1.,0.,0.)),f.x),mix(ph3(i+vec3(0.,1.,0.)),ph3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(ph3(i+vec3(0.,0.,1.)),ph3(i+vec3(1.,0.,1.)),f.x),mix(ph3(i+vec3(0.,1.,1.)),ph3(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float pf(vec3 p){return pn(p)*.5+pn(p*2.1+7.)*.27+pn(p*4.3+3.)*.15+pn(p*8.7)*.08;}
`,
// one slow turn of two clicks, then a long rest; the platters take turns, and st.m counts finished turns
beat(st,i,dt,on,still){const per=9,E=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x)),q0=st.c[i]%per;if(!(on&&q0>1.6))st.c[i]+=dt;
 const n=Math.floor(st.c[i]/per),q=st.c[i]-n*per,B=.55,G=.72,F=G+B,rec=q>F?.10*Math.exp(-(q-F)*9)*Math.cos((q-F)*24)-.10*Math.exp(-(q-F)*9)*(q-F<.02?1:0)*0:0,k=q>F&&q<F+.9?rec*Math.sin(Math.min(1,(q-F)*12)*Math.PI/2):0;
 st.r[i]=(i%2?-1:1)*(n*2+E(q/B)+E((q-G)/B)+k)*Math.PI/12+i*.13;const g=t=>t>0?Math.exp(-t*3.2):0;st.h[i]=still?0:Math.max(g(q-B)*.35,g(q-F));st.a[i]=n-1+(E(q/B)+E((q-G)/B)+k)/2;st.o[i]+=(on-st.o[i])*Math.min(1,dt*9);
 const m=Math.floor((st.c[i]-F)/per);st.e[i]=m!==st.m[i];st.m[i]=m},
state:()=>({c:[8,5.75,3.5,1.4],r:[0,0,0,0],h:[0,0,0,0],o:[0,0,0,0],m:[0,0,0,0],e:[0,0,0,0],a:[0,0,0,0]})};
// the small black hole on the homepage: light paths are traced once, then only the gas moves
HOLO.mini=(cv,awake)=>{const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g||!g.getExtension('EXT_color_buffer_float')&&!g.getExtension('EXT_color_buffer_half_float'))return;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const vs='#version 300 es\nin vec2 p;out vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}',mk=fs=>{const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(h));return}g.attachShader(P,h)}g.bindAttribLocation(P,0,'p');g.linkProgram(P);return P};
 const A=mk(`#version 300 es
precision highp float;in vec2 v;out vec4 o_;
#define gl_FragColor o_
${HOLO.TRACE}`),B=mk(`#version 300 es
precision highp float;in vec2 v;out vec4 o_;uniform sampler2D uMapH;uniform float uT,uAsp;const float uOn=1.,uG=0.;
${HOLO.DISC}
void main(){float co=cos(.20),si=sin(.20);vec2 p=mat2(co,-si,si,co)*vec2(v.x*uAsp,v.y+.02)*6.3;float l=length(p);vec4 m=texture(uMapH,p/vec2(32.,20.)+.5);vec3 c=disc(m.xy)+disc(m.zw)*.85;float sh=1.-smoothstep(2.50,2.62,l);
 c+=vec3(1.,.42,.10)*(exp(-abs(l-2.75)*1.1)*.13+exp(-abs(p.y)*1.15)*exp(-abs(p.x)*.20)*.13)*(1.-sh);c*=smoothstep(1.,.62,max(abs(v.x),abs(v.y)));c=1.-exp(-max(c,0.)*1.35);o_=vec4(c,min(1.,max(max(c.r,max(c.g,c.b)),sh)));}`);if(!A||!B)return;
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const X=768,Y=480,tx=g.createTexture(),fb=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,tx);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,X,Y,0,g.RGBA,g.HALF_FLOAT,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
 g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tx,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)return;g.viewport(0,0,X,Y);g.useProgram(A);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);
 g.useProgram(B);const uT=g.getUniformLocation(B,'uT'),uA=g.getUniformLocation(B,'uAsp');let T=3,seen=true;
 const draw=dt=>{const d=Math.min(devicePixelRatio,1.25),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);T+=dt;g.uniform1f(uT,T);g.uniform1f(uA,w/h);g.drawArrays(g.TRIANGLES,0,3)};
 HOLO.draw=draw;draw(.016);addEventListener('resize',()=>draw(0));cv.parentNode.classList.add('live');if(still||window.HOLD)return;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(cv);
 let q=performance.now();const loop=n=>{requestAnimationFrame(loop);if(n-q<30)return;const dt=Math.min(.05,(n-q)/1000);q=n;if(seen&&!document.hidden&&awake())draw(dt)};requestAnimationFrame(loop)};
