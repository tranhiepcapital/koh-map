// Bộ vẽ Làng Đại học 3D trên Koh Map (WebGL thuần). window.dnp3dl(map, JSON) -> {add,remove,dark}
window.dnp3dl=function(map,D,opt){
  opt=opt||{};var i,H=function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})},hs=function(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
  // đỉnh: x,y,z đề-xi-mét, kiểu | pháp tuyến, số ngẫu nhiên | màu | khoảng ngang dọc tường
  var cap=1<<16,n=0,P=new Int16Array(cap*4),N=new Int8Array(cap*4),C=new Uint8Array(cap*4),U=new Int16Array(cap*2),I=[];
  var v=function(x,y,z,k,a,b,c,m,s,u){if(n===cap){cap*=2;var g=function(A,T,q){var B=new T(cap*q);B.set(A);return B};P=g(P,Int16Array,4);N=g(N,Int8Array,4);C=g(C,Uint8Array,4);U=g(U,Int16Array,2)}var j=n*4;P[j]=x;P[j+1]=y;P[j+2]=z;P[j+3]=k;N[j]=a*127;N[j+1]=b*127;N[j+2]=c*127;N[j+3]=s*127;C[j]=m[0];C[j+1]=m[1];C[j+2]=m[2];C[j+3]=255;U[n*2]=u||0;return n++};
  D.G.forEach(function(g){var m=H(g[0]),b=n,p=g[2];for(var i=0;i<p.length;i+=2)v(p[i],1,p[i+1],g[1],0,1,0,m,0);g[3].forEach(function(k){I.push(b+k)})});var ng=I.length;
  var ar=function(p){var s=0,l=p.length;for(var i=0;i<l;i+=2){var j=(i+2)%l;s+=p[i]*p[j+1]-p[j]*p[i+1]}return s/2};
  var ears=function(p){var id=[],R=[],g=0,s=ar(p)>0?1:-1,X=function(a,b,c){return((p[b*2]-p[a*2])*(p[c*2+1]-p[a*2+1])-(p[c*2]-p[a*2])*(p[b*2+1]-p[a*2+1]))*s};for(var i=0;i<p.length/2;i++)id.push(i);while(id.length>2&&g++<999){var ok=false;for(i=0;i<id.length;i++){var a=id[(i+id.length-1)%id.length],b=id[i],c=id[(i+1)%id.length];if(X(a,b,c)<=0)continue;if(id.some(function(k){return k!==a&&k!==b&&k!==c&&X(a,b,k)>=0&&X(b,c,k)>=0&&X(c,a,k)>=0}))continue;R.push(a,b,c);id.splice(i,1);ok=true;break}if(!ok)break}return R};
  // khối đứng: tường + mái
  var tuong=function(p,y0,y1,w,kw,s){var l=p.length,S=ar(p)>0?1:-1;for(var i=0;i<l;i+=2){var j=(i+2)%l,dx=p[j]-p[i],dz=p[j+1]-p[i+1],L=Math.hypot(dx,dz);if(L<1)continue;var a=dz/L*S,c=-dx/L*S,k=L<45?0:kw,q=[v(p[i],y0,p[i+1],k,a,0,c,w,s,0),v(p[j],y0,p[j+1],k,a,0,c,w,s,L),v(p[j],y1,p[j+1],k,a,0,c,w,s,L),v(p[i],y1,p[i+1],k,a,0,c,w,s,0)];I.push(q[0],q[1],q[2],q[0],q[2],q[3])}};
  var khoi=function(p,y0,y1,w,r,kw,s,dk,go){tuong(p,y0,y1+(go||0),w,kw,s);var l=p.length,i,b=n;for(i=0;i<l;i+=2)v(p[i],y1,p[i+1],dk||0,0,1,0,r,s);ears(p).forEach(function(k){I.push(b+k)})};
  // đầu hồi: hai tam giác tường dưới mái hai dốc
  var hoi=function(p,h,w){var a=Math.hypot(p[2]-p[0],p[3]-p[1]),b=Math.hypot(p[4]-p[2],p[5]-p[3]),o=a>=b?2:0,hw=Math.min(a,b)/2,rh=Math.min(45,(hw+4)*.45)*hw/(hw+4);[0,4].forEach(function(t){var i=(o+t)%8,j=(i+2)%8,x=(p[i]+p[j])/2,z=(p[i+1]+p[j+1])/2,dx=x-(p[0]+p[4])/2,dz=z-(p[1]+p[5])/2,l=Math.hypot(dx,dz)||1;I.push(v(p[i],h,p[i+1],0,dx/l,0,dz/l,w,0),v(p[j],h,p[j+1],0,dx/l,0,dz/l,w,0),v(x,h+rh,z,0,dx/l,0,dz/l,w,0))})};
  // mái dốc bốn phía
  var mai=function(p,h,m,dau,w,sd){var L=0,e=0,l=p.length,i;for(i=0;i<l;i+=2){var j=(i+2)%l,d=Math.hypot(p[j]-p[i],p[j+1]-p[i+1]);if(d>L){L=d;e=i}}var f=(e+2)%l,u=[(p[f]-p[e])/L,(p[f+1]-p[e+1])/L],w=[-u[1],u[0]],a=1e9,c=-1e9,b=1e9,g=-1e9;for(i=0;i<l;i+=2){var s=p[i]*u[0]+p[i+1]*u[1],t=p[i]*w[0]+p[i+1]*w[1];a=Math.min(a,s);c=Math.max(c,s);b=Math.min(b,t);g=Math.max(g,t)}var o=dau?4:9;a-=o;c+=o;b-=o;g+=o;var hw=(g-b)/2,rh=Math.min(45,hw*.45),md=(b+g)/2,rr=dau?0:Math.min(hw,(c-a)/2),X=function(s,t,y){return[s*u[0]+t*w[0],y,s*u[1]+t*w[1]]},T=function(q){var A=q[0],B=q[1],E=q[2],x=[(B[1]-A[1])*(E[2]-A[2])-(B[2]-A[2])*(E[1]-A[1]),(B[2]-A[2])*(E[0]-A[0])-(B[0]-A[0])*(E[2]-A[2]),(B[0]-A[0])*(E[1]-A[1])-(B[1]-A[1])*(E[0]-A[0])],z=Math.hypot(x[0],x[1],x[2])||1;if(x[1]<0)z=-z;q.forEach(function(o){I.push(v(o[0],o[1],o[2],7,x[0]/z,x[1]/z,x[2]/z,m,sd||0))})};
    var A=X(a,b,h),B=X(c,b,h),E=X(c,g,h),F=X(a,g,h),R=X(a+rr,md,h+rh),S=X(c-rr,md,h+rh);[[A,B,S],[A,S,R],[B,E,S],[E,F,R],[E,R,S],[F,A,R]].forEach(function(t,i){if(dau&&(i===2||i===5))return;T(t)})};
  // màu theo ảnh thật: tường, mái, viền mái, cao viền (m)
  var KI={iu:['#a3222e','#c9b9a0','#a3222e',3],hq:['#a9b3b8','#a8552f','#c7ced1',1.6],uel:['#e9ebed','#d9dcdf','#1f45ad',3.6],nv:['#e0d6c4','#a94438','',0],b4:['#d6cfc4','#cfcac0','#a98a6c',1.4],sk:['#ececec','#dcdee0','#ffffff',2],an:['#e3d2a2','#a7adb0','#e2bf5e',1.6],kb:['#d3d6d8','#b9bdc0','',0],ka:['#ddd2ba','#a8553f','',0],kc:['#e4e2da','#b9bdc0','#e8c42d',3]};
  var KB=['#d3d6d8','#c9ccce','#dededa','#bfc6ca'],WM=D.W.map(H),RM=D.M.map(H);
  // mái vòm: ba vành thu dần về tâm
  var vom=function(p,h,m,s){var l=p.length,cx=0,cz=0,i,j,q=[],T=[[1,0],[.82,.55],[.5,.88],[.02,1]],r;for(i=0;i<l;i+=2){cx+=p[i]*2/l;cz+=p[i+1]*2/l}r=Math.min(90,Math.sqrt(Math.abs(ar(p)))*.13);T.forEach(function(t,k){q[k]=[];for(i=0;i<l;i+=2){var x=(p[i]-cx),z=(p[i+1]-cz),d=Math.hypot(x,z)||1,b=[.55,.42,.22,0][k];q[k].push(v(cx+x*t[0],h+r*t[1],cz+z*t[0],7,x/d*b,Math.sqrt(1-b*b),z/d*b,m,s))}});for(j=0;j<3;j++)for(i=0;i<l/2;i++){var a=(i+1)%(l/2);I.push(q[j][i],q[j][a],q[j+1][a],q[j][i],q[j+1][a],q[j+1][i])}};
  // b[4] mái: 1 bằng có gờ, 2 tôn hai dốc, 3 ngói bốn dốc, 4 vòm
  D.B.forEach(function(b,q){var k=D.K[b[0]],p=b[3],h=b[2],s=hs(q+1),c=KI[k],w=c?H(k==='kb'?KB[q%4]:c[0]):WM[b[5]],r=c&&k!=='nv'&&k!=='hq'?H(c[1]):RM[b[6]],m=b[4];
    if(m===2||m===3){tuong(p,0,h,w,1,s);if(m===2)hoi(p,h,w);mai(p,h,r,m===2,w,s);return}if(m===4){tuong(p,0,h,w,1,s);vom(p,h,r,s);return}
    khoi(p,0,h,w,r,1,s,7,c&&c[3]?0:8);if(c&&c[3])khoi(p,h,h+c[3]*10,H(c[2]),r,0,s,7,0);if(k==='kb'&&q%3===0)khoi(p,h,h+30,H(q%2?'#efc51f':'#2aa5b8'),r,0,s)});
  var QA=H('#f2c48c'),QB=H('#e2c49c');D.Q.forEach(function(q,k){khoi(q[2],q[0],q[0]+q[1],QA,QB,5,hs(k+7))});
  var ix=new Uint32Array(I);I=null;P=P.slice(0,n*4);N=N.slice(0,n*4);C=C.slice(0,n*4);U=U.slice(0,n*2);
  // cây: tán đa diện, vẽ lặp; xa thì vẽ thưa hơn nhưng tán to hơn
  var tv=[],gr=1.618,TV=[[-1,gr,0],[1,gr,0],[-1,-gr,0],[1,-gr,0],[0,-1,gr],[0,1,gr],[0,-1,-gr],[0,1,-gr],[gr,0,-1],[gr,0,1],[-gr,0,-1],[-gr,0,1]].map(function(a,i){var l=Math.hypot(a[0],a[1],a[2]),k=.86+.28*hs(i+3);return a.map(function(x){return x/l*k})});
  [0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1].forEach(function(k){tv.push.apply(tv,TV[k])});
  var tm=new Float32Array(tv),nt=D.C.length/3,ti=new Int16Array(nt*3),OC=[];
  // chia cây theo ô 400 m: ô ngoài khung nhìn không vẽ, ô xa vẽ thưa
  (function(){var m={},j=0,i;for(i=0;i<nt;i++){var x=D.C[i*3],z=D.C[i*3+1],q=Math.floor(x/4000)+'_'+Math.floor(z/4000);(m[q]||(m[q]=[])).push(i)}for(var q in m){var a=1e9,b=-1e9,c=1e9,d=-1e9,o=j;m[q].forEach(function(i){var x=D.C[i*3],z=D.C[i*3+1];a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,z);d=Math.max(d,z);ti[j*3]=x;ti[j*3+1]=z;ti[j*3+2]=D.C[i*3+2];j++});OC.push({o:o,n:m[q].length,x:(a+b)/20,z:(c+d)/20,r:Math.hypot(b-a,d-c)/20+12})}})();
  var VH='#version 300 es\nprecision highp float;uniform mat4 uM,uS;out vec3 vN,vP,vS;void fin(vec3 p,vec3 n){vN=n;vP=p;vec4 s=uS*vec4(p+n*1.1,1.);vS=s.xyz*.5+.5;gl_Position=uM*vec4(p,1.);}\n';
  var FH='#version 300 es\nprecision highp float;precision highp sampler2DShadow;uniform float uN,uZ;uniform vec3 uE;uniform sampler2DShadow uD;in vec3 vN,vP,vS;out vec4 o;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y);}float sha(){vec2 e=abs(vS.xy-.5);if(max(e.x,e.y)>.495)return 1.;return texture(uD,vec3(vS.xy,vS.z-.0009));}vec3 lit(vec3 c,vec3 g){vec3 n=normalize(vN);float d=max(dot(n,vec3(.386,.75,.537)),0.)*sha();vec3 a=mix(mix(vec3(.50,.47,.42),vec3(.62,.66,.72),n.y*.5+.5),mix(vec3(.07,.075,.10),vec3(.17,.20,.29),n.y*.5+.5),uN);vec3 s=mix(vec3(1.02,.92,.76),vec3(.42,.36,.29),uN);return sqrt(clamp(c*(a+s*d)+g*uN,0.,1.));}\n';
  var SRC={
   ld:[VH+'layout(location=0)in vec4 p;layout(location=1)in vec4 n;layout(location=2)in vec4 c;layout(location=3)in vec2 u;out vec3 vC;out float vU;flat out vec2 vK;void main(){vC=c.rgb*c.rgb;vU=u.x*.1;vK=vec2(p.w,n.w);fin(p.xyz*.1,n.xyz);}',
    FH+`in vec3 vC;in float vU;flat in vec2 vK;
float bx(float x,float a,float b,float w){return clamp((x-a)/w+.5,0.,1.)*clamp((b-x)/w+.5,0.,1.);}
void main(){vec3 c=vC,g=vec3(0.);int k=int(vK.x+.5);
if(k==2){float a=ns(vP.xz*.012),b=ns(vP.xz*.11);c*=.80+.24*a+.16*b;}
if(k==7)c*=.86+.10*hs(vec2(vK.y,3.))+.16*ns(vP.xz*.45);
if(k==4){g=vec3(1.,.66,.32)*.10;c*=.92;}
if(k==3){vec3 V=normalize(uE-vP);float f=pow(1.-clamp(V.y,0.,1.),3.),r=ns(vP.xz*vec2(.05,.12))*.6+ns(vP.xz*vec2(.21,.4))*.4;c=mix(vec3(.030,.135,.185),vec3(.05,.21,.26),r);c=mix(c,mix(vec3(.50,.66,.78),vec3(.05,.07,.12),uN),clamp(f*.85+.10*r,0.,.8));}
if(k==1||k==5){float y=vP.y/3.9,w=vU/4.2,wy=max(fwidth(y),.0005),wu=max(fwidth(w),.0005),fd=clamp(1.7-max(wu,wy)*2.6,0.,1.),q=floor(w),f=floor(y);
 float b=bx(fract(y),.30,.84,wy),x=bx(fract(w),.14,.86,wu),win=b*mix(x,.72,step(1.,wu)),m=mix(.42,win,fd);
 vec3 kn=k==5?c*vec3(.60,.47,.33):vec3(.055,.085,.11);if(k==1&&c.r>4.*c.g)kn=vec3(.62,.56,.48);
 c=mix(c,mix(c*.55,kn,.88),m*(k==5?.62:.9));c*=mix(1.,.86,bx(fract(y),-.04,.05,wy)*fd);
 float l=step(k==5?.72:.5,hs(vec2(q+vK.y*90.,f*3.+vK.y*31.)));g=vec3(1.,.72,.42)*mix(.17,win*l,fd)*(k==5?.5:.8);
 c*=mix(.74,1.,smoothstep(0.,9.,vP.y));}
o=vec4(lit(c,g),1.);}`],
   cy:[VH+'layout(location=0)in vec3 p;layout(location=1)in vec3 i;uniform float uT;out vec3 vC;void main(){float h=i.z*.1,a=i.x*.37+i.y*.11,s=sin(a),c=cos(a),r=fract(a*.317),e=fract(a*.731);vec3 k=vec3(h*(.40+.16*r)*uT,h*(.42+.14*e),h*(.38+.16*e)*uT),q=p*k;q.xz=mat2(c,s,-s,c)*q.xz;vec3 m=normalize(p/k);m.xz=mat2(c,s,-s,c)*m.xz;vC=mix(vec3(.085,.17,.04),vec3(.19,.30,.075),r)*(.72+.42*p.y);fin(q+vec3(i.x*.1,h*.52,i.y*.1),m);}',
    FH+'in vec3 vC;void main(){o=vec4(lit(vC,vec3(0.)),1.);}']};
  var G=null,PR={},VA={},tex,fb,S=null,night=opt.dark?1:0,nen=false,TB,ext,ready=false,sh=[],t0=0,on=false;
  var O=maplibregl.MercatorCoordinate.fromLngLat(D.o,0),k=O.meterInMercatorCoordinateUnits(),cl=Math.cos(D.o[1]*Math.PI/180),kx=1/(360*111319.49*cl),kz=1/(360*110575*cl);
  var mul=function(a,b){var r=new Array(16);for(var i=0;i<4;i++)for(var j=0;j<4;j++){r[i*4+j]=0;for(var n=0;n<4;n++)r[i*4+j]+=a[n*4+j]*b[i*4+n]}return r};
  var sun=(function(){var d=[.386,.75,.537],R=2420,Z=2600,e=[146,20,1650],l=Math.hypot(d[2],d[0]),u=[d[2]/l,0,-d[0]/l],v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],t=function(a){return a[0]*e[0]+a[1]*e[1]+a[2]*e[2]};return new Float32Array([u[0]/R,v[0]/R,-d[0]/Z,0,u[1]/R,v[1]/R,-d[1]/Z,0,u[2]/R,v[2]/R,-d[2]/Z,0,-t(u)/R,-t(v)/R,t(d)/Z,1])})();
  var init=function(gl){G=gl;sh=[];ready=false;S=null;ext=gl.getExtension('KHR_parallel_shader_compile');for(var m in SRC){var p=gl.createProgram();SRC[m].forEach(function(s,i){var x=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(p,x);sh.push([m,x])});gl.linkProgram(p);PR[m]={p:p}}
    var AB=gl.ARRAY_BUFFER,bf=function(t,d){var b=gl.createBuffer();VA.b=(VA.b||[]).concat([b]);gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW)},A=function(l,q,t,nm,s){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,q,t,nm,s,0)};
    VA.ld=gl.createVertexArray();gl.bindVertexArray(VA.ld);bf(AB,P);A(0,4,gl.SHORT,false,8);bf(AB,N);A(1,4,gl.BYTE,true,4);bf(AB,C);A(2,4,gl.UNSIGNED_BYTE,true,4);bf(AB,U);A(3,2,gl.SHORT,false,4);bf(gl.ELEMENT_ARRAY_BUFFER,ix);
    VA.cy=gl.createVertexArray();gl.bindVertexArray(VA.cy);bf(AB,tm);A(0,3,gl.FLOAT,false,12);bf(AB,ti);TB=VA.b[VA.b.length-1];A(1,3,gl.SHORT,false,6);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);gl.bindBuffer(AB,null);
    var sz=opt.shadow||4096;VA.z=sz;tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,sz,sz);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});
    fb=gl.createFramebuffer();var f0=gl.getParameter(gl.FRAMEBUFFER_BINDING);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,f0)};
  var ok=function(gl){if(ready)return true;for(var m in PR)if(ext&&!gl.getProgramParameter(PR[m].p,ext.COMPLETION_STATUS_KHR)){setTimeout(function(){map.triggerRepaint()},40);return false}ready=true;for(m in PR)if(!gl.getProgramParameter(PR[m].p,gl.LINK_STATUS))console.error('ldh',m,sh.map(function(a){return a[0]===m?gl.getShaderInfoLog(a[1]):''}).join(' '));return true};
  var eye=[0,900,0],tt=1,use=function(m,M){var gl=G,p=PR[m];gl.useProgram(p.p);if(!p.u){p.u={};['uM','uS','uN','uE','uD','uT','uZ'].forEach(function(q){p.u[q]=gl.getUniformLocation(p.p,q)})}gl.uniformMatrix4fv(p.u.uM,false,M);gl.uniformMatrix4fv(p.u.uS,false,sun);gl.uniform1f(p.u.uN,night);gl.uniform3fv(p.u.uE,eye);gl.uniform1i(p.u.uD,0);if(p.u.uZ)gl.uniform1f(p.u.uZ,Math.max(0,Math.min(1,(map.getZoom()-14.8)/1.6)));if(p.u.uT)gl.uniform1f(p.u.uT,tt);gl.bindVertexArray(VA[m])};
  // bóng nắng: tính đúng một lần, mặt trời đứng yên
  var bong=function(gl){var f0=gl.getParameter(gl.FRAMEBUFFER_BINDING),w=gl.getParameter(gl.VIEWPORT),r=gl.getParameter(gl.DEPTH_RANGE);S=1;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,VA.z,VA.z);gl.depthRange(0,1);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.STENCIL_TEST);gl.disable(gl.SCISSOR_TEST);gl.disable(gl.CULL_FACE);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);
    use('ld',sun);gl.drawElements(gl.TRIANGLES,ix.length-ng,gl.UNSIGNED_INT,ng*4);tt=1;use('cy',sun);gl.bindBuffer(gl.ARRAY_BUFFER,TB);gl.vertexAttribPointer(1,3,gl.SHORT,false,6,0);gl.drawArraysInstanced(gl.TRIANGLES,0,60,nt);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,f0);gl.viewport(w[0],w[1],w[2],w[3]);gl.depthRange(r[0],r[1])};
  // ô cây có nằm trong khung nhìn không (cầu bao, so với bốn mép và mặt gần)
  var thay=function(M,c){var x=c.x,z=c.z,w=M[3]*x+M[7]*8+M[11]*z+M[15],X=M[0]*x+M[4]*8+M[8]*z+M[12],Y=M[1]*x+M[5]*8+M[9]*z+M[13],R=function(i,s){return c.r*Math.hypot(M[3]+s*M[i],M[7]+s*M[4+i],M[11]+s*M[8+i])};return w+X>-R(0,1)&&w-X>-R(0,-1)&&w+Y>-R(1,1)&&w-Y>-R(1,-1)};
  // tâm màn hình cách Làng Đại học bao nhiêu mét
  var xa=function(){var c=map.getCenter();return Math.hypot((c.lng-D.o[0])*111319*cl-146,(D.o[1]-c.lat)*110575-1650)};
  var lay={id:'dnp3dl',type:'custom',renderingMode:'3d',onAdd:function(_,gl){init(gl)},
    render:function(gl,a){var z=map.getZoom();if(z<11.5||xa()>6500||!ok(gl))return;if(!S){bong(gl);if(opt.ready){opt.ready();opt.ready=null}}
      var M=new Float32Array(mul(a.defaultProjectionData?a.defaultProjectionData.mainMatrix:a,[kx,0,0,0,0,0,k,0,0,kz,0,0,O.x,O.y,0,1]));
      var c=maplibregl.MercatorCoordinate.fromLngLat(map.getCenter()),pt=map.getPitch()*Math.PI/180,br=map.getBearing()*Math.PI/180,ds=.5*map.getCanvas().clientHeight/Math.tan(.3217)*40075016*cl/(512*Math.pow(2,z));eye=[(c.x-O.x)/kx-Math.sin(br)*Math.sin(pt)*ds,Math.cos(pt)*ds,(c.y-O.y)/kz+Math.cos(br)*Math.sin(pt)*ds];
      var VT=OC.filter(function(c){return thay(M,c)});if(nen&&!VT.length)return;   // làm nền mà nằm sau lưng người xem thì khỏi vẽ
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.disable(gl.STENCIL_TEST);gl.disable(gl.CULL_FACE);gl.colorMask(true,true,true,true);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(false);
      use('ld',M);gl.drawElements(gl.TRIANGLES,ng,gl.UNSIGNED_INT,0);gl.depthMask(true);gl.drawElements(gl.TRIANGLES,ix.length-ng,gl.UNSIGNED_INT,ng*4);
      gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.frontFace(gl.CCW);use('cy',M);gl.bindBuffer(gl.ARRAY_BUFFER,TB);var ut=PR.cy.u.uT,zq=Math.max(.36,Math.min(1,.36+(z-14)*.5));
      VT.forEach(function(c){var d=Math.max(1,Math.hypot(c.x-eye[0],eye[1],c.z-eye[2])-c.r),q=Math.min(zq,Math.max(nen?.14:.3,Math.min(1,(nen?450:900)/d))),n=Math.ceil(c.n*q);gl.uniform1f(ut,1+(1-q)*.45);gl.vertexAttribPointer(1,3,gl.SHORT,false,6,c.o*6);gl.drawArraysInstanced(gl.TRIANGLES,0,60,n)});gl.bindBuffer(gl.ARRAY_BUFFER,null);
      gl.bindVertexArray(null);gl.disable(gl.CULL_FACE);gl.frontFace(gl.CCW)},
    onRemove:function(_,gl){for(var m in PR)gl.deleteProgram(PR[m].p);(VA.b||[]).forEach(function(b){gl.deleteBuffer(b)});gl.deleteVertexArray(VA.ld);gl.deleteVertexArray(VA.cy);gl.deleteTexture(tex);gl.deleteFramebuffer(fb);PR={};VA={};S=null}};
  return{tri:ix.length/3,dark:function(b){night=b?1:0;map.triggerRepaint()},nen:function(b){nen=b;map.triggerRepaint()},add:function(){if(!map.getLayer('dnp3dl'))map.addLayer(lay)},remove:function(){if(map.getLayer('dnp3dl'))map.removeLayer('dnp3dl')}}};
