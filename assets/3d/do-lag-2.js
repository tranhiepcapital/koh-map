
(function(){if(!/[?&]dolag=1/.test(location.search))return;var n=0,t=setInterval(function(){var m=window.__bdgMap,A=window.__bdg3d;if(++n>300)clearInterval(t);if(!m||!A||!m.loaded||!m.loaded())return;clearInterval(t);
var o=document.createElement('div');o.style.cssText='position:fixed;z-index:99999;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;color:#111;font:16px/1.5 Inter,system-ui,sans-serif;padding:20px 24px;border-radius:14px;box-shadow:0 8px 40px rgba(0,0,0,.35);max-width:min(92vw,720px);max-height:86vh;overflow:auto;white-space:pre-wrap';o.textContent='Đang đo độ mượt, khoảng 50 giây. Anh để yên trang này giúp em.';document.body.appendChild(o);
var N=String.fromCharCode(10),R=[],gl=m.painter.context.gl,g='?';try{var e=gl.getExtension('WEBGL_debug_renderer_info');g=e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}catch(x){}
function cho(s){return new Promise(function(r){setTimeout(r,s)})}
function lop(f,v){m.getLayersOrder().forEach(function(i){var l=m.getLayer(i);if(l&&f(l,i)){if(v==='none'&&l.visibility!=='none'){l.__dl=1;m.setLayoutProperty(i,'visibility','none')}else if(v!=='none'&&l.__dl){l.__dl=0;m.setLayoutProperty(i,'visibility','visible')}}})}
function cpu(){var t=performance.now(),x=0;for(var i=0;i<2e7;i++)x+=Math.sqrt(i);return Math.round(performance.now()-t)}
function do1(ten){var k=0,rk=0,d=[],l=0,pr=[],vt=0,t0=0,b0=0,xong,P=new Promise(function(r){xong=r}),f=function(){rk++;pr.push(m.painter.pixelRatio)},rr=m._render;
m._render=function(a){var t=performance.now(),r=rr.call(this,a);vt+=performance.now()-t;return r};
function v(){var w=performance.now();if(!t0){t0=w;b0=m.getBearing()}if(l)d.push(w-l);l=w;k++;var e=w-t0;if(e<4000){if(!m.isMoving())m.easeTo({bearing:b0+70,duration:Math.max(50,4000-e),easing:function(x){return x}});requestAnimationFrame(v)}else{m.off('render',f);delete m._render;d.sort(function(a,b){return a-b});
R.push(ten+': '+(k/(e/1000)).toFixed(1)+' hình/giây (bản đồ vẽ '+rk+' lần, mỗi lần '+(rk?Math.round(vt/rk):0)+' ms), khung chậm nhất '+Math.round(d[d.length-1]||0)+' ms, độ nét '+(pr.length?Math.min.apply(null,pr).toFixed(2):'?'));o.textContent='Đang đo độ mượt ('+R.length+'/7). Anh để yên trang này giúp em.';setTimeout(xong,500)}}
cho(600).then(function(){m.on('render',f);requestAnimationFrame(v)});return P}
function mh(){var k=0,s=performance.now();return new Promise(function(r){(function v(){k++;if(performance.now()-s<1000)requestAnimationFrame(v);else r(k)})()})}
var hz=0,cu=function(l){return l.type==='custom'};
var cp=0;mh().then(function(h){hz=h;cp=cpu();A.go('center');return cho(11000)}).then(function(){return do1('1. Đủ mọi thứ')})
.then(function(){lop(function(l,i){return i==='dnptiq'},'none');return do1('2. Tắt cảnh quanh dự án')})
.then(function(){lop(cu,'none');return do1('3. Tắt hết mô hình 3D')})
.then(function(){lop(function(l){return l.type==='raster'},'none');return do1('4. Tắt thêm màu quy hoạch')})
.then(function(){lop(function(l){return l.type==='symbol'},'none');return do1('5. Tắt thêm chữ trên bản đồ')})
.then(function(){lop(function(l){return l.type==='line'||l.type==='fill'||l.type==='fill-extrusion'},'none');return do1('6. Chỉ còn nền trống')})
.then(function(){lop(cu,'x');return do1('7. Chỉ mô hình 3D, không bản đồ nền')})
.then(function(){lop(function(){return 1},'x');var c=m.getCanvas();
o.textContent='KẾT QUẢ ĐO, anh chụp màn hình này gửi em:'+N+N+R.join(N)+N+N+'Card hình: '+g+N+'Khung vẽ: '+c.width+' x '+c.height+', tỉ lệ điểm ảnh '+(window.devicePixelRatio||1)+', màn hình '+hz+' Hz'+N+'Nhân máy: '+(navigator.hardwareConcurrency||'?')+', bộ nhớ: '+(navigator.deviceMemory||'?')+' GB'+N+'Sức máy lúc đo: '+cp+' ms (máy rảnh thường dưới 60 ms; cao hơn nhiều là máy đang bận việc khác)'+N+(navigator.userAgent.match(/Chrome.[0-9]+/)||[''])[0]+N+N;
var b=document.createElement('button');b.type='button';b.textContent='Đóng';b.style.cssText='font:inherit;padding:8px 18px;border-radius:10px;border:0;background:#111;color:#fff;cursor:pointer';b.onclick=function(){o.remove()};o.appendChild(b);window.__dolag=R})},200)})();
