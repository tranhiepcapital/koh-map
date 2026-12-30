(function(){var F=window.fetch,C={};if(!F||window.__bdgTT)return;window.__bdgTT=1;window.fetch=function(u,o){if(typeof u==='string'&&(u==='./assets/data/doan.json'||u==='/api/ban-do-gia/diem')&&(!o||!o.method||String(o.method).toUpperCase()==='GET')){var e=C[u],t=Date.now();if(!e||t-e.t>60000){e=C[u]={t:t,p:F.call(window,new Request(u,{credentials:'same-origin'}))};e.p.catch(function(){delete C[u]})}return e.p.then(function(r){return r.clone()})}return F.apply(this,arguments)};try{fetch('./assets/data/doan.json')}catch(e){}})();(function(){var K=null,P=0;function cl(){if(!K)return;K.remove();K=null;document.documentElement.style.overflow='';if(P){P=0;try{history.back()}catch(x){}}}
function op(u){cl();if(!document.getElementById('bdgpks')){var st=document.createElement('style');st.id='bdgpks';st.textContent='.bdg-pk{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}.bdg-pkb{position:relative;width:100%;height:92dvh;background:#fff;border-radius:16px 16px 0 0;display:flex;flex-direction:column;overflow:hidden;animation:bdgpku .22s ease-out}.bdg-pkh{display:flex;align-items:center;gap:4px;height:52px;padding:0 4px 0 16px;border-bottom:1px solid #E4E6EB;flex:none}.bdg-pkh b{flex:1;font:600 15px Inter,sans-serif;color:#111}.bdg-pkh a{font:500 14px Inter,sans-serif;color:#111;padding:11px 10px;text-decoration:none}.bdg-pkx{width:44px;height:44px;border:0;background:none;font-size:28px;line-height:1;color:#111;cursor:pointer}.bdg-pkx:focus-visible,.bdg-pkh a:focus-visible{outline:2px solid #111;outline-offset:-2px;border-radius:8px}.bdg-pkb iframe{flex:1;width:100%;border:0;background:#fff}@keyframes bdgpku{from{transform:translateY(48px);opacity:.6}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){.bdg-pkb{animation:none}}';document.head.appendChild(st)}
K=document.createElement('div');K.className='bdg-pk';K.innerHTML='<div class="bdg-pkb" role="dialog" aria-modal="true" aria-label="Chi tiết căn"><div class="bdg-pkh"><b>Chi tiết căn</b><a href="#">Mở trang</a><button type="button" class="bdg-pkx" aria-label="Đóng">×</button></div><iframe title="Chi tiết căn"></iframe></div>';
if(u==='/dong-gop'){K.querySelector('.bdg-pkb').setAttribute('aria-label','Đóng góp');K.querySelector('.bdg-pkh b').textContent='Đóng góp';K.querySelector('iframe').title='Đóng góp';K.querySelector('.bdg-pkh a').remove()}else K.querySelector('.bdg-pkh a').href=u;K.querySelector('iframe').src=u+(u.indexOf('?')<0?'?':'&')+'peek=1';K.addEventListener('click',function(e){if(e.target===K)cl()});K.querySelector('.bdg-pkx').onclick=cl;document.body.appendChild(K);document.documentElement.style.overflow='hidden';try{history.pushState({bdgpk:1},'');P=1}catch(x){}try{K.querySelector('.bdg-pkx').focus({preventScroll:true})}catch(x){}}
addEventListener('popstate',function(){if(K){P=0;cl()}});addEventListener('keydown',function(e){if(e.key==='Escape'&&K)cl()});
document.addEventListener('click',function(e){if(innerWidth>=760||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('#bdg a.bdg-gop');if(!a)return;e.preventDefault();e.stopImmediatePropagation();if(!K)op('/dong-gop')},true);document.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||innerWidth>=760)return;var a=e.target.closest&&e.target.closest('.maplibregl-popup a[data-peek]');if(!a)return;e.preventDefault();op(a.getAttribute('data-peek'))})})();
(function(){
var COL=['#F6D9A8','#F0B46E','#E58B45','#CF5F2E','#A8371F','#6B1A12'],BR=[200,300,400,550,750];
var sec=document.getElementById('bdg'),box=document.getElementById('bdgm');if(!sec||!box)return;
var sw=COL.map(function(c){return '<i style="background:'+c+'"></i>'}).join('');
document.getElementById('bdgsc').innerHTML=sw;
(function(){var B=document.body,sec=document.getElementById('bdg'),T=0,L=/(^| )(kohQuiet|gtnvq|hdh)(?= |$)/g,k=function(){return (B.className.match(L)||[]).join()},cu=k();if(!sec||!window.MutationObserver)return;new MutationObserver(function(){var m=k();if(m===cu)return;cu=m;sec.classList.add('truot');clearTimeout(T);T=setTimeout(function(){sec.classList.remove('truot')},380)}).observe(B,{attributes:true,attributeFilter:['class']})})();var fi=document.getElementById('bdgfi'),fx=document.getElementById('bdgfx');if(fi&&fx)fi.onclick=function(){var o=fx.hidden;fx.hidden=!o;fi.setAttribute('aria-expanded',o?'true':'false')};(function(){var s=document.getElementById('bdg'),x=function(){clearTimeout(t);s.classList.add('ngan');try{localStorage.setItem('koh_bdg_ng','1')}catch(e){}},t=setTimeout(x,5000);s.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'&&e.target.tagName==='CANVAS')x()},{passive:true})})();
(function(){var s=document.getElementById('bdg'),R=0;if(!s||!window.MutationObserver)return;function dat(){R=0;var n=s.querySelector('.gtnvn');if(!n||innerWidth<701)return;var b=s.getBoundingClientRect(),m=0;[].forEach.call(s.querySelectorAll('.d3x,.maplibregl-ctrl-bottom-right'),function(e){var r=e.getBoundingClientRect();if(r.width>20&&r.bottom>b.bottom-70&&r.bottom-r.top<70&&getComputedStyle(e).visibility!=='hidden')m=m?Math.min(m,r.left):r.left});var ngang=innerHeight<=500&&matchMedia('(pointer:coarse)').matches;if(ngang){var kk=s.querySelector('.d3k'),cc=s.querySelector('.maplibregl-ctrl-bottom-right'),x3=s.querySelector('.d3x'),kr=kk&&kk.getBoundingClientRect(),cr=cc&&cc.getBoundingClientRect();m=kr&&kr.width?kr.left:cr&&cr.width?[].reduce.call(cc.children,function(v,e){var r=e.getBoundingClientRect();return r.width?Math.min(v,r.left):v},cr.right):0;var np=Math.round(b.width-m+b.left+8)+'px';if(m&&s.style.getPropertyValue('--ngp')!==np)s.style.setProperty('--ngp',np);if(m&&x3&&x3.offsetWidth)m-=x3.offsetWidth+8}if(!m)return;m-=b.left;var g=ngang||m-108<520,len=!ngang&&g&&m-48<520;s.classList.toggle('gtpg',g);var p=Math.round(b.width-m+(len?-40:8))+'px',q=len?'58px':'10px';if(s.style.getPropertyValue('--gtp')!==p)s.style.setProperty('--gtp',p);if(s.style.getPropertyValue('--gtpb')!==q)s.style.setProperty('--gtpb',q)}function xin(){if(!R)R=requestAnimationFrame(dat)}new MutationObserver(xin).observe(s,{attributes:true,attributeFilter:['class'],childList:true});addEventListener('resize',xin);var v=0,h=setInterval(function(){var o=s.querySelectorAll('.d3x,.vgh,.maplibregl-ctrl-bottom-right');if(o.length&&window.ResizeObserver){var ro=new ResizeObserver(xin);[].forEach.call(o,function(e){ro.observe(e)});if(s.querySelector('.d3x'))clearInterval(h)}if(++v>40)clearInterval(h)},1500)})();(function(){var s=document.getElementById('bdg'),q=window.matchMedia&&matchMedia('(min-width:701px) and (max-height:500px) and (pointer:coarse)');if(!s||!q)return;function thu(){if(!q.matches)return;var n=0,h=setInterval(function(){['.bdg-tim:not(.mn) .tim-h','#kvp .kvp-cl'].forEach(function(k){var e=s.querySelector(k);if(e&&e.getClientRects().length)e.click()});if(++n>5||!q.matches)clearInterval(h)},400)}function gon(){if(!q.matches)return;var A=window.__bdg3d,c=s.querySelector('.d3c');if(c&&c.getClientRects().length&&A&&A.thu)A.thu();var b=s.querySelector('.bdg-tim:not(.mn) .tim-h');if(b&&b.getClientRects().length)b.click()}s.addEventListener('click',function(e){/* chon xong mot muc, mo bang du an hay goi tro ly thi thu cot trai */if(e.target.closest&&e.target.closest('.d3c [data-i],.n3p .n3l button'))setTimeout(gon,300)});var cu='';new MutationObserver(function(){var k=/ (d3ko|gtnvo)(?= )/.test(' '+s.className+' ')+'';if(k!==cu){cu=k;if(k==='true')setTimeout(gon,60)}}).observe(s,{attributes:true,attributeFilter:['class']});thu();if(q.addEventListener)q.addEventListener('change',thu)})();(function(){var s=document.getElementById('bdg'),d=false,mo=false;if(!s||!window.MutationObserver)return;function lg(){return s.querySelector('.qh-lg')}var sg=false;function xem(){var v=s.classList.contains('d3'),h=s.classList.contains('qhon')&&!s.classList.contains('tiqd'),tat=sg&&!h;sg=h;if(v===d){if(v&&tat){s.__opd=false;var k=s.querySelector('.qh-lg:not(.mn) .qh-lx');if(k)k.click()}return}d=v;s.__opd=false;var g=lg(),b=g&&g.querySelector('.qh-lx');if(!b)return;g.hidden=!v&&!s.classList.contains('qhon');if(v){mo=!g.classList.contains('mn');if(mo)b.click()}else if(mo){mo=false;if(g.classList.contains('mn')&&innerWidth>700)b.click()}}new MutationObserver(xem).observe(s,{attributes:true,attributeFilter:['class']});s.addEventListener('click',function(e){if(d&&e.target.closest&&e.target.closest('.qh-lg'))setTimeout(function(){var g=lg();var A=window.__bdg3d;if(d&&g&&!g.classList.contains('mn')){if(A&&A.moqh)A.moqh();if(s.__qhm)s.__qhm()}},0)});xem()})();var map=null,MEM=false,show={sale:false,sold:false},PTS=null,loaded=false,LOGIN='/tin-cua-toi/vao?ret='+encodeURIComponent(location.origin+'/auth/nhan?r=/koh-map');
function ls(k,v){try{if(v!=null)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}}
function fit(){var tb=document.querySelector('.tabbar'),bh=tb&&getComputedStyle(tb).display!=='none'?tb.offsetHeight:0;var top=sec.getBoundingClientRect().top+(window.scrollY||0);sec.style.height=Math.max(440,innerHeight-top-bh)+'px';if(map)map.resize()}
var mq=window.matchMedia?matchMedia('(max-width:700px)'):{matches:false};
fit();addEventListener('resize',fit);document.addEventListener('DOMContentLoaded',fit);addEventListener('load',fit);
var fm=function(v){return v>=1000?(v/1000).toFixed(1).replace('.',',')+' tỷ':v+' triệu'};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
window.__bdgLyK=function(){var m=MEM,p=PTS;MEM=false;PTS=0;ly();MEM=m;PTS=p};function ly(){var h='';if(MEM){h+='<button type="button" class="bdg-c" data-k="sale" aria-pressed="'+show.sale+'"><i class="sale"></i>Căn đang bán</button><button type="button" class="bdg-c" data-k="sold" aria-pressed="'+show.sold+'"><i class="sold"></i>Căn đã bán</button>'}else if(MEM===false&&PTS===0){h+='<a class="bdg-c" href="'+LOGIN+'" aria-label="Đăng nhập để xem từng căn trên bản đồ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Xem từng căn</a>'}document.getElementById('bdgly').innerHTML=h;
[].forEach.call(document.querySelectorAll('#bdgly button'),function(b){b.onclick=function(e){var k=b.dataset.k;show[k]=!show[k];ly();vis();if(k==='sale'&&!show.sale&&e&&e.isTrusted&&window.__bdgRon)window.__bdgRon(false)}})}window.__bdgBan=function(v){if(show.sale===v&&!(v&&show.sold))return;show.sale=v;if(v)show.sold=false;ly();vis()};
function vis(){if(!map||!map.getLayer('p-sale'))return;map.setLayoutProperty('p-sale','visibility',show.sale?'visible':'none');map.setLayoutProperty('p-sold','visibility',show.sold?'visible':'none')}
/* ranh gioi: Khong / Quan cu / Phuong moi */
var RG={q:{u:'./assets/data/quan-cu.json',d:'Ranh giới 24 quận, huyện trước khi sắp xếp. Tên quận trên trang theo ranh giới này.'},p:{u:'./assets/data/phuong-moi.json',d:'Ranh giới phường, xã mới từ ngày 1/7/2025.'}},RGD={},rgk=ls('koh_bdg_rg')||'',LBLF=null,HL=null;
if(!RG[rgk])rgk='';
function rgUi(){[].forEach.call(document.querySelectorAll('#bdgch [data-r]'),function(b){b.setAttribute('aria-pressed',b.dataset.r===rgk?'true':'false')});}
[].forEach.call(document.querySelectorAll('#bdgch [data-r]'),function(b){b.onclick=function(){rgk=rgk===b.dataset.r?'':b.dataset.r;ls('koh_bdg_rg',rgk);rgUi();rgShow()}});rgUi();
function rgAdd(k){var d=RGD[k];if(!map||!loaded||!d||map.getSource('rg-'+k))return;var bf=map.getLayer('s-case')?'s-case':undefined,cl='#2F3440',PAL=['#5B84D6','#3FA89A','#9A74D6','#47B0D6','#D46FA8','#93A84A','#7887A8','#3F8F5A'],FC=['match',['get','c']];PAL.forEach(function(x,j){FC.push(j,x)});FC.push('#7F8FB0');
map.addSource('rg-'+k,{type:'geojson',data:d.a,promoteId:'i',attribution:'Ranh giới © OpenStreetMap'});map.addSource('rgl-'+k,{type:'geojson',data:d.l});
map.addLayer({id:'rg-'+k+'-f',type:'fill',source:'rg-'+k,paint:{'fill-color':FC,'fill-opacity':['case',['boolean',['feature-state','hl'],false],0.24,0.085]}},bf);
map.addLayer({id:'rg-'+k+'-l',type:'line',source:'rg-'+k,layout:{'line-join':'round'},paint:{'line-color':cl,'line-opacity':0.38,'line-width':['interpolate',['linear'],['zoom'],10,1,14,1.8,17,2.4]}},bf);
var lo={'text-field':['get','n'],'text-size':['interpolate',['linear'],['zoom'],10,11,14,14],'text-max-width':8,'text-padding':4,'text-allow-overlap':false};if(LBLF)lo['text-font']=LBLF;
map.addLayer({id:'rg-'+k+'-t',type:'symbol',source:'rgl-'+k,minzoom:k==='q'?9:11.5,layout:Object.assign({'text-font':['Noto Sans Regular']},lo),paint:{'text-color':'#1F2329','text-halo-color':'rgba(255,255,255,.92)','text-halo-width':1.6}})}
function rgShow(){['q','p'].forEach(function(k){['f','b','l','t'].forEach(function(s){var id='rg-'+k+'-'+s;if(map&&map.getLayer(id))map.setLayoutProperty(id,'visibility',k===rgk?'visible':'none')})});if(HL&&map){try{map.setFeatureState(HL,{hl:false})}catch(x){}HL=null}
if(!rgk||!map)return;var k=rgk;if(RGD[k]){rgAdd(k);return}var n=document.getElementById('bdgrn');if(n)n.textContent='Đang tải ranh giới…';
fetch(RG[k].u).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){RGD[k]=d;if(rgk===k){rgUi();rgShow()}}).catch(function(){if(n&&rgk===k)n.textContent='Chưa tải được ranh giới. Anh chị thử lại sau nhé.'})}

var MT_L1=[[[106.69689,10.77013],[106.69757,10.77077],[106.69956,10.77285]],[[106.69682,10.77025],[106.69956,10.77306]],[[106.72153,10.79833],[106.71835,10.79789],[106.71776,10.7977],[106.7173,10.79743],[106.71599,10.79641],[106.71466,10.79537],[106.71426,10.79498],[106.71383,10.79431],[106.71359,10.79358],[106.71354,10.79317],[106.71343,10.79067],[106.71331,10.7898]],[[106.71327,10.7898],[106.7134,10.79068],[106.71347,10.79275],[106.71355,10.79359],[106.71379,10.79432],[106.71423,10.79499],[106.71464,10.7954],[106.71596,10.79645],[106.71725,10.79743],[106.71774,10.79772],[106.71835,10.79792],[106.72153,10.79836]],[[106.69888,10.77234],[106.70175,10.7753],[106.70308,10.77642],[106.70835,10.78208],[106.71163,10.78549]],[[106.69888,10.77216],[106.70189,10.7752],[106.7032,10.77631],[106.71166,10.78547]],[[106.71163,10.78549],[106.71232,10.78631],[106.71248,10.78657],[106.71274,10.78715],[106.71287,10.78768],[106.71338,10.79048]],[[106.71342,10.79048],[106.7129,10.78767],[106.71269,10.78693],[106.71235,10.78629],[106.71166,10.78547]],[[106.72085,10.79827],[106.72435,10.79876],[106.74071,10.80184],[106.74161,10.80209],[106.74351,10.80243]],[[106.74351,10.80232],[106.72533,10.7989],[106.72085,10.79823]],[[106.74282,10.80231],[106.74872,10.80343],[106.7492,10.80357],[106.75092,10.80431],[106.75138,10.80454],[106.75185,10.80486],[106.75237,10.80529],[106.75353,10.8065],[106.75433,10.80715],[106.75462,10.80751],[106.75543,10.80887],[106.7558,10.80967],[106.75613,10.81074],[106.75638,10.81206]],[[106.75642,10.81206],[106.75617,10.81074],[106.75597,10.81002],[106.75546,10.80886],[106.75488,10.80786],[106.75435,10.80712],[106.75328,10.80622],[106.7524,10.80527],[106.75187,10.80483],[106.75093,10.80428],[106.74921,10.80355],[106.74875,10.8034],[106.74643,10.80294],[106.74503,10.8026],[106.74282,10.80219]],[[106.76448,10.83364],[106.75961,10.82502],[106.75911,10.824],[106.75875,10.82313],[106.75837,10.82204],[106.75781,10.8198],[106.7563,10.81139]],[[106.75625,10.81139],[106.75772,10.8195],[106.75812,10.82129],[106.75852,10.82261],[106.75889,10.8236],[106.75957,10.82503],[106.76443,10.83364]],[[106.76548,10.83542],[106.7641,10.83297]],[[106.76405,10.83297],[106.76548,10.8355]],[[106.76479,10.83429],[106.77194,10.84697],[106.77266,10.84815],[106.77319,10.84889],[106.77435,10.85012],[106.77555,10.85112],[106.7767,10.85186],[106.78236,10.85522]],[[106.78246,10.85522],[106.77592,10.85133],[106.77476,10.85046],[106.77407,10.84981],[106.77322,10.84886],[106.77246,10.84779],[106.77197,10.84695],[106.76479,10.83421]],[[106.78745,10.85816],[106.78131,10.85455]],[[106.78121,10.85455],[106.78745,10.85821]],[[106.78677,10.85781],[106.79371,10.86186],[106.80076,10.86606],[106.80246,10.86708],[106.80356,10.86785],[106.80492,10.869],[106.80553,10.86961],[106.8061,10.87026],[106.80674,10.87105],[106.80943,10.87474]],[[106.80943,10.87466],[106.80676,10.87103],[106.80613,10.87024],[106.80494,10.86897],[106.80426,10.86837],[106.80304,10.86741],[106.80182,10.86665],[106.79372,10.86182],[106.78677,10.85776]],[[106.80874,10.87379],[106.80995,10.87544],[106.81038,10.87592],[106.81072,10.87616],[106.81196,10.8768]],[[106.81204,10.8768],[106.81075,10.87612],[106.8104,10.87587],[106.80998,10.87542],[106.80874,10.87373]],[[106.81582,10.88163],[106.81547,10.88128],[106.81475,10.88034],[106.81234,10.87705],[106.8119,10.8767],[106.81076,10.87613]],[[106.81068,10.87613],[106.81188,10.87674],[106.81232,10.87709],[106.81252,10.8773],[106.8144,10.88008],[106.81472,10.88039],[106.81542,10.8813],[106.8158,10.88166]]],MT_L2=[[106.69709,10.77114],[106.69401,10.77128],[106.6935,10.7714],[106.68025,10.77857],[106.66221,10.78823],[106.65583,10.79155],[106.63728,10.8015],[106.63688,10.80176],[106.63666,10.80198],[106.63628,10.80277],[106.63305,10.81285],[106.63253,10.81431],[106.63016,10.82212],[106.62967,10.82301],[106.62779,10.82475]],MT_ST=[["Ga Bến Thành",106.69774,10.77094],["Ga Nhà hát Thành phố",106.70184,10.7753],["Ga Ba Son",106.70818,10.78182],["Ga Công viên Văn Thánh",106.71551,10.79605],["Ga Tân Cảng",106.72324,10.79859],["Ga Thảo Điền",106.73365,10.80048],["Ga An Phú",106.74225,10.80213],["Ga Rạch Chiếc",106.75528,10.80855],["Ga Phước Long",106.75818,10.82144],["Ga Bình Thái",106.76389,10.83265],["Ga Thủ Đức",106.77165,10.8464],["Ga Khu Công nghệ cao",106.78884,10.85899],["Ga Đại học Quốc gia",106.8012,10.8663],["Ga Bến xe Suối Tiên",106.81409,10.87955]],MT_S2=[["Ga Tao Đàn",106.69023,10.77317],["Ga Dân Chủ",106.68166,10.77781],["Ga Hòa Hưng",106.67387,10.78199],["Ga Lê Thị Riêng",106.66596,10.78622],["Ga Phạm Văn Hai",106.66009,10.78934],["Ga Bảy Hiền",106.65337,10.79287],["Ga Nguyễn Hồng Đào",106.64376,10.79802],["Ga Bà Quẹo",106.6353,10.80582],["Ga Phạm Văn Bạch",106.63305,10.81285],["Ga Tân Bình",106.63021,10.82195]],mtOn=ls('koh_bdg_mt')==='1',MT_L2G='Bến Thành, Tao Đàn, Dân Chủ, Hòa Hưng, Lê Thị Riêng, Phạm Văn Hai, Bảy Hiền, Nguyễn Hồng Đào, Bà Quẹo, Phạm Văn Bạch, Tân Bình';
function mtUi(){var b=document.querySelector('#bdgch [data-m]');if(b)b.setAttribute('aria-pressed',mtOn?'true':'false')}
(function(){var b=document.querySelector('#bdgch [data-m]');if(b)b.onclick=function(){mtOn=!mtOn;ls('koh_bdg_mt',mtOn?'1':'0');mtUi();if(mtOn&&mtPick.onchange)mtPick.onchange();else mtShow();if(!mtOn)try{pop.remove()}catch(x){}};mtUi()})();
var mtChoice='active', mtPick=document.createElement('select');

mtPick.setAttribute('aria-label','Chọn tuyến metro để xem toàn tuyến');
mtPick.className='bdg-c';mtPick.style.cssText='pointer-events:auto;width:112px;flex:0 0 112px;padding:6px;border:1px solid #ddd;background:white;color:#20252b;cursor:pointer;min-height:34px';
function mtOption(parent,v,n){var o=document.createElement('option');o.value=v;o.textContent=n;parent.appendChild(o)}
mtOption(mtPick,'active','Tuyến 1 · 2 · 6');mtOption(mtPick,'1','1 · Bến Thành – Suối Tiên');mtOption(mtPick,'2','2 · Thủ Thiêm – Tham Lương');mtOption(mtPick,'6','6 · Bà Quẹo – Phú Hữu');mtOption(mtPick,'q','Tuyến quy hoạch khác');
function railSnap(s,parts){
 var best=Infinity,out;
 parts.forEach(function(ps){for(var i=1;i<ps.length;i++){
 var a=ps[i-1],b=ps[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.min(1,Math.max(0,((s[1]-a[0])*dx+(s[2]-a[1])*dy)/(dx*dx+dy*dy||1))),x=a[0]+dx*t,y=a[1]+dy*t,dist=Math.hypot(x-s[1],y-s[2]);
 if(dist<best){out=[s[0],x,y];best=dist}
 }});return out||s
}
MT_ST=MT_ST.map(function(s){return railSnap(s,MT_L1)});
MT_S2=MT_S2.map(function(s){return railSnap(s,[MT_L2])});
MT_L2[0]=MT_ST[0].slice(1);
var MT_L2E=[[106.74536,10.78679],[106.74339,10.78579],[106.74259,10.78529],[106.74178,10.78469],[106.74107,10.78394],[106.74024,10.78252],[106.73995,10.78219],[106.73972,10.78203],[106.72274,10.77326],[106.72007,10.77215],[106.71911,10.77213],[106.7183,10.7722],[106.717,10.77215],[106.71388,10.77172],[106.71299,10.77153],[106.7117,10.77088],[106.71053,10.77067],[106.70981,10.77064],[106.70457,10.77077]].concat([MT_L2[0]]),MT_S2E=[["Ga Thủ Thiêm",106.74536,10.78679],["Ga Bình Khánh",106.73774,10.78101],["Ga Bệnh viện Quốc tế",106.72875,10.77636],["Ga Cung Thiếu nhi",106.72274,10.77326],["Ga Tố Hữu",106.7159,10.772],["Ga Hàm Nghi",106.70457,10.77077]],MT_L6=[[106.6367,10.80119],[106.63629,10.80197],[106.63564,10.80385],[106.63516,10.80539],[106.63501,10.80613],[106.63502,10.80656],[106.63524,10.80738],[106.63558,10.80792],[106.63611,10.80851],[106.6366,10.80882],[106.63699,10.80894],[106.63747,10.80894],[106.63875,10.8087],[106.63944,10.80846],[106.63978,10.80841],[106.64099,10.80852],[106.64489,10.80971],[106.64746,10.8102],[106.65695,10.81392],[106.66044,10.81494],[106.66139,10.81504],[106.66572,10.81461],[106.66654,10.81422],[106.66761,10.81354],[106.66836,10.81327],[106.67199,10.81298],[106.675,10.81369],[106.67566,10.81379],[106.67913,10.81405],[106.67943,10.81411],[106.6806,10.81453],[106.68423,10.81668],[106.68838,10.81895],[106.68935,10.81937],[106.69674,10.82139],[106.69804,10.82193],[106.69862,10.82211],[106.70051,10.82239],[106.70449,10.82344],[106.70713,10.82481],[106.71366,10.82643],[106.7175,10.8268],[106.71933,10.82734],[106.72111,10.82816],[106.72175,10.82856],[106.7247,10.83089],[106.73302,10.8377],[106.73365,10.83812],[106.73521,10.83841],[106.7401,10.83899],[106.74188,10.83944],[106.74458,10.83914],[106.74727,10.83827],[106.75333,10.83423],[106.76067,10.8301],[106.76148,10.82988],[106.76203,10.82986],[106.76249,10.82993],[106.76329,10.83029],[106.7638,10.83063],[106.76416,10.831],[106.76565,10.83374],[106.76612,10.83433],[106.76658,10.83476],[106.76716,10.83503],[106.76797,10.83529],[106.76844,10.83539],[106.76905,10.83544],[106.76935,10.8354],[106.77224,10.83453],[106.77365,10.83391],[106.77471,10.83333],[106.77563,10.8327],[106.77631,10.83217],[106.78132,10.82743],[106.78224,10.82666],[106.78986,10.82136],[106.79093,10.82049],[106.79144,10.81983],[106.79163,10.81946],[106.79184,10.81861],[106.79248,10.81376],[106.79257,10.81241],[106.79258,10.81188],[106.79231,10.81022],[106.79224,10.8094],[106.79258,10.79437],[106.7926,10.79142]],MT_S6=[["Ga Bà Quẹo",106.63564,10.80385],["Ga Nhà ga T3",106.64975,10.8111],["Ga Tân Sơn Nhất",106.66407,10.81477],["Ga Công viên Gia Định",106.67662,10.81386],["Ga Gò Vấp",106.68423,10.81668],["Ga Phan Văn Trị",106.69273,10.82029],["Ga Nguyễn Xí",106.70324,10.82311],["Ga Cầu Bình Lợi",106.71345,10.82638],["Ga Bình Triệu",106.72856,10.83405],["Ga Cầu Gò Dưa",106.73856,10.83881],["Ga Linh Đông",106.7473,10.83825],["Ga Bình Thái",106.7648,10.83217],["Ga Tăng Nhơn Phú",106.78058,10.82813],["Ga Khu Công nghệ cao",106.79067,10.8207],["Ga Cầu Phú Hữu",106.79256,10.81255],["Ga Liên Phường",106.7923,10.80684],["Ga Phú Hữu",106.79259,10.7935]],MT_Q=[["3","Tuyến 3 An Hạ – Hiệp Bình Phước","Tân Kiên, Kinh Dương Vương, Hồng Bàng, Ngã sáu Cộng Hòa, Tao Đàn, Hồ Con Rùa, Thị Nghè, Hàng Xanh, Bến xe Miền Đông cũ, Hiệp Bình (theo bản đồ quy hoạch chung đang lưu hành, vẽ gần đúng)",[[106.5815,10.7249],[106.5902,10.7146],[106.5962,10.7055],[106.5984,10.7088],[106.6014,10.7237],[106.6069,10.7317],[106.613,10.7377],[106.6183,10.7412],[106.624,10.7462],[106.6332,10.7533],[106.6435,10.7548],[106.6526,10.7513],[106.6572,10.7546],[106.663,10.7565],[106.6734,10.7606],[106.6819,10.7656],[106.6852,10.7683],[106.6904,10.7746],[106.6959,10.7827],[106.7008,10.7881],[106.7054,10.7905],[106.7114,10.8022],[106.7105,10.8153],[106.7223,10.829],[106.7191,10.8498]]],["TDM","Tuyến Thủ Dầu Một – Tao Đàn","Nguyễn Thị Minh Khai, Xô Viết Nghệ Tĩnh, Quốc lộ 13, Đại lộ Bình Dương, Phạm Ngọc Thạch, đến ga C0 đường Hùng Vương, phường Bình Dương. Dài 33,2 km, 24 ga. TP chấp thuận hướng tuyến 10/2026, dự kiến khởi công 2026, xong 2030 (vẽ gần đúng)",[[106.68721,10.77123],[106.70447,10.78958],[106.70612,10.79102],[106.70782,10.79311],[106.70895,10.79431],[106.71017,10.7958],[106.71079,10.79733],[106.71113,10.79866],[106.71149,10.8033],[106.71168,10.80786],[106.71217,10.80938],[106.71231,10.80997],[106.71316,10.81674],[106.71394,10.81901],[106.71459,10.8244],[106.71469,10.82536],[106.71459,10.82849],[106.71424,10.8355],[106.71457,10.83624],[106.7151,10.83689],[106.7161,10.83788],[106.71681,10.83834],[106.718,10.83888],[106.72068,10.84025],[106.72132,10.84068],[106.72268,10.84184],[106.72364,10.84279],[106.72446,10.84376],[106.72491,10.84467],[106.72844,10.86021],[106.72849,10.86086],[106.72831,10.8619],[106.72804,10.86266],[106.7254,10.8671],[106.71031,10.89343],[106.70988,10.89465],[106.70959,10.89593],[106.70957,10.8965],[106.70977,10.89795],[106.71015,10.89916],[106.71166,10.90179],[106.71214,10.90283],[106.71243,10.90402],[106.71337,10.9212],[106.71297,10.92343],[106.71226,10.92591],[106.71086,10.9313],[106.70688,10.94824],[106.70667,10.94904],[106.70611,10.95036],[106.70558,10.95127],[106.70495,10.95216],[106.70447,10.9527],[106.69912,10.95799],[106.6981,10.95893],[106.69735,10.95949],[106.6959,10.96034],[106.68131,10.96719],[106.67799,10.96909],[106.6723,10.97208],[106.67084,10.97312],[106.67043,10.9736],[106.66818,10.97825],[106.66704,10.98078],[106.66679,10.98145],[106.66596,10.98481],[106.66571,10.98564],[106.6631,10.9907],[106.66275,10.99103],[106.66242,10.99123],[106.65973,10.99218],[106.65764,10.99346],[106.65719,10.99406],[106.6567,10.9952],[106.65658,10.99584],[106.65659,10.99645],[106.65688,10.99726],[106.65718,10.99766],[106.65926,10.99964],[106.65978,11.00006],[106.66151,11.00109],[106.66381,11.00234],[106.66506,11.00328],[106.66562,11.0039],[106.66908,11.00854],[106.67113,11.01007],[106.67413,11.01211],[106.67501,11.01291],[106.67524,11.0133],[106.67546,11.01394],[106.67747,11.02314]]],["BD1","Tuyến TP mới Bình Dương – Suối Tiên","Hùng Vương, Mỹ Phước – Tân Vạn, Lê Hồng Phong qua Dĩ An, Đông Hòa, Bình Thắng, đến Suối Tiên nối tuyến 1. Dài 30,7 km, 19 ga, đi trên cao. Đang trình duyệt, dự kiến khởi công 2026 (vẽ gần đúng)",[[106.71224,11.0678],[106.70573,11.06651],[106.70527,11.06646],[106.69657,11.06659],[106.69501,11.06637],[106.69252,11.06584],[106.69221,11.06572],[106.69187,11.06546],[106.689,11.06174],[106.68661,11.05828],[106.67644,11.04406],[106.67635,11.04383],[106.67615,11.04284],[106.6763,11.04165],[106.67898,11.03417],[106.67923,11.03276],[106.67923,11.03161],[106.67916,11.03107],[106.67813,11.02642],[106.67787,11.02527],[106.67759,11.02442],[106.67519,11.01347],[106.67492,11.01175],[106.67366,11.00527],[106.67365,11.00434],[106.67389,11.00355],[106.67407,11.0033],[106.67432,11.00311],[106.681,10.99867],[106.68289,10.9969],[106.68361,10.99604],[106.69027,10.98718],[106.69127,10.98622],[106.69294,10.98506],[106.69353,10.98478],[106.69692,10.98341],[106.69775,10.98298],[106.70367,10.97905],[106.70485,10.97811],[106.73136,10.95474],[106.73852,10.94722],[106.74034,10.94579],[106.74853,10.93992],[106.74932,10.93914],[106.75329,10.93307],[106.75539,10.92999],[106.75577,10.9296],[106.75633,10.92925],[106.76409,10.9255],[106.76595,10.92465],[106.77473,10.91892],[106.78159,10.91378],[106.78235,10.91331],[106.79592,10.90763],[106.80916,10.90283],[106.81837,10.89963],[106.81911,10.89926],[106.81972,10.89863],[106.81995,10.89832],[106.82015,10.89775],[106.82033,10.89053],[106.8203,10.88977],[106.82019,10.88902],[106.82009,10.88863],[106.8198,10.888],[106.81634,10.88253],[106.81571,10.88167]]],["4","Tuyến 4 Đông Thạnh – Hiệp Phước","Nguyễn Oanh, ngầm qua sân bay Tân Sơn Nhất, Trường Sơn, Nguyễn Văn Trỗi, Hai Bà Trưng, Lê Lợi, Trần Hưng Đạo, Đề Thám, Khánh Hội, Nguyễn Hữu Thọ (phương án đang nghiên cứu, báo Tiền Phong và Tuổi Trẻ 2026)",[[106.6693,10.8734],[106.6738,10.8768],[106.6768,10.8748],[106.6805,10.8645],[106.6786,10.8494],[106.6774,10.844],[106.6755,10.8356],[106.6767,10.8311],[106.6712,10.8208],[106.6655,10.811],[106.6655,10.806],[106.6673,10.8002],[106.6744,10.7962],[106.6779,10.7942],[106.6812,10.7922],[106.68718,10.79176],[106.69292,10.78725],[106.69654,10.78428],[106.69701,10.78405],[106.69731,10.78379],[106.6976,10.78294],[106.69778,10.78185],[106.69788,10.78059],[106.69818,10.77866],[106.69854,10.77812],[106.69984,10.77691],[106.70004,10.77662],[106.70024,10.77613],[106.70032,10.77518],[106.70025,10.77439],[106.70013,10.77374],[106.69981,10.77289],[106.69647,10.76913],[106.69534,10.76816],[106.69501,10.76779],[106.6948,10.76738],[106.69463,10.76656],[106.69488,10.76523],[106.69502,10.76487],[106.69615,10.76306],[106.69707,10.76085],[106.69742,10.76029],[106.69916,10.758],[106.69936,10.75755],[106.6995,10.75716],[106.69964,10.75639],[106.69966,10.75294],[106.69975,10.75265],[106.70206,10.74921],[106.70244,10.74852],[106.70245,10.74805],[106.70156,10.74317],[106.7011,10.74019],[106.70096,10.73859],[106.70005,10.73393],[106.70056,10.72453],[106.701,10.7227],[106.70133,10.72071],[106.70149,10.72018],[106.70205,10.71884],[106.70284,10.71749],[106.71599,10.69964],[106.71684,10.69834],[106.71742,10.69714],[106.71775,10.69622],[106.71805,10.69502],[106.71872,10.69106],[106.71897,10.69014],[106.72065,10.68496],[106.72252,10.67742],[106.723,10.67517],[106.72357,10.67155],[106.72834,10.65677],[106.72848,10.65641],[106.72918,10.65547],[106.7296,10.65502],[106.73113,10.65362],[106.73188,10.65269],[106.73262,10.65108],[106.73751,10.64121],[106.7405,10.6363],[106.74071,10.63585],[106.74106,10.63446],[106.74383,10.62268],[106.74396,10.62177],[106.74386,10.62058],[106.74371,10.61961],[106.74344,10.61901],[106.74319,10.61871],[106.73981,10.61674],[106.73876,10.61618],[106.73799,10.6155],[106.7327,10.60498],[106.73182,10.60303],[106.73168,10.60244],[106.73171,10.60185],[106.73271,10.59022],[106.73254,10.58967],[106.73182,10.5887],[106.73158,10.58848],[106.73123,10.58829],[106.73064,10.58816],[106.72555,10.5876]]],["5","Tuyến 5 Long Trường – Đa Phước","Đa Phước – Quốc lộ 50 – Tùng Thiện Vương – Phù Đổng Thiên Vương – Lý Thường Kiệt – Hoàng Văn Thụ – Phan Đăng Lưu – Bạch Đằng – Điện Biên Phủ – Xa lộ Hà Nội – Liên Phường – Long Thuận – Long Phước – Long Trường (QĐ 1711/QĐ-TTg ngày 31/12/2024, khoảng 54 km)",[[106.6207,10.6659],[106.635,10.6664],[106.648,10.6676],[106.6503,10.6688],[106.6511,10.6704],[106.65035,10.67829],[106.6491,10.67902],[106.64878,10.67942],[106.64865,10.67988],[106.64866,10.68351],[106.64866,10.68659],[106.64878,10.68676],[106.6488,10.69258],[106.64885,10.69324],[106.64901,10.69547],[106.64946,10.69829],[106.65147,10.70588],[106.652,10.70852],[106.65206,10.71031],[106.65203,10.71082],[106.65195,10.7121],[106.65133,10.71645],[106.6531,10.7185],[106.6556,10.7212],[106.6562,10.734],[106.65627,10.7393],[106.6561,10.74422],[106.65837,10.74548],[106.65926,10.74597],[106.66172,10.74714],[106.66418,10.74798],[106.66244,10.75523],[106.663,10.7565],[106.65997,10.76366],[106.65987,10.76403],[106.65833,10.76949],[106.6575,10.77244],[106.65511,10.78092],[106.65362,10.78619],[106.65252,10.7901],[106.65255,10.79082],[106.65274,10.79156],[106.65337,10.7927],[106.65339,10.793],[106.65339,10.79304],[106.65404,10.79375],[106.65648,10.79599],[106.66088,10.80026],[106.66112,10.8003],[106.66158,10.80062],[106.6635,10.8005],[106.6637,10.80055],[106.6673,10.8002],[106.68005,10.79923],[106.6803,10.7994],[106.68051,10.79941],[106.68471,10.80355],[106.68512,10.80387],[106.68542,10.80399],[106.68614,10.80402],[106.6901,10.80352],[106.69801,10.80252],[106.6984,10.80268],[106.70136,10.80386],[106.70349,10.80339],[106.71118,10.80279],[106.71135,10.80283],[106.71143,10.80247],[106.7114,10.8022],[106.71141,10.80187],[106.71155,10.8016],[106.71333,10.80155],[106.71652,10.8004],[106.71813,10.79959],[106.71913,10.79899],[106.71935,10.79895],[106.72091,10.79817],[106.72231,10.79797],[106.73173,10.79976],[106.73422,10.80037],[106.73429,10.80017],[106.74144,10.80148],[106.74409,10.80197],[106.74431,10.80191],[106.74509,10.80197],[106.74587,10.80191],[106.74651,10.80199],[106.74761,10.80246],[106.75026,10.80323],[106.75214,10.80418],[106.7532,10.805],[106.75439,10.80607],[106.75474,10.80645],[106.75501,10.80697],[106.7555,10.80666],[106.75538,10.80626],[106.75545,10.8058],[106.75564,10.80548],[106.75604,10.80523],[106.76339,10.80307],[106.76386,10.80276],[106.76412,10.80259],[106.76631,10.80198],[106.76681,10.80192],[106.76936,10.80193],[106.77233,10.80259],[106.77257,10.80266],[106.77275,10.80285],[106.773,10.80277],[106.77339,10.80283],[106.77777,10.80379],[106.77786,10.80381],[106.77858,10.8039],[106.78036,10.8048],[106.78306,10.80648],[106.78477,10.80738],[106.78546,10.80774],[106.78593,10.80784],[106.78635,10.80782],[106.7873,10.80748],[106.78745,10.80749],[106.79202,10.8049],[106.79296,10.80458],[106.79841,10.80435],[106.79927,10.80443],[106.80447,10.80761],[106.81359,10.81356],[106.83203,10.81428],[106.8341,10.81436],[106.83725,10.8148],[106.83819,10.81482],[106.83843,10.81471],[106.8395,10.81371],[106.84202,10.81222],[106.84235,10.81205],[106.8441,10.81174],[106.84737,10.81124],[106.8598,10.812],[106.85967,10.81159],[106.86151,10.81105],[106.86352,10.81047],[106.86533,10.81161],[106.86634,10.81212],[106.86705,10.81284],[106.86763,10.81302],[106.8725,10.806],[106.8692,10.7995],[106.8588,10.7976],[106.8539,10.7973]]],["5 nhánh","Tuyến 5 nhánh Vinhomes Grand Park","Nhánh rẽ từ Long Thuận theo đường Long Phước vào Vinhomes Grand Park (QĐ 1711/QĐ-TTg)",[[106.85318,10.81159],[106.8551,10.8246],[106.85471,10.82652],[106.85187,10.83187],[106.85166,10.83224],[106.8501,10.8339],[106.8429,10.8359],[106.8388,10.8375]]],["6","Tuyến 6 vành đai trong, đoạn phía Nam","Phú Hữu, Cát Lái, qua sông Sài Gòn, Tân Thuận, Nguyễn Thị Thập, Tạ Quang Bửu, Quốc lộ 50, Lò Gốm, Phú Lâm, Lũy Bán Bích, Âu Cơ, về Bà Quẹo (theo bản đồ quy hoạch chung đang lưu hành, vẽ gần đúng)",[[106.7922,10.7935],[106.78,10.78],[106.7698,10.774],[106.756,10.768],[106.744,10.756],[106.7305,10.753],[106.7127,10.7386],[106.695,10.7405],[106.6817,10.7424],[106.668,10.7375],[106.6562,10.734],[106.646,10.7375],[106.6385,10.7455],[106.6332,10.7533],[106.6358,10.766],[106.6355,10.78],[106.637,10.787],[106.639,10.7935],[106.635,10.805]]],["8","Tuyến 8 Đa Phước – Bình Mỹ","Phạm Hùng, Quận 10, Lê Văn Sỹ, Phú Nhuận, Nguyễn Kiệm, Quang Trung, Tô Ký, Hóc Môn; vẽ đoạn có tên ga (theo bản đồ quy hoạch chung đang lưu hành, vẽ gần đúng)",[[106.6783,10.727],[106.6717,10.7638],[106.6815,10.7858],[106.6803,10.7994],[106.6803,10.8178],[106.68,10.8265],[106.6642,10.834],[106.6586,10.8356],[106.6476,10.8411],[106.6366,10.8465],[106.6265,10.8528],[106.6246,10.8653],[106.6153,10.8692],[106.6114,10.8674],[106.5996,10.9059]]],["9","Tuyến 9 Bình Triệu – An Hạ","Bình Thạnh, Lê Văn Duyệt, Quận 3, Hòa Hưng, Quận 10, Âu Cơ, Tân Kỳ Tân Quý, Vĩnh Lộc; vẽ đoạn có tên ga (theo bản đồ quy hoạch chung đang lưu hành, vẽ gần đúng)",[[106.7255,10.8316],[106.7028,10.811],[106.6958,10.8109],[106.6972,10.8007],[106.6938,10.7882],[106.6891,10.7849],[106.675,10.7811],[106.6647,10.7773],[106.639,10.7935],[106.6253,10.8017],[106.5765,10.8181]]],["10","Tuyến 10 vành đai ngoài","Vòng khép kín: Thủ Thiêm – Trương Văn Bang – Cát Lái – Tam Đa – Long Phước – Khu Công nghệ cao – Linh Trung – Quốc lộ 1 – Ngã tư Bình Phước – An Phú Đông – kênh Tham Lương – Mã Lò – Tân Tạo – Hồ Học Lãm – Trịnh Quang Nghị – Phong Phú – Nhơn Đức – Nguyễn Bình – Đào Trí – Tân Thuận – Thủ Thiêm. Dài 83,9 km theo quy hoạch, dự kiến làm sau năm 2035 (vẽ gần đúng, chưa rõ vị trí ga)",[[106.7459,10.7874],[106.7482,10.7837],[106.7495,10.7821],[106.7603,10.7709],[106.7619,10.7697],[106.763,10.7693],[106.7638,10.7694],[106.7688,10.772],[106.77,10.7724],[106.771,10.7723],[106.7722,10.772],[106.7737,10.7711],[106.7793,10.7666],[106.7807,10.7657],[106.7826,10.7654],[106.7851,10.7659],[106.8393,10.7811],[106.8425,10.7823],[106.8434,10.7832],[106.8439,10.7846],[106.8443,10.7893],[106.8442,10.7917],[106.8434,10.7941],[106.84,10.7999],[106.8396,10.801],[106.8397,10.8017],[106.8404,10.8026],[106.8415,10.8032],[106.8564,10.8102],[106.8585,10.8114],[106.8594,10.8124],[106.8599,10.8139],[106.86,10.816],[106.8598,10.818],[106.859,10.8193],[106.8569,10.8209],[106.8561,10.8219],[106.8539,10.8278],[106.853,10.8292],[106.8517,10.8301],[106.849,10.831],[106.816,10.8377],[106.8129,10.8385],[106.8116,10.8391],[106.8102,10.8401],[106.7982,10.8517],[106.7965,10.8531],[106.795,10.854],[106.7815,10.8592],[106.7776,10.8594],[106.7724,10.8606],[106.7676,10.861],[106.7651,10.8619],[106.7631,10.8632],[106.7619,10.8643],[106.7608,10.8662],[106.7573,10.8736],[106.7563,10.8749],[106.7548,10.8756],[106.7525,10.8754],[106.7421,10.8724],[106.7347,10.8707],[106.7318,10.8694],[106.7239,10.8655],[106.7184,10.8625],[106.7129,10.8597],[106.7105,10.859],[106.707,10.8589],[106.7058,10.8586],[106.704,10.8572],[106.6991,10.8519],[106.6981,10.8511],[106.6972,10.8508],[106.6919,10.8513],[106.6897,10.8511],[106.6858,10.8503],[106.6833,10.8503],[106.6808,10.8509],[106.668,10.855],[106.6577,10.8577],[106.6541,10.8583],[106.6523,10.8582],[106.6509,10.8579],[106.6486,10.8569],[106.646,10.855],[106.6387,10.8479],[106.6361,10.8449],[106.6349,10.8431],[106.6339,10.8411],[106.6308,10.8311],[106.6295,10.8282],[106.6278,10.8253],[106.6233,10.8192],[106.6072,10.8],[106.599,10.7881],[106.5984,10.7863],[106.5987,10.7842],[106.6045,10.763],[106.6059,10.7591],[106.606,10.7584],[106.6056,10.7574],[106.6047,10.7565],[106.5951,10.749],[106.5944,10.7477],[106.5945,10.7463],[106.5965,10.7418],[106.5973,10.7406],[106.5982,10.7398],[106.6005,10.739],[106.6094,10.7374],[106.6108,10.7367],[106.611,10.7361],[106.6108,10.735],[106.6081,10.7294],[106.608,10.7284],[106.6082,10.7271],[106.6097,10.7244],[106.6166,10.7133],[106.6191,10.7099],[106.6205,10.7088],[106.6224,10.7078],[106.6536,10.6936],[106.6554,10.692],[106.6581,10.687],[106.6594,10.6857],[106.6606,10.6853],[106.6623,10.6852],[106.689,10.687],[106.6921,10.6868],[106.6934,10.6863],[106.6948,10.6853],[106.7033,10.6784],[106.7071,10.6757],[106.7109,10.6725],[106.7137,10.6708],[106.7157,10.6702],[106.7175,10.6702],[106.7193,10.6705],[106.7371,10.6745],[106.7384,10.675],[106.7395,10.6756],[106.7408,10.6776],[106.7447,10.688],[106.7452,10.6901],[106.7452,10.6922],[106.7433,10.7112],[106.7433,10.7278],[106.743,10.7306],[106.7421,10.7329],[106.7386,10.7383],[106.7372,10.7409],[106.7336,10.7503],[106.7331,10.752],[106.733,10.7534],[106.7332,10.7547],[106.7339,10.7567],[106.7452,10.7871],[106.7459,10.7874]]],["1","Tuyến 1 nối dài Bến Thành – An Hạ","Bến Thành, Quận 10, Quận 11, Tân Phú, Bình Tân, An Hạ (theo bản đồ quy hoạch chung đang lưu hành, vẽ gần đúng)",[[106.6981,10.7719],[106.6888,10.7667],[106.6749,10.7675],[106.6512,10.7628],[106.6361,10.7691],[106.5242,10.8311]]],["2","Tuyến 2 nối dài Tham Lương – Củ Chi","Trường Chinh, Quốc lộ 22, Hóc Môn, Củ Chi (theo bản đồ quy hoạch chung đang lưu hành, vẽ gần đúng)",[[106.6302,10.8218],[106.622,10.8323],[106.6143,10.8415],[106.6064,10.8543],[106.5989,10.8708],[106.5868,10.8846],[106.5761,10.8998],[106.551,10.9343]]],["Cần Giờ","Tuyến Bến Thành – Cần Giờ","Bến Thành, Tân Thuận, Nhà Bè, Bình Khánh, khu đô thị biển Cần Giờ (vẽ gần đúng)",[[106.69591,10.77013],[106.69894,10.76674],[106.69985,10.76615],[106.7018,10.76575],[106.70703,10.76289],[106.70867,10.76242],[106.71695,10.75764],[106.71999,10.75539],[106.72158,10.75332],[106.72239,10.74986],[106.72202,10.7478],[106.72189,10.74623],[106.7217,10.73579],[106.72155,10.73445],[106.7213,10.73349],[106.72071,10.73213],[106.72053,10.73154],[106.72079,10.73059],[106.72123,10.72982],[106.73087,10.7142],[106.73151,10.71291],[106.73179,10.71075],[106.73241,10.70463],[106.7323,10.70356],[106.7311,10.69548],[106.73113,10.69434],[106.73206,10.69167],[106.73428,10.6864],[106.73718,10.6781],[106.74053,10.67342],[106.74313,10.66612],[106.7494,10.66127],[106.75817,10.65759],[106.77857,10.65265],[106.78351,10.64886],[106.78578,10.64628],[106.79066,10.63999],[106.79242,10.63703],[106.80081,10.62491],[106.80579,10.61821],[106.81294,10.60817],[106.81644,10.60281],[106.81912,10.5982],[106.82253,10.59064],[106.8232,10.58888],[106.82537,10.58081],[106.82798,10.57287],[106.8305,10.5641],[106.83333,10.55525],[106.83516,10.55033],[106.83897,10.54271],[106.8466,10.5321],[106.85806,10.5213],[106.86424,10.51057],[106.86721,10.5012],[106.87363,10.48828],[106.8795,10.4787],[106.88507,10.47256],[106.88908,10.46659],[106.89208,10.45864],[106.89262,10.45381],[106.89208,10.44509],[106.89251,10.43591],[106.89246,10.43106],[106.89306,10.42716],[106.89481,10.42029],[106.89769,10.41156],[106.89953,10.40661],[106.90087,10.40443],[106.90494,10.40266],[106.9133,10.39815],[106.9199,10.39412],[106.92368,10.39174],[106.92486,10.39127],[106.92661,10.39124],[106.93254,10.39412]]]];
var MT_QS=[["Ga C0 Hùng Vương",106.67747,11.02314,"Đầu tuyến Thủ Dầu Một – Tao Đàn, đổi sang tuyến TP mới Bình Dương – Suối Tiên (vị trí gần đúng)"],["Ga Suối Tiên (cuối tuyến Bình Dương)",106.81571,10.88167,"Cuối tuyến TP mới Bình Dương – Suối Tiên, gần ga Suối Tiên tuyến 1 (vị trí gần đúng)"],["Ga Bến Thành",106.69857,10.77149,"Tuyến 4, nối dài tuyến 1 và tuyến Bến Thành – Cần Giờ, đổi sang tuyến 1 và tuyến 2"],["Ga Tao Đàn (C23)",106.69039,10.77461,"Tuyến 3 và tuyến Thủ Dầu Một, nút Nguyễn Thị Minh Khai – Cách Mạng Tháng Tám, đổi sang tuyến 2"],["Ga Hàng Xanh",106.7114,10.8022,"Tuyến 3 và tuyến 5, gần tuyến Thủ Dầu Một"],["Ga Bảy Hiền",106.65339,10.793,"Tuyến 5, đổi sang tuyến 2"],["Ga Công viên Hoàng Văn Thụ",106.6673,10.8002,"Tuyến 5, gần tuyến 4"],["Ga Ngã tư Phú Nhuận",106.6803,10.7994,"Tuyến 5 và tuyến 8"],["Ga Bến xe Miền Tây",106.6183,10.7412,"Tuyến 3"],["Ga Phú Lâm",106.6332,10.7533,"Tuyến 3 và tuyến 6 vành đai trong"],["Ga Ngã sáu Cộng Hòa",106.6819,10.7656,"Tuyến 3"],["Ga Đại học Y Dược",106.663,10.7565,"Tuyến 3 và tuyến 5"],["Ga Âu Cơ",106.639,10.7935,"Tuyến 6 vành đai trong và tuyến 9"],["Ga Quốc lộ 50 – Bến xe Quận 8",106.6562,10.734,"Tuyến 5 và tuyến 6 vành đai trong"],["Ga KCX Tân Thuận",106.7305,10.753,"Tuyến 6 vành đai trong và tuyến Bến Thành – Cần Giờ"],["Ga Ngã Tư Ga",106.6805,10.8645,"Tuyến 4, phía tây cầu vượt Ngã Tư Ga"],["Ga An Nhơn",106.6774,10.844,"Tuyến 4, dọc Nguyễn Oanh"],["Ga Phan Văn Trị",106.6767,10.8311,"Tuyến 4, nút Nguyễn Oanh – Phan Văn Trị"],["Ga Tân Sơn Nhất",106.6655,10.811,"Tuyến 4, khu vực sân bay Tân Sơn Nhất"],["Ga Mai Văn Ngọc",106.6744,10.7962,"Tuyến 4, dọc Nguyễn Văn Trỗi"],["Ga Nguyễn Văn Linh",106.70032,10.72889,"Tuyến 4, nút Nguyễn Hữu Thọ – Nguyễn Văn Linh"],["Ga Nguyễn Cửu Phú",106.5815,10.7249,"Tuyến 3"],["Ga Hưng Nhơn",106.5902,10.7146,"Tuyến 3"],["Ga Bàu Gốc",106.5962,10.7055,"Tuyến 3"],["Ga Tân Kiên",106.5984,10.7088,"Tuyến 3"],["Ga An Lạc",106.6014,10.7237,"Tuyến 3, vòng xoay An Lạc"],["Ga Hồ Học Lãm",106.6069,10.7317,"Tuyến 3"],["Ga Khu Y tế Kỹ thuật cao",106.613,10.7377,"Tuyến 3"],["Ga Công viên Phú Lâm",106.624,10.7462,"Tuyến 3"],["Ga Cây Gõ",106.6435,10.7548,"Tuyến 3"],["Ga Bến xe Chợ Lớn",106.6526,10.7513,"Tuyến 3"],["Ga Thuận Kiều Plaza",106.6572,10.7546,"Tuyến 3, Hồng Bàng"],["Ga Công viên Hòa Bình",106.6734,10.7606,"Tuyến 3"],["Ga Từ Dũ",106.6852,10.7683,"Tuyến 3"],["Ga Hồ Con Rùa",106.6959,10.7827,"Tuyến 3"],["Ga Hoa Lư",106.7008,10.7881,"Tuyến 3, Đinh Tiên Hoàng"],["Ga Thị Nghè",106.7054,10.7905,"Tuyến 3"],["Ga Bến xe Miền Đông cũ",106.7105,10.8153,"Tuyến 3, Đinh Bộ Lĩnh"],["Ga Hiệp Bình Chánh",106.7223,10.829,"Tuyến 3"],["Ga Hiệp Bình Phước",106.7191,10.8498,"Tuyến 3, gần depot"],["Ga Cụm Đại học Long Phước",106.8725,10.806,"Tuyến 5"],["Ga Long Phước",106.86151,10.81105,"Tuyến 5"],["Ga Khu Công nghệ cao 2",106.83203,10.81428,"Tuyến 5"],["Ga Long Trường",106.8539,10.7973,"Tuyến 5, ga cuối phía đông (gần depot Long Trường)"],["Ga Liên Phường (tuyến 5)",106.78477,10.80738,"Tuyến 5"],["Ga Đỗ Xuân Hợp",106.77777,10.80379,"Tuyến 5"],["Ga Nam Rạch Chiếc",106.76386,10.80276,"Tuyến 5"],["Ga An Phú",106.74144,10.80148,"Tuyến 5"],["Ga Chợ Bà Chiểu",106.6984,10.80268,"Tuyến 5"],["Ga Nguyễn Văn Đậu",106.6901,10.80352,"Tuyến 5, Phan Đăng Lưu"],["Ga Chợ Tân Bình",106.65362,10.78619,"Tuyến 5, Lý Thường Kiệt"],["Ga Bắc Hải",106.65511,10.78092,"Tuyến 5"],["Ga Đại học Bách Khoa",106.6575,10.77244,"Tuyến 5"],["Ga Trung tâm TDTT Phú Thọ",106.65833,10.76949,"Tuyến 5"],["Ga Đường 3/2",106.65987,10.76403,"Tuyến 5"],["Ga Tùng Thiện Vương",106.65837,10.74548,"Tuyến 5"],["Ga Nguyễn Văn Linh (Quốc lộ 50)",106.6556,10.7212,"Tuyến 5"],["Ga Vành đai trong",106.65203,10.71082,"Tuyến 5"],["Ga Trịnh Quang Nghị",106.64885,10.69324,"Tuyến 5"],["Ga Phong Phú",106.64866,10.68351,"Tuyến 5"],["Ga Đa Phước",106.6207,10.6659,"Tuyến 5, ga cuối phía tây (gần depot Đa Phước)"],["Ga Vinhomes Grand Park",106.8388,10.8375,"Tuyến 5, ga cuối nhánh Vinhomes Grand Park"],["Ga Cát Lái",106.78,10.78,"Tuyến 6 vành đai trong"],["Ga Đồng Văn Cống",106.7698,10.774,"Tuyến 6 vành đai trong"],["Ga Thạnh Mỹ Lợi",106.756,10.768,"Tuyến 6 vành đai trong"],["Ga Sông Sài Gòn",106.744,10.756,"Tuyến 6 vành đai trong"],["Ga Nguyễn Thị Thập",106.7127,10.7386,"Tuyến 6 vành đai trong"],["Ga Rạch Ông Lớn",106.695,10.7405,"Tuyến 6 vành đai trong"],["Ga Rạch Xáng",106.6817,10.7424,"Tuyến 6 vành đai trong"],["Ga Tạ Quang Bửu",106.668,10.7375,"Tuyến 6 vành đai trong"],["Ga Kênh Đôi",106.646,10.7375,"Tuyến 6 vành đai trong"],["Ga Lò Gốm – Võ Văn Kiệt",106.6385,10.7455,"Tuyến 6 vành đai trong"],["Ga Kênh Tân Hóa",106.6358,10.766,"Tuyến 6 vành đai trong"],["Ga Thoại Ngọc Hầu",106.6355,10.78,"Tuyến 6 vành đai trong"],["Ga Lũy Bán Bích",106.637,10.787,"Tuyến 6 vành đai trong"],["Ga Phạm Hùng",106.6783,10.727,"Tuyến 8"],["Ga Ngô Gia Tự",106.6717,10.7638,"Tuyến 8"],["Ga Lê Văn Sỹ",106.6815,10.7858,"Tuyến 8"],["Ga Bệnh viện 175",106.6803,10.8178,"Tuyến 8, Nguyễn Kiệm"],["Ga Ngã sáu Gò Vấp",106.68,10.8265,"Tuyến 8"],["Ga Thống Nhất",106.6642,10.834,"Tuyến 8"],["Ga Hạnh Thông Tây",106.6586,10.8356,"Tuyến 8, Quang Trung"],["Ga Quang Trung",106.6476,10.8411,"Tuyến 8"],["Ga Chợ Cầu",106.6366,10.8465,"Tuyến 8"],["Ga Công viên phần mềm Quang Trung",106.6265,10.8528,"Tuyến 8"],["Ga Tân Chánh Hiệp",106.6246,10.8653,"Tuyến 8"],["Ga Tô Ký",106.6153,10.8692,"Tuyến 8"],["Ga Trung Chánh (tuyến 8)",106.6114,10.8674,"Tuyến 8"],["Ga Đỗ Văn Dậy",106.5996,10.9059,"Tuyến 8"],["Ga Chu Văn An",106.7028,10.811,"Tuyến 9"],["Ga Phan Văn Trị (Bình Thạnh)",106.6958,10.8109,"Tuyến 9"],["Ga Lăng Ông Lê Văn Duyệt",106.6972,10.8007,"Tuyến 9"],["Ga Công viên Lê Văn Tám",106.6938,10.7882,"Tuyến 9"],["Ga Võ Thị Sáu",106.6891,10.7849,"Tuyến 9"],["Ga Hòa Hưng (tuyến 9)",106.675,10.7811,"Tuyến 9, gần ga Hòa Hưng tuyến 2"],["Ga Tô Hiến Thành",106.6647,10.7773,"Tuyến 9"],["Ga Tân Kỳ Tân Quý",106.6253,10.8017,"Tuyến 9"],["Ga Vĩnh Lộc A",106.5765,10.8181,"Tuyến 9"],["Ga Ngã tư Bình Phước",106.7184,10.8625,"Tuyến 10 vành đai ngoài (vị trí gần đúng)"],["Ga Chợ Thái Bình",106.6888,10.7667,"Tuyến 1 nối dài về An Hạ"],["Ga Lý Thái Tổ",106.6749,10.7675,"Tuyến 1 nối dài về An Hạ"],["Ga Lãnh Binh Thăng",106.6512,10.7628,"Tuyến 1 nối dài về An Hạ"],["Ga Hòa Bình",106.6361,10.7691,"Tuyến 1 nối dài về An Hạ, gần Đầm Sen"],["Ga KCN An Hạ",106.5242,10.8311,"Tuyến 1 nối dài về An Hạ, điểm cuối"],["Ga Đông Hưng Thuận",106.622,10.8323,"Tuyến 2 nối dài, Trường Chinh"],["Ga An Sương",106.6143,10.8415,"Tuyến 2 nối dài"],["Ga Trung Chánh (Quốc lộ 22)",106.6064,10.8543,"Tuyến 2 nối dài"],["Ga Tân Xuân",106.5989,10.8708,"Tuyến 2 nối dài"],["Ga Thị trấn Hóc Môn",106.5868,10.8846,"Tuyến 2 nối dài"],["Ga Tân Thới Nhì",106.5761,10.8998,"Tuyến 2 nối dài"],["Ga Tân Phú Trung",106.551,10.9343,"Tuyến 2 nối dài, Củ Chi"],["Ga Tân Mỹ",106.72172,10.73694,"Tuyến Bến Thành – Cần Giờ"],["Ga Nhà Bè",106.7412,10.6949,"Tuyến Bến Thành – Cần Giờ"],["Ga Bình Khánh (Cần Giờ)",106.76731,10.65538,"Tuyến Bến Thành – Cần Giờ"],["Ga Cần Giờ",106.9672,10.4055,"Tuyến Bến Thành – Cần Giờ, điểm cuối"]];
/* metro 17/12: tuyen 6 (17 ga, theo Ban QL duong sat do thi, Lao Dong 08/09/2026), doan tuyen 2 Ben Thanh - Thu Thiem, cac tuyen quy hoach ve gan dung */
function mtPts(){return mtChoice==='1'?MT_L1.flat():mtChoice==='2'?MT_L2E.concat(MT_L2):mtChoice==='6'?MT_L6:mtChoice==='q'?MT_Q.flatMap(function(q){return q[3]}):MT_L1.flat().concat(MT_L2,MT_L2E,MT_L6)}
function mtKm(a,b){var x=(a[0]-b[0])*111320*Math.cos(a[1]*Math.PI/180),y=(a[1]-b[1])*110574;return Math.sqrt(x*x+y*y)}
window.__bdgMtq=function(){return MT_Q};window.__bdgGa=function(){return [[MT_ST,'tuyến 1, đang chạy'],[MT_S2,'tuyến 2, đang xây'],[MT_S2E,'tuyến 2 nối dài'],[MT_S6,'tuyến 6, chuẩn bị xây'],[MT_QS,'ga quy hoạch, vị trí gần đúng']]};function mtNear(c){var best=null;[[MT_ST,'tuyến 1, đang chạy'],[[MT_ST[0]].concat(MT_S2),'tuyến 2, đang xây'],[MT_S2E,'tuyến 2 nối dài'],[MT_S6,'tuyến 6, chuẩn bị xây'],[MT_QS,'ga quy hoạch, vị trí gần đúng']].forEach(function(g){g[0].forEach(function(s){var m=mtKm(c,[s[1],s[2]]);if(!best||m<best[0])best=[m,s[0],g[1]]})});if(!best||best[0]>1500)return '';var m=best[0]<1000?Math.round(best[0]/50)*50+' m':(Math.round(best[0]/100)/10+' km').replace('.',',');return '<div class="pp-s">'+esc(best[1])+' ('+best[2]+') cách khoảng '+m+' đường chim bay</div>'}
var todZones=[
 [188.57,['Bến Thành','Tao Đàn']],
 [265.07,['Dân Chủ','Hòa Hưng','Lê Thị Riêng','Phạm Văn Hai','Bảy Hiền']],
 [43.81,['Nguyễn Hồng Đào']],
 [148.92,['Bà Quẹo','Phạm Văn Bạch','Tây Thạnh']],
 [292.81,['Tham Lương','Depot Tham Lương']]
];
function todId(name){return todZones.findIndex(function(z){return z[1].includes(name.replace(/^Ga /,''))})+1}
function todInfo(id){var z=todZones[id-1];return z?'TOD Metro 2 · Khu '+id+' · '+z[0].toFixed(2).replace('.',',')+' ha toàn khu. '+z[1].join(' – ')+'. Ranh lập quy hoạch theo QĐ 3651/QĐ-UBND ngày 19/6/2026. Không xác định ranh thu hồi đất.':''}
function todHtml(id){return id?'<div class="pp-s" style="color:#67418b;border-top:1px solid #dfd3ee;padding-top:6px">'+esc(todInfo(id))+'</div>':''}
function todPolys(g){return g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[]}
function todRingArea(r){var a=0;for(var i=1;i<r.length;i++)a+=(r[i][0]-r[0][0])*(r[i-1][1]-r[0][1])-(r[i-1][0]-r[0][0])*(r[i][1]-r[0][1]);return Math.abs(a)*111320*110610*Math.cos(r[0][1]*Math.PI/180)/20000}
function todCheck(f){try{
 var p=f.properties,parts=todPolys(f.geometry);
 if(!parts.length||p.reviewed!==true||p.source!=='3651/QĐ-UBND'||!p.sheet||!Number.isInteger(p.zone)||!todZones[p.zone-1])return false;
 var area=0;
 for(var poly of parts){if(!poly.length)return false;for(var i=0;i<poly.length;i++){
 var r=poly[i];if(r.length<4||r[0][0]!==r[r.length-1][0]||r[0][1]!==r[r.length-1][1]||!r.every(function(v){return Number.isFinite(v[0])&&Number.isFinite(v[1])&&v[0]>106.55&&v[0]<106.78&&v[1]>10.70&&v[1]<10.92}))return false;
 area+=(i?-1:1)*todRingArea(r)
 }}
 return Math.abs(area/todZones[p.zone-1][0]-1)<0.01
 }catch(e){return false}}
var todFeatures=[].filter(todCheck),todOn=false,todBtn=null;
function todHas(r,p){var yes=false;for(var i=0,k=r.length-1;i<r.length;k=i++){var a=r[i],b=r[k];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes}return yes}
function todAt(p){if(!todOn)return 0;var f=todFeatures.find(function(f){return todPolys(f.geometry).some(function(a){return todHas(a[0],p)&&!a.slice(1).some(function(h){return todHas(h,p)})})});return f?f.properties.zone:0}
function todLayer(){
 if(!todFeatures.length||!map||!loaded||liteDraw)return;
 if(!map.getSource('tod-areas')){
 map.addSource('tod-areas',{type:'geojson',data:{type:'FeatureCollection',features:todFeatures}});
 var before=['s-case','mt-c','p-sold'].find(function(id){return map.getLayer(id)});
 map.addLayer({id:'tod-fill',type:'fill',source:'tod-areas',paint:{'fill-color':'#8851bf','fill-opacity':0.14}},before);
 map.addLayer({id:'tod-border',type:'line',source:'tod-areas',paint:{'line-color':'#7840a1','line-width':2}},before);
 map.on('click','tod-fill',function(e){if(todOn&&mtFree(e,['p-sale','p-sold','mt-st','mt-s2','mt-s2e','mt-s6','mt-qh','mt-hit','s-hit']))pop.setLngLat(e.lngLat).setHTML(todHtml(e.features[0].properties.zone)).addTo(map)})
 }
 ;['tod-fill','tod-border'].forEach(function(id){map.setLayoutProperty(id,'visibility',todOn?'visible':'none')})
}
function todCanvas(g,xy){var paths=[];if(!todOn)return paths;
 g.save();g.fillStyle='rgba(136,81,191,.14)';g.strokeStyle='#7840a1';g.lineWidth=2;g.setLineDash([]);
 todFeatures.forEach(function(f){todPolys(f.geometry).forEach(function(poly){var path=new Path2D();poly.forEach(function(r){r.forEach(function(p,i){var a=xy(p);if(i)path.lineTo(a[0],a[1]);else path.moveTo(a[0],a[1])});path.closePath()});g.fill(path,'evenodd');g.stroke(path);paths.push([path,todInfo(f.properties.zone)])})});g.restore();return paths}
var mtBtn=document.querySelector('#bdgch [data-m]');
var baseHide=[],priceOn=mtOn?ls('koh_mt_price')==='1':ls('koh_price_lines')!=='0',priceBtn=document.createElement('button'),liteDraw=null;
priceBtn.type='button';priceBtn.setAttribute('data-tprice','1');priceBtn.className='bdg-c';priceBtn.textContent='Giá đất';priceBtn.title='Hiện hoặc ẩn các đoạn đường có giá';
function baseStyle(){
 var layers=map.getStyle().layers;
 layers.forEach(function(l){
  if(l.type!=='line')return;
  var tag=(l.id+' '+(l['source-layer']||'')).toLowerCase();
  if(/boundary|admin|border|boundar|ranh.gioi/.test(tag)){map.setLayoutProperty(l.id,'visibility','none');return}
  var dash=l.paint&&l.paint['line-dasharray'];
  if(dash||/rail|transit|tram|subway/.test(tag))baseHide.push([l.id,(l.layout&&l.layout.visibility)||'visible']);
 });
}
var priceMode=mtOn;function declutter(){
 if(priceMode!==mtOn){priceMode=mtOn;priceOn=mtOn?ls('koh_mt_price')==='1':ls('koh_price_lines')!=='0'}
 priceBtn.setAttribute('aria-pressed',String(priceOn));
 mtPick.style.display=mtOn?'inline-block':'none';
 var key=document.querySelector('.bdg-lg');if(key)key.style.opacity=priceOn?'1':'.5';
 if(liteDraw){liteDraw();return}
 if(!map||!loaded)return;
 baseHide.forEach(function(pair){if(map.getLayer(pair[0]))map.setLayoutProperty(pair[0],'visibility',mtOn?'none':pair[1])});
 ['s-line','s-case','s-hit'].forEach(function(id){if(map.getLayer(id))map.setLayoutProperty(id,'visibility',priceOn?'visible':'none')});
 if(map.getLayer('s-line'))map.setPaintProperty('s-line','line-opacity',mtOn?0.52:1);
 if(map.getLayer('s-case'))map.setPaintProperty('s-case','line-opacity',mtOn?0.45:1);
}
priceBtn.onclick=function(){priceOn=!priceOn;ls(mtOn?'koh_mt_price':'koh_price_lines',priceOn?'1':'0');if(pop)pop.remove();declutter()};
if(mtBtn){mtBtn.after(mtPick);var bar=mtBtn.parentNode;bar.prepend(priceBtn,mtBtn,mtPick);if(todFeatures.length){todBtn=document.createElement('button');todBtn.type='button';todBtn.textContent='TOD';todBtn.className='bdg-c';todBtn.setAttribute('aria-pressed','false');mtBtn.after(todBtn);todBtn.onclick=function(){todOn=!todOn;todBtn.setAttribute('aria-pressed',String(todOn));if(pop)pop.remove();if(liteDraw)liteDraw();else todLayer()}}}
declutter();
mtPick.onchange=function(){
  mtChoice=mtPick.value;mtOn=true;ls('koh_bdg_mt','1');mtUi();mtShow();
  if(!map)return;
  if(pop)pop.remove();
  var pts=mtPts();
var b=new maplibregl.LngLatBounds();pts.forEach(function(x){b.extend(x)});
  map.fitBounds(b,{padding:{top:132,left:26,right:26,bottom:90},maxZoom:12.8,duration:400});
};
function mtShow(){declutter();
 if(!map)return;
 var both=mtChoice==='active',l1=both||mtChoice==='1',l2=both||mtChoice==='2',l6=both||mtChoice==='6',lq=mtChoice==='q';
 function toggle(ids,on){ids.forEach(function(id){if(map.getLayer(id))map.setLayoutProperty(id,'visibility',mtOn&&on?'visible':'none')})}
 toggle(['mt-l1','mt-st','mt-t'],l1);toggle(['mt-l2','mt-s2','mt-t2','mt-l2e','mt-s2e','mt-t2e'],l2);toggle(['mt-l6','mt-s6','mt-t6'],l6);toggle(['mt-q','mt-qt','mt-qh','mt-qs','mt-qst'],lq);toggle(['mt-c','mt-hit'],l1||l2||l6);
 ['mt-c','mt-hit'].forEach(function(id){if(map.getLayer(id))map.setFilter(id,both?null:['==',['get','t'],l1?1:l2?2:6])});
}
function mtFree(e,L){var ql=L.filter(function(x){return map.getLayer(x)});return !(ql.length&&map.queryRenderedFeatures(e.point,{layers:ql}).length)}
function mtAdd(bf){if(!map||map.getSource('mt'))return;
var F=[{type:'Feature',properties:{t:1},geometry:{type:'MultiLineString',coordinates:MT_L1}},{type:'Feature',properties:{t:2},geometry:{type:'LineString',coordinates:MT_L2}},{type:'Feature',properties:{t:2,e:1},geometry:{type:'LineString',coordinates:MT_L2E}},{type:'Feature',properties:{t:6},geometry:{type:'LineString',coordinates:MT_L6}}];
var pt=function(a){return {type:'FeatureCollection',features:a.map(function(s){return {type:'Feature',properties:{n:s[0]},geometry:{type:'Point',coordinates:[s[1],s[2]]}}})}};
map.addSource('mt',{type:'geojson',data:{type:'FeatureCollection',features:F}});
map.addSource('mts',{type:'geojson',data:pt(MT_ST)});
map.addSource('mts2',{type:'geojson',data:pt([MT_ST[0]].concat(MT_S2))});map.addSource('mts2e',{type:'geojson',data:pt(MT_S2E)});map.addSource('mts6',{type:'geojson',data:pt(MT_S6)});map.addSource('mtqs',{type:'geojson',data:{type:'FeatureCollection',features:MT_QS.map(function(s){return {type:'Feature',properties:{n:s[0],l:s[3],c:MT_Q.filter(function(q){return q[3].some(function(p){return Math.abs(p[0]-s[1])<1e-6&&Math.abs(p[1]-s[2])<1e-6})}).map(function(q){return q[0]})},geometry:{type:'Point',coordinates:[s[1],s[2]]}}})}});map.addSource('mtq',{type:'geojson',data:{type:'FeatureCollection',features:MT_Q.map(function(q){return {type:'Feature',properties:{k:'Tuyến '+q[0],n:q[1],r:q[2],c:q[0]},geometry:{type:'LineString',coordinates:q[3]}}})}});
var W=['interpolate',['linear'],['zoom'],10,1.6,13,3,16,4.5],OF=['interpolate',['linear'],['zoom'],12,0,14,5,16,9],OFC=['interpolate',['linear'],['zoom'],12,0,14,['case',['==',['get','t'],2],5,0],16,['case',['==',['get','t'],2],9,0]];
map.addLayer({id:'mt-c',type:'line',source:'mt',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff','line-width':['interpolate',['linear'],['zoom'],10,3.6,13,5.5,16,7.5],'line-offset':0}},bf);
map.addLayer({id:'mt-l1',type:'line',source:'mt',filter:['==',['get','t'],1],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#08766e','line-width':W}},bf);
map.addLayer({id:'mt-l2',type:'line',source:'mt',filter:['all',['==',['get','t'],2],['!',['has','e']]],layout:{'line-join':'round'},paint:{'line-color':'#325fb0','line-opacity':0.95,'line-width':W,'line-offset':0}},bf);
map.addLayer({id:'mt-q',type:'line',source:'mtq',layout:{'line-cap':'round','line-join':'round','visibility':'none'},paint:{'line-color':'#1F2329','line-opacity':0.55,'line-width':['interpolate',['linear'],['zoom'],10,1.4,13,2.2,16,3.2],'line-dasharray':[0.1,2.2]}},bf);map.addLayer({id:'mt-l2e',type:'line',source:'mt',filter:['==',['get','e'],1],layout:{'line-join':'round'},paint:{'line-color':'#325fb0','line-width':W,'line-dasharray':[2,1.4]}},bf);map.addLayer({id:'mt-l6',type:'line',source:'mt',filter:['==',['get','t'],6],layout:{'line-join':'round'},paint:{'line-color':'#c2571a','line-width':W,'line-dasharray':[2,1.4]}},bf);map.addLayer({id:'mt-qh',type:'line',source:'mtq',layout:{'visibility':'none'},paint:{'line-color':'#000','line-opacity':0,'line-width':14}});map.addLayer({id:'mt-qs',type:'circle',source:'mtqs',layout:{'visibility':'none'},paint:{'circle-radius':['interpolate',['linear'],['zoom'],10,2.4,13,4,16,6],'circle-color':'#fff','circle-stroke-color':'#4a5160','circle-stroke-width':['interpolate',['linear'],['zoom'],10,1.2,13,1.6,16,2]}});map.addLayer({id:'mt-qst',type:'symbol',source:'mtqs',minzoom:11,layout:(function(o){if(typeof LBLF!=='undefined'&&LBLF)o['text-font']=LBLF;return o})({'text-field':['get','n'],'text-size':['interpolate',['linear'],['zoom'],12.5,11,16,13],'text-anchor':'left','text-offset':[0.8,0],'text-max-width':9,'text-optional':true,'visibility':'none'}),paint:{'text-color':'#2b3038','text-halo-color':'#fff','text-halo-width':1.6}});map.addLayer({id:'mt-hit',type:'line',source:'mt',paint:{'line-color':'#000','line-opacity':0,'line-width':16,'line-offset':0}});
map.addLayer({id:'mt-s2',type:'circle',source:'mts2',paint:{'circle-radius':['interpolate',['linear'],['zoom'],10,2.2,13,3.8,16,5.5],'circle-color':'#fff','circle-stroke-color':'#1F2329','circle-stroke-opacity':0.75,'circle-stroke-width':['interpolate',['linear'],['zoom'],10,1.2,13,1.6,16,2]}});
var CR=['interpolate',['linear'],['zoom'],10,2.2,13,3.8,16,5.5],CW=['interpolate',['linear'],['zoom'],10,1.2,13,1.6,16,2];map.addLayer({id:'mt-s2e',type:'circle',source:'mts2e',paint:{'circle-radius':CR,'circle-color':'#fff','circle-stroke-color':'#325fb0','circle-stroke-width':CW}});map.addLayer({id:'mt-s6',type:'circle',source:'mts6',paint:{'circle-radius':CR,'circle-color':'#fff','circle-stroke-color':'#c2571a','circle-stroke-width':CW}});map.addLayer({id:'mt-st',type:'circle',source:'mts',paint:{'circle-radius':['interpolate',['linear'],['zoom'],10,2.6,13,4.5,16,6.5],'circle-color':'#fff','circle-stroke-color':'#1F2329','circle-stroke-width':['interpolate',['linear'],['zoom'],10,1.4,13,2,16,2.5]}});
var lo={'text-field':['get','n'],'text-size':['interpolate',['linear'],['zoom'],12.5,11,16,13],'text-anchor':'left','text-offset':[0.8,0],'text-max-width':9,'text-optional':true,'text-padding':3};if(LBLF)lo['text-font']=LBLF;
map.addLayer({id:'mt-t2',type:'symbol',source:'mts2',minzoom:10,layout:Object.assign({'text-font':['Noto Sans Regular']},lo),paint:{'text-color':'#5F6368','text-halo-color':'rgba(255,255,255,.95)','text-halo-width':1.6}});
map.addLayer({id:'mt-t',type:'symbol',source:'mts',minzoom:10,layout:Object.assign({'text-font':['Noto Sans Regular']},lo),paint:{'text-color':'#1F2329','text-halo-color':'rgba(255,255,255,.95)','text-halo-width':1.6}});
map.addLayer({id:'mt-t2e',type:'symbol',source:'mts2e',minzoom:10,layout:lo,paint:{'text-color':'#5F6368','text-halo-color':'rgba(255,255,255,.95)','text-halo-width':1.6}});map.addLayer({id:'mt-t6',type:'symbol',source:'mts6',minzoom:10,layout:lo,paint:{'text-color':'#8a3d12','text-halo-color':'rgba(255,255,255,.95)','text-halo-width':1.6}});var qo={'text-field':['get','n'],'symbol-placement':'line','text-size':11,'visibility':'none'};if(LBLF)qo['text-font']=LBLF;map.addLayer({id:'mt-qt',type:'symbol',source:'mtq',minzoom:12,layout:Object.assign({'text-font':['Noto Sans Regular']},qo),paint:{'text-color':'#5F6368','text-halo-color':'rgba(255,255,255,.95)','text-halo-width':1.6}});map.on('click','mt-st',function(e){if(!mtFree(e,['p-sale','p-sold']))return;var f=e.features[0],n=f.properties.n;
pop.setLngLat(f.geometry.coordinates).setHTML('<div class="pp-t">'+esc(n)+'</div><div class="pp-s">Metro tuyến 1 Bến Thành – Suối Tiên</div><div class="pp-s">Đang chạy từ 22/12/2024</div>'+todHtml(todId(n))+(n==='Ga Bến Thành'?'<div class="pp-s">Cũng là đầu tuyến 2 (đang xây)</div>':'')).addTo(map)});
map.on('click','mt-s2',function(e){if(!mtFree(e,['p-sale','p-sold','mt-st']))return;var f=e.features[0];
pop.setLngLat(f.geometry.coordinates).setHTML('<div class="pp-t">'+esc(f.properties.n)+'</div><div class="pp-s">Metro tuyến 2 Bến Thành – Tham Lương, đang thi công</div><div class="pp-s">Vị trí chấm gần đúng</div>'+todHtml(todId(f.properties.n))).addTo(map)});
map.on('click','mt-s2e',function(e){if(!mtFree(e,['p-sale','p-sold','mt-st','mt-s2']))return;var f=e.features[0];pop.setLngLat(f.geometry.coordinates).setHTML('<div class="pp-t">'+esc(f.properties.n)+'</div><div class="pp-s">Metro tuyến 2, đoạn nối dài Bến Thành – Thủ Thiêm</div><div class="pp-s">Vị trí chấm gần đúng</div>').addTo(map)});map.on('click','mt-s6',function(e){if(!mtFree(e,['p-sale','p-sold','mt-st','mt-s2']))return;var f=e.features[0],n=f.properties.n;pop.setLngLat(f.geometry.coordinates).setHTML('<div class="pp-t">'+esc(n)+'</div><div class="pp-s">Metro tuyến 6 Bà Quẹo – Phú Hữu, chuẩn bị xây, dự kiến xong năm 2030</div>'+(n==='Ga Bà Quẹo'?'<div class="pp-s">Đổi sang tuyến 2 tại Bà Quẹo</div>':n==='Ga Bình Thái'?'<div class="pp-s">Gần ga Bình Thái tuyến 1</div>':'')+'<div class="pp-s">Vị trí chấm gần đúng</div>').addTo(map)});map.on('click','mt-qs',function(e){if(!mtFree(e,['p-sale','p-sold']))return;var f=e.features[0],p=f.properties;pop.setLngLat(f.geometry.coordinates).setHTML('<div class="pp-t">'+esc(p.n)+'</div><div class="pp-s">'+esc(p.l)+'</div><div class="pp-s">Vị trí gần đúng theo quy hoạch, chưa phải vị trí ga chính thức</div>').addTo(map)});map.on('click','mt-qh',function(e){if(!mtFree(e,['p-sale','p-sold','mt-qs']))return;var p=e.features[0].properties;pop.setLngLat(e.lngLat).setHTML('<div class="pp-t">'+esc(p.n)+'</div><div class="pp-s">Quy hoạch, chưa có vị trí ga chính thức. Hướng tuyến và chấm ga vẽ gần đúng: '+esc(p.r)+'</div>').addTo(map)});map.on('click','mt-hit',function(e){if(!mtFree(e,['p-sale','p-sold','mt-st','mt-s2','mt-s2e','mt-s6','mt-qh','s-hit']))return;var t=+e.features[0].properties.t;if(mtChoice==='active'){mtPick.value=String(t);mtPick.onchange()}
pop.setLngLat(e.lngLat).setHTML(t===6?'<div class="pp-t">Metro tuyến 6 Bà Quẹo – Phú Hữu</div><div class="pp-s">Chuẩn bị xây: 22,9 km, 17 ga, qua Tân Sơn Nhất, Gò Vấp, Bình Triệu, dự kiến xong năm 2030 (theo Ban Quản lý đường sắt đô thị). Nét đứt và chấm ga vẽ gần đúng.</div>':e.features[0].properties.e?'<div class="pp-t">Metro tuyến 2 nối dài Bến Thành – Thủ Thiêm</div><div class="pp-s">Theo Hàm Nghi, qua sông Sài Gòn, Mai Chí Thọ. Nét đứt và chấm ga vẽ gần đúng.</div><div class="pp-s">6 ga: Hàm Nghi, Tố Hữu, Cung Thiếu nhi, Bệnh viện Quốc tế, Bình Khánh, Thủ Thiêm</div>':t===1?'<div class="pp-t">Metro tuyến 1 Bến Thành – Suối Tiên</div><div class="pp-s">Đang chạy từ 22/12/2024 · 14 ga</div>':'<div class="pp-t">Metro tuyến 2 Bến Thành – Tham Lương</div><div class="pp-s">Đang thi công. Đường tuyến và chấm ga vẽ gần đúng theo đường Cách Mạng Tháng Tám và Trường Chinh.</div><div class="pp-s">11 ga: '+MT_L2G+'</div>').addTo(map)});
['mt-st','mt-s2','mt-s2e','mt-s6','mt-qh','mt-qs','mt-hit'].forEach(function(id){map.on('mouseenter',id,function(){map.getCanvas().style.cursor='pointer'});map.on('mouseleave',id,function(){map.getCanvas().style.cursor=''})});
mtShow()}
function zalo(){var ua=navigator.userAgent;if(!/Zalo/i.test(ua))return;var ios=/iP(hone|ad|od)/i.test(ua),T=ios?'x-safari-'+location.href:'intent://'+location.host+location.pathname+location.search+'#Intent;scheme=https;end',ss=function(k,v){try{if(v)sessionStorage.setItem(k,v);return sessionStorage.getItem(k)}catch(e){return null}};if(ss('koh_bzx'))return;var first=!ss('koh_bza');ss('koh_bza','1');if(first&&ios){setTimeout(function(){try{location.href=T}catch(e){}},300)}
function show1(){if(document.hidden||document.querySelector('.zlh'))return;var d=document.createElement('div');d.className='zlh';d.setAttribute('role','dialog');d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(62px + env(safe-area-inset-bottom));z-index:9990;background:#111;color:#fff;border-radius:16px;padding:14px 14px 12px;font:500 14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.3)';var p=document.createElement('div');p.style.cssText='padding-right:30px;margin-bottom:10px';p.textContent=(ios?'Mở bằng Safari':'Mở bằng trình duyệt')+' để đăng nhập và xem từng căn trên bản đồ.';var a=document.createElement('a');a.href=T;a.textContent=ios?'Mở bằng Safari':'Mở bằng trình duyệt';a.style.cssText='display:block;text-align:center;background:#fff;color:#111;border-radius:12px;padding:12px;font-weight:700;font-size:16px;text-decoration:none';var s=document.createElement('div');s.style.cssText='margin-top:8px;font-size:12px;opacity:.7;text-align:center';s.textContent='Nếu không mở được: bấm ••• ở góc trên, chọn Mở bằng trình duyệt.';var x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Đóng');x.textContent='✕';x.style.cssText='position:absolute;right:6px;top:6px;width:36px;height:36px;border:0;background:none;color:#fff;font-size:17px;cursor:pointer';x.onclick=function(){ss('koh_bzx','1');d.remove()};d.appendChild(x);d.appendChild(p);d.appendChild(a);d.appendChild(s);document.body.appendChild(d)}
setTimeout(show1,first?1800:1200);document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(show1,400)})}
fetch('/api/ban-do-gia/diem',{credentials:'same-origin'}).then(function(r){if(r.status===401){PTS=0;MEM=false;ly();zalo();return null}return r.ok?r.json():null}).then(function(a){if(!a)return;MEM=true;PTS={type:'FeatureCollection',features:a.map(function(p){return {type:'Feature',properties:{n:p.n,v:p.v,s:p.s,y:p.y,u:p.u,i:p.i||''},geometry:{type:'Point',coordinates:[p.x,p.y2]}}})};ly();addPts()}).catch(function(){});
function railLite(){var sc=document.createElement('script');liteDraw=function(){};sec.classList.add('so2d');sc.src='./assets/3d/so-do-2d-1.js';sc.onerror=railLite0;sc.onload=function(){try{window.dnpSoDo({box:box,bdg:sec,COL:COL,BR:BR,fm:fm,metro:[['1','Metro số 1, đang chạy','#08766E',0,MT_L1,MT_ST],['2','Metro số 2, đang thi công','#325FB0',0,[MT_L2],MT_S2],['2e','Metro số 2 nối dài tới Thủ Thiêm','#325FB0',1,[MT_L2E],MT_S2E],['6','Metro số 6, chuẩn bị xây','#C2571A',1,[MT_L6],MT_S6]]})}catch(e){railLite0()}};document.head.appendChild(sc)} function railLite0(){
 box.innerHTML='<canvas aria-label="Sơ đồ 2D giá đất và hành lang đường sắt" style="display:block;width:100%;height:100%;touch-action:none;cursor:grab;background:#f5f6f8"></canvas><div style="position:absolute;top:92px;left:12px;right:12px;display:flex;align-items:start;gap:5px;pointer-events:none"><div style="flex:1;max-width:340px;background:#fffffff5;padding:10px 12px;border-radius:12px;box-shadow:0 2px 10px #13294417;pointer-events:auto;font:13px/1.45 system-ui;color:#203040"><strong id="liteCount">Sơ đồ 2D · Đang tải giá đất</strong><div id="liteDesc" aria-live="polite"></div><input id="liteSearch" type="search" aria-label="Tìm đường trên sơ đồ" placeholder="Tìm đường, quận…" list="liteRoads" style="box-sizing:border-box;width:100%;font:16px system-ui;border:1px solid #d5dbe2;border-radius:7px;padding:5px;margin-top:6px"><datalist id="liteRoads"></datalist></div><div style="pointer-events:auto;display:grid;gap:4px"><button type="button" aria-label="Phóng to">+</button><button type="button" aria-label="Thu nhỏ">−</button><button type="button" aria-label="Về trung tâm">⌂</button></div></div>';
 var cv=box.querySelector('canvas'),g=cv.getContext('2d'),msg=document.getElementById('liteDesc'),cnt=document.getElementById('liteCount'),query=document.getElementById('liteSearch'),roads=[],w,h,cx=106.69,cy=10.785,scale=6500,hits=[],drag=null;
 document.querySelectorAll('#bdgch [data-r]').forEach(function(b){b.style.display='none'});
 box.querySelectorAll('button').forEach(function(b,i){b.style.cssText='width:38px;height:38px;border:1px solid #ddd;background:white;color:#172334;border-radius:10px;font-size:21px';b.onclick=function(){if(i===2){cx=106.69;cy=10.785;scale=6500}else scale=Math.min(120000,Math.max(300,scale*(i?0.65:1.55)));draw()}});
 function xy(p){return [(p[0]-cx)*scale+w/2,(cy-p[1])*scale*1.02+h/2+24]}
 function fitLite(ps){if(!ps.length)return;var a=180,b=90,c=-180,d=-90;ps.forEach(function(p){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])});cx=(a+c)/2;cy=(b+d)/2+42/Math.max(500,scale);scale=Math.min(38000,(w-68)/Math.max(.004,c-a),Math.max(100,h-372)/Math.max(.005,d-b)/1.02);cy=(b+d)/2+25/scale;draw()}
 var todPaths=[];function draw(){g.clearRect(0,0,w,h);hits=[];g.lineCap='round';g.lineJoin='round';
 function line(ps,col,width,dash,txt){var path=new Path2D();ps.forEach(function(p,i){var a=xy(p);if(i)path.lineTo(a[0],a[1]);else path.moveTo(a[0],a[1])});g.setLineDash(dash);g.strokeStyle=col;g.lineWidth=width;g.stroke(path);hits.push([path,txt])}
 todPaths=todCanvas(g,xy);g.globalAlpha=mtOn?0.52:1;if(priceOn)roads.forEach(function(r){line(r.c,COL[BR.filter(function(n){return +r.v>=n}).length],Math.min(7,Math.max(1.6,scale/2600)),[],r.r+' · '+r.d+(r.a&&r.a[0]?' · gần số '+r.a.join('–'):'')+' · '+fm(+r.v)+'/m²')});
 g.globalAlpha=1;if(mtOn){
 var names=[],both=mtChoice==='active';
 function station(s,i){var a=xy([s[1],s[2]]);var hp=new Path2D();hp.arc(a[0],a[1],4,0,7);hits.unshift([hp,s[0]+' · Vị trí gần đúng'+(todId(s[0])?' · '+todInfo(todId(s[0])):''),a]);if(a[0]<-120||a[0]>w||a[1]<0||a[1]>h)return;g.fillStyle='#fff';g.strokeStyle='#15384d';g.lineWidth=2;g.beginPath();g.arc(a[0],a[1],4,0,7);g.fill();g.stroke();g.fillStyle=g.strokeStyle;{g.font='600 11px system-ui';g.strokeStyle='#fff';g.lineWidth=3;var width=g.measureText(s[0]).width,tx=a[0]+width+8>w?a[0]-width-7:a[0]+7;for(var dy of [-6,16,-19,29]){var ty=a[1]+dy;if(names.some(function(v){return Math.abs(v[1]-ty)<14&&tx<v[2]+4&&tx+width+4>v[0]}))continue;names.push([tx,ty,tx+width]);hits[0][3]=[tx,ty,tx+width];g.strokeText(s[0],tx,ty);g.fillText(s[0],tx,ty);break}}}
 if(both||mtChoice==='1'){MT_L1.forEach(function(l){line(l,'#08766e',4,[],'Metro 1 · Bến Thành – Suối Tiên')});MT_ST.forEach(station)}
 if(both||mtChoice==='2'){line(MT_L2,'#325fb0',3.5,[],'Metro 2 · Bến Thành – Tham Lương · đang thi công');g.setLineDash([]);[MT_ST[0]].concat(MT_S2).forEach(station)}if(both||mtChoice==='2'){line(MT_L2E,'#325fb0',3,[7,6],'Metro 2 nối dài · Bến Thành – Thủ Thiêm');g.setLineDash([]);MT_S2E.forEach(station)}if(both||mtChoice==='6'){line(MT_L6,'#c2571a',3.5,[7,6],'Metro 6 · Bà Quẹo – Phú Hữu · chuẩn bị xây, dự kiến xong 2030');g.setLineDash([]);MT_S6.filter(function(s){return !both||(s[0]!=='Ga Bà Quẹo'&&s[0]!=='Ga Bình Thái')}).forEach(station)}if(mtChoice==='q'){MT_Q.forEach(function(q){line(q[3],'rgba(31,35,41,.55)',2.2,[2,6],q[1]+' · quy hoạch, vẽ gần đúng: '+q[2])});g.setLineDash([]);g.font='600 11px system-ui';MT_Q.forEach(function(q){var n=q[3].length,bi=Math.floor(n/2),bd=-1;for(var ii=Math.floor(n*.25);ii<=Math.floor(n*.75);ii++){var pp=xy(q[3][ii]),md=1e9;MT_QS.forEach(function(t){var st=xy([t[1],t[2]]);md=Math.min(md,Math.hypot(st[0]-pp[0],st[1]-pp[1]))});if(md>bd){bd=md;bi=ii}}var a=xy(q[3][bi]),s=q[0]==='TDM'?'Thủ Dầu Một – Tao Đàn':'Tuyến '+q[0],tw=g.measureText(s).width;if(a[0]<0||a[0]>w||a[1]<0||a[1]>h)return;g.fillStyle='rgba(255,255,255,.94)';g.fillRect(a[0]-tw/2-5,a[1]-9,tw+10,18);g.fillStyle='#1F2329';g.fillText(s,a[0]-tw/2,a[1]+4);names.push([a[0]-tw/2-5,a[1]+4,a[0]+tw/2+5])});MT_QS.forEach(function(s){station(s);hits[0][1]=s[0]+' · '+s[3]+' · vị trí gần đúng theo quy hoạch'})}
 }}
 function size(){w=box.clientWidth;h=box.clientHeight;var ratio=Math.min(2,window.devicePixelRatio||1);cv.width=w*ratio;cv.height=h*ratio;g.setTransform(ratio,0,0,ratio,0,0);draw()}
 liteDraw=draw;size();window.addEventListener('resize',size);
 mtPick.onchange=function(){mtChoice=mtPick.value;mtOn=true;mtUi();declutter();ls('koh_bdg_mt','1');msg.textContent=mtPick.selectedOptions[0].textContent+(mtChoice==='q'?' · Chạm ga hoặc tuyến để xem tên, ga vẽ gần đúng theo quy hoạch':' · Chạm ga để xem tên');fitLite(mtPts())};
 mtBtn.onclick=function(){mtOn=!mtOn;ls('koh_bdg_mt',mtOn?'1':'0');mtUi();if(mtOn){mtPick.onchange();return}msg.textContent=mtOn?'Xanh ngọc · Tuyến 1 đang chạy. Xanh lam · Tuyến 2 đang thi công.':'Đã ẩn đường sắt';declutter()};
 cv.onpointerdown=function(e){drag=[e.clientX,e.clientY,cx,cy];cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=function(e){if(drag){cx=drag[2]-(e.clientX-drag[0])/scale;cy=drag[3]+(e.clientY-drag[1])/scale/1.02;draw()}};
 cv.onpointercancel=function(){drag=null};
 cv.onpointerup=function(e){if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){g.save();g.resetTransform();g.lineWidth=14;g.setLineDash([]);var hit=null,dist=16;hits.forEach(function(p){if(!p[2])return;var d=Math.hypot(p[2][0]-e.offsetX,p[2][1]-e.offsetY);if(d<dist){dist=d;hit=p}});if(!hit)hit=hits.find(function(p){return p[3]&&e.offsetX>=p[3][0]&&e.offsetX<=p[3][2]&&Math.abs(e.offsetY-p[3][1]+4)<10})||hits.find(function(p){return !p[2]&&g.isPointInStroke(p[0],e.offsetX,e.offsetY)});if(!hit)hit=todPaths.find(function(v){return g.isPointInPath(v[0],e.offsetX,e.offsetY,'evenodd')});msg.textContent=hit?hit[1]:'Chọn một đoạn đường màu để xem giá.';g.restore()}drag=null};
 function search(){if(!priceOn)priceBtn.click();var v=query.value.trim().toLowerCase();if(!v)return;var a=roads.filter(function(r){return (r.r+' · '+r.d).toLowerCase().includes(v)});msg.textContent=a.length?a[0].r+' · '+a[0].d+' · '+a.length+' đoạn khớp · chọn đoạn để xem giá':'Chưa có đoạn đường phù hợp';if(a.length)fitLite(a.flatMap(function(r){return r.c}))}
 query.onchange=search;query.onkeydown=function(e){if(e.key==='Enter')search()};
 msg.textContent='Chạm đoạn đường để xem giá. Bật Metro để xem tuyến 1, 2, 6 và tuyến quy hoạch.';
 fetch('./assets/data/doan.json').then(function(r){return r.json()}).then(function(a){roads=a.filter(function(r){return r.c&&r.c.length>1});cnt.textContent='Sơ đồ 2D · '+roads.length+' đoạn đường';var list=document.getElementById('liteRoads');Array.from(new Set(roads.map(function(r){return r.r+' · '+r.d}))).sort().forEach(function(n){var o=document.createElement('option');o.value=n;list.appendChild(o)});draw()}).catch(function(){cnt.textContent='Sơ đồ 2D · Chưa tải được giá đất'});
}
if(!window.maplibregl){railLite();return}
try{/* nen duong pho cua minh (24/12); hong thi tu chuyen sang openfreemap */var NHG=0,OFM='https://tiles.openfreemap.org/';map=new maplibregl.Map({container:'bdgm',style:'./assets/map/style.json',transformRequest:function(u,k){if(NHG&&k==='Tile'){var m=/koh-map\.pages\.dev\/nen\/\d+\/(\d+\/\d+\/\d+)\.pbf/.exec(u);if(m)return{url:OFM+'planet/20260927_080001_pt/'+m[1]+'.pbf'}}},center:[106.69,10.785],zoom:13,minZoom:8,maxZoom:18,maxBounds:[[105.65,9.7],[107.85,11.85]],attributionControl:false,dragRotate:false,pitchWithRotate:false,canvasContextAttributes:{antialias:false}})}catch(e){railLite();/* trinh duyet dang tam tat do hoa: thu lai, co lai la tu mo ban do day du */(function(){var n=0,c=document.getElementById('liteCount'),h=setInterval(function(){var g=null;try{g=document.createElement('canvas').getContext('webgl2')}catch(x){}if(g){clearInterval(h);var k=0;try{k=+sessionStorage.getItem('koh_nhip_m')||0;sessionStorage.setItem('koh_nhip_m',k+1)}catch(x){k=9}if(k<3)location.reload()}else if(++n>40)clearInterval(h);else if(n===2&&c&&c.parentNode){var d=document.createElement('div');d.textContent='Trình duyệt đang tạm tắt đồ hoạ nên bản đồ hiện dạng đơn giản. Đóng hẳn trình duyệt rồi mở lại là có bản đồ đầy đủ.';d.style.marginTop='6px';c.parentNode.appendChild(d)}},5000)})();return}
window.__bdgMap=map;(function(){var n=0,co=0;map.once('styledata',function(){co=1});map.on('error',function(e){var u=String(e&&e.error&&e.error.url||'');if(!co&&!n&&/nen\/style/.test(u)){n=9;map.setStyle(OFM+'styles/positron')}else if(/\/nen\/\d+\/\d/.test(u)&&e.error.status!==404&&++n===3)NHG=1})})();map.touchPitch.disable();

(function(){try{
var m=window.__bdgMap;if(!m||window.__nhip)return;
m.cancelPendingTileRequestsWhileZooming=false;var N=window.__nhip={v:1,dang:false,bo:0,ve:0,xong:[]},cv=m.getCanvas(),gl=m.painter&&m.painter.context&&m.painter.context.gl;

var DV=null;try{DV=gl.getExtension('WEBGL_provoking_vertex');if(DV)DV.provokingVertexWEBGL(DV.FIRST_VERTEX_CONVENTION_WEBGL)}catch(e){}N.dinh=DV?1:0;

var HT=document.documentElement,TR0=m.triggerRepaint;m.triggerRepaint=function(){if(HT.classList.contains('pkon')||N.can){N.no=1;return}return TR0.apply(m,arguments)};if(window.MutationObserver)new MutationObserver(function(){if(N.no&&!HT.classList.contains('pkon')){N.no=0;TR0.call(m)}}).observe(HT,{attributes:true,attributeFilter:['class']});
/* 1) nhan: cai nao dang an hoac nam ngoai khung nhin thi khong tinh lai vi tri luc ban do chay; dung lai moi cap nhat mot luot */
var MP=maplibregl.Marker.prototype,A0=MP.addTo,R0=MP.remove,DS=new Set(),NEO={center:'translate(-50%,-50%)',top:'translate(-50%,0)','top-left':'translate(0,0)','top-right':'translate(-100%,0)',bottom:'translate(-50%,-100%)','bottom-left':'translate(0,-100%)','bottom-right':'translate(-100%,-100%)',left:'translate(0,-50%)',right:'translate(-100%,-50%)'};
var RO=window.ResizeObserver?new ResizeObserver(function(L){L.forEach(function(x){var k=x.target.__nk;if(k)xet(k)})}):null;
function hien(e){return e.checkVisibility?e.checkVisibility({visibilityProperty:true}):e.getClientRects().length>0}
function xet(k){var a=!hien(k.getElement());if(k.__an&&!a&&k.__no){k.__an=a;k.__no=0;k.__goc()}k.__an=a}
MP.addTo=function(x){var k=this;if(x===m&&!k.__goc){var g=k._update;k.__goc=function(e){k.__no=0;return g.call(k,e)};
k._update=function(e){var t=e&&e.type;if(t!=='move'&&t!=='moveend'||m.terrain)return k.__goc(e);
if(k.__an){k.__no=1;N.bo++;return}
var p=m.project(k._lngLat),o=k._offset,W=m.transform.width,H=m.transform.height,ng=p.x<-400||p.y<-400||p.x>W+400||p.y>H+400;if(ng&&k.__ng){k.__no=1;N.bo++;return}k.__ng=ng;
if(t==='moveend'||k._rotation||k._rotationAlignment==='map'||k._pitchAlignment==='map')return k.__goc(e);
N.ve++;k._flatPos=k._pos=p.add(o);k._element.style.transform=(NEO[k._anchor]||NEO.center)+' translate('+k._pos.x+'px, '+k._pos.y+'px) rotateX(0deg) rotateZ(0deg)'}}
var r=A0.apply(k,arguments);if(x===m){DS.add(k);var e=k.getElement();e.__nk=k;k.__an=false;if(RO)RO.observe(e)}return r};
MP.remove=function(){DS.delete(this);if(RO&&this._element)RO.unobserve(this._element);return R0.apply(this,arguments)};
var tq=0;function quet(){tq=performance.now();DS.forEach(xet)}
function don(){DS.forEach(function(k){if(k.__no)k.__goc()})}
/* 2) mot cong tac chung: N.dang = nguoi xem dang keo, xoay, phong. Viec nang (xep nhan, tai lop, doi kich thuoc) goi N.sau(f) de cho dung han */
var hen=0,nut=0;function yen(){clearTimeout(hen);hen=setTimeout(function(){if(m.isMoving()||nut){yen();return}N.dang=false;HT.removeAttribute('data-chay');don();var q=N.xong;N.xong=[];q.forEach(function(f){try{f()}catch(e){}})},160)}
N.sau=function(f){if(!N.dang){f();return}if(N.xong.indexOf(f)<0)N.xong.push(f)};
m.on('movestart',function(){if(!N.dang){N.dang=true;HT.setAttribute('data-chay','');quet()}clearTimeout(hen)});m.on('moveend',yen);m.on('move',function(){if(performance.now()-tq>400)quet()});
cv.addEventListener('pointerdown',function(){nut=1});['pointerup','pointercancel','blur'].forEach(function(t){window.addEventListener(t,function(){nut=0},true)});

if(gl&&gl.texStorage2D){var S0=gl.texStorage2D,V0=gl.viewport,MAX=Math.min(screen.width,screen.height)<=700?1024:2048;gl.texStorage2D=function(t,l,f,w,h){if(f===gl.DEPTH_COMPONENT24&&w===h&&w>MAX){N.bong=(N.bong||0)+1;w=h=MAX}/* bong 16 bit: nhe bang nua bo nho, may ve bong nhanh hon */if(f===gl.DEPTH_COMPONENT24&&w===h&&w>=1024&&!N.bong24)f=gl.DEPTH_COMPONENT16;return S0.call(gl,t,l,f,w,h)};gl.viewport=function(x,y,w,h){if(w===h&&(w===4096||w===2048))w=h=MAX;return V0.call(gl,x,y,w,h)}}

var K='koh_nhip',sec=document.getElementById('bdg'),D={};try{D=JSON.parse(localStorage.getItem(K)||'{}');if(!D.t||Date.now()-D.t>6048e5)D={}}catch(e){}
function luu(){D.t=Date.now();try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
/* dang xem Du an 3D ma trinh duyet tat ngang (het bo nho): moi 3 giay ghi du an dang mo; roi trang dang hoang thi xoa. Mo lai thay con ghi moi thi ve dung du an do, ban nhe */
var SO='koh_nhip_song',lai=null,matDh=0,roi=0;try{lai=JSON.parse(sessionStorage.getItem(SO)||'null');sessionStorage.removeItem(SO);if(lai&&(Date.now()-lai.t>18e4||location.search||lai.n>2))lai=null;if(lai&&!lai.a){/* bao ve may chu lan trang bi ngat: du an, doan dang nghe, da mo bao lau. Khong kem ten hay tai khoan */try{navigator.sendBeacon('/api/ban-do-gia/nhay',JSON.stringify({k:'ngat',x:lai,g:JSON.parse(sessionStorage.getItem('koh_gt_nghe')||'null'),nhe:D.mat&&Date.now()-D.mat<864e5?1:0,w:screen.width,o:(navigator.userAgent.match(/OS [0-9_]+|Android [0-9]+/)||[''])[0]}))}catch(e){}D.mat=Date.now();luu()}}catch(e){lai=null}
function song(){if(roi)return;try{var A=window.__bdg3d,i=A&&A.on()&&A.cur();if(i)sessionStorage.setItem(SO,JSON.stringify({i:i,t:Date.now(),d:matDh,z:+m.getZoom().toFixed(1),l:(function(){try{return m.getLayersOrder().filter(function(x){return/^dnp/.test(x)}).length}catch(e){return-1}})(),u:Math.round(performance.now()/1e3),a:document.hidden?1:0,n:lai?lai.n+1:1}));else if(!lai)sessionStorage.removeItem(SO)}catch(e){}}
setInterval(song,3e3);document.addEventListener('visibilitychange',song);window.addEventListener('pageshow',function(){roi=0});window.addEventListener('pagehide',function(){roi=1;if(!matDh)try{sessionStorage.removeItem(SO)}catch(e){}});
if(lai)m.once('load',function(){var k=0,h=setInterval(function(){if(window.__bdg3d){clearInterval(h);if(!window.__bdg3d.on())window.__bdg3d.go(lai.i);setTimeout(function(){lai=null},6e4)}else if(++k>40)clearInterval(h)},250)});
N.nhe=!!(D.mat&&Date.now()-D.mat<864e5);
var may='';try{var x=gl.getExtension('WEBGL_debug_renderer_info');may=String(x&&gl.getParameter(x.UNMASKED_RENDERER_WEBGL)||'')}catch(e){}
N.may=may;
var net0=m.getPixelRatio(),mau=[],tv=0;
function ba(){return sec.classList.contains('d3')||m.getPitch()>20}
/* 3D: so diem anh co dinh suot luc xem. Ba muc cho may tinh va dien thoai; may nao keo duoi 25 hinh moi giay thi ha mot muc, chi doi luc ban do dung yen. Ha ma khong nhanh hon 15% thi tra lai muc cu va thoi han (cham vi thu khac, khong phai do net) */
var MUC=[[5e6,36e5,28e5],[15e5,11e5,8e5]];
function muc(b){var dt=window.innerWidth<=700,c=Math.max(1,Math.sqrt(MUC[dt?1:0][Math.min(2,b)]/Math.max(1,m.transform.width*m.transform.height)));if(!dt&&b)return Math.min(muc(0),Math.max(net0>=2?1.5:net0,b===2?1:1.5));return dt?Math.min(net0,c):Math.min(Math.max(net0,2),Math.max(c,Math.min(net0,1.5)))}
/* may tinh ve cham: thu thang do net bang dung man hinh, co lam min ca luc chay; phai nhanh hon it nhat 15% moi giu, khong thi ve nhu cu. Moi may thu mot lan */

function lv(){return D.lv===void 0?(D.mb?1:0):D.lv}
function bac2(){if(!sec.classList.contains('d3')||!N.cuoi||mau.length<20||N.nhe)return;var g=N.cuoi,v=lv(),con=v<2&&(D.lk||0)<2&&muc(v+1)<muc(v)-.1;if(D.tl){D.tl=0;D.sau=g;if(g>D.truoc*.9){D.lv=Math.max(0,v-1);D.lk=(D.lk||0)+1}}else if(g>(con?v?28:20:33)&&(con||!D.kam)){D.kn=(D.kn||0)+1;if(D.kn>1){D.kn=0;if(con){D.truoc=g;D.lv=v+1;D.tl=1;if(!D.mb){D.mb=1;if(N.doimin)N.doimin()}}else D.kam=1}}else D.kn=0;luu()}
function bac(){if(window.innerWidth>700){bac2();return}if(!sec.classList.contains('d3')||!N.cuoi||mau.length<20||D.khoa||N.nhe)return;if(D.thu){D.thu=0;if(N.cuoi>D.truoc*.85){D.bac--;D.khoa=1}luu()}else if(N.cuoi>40&&(D.bac||0)<2&&muc((D.bac||0)+1)<muc(D.bac||0)-.1){D.truoc=N.cuoi;D.bac=(D.bac||0)+1;D.thu=1;luu()}}
/* nhip chung khi dung yen: xe, nguoi, nuoc... xin ve lai qua N.xin(), nhieu lop xin cung luc van chi ve mot lan; nghi khi 25 giay khong cham, khi dang keo, khi tab an */
var tay=Date.now(),hx=0;['pointerdown','pointermove','wheel','touchmove','keydown'].forEach(function(k){sec.addEventListener(k,function(){tay=Date.now()},{passive:true,capture:true})});m.on('moveend',function(){tay=Date.now()});
N.xin=function(){if(hx||N.nhe||N.phim||document.hidden)return false;hx=setTimeout(function(){hx=0;if(!N.dang&&!document.hidden&&Date.now()-tay<25e3)m.triggerRepaint()},Math.min(1500,Math.max(window.innerWidth<=700?125:66,3*(N.cuoi||0))));return true};
function net(){if(N.can)return;var dt=window.innerWidth<=700,d3=sec.classList.contains('d3'),r=ba()&&N.nhe?(dt?muc(0):net0):net0;if(d3&&!N.nhe)r=muc(dt?D.bac||0:lv());if(Math.abs(m.getPixelRatio()-r)>.01){m.setPixelRatio(r);/* doi co thi khung bi xoa trang, thu vien khong tu ve lai: ve ngay trong cung mot nhip */if(m.style)m.redraw()}}
if(sec&&window.MutationObserver)new MutationObserver(function(){N.sau(net)}).observe(sec,{attributes:true,attributeFilter:['class']});
m.on('render',function(){var t=performance.now(),d=t-tv;tv=t;if(N.dang&&d<700)mau.push(d);if(mau.length>60)mau.shift()});
/* may tinh cham: khi khong ai cham 60 giay thi tu do moi lop ton bao nhieu, moi ngay mot lan, xong ve lai dung hinh cu ngay trong cung nhip nen khong thay gi; cham vao la thoi (28/12) */
(function(){var P=m.painter,G=gl,lan=0,b1=new Uint8Array(4);if(!P||!G)return;function yen(){return N.epdo||Date.now()-tay>6e4&&!document.hidden&&document.hasFocus()}
function doc(){G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,b1)}
function mot(k){var t,j;try{if(k==='diem'){G.viewport=function(){WebGL2RenderingContext.prototype.viewport.call(G,0,0,8,8)};P.context.setDirty()}else if(k!=='du')N.bo=k;m.redraw();doc();t=performance.now();m.redraw();m.redraw();j=performance.now();doc();return[(performance.now()-t)/2,(j-t)/2]}finally{N.bo='';if(k==='diem'){delete G.viewport;P.context.setDirty()}m.redraw()}}
function chay(){var A=window.__bdg3d,H=String(new Date().getDate()),K={},L,i=0,cu=tay;if(lan>2||D.dl===H||!A||!A.on()||N.nhe||N.dang||sec.classList.contains('gtnvs')||!yen()||window.innerWidth<=700||!(D.mb||N.epdo))return;lan++;
L=['du','diem','*'].concat(m.style._order.filter(function(k){return k.slice(0,3)==='dnp'}));L=L.concat(L);
(function buoc(){if(tay!==cu||document.hidden||N.dang)return;if(i<L.length){var k=L[i++],r=mot(k),n=k.replace('dnp3d-','.').replace('dnp','');if(!K[n]||r[0]<K[n][0])K[n]=r.map(function(x){return Math.round(x*10)/10});setTimeout(buoc,N.epdo?50:700);return}
D.dl=H;luu();N.kq=K;try{navigator.sendBeacon('/api/ban-do-gia/nhay',JSON.stringify({k:'do',i:'lop',p:A.cur(),r:m.getPixelRatio(),w:m.transform.width,z:Math.round(m.getZoom()*10)/10,u:N.phu?1:0,q:K}).slice(0,899))}catch(e){}})()}
N.dolop=chay;setInterval(chay,15e3)})();
N.do=function(){if(mau.length<12)return 0;var a=mau.slice().sort(function(x,y){return x-y});return Math.round(a[a.length>>1])};
var gui=0;function guiDo(){var v=N.vong?1:0;N.vong=0;if(gui>5||mau.length<20||!ba())return;gui++;try{var a=mau.slice().sort(function(x,y){return x-y}),A=window.__bdg3d;navigator.sendBeacon('/api/ban-do-gia/nhay',JSON.stringify({k:'do',v:v,i:A&&A.on()?A.cur():'nha',g:Math.round(a[a.length>>1]),x:Math.round(a[Math.floor(a.length*.95)]),n:a.length,r:+m.getPixelRatio().toFixed(2),w:m.transform.width,h:m.transform.height,d:window.devicePixelRatio,nhe:N.nhe?1:0,b:window.innerWidth>700?lv():D.bac||0,t:Math.round(N.cat.ve/1e3),c:N.cat.cho,f:N.tmin||0,mb:D.mb||0,k2:[D.lk||0,D.truoc||0,D.sau||0],km:N.khongmin?1:D.kam?2:0,j:+(N.js||0).toFixed(1),l:N.cat.lenh,u:N.phu?-1:N.dai?N.dai[1]-N.dai[0]:10}))}catch(e){}}
function cham(){N.cuoi=N.do();guiDo();/* tro ly dang noi: giua hai canh cung khong doi co hinh */if(!sec.classList.contains('gtnvs')){bac();net()}mau=[]}
m.on('moveend',function(){N.sau(cham)});

(function(){var KH={dnpngx:[376,285,420,160],'dnpcpd-champaca':[-170,303,420,80],dnpgsl:[-1911,555,600,220]},P=m.painter,G=gl;if(!P||!P.renderLayer||!G||!G.createQuery)return;
var RL=P.renderLayer,R=P.render,mt=null,vt={},cuoi='',lien=0,q=null,cho=0,pr=null,uz=null,um=null,va=null,hong=0,ho=[1,1,1,1,1,1,1,1,1,1],lk=[0,0,0,0,0,0,0,0,0,0];N.phu=false;N.boqua=0;N.dai=null;
function goc(k){var c=KH[k],x=[],X=111319.49*Math.cos(10.8935*Math.PI/180);[-1,1].forEach(function(a){[-1,1].forEach(function(b){var l=maplibregl.MercatorCoordinate.fromLngLat([106.7925+(c[0]+a*c[2])/X,10.8935-(c[1]+b*c[2])/110575]);[0,c[3]].forEach(function(h){x.push([l.x,l.y,h*l.meterInMercatorCoordinateUnits()])})})});return x}
var hop={};Object.keys(KH).forEach(function(k){hop[k]=goc(k)});
function ngoai(k){if(!mt)return false;var t=[1,1,1,1,1];hop[k].forEach(function(v){var x=mt[0]*v[0]+mt[4]*v[1]+mt[8]*v[2]+mt[12],y=mt[1]*v[0]+mt[5]*v[1]+mt[9]*v[2]+mt[13],w=mt[3]*v[0]+mt[7]*v[1]+mt[11]*v[2]+mt[15];if(x>-w)t[0]=0;if(x<w)t[1]=0;if(y>-w)t[2]=0;if(y<w)t[3]=0;if(w>0)t[4]=0});return t[0]||t[1]||t[2]||t[3]||t[4]}
function hoi(){/* luoi 32 x 20 diem trai deu man hinh, dat ngay truoc nen: diem nao ve duoc la cho do chua co mat dat 3D */
if(q){if(!G.getQueryParameter(q[9],G.QUERY_RESULT_AVAILABLE)){if(++cho>30){q.forEach(function(x){G.deleteQuery(x)});q=null;cho=0;moHet()}return}
/* hoi rieng 10 dai ngang (dai 0 o day man hinh): dai nao phu kin hai lan lien thi nghi ve nen o dai do, ho la mo lai ngay */
cho=0;var lai=0,t0=99,t1=-1;q.forEach(function(x,i){if(G.getQueryParameter(x,G.QUERY_RESULT)){lk[i]=0;if(!ho[i]){ho[i]=1;lai=1}}else if(++lk[i]>=2)ho[i]=0;if(ho[i]){t0=Math.min(t0,i);t1=i}G.deleteQuery(x)});q=null;N.phu=t1<0;N.dai=t1<0?[0,0]:[Math.max(0,t0-1),Math.min(10,t1+2)];if(lai)m.triggerRepaint()}
dat();G.depthFunc(G.LESS);G.depthMask(false);G.disable(G.STENCIL_TEST);q=ho.map(function(x,i){var y=G.createQuery();G.beginQuery(G.ANY_SAMPLES_PASSED,y);G.drawArrays(G.POINTS,3+i*64,64);G.endQuery(G.ANY_SAMPLES_PASSED);return y});tra()}
function moHet(){N.phu=false;N.dai=null;for(var i=0;i<10;i++){ho[i]=1;lk[i]=0}}
function hepDai(){/* 1: chi ve nen trong dai con ho */if(!N.dai||N.dai[1]-N.dai[0]>=10)return false;var h=G.drawingBufferHeight/10,y=Math.floor(N.dai[0]*h);G.enable(G.SCISSOR_TEST);G.scissor(0,y,G.drawingBufferWidth,Math.ceil(N.dai[1]*h)-y);return true}

var vet=[];function mepDat(){var v=window.__tiqVung,H=m.transform.height,W=m.transform.width,lo=99,hi=-1,i,j,k;var c0=m.getCenter(),q=maplibregl.MercatorCoordinate.fromLngLat(c0),g=[q.x,q.y,m.getZoom(),m.getBearing(),m.getPitch()],o,px=0;vet.push(g);if(vet.length>4)vet.shift();o=vet[0];/* chi khi bay nhanh, tren 60 diem anh trong ba hinh; cham hon thi card tra loi kip */px=Math.hypot(g[0]-o[0],g[1]-o[1])*512*Math.pow(2,g[2])+Math.abs(g[2]-o[2])*W*.35+(Math.abs((g[3]-o[3]+540)%360-180)+Math.abs(g[4]-o[4]))*H/57;if(px<60||!v||!N.dai||N.dai[1]-N.dai[0]>=10)return;function xa(x,y){var c=maplibregl.MercatorCoordinate.fromLngLat(m.unproject([x,y])),X=(c.x-v.x)/v.a,Z=(c.y-v.y)/v.b,d=1e9;for(k=0;k<6;k++){var a=v.p[k*4],b=v.p[k*4+1],q=v.p[k*4+2]-a,s=v.p[k*4+3]-b,t=Math.max(0,Math.min(1,((X-a)*q+(Z-b)*s)/Math.max(1,q*q+s*s)));d=Math.min(d,Math.hypot(X-a-q*t,Z-b-s*t)-v.r[k])}return d>-90}
for(i=0;i<=10;i++)for(j=0;j<=4;j++)if(xa(W*j/4,H*(1-i/10))){lo=Math.min(lo,Math.max(0,i-1));hi=Math.max(hi,Math.min(10,i+1));break}
if(hi<0)return;if(N.phu){N.phu=false;N.dai=[lo,hi]}else N.dai=[Math.min(lo,N.dai[0]),Math.max(hi,N.dai[1])];N.mep=(N.mep||0)+1}
function dat(){/* chuan bi ve khong mau, o do sau xa nhat cua lop 3D */
if(!pr){var s=function(t,c){var o=G.createShader(t);G.shaderSource(o,c);G.compileShader(o);return o};pr=G.createProgram();G.attachShader(pr,s(G.VERTEX_SHADER,'#version 300 es'+String.fromCharCode(10)+'uniform float z;void main(){int i=gl_VertexID;vec2 p=i<3?vec2(i==1?3.:-1.,i==2?3.:-1.):vec2(float((i-3)%32)/31.,float((i-3)/32)/19.)*1.996-.998;gl_Position=vec4(p,z,1.);gl_PointSize=1.;}'));G.attachShader(pr,s(G.FRAGMENT_SHADER,'#version 300 es'+String.fromCharCode(10)+'precision mediump float;out vec4 c;uniform vec4 m;void main(){c=m;}'));G.linkProgram(pr);um=G.getUniformLocation(pr,'m');uz=G.getUniformLocation(pr,'z');va=G.createVertexArray()}
G.useProgram(pr);G.uniform1f(uz,2*P.depthRangeFor3D[1]-1);G.bindVertexArray(va);G.depthRange(0,1);G.enable(G.DEPTH_TEST);G.colorMask(false,false,false,false);G.disable(G.CULL_FACE);G.disable(G.BLEND);G.disable(G.SCISSOR_TEST)}
function lap(){/* nen dang nghi: khe ho giua hai mang dat 3D lap bang mau dat, khong de lo nen trong */dat();var d=/(^| )d3dem( |$)/.test(document.getElementById('bdg').className);G.colorMask(true,true,true,true);G.uniform4f(um,d?.13:.76,d?.13:.73,d?.15:.67,1);G.depthFunc(G.LESS);G.depthMask(false);G.disable(G.STENCIL_TEST);var h=G.drawingBufferHeight/10,y0=Math.floor(N.dai[0]*h),y1=Math.ceil(N.dai[1]*h),w=G.drawingBufferWidth;G.enable(G.SCISSOR_TEST);if(y0>0){G.scissor(0,0,w,y0);G.drawArrays(G.TRIANGLES,0,3)}if(y1<G.drawingBufferHeight){G.scissor(0,y1,w,G.drawingBufferHeight-y1);G.drawArrays(G.TRIANGLES,0,3)}G.disable(G.SCISSOR_TEST);tra()}
function tra(){G.bindVertexArray(null);G.colorMask(true,true,true,true);G.depthMask(true);P.context.setDirty();P.setBaseState()}
function datLdh(t,g){/* lop Lang Dai hoc ve mat dat o lenh dau tien, khong ghi do sau: danh dau giup bang bit 128 */
var n=0;G.drawElements=function(){var c=WebGL2RenderingContext.prototype.drawElements;if(n++||N.ghi)return c.apply(G,arguments);G.enable(G.STENCIL_TEST);G.stencilMask(128);G.stencilFunc(G.ALWAYS,128,128);G.stencilOp(G.KEEP,G.KEEP,G.REPLACE);c.apply(G,arguments);G.disable(G.STENCIL_TEST);G.stencilOp(G.KEEP,G.KEEP,G.KEEP);G.stencilMask(255)};
try{RL.apply(t,g)}finally{delete G.drawElements}}
function chep(){/* dat 3D khong ghi do sau, chi danh dau bit 128: chep dau do sang do sau */dat();G.depthFunc(G.LEQUAL);G.depthMask(true);G.enable(G.STENCIL_TEST);G.stencilFunc(G.EQUAL,128,128);G.stencilOp(G.KEEP,G.KEEP,G.KEEP);G.drawArrays(G.TRIANGLES,0,3);tra()}
P.render=function(st){vt={};mt=null;cuoi='';N.boqua=0;try{if(!N.het&&st&&st._order){var o=st._order,i=o.indexOf('dnptiq');if(i>0&&m.getZoom()>=12.6)for(var n=0;n<i;n++)vt[o[n]]=1;else moHet();if(i>0)o.forEach(function(k){if(/^dnp/.test(k)&&k!=='dnp3d-d')cuoi=k});mt=m.transform.getProjectionDataForCustomLayer(true).mainMatrix;if(i>0)mepDat()}else moHet()}catch(e){vt={};mt=null;moHet()}return R.apply(this,arguments)};
/* lop nen da bi mat dat 3D che kin thi khong ve, nen khoi ve ca khuon cat o cua no (hon nua so lenh ve moi khung luc xoay, 28/12) */
var CM=P._renderTileClippingMasks;if(CM)P._renderTileClippingMasks=function(l){if(l&&N.phu&&!N.het&&vt[l.id]&&l.type!=='background'&&l.type!=='custom'){N.bokhuon=(N.bokhuon||0)+1;return}return CM.apply(this,arguments)};
P.renderLayer=function(a,b,l){var k=l&&l.id;if(N.bo&&k&&(N.bo===k||N.bo==='*'))return;if(k){if(N.phu&&vt[k]&&l.type!=='background'&&l.type!=='custom'){N.boqua++;return}if(vt[k]&&l.type!=='custom'&&hepDai()){try{RL.apply(this,arguments)}finally{G.disable(G.SCISSOR_TEST)}return}var d3=!N.het&&!hong&&cuoi&&this.renderPass==='translucent';if(k==='dnptiq'&&d3){/* lop dat 3D danh dau diem da ve bang bit 128 cua stencil, dat rieng cua du an thi ghi do sau; xoa dau cu truoc, hoi sau lop cuoi */G.disable(G.SCISSOR_TEST);P.currentStencilSource=void 0;G.stencilMask(128);G.clearStencil(0);G.clear(G.STENCIL_BUFFER_BIT);G.stencilMask(255);P.context.setDirty()}var nk=hop[k]&&ngoai(k);if(nk&&!m.isMoving()&&window.innerWidth>700&&(l.__am||0)<2){/* ve moi hai lan luc dung yen: do bong va xep khoi san, de luc quay toi khong nang dot ngot (27/12) */l.__am=(l.__am||0)+1;nk=false}if(nk)N.boqua++;else if(k==='dnp3dl'&&d3)datLdh(this,arguments);else RL.apply(this,arguments);if((k==='dnptiq'||k==='dnp3dl')&&d3){try{chep()}catch(e){hong=1;moHet()}}if(k===cuoi&&d3){try{var bo=N.dai&&N.dai[1]-N.dai[0]<10;hoi();if(bo)lap()}catch(e){hong=1;moHet()}}return}return RL.apply(this,arguments)}})();

(function(){var P=m.painter,G=gl;if(!P||!P.render||!G||!G.copyTexSubImage2D||!G.createVertexArray)return;var R=P.render,L=P.renderLayer,pr=null,va,tx,up,uk,W=0,H=0,xong=1,hong=0,ML=1,MT=0,KM='uniform float k;void main(){mm();if(k<1.)o.rgb=mix(texture(t,gl_FragCoord.xy*p).rgb,o.rgb,k);}';
function dung(){var x=String.fromCharCode(10),s=function(t,c){var o=G.createShader(t);G.shaderSource(o,'#version 300 es'+x+c);G.compileShader(o);return o};pr=G.createProgram();
G.attachShader(pr,s(G.VERTEX_SHADER,'void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}'));
G.attachShader(pr,s(G.FRAGMENT_SHADER,D.mb?/* ban nhe cho may yeu */'precision highp float;uniform sampler2D t;uniform vec2 p;out vec4 o;float L(vec2 u){return dot(texture(t,u).rgb,vec3(.299,.587,.114));}'+
'void mm(){vec2 u=gl_FragCoord.xy*p;vec4 M=texture(t,u);float a=L(u+vec2(-.5,-.5)*p),b=L(u+vec2(.5,-.5)*p),c=L(u+vec2(-.5,.5)*p),d=L(u+vec2(.5,.5)*p),l=dot(M.rgb,vec3(.299,.587,.114)),mi=min(l,min(min(a,b),min(c,d))),ma=max(l,max(max(a,b),max(c,d)));if(ma-mi<max(.04,ma*.08)){o=M;return;}'+
'vec2 k=vec2((c+d)-(a+b),(a+c)-(b+d));k=clamp(k/(min(abs(k.x),abs(k.y))+max((a+b+c+d)*.03125,.0078)),-8.,8.)*p;vec3 A=.5*(texture(t,u-k/6.).rgb+texture(t,u+k/6.).rgb),B=A*.5+.25*(texture(t,u-k*.5).rgb+texture(t,u+k*.5).rgb);float z=dot(B,vec3(.299,.587,.114));o=vec4(z<mi||z>ma?A:B,M.a);}'+KM:'precision highp float;uniform sampler2D t;uniform vec2 p;out vec4 o;float L(vec2 u){return dot(texture(t,u).rgb,vec3(.299,.587,.114));}'+
'void mm(){vec2 u=gl_FragCoord.xy*p;vec4 M=texture(t,u);float lm=dot(M.rgb,vec3(.299,.587,.114)),N=L(u+vec2(0.,p.y)),Z=L(u-vec2(0.,p.y)),E=L(u+vec2(p.x,0.)),V=L(u-vec2(p.x,0.)),mi=min(lm,min(min(N,Z),min(E,V))),ma=max(lm,max(max(N,Z),max(E,V))),r=ma-mi;if(r<max(.05,ma*.1)){o=M;return;}'+
'float A=L(u-p),D=L(u+p),B=L(u+vec2(p.x,-p.y)),C=L(u+vec2(-p.x,p.y)),b=smoothstep(0.,1.,clamp(abs((2.*(N+Z+E+V)+A+B+C+D)/12.-lm)/r,0.,1.));b=b*b*.75;'+
'bool ng=abs(C+A-2.*V)+2.*abs(N+Z-2.*lm)+abs(D+B-2.*E)>=abs(C+D-2.*N)+2.*abs(E+V-2.*lm)+abs(A+B-2.*Z);float l1=ng?Z:V,l2=ng?N:E,g1=abs(l1-lm),g2=abs(l2-lm),g=max(g1,g2)*.25,la;vec2 s=ng?vec2(0.,p.y):vec2(p.x,0.),k=ng?vec2(p.x,0.):vec2(0.,p.y);if(g1>=g2){s=-s;la=.5*(l1+lm);}else la=.5*(l2+lm);'+
'vec2 v=u+s*.5;float e1=0.,e2=0.,q1=0.,q2=0.,d=1.;bool x1=false,x2=false;for(int i=0;i<6;i++){d=i==0?1.:i==1?1.5:i<4?2.:i==4?4.:8.;if(!x1){q1+=d;e1=L(v-k*q1)-la;x1=abs(e1)>=g;}if(!x2){q2+=d;e2=L(v+k*q2)-la;x2=abs(e2)>=g;}if(x1&&x2)break;}'+
'float f=((q1<q2?e1:e2)<0.)!=(lm<la)?.5-min(q1,q2)/(q1+q2):0.;o=vec4(texture(t,u+s*max(f,b)).rgb,M.a);}'+KM));
G.linkProgram(pr);if(!G.getProgramParameter(pr,G.LINK_STATUS)){hong=1;return}up=G.getUniformLocation(pr,'p');uk=G.getUniformLocation(pr,'k');va=G.createVertexArray();tx=G.createTexture();N.soi=1;W=H=0}
/* nhin lai khung vua ve o nam diem, chi mot hinh sau khi quay lai trang hoac doi cach lam min: den het thi tat lam min, van den thi mo lai trang dung cho */
function soiDen(){try{if(G.isContextLost()||!m.style||!m.style._loaded)return;var b=new Uint8Array(4),i;for(i=1;i<6;i++){G.readPixels(G.drawingBufferWidth*i/6|0,G.drawingBufferHeight*i/6|0,1,1,G.RGBA,G.UNSIGNED_BYTE,b);if(b[0]+b[1]+b[2]>0){N.den=0;return}}N.den=(N.den||0)+1;if(N.den<3){N.khongmin=1;N.soi=1;setTimeout(function(){m.triggerRepaint()},50)}else if(N.molai)N.molai('den')}catch(e){}}
function min(){xong=1;var nh=D.mb&&D.kam&&!N.epmin&&window.innerWidth>700,lu=performance.now();if(nh){ML=Math.max(0,Math.min(1,ML+(m.isMoving()?-1:1)*Math.min(100,lu-MT)/300));if(m.isMoving()){boMin=1;MT=lu;if(!ML)return}else if(ML<1)m.triggerRepaint()}else ML=1;MT=lu;if(hong||N.khongmin||!ba()||G.isContextLost())return;try{if(!pr)dung();if(hong)return;var w=G.drawingBufferWidth,h=G.drawingBufferHeight;G.bindFramebuffer(G.FRAMEBUFFER,null);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,tx);
if(w!==W||h!==H){W=w;H=h;G.texImage2D(G.TEXTURE_2D,0,G.RGBA8,w,h,0,G.RGBA,G.UNSIGNED_BYTE,null);[[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR],[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE]].forEach(function(a){G.texParameteri(G.TEXTURE_2D,a[0],a[1])})}
G.disable(G.SCISSOR_TEST);G.copyTexSubImage2D(G.TEXTURE_2D,0,0,0,0,0,w,h);G.useProgram(pr);G.uniform2f(up,1/w,1/h);G.uniform1f(uk,ML);G.bindVertexArray(va);G.viewport(0,0,w,h);[G.DEPTH_TEST,G.STENCIL_TEST,G.BLEND,G.CULL_FACE].forEach(function(c){G.disable(c)});G.colorMask(true,true,true,true);G.drawArrays(G.TRIANGLES,0,3);G.bindVertexArray(null);P.context.setDirty();P.setBaseState()}catch(e){hong=1}}
P.renderLayer=function(a,b,l){if(!l||this.renderPass!=='translucent')return L.apply(this,arguments);if(!xong&&xc&&l.id==='dnp3d-x')min();if(l.id!=='dnptiq'||N.khonglui)return L.apply(this,arguments);/* nha nen lui mot chut: mat trung voi nha cua du an thi du an thang han, khong tranh nhau chop tat */G.enable(G.POLYGON_OFFSET_FILL);G.polygonOffset(1,4);try{return L.apply(this,arguments)}finally{G.disable(G.POLYGON_OFFSET_FILL);G.polygonOffset(0,0)}};
/* moi lan mo trang do mot lan luc dung yen: buoc nay ton qua 16 ms (dien thoai 8) thi may nay thoi, de khung hinh chay nhanh. N.epmin=1 de luon bat khi thu */
/* doi sang ban lam min nhe ngay khi biet may cham */N.doimin=function(){if(pr){G.deleteProgram(pr);pr=null}};var boMin=0;m.on('moveend',function(){if(boMin){boMin=0;m.triggerRepaint()}});
var luc=0;m.on('moveend',function(){luc=Date.now()});function doMin(){luc=-1;var b=new Uint8Array(4),d=function(){G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,b)};d();var t=performance.now();min();min();min();d();N.tmin=Math.round((performance.now()-t)/.3)/10;if(N.tmin>(window.innerWidth<=700?8:16)){if(D.mb)N.khongmin=1;else{/* nang qua: lan sau dung ban nhe, cho dung yen roi do lai */D.mb=1;luu();G.deleteProgram(pr);pr=null;luc=Date.now()}}m.triggerRepaint()}
var xc=0;
P.render=function(st){xong=0;var tj=performance.now(),o=st&&st._order||[];xc=o.slice(o.indexOf('dnp3d-x')+1).every(function(k){return k==='dnp-nguoi'});var r=R.apply(this,arguments);if(!xong)min();if(N.soi>0&&--N.soi===0)soiDen();N.js=(N.js||0)*.9+(performance.now()-tj)*.1;if(luc>0&&!N.epmin&&!N.khongmin&&!hong&&ba()&&!m.isMoving()&&!N.vong&&Date.now()-luc>2500&&m.loaded())try{doMin()}catch(e){}return r}})();
/* 10) moi ngay mot lan, may tinh tu do card do hoa ton bao nhieu cho tung lop luc ban do dang chay. Hoi khong cho nen khong lam cham hinh nao; moi hinh chi do mot lop */
(function(){var X=gl&&window.innerWidth>700&&gl.getExtension('EXT_disjoint_timer_query_webgl2'),P=m.painter,G=gl,H=String(new Date().getDate()),K={},cho=[],dem=0,xong=0,k='',mo=0,LE=0;if(!X||!P||D.gio===H)return;var R=P.render,L=P.renderLayer;
function bat(){if(mo||cho.length>5)return;try{mo=G.createQuery();G.beginQuery(X.TIME_ELAPSED_EXT,mo)}catch(e){mo=0;xong=1}}
function tat(){if(!mo)return;G.endQuery(X.TIME_ELAPSED_EXT);cho.push([k,mo]);mo=0}
function lay(){while(cho.length&&G.getQueryParameter(cho[0][1],G.QUERY_RESULT_AVAILABLE)){var c=cho.shift(),t=G.getQueryParameter(c[1],G.QUERY_RESULT)/1e6;G.deleteQuery(c[1]);if(t<1e3)(K[c[0]]=K[c[0]]||[]).push(t)}}
function giua(a){a=a.slice().sort(function(x,y){return x-y});return Math.round(a[a.length>>1]*10)/10}
function gui(){xong=1;var A=window.__bdg3d,q={};D.gio=H;luu();Object.keys(K).forEach(function(n){q[n.replace('dnp3d-','.').replace('dnp','')]=giua(K[n])});N.gio=q;try{navigator.sendBeacon('/api/ban-do-gia/nhay',JSON.stringify({k:'do',i:'gio',p:A&&A.cur(),dv:N.dinh,g:N.do(),r:m.getPixelRatio(),w:m.transform.width,h:m.transform.height,z:Math.round(m.getZoom()*10)/10,l:LE,j:Math.round(N.js||0),q:q}).slice(0,899))}catch(e){}}
P.render=function(st){var A=window.__bdg3d;if(xong||!m.isMoving()||!A||!A.on()||G.isContextLost())return R.apply(this,arguments);try{lay();var o=st&&st._order||[],T=['*'].concat(o.filter(function(i){return i.slice(0,3)==='dnp'}));k=T[dem++%T.length];if(dem>T.length*8&&(K['*']||[]).length>6)gui()}catch(e){xong=1}if(k==='*'&&!xong)bat();try{return R.apply(this,arguments)}finally{tat();LE=N.cat.lenh}};
P.renderLayer=function(a,b,l){if(xong||mo||!l||l.id!==k||this.renderPass!=='translucent'||!m.isMoving())return L.apply(this,arguments);bat();try{return L.apply(this,arguments)}finally{tat()}}})();

(function(){var P=m.painter,G=gl;if(!P||!G||!G.copyTexSubImage2D)return;var R=P.render,cho=null,t0=0,ti=0,tx=null,pr=null,ua,W=0,H=0,va=null,hong=0;
function dung(){var x=String.fromCharCode(10),s=function(t,c){var o=G.createShader(t);G.shaderSource(o,'#version 300 es'+x+c);G.compileShader(o);return o};pr=G.createProgram();G.attachShader(pr,s(G.VERTEX_SHADER,'void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}'));G.attachShader(pr,s(G.FRAGMENT_SHADER,'precision highp float;uniform sampler2D t;uniform float a;out vec4 o;void main(){o=vec4(texelFetch(t,ivec2(gl_FragCoord.xy),0).rgb*a,a);}'));G.linkProgram(pr);if(!G.getProgramParameter(pr,G.LINK_STATUS)){hong=1;return}ua=G.getUniformLocation(pr,'a');va=G.createVertexArray();tx=G.createTexture()}
function chep(){if(!pr)dung();if(hong)return;var w=G.drawingBufferWidth,h=G.drawingBufferHeight;G.bindFramebuffer(G.FRAMEBUFFER,null);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,tx);if(w!==W||h!==H){W=w;H=h;G.texImage2D(G.TEXTURE_2D,0,G.RGBA8,w,h,0,G.RGBA,G.UNSIGNED_BYTE,null);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.NEAREST);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.NEAREST)}G.disable(G.SCISSOR_TEST);G.copyTexSubImage2D(G.TEXTURE_2D,0,0,0,0,0,w,h);P.context.setDirty();P.setBaseState()}
function phu(a){G.bindFramebuffer(G.FRAMEBUFFER,null);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,tx);G.useProgram(pr);G.uniform1f(ua,a);G.bindVertexArray(va);G.viewport(0,0,W,H);[G.DEPTH_TEST,G.STENCIL_TEST,G.CULL_FACE,G.SCISSOR_TEST].forEach(function(c){G.disable(c)});G.enable(G.BLEND);G.blendEquation(G.FUNC_ADD);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA);G.colorMask(true,true,true,true);G.drawArrays(G.TRIANGLES,0,3);G.bindVertexArray(null);P.context.setDirty();P.setBaseState()}
/* bo tam giu khung cu sau khi mo xong: tra lai bo nho cho dien thoai */
function tra(){t0=0;if(tx&&W){G.deleteTexture(tx);tx=G.createTexture();W=H=0}}
N.tan=function(f){if(hong||N.phim||document.hidden||m.isMoving()||G.isContextLost()){f();m.triggerRepaint();return}cho=f;m.triggerRepaint()};
P.render=function(){var r=R.apply(this,arguments);if(!cho&&!t0)return r;try{if(G.isContextLost()){cho=null;t0=0;return r}if(cho){var f=cho;cho=null;if(!m.isMoving()){if(!t0)chep();f();if(!hong&&!t0){t0=performance.now();ti=0}N.tanlan=(N.tanlan||0)+1;m.triggerRepaint()}return r}
/* moi hinh di nhieu nhat mot phan tam: may cham van thay doi dan */var nay=performance.now(),a;ti+=Math.min(62,nay-t0)/500;t0=nay;a=1-ti;if(a<=0||m.isMoving()||G.drawingBufferWidth!==W||G.drawingBufferHeight!==H){tra();return r}phu(a*a*(3-2*a));m.triggerRepaint()}catch(e){hong=1;cho=null;t0=0}return r}})();
/* 7) cat phan thua cua moi mo hinh 3D (Admin 26/12): may anh cham vi so tam giac, khong phai vi do net.
 Lam mot lan o day cho moi lop: khoi lon duoc chia o 60 m theo huong mat, moi hinh chi ve o nam trong khung, quay mat ve nguoi xem va lon hon nua diem anh. Cay o xa dung ban it mat.
 Khong bao gio hoi card trong luc ve (getParameter, getVertexAttrib): do tren may anh Admin moi lan hoi phai dung cho, cong lai 150 mili giay mot hinh. Trang thai tu nho o day.
 Dieu kien: shader dinh viet fin(p.xyz*ti le...) hoac cay fin(q+vec3(i.x..., ma tran ten uM, cho dat ten uO. N.khongcat=1 de tat khi thu */
(function(){var V=window.WebGL2RenderingContext&&WebGL2RenderingContext.prototype,G=gl;if(!V||!G||!G.getBufferSubData)return;
var DE=V.drawElements,DA=V.drawArraysInstanced,GU=V.getUniformLocation,UM=V.uniformMatrix4fv,CT=new WeakMap(),KE=new WeakMap(),md=G.getExtension('WEBGL_multi_draw'),hang=[],dang=0,hong=0,VT=1,V0={},va=V0,pg=null,ab=null,fb=null,C={g:300,px:.7,cay:44};N.nuc=C;
N.cat={ve:0,goc:0,lenh:0,cho:0};
function ct(p){var c=CT.get(p);if(!c){c={M:null,O:[0,0,0],k:undefined,cay:0};CT.set(p,c)}return c}
function doc(p,c){c.k=null;c.cay=0;(G.getAttachedShaders(p)||[]).forEach(function(s){var t=G.getShaderSource(s)||'',a;if(t.indexOf('uniform mat4 uM')<0)return;a=t.match(/fin[(]p[.]xyz[*](vec3[(]([.0-9]+),([.0-9]+),([.0-9]+)[)]|([.0-9]+))/);if(a)c.k=a[5]?[+a[5],+a[5],+a[5]]:[+a[2],+a[3],+a[4]];if(t.indexOf('fin(q+vec3(i.x,i.y+h*')>0)c.cay=1;else if(t.indexOf('fin(q+vec3(i.x,.1,i.y)')>0)c.cay=2})}
V.getUniformLocation=function(p,n){var l=GU.apply(this,arguments);if(l&&this===G){if(n==='uM')l.__m=ct(p);else if(n==='uO')l.__o=ct(p)}return l};
V.uniformMatrix4fv=function(l,t,v){if(l&&l.__m){var c=l.__m;if(!c.M)c.M=new Float64Array(16);for(var i=0;i<16;i++)c.M[i]=v[i]}return UM.apply(this,arguments)};
[['useProgram',0],['bindVertexArray',0]].forEach(function(x){var f=V[x[0]];V[x[0]]=function(o){if(this===G){if(x[0]==='useProgram')pg=o;else va=o||V0}return f.apply(this,arguments)}});
var DM=V.depthMask,BB=V.bindBuffer,BF=V.bindFramebuffer,AP=V.vertexAttribPointer,AD=V.vertexAttribDivisor;N.ghi=undefined;
V.depthMask=function(v){if(this===G)N.ghi=!!v;return DM.apply(this,arguments)};
V.bindBuffer=function(t,b){if(this===G){if(t===34962)ab=b;else if(t===34963)va.__e=b}return BB.apply(this,arguments)};
var BD=V.bufferData,NG=new WeakMap(),XB=V.deleteBuffer;V.deleteBuffer=function(b){if(this===G&&b){var d=KE.get(b);if(d){KE.delete(b);Object.keys(d).forEach(function(k){var r=d[k];[r.B,r.L,r.I].forEach(function(x){if(x)XB.call(G,x)});r.B=r.L=r.I=r.R=null;r.bo=1})}NG.delete(b)}return XB.apply(this,arguments)};V.bufferData=function(t,d){if(this===G&&d&&d.byteLength>1500&&(t===34962||t===34963)){var b=t===34962?ab:va.__e;if(b)NG.set(b,d)}return BD.apply(this,arguments)};
function lay(b,t,o,K,n){/* lay so tu mang da nap; khong co thi moi doc lai tu card */var d=NG.get(b),x=new K(n);if(d){var u=new Uint8Array(d.buffer||d,(d.byteOffset||0)+o,Math.min(n*K.BYTES_PER_ELEMENT,d.byteLength-o));new Uint8Array(x.buffer).set(u);return x}
var a0=ab;BB.call(G,34962,b);G.getBufferSubData(34962,o,x,0,Math.min(n,(G.getBufferParameter(34962,G.BUFFER_SIZE)-o)/K.BYTES_PER_ELEMENT|0));BB.call(G,34962,a0);return x}
V.vertexAttribPointer=function(i,n,t,z,s,o){if(this===G&&i<5){var q=va.__a||(va.__a=[]),d=q[i]?q[i].d:0;q[i]={b:ab,n:n,t:t,z:z,s:s,o:o,d:d,e:1}}return AP.apply(this,arguments)};
V.vertexAttribDivisor=function(i,d){if(this===G&&i<5){var q=va.__a||(va.__a=[]);(q[i]||(q[i]={})).d=d}return AD.apply(this,arguments)};
var CUL,BLE;['enable','disable'].forEach(function(k){var f=V[k];V[k]=function(c){if(this===G){if(c===2884)CUL=k==='enable';else if(c===3042)BLE=k==='enable'}return f.apply(this,arguments)}});
[['uniform3f',3,0],['uniform2f',2,0],['uniform3fv',3,1],['uniform2fv',2,1]].forEach(function(x){var f=V[x[0]];V[x[0]]=function(l){if(l&&l.__o){var a=x[2]?arguments[1]:[arguments[1],arguments[2],arguments[3]];l.__o.O=x[1]===3?[a[0],a[1],a[2]]:[a[0],0,a[1]]}return f.apply(this,arguments)}});
function thuoc(i){return (va.__a||[])[i]||{}}
/* khung nhin trong toa do cua khoi: 6 mat phang, mat nguoi xem, ti le diem anh; ma tran song song (bong do) thi thoi */
function nhin(c){var M=c.M;if(!M||Math.abs(M[3])+Math.abs(M[7])+Math.abs(M[11])<1e-9)return null;var O=c.O,h=[0,1,2,3].map(function(r){return [M[r],M[4+r],M[8+r],M[r]*O[0]+M[4+r]*O[1]+M[8+r]*O[2]+M[12+r]]}),X=h[0],Y=h[1],W=h[3],p=[];
[[X,1],[X,-1],[Y,1],[Y,-1]].forEach(function(u){var a=W[0]+u[1]*u[0][0],b=W[1]+u[1]*u[0][1],d=W[2]+u[1]*u[0][2],l=Math.hypot(a,b,d);p.push(a/l,b/l,d/l,(W[3]+u[1]*u[0][3])/l)});
var a=X[0],b=X[1],d=X[2],e=Y[0],f=Y[1],g=Y[2],i=W[0],j=W[1],k=W[2],D=a*(f*k-g*j)-b*(e*k-g*i)+d*(e*j-f*i);if(!D)return null;
var x=-X[3],y=-Y[3],w=-W[3];return {p:p,D:D<0?1:-1,W:W,lw:Math.hypot(i,j,k),px:Math.hypot(a,b,d)*G.drawingBufferWidth/2,
e:[(x*(f*k-g*j)-b*(y*k-g*w)+d*(y*j-f*w))/D,(a*(y*k-g*w)-x*(e*k-g*i)+d*(e*w-y*i))/D,(a*(f*w-y*j)-b*(e*w-y*i)+x*(e*j-f*i))/D]}}
function ngoai(v,x,y,z,r){var p=v.p;for(var i=0;i<16;i+=4)if(p[i]*x+p[i+1]*y+p[i+2]*z+p[i+3]<-r)return true;return false}
function* xepKhoi(r){/* chia khoi: lam tung chut moi lan vai mili giay de khong khung man hinh; viet mang chi so moi, khong dung vao mang cu */
var u4=r.t===5125,a=r.a;if(!G.isBuffer(r.E)||!G.isBuffer(a.b))return;var d0=NG.get(r.E),I;if(d0)I=lay(r.E,0,r.o,u4?Uint32Array:Uint16Array,r.n);else{I=u4?new Uint32Array(r.n):new Uint16Array(r.n);var v1=va;G.bindVertexArray(r.V);G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,r.E);G.getBufferSubData(G.ELEMENT_ARRAY_BUFFER,r.o,I);G.bindVertexArray(v1===V0?null:v1)}yield;
var lo=4294967295,hi=0,i,n=r.n/3|0;for(i=0;i<r.n;i++){if(I[i]<lo)lo=I[i];if(I[i]>hi)hi=I[i]}yield;
var st=(a.s||8),B=lay(a.b,0,a.o+lo*st,Int16Array,((hi-lo+1)*st)>>1);yield;
var k=r.c.k,s2=st>>1,N3=new Float32Array(n*3),al=new Float32Array(n),K=new Float64Array(n);
for(i=0;i<n;i++){if(i%3000===2999)yield;var A=(I[i*3]-lo)*s2,C=(I[i*3+1]-lo)*s2,F=(I[i*3+2]-lo)*s2,ax=B[A]*k[0],ay=B[A+1]*k[1],az=B[A+2]*k[2],bx=B[C]*k[0]-ax,by=B[C+1]*k[1]-ay,bz=B[C+2]*k[2]-az,cx=B[F]*k[0]-ax,cy=B[F+1]*k[1]-ay,cz=B[F+2]*k[2]-az,nx=by*cz-bz*cy,ny=bz*cx-bx*cz,nz=bx*cy-by*cx,l=Math.hypot(nx,ny,nz),L=Math.sqrt(Math.max(bx*bx+by*by+bz*bz,cx*cx+cy*cy+cz*cz,(bx-cx)*(bx-cx)+(by-cy)*(by-cy)+(bz-cz)*(bz-cz)));
if(!(l>1e-9)){K[i]=-1;continue}N3[i*3]=nx/=l;N3[i*3+1]=ny/=l;N3[i*3+2]=nz/=l;al[i]=l/L;var h=ny>.7?8:ny<-.7?9:(Math.round(Math.atan2(nz,nx)/Math.PI*4+.5)+8)%8,o=L>60?240:60,q=l/L<.12?0:l/L<.35?1:l/L<1?2:3;
K[i]=((((o>60?1:0)*4096+Math.floor((ax+(bx+cx)/3)/o)+2048)*4096+Math.floor((az+(bz+cz)/3)/o)+2048)*10+h)*4+q}
yield;var T=new Float64Array(n),nt=0;for(i=0;i<n;i++)if(K[i]>=0)T[nt++]=K[i]*1048576+i;T=T.subarray(0,nt);T.sort();yield;for(i=0;i<nt;i++)T[i]%=1048576;yield;var dem=0;
var J=u4?new Uint32Array(T.length*3):new Uint16Array(T.length*3),R=[],j=0;while(j<T.length){var e=j,kk=K[T[j]],x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9,sx=0,sy=0,sz=0,am=0,t,v,w;
while(e<T.length&&K[T[e]]===kk){t=T[e];for(v=0;v<3;v++){w=I[t*3+v];J[e*3+v]=w;w=(w-lo)*s2;var X=B[w]*k[0],Y=B[w+1]*k[1],Z=B[w+2]*k[2];if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;if(Z<z0)z0=Z;if(Z>z1)z1=Z}sx+=N3[t*3];sy+=N3[t*3+1];sz+=N3[t*3+2];if(al[t]>am)am=al[t];e++}
dem+=e-j;if(dem>3000){dem=0;yield}var sl=Math.hypot(sx,sy,sz)||1,mi=1;sx/=sl;sy/=sl;sz/=sl;for(v=j;v<e;v++){t=T[v];mi=Math.min(mi,N3[t*3]*sx+N3[t*3+1]*sy+N3[t*3+2]*sz)}
R.push((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.hypot(x1-x0,y1-y0,z1-z0)/2,sx,sy,sz,mi>.05?Math.sqrt(1-Math.min(1,mi*mi)):9,am,j*3,(e-j)*3);j=e}
yield;if(r.bo)return;r.B=G.createBuffer();var v2=va,e2=V0.__e;G.bindVertexArray(null);BB.call(G,34963,r.B);BD.call(G,34963,J,G.STATIC_DRAW);BB.call(G,34963,e2&&G.isBuffer(e2)?e2:null);G.bindVertexArray(v2===V0?null:v2);r.R=new Float64Array(R);
var m2=R.length/11;r.oc=new Int32Array(m2);r.od=new Int32Array(m2);r.z=u4?4:2}
function veKhoi(r,v,cull){var R=r.R,n=0,dau=-1,cuoi=-1,e=v.e,s=v.D,W=v.W,tg=0;function xa(){if(dau<0)return;r.oc[n]=cuoi-dau;r.od[n++]=dau*r.z;tg+=cuoi-dau}
for(var i=0;i<R.length;i+=11){var x=R[i],y=R[i+1],z=R[i+2],q=R[i+3];if(ngoai(v,x,y,z,q))continue;
var w=W[0]*x+W[1]*y+W[2]*z+W[3]-q*v.lw;if(w>0&&R[i+8]*v.px/w<C.px)continue;
if(cull&&R[i+7]<1){var a=x-e[0],b=y-e[1],c=z-e[2];if(s*(a*R[i+4]+b*R[i+5]+c*R[i+6])>=R[i+7]*Math.hypot(a,b,c)+q)continue}
var o=R[i+9];if(cuoi>=0&&o-cuoi<=C.g)cuoi=o+R[i+10];else{xa();dau=o;cuoi=o+R[i+10]}}xa();
N.cat.goc+=r.n;N.cat.ve+=tg;N.cat.lenh+=n;if(!n)return;G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,r.B);
if(md)md.multiDrawElementsWEBGL(G.TRIANGLES,r.oc,0,r.t,r.od,0,n);else for(i=0;i<n;i++)DE.call(G,G.TRIANGLES,r.oc[i],r.t,r.od[i]);G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,r.E)}
function xepCay(r){/* doc cho dat cay va dung ban it mat: gom dinh gan nhau, giu dinh ngoai cung */
var b0=ab,a=r.a[0],s=a.s>>2,i,j,g=r.g;if(!G.isBuffer(a.b)||!G.isBuffer(g.b))return;var gs=(g.s||g.n*4)>>2,D,P;
D=lay(g.b,0,g.o,Float32Array,r.m*gs);P=lay(a.b,0,0,Float32Array,r.n*s);
var lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(i=0;i<r.n;i++)for(j=0;j<3;j++){var v=P[i*s+j];if(v<lo[j])lo[j]=v;if(v>hi[j])hi[j]=v}
var S=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]),C=[0,1,2].map(function(j){return (lo[j]+hi[j])/2}),ra=[];
for(var o=S/9;o<S;o*=1.15){var H={},c=[];for(i=0;i<r.n;i++){var p=i*s,key=[0,1,2].map(function(j){return Math.floor((P[p+j]-lo[j])/o)}).join(),d=Math.hypot(P[p]-C[0],P[p+1]-C[1],P[p+2]-C[2]);c.push(key);if(!H[key]||d>H[key][1])H[key]=[p,d]}
ra=[];var co={};for(i=0;i<r.n;i+=3)if(c[i]!==c[i+1]&&c[i]!==c[i+2]&&c[i+1]!==c[i+2]){var kk=[c[i],c[i+1],c[i+2]].sort().join('|');if(co[kk])continue;co[kk]=1;for(j=0;j<3;j++){var q=H[c[i+j]][0],l=(i+j)*s;ra.push(P[q],P[q+1],P[q+2]);for(var w=3;w<s;w++)ra.push(P[l+w])}}
if(ra.length/s<=r.n*.3)break}
r.nl=ra.length/s;r.L=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,r.L);G.bufferData(G.ARRAY_BUFFER,new Float32Array(ra),G.STATIC_DRAW);r.D=D;r.gs=gs;r.I=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,r.I);G.bufferData(G.ARRAY_BUFFER,D.byteLength,G.DYNAMIC_DRAW);r.X=new Float32Array(D.length);G.bindBuffer(G.ARRAY_BUFFER,b0);r.R=1}
function tro(i,a,b,o){G.bindBuffer(G.ARRAY_BUFFER,b);G.vertexAttribPointer(i,a.n,a.t,a.z,a.s,o)}
function veCay(r,v){var D=r.D,g=r.gs,X=r.X,gan=0,xa=r.m,W=v.W,k=r.c.cay;for(var i=0;i<D.length;i+=g){var h=k===1?D[i+3]:D[i+2],x=D[i],y=k===1?D[i+1]+h*.5:h*.5,z=k===1?D[i+2]:D[i+1];if(ngoai(v,x,y,z,h*.8))continue;var w=W[0]*x+W[1]*y+W[2]*z+W[3],o=w>0&&h*v.px/w<C.cay?--xa:gan++;for(var j=0;j<g;j++)X[o*g+j]=D[i+j]}
var b0=ab,nx=r.m-xa,A=r.a;N.cat.goc+=r.n*r.m;N.cat.ve+=gan*r.n+nx*r.nl;N.cat.lenh+=2;if(gan||nx){G.bindBuffer(G.ARRAY_BUFFER,r.I);G.bufferSubData(G.ARRAY_BUFFER,0,X)}
if(gan){tro(r.gi,r.g,r.I,0);DA.call(G,G.TRIANGLES,0,r.n,gan)}if(nx){tro(r.gi,r.g,r.I,xa*g*4);A.forEach(function(a){tro(a.i,a,r.L,a.o)});DA.call(G,G.TRIANGLES,0,r.nl,nx);A.forEach(function(a){tro(a.i,a,a.b,a.o)})}
if(gan||nx)tro(r.gi,r.g,r.g.b,r.g.o);G.bindBuffer(G.ARRAY_BUFFER,b0)}

function thoKhoi(I,B,lo,k,s2,n,u4){var i;
var N3=new Float32Array(n*3),al=new Float32Array(n),K=new Float64Array(n);
for(i=0;i<n;i++){var A=(I[i*3]-lo)*s2,C=(I[i*3+1]-lo)*s2,F=(I[i*3+2]-lo)*s2,ax=B[A]*k[0],ay=B[A+1]*k[1],az=B[A+2]*k[2],bx=B[C]*k[0]-ax,by=B[C+1]*k[1]-ay,bz=B[C+2]*k[2]-az,cx=B[F]*k[0]-ax,cy=B[F+1]*k[1]-ay,cz=B[F+2]*k[2]-az,nx=by*cz-bz*cy,ny=bz*cx-bx*cz,nz=bx*cy-by*cx,l=Math.hypot(nx,ny,nz),L=Math.sqrt(Math.max(bx*bx+by*by+bz*bz,cx*cx+cy*cy+cz*cz,(bx-cx)*(bx-cx)+(by-cy)*(by-cy)+(bz-cz)*(bz-cz)));
if(!(l>1e-9)){K[i]=-1;continue}N3[i*3]=nx/=l;N3[i*3+1]=ny/=l;N3[i*3+2]=nz/=l;al[i]=l/L;var h=ny>.7?8:ny<-.7?9:(Math.round(Math.atan2(nz,nx)/Math.PI*4+.5)+8)%8,o=L>60?240:60,q=l/L<.12?0:l/L<.35?1:l/L<1?2:3;
K[i]=((((o>60?1:0)*4096+Math.floor((ax+(bx+cx)/3)/o)+2048)*4096+Math.floor((az+(bz+cz)/3)/o)+2048)*10+h)*4+q}
var T=new Float64Array(n),nt=0;for(i=0;i<n;i++)if(K[i]>=0)T[nt++]=K[i]*1048576+i;T=T.subarray(0,nt);T.sort();for(i=0;i<nt;i++)T[i]%=1048576;
var J=u4?new Uint32Array(T.length*3):new Uint16Array(T.length*3),R=[],j=0;while(j<T.length){var e=j,kk=K[T[j]],x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9,sx=0,sy=0,sz=0,am=0,t,v,w;
while(e<T.length&&K[T[e]]===kk){t=T[e];for(v=0;v<3;v++){w=I[t*3+v];J[e*3+v]=w;w=(w-lo)*s2;var X=B[w]*k[0],Y=B[w+1]*k[1],Z=B[w+2]*k[2];if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;if(Z<z0)z0=Z;if(Z>z1)z1=Z}sx+=N3[t*3];sy+=N3[t*3+1];sz+=N3[t*3+2];if(al[t]>am)am=al[t];e++}
var sl=Math.hypot(sx,sy,sz)||1,mi=1;sx/=sl;sy/=sl;sz/=sl;for(v=j;v<e;v++){t=T[v];mi=Math.min(mi,N3[t*3]*sx+N3[t*3+1]*sy+N3[t*3+2]*sz)}
R.push((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.hypot(x1-x0,y1-y0,z1-z0)/2,sx,sy,sz,mi>.05?Math.sqrt(1-Math.min(1,mi*mi)):9,am,j*3,(e-j)*3);j=e}
return [J,new Float64Array(R)]}
function thoCay(P,s,n){var i,j;
var lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(i=0;i<n;i++)for(j=0;j<3;j++){var v=P[i*s+j];if(v<lo[j])lo[j]=v;if(v>hi[j])hi[j]=v}
var S=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]),C=[0,1,2].map(function(j){return (lo[j]+hi[j])/2}),ra=[];
for(var o=S/9;o<S;o*=1.15){var H={},c=[];for(i=0;i<n;i++){var p=i*s,key=[0,1,2].map(function(j){return Math.floor((P[p+j]-lo[j])/o)}).join(),d=Math.hypot(P[p]-C[0],P[p+1]-C[1],P[p+2]-C[2]);c.push(key);if(!H[key]||d>H[key][1])H[key]=[p,d]}
ra=[];var co={};for(i=0;i<n;i+=3)if(c[i]!==c[i+1]&&c[i]!==c[i+2]&&c[i+1]!==c[i+2]){var kk=[c[i],c[i+1],c[i+2]].sort().join('|');if(co[kk])continue;co[kk]=1;for(j=0;j<3;j++){var q=H[c[i+j]][0],l=(i+j)*s;ra.push(P[q],P[q+1],P[q+2]);for(var w=3;w<s;w++)ra.push(P[l+w])}}
if(ra.length/s<=n*.3)break}
return new Float32Array(ra)}
var tho=null,cho={},so=0,ve2=[],ve3=0;try{tho=new Worker(URL.createObjectURL(new Blob([thoKhoi.toString()+thoCay.toString()+'onmessage=function(e){var d=e.data,r;try{r=d.P?[thoCay(d.P,d.s,d.n)]:thoKhoi(d.I,d.B,d.lo,d.k,d.s2,d.n,d.u4)}catch(x){postMessage({i:d.i});return}postMessage({i:d.i,r:r},r.map(function(a){return a.buffer}))}'],{type:'text/javascript'})));tho.onerror=function(){tho=null;for(var i in cho)hang.push(cho[i]);cho={};hen()};
tho.onmessage=function(e){var r=cho[e.data.i];delete cho[e.data.i];if(!r||r.bo||G.isContextLost())return;if(!e.data.r){r.cu=1;hang.push(r);hen();return}ve2.push([r,e.data.r]);if(!ve3)ve3=requestAnimationFrame(nhan2)}}catch(x){tho=null}
/* moi hinh nap mot it, khong khung */
function nhan2(){ve3=0;var t=performance.now();try{do{var x=ve2.shift();if(!x)break;var r=x[0],a=x[1];if(r.bo)continue;if(r.g){if(G.isBuffer(r.g.b)&&G.isBuffer(r.a[0].b))xongCay(r,a[0]);continue}if(!G.isBuffer(r.E))continue;xongKhoi(r,a[0],a[1])}while(performance.now()-t<4)}catch(x){N.cat.loi=String(x)}if(ve2.length)ve3=requestAnimationFrame(nhan2);else if(!N.dang)TR0.call(m)}
function xongKhoi(r,J,R){r.B=G.createBuffer();var v2=va,e2=V0.__e;G.bindVertexArray(null);BB.call(G,34963,r.B);BD.call(G,34963,J,G.STATIC_DRAW);BB.call(G,34963,e2&&G.isBuffer(e2)?e2:null);G.bindVertexArray(v2===V0?null:v2);var m2=R.length/11;r.oc=new Int32Array(m2);r.od=new Int32Array(m2);r.z=r.t===5125?4:2;r.R=R}
function xongCay(r,ra){var a=r.a[0],s=a.s>>2,g=r.g,gs=(g.s||g.n*4)>>2,b0=ab,D=lay(g.b,0,g.o,Float32Array,r.m*gs);r.nl=ra.length/s;r.L=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,r.L);BD.call(G,G.ARRAY_BUFFER,ra,G.STATIC_DRAW);r.D=D;r.gs=gs;r.I=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,r.I);BD.call(G,G.ARRAY_BUFFER,D.byteLength,G.DYNAMIC_DRAW);r.X=new Float32Array(D.length);G.bindBuffer(G.ARRAY_BUFFER,b0);r.R=1}
function giao(r){/* chi giao duoc khi con ban goc trong bo nho */if(!tho||r.cu)return false;try{var a,i;if(r.g){a=r.a[0];if(!NG.get(r.g.b)||!NG.get(a.b))return false;var P=lay(a.b,0,0,Float32Array,r.n*(a.s>>2));i=++so;cho[i]=r;tho.postMessage({i:i,P:P,s:a.s>>2,n:r.n},[P.buffer]);return true}
a=r.a;if(!NG.get(r.E)||!NG.get(a.b))return false;var u4=r.t===5125,I=lay(r.E,0,r.o,u4?Uint32Array:Uint16Array,r.n),lo=4294967295,hi=0,j;for(j=0;j<r.n;j++){if(I[j]<lo)lo=I[j];if(I[j]>hi)hi=I[j]}var st=a.s||8,B=lay(a.b,0,a.o+lo*st,Int16Array,((hi-lo+1)*st)>>1);i=++so;cho[i]=r;tho.postMessage({i:i,I:I,B:B,lo:lo,k:r.c.k,s2:st>>1,n:r.n/3|0,u4:u4},[I.buffer,B.buffer]);return true}catch(x){r.cu=1;return false}}
var viec=null;function lam(){dang=0;if(N.dang||G.isContextLost()){hen();return}var t=performance.now();try{do{if(!viec){var r=hang.shift();if(!r)break;if(r.g){xepCay(r);break}viec=xepKhoi(r)}if(viec.next().done)viec=null}while(performance.now()-t<5)}catch(e){viec=null;N.cat.loi=String(e)}N.cat.cho=hang.length+(viec?1:0);hen()}
function hen(){if(dang||!hang.length&&!viec)return;dang=1;setTimeout(function(){N.sau(lam)},16)}
var gi2=[],gi3=0;function them(r){gi2.push(r);if(!gi3)gi3=setTimeout(giaoDan,0)}
function giaoDan(){gi3=0;var t=performance.now();while(gi2.length&&performance.now()-t<4){var r=gi2.shift();if(!r.bo&&!giao(r)){hang.push(r);hen()}}N.cat.cho=hang.length+gi2.length+Object.keys(cho).length;if(gi2.length)gi3=setTimeout(giaoDan,8)}
V.drawElements=function(mo,n,t,o){if(n<2400||this!==G||hong||N.khongcat||mo!==4||!pg||!N.ghi||BLE)return DE.apply(this,arguments);try{var c=ct(pg),E=va.__e;if(c.k===undefined)doc(pg,c);if(c.k&&E){var d=KE.get(E),k=o+':'+n,r;if(!d)KE.set(E,d={});r=d[k];if(!r){if(nhin(c)){var f=G.getParameter(G.DEPTH_FUNC);r=d[k]={E:E,V:va===V0?null:va,o:o,n:n,t:t,c:c,a:thuoc(0),R:null};if(r.a.t===5122&&r.a.b&&(f===515||f===513))them(r)}}else if(r.R){var v=nhin(c);if(v){veKhoi(r,v,CUL);return}}}}catch(e){hong=1;N.cat.loi=String(e)}return DE.apply(this,arguments)};
V.drawArraysInstanced=function(mo,f,n,sl){if(n<150||sl<24||f||this!==G||hong||N.khongcat||mo!==4||!pg)return DA.apply(this,arguments);try{var c=ct(pg);if(c.k===undefined)doc(pg,c);if(c.cay){var v=nhin(c);if(v){var q=va.__a||[],gi=-1,i,A=[];for(i=0;i<5;i++)if(q[i]&&q[i].b&&q[i].d)gi=i;if(gi>0){var B=q[gi].b,d=KE.get(B),k=q[gi].o+':'+n+':'+sl,r;if(!d)KE.set(B,d={});r=d[k];if(!r){for(i=0;i<5;i++)if(i!==gi&&q[i]&&q[i].b){A.push(Object.assign({i:i},q[i]))}r=d[k]={n:n,m:sl,c:c,gi:gi,g:Object.assign({},q[gi]),a:A,R:null};if(r.g.t===5126&&A.length&&A.every(function(a){return a.t===5126&&a.b===A[0].b&&a.s===A[0].s&&a.s&&!a.d}))them(r)}else if(r.R){veCay(r,v);return}}}}}catch(e){hong=1;N.cat.loi=String(e)}return DA.apply(this,arguments)};
var RR=m.painter.render;m.painter.render=function(){N.cat.ve=N.cat.goc=N.cat.lenh=0;return RR.apply(this,arguments)}})();
/* 8) manh nen da luot qua: may cam ung chi giu 6 manh moi nguon, may tinh giu nhu cu. Lam luc ban do dung yen */
if(window.matchMedia&&matchMedia('(max-width:700px),(pointer:coarse)').matches)m.on('moveend',function(){N.sau(function(){try{var T=m.style.tileManagers||m.style.sourceCaches||{};if(!sec.classList.contains('d3'))return;Object.keys(T).forEach(function(k){var t=T[k];if(t._outOfViewCache){t._maxTileCacheSize=6;t._outOfViewCache.setMaxSize(6)}})}catch(e){}})});
/* 5) luoi an toan: may het bo nho do hoa thi trinh duyet ngat ban do (trang trang). Tu mo lai dung cho dang xem, ban nhe hon, thay vi de trang */
/* cho dang xem: lay bang chinh lien ket chia se (can nha, du an, goc, lop dang bat). Giu lai lan cuoi con lay duoc */
var cho5='',dem5=0;function ghi5(){try{var u=m.__xem&&m.__xem();if(u)cho5=u}catch(e){}return cho5}
m.on('moveend',function(){N.sau(ghi5)});

N.molai=function(k){if(dem5)return;dem5=1;var an=document.hidden,u=ghi5(),L=[];try{L=JSON.parse(sessionStorage.getItem('koh_nhip_l')||'[]').filter(function(t){return Date.now()-t<6e5})}catch(e){}
try{navigator.sendBeacon('/api/ban-do-gia/nhay',JSON.stringify({k:'mat',v:k,a:an?1:0,n:L.length,u:Math.round(performance.now()/1e3),w:innerWidth,g:N.may}))}catch(e){}
function di(){L.push(Date.now());try{sessionStorage.setItem('koh_nhip_l',JSON.stringify(L))}catch(e){}if(u&&u!==location.href)location.replace(u);else location.reload()}

function molai(){if(document.hidden){setTimeout(molai,400);return}var h=document.querySelector('.nh canvas'),g=h&&h.getContext('webgl2');if(g&&!g.isContextLost()){setTimeout(molai,500);return}
if(L.length<3){di();return}if(sec.querySelector('.bdg-molai'))return;var b=document.createElement('button');b.type='button';b.className='bdg-molai';b.textContent='Mở lại bản đồ';b.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:30;min-height:48px;padding:0 24px;border:0;border-radius:999px;background:#111;color:#fff;font:600 16px/1 Inter,system-ui,sans-serif;cursor:pointer';b.onclick=di;sec.appendChild(b)}
setTimeout(molai,an?300:1200)};
cv.addEventListener('webglcontextlost',function(){matDh=N.dh=1;song();/* mat luc trang dang an la do trinh duyet thu hoi, khong phai may yeu: khong bat ban nhe */if(!document.hidden){D.mat=Date.now();luu()}N.molai('mat')});
document.addEventListener('visibilitychange',function(){if(document.hidden){ghi5();return}setTimeout(function(){if(gl.isContextLost()){N.molai('mat');return}N.soi=1;m.triggerRepaint()},500)});

if(Math.min(screen.width,screen.height)<=700&&window.fetch){var F1=window.fetch;window.fetch=function(u,o){if(typeof u==='string'&&/[/]brand[/]3d[/](o-to-1|xe-may-1|ho-boi-1|cu-dan-1|cu-dan-2|cu-dan-1-dung|cu-dan-2-dung)[.]webp$/.test(u))u=u.replace('.webp','-n1.webp');return F1.call(window,u,o)}}
if(N.nhe&&window.fetch){var F0=window.fetch;window.fetch=function(u){if(/[/]brand[/]3d[/](cay|ho-boi|xe-may|o-to)-/.test(String(u&&u.url||u)))return Promise.resolve(new Response('',{status:404}));return F0.apply(window,arguments)}}
}catch(e){}})();
map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
if(!/iP(hone|od)/.test(navigator.userAgent))map.addControl(new maplibregl.GeolocateControl({positionOptions:{enableHighAccuracy:true}}),'bottom-right');
var sc=new maplibregl.ScaleControl({maxWidth:90,unit:'metric'}),sle=document.getElementById('bdgsl');if(sle)try{sle.appendChild(sc.onAdd(map));/* thuoc do chi tinh lai khi dung hoac doi muc phong, khong bat trang do lai o moi khung hinh */map.off('move',sc._onMove);map.on('moveend',sc._onMove);var scT=0;map.on('zoom',function(){var t=Date.now();if(t-scT>150){scT=t;sc._onMove()}})}catch(x){}
var pop=new maplibregl.Popup({closeButton:true,maxWidth:'280px',offset:8});window.__bdgPop=pop;
/* dua diem + khung chi tiet vao giua ban do (dien thoai tru hang nut lop o duoi) */
function ctr(c){try{var b=mq.matches?60:-60,x=0;var pe=pop.getElement(),ph=pe?pe.offsetHeight:150,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;map.easeTo({center:c,offset:[x,Math.round((ph+18-b)/2)],duration:rm?0:450})}catch(x){}}
function pim(){var pe=pop.getElement(),ie=pe&&pe.querySelector('.pp-im img');if(ie)ie.onerror=function(){var a=ie.parentNode;a.className='pp-im no';a.removeAttribute('href');a.removeAttribute('data-peek');a.textContent='Chưa có ảnh'}}
function addPts(){if(!loaded||!PTS||map.getSource('pts'))return;map.addSource('pts',{type:'geojson',data:PTS});
map.addLayer({id:'p-sold',type:'circle',source:'pts',filter:['==',['get','s'],'b'],minzoom:12,paint:{'circle-radius':['interpolate',['linear'],['zoom'],12,3,16,7],'circle-color':'#8A8D91','circle-stroke-color':'#fff','circle-stroke-width':1.5}});
map.addLayer({id:'p-sale',type:'circle',source:'pts',filter:['==',['get','s'],'c'],minzoom:12,paint:{'circle-radius':['interpolate',['linear'],['zoom'],12,3,16,7],'circle-color':'#111','circle-stroke-color':'#fff','circle-stroke-width':1.5}});
['p-sale','p-sold'].forEach(function(id){map.on('click',id,function(e){var p=e.features[0].properties;
pop.setLngLat(e.features[0].geometry.coordinates).setHTML('<div class="pp-t">'+esc(p.n)+'</div>'+(p.i?'<a class="pp-im" href="'+esc(p.u)+'" data-peek="'+esc(p.u)+'" aria-label="Xem căn"><img src="'+esc(p.i)+'" alt="" decoding="async"></a>':'<div class="pp-im no">Chưa có ảnh</div>')+'<div class="pp-s">'+(p.s==='b'?'Đã bán'+(p.y?' năm '+esc(p.y):''):'Đang bán')+'</div>'+todHtml(todAt(e.features[0].geometry.coordinates))+mtNear(e.features[0].geometry.coordinates)+'<div class="pp-v">'+fm(+p.v)+' <small>/ m² đất</small></div><a class="pp-a" href="'+esc(p.u)+'" data-peek="'+esc(p.u)+'">Xem căn</a>').addTo(map);pim();ctr(e.features[0].geometry.coordinates)});
map.on('mouseenter',id,function(){map.getCanvas().style.cursor='pointer'});map.on('mouseleave',id,function(){map.getCanvas().style.cursor=''})});vis()}
/* bam vao vung ranh gioi */
map.on('click',function(e){if(!rgk||todAt([e.lngLat.lng,e.lngLat.lat]))return;var fl='rg-'+rgk+'-f';if(!map.getLayer(fl))return;var top=['p-sale','p-sold','s-hit','mt-st','mt-s2','mt-s2e','mt-s6','mt-qh','mt-hit'].filter(function(x){return map.getLayer(x)});if(top.length&&map.queryRenderedFeatures(e.point,{layers:top}).length)return;var f=map.queryRenderedFeatures(e.point,{layers:[fl]})[0];if(!f)return;if(window.__bdgKhu&&window.__bdgKhu(rgk,f.properties,e.lngLat))return;
if(HL)try{map.setFeatureState(HL,{hl:false})}catch(x){}HL={source:'rg-'+rgk,id:f.id};map.setFeatureState(HL,{hl:true});var p=f.properties,w=rgk==='p'?String(p.n||'').replace(/^(Phường|Xã|Đặc khu) /,''):'';
pop.setLngLat(e.lngLat).setHTML('<div class="pp-t">'+esc(p.n)+'</div><div class="pp-s">'+(rgk==='q'?'Quận cũ, trước khi sắp xếp':'Phường mới, từ 1/7/2025')+'</div>'+(rgk==='q'&&p.q?'<a class="pp-a" href="/mua-ban?quan='+encodeURIComponent(p.q)+'">Xem nhà bán ở '+esc(p.q)+'</a>':(w?'<a class="pp-a" href="/mua-ban?phuong='+encodeURIComponent(w)+'">Xem nhà bán ở '+esc(p.n)+'</a>':''))).addTo(map)});
pop.on('close',function(){if(HL&&map){try{map.setFeatureState(HL,{hl:false})}catch(x){}HL=null}});
map.once('style.load',function(){loaded=true;if(!window.__bdgOrd&&map.getLayersOrder){window.__bdgOrd=1;var oN=0,oQ=0,oF=function(){oQ=0;if(oN>30)return;try{var o,a,b,i;var nx=function(o,id){var k=o.indexOf(id);return k>=0&&k<o.length-1?o[k+1]:undefined};o=map.getLayersOrder();a=o.indexOf('s-lbl');b=Math.max(o.indexOf('p-sale'),o.indexOf('p-sold'));if(a>=0&&b>a){oN++;map.moveLayer('s-lbl',nx(o,o[b]))}['todx-l','todx-f'].forEach(function(id){o=map.getLayersOrder();i=o.indexOf(id);var q=o.indexOf('qh-r');if(i>=0&&q>i){oN++;map.moveLayer(id,nx(o,'qh-r'))}});o=map.getLayersOrder();a=o.indexOf('re-pt');b=o.indexOf('rg-p-t');if(a>=0&&b>=0&&b<a){oN++;map.moveLayer('rg-p-t',nx(o,'re-pt'))}}catch(x){}};map.on('styledata',function(){if(!oQ){oQ=1;setTimeout(oF,60)}})}baseStyle();declutter();
var lbl=map.getStyle().layers.find(function(l){return l.type==='symbol'});var before=lbl&&lbl.id;
try{var tl=map.getStyle().layers.find(function(l){return l.type==='symbol'&&l.layout&&l.layout['text-font']});if(tl)LBLF=tl.layout['text-font']}catch(x){}
fetch('./assets/data/doan.json').then(function(r){return r.json()}).then(function(a){
var fc={type:'FeatureCollection',features:a.map(function(s,i){return {type:'Feature',id:i,properties:{v:s.v,r:s.r,d:s.d,k:s.k,a0:s.a?s.a[0]:0,a1:s.a?s.a[1]:0},geometry:{type:'LineString',coordinates:s.c}}})};
map.addSource('seg',{type:'geojson',data:fc});
var W=['interpolate',['exponential',1.6],['zoom'],11,1.5,13,3,15,6,17,11];
var C=['step',['get','v'],COL[0],BR[0],COL[1],BR[1],COL[2],BR[2],COL[3],BR[3],COL[4],BR[4],COL[5]];
map.addLayer({id:'s-case',type:'line',source:'seg',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff','line-width':['interpolate',['exponential',1.6],['zoom'],11,3,13,5,15,9,17,15]}},before);
map.addLayer({id:'s-line',type:'line',source:'seg',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':C,'line-width':W}},before);
map.addLayer({id:'s-hit',type:'line',source:'seg',paint:{'line-color':'#000','line-opacity':0,'line-width':22}});
map.on('click','s-hit',function(e){var ql=['p-sale','p-sold','mt-st','mt-s2','mt-s2e','mt-s6','mt-qh'].filter(function(x){return map.getLayer(x)});if(ql.length&&map.queryRenderedFeatures(e.point,{layers:ql}).length)return;var p=e.features[0].properties,a=+p.a0,b=+p.a1;
var dd=a?(a===b?'gần số '+a:'quanh số '+a+'–'+b):'';
pop.setLngLat(e.lngLat).setHTML('<div class="pp-t">'+esc(p.r)+'</div><div class="pp-s">'+esc(p.d)+(dd?' · '+dd:'')+'</div><div class="pp-v">'+fm(+p.v)+' <small>/ m² đất</small></div>'+(p.k?'<a class="pp-a" href="/duong/'+esc(p.k)+'">Xem cả tuyến đường</a>':'<a class="pp-a" href="/mua-ban?quan='+encodeURIComponent(p.d)+'">Xem nhà bán ở '+esc(p.d)+'</a>')+(window.__bdgSegX?window.__bdgSegX(p):'')).addTo(map);if(window.__bdgSegY)window.__bdgSegY(p)});
map.on('mouseenter','s-hit',function(){map.getCanvas().style.cursor='pointer'});map.on('mouseleave','s-hit',function(){map.getCanvas().style.cursor=''});
try{mtAdd(before);todLayer()}catch(x){}addPts();rgShow();sec.setAttribute('data-ok','1')}).catch(function(){try{mtAdd(before);todLayer()}catch(x){}rgShow()})});
})();
(function(){var sec=document.getElementById('bdg'),m=window.__bdgMap;if(!sec)return;var mq=window.matchMedia?matchMedia('(max-width:700px),(max-height:500px) and (pointer:coarse)'):{matches:false},B=document.body,H=document.querySelector('header.top'),T=document.querySelector('.tabbar');var barRO=window.ResizeObserver?new ResizeObserver(vars):null;function vars(){var h=document.querySelector('header.top'),t=document.querySelector('.tabbar');if(barRO){if(H&&H!==h)barRO.unobserve(H);if(T&&T!==t)barRO.unobserve(T);if(h&&h!==H)barRO.observe(h);if(t&&t!==T)barRO.observe(t)}H=h;T=t;function height(el,key){var val=(el&&getComputedStyle(el).visibility!=='hidden'?el.offsetHeight:0)+'px';if(sec.style.getPropertyValue(key)!==val)sec.style.setProperty(key,val)}height(H,'--bdth');height(T,'--bdbh')}if(barRO){if(H)barRO.observe(H);if(T)barRO.observe(T)}vars();document.addEventListener('DOMContentLoaded',vars);window.addEventListener('pageshow',vars);addEventListener('resize',vars);addEventListener('load',vars);var fx=document.getElementById('bdgfx'),fi=document.getElementById('bdgfi');function hd(v){B.classList.toggle('kohQuiet',!!v&&mq.matches);B.classList.remove('hdh')}var RT=0,down=new Map(),moving=false,held=false,hidden=false;function stopTimer(){clearTimeout(RT);RT=0}function reset(){stopTimer();down.clear();moving=held=hidden=false;hd(false)}function surface(t){return !!(t&&t.matches&&t.matches('#bdgm canvas.maplibregl-canvas,#bdgm>canvas'))}var HI=window.__bdgHien=1000,tU=0;var SP=false;window.__bdgQuay=function(v){v=!!v;if(SP===v)return;SP=v;sec.classList.toggle('quay',v);if(!mq.matches)return;stopTimer();if(v){hidden=true;hd(true)}else RT=setTimeout(function(){if(!down.size&&!moving)hien1()},HI)};function hien1(){if(SP)return;hidden=false;hd(false)}function hold(){stopTimer();held=true;moving=false;down.clear();if(hidden)RT=setTimeout(hien1,HI)}function idle(){stopTimer();if(hidden&&!held&&!moving&&!down.size)RT=setTimeout(function(){if(!held&&!moving&&!down.size)hien1()},Math.max(0,HI-(Date.now()-tU)))}function gesture(){if(!sec.isConnected||document.hidden||document.querySelector('details.menu[open],header.top:focus-within input:focus')){reset();return}held=false;if(!hidden){hidden=true;hd(true)}idle()}function up(e){if(down.delete(e.pointerId)){tU=Date.now();idle()}}var opt={capture:true,passive:true};sec.addEventListener('pointerdown',function(e){if(!surface(e.target)){hold();return}held=false;stopTimer();down.set(e.pointerId,[e.clientX,e.clientY])},opt);sec.addEventListener('pointermove',function(e){var p=down.get(e.pointerId);if(p&&!held&&Math.hypot(e.clientX-p[0],e.clientY-p[1])>=5)gesture()},opt);['pointerup','pointercancel'].forEach(function(n){window.addEventListener(n,up,true)});sec.addEventListener('wheel',function(e){tU=Date.now();if(surface(e.target))gesture();else hold()},opt);['keydown','input','click','touchmove','focusin'].forEach(function(n){sec.addEventListener(n,function(e){if(!surface(e.target))hold()},opt)});if(m){m.on('movestart',function(e){var ev=e&&e.originalEvent;if(ev&&surface(ev.target)&&(!held||ev.type==='keydown'||ev.type==='dblclick')){moving=true;gesture()}});m.on('moveend',function(){if(moving){moving=false;idle()}});m.on('click',function(){if(fx&&!fx.hidden){fx.hidden=true;if(fi)fi.setAttribute('aria-expanded','false')}})}[H,T].forEach(function(el){if(el)el.addEventListener('focusin',reset)});window.addEventListener('blur',reset);window.addEventListener('pagehide',reset);window.addEventListener('dnphien',reset);window.addEventListener('pageshow',reset);document.addEventListener('visibilitychange',reset);reset();})();

(function(){
var sec=document.getElementById('bdg'),map=window.__bdgMap;if(!sec||!map)return;
var DC=['#F7DDA4','#F3B062','#EE8340','#E5562E','#D9302A','#C8164A'],LC=['#F6D9A8','#F0B46E','#E58B45','#CF5F2E','#A8371F','#6B1A12'],BR=[200,300,400,550,750],BG='#0e0f12';
function ls(k,v){try{if(v!=null)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}}
var dark=ls('koh_bdg_nen')!=='s',mq=window.matchMedia?matchMedia('(max-width:700px)'):{matches:false};
function step(c){return ['step',['get','v'],c[0],BR[0],c[1],BR[1],c[2],BR[2],c[3],BR[3],c[4],BR[4],c[5]]}
var fmt=function(v){return Math.round(v).toLocaleString('vi-VN')};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* mau goc de tra lai khi chuyen nen sang */
var ORIG={},DONE={};
function setP(id,p,v){var k=id+'|'+p;try{if(!(k in ORIG))ORIG[k]=map.getPaintProperty(id,p);if(JSON.stringify(map.getPaintProperty(id,p))!==JSON.stringify(v))map.setPaintProperty(id,p,v)}catch(e){}}
function mine(id){if(/^(s-|rg-|rgl-|mt-|tod-|p-)/.test(id))return true;var l=map.getLayer(id);return !!(l&&l.source&&l.source!=='openmaptiles')}
function dkLayer(l){var id=l.id,t=l.type;if(DONE[id])return;DONE[id]=1;
 if(id==='s-line'){setP(id,'line-color',step(DC));return}
 if(id==='s-case'){setP(id,'line-color','rgba(14,15,18,.3)');return}
 if(id==='s-glow'||id==='s-lbl'||id==='s-hit'||id==='mt-glow')return;
 if(t==='symbol'){var tf=null;try{tf=map.getLayoutProperty(id,'text-field')}catch(e){}if(tf!=null){setP(id,'text-color',mine(id)?'#E4E6EB':'#8B8E96');setP(id,'text-halo-color',mine(id)?'rgba(14,15,18,.92)':BG)}return}
 var MC={'mt-l1':'#2EE6C8','mt-l2':'#5B9BFF','mt-l2e':'#5B9BFF','mt-l6':'#FF8A3D','mt-q':'#C9A7FF'},MS={'mt-st':'#2EE6C8','mt-s2':'#5B9BFF','mt-s2e':'#5B9BFF','mt-s6':'#FF8A3D','mt-qs':'#C9A7FF'};
 if(MC[id]){setP(id,'line-color',MC[id]);if(id==='mt-q'){setP(id,'line-opacity',1);setP(id,'line-width',['interpolate',['linear'],['zoom'],10,2.4,13,3.6,16,5])}return}
 if(MS[id]){setP(id,'circle-stroke-color',MS[id]);setP(id,'circle-stroke-opacity',1);return}
 if(id==='mt-c'){setP(id,'line-color',BG);return}
 if(mine(id)){if(/^rg-.*-l$/.test(id)){setP(id,'line-color','#B4BAC8');setP(id,'line-opacity',.75)}if(/^rg-.*-f$/.test(id))setP(id,'fill-opacity',['case',['boolean',['feature-state','hl'],false],0.3,0.12]);return}
 if(t==='background'){setP(id,'background-color',BG);return}
 if(t==='fill'){setP(id,'fill-color',/water/.test(id)?'#151A22':/building/.test(id)?'#17191E':'#121418');if(/building/.test(id))setP(id,'fill-outline-color','#1D2026');return}
 if(t==='line'){setP(id,'line-color',/water/.test(id)?'#1A2030':/casing/.test(id)?'#15171B':/motorway|major/.test(id)?'#2E313A':/rail/.test(id)?'#2A2D34':'#24272E')}}

function qL(id,k,v){if((map.getLayoutProperty(id,k)||'visible')!==v)map.setLayoutProperty(id,k,v)}
function apply(){var L;try{L=map.getStyle().layers}catch(e){return}if(!L)return;
 if(dark)L.forEach(dkLayer);
 if(map.getSource('seg')&&!map.getLayer('s-glow')&&map.getLayer('s-case')){map.addLayer({id:'s-glow',type:'line',source:'seg',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':step(DC),'line-opacity':.6,'line-width':['interpolate',['exponential',1.6],['zoom'],11,7,13,13,15,24,17,40],'line-blur':['interpolate',['exponential',1.6],['zoom'],11,5,13,9,15,16,17,26]}},'s-case');
  var tl=L.find(function(x){return x.type==='symbol'&&x.layout&&x.layout['text-font']});
  map.addLayer({id:'s-lbl',type:'symbol',source:'seg',minzoom:15,layout:{'text-font':['Noto Sans Regular'],'symbol-placement':'line-center','text-field':['concat',['number-format',['get','v'],{'locale':'vi-VN'}],' tr/m²'],'text-font':['Noto Sans Bold'],'text-size':12.5,'text-max-angle':35,'text-padding':4,'text-keep-upright':true}});
  lblPaint();ready()}
 if(map.getSource('mt')&&!map.getLayer('mt-glow')&&map.getLayer('mt-c')){map.addLayer({id:'mt-glow',type:'line',source:'mt',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['match',['get','t'],1,'#2EE6C8',2,'#5B9BFF',6,'#FF8A3D','#FFFFFF'],'line-opacity':.55,'line-width':['interpolate',['linear'],['zoom'],10,9,13,15,16,22],'line-blur':['interpolate',['linear'],['zoom'],10,6,13,10,16,14]}},'mt-c')}
 if(map.getLayer('mt-glow')){var mv=['mt-l1','mt-l2','mt-l6'].some(function(x){return map.getLayer(x)&&map.getLayoutProperty(x,'visibility')!=='none'});qL('mt-glow','visibility',dark&&mv?'visible':'none');var mf=map.getFilter('mt-c')||null;if(JSON.stringify(map.getFilter('mt-glow')||null)!==JSON.stringify(mf))map.setFilter('mt-glow',mf)}
 var on=map.getLayer('s-line')&&map.getLayoutProperty('s-line','visibility')!=='none';
 if(map.getLayer('s-glow')){var op=+map.getPaintProperty('s-line','line-opacity');var go=.6*(op>0&&op<1?op:1);if(map.getPaintProperty('s-glow','line-opacity')!==go)map.setPaintProperty('s-glow','line-opacity',go);qL('s-glow','visibility',dark&&on?'visible':'none');qL('s-lbl','visibility',on?'visible':'none')}
 top.style.display=on?'':'none'}
function lblPaint(){if(!map.getLayer('s-lbl'))return;map.setPaintProperty('s-lbl','text-color',dark?'#FFFFFF':'#111111');map.setPaintProperty('s-lbl','text-halo-color',dark?'rgba(14,15,18,.95)':'rgba(255,255,255,.95)');map.setPaintProperty('s-lbl','text-halo-width',2)}
function sw(){var c=dark?DC:LC;[].forEach.call(document.querySelectorAll('#bdgsc i'),function(i,k){if(c[k])i.style.background=c[k]})}
var RQ=0;map.on('styledata',function(){if(RQ)return;RQ=requestAnimationFrame(function(){RQ=0;apply()})});
/* nut chuyen nen */
var nb=document.createElement('button');nb.type='button';nb.className='bdg-nen bdg-nenx';
function nbUi(){nb.innerHTML=dark?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.6 6.6 0 0 0 9.7 9.7z"/></svg>';nb.setAttribute('aria-label',dark?'Chuyển sang nền sáng':'Chuyển sang nền tối');nb.title=dark?'Nền sáng':'Nền tối';sec.classList.toggle('dk',dark);sw()}
nb.onclick=function(){dark=!dark;ls('koh_bdg_nen',dark?'t':'s');if(dark){DONE={};apply()}else{for(var k in ORIG){var a=k.split('|');if(map.getLayer(a[0]))try{map.setPaintProperty(a[0],a[1],ORIG[k])}catch(e){}}ORIG={};DONE={};apply()}lblPaint();nbUi();rank()};

var nbg=document.createElement('div');nbg.className='maplibregl-ctrl maplibregl-ctrl-group bdg-neng';nbg.appendChild(nb);nbUi();
(function nbPut(n){var c=sec.querySelector('.maplibregl-ctrl-bottom-right');if(!c){if(n<100)setTimeout(function(){nbPut(n+1)},100);return}if(mq.matches)c.insertBefore(nbg,c.firstChild);else c.appendChild(nbg);var gg=sec.querySelector('.bdg-gopg');if(gg){if(mq.matches)c.insertBefore(gg,c.firstChild);else c.appendChild(gg);gg.hidden=false}var bg=sec.querySelector('.bdg-bacg');if(bg){if(mq.matches)c.insertBefore(bg,c.firstChild);else c.appendChild(bg);var bb=bg.firstChild,bq=function(){bb.style.setProperty('--bac',-map.getBearing()+'deg')};map.on('rotate',bq);bq();bb.onclick=function(){map.easeTo({bearing:0,duration:500})};bg.hidden=false}})(0);

function tbh(){if(!mq.matches)return;var T=document.querySelector('.tabbar'),h=0;if(T&&getComputedStyle(T).display!=='none'){var r=T.getBoundingClientRect();h=Math.max(0,Math.round(innerHeight-r.top))}var v=h+'px';if(sec.style.getPropertyValue('--tbh')!==v)sec.style.setProperty('--tbh',v)}
addEventListener('resize',tbh);map.on('moveend',function(){tbh();setTimeout(tbh,1800)});document.addEventListener('touchend',function(){setTimeout(tbh,350)},{passive:true});new MutationObserver(function(){setTimeout(tbh,320)}).observe(document.body,{attributes:true,attributeFilter:['class']});[0,500,1500].forEach(function(t){setTimeout(tbh,t)});

map.on('click',function(){if(mq.matches&&DK)setTimeout(function(){if(DK)dkSet('')},0)});

map.on('click',function(){if(DK)return;setTimeout(function(){if(DK)dkSet('')},250)});

function dkUp(){var t=sec.querySelector('.bdg-tb'),ok=false;if(!mq.matches&&t){var r=t.getBoundingClientRect(),w=dkB.offsetWidth||348;ok=r.width>0&&r.right+16<sec.clientWidth-12-w}if(sec.classList.contains('dkup')!==ok)sec.classList.toggle('dkup',ok)}
addEventListener('resize',dkUp);[0,400,1200,3000].forEach(function(t){setTimeout(dkUp,t)});(function(){var t=sec.querySelector('.bdg-tb');if(t&&window.ResizeObserver)new ResizeObserver(dkUp).observe(t)})();
/* bang duong gia cao nhat trong khung nhin */
var top=document.createElement('div');top.className='bdg-top';top.id='bdgtop';
top.innerHTML='<button type="button" class="bdg-tph" aria-expanded="false" aria-controls="bdgtl"><b>Đường giá cao nhất ở đây</b><span class="bdg-tp1"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="bdg-tpb" id="bdgtl"><div class="bdg-tpa" hidden><span></span><button type="button">Xem cả khung nhìn</button></div><p class="bdg-tps">Kéo hay phóng bản đồ, danh sách tự đổi theo. Chạm tên đường để tới đó.</p><ol></ol></div>';
sec.appendChild(top);
var hb=top.querySelector('.bdg-tph'),ol=top.querySelector('ol'),p1=top.querySelector('.bdg-tp1');
function open(o){top.classList.toggle('op',o);hb.setAttribute('aria-expanded',o?'true':'false')}
open(!mq.matches&&ls('koh_bdg_top')!=='0');hb.onclick=function(){var o=!top.classList.contains('op');open(o);ls('koh_bdg_top',o?'1':'0')};
var SEG=null,ST={};
function ready(){var s=map.getSource('seg');if(!s||SEG)return;var go=function(d){if(!d||!d.features)return;SEG=d.features;SEG.forEach(function(f){var p=f.properties,k=p.r+'|'+p.d;(ST[k]=ST[k]||[]).push(f.geometry.coordinates)});rank()};
 try{var pr=s.getData();if(pr&&pr.then)pr.then(go);else go(pr)}catch(e){}}
function med(a){a=a.slice().sort(function(x,y){return x-y});var n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2}
function rank(){if(!SEG)return;var b=map.getBounds(),g={};SEG.forEach(function(f){var c=f.geometry.coordinates,m=c[Math.floor(c.length/2)];var p=f.properties;if(AR?!inAR(p.d,m):!b.contains(m))return;var k=p.r+'|'+p.d;(g[k]=g[k]||{r:p.r,d:p.d,k:p.k,v:[]}).v.push(+p.v)});
 var a=Object.keys(g).map(function(k){var o=g[k];o.m=med(o.v);o.id=k;return o}).sort(function(x,y){return y.m-x.m}).slice(0,mq.matches?5:8);
 if(!a.length){ol.innerHTML='<li class="bdg-tpe">'+(AR?'Chưa có đoạn đường có giá trong '+esc(AR.n)+'.':'Kéo bản đồ tới khu có đường màu để xem.')+'</li>';p1.textContent=AR?AR.n+': chưa có giá':'';return}
 var mx=a[0].m,c=dark?DC:LC;p1.textContent=(AR?AR.s+' cao nhất: ':'Cao nhất: ')+a[0].r+' · '+fmt(a[0].m)+' tr/m²';
 ol.innerHTML=a.map(function(o,i){var j=0;while(j<BR.length&&o.m>=BR[j])j++;return '<li><button type="button" data-k="'+esc(o.id)+'"><span class="n">'+(i+1)+'</span><span class="t"><b>'+esc(o.r)+'</b><small>'+esc(o.d)+'</small><i><i style="width:'+Math.max(6,Math.round(o.m/mx*100))+'%;background:'+(dark?DC:LC)[j]+'"></i></i></span><span class="v">'+fmt(o.m)+'<small> tr/m²</small></span></button></li>'}).join('')}
ol.onclick=function(e){var bt=e.target.closest&&e.target.closest('button[data-k]');if(!bt)return;var L=ST[bt.getAttribute('data-k')];if(!L)return;var bb=new maplibregl.LngLatBounds();L.forEach(function(c){c.forEach(function(x){bb.extend(x)})});
 var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;map.fitBounds(bb,{padding:mq.matches?{top:150,bottom:140,left:40,right:40}:{top:90,bottom:60,left:60,right:360},maxZoom:16.2,duration:rm?0:700});if(mq.matches)open(false)};
var RT=0;map.on('moveend',function(){clearTimeout(RT);RT=setTimeout(rank,120)});

var AR=null,ta=top.querySelector('.bdg-tpa'),tb=top.querySelector('.bdg-tps');
function pip(r,p){var y=false;for(var i=0,k=r.length-1;i<r.length;k=i++){var a=r[i],b=r[k];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])y=!y}return y}
function inA(p){return AR.g.some(function(pl){return pip(pl[0],p)&&!pl.slice(1).some(function(h){return pip(h,p)})})}
function arUi(){ta.hidden=!AR;tb.hidden=!!AR;if(AR)ta.firstChild.textContent='Trong '+AR.n;top.querySelector('.bdg-tph b').textContent=AR?'Đường giá cao nhất':'Đường giá cao nhất ở đây'}
function setAr(v){AR=v;arUi();rank()}
ta.querySelector('button').onclick=function(){setAr(null)};
function rgVis(){var k=null;['q','p'].forEach(function(x){var l='rg-'+x+'-f';if(map.getLayer(l)&&map.getLayoutProperty(l,'visibility')!=='none')k=x});return k}
map.on('click',function(e){setTimeout(function(){var k=rgVis();if(!k){if(AR)setAr(null);return}var src='rg-'+k,f=map.queryRenderedFeatures(e.point,{layers:[src+'-f']})[0];if(!f||f.id==null)return;var st={};try{st=map.getFeatureState({source:src,id:f.id})}catch(x){}if(!st.hl)return;if(AR&&AR.src===src&&AR.id===f.id)return;
 var s=map.getSource(src);if(!s)return;var nm=String(f.properties.n||''),go=function(d){var ft=d&&d.features&&d.features.find(function(x){return x.properties&&x.properties.i===f.id});if(!ft)return;var g=ft.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];setAr({src:src,id:f.id,n:nm,s:nm.replace(/^(Phường|Xã|Đặc khu) /,''),g:polys,q:src==='rg-q'&&SEG.some(function(x){return x.properties.d===nm})})};
 try{var pr=s.getData();if(pr&&pr.then)pr.then(go);else go(pr)}catch(x){}},30)});
map.on('styledata',function(){if(AR&&rgVis()!==AR.src.slice(3))setAr(null)});

function inAR(d,m){if(!AR.dn){AR.dn={};if(AR.q)AR.dn[AR.n]=1;AR.gp=AR.q?[]:AR.g}return !!AR.dn[d]||AR.gp.some(function(pl){return pip(pl[0],m)&&!pl.slice(1).some(function(h){return pip(h,m)})})}
var LSIG='',LSKIP='',RGD={};
function lsNames(k){var f=map.getLayer('rg-'+k+'-f')&&map.getFilter('rg-'+k+'-f');return f&&f[0]==='in'&&f[2]&&f[2][0]==='literal'&&Array.isArray(f[2][1])?f[2][1].map(String):[]}
function lsData(k,cb){if(RGD[k])return cb(RGD[k]);var s=map.getSource('rg-'+k);if(!s)return;try{var pr=s.getData();var go=function(d){if(d&&d.features){RGD[k]=d;cb(d)}};if(pr&&pr.then)pr.then(go);else go(pr)}catch(x){}}
function lsCheck(){var k=rgVis(),N=k?lsNames(k):[],sig=k?k+':'+N.join('|'):'';if(sig===LSIG)return;LSIG=sig;if(AR&&AR.tap){if(!k)setAr(null);return}
 if(!N.length){LSKIP='';if(AR)setAr(null);return}if(sig===LSKIP)return;
 lsData(k,function(d){if(LSIG!==sig)return;var dn={},gp=[],dset={};SEG.forEach(function(x){dset[x.properties.d]=1});
  var pg=[];N.forEach(function(n){var isd=k==='q'&&dset[n];if(isd)dn[n]=1;d.features.forEach(function(ft){if(String(ft.properties&&ft.properties.n)!==n)return;var g=ft.geometry;(g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[]).forEach(function(pl){pg.push(pl);if(!isd)gp.push(pl)})})});
  var w=k==='p'?'phường':'quận',one=N.length===1,nm=one?N[0]:N.length+' '+w+' đã chọn';
  setAr({src:'rg-'+k,id:null,tap:0,n:nm,s:one?nm.replace(/^(Phường|Xã|Đặc khu) /,''):nm,g:pg,q:false,dn:dn,gp:gp})})}
var LST=0;map.on('styledata',function(){clearTimeout(LST);LST=setTimeout(lsCheck,60)});
var setAr1=setAr;setAr=function(v){if(v&&v.tap==null)v.tap=1;if(!v&&AR&&!AR.tap)LSKIP=LSIG;setAr1(v);if(!v&&LSIG&&LSIG!==LSKIP){LSIG='';lsCheck()}ptsArea();window.__bdgAR=AR;document.dispatchEvent(new Event('bdgar'))};

var PTD=null;function inPg(m){return AR.g.some(function(pl){return pip(pl[0],m)&&!pl.slice(1).some(function(h){return pip(h,m)})})}
function ptsSet(id,f){if(map.getLayer(id)&&JSON.stringify(map.getFilter(id))!==JSON.stringify(f))map.setFilter(id,f)}
function reArea(){if(!map.getLayer('re-pt')||!RE)return;var f=null;if(AR){var ids=[];RE.forEach(function(o,i){if(inAR(o.d,o.c))ids.push(i)});f=['in',['get','i'],['literal',ids]]}ptsSet('re-pt',f)}
function ptsArea(){reArea();if(!map.getLayer('p-sale'))return;var bs=['==',['get','s'],'c'],bb=['==',['get','s'],'b'];if(!AR||!AR.g||!AR.g.length){ptsSet('p-sale',bs);ptsSet('p-sold',bb);return}
 var go=function(d){if(!d||!d.features||!AR)return;PTD=d;var ids=[];d.features.forEach(function(ft){var u=ft.properties&&ft.properties.u;if(u&&inPg(ft.geometry.coordinates))ids.push(u)});var w=['in',['get','u'],['literal',ids]];ptsSet('p-sale',['all',bs,w]);ptsSet('p-sold',['all',bb,w])};
 if(PTD)return go(PTD);try{var pr=map.getSource('pts').getData();if(pr&&pr.then)pr.then(go);else go(pr)}catch(x){}}
map.on('sourcedata',function(e){if(e&&e.sourceId==='pts'&&e.isSourceLoaded&&!PTD&&AR)ptsArea()});
ta.querySelector('button').onclick=function(){setAr(null)};

var TAB=ls('koh_bdg_tab')==='re'?'re':'top',RE=null,REI=null,RES=[];
var LOGIN='/tin-cua-toi/vao?ret='+encodeURIComponent(location.origin+'/auth/nhan?r=/koh-map');
var tw=document.createElement('div');tw.className='bdg-tsw';tw.setAttribute('role','tablist');tw.setAttribute('aria-label','Chọn danh sách');
tw.innerHTML='<button type="button" role="tab" data-t="top">Giá cao nhất</button><button type="button" role="tab" data-t="re">Thấp hơn thị trường</button>';
var tpb=top.querySelector('.bdg-tpb');tpb.insertBefore(tw,tpb.firstChild);
var HINT={top:tb.textContent,re:'Căn mặt tiền đang bán có giá đất thấp hơn giá của đoạn đường đó. Chạm để tới căn.'};
function twUi(){[].forEach.call(tw.querySelectorAll('button'),function(b){b.setAttribute('aria-selected',b.getAttribute('data-t')===TAB?'true':'false')});tb.textContent=HINT[TAB];top.classList.toggle('re',TAB==='re');arUi();reVis()}
arUi=function(){ta.hidden=!AR;tb.hidden=!!AR;if(AR)ta.firstChild.textContent='Trong '+AR.n;top.querySelector('.bdg-tph b').textContent=TAB==='re'?(AR?'Căn thấp hơn thị trường':'Căn thấp hơn thị trường ở đây'):(AR?'Đường giá cao nhất':'Đường giá cao nhất ở đây')};
tw.onclick=function(e){var b=e.target.closest&&e.target.closest('button[data-t]');if(!b)return;TAB=b.getAttribute('data-t');ls('koh_bdg_tab',TAB);twUi();rank()};
function fd(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/^(duong|dai lo) /,'').replace(/\s+/g,' ').trim()}
function dm(a,b){var dy=(a[1]-b[1])*111320,dx=(a[0]-b[0])*111320*Math.cos(a[1]*Math.PI/180);return Math.sqrt(dx*dx+dy*dy)}
function sg(p,a,b){var k=111320,c=Math.cos(p[1]*Math.PI/180),ax=(a[0]-p[0])*k*c,ay=(a[1]-p[1])*k,bx=(b[0]-p[0])*k*c,by=(b[1]-p[1])*k,dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy,t=L?-(ax*dx+ay*dy)/L:0;t=Math.max(0,Math.min(1,t));return Math.sqrt(Math.pow(ax+t*dx,2)+Math.pow(ay+t*dy,2))}
function reBuild(){if(RE!==null||!SEG||!REI)return;var by={};SEG.forEach(function(f){var k=fd(f.properties.r);(by[k]=by[k]||[]).push(f)});RE=[];
 REI.forEach(function(p){if(p.s!=='c'||!p.f||!(p.v>0))return;var q=[p.x,p.y2],L=by[fd(p.r)];if(!L)return;var best=null,bd=80;
  L.forEach(function(f){var c=f.geometry.coordinates;for(var i=1;i<c.length;i++){var d=sg(q,c[i-1],c[i]);if(d<bd){bd=d;best=f}}});
  if(!best)return;var m=+best.properties.v,r=p.v/m;if(!(r>=0.7&&r<=0.92))return;
  RE.push({n:p.n,u:p.u,i:p.i||'',g:p.g||'',c:q,v:p.v,m:m,pc:Math.round((1-r)*100),r:best.properties.r,d:best.properties.d})});
 RE.sort(function(a,b){return b.pc-a.pc});
 var fc={type:'FeatureCollection',features:RE.map(function(o,i){return {type:'Feature',id:i,properties:{i:i,u:o.u,n:o.n,v:o.v,s:'c'},geometry:{type:'Point',coordinates:o.c}}})};
 if(!map.getSource('re'))map.addSource('re',{type:'geojson',data:fc});
 if(!map.getLayer('re-pt'))map.addLayer({id:'re-pt',type:'circle',source:'re',layout:{visibility:'none'},paint:{'circle-radius':['interpolate',['linear'],['zoom'],11,4,14,7,17,11],'circle-color':'rgba(46,230,200,.18)','circle-stroke-color':'#2EE6C8','circle-stroke-width':2.5}});
 map.on('click','re-pt',function(e){var f=e.features&&e.features[0];if(f)reGo(+f.properties.i,true)});
 map.on('mouseenter','re-pt',function(){map.getCanvas().style.cursor='pointer'});map.on('mouseleave','re-pt',function(){map.getCanvas().style.cursor=''});
 reVis();rank();reArea()}
var RVK='';function reVis(){if(!map.getLayer('re-pt'))return;var on=map.getLayer('s-line')&&map.getLayoutProperty('s-line','visibility')!=='none',k=(RON&&on?1:0)+'|'+dark;if(k===RVK)return;RVK=k;map.setLayoutProperty('re-pt','visibility',RON&&on?'visible':'none');map.setPaintProperty('re-pt','circle-stroke-color',dark?'#2EE6C8':'#0A7F5A');map.setPaintProperty('re-pt','circle-color',dark?'rgba(46,230,200,.18)':'rgba(10,127,90,.15)')}
function reGo(i,noFly){var o=RE&&RE[i];if(!o)return;var pp=window.__bdgPop;
 var h='<div class="pp-t">'+esc(o.n)+'</div>'+(o.i?'<a class="pp-im" href="'+esc(o.u)+'" data-peek="'+esc(o.u)+'" aria-label="Xem căn"><img src="'+esc(o.i)+'" alt="" decoding="async"></a>':'')+'<div class="pp-s">Đang bán'+(o.g?' · '+esc(o.g):'')+'</div><div class="pp-v">'+fmt(o.v)+' triệu <small>/ m² đất</small></div><div class="pp-s">Thấp hơn '+o.pc+'% so với giá đoạn đường này ('+fmt(o.m)+' triệu / m²)</div><a class="pp-a" href="'+esc(o.u)+'" data-peek="'+esc(o.u)+'">Xem căn</a>';
 if(!noFly){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;map.easeTo({center:o.c,zoom:Math.max(map.getZoom(),16),duration:rm?0:700,padding:mq.matches?{top:150,bottom:140,left:0,right:0}:{top:0,bottom:0,left:0,right:330}});if(mq.matches)open(false)}
 if(pp)pp.setLngLat(o.c).setHTML(h).addTo(map)}
function reRank(){var b=map.getBounds();
 if(RE===null){ol.innerHTML='<li class="bdg-tpe">'+(REI===0?'Đăng nhập để xem các căn đang bán có giá thấp hơn thị trường. <a href="'+LOGIN+'">Đăng nhập</a>':'Đang tính…')+'</li>';p1.textContent=REI===0?'Thấp hơn thị trường: đăng nhập để xem':'';return}
 RES=[];RE.forEach(function(o,i){if(AR?!inAR(o.d,o.c):!b.contains(o.c))return;RES.push(i)});var a=RES.slice(0,mq.matches?5:8);
 if(!a.length){ol.innerHTML='<li class="bdg-tpe">Chưa thấy căn mặt tiền nào thấp hơn giá đường '+(AR?'trong '+esc(AR.n):'ở khu này')+'.</li>';p1.textContent=(AR?AR.s+': ':'')+'chưa có căn thấp hơn thị trường';return}
 var f=RE[a[0]];p1.textContent=(AR?AR.s+' · ':'')+'Thấp hơn: '+f.n+' · −'+f.pc+'%';
 ol.innerHTML=a.map(function(i,k){var o=RE[i];return '<li><button type="button" data-re="'+i+'"><span class="n">'+(k+1)+'</span><span class="t"><b>'+esc(o.n)+'</b><small>Thấp hơn '+o.pc+'%</small></span><span class="v">'+fmt(o.v)+'<small> tr/m²</small><em>Giá đường '+fmt(o.m)+'</em></span></button></li>'}).join('')}
ol.addEventListener('click',function(e){var bt=e.target.closest&&e.target.closest('button[data-re]');if(!bt)return;var o=RE&&RE[+bt.getAttribute('data-re')];if(o&&window.__bdgMoCan&&window.__bdgMoCan(o.u,{k:o.u,c:1,t:o.n,s:'Đang bán · '+fmt(o.v)+' triệu / m² đất',ll:o.c,h:'',at:Date.now()})){if(!mq.matches)map.easeTo({center:o.c,zoom:Math.max(map.getZoom(),16),duration:0});return}reGo(+bt.getAttribute('data-re'))});
var rank0=rank;rank=function(){if(TAB==='re'){if(SEG)reRank()}else rank0()};
var rt=setInterval(function(){if(SEG&&REI!==null){clearInterval(rt);if(REI)reBuild();else rank()}},400);
fetch('/api/ban-do-gia/diem',{credentials:'same-origin'}).then(function(r){if(r.status===401){REI=0;return null}return r.ok?r.json():null}).then(function(a){if(a)REI=a}).catch(function(){});
map.on('styledata',function(){if(map.getLayer('re-pt'))reVis()});
twUi();

var TODX={"type":"FeatureCollection","features":[{"type":"Feature","properties":{"i":0,"ha":188.57},"geometry":{"type":"Polygon","coordinates":[[[106.68685,10.77504],[106.68957,10.77793],[106.69166,10.77598],[106.69323,10.77469],[106.69543,10.77279],[106.69751,10.77427],[106.69815,10.77484],[106.69905,10.77582],[106.69952,10.77478],[106.70122,10.77082],[106.7062,10.77057],[106.70639,10.77054],[106.7068,10.7697],[106.7064,10.7688],[106.70556,10.76832],[106.70461,10.76781],[106.70389,10.76749],[106.70341,10.76721],[106.70312,10.76691],[106.70256,10.76618],[106.70196,10.7654],[106.70151,10.76493],[106.70101,10.76451],[106.70029,10.76404],[106.69993,10.76383],[106.69936,10.76363],[106.69901,10.76346],[106.69885,10.76333],[106.69815,10.76358],[106.69774,10.76387],[106.69709,10.76494],[106.69697,10.76529],[106.69639,10.76622],[106.69533,10.76803],[106.69503,10.7677],[106.69499,10.76773],[106.69243,10.76482],[106.69199,10.76466],[106.69194,10.7646],[106.6911,10.7643],[106.69102,10.7643],[106.6908,10.76422],[106.69078,10.76415],[106.6907,10.76413],[106.69064,10.7642],[106.69067,10.76427],[106.69072,10.76428],[106.69069,10.76447],[106.69059,10.76468],[106.68952,10.76614],[106.68836,10.76668],[106.68827,10.76663],[106.6882,10.76668],[106.6882,10.76673],[106.68827,10.7668],[106.68853,10.76746],[106.68877,10.76783],[106.68895,10.76804],[106.68856,10.76812],[106.68832,10.76824],[106.68752,10.76887],[106.68741,10.76877],[106.68713,10.76914],[106.68612,10.77003],[106.68723,10.77124],[106.68718,10.77129],[106.68729,10.77141],[106.68933,10.77361],[106.68831,10.77421],[106.68818,10.77425],[106.68749,10.77464],[106.68753,10.77468],[106.68685,10.77504]]]}},{"type":"Feature","properties":{"i":1,"ha":265.07},"geometry":{"type":"Polygon","coordinates":[[[106.65656,10.78834],[106.65634,10.78788],[106.65611,10.78777],[106.65602,10.78746],[106.65369,10.7868],[106.65352,10.78693],[106.65274,10.78968],[106.65266,10.78978],[106.65219,10.78968],[106.65215,10.78958],[106.65188,10.78969],[106.65173,10.78939],[106.65117,10.78966],[106.65035,10.79032],[106.65021,10.79065],[106.64999,10.79099],[106.64983,10.79137],[106.64961,10.79267],[106.65011,10.79365],[106.64993,10.79374],[106.65032,10.79449],[106.65013,10.79459],[106.6506,10.79548],[106.65251,10.79652],[106.65272,10.79658],[106.65331,10.79657],[106.65357,10.79663],[106.6538,10.79673],[106.65414,10.79694],[106.65417,10.79699],[106.65458,10.79655],[106.65466,10.7965],[106.65569,10.79546],[106.65577,10.79544],[106.65582,10.79546],[106.65637,10.79599],[106.65642,10.79594],[106.65572,10.79528],[106.65558,10.79519],[106.65454,10.79419],[106.65712,10.79357],[106.65815,10.79288],[106.65832,10.79293],[106.65908,10.79331],[106.6594,10.79325],[106.66091,10.79209],[106.66125,10.79192],[106.66182,10.79171],[106.66209,10.79165],[106.66299,10.79166],[106.66347,10.79159],[106.66408,10.7914],[106.6653,10.79092],[106.66619,10.79071],[106.66656,10.79049],[106.66674,10.79031],[106.66679,10.79013],[106.6667,10.78968],[106.66675,10.78957],[106.667,10.78939],[106.66811,10.78884],[106.66873,10.78859],[106.66984,10.78822],[106.67415,10.78686],[106.67443,10.78675],[106.67476,10.78652],[106.67578,10.78565],[106.6766,10.78504],[106.67698,10.78485],[106.67773,10.7846],[106.67825,10.78422],[106.67841,10.78418],[106.67854,10.78419],[106.67944,10.78438],[106.68009,10.78436],[106.6802,10.78258],[106.68287,10.78094],[106.68195,10.77898],[106.68168,10.77827],[106.68164,10.77809],[106.68183,10.77806],[106.68193,10.77797],[106.68198,10.77786],[106.68196,10.7777],[106.6819,10.77761],[106.68177,10.77754],[106.68155,10.77757],[106.68144,10.77769],[106.68142,10.77777],[106.68145,10.77795],[106.68012,10.77863],[106.67707,10.78026],[106.67695,10.78016],[106.67452,10.77925],[106.67397,10.77908],[106.671,10.77796],[106.66973,10.78111],[106.66943,10.78089],[106.6672,10.78245],[106.66548,10.78392],[106.66654,10.78589],[106.66543,10.78646],[106.66194,10.78836],[106.66183,10.78831],[106.66158,10.7883],[106.65656,10.78834]]]}},{"type":"Feature","properties":{"i":2,"ha":43.81},"geometry":{"type":"Polygon","coordinates":[[[106.64504,10.80171],[106.64726,10.79945],[106.64696,10.79637],[106.64588,10.79695],[106.64474,10.79371],[106.64397,10.79181],[106.6439,10.79189],[106.64021,10.79341],[106.64083,10.79559],[106.64194,10.79898],[106.64115,10.7994],[106.64157,10.80008],[106.64146,10.8003],[106.64144,10.80051],[106.64168,10.80225],[106.64165,10.80232],[106.64507,10.80203],[106.64504,10.80171]]]}},{"type":"Feature","properties":{"i":3,"ha":148.92},"geometry":{"type":"Polygon","coordinates":[[[106.62923,10.80582],[106.62935,10.80597],[106.62936,10.80659],[106.62931,10.80667],[106.62927,10.80932],[106.62967,10.80936],[106.62984,10.80941],[106.62859,10.812],[106.62725,10.81152],[106.62582,10.81358],[106.62674,10.81422],[106.62731,10.81454],[106.6271,10.81493],[106.62664,10.81597],[106.62647,10.81628],[106.62537,10.81521],[106.62493,10.81482],[106.62452,10.81535],[106.62213,10.81748],[106.62394,10.81957],[106.62956,10.82297],[106.62986,10.82255],[106.63001,10.82225],[106.63062,10.82034],[106.63083,10.8204],[106.63097,10.81994],[106.63323,10.81857],[106.63412,10.81799],[106.63518,10.81737],[106.63623,10.8166],[106.63477,10.8153],[106.63324,10.81401],[106.63312,10.8137],[106.63312,10.81359],[106.63387,10.81129],[106.63387,10.81069],[106.63434,10.80914],[106.63434,10.80898],[106.63454,10.8083],[106.63481,10.80765],[106.6349,10.80689],[106.63581,10.80384],[106.63271,10.8035],[106.6316,10.80482],[106.63116,10.80522],[106.63089,10.80539],[106.63061,10.8055],[106.62923,10.80582]]]}},{"type":"Feature","properties":{"i":4,"ha":292.81},"geometry":{"type":"Polygon","coordinates":[[[106.60762,10.81304],[106.60768,10.81303],[106.60788,10.81333],[106.6097,10.81523],[106.61102,10.81636],[106.61231,10.81733],[106.60989,10.81893],[106.60753,10.82061],[106.60772,10.82385],[106.60795,10.82421],[106.61199,10.83138],[106.61523,10.82969],[106.61643,10.82925],[106.61839,10.8287],[106.62074,10.82816],[106.62322,10.82764],[106.6232,10.82757],[106.62492,10.82721],[106.62518,10.82723],[106.62538,10.82739],[106.62824,10.82513],[106.62767,10.82441],[106.62604,10.82251],[106.6245,10.82059],[106.62381,10.81979],[106.62349,10.81936],[106.62191,10.81757],[106.61499,10.80931],[106.61493,10.80937],[106.61108,10.81117],[106.60994,10.81177],[106.60987,10.8117],[106.60762,10.81304]]]}},{"type":"Feature","properties":{"i":5,"ha":246.44},"geometry":{"type":"Polygon","coordinates":[[[106.73598,10.78855],[106.73706,10.78913],[106.73753,10.78931],[106.73744,10.78938],[106.73693,10.79027],[106.73736,10.7905],[106.73786,10.7906],[106.73705,10.79217],[106.73707,10.79219],[106.74093,10.79419],[106.74104,10.79428],[106.74111,10.79448],[106.74118,10.79598],[106.74211,10.79634],[106.74243,10.79576],[106.74297,10.79606],[106.74321,10.79563],[106.74421,10.79618],[106.74444,10.79579],[106.74454,10.79577],[106.74495,10.79601],[106.7452,10.79601],[106.74621,10.79593],[106.74721,10.79572],[106.74799,10.79548],[106.74865,10.7952],[106.74928,10.79487],[106.74996,10.79442],[106.75074,10.79378],[106.75151,10.79297],[106.75139,10.79233],[106.75154,10.79237],[106.75161,10.79277],[106.75175,10.79243],[106.75193,10.79253],[106.75185,10.79204],[106.75235,10.79202],[106.75193,10.79169],[106.75177,10.79119],[106.75234,10.79135],[106.7525,10.79143],[106.75275,10.79089],[106.75296,10.79032],[106.75313,10.78974],[106.75326,10.78906],[106.75326,10.78807],[106.7534,10.78706],[106.75348,10.78597],[106.75336,10.78575],[106.75284,10.78538],[106.75215,10.78495],[106.75308,10.7839],[106.75274,10.78386],[106.7525,10.78413],[106.75217,10.78355],[106.75011,10.78189],[106.75076,10.78116],[106.75075,10.78104],[106.75026,10.78121],[106.74973,10.78133],[106.74957,10.78088],[106.74856,10.78033],[106.74828,10.78021],[106.74821,10.78028],[106.7476,10.78015],[106.74677,10.77981],[106.74662,10.77971],[106.74602,10.77962],[106.7451,10.77956],[106.74429,10.7796],[106.74368,10.77967],[106.74308,10.7798],[106.74249,10.77996],[106.7419,10.78017],[106.74169,10.78002],[106.74124,10.78026],[106.74083,10.78058],[106.74061,10.7808],[106.74037,10.78115],[106.73991,10.78198],[106.73956,10.7818],[106.73969,10.78194],[106.73977,10.78212],[106.73979,10.78221],[106.73972,10.78234],[106.73911,10.78202],[106.73861,10.78259],[106.73868,10.78277],[106.73891,10.78291],[106.73931,10.78331],[106.73944,10.78371],[106.73945,10.78392],[106.73936,10.78425],[106.73933,10.7847],[106.73935,10.78501],[106.73948,10.78542],[106.73952,10.78664],[106.73956,10.78692],[106.7396,10.78709],[106.73981,10.78735],[106.74029,10.78764],[106.74043,10.78779],[106.74051,10.788],[106.7404,10.78964],[106.74029,10.78969],[106.74025,10.78979],[106.73996,10.78973],[106.74,10.78811],[106.73993,10.78799],[106.73916,10.78744],[106.73899,10.78716],[106.73895,10.78691],[106.73901,10.786],[106.73898,10.78551],[106.73886,10.78534],[106.73881,10.7852],[106.73882,10.78474],[106.73907,10.78403],[106.73908,10.78362],[106.73895,10.78341],[106.73877,10.78324],[106.73855,10.78316],[106.73841,10.78302],[106.73827,10.7828],[106.7382,10.78257],[106.73815,10.78185],[106.73767,10.78245],[106.73812,10.78301],[106.73833,10.78341],[106.73847,10.78377],[106.73856,10.78412],[106.7386,10.78458],[106.73839,10.78455],[106.73695,10.78383],[106.73676,10.78421],[106.73676,10.78435],[106.73679,10.78446],[106.73701,10.78479],[106.73772,10.78515],[106.73598,10.78855]],[[106.74766,10.78971],[106.7465,10.78909],[106.74697,10.78801],[106.74751,10.78664],[106.74837,10.78709],[106.74885,10.7874],[106.74859,10.78794],[106.74832,10.78861],[106.74766,10.78971]],[[106.74439,10.78506],[106.74441,10.78496],[106.74469,10.78454],[106.74499,10.78428],[106.74546,10.78366],[106.74602,10.78281],[106.74619,10.78244],[106.74642,10.78207],[106.74659,10.78166],[106.74683,10.78147],[106.7472,10.78138],[106.7475,10.78111],[106.74784,10.78116],[106.74767,10.78144],[106.74753,10.78147],[106.74699,10.78169],[106.74669,10.78198],[106.74648,10.78225],[106.74593,10.78315],[106.74581,10.78348],[106.7453,10.78414],[106.74509,10.78433],[106.74485,10.78466],[106.74451,10.78504],[106.74427,10.7853],[106.7442,10.78526],[106.74439,10.78506]],[[106.7417,10.78211],[106.74181,10.78176],[106.74185,10.78146],[106.74199,10.78125],[106.74221,10.78109],[106.74243,10.781],[106.74288,10.78094],[106.74318,10.78075],[106.7433,10.78058],[106.74357,10.78033],[106.74374,10.77997],[106.74404,10.77981],[106.74449,10.7801],[106.74408,10.78022],[106.74393,10.78022],[106.7438,10.78026],[106.74362,10.78066],[106.74333,10.78089],[106.74267,10.78121],[106.74237,10.78127],[106.74214,10.78142],[106.74203,10.78156],[106.74201,10.78183],[106.74189,10.78214],[106.74176,10.78225],[106.74178,10.78241],[106.7417,10.78248],[106.74159,10.78245],[106.74155,10.78238],[106.74155,10.78233],[106.7417,10.78211]]]}}]},TODI=[["Khu vực 1 · Trung tâm","Bến Thành, Tao Đàn","Trương Định, Nam Kỳ Khởi Nghĩa, Nguyễn Trung Trực, Lý Tự Trọng","Sông Sài Gòn, Nam Kỳ Khởi Nghĩa, Bến Vân Đồn, Võ Văn Kiệt, rạch Bến Nghé","Nguyễn Cư Trinh, Cống Quỳnh, Trần Hưng Đạo, Nguyễn Thái Học","Nguyễn Đình Chiểu, Hồ Bá Kiện, Nguyễn Thị Minh Khai, Lương Hữu Khánh, Bùi Thị Xuân, Nguyễn Trãi","3651"],["Khu vực 2 · Trục Cách Mạng Tháng Tám","Dân Chủ, Hòa Hưng, Lê Thị Riêng, Phạm Văn Hai, Bảy Hiền","Hoàng Văn Thụ, Xuân Diệu, Nguyễn Thái Bình","Kênh Nhiêu Lộc, Hoàng Sa, Trường Sa, Bà Huyện Thanh Quan, Lý Chính Thắng, Điện Biên Phủ","Cách Mạng Tháng Tám, Hòa Hưng","Tô Hiến Thành, Hồ Bá Kiện, công viên Lê Thị Riêng, Bành Văn Trân, Năm Châu","3651"],["Khu vực 3 · Ga Nguyễn Hồng Đào","Nguyễn Hồng Đào","Cộng Hòa, Đồng Xoài","Trường Chinh, Hoàng Hoa Thám, Đồng Đen","Bàu Cát","Trương Công Định, Ấp Bắc","3651"],["Khu vực 4 · Bà Quẹo, Phạm Văn Bạch, Tây Thạnh","Bà Quẹo, Phạm Văn Bạch, Tây Thạnh","Khu công nghiệp, đường CN5","Trường Chinh, khu sân bay Tân Sơn Nhất, Phạm Văn Bạch, Trần Thái Tông, Phan Huy Ích","Tân Kỳ Tân Quý","Tây Thạnh, CN2, D15, D10, D16, D9, Chế Lan Viên, Lê Trọng Tấn","3651"],["Khu vực 5 · Ga và depot Tham Lương","Tham Lương","Phan Văn Hớn","Tân Thới Nhất, đường số 22, đường số 17, kênh Tham Lương","Lê Trọng Tấn, kênh Tham Lương","Kênh 19/5","3651"],["Khu ga Thủ Thiêm","Thủ Thiêm (đường sắt Bắc Nam, metro số 2 kéo dài, đường sắt Thủ Thiêm Long Thành)","Khu dân cư hiện hữu","Rạch Bà Đạt","Sông Giồng Ông Tố","Sông Sài Gòn, rạch Cá Trê","3845"]],todx=ls('koh_bdg_tod')==='1';

var TODP={type:'FeatureCollection',features:[[1,'Ga Công viên Hòa Bình','Metro số 3 · khoảng 106,2 ha',106.6734,10.7606],[1,'Ga Thiếc Dừa','Đường sắt Thủ Thiêm Long Thành · khoảng 115,1 ha',106.83077,10.77936],[0,'Ga Rạch Chiếc','Metro số 1',106.75528,10.80855],[0,'Ga Phước Long','Metro số 1',106.75818,10.82144],[0,'Ga Suối Tiên','Metro số 1',106.81409,10.87955],[0,'Depot Long Bình','Metro số 1',106.82241,10.87911]].map(function(a){return {type:'Feature',properties:{d:a[0],n:a[1],s:a[2],t:'TOD '+a[1].replace('Ga ','')+(a[0]?'':' (đang trình)')},geometry:{type:'Point',coordinates:[a[3],a[4]]}}})};
function todxPin(){if(map.getLayer('todx-p'))return;if(!map.getSource('todxp'))map.addSource('todxp',{type:'geojson',data:TODP});
 map.addLayer({id:'todx-p',type:'circle',source:'todxp',layout:{visibility:'none'},paint:{'circle-radius':['interpolate',['linear'],['zoom'],10,6,13,10,16,15],'circle-color':'#A77BEA','circle-opacity':['case',['==',['get','d'],1],.35,.08],'circle-stroke-color':'#B996F2','circle-stroke-width':['case',['==',['get','d'],1],2.4,1.4]}});
 map.addLayer({id:'todx-t',type:'symbol',source:'todxp',minzoom:10,layout:(function(o){if(typeof LBLF!=='undefined'&&LBLF)o['text-font']=LBLF;return o})({visibility:'none','text-field':['get','t'],'text-size':12,'text-anchor':'top','text-offset':[0,1.3],'text-max-width':9,'text-optional':true}),paint:{'text-color':'#D9C6FA','text-halo-color':'#17181C','text-halo-width':1.6}});
 map.on('click','todx-p',function(e){if(!todx)return;var p=e.features[0].properties,pp=window.__bdgPop;if(!pp)return;
  pp.setLngLat(e.features[0].geometry.coordinates).setHTML('<div class="pp-t">'+(p.d?'Vùng TOD':'Khu TOD đang trình')+' · '+esc(p.n)+'</div><div class="pp-s">'+esc(p.s)+'</div><div class="todx-n">'+(p.d?'Đã chấp thuận ranh để lập quy hoạch, theo Sở Quy hoạch – Kiến trúc ngày 12/11/2026. Chưa thấy công bố bản vẽ ranh, nên bản đồ chỉ đánh dấu vị trí.':'Chưa được duyệt ranh. Ngày 7/12/2026, Sở Quy hoạch – Kiến trúc trình 8 khu quanh 12 ga metro số 1. Đây là một trong 4 khu dự kiến làm trước. Chưa công bố diện tích và bản vẽ ranh.')+'</div>').addTo(map)})}
function todxAdd(){if(map.getSource('todx'))return;map.addSource('todx',{type:'geojson',data:TODX});var bf=['s-glow','s-case'].find(function(i){return map.getLayer(i)});
 map.addLayer({id:'todx-f',type:'fill',source:'todx',layout:{visibility:'none'},paint:{'fill-color':'#A77BEA','fill-opacity':.16}},bf);
 map.addLayer({id:'todx-l',type:'line',source:'todx',layout:{visibility:'none','line-join':'round'},paint:{'line-color':'#B996F2','line-width':2,'line-dasharray':[3,1.5]}},bf);
 map.on('click','todx-f',function(e){if(!todx)return;var top2=['p-sale','p-sold','re-pt','mt-st','mt-s2','mt-s2e','mt-s6','mt-qs','mt-hit','s-hit'].filter(function(x){return map.getLayer(x)});if(top2.length&&map.queryRenderedFeatures(e.point,{layers:top2}).length)return;var p=e.features[0].properties,pp=window.__bdgPop;if(!pp)return;
  var q=TODI[p.i]||[],nt=q[6]==='3845'?'Đã duyệt ranh để lập quy hoạch (QĐ 3845/QĐ-UBND ngày 26/6/2026). Đồ án 1/2000 lấy ý kiến người dân từ 7/12/2026, chưa được duyệt. Ranh vẽ gần đúng.':'Đã duyệt ranh để lập quy hoạch TOD (QĐ 3651/QĐ-UBND ngày 19/6/2026). Chưa phải quy hoạch chi tiết. Ranh vẽ gần đúng theo các đường giới hạn trong quyết định.';nt+=({1:' Phần vẽ khoảng 237 ha, ít hơn số công bố.',2:' Phần vẽ khoảng 55 ha, nhiều hơn số công bố.'}[p.i]||'')+' Từ 19/12/2026, thành phố được mở ranh quá 1.000 m khi cần (Nghị quyết 145/2026/NQ-HĐND). Tới 26/12/2026 chưa thấy quyết định mở rộng khu này.';pp.setLngLat(e.lngLat).setHTML('<div class="pp-t">Vùng TOD · '+esc(q[0]||'')+'</div><div class="pp-s">Ga '+esc(q[1]||'')+' · '+String(p.ha).replace('.',',')+' ha</div><details class="todx-d"'+(mq.matches?'':' open')+'><summary>Xem ranh 4 phía</summary><div class="todx-b"><span>Bắc</span>'+esc(q[2]||'')+'<span>Đông</span>'+esc(q[3]||'')+'<span>Nam</span>'+esc(q[4]||'')+'<span>Tây</span>'+esc(q[5]||'')+'</div></details><div class="todx-n">'+nt+'</div>').addTo(map)});
 todxPin();todxVis()}
function todxVis(){if(!map.getLayer('todx-f'))return;var mc=document.querySelector('#bdgch [data-m]'),v=todx&&(!mc||mc.getAttribute('aria-pressed')==='true')?'visible':'none';['todx-f','todx-l','todx-p','todx-t'].forEach(function(i){if(map.getLayer(i))qL(i,'visibility',v)});var pq=function(i,p,x){if(JSON.stringify(map.getPaintProperty(i,p))!==JSON.stringify(x))map.setPaintProperty(i,p,x)};pq('todx-f','fill-color',dark?'#A77BEA':'#8851BF');pq('todx-l','line-color',dark?'#B996F2':'#7840A1');pq('todx-f','fill-opacity',dark?.22:.14);if(map.getLayer('todx-t')){pq('todx-p','circle-color',dark?'#A77BEA':'#8851BF');pq('todx-p','circle-stroke-color',dark?'#B996F2':'#7840A1');pq('todx-t','text-color',dark?'#D9C6FA':'#5B2E82');pq('todx-t','text-halo-color',dark?'#17181C':'#ffffff')}}
document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#bdgch [data-m]'))setTimeout(todxVis,60)});
function todxRow(){var B=document.querySelector('#kvp .kvp-b');if(!B||B.querySelector('[data-tod]'))return;var Pm=document.querySelector('#kvp .kvp-sw [data-m=m]'),qv=(document.querySelector('#kvp .kvp-q')||{}).value||'';if(!Pm||Pm.getAttribute('aria-pressed')!=='true')return;if(qv.trim()&&window.__bdgKmt&&!window.__bdgKmt('Vùng quy hoạch TOD 5 khu metro số 2 và ga Thủ Thiêm Công viên Hòa Bình Thiếc Dừa metro số 1 Rạch Chiếc Phước Long Suối Tiên Long Bình',qv))return;var em=B.querySelector('.kvp-e');if(em)em.remove();var b=document.createElement('button');b.type='button';b.className='kvp-r';b.setAttribute('role','checkbox');b.setAttribute('data-tod','1');b.setAttribute('aria-checked',todx?'true':'false');
 b.innerHTML='<span class="kvp-c" aria-hidden="true"></span><span class="kvp-ml todx-ml"></span><span class="kvp-t"><b>Vùng quy hoạch TOD</b><small>8 khu đã duyệt ranh, metro số 1 đang trình</small></span>';
 b.addEventListener('click',function(e){e.stopPropagation();todx=!todx;ls('koh_bdg_tod',todx?'1':'0');b.setAttribute('aria-checked',todx?'true':'false');todxAdd();todxVis();if(todx){var bb=new maplibregl.LngLatBounds();TODX.features.forEach(function(f){f.geometry.coordinates[0].forEach(function(c){bb.extend(c)})});TODP.features.forEach(function(f){bb.extend(f.geometry.coordinates)});var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;map.fitBounds(bb,{padding:mq.matches?{top:120,bottom:Math.round(innerHeight*0.5),left:30,right:30}:{top:80,bottom:90,left:360,right:330},duration:rm?0:700})}});
 var r1=B.querySelectorAll('.kvp-r[data-t]'),after=null;[].forEach.call(r1,function(x){if(/^[126]$/.test(x.getAttribute('data-t')))after=x});if(after)after.after(b);else B.insertBefore(b,B.firstChild)}
var todxT=setInterval(function(){var B=document.querySelector('#kvp .kvp-b');if(!B)return;clearInterval(todxT);new MutationObserver(todxRow).observe(B,{childList:true});todxRow()},500);
map.on('styledata',function(){if(map.getLayer('s-case')&&!map.getSource('todx'))todxAdd();else if(map.getLayer('todx-f')){var v=map.getLayoutProperty('todx-f','visibility');if((v==='visible')!==todx)todxVis()}});
var nb0=nb.onclick;nb.onclick=function(){nb0();todxVis()};

var tbT0=Date.now(),tbW=-1,tbS=0,tbI=setInterval(function(){var c=document.getElementById('bdgch'),w=c?Math.round(c.scrollWidth):0;if(w!==tbW){tbW=w;tbS=Date.now()}var lyE=document.getElementById('bdgly');if((c&&c.querySelector('.kgo')&&c.querySelector('.qh-c')&&(!lyE||lyE.children.length)&&(!document.fonts||document.fonts.status==='loaded')&&Date.now()-tbS>=100)||Date.now()-tbT0>1500){clearInterval(tbI);sec.classList.add('tbok')}},50);

var XK='koh_bdg_xem',XL=[];try{XL=JSON.parse(localStorage.getItem(XK)||'[]')||[]}catch(e){XL=[]}
function xSave(){try{localStorage.setItem(XK,JSON.stringify(XL))}catch(e){}}
function xRail(){if(window.__bdgRail)window.__bdgRail()}
function xAgo(t){var m=Math.round((Date.now()-t)/60000);return m<1?'vừa xong':m<60?m+' phút':m<1440?Math.round(m/60)+' giờ':Math.round(m/1440)+' ngày'}
var XICO={p:'<path d=\'M12 3l9 5-9 5-9-5 9-5z\'/><path d=\'M3 13l9 5 9-5\'/>',m:'<rect x=\'6\' y=\'3\' width=\'12\' height=\'13\' rx=\'3\'/><path d=\'M6 10h12\'/><path d=\'M9 20l-2 2\'/><path d=\'M15 20l2 2\'/><path d=\'M9 13.5h.01\'/><path d=\'M15 13.5h.01\'/>',g:'<circle cx=\'12\' cy=\'12\' r=\'8\'/><circle cx=\'12\' cy=\'12\' r=\'3\'/>',c:'<circle cx=\'12\' cy=\'12\' r=\'9\'/><path d=\'M12 7v5l3 2\'/>',top:'<path d=\'M3 17l6-6 4 4 8-8\'/><path d=\'M15 7h6v6\'/>',re:'<path d=\'M3 7l6 6 4-4 8 8\'/><path d=\'M15 17h6v-6\'/>'};
window.__bdgIco=function(k){return '<svg viewBox=\'0 0 24 24\' width=\'18\' height=\'18\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'>'+(XICO[k]||XICO.p)+'</svg>'};
var XP=null;
function xHide(){if(XP){XP.hidden=true}}
function xShow(b){if(!XP){XP=document.createElement('div');XP.className='bxm';XP.setAttribute('role','dialog');XP.setAttribute('aria-label','Đã xem gần đây');sec.appendChild(XP);
 XP.addEventListener('click',function(e){var t=e.target;if(t.closest('[data-xx]'))return xHide();if(t.closest('[data-xc]')){XL=[];xSave();xHide();xRail();return}var r=t.closest('[data-xi]');if(!r)return;var o=XL[+r.getAttribute('data-xi')];if(!o)return;if(o.c&&window.__bdgMoCan&&window.__bdgMoCan(o.k,Object.assign({},o,{at:Date.now()})))return;xHide();
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;map.easeTo({center:o.ll,zoom:Math.max(map.getZoom(),o.c?16:15),duration:rm?0:700});var pp=window.__bdgPop;if(pp){XSK=1;pp.setLngLat(o.ll).setHTML(o.h).addTo(map);XSK=0}})}
 if(!XP.hidden&&XP.innerHTML&&b)return xHide();
 XP.innerHTML='<div class=\'bxm-h\'><b>Đã xem gần đây</b>'+(XL.length?'<button type=\'button\' class=\'bxm-c\' data-xc>Xoá</button>':'')+'<button type=\'button\' class=\'kvp-x\' data-xx aria-label=\'Thu gọn danh sách đã xem\'><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button></div>'+(XL.length?'<ol>'+XL.map(function(o,i){return '<li><button type=\'button\' data-xi=\''+i+'\'><i class=\''+(o.c?/^Đã bán/.test(o.s)?'xc xb':'xc':'xd')+'\' aria-hidden=\'true\'></i><span><b>'+esc(o.t)+'</b><em>'+esc(o.s)+'</em></span><time>'+xAgo(o.at)+'</time></button></li>'}).join('')+'</ol>':'<p>Chưa có căn hay đoạn đường nào.</p>');
 XP.hidden=false}
window.__bdgXem={them:function(o){XL=XL.filter(function(x){return x.k!==o.k});XL.unshift(o);if(XL.length>20)XL.length=20;xSave();xRail();if(XP&&!XP.hidden)xShow()},n:function(){return XL.length},show:xShow,hide:xHide};
var XSK=0;
/* bam can/duong thu hai khi o dang mo: o tu dong ngay (closeOnClick cua MapLibre dong o vua mo lai). Tu dong o khi bam cho trong */

(function(){var pp=window.__bdgPop;if(!pp||!pp.on)return;var E0={type:'FeatureCollection',features:[]};
 function src(){if(!map.getSource('pp-pt')){try{map.addSource('pp-pt',{type:'geojson',data:E0});map.addLayer({id:'pp-pt',type:'circle',source:'pp-pt',paint:{'circle-radius':7,'circle-color':'#B3261E','circle-stroke-color':'#fff','circle-stroke-width':2.5}})}catch(e){return null}}return map.getSource('pp-pt')}
 function up(){bt();setTimeout(bt,320);var s=src();if(!s)return;var ll=pp.isOpen&&pp.isOpen()&&pp.getLngLat&&pp.getLngLat();s.setData(ll?{type:'FeatureCollection',features:[{type:'Feature',properties:{},geometry:{type:'Point',coordinates:[ll.lng,ll.lat]}}]}:E0)}
 function bt(){var el=pp.getElement&&pp.getElement();if(!el||!mq.matches)return;var T=document.querySelector('.tabbar'),h=0;if(T&&getComputedStyle(T).display!=='none'){var r=T.getBoundingClientRect();h=Math.max(0,Math.round(innerHeight-r.top))}var v=h+'px';if(el.style.getPropertyValue('--ppb')!==v)el.style.setProperty('--ppb',v)}
 map.on('moveend',function(){bt();setTimeout(bt,1800)});addEventListener('resize',bt);document.addEventListener('touchend',function(){setTimeout(bt,350)},{passive:true});
 
 function cpt(){var el=pp.getElement&&pp.getElement();if(!el)return;el.classList.remove('ppx');var c=el.querySelector('.maplibregl-popup-content');if(c)c.scrollTop=0}
 document.addEventListener('click',function(e){if(!mq.matches)return;var el=pp.getElement&&pp.getElement();if(!el||!el.contains(e.target)||el.classList.contains('ppx'))return;if(e.target.closest('.maplibregl-popup-close-button'))return;e.preventDefault();e.stopPropagation();var cn=el.querySelector('a[data-peek^="/nha-pho/"]');if(cn&&window.__bdgMoCan&&window.__bdgMoCan(cn.getAttribute('data-peek')))return;el.classList.add('ppx')},true);
 var sl=pp.setLngLat;pp.setLngLat=function(l){var r=sl.apply(pp,arguments);cpt();setTimeout(up,0);return r};pp.on('open',function(){setTimeout(up,0);cpt()});pp.on('close',function(){setTimeout(up,0)});
 map.on('styledata',function(){if(map.getLayer('pp-pt')&&map.getLayer('kga-p')&&map.getStyle().layers.slice(-1)[0].id!=='pp-pt'){try{map.moveLayer('pp-pt')}catch(e){}}})})();
(function(){var pp=window.__bdgPop;if(!pp||!pp.options)return;pp.options.closeOnClick=false;try{map.off('click',pp._onClose)}catch(e){}var OT=0;pp.on('open',function(){OT=Date.now()});map.on('click',function(){var t=Date.now();setTimeout(function(){if(OT<t&&pp.isOpen&&pp.isOpen())pp.remove()},0)})})();
(function(){var pp=window.__bdgPop;if(!pp||!pp.on)return;pp.on('open',function(){if(XSK)return;setTimeout(function(){try{var el=pp.getElement(),ct=el&&el.querySelector('.maplibregl-popup-content');if(!ct)return;var T=ct.querySelector('.pp-t'),V=ct.querySelector('.pp-v');if(!T||!V)return;
 var pk=ct.querySelector('a[data-peek]'),S=ct.querySelector('.pp-s'),c=!!pk,k=c?pk.getAttribute('data-peek'):'d:'+T.textContent+'|'+(S?S.textContent:'');if(!c&&/Metro|TOD/.test(ct.textContent.slice(0,200)))return;
 var cl=ct.cloneNode(true),bt=cl.querySelector('.maplibregl-popup-close-button');if(bt)bt.remove();var ll=pp.getLngLat();
 var o={k:k,c:c?1:0,t:T.textContent.trim(),s:((c&&S?S.textContent.trim()+' · ':(!c&&S?S.textContent.trim().split(' · ')[0]+' · ':''))+V.textContent.trim()).slice(0,90),ll:[+ll.lng.toFixed(6),+ll.lat.toFixed(6)],h:cl.innerHTML.slice(0,4000),at:Date.now()};
 XL=XL.filter(function(x){return x.k!==k});XL.unshift(o);if(XL.length>20)XL.length=20;xSave();xRail()}catch(e){}},80)})})();
document.addEventListener('keydown',function(e){if(e.key==='Escape')xHide()});
map.on('movestart',function(e){if(e&&e.originalEvent&&mq.matches)xHide()});

var DK=ls('koh_bdg_dk');if(DK==null)DK=mq.matches?'':'top';if(DK==='0')DK='';if(!mq.matches)DK='k';
try{localStorage.setItem('koh_bdg_kvc',DK==='k'?'0':'1')}catch(e){}
var dkB=document.createElement('div');dkB.className='bdg-dk';dkB.setAttribute('role','tablist');dkB.setAttribute('aria-label','Khung thông tin');
dkB.innerHTML=[['k','Khu vực','Chọn quận, phường, metro'],['top','Giá cao','Đường giá cao nhất'],['re','Thấp hơn','Căn thấp hơn thị trường'],['xem','Đã xem','Đã xem gần đây']].map(function(x){return '<button type=\'button\' role=\'tab\' data-d=\''+x[0]+'\' title=\''+x[2]+'\'>'+window.__bdgIco(x[0]==='k'?'p':x[0]==='xem'?'c':x[0])+'<span>'+x[1]+'</span></button>'}).join('');
sec.appendChild(dkB);
function dkP(){return document.getElementById('kvp')}
function dkUi(){[].forEach.call(dkB.querySelectorAll('[data-d]'),function(b){b.setAttribute('aria-selected',b.getAttribute('data-d')===DK?'true':'false')});sec.setAttribute('data-dk',DK||'0')}
function kOpen(){var on=document.querySelector('#bdgch [data-r][aria-pressed=true],#bdgch [data-m][aria-pressed=true]');if(!on){var c=document.querySelector('#bdgch [data-r=p]');if(c){c.click();return}}var R=document.querySelector('.kvr');if(R&&R.onclick)R.onclick({target:{closest:function(){return {getAttribute:function(){return 'p'}}}}})}
var DKS=0;
function dkSet(v,src){if(DKS)return;DKS=1;try{DK=v;ls('koh_bdg_dk',v||'0');if(v==='k'&&src!=='init'&&typeof konB!=='undefined'&&konB&&!KON){KON=true;ls('koh_bdg_kon','1');konUi();konApply()}if((v==='top'||v==='re')&&src!=='init'){var gd0=document.querySelector('#bdgch > button.bdg-c:first-child');if(gd0&&gd0.getAttribute('aria-pressed')==='false')gd0.click()}
 if(v==='top'||v==='re'){if(TAB!==v){TAB=v;ls('koh_bdg_tab',TAB);twUi();rank()}open(true)}else open(false);
 var P=dkP();if(P&&src!=='p'){if(v==='k'&&P.hidden)kOpen();if(v!=='k'&&!P.hidden){var c=P.querySelector('.kvp-cl');if(c)c.click()}}
 if(v==='xem')xShow();else xHide();dkUi();reVis()}finally{DKS=0}}
dkB.onclick=function(e){var b=e.target.closest&&e.target.closest('[data-d]');if(!b)return;var d=b.getAttribute('data-d');dkSet(d===DK?'':d)};
var xHide0=xHide;xHide=function(){xHide0();if(DK==='xem')dkSet('')};window.__bdgXem.hide=xHide0;
(function wait(n){var P=dkP();if(!P){if(n<100)setTimeout(function(){wait(n+1)},100);return}
 new MutationObserver(function(){if(!P.hidden&&DK!=='k')dkSet('k','p');else if(P.hidden&&DK==='k')dkSet('','p')}).observe(P,{attributes:true,attributeFilter:['hidden']});
 if(!P.hidden&&DK!=='k')dkSet('k','p')})(0);
dkSet(DK,'init');

var RON=false;var ronB=document.createElement('div');ronB.className='bdg-ron';ronB.innerHTML='<span>Vòng xanh trên bản đồ</span><button type=\'button\' role=\'switch\'><i></i></button>';ronB.querySelector('span').remove();dkB.appendChild(ronB);function ronPos(){var d=dkB.querySelector('[data-d=re]'),t=d&&d.querySelector('span');if(d)ronB.style.left=Math.round(d.offsetLeft+(t?t.offsetLeft+t.offsetWidth/2:d.offsetWidth/2))+'px'}addEventListener('resize',ronPos);setTimeout(ronPos,0);
function ronUi(){var b=ronB.querySelector('button');b.setAttribute('aria-checked',RON?'true':'false');b.setAttribute('aria-label',RON?'Tắt vòng xanh căn thấp hơn trên bản đồ':'Bật vòng xanh căn thấp hơn trên bản đồ');b.title=RON?'Đang hiện vòng xanh trên bản đồ':'Đang ẩn vòng xanh trên bản đồ';var d=dkB.querySelector('[data-d=re]');if(d&&d.getAttribute('data-on')!==String(RON))d.setAttribute('data-on',RON)}
function ronDat(v,ban){if(RON!==v){RON=v;ronUi();reVis()}if(ban&&window.__bdgBan)window.__bdgBan(v)}window.__bdgRon=function(v){ronDat(v,false)};ronB.querySelector('button').onclick=function(){ronDat(!RON,true);if(RON){var g=document.querySelector('#bdgch > button.bdg-c:first-child');if(g&&g.getAttribute('aria-pressed')==='false')g.click()}};ronUi();reVis();ronPos();

var KON=ls('koh_bdg_kon')!=='0',KRX=/^(rg-|rgl-|mt-|tod)/,KWANT={},slp0=map.setLayoutProperty;
function kHide(id){if(!KON)return true;if(/^(rg-|rgl-)/.test(id)){try{var m=sgOn('q')?'q':sgOn('p')?'p':'';if(m&&sgN(m)===0)return true}catch(e){}}return false}
map.setLayoutProperty=function(id,p,v){if(p==='visibility'&&KRX.test(id)){KWANT[id]=v;if(kHide(id))v='none'}return slp0.call(map,id,p,v)};
function konApply(){var st=null;try{st=map.getStyle()}catch(e){}if(!st||!st.layers)return;st.layers.forEach(function(l){if(!KRX.test(l.id))return;var cur=map.getLayoutProperty(l.id,'visibility')||'visible';if(!(l.id in KWANT))KWANT[l.id]=cur;var want=kHide(l.id)?'none':KWANT[l.id];if(cur!==want)slp0.call(map,l.id,'visibility',want)})}
var konB=document.createElement('div');konB.className='bdg-ron bdg-kon';konB.innerHTML='<button type=\'button\' role=\'switch\'><i></i></button>';dkB.appendChild(konB);
function konPos(){var d=dkB.querySelector('[data-d=k]'),t=d&&d.querySelector('span');if(d)konB.style.left=Math.round(d.offsetLeft+(t?t.offsetLeft+t.offsetWidth/2:d.offsetWidth/2))+'px'}addEventListener('resize',konPos);setTimeout(konPos,0);
function konUi(){var b=konB.querySelector('button');b.setAttribute('aria-checked',KON?'true':'false');b.setAttribute('aria-label',KON?'Ẩn quận, phường, metro trên bản đồ':'Hiện lại quận, phường, metro trên bản đồ');b.title=KON?'Đang hiện quận, phường, metro':'Đang ẩn quận, phường, metro';sec.classList.toggle('kof',!KON)}
konB.querySelector('button').onclick=function(){KON=!KON;ls('koh_bdg_kon',KON?'1':'0');konUi();konApply()};konUi();konPos();konApply();var KAQ=0;function konSoon(){clearTimeout(KAQ);KAQ=setTimeout(konApply,80)}map.on('styledata',konSoon);document.addEventListener('click',function(e){if(!e.target.closest)return;if(!KON&&e.target.closest('#kvp .kvp-r,#kvp .kvp-all,#kvp .kvp-sall,#kvp [data-tod],#kvp .kvp-ctr')){KON=true;ls('koh_bdg_kon','1');konUi()}if(e.target.closest('#kvp,#bdgch,.bdg-dk'))konSoon()},true);

var DKL=DK||ls('koh_bdg_dkl')||'k';var dka=document.createElement('button');dka.type='button';dka.className='bdg-dka';dka.innerHTML='<svg viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><path d=\'M6 9l6 6 6-6\'/></svg>';dkB.appendChild(dka);
function dkFirst(){if(KON)return 'k';if(RON)return 're';return DKL||'k'}
function dkaUi(){var o=!!DK;if(o&&DKL!==DK){DKL=DK;ls('koh_bdg_dkl',DK)}var e=o?'true':'false';if(dka.getAttribute('aria-expanded')!==e){dka.setAttribute('aria-expanded',e);dka.setAttribute('aria-label',o?'Thu gọn khung thông tin':'Mở khung thông tin');dka.title=o?'Thu gọn':'Mở lại'}}
var dkUi0=dkUi;dkUi=function(){dkUi0();dkaUi()};dka.onclick=function(e){e.stopPropagation();dkSet(DK?'':dkFirst());dkaUi()};dkaUi();

function sgChip(m){return m==='m'?document.querySelector('#bdgch [data-m]'):document.querySelector('#bdgch [data-r='+m+']')}
function sgOn(m){var c=sgChip(m);return !!c&&c.getAttribute('aria-pressed')==='true'}
function sgN(m){try{return (JSON.parse(localStorage.getItem('koh_bdg_k'+m)||'[]')||[]).filter(function(x){return x!=='0'}).length}catch(e){return 0}}
function sgUi(){var P=dkP();if(!P)return;var any=0;[].forEach.call(P.querySelectorAll('.kvp-sw button[data-m]'),function(b){var m=b.getAttribute('data-m'),on=m==='m'?sgOn('m')&&(!/"0"/.test(localStorage.getItem('koh_bdg_km')||'')||localStorage.getItem('koh_bdg_tod')==='1'):sgN(m)>0;if(on)any=1;if(b.getAttribute('data-on')!==String(on))b.setAttribute('data-on',on);var t='';if((b.getAttribute('title')||'')!==t)b.setAttribute('title',t)});var kb=dkB.querySelector('[data-d=k]');if(kb&&kb.getAttribute('data-on')!==String(!!any))kb.setAttribute('data-on',!!any)}
/* chon tat ca tuyen metro */
function mtAllUi(){var P=dkP();if(!P)return;var S=P.querySelector('.kvp-s2'),R=P.querySelectorAll('.kvp-r[data-t]:not([data-tod])');if(!S)return;var isM=!!P.querySelector('.kvp-r[data-t=\'1\']');var a=S.querySelector('.kvp-all');if(!isM){if(a)a.remove();return}
 var all=[].every.call(R,function(r){return r.getAttribute('aria-checked')==='true'}),t=all?'Bỏ tất cả':'Chọn tất cả';if(!a){a=document.createElement('button');a.type='button';a.className='kvp-clr kvp-all';S.appendChild(a)}if(a.textContent!==t)a.textContent=t;a.setAttribute('data-all',all?'1':'0')}
(function wait2(n){var P=dkP();if(!P){if(n<100)setTimeout(function(){wait2(n+1)},100);return}
 P.querySelector('.kvp-sw')&&P.querySelector('.kvp-sw').addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-m]');if(!b||b.getAttribute('aria-pressed')!=='true')return;e.stopPropagation();e.preventDefault()},true);P.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-tod]'))setTimeout(sgUi,60)},true);
 P.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.kvp-all');if(!a)return;e.stopPropagation();var off=a.getAttribute('data-all')==='1';var td=P.querySelector('[data-tod]');if(td&&(td.getAttribute('aria-checked')==='true')===off){var fb0=map.fitBounds;map.fitBounds=function(){return map};try{td.click()}finally{map.fitBounds=fb0}}for(var i=0;i<40;i++){var r=[].filter.call(P.querySelectorAll('.kvp-r[data-t]:not([data-tod])'),function(x){return (x.getAttribute('aria-checked')==='true')===off})[0];if(!r)break;r.click()}setTimeout(sgUi,60);if(off)setTimeout(function(){map.flyTo({center:[106.69,10.785],zoom:13,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:900})},400);},true);
 var mo=new MutationObserver(function(){sgUi();mtAllUi()});mo.observe(P,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-checked']});
 var ch=document.getElementById('bdgch');if(ch)mo.observe(ch,{attributes:true,subtree:true,attributeFilter:['aria-pressed']});sgUi();mtAllUi()})(0);
sec.classList.toggle('dk',dark);apply();
})();

(function(){var PH={q:'Tìm quận',p:'Tìm phường',m:'Tìm tuyến Metro'};function ph(){var q=document.querySelector('#kvp .kvp-q'),b=document.querySelector('#kvp .kvp-sw button[aria-pressed=true]');if(!q||!b)return;var t=PH[b.getAttribute('data-m')];if(t&&q.placeholder!==t){q.placeholder=t;q.setAttribute('aria-label',t)}}document.addEventListener('click',function(e){if(!e.target.closest)return;var sb=e.target.closest('#kvp .kvp-sw button[data-m]');if(sb&&sb.getAttribute('aria-pressed')!=='true'){var q=document.querySelector('#kvp .kvp-q');if(q)q.value=''}/* moi tab tim rieng: doi tab thi xoa chu dang go */if(e.target.closest('#kvp .kvp-sw,.bdg-dk'))setTimeout(ph,50)},true);[300,1500,4000].forEach(function(t){setTimeout(ph,t)})})();

document.addEventListener('click',function(e){if(!e.target.closest)return;var c=e.target.closest('#kvp .kvp-s2 .kvp-clr');if(!c||c.classList.contains('kvp-sall')||c.classList.contains('kvp-ctr'))return;var b=document.querySelector('#kvp .kvp-sw button[aria-pressed=true]'),m=b&&b.getAttribute('data-m');if(m!=='q'&&m!=='p')return;setTimeout(function(){var mp=window.__bdgMap;if(mp)mp.flyTo({center:[106.69,10.785],zoom:13,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:900})},400)},true);


(function wait(n){var dk=document.querySelector('#bdg .bdg-dk');if(!dk||!dk.querySelector('.bdg-ddt')){if(n<150)setTimeout(function(){wait(n+1)},100);return}
function pos(){[['.bdg-kon','[data-d=k]'],['.bdg-ron:not(.bdg-kon):not(.bdg-ddon)','[data-d=re]'],['.bdg-ddon','.bdg-ddt']].forEach(function(p){var s=dk.querySelector(p[0]),d=dk.querySelector(p[1]);if(!s||!d)return;var t=d.querySelector('span'),x=Math.round(d.offsetLeft+(t&&t.offsetWidth?t.offsetLeft+t.offsetWidth/2:d.offsetWidth/2))+'px';if(s.style.left!==x)s.style.left=x})}
var q=0;function soon(){if(q)return;q=requestAnimationFrame(function(){q=0;pos()})}
if(window.ResizeObserver){var ro=new ResizeObserver(soon);[].forEach.call(dk.querySelectorAll('button[data-d],.bdg-ddt'),function(b){ro.observe(b)})}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);addEventListener('resize',soon);pos()})(0);


(function(){var mq=matchMedia('(max-width:700px)'),ch=document.getElementById('bdgch');if(!ch)return;
function fit(){var o=ch.classList.contains('cns');ch.classList.remove('cns');var cs=ch.querySelectorAll('.bdg-c'),L=null;for(var i=0;i<cs.length;i++)if(cs[i].offsetWidth)L=cs[i];var need=mq.matches&&!!L&&L.getBoundingClientRect().right>ch.getBoundingClientRect().right-6;if(need)ch.classList.add('cns');else if(o&&!mq.matches)ch.classList.remove('cns')}
function lab(){[].forEach.call(ch.querySelectorAll('.bdg-c[data-k=sale],.bdg-c[data-k=sold]'),function(b){if(b.querySelector('.cnL'))return;var t=b.lastChild;if(!t||t.nodeType!==3)return;var s=t.nodeValue.trim(),sh=s.replace(/^Căn /,'');sh=sh.charAt(0).toUpperCase()+sh.slice(1);b.removeChild(t);var a=document.createElement('span');a.className='cnL';a.textContent=s;var c=document.createElement('span');c.className='cnS';c.textContent=sh;b.appendChild(a);b.appendChild(c)});fit()}
var q=0;function soon(){if(q)return;q=requestAnimationFrame(function(){q=0;lab()})}
new MutationObserver(soon).observe(ch,{childList:true,subtree:true});addEventListener('resize',soon);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);lab()})();



(function(){
var sec=document.getElementById('bdg'),map=window.__bdgMap;if(!sec||!map||!window.maplibregl)return;
var mq=window.matchMedia?matchMedia('(max-width:700px)'):{matches:false};
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var LOGIN='/tin-cua-toi/vao?ret='+encodeURIComponent(location.origin+'/auth/nhan?r=/koh-map');
function ls(k,v){try{if(v!=null)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}}
var ME=!!ls('koh_me_av');
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var fmt=function(v){return Math.round(v).toLocaleString('vi-VN')};
var wn=function(n){return String(n||'').replace(/^(Phường|Xã|Đặc khu) /,'')};
function med(a){if(!a.length)return 0;a=a.slice().sort(function(x,y){return x-y});var n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2}
function qt(a,q){if(!a.length)return 0;a=a.slice().sort(function(x,y){return x-y});var i=(a.length-1)*q,l=Math.floor(i),h=Math.ceil(i);return a[l]+(a[h]-a[l])*(i-l)}
function inR(p,r){var x=p[0],y=p[1],c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))c=!c}return c}
function inG(p,g){if(!g)return false;var P=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];for(var k=0;k<P.length;k++){if(inR(p,P[k][0])){var hole=false;for(var h=1;h<P[k].length;h++)if(inR(p,P[k][h]))hole=true;if(!hole)return true}}return false}
function bbox(g){var b=[180,90,-180,-90];(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(function(pl){pl[0].forEach(function(c){if(c[0]<b[0])b[0]=c[0];if(c[1]<b[1])b[1]=c[1];if(c[0]>b[2])b[2]=c[0];if(c[1]>b[3])b[3]=c[1]})});return b}
function km(a,b){var R=6371000,r=Math.PI/180,dl=(b[1]-a[1])*r,dn=(b[0]-a[0])*r,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin(dn/2)*Math.sin(dn/2);return 2*R*Math.asin(Math.sqrt(x))}
function dist(m){return m<1000?Math.round(m/50)*50+' m':(Math.round(m/100)/10+' km').replace('.',',')}
function pad(){var m=mq.matches,w=sec.clientWidth,h=sec.clientHeight;if(P.hidden)return m?{top:130,bottom:Math.round(innerHeight*.5),left:30,right:30}:{top:80,bottom:90,left:360,right:330};return {top:Math.min(m?145:90,h*.3),bottom:Math.min(m?130:90,h*.3),left:Math.min(P.offsetWidth+12,w*.65),right:Math.min(m?45:280,w*.17)}}
/* ---------- CSS ---------- */
var css=document.createElement('style');css.textContent=[
'.kvp{position:absolute;z-index:6;top:66px;left:12px;bottom:96px;width:320px;box-sizing:border-box;display:flex;flex-direction:column;background:#fff;color:#111;border-radius:16px;box-shadow:0 0 0 1px rgba(0,0,0,.05),0 8px 28px rgba(0,0,0,.12);font-family:Inter,system-ui,sans-serif;overflow:hidden}',
'.kvp[hidden]{display:none}',
'.kvp-h{display:flex;align-items:center;gap:8px;padding:12px 12px 8px}',
'.kvp-sw{flex:1;display:flex;gap:2px;padding:3px;border-radius:999px;background:#f1efe9}',
'.kvp-sw button{flex:1;min-height:34px;padding:0 10px;border:0;border-radius:999px;background:none;font:600 13px Inter,system-ui,sans-serif;color:#65676B;cursor:pointer}',
'.kvp-sw button[aria-pressed=true]{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.1)}',
'.kvp-x{flex:none;width:40px;height:40px;border:0;border-radius:999px;background:none;color:inherit;font-size:22px;line-height:1;cursor:pointer}',
'.kvp-x:hover{background:rgba(0,0,0,.06)}',
'.kvr{position:absolute;z-index:6;left:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:flex-start;gap:8px}.kvr[hidden]{display:none}',
'.kvr button{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 14px 0 10px;border:0;border-radius:0 14px 14px 0;background:#fff;color:#111;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 6px 18px rgba(0,0,0,.14);font:600 12.5px Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}.kvr button:hover{background:#F4F5F7}.kvr button:focus-visible,.kvp-cl:focus-visible,.kga-cl:focus-visible{outline:2px solid #111;outline-offset:2px}.kvr svg{flex:none}',
'.bdg.dk .kvr button{background:rgba(20,20,24,.95);color:#fff;box-shadow:0 0 0 1px #2C2D33,0 6px 18px rgba(0,0,0,.4)}.bdg.dk .kvr button:hover{background:#26272D}.bdg.dk .kvr button:focus-visible{outline-color:#fff}',
'@media (min-width:701px){.bdg.kvo .kvr{left:332px}}',
'@media (max-width:700px){.kvr{top:34%}.kvp-cl svg{transform:rotate(-90deg)}}',
'.kvp-q{margin:0 12px 8px;padding:0 14px;height:40px;border:1px solid #E4E6EB;border-radius:999px;font:400 14px Inter,system-ui,sans-serif;background:#fff;color:#111;outline:0}',
'.kvp-q:focus{border-color:#111}',
'.kvp-b{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:0 6px 10px}',
'.kvp-s2{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 14px 6px;min-height:28px;font-size:12px;color:#65676B}',
'.kvp-clr{flex:none;min-height:28px;padding:0 10px;border:1px solid #D9DCE1;border-radius:999px;background:none;color:#111;font:600 12px Inter,system-ui,sans-serif;cursor:pointer}',
'.kvp-c{flex:none;width:20px;height:20px;box-sizing:border-box;border:1.5px solid #B9BCC2;border-radius:6px;position:relative}',
'.kvp-r[aria-checked=true] .kvp-c{background:#111;border-color:#111}',
'.kvp-r[aria-checked=true] .kvp-c::after{content:"";position:absolute;left:5.5px;top:2px;width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}',
'.kvp-r[aria-checked=true] .kvp-t b{font-weight:700}',
'.kvp-ml{flex:none;width:22px;height:5px;border-radius:3px}',
'.kvp-sw button{padding:0 6px}',
'.kvp-g{display:flex;align-items:center;justify-content:space-between;width:100%;margin:10px 0 2px;padding:6px 8px;border:0;border-radius:10px;background:none;font:600 12px Inter,system-ui,sans-serif;color:#65676B;cursor:pointer;text-align:left}',
'.kvp-g span{font-weight:500;color:#111}',
'.kvp-g:hover{background:rgba(0,0,0,.05)}',
'.bdg.dk .kvp-s2{color:#A8ABB3}.bdg.dk .kvp-clr{color:#fff;border-color:#3A3B41}.bdg.dk .kvp-c{border-color:#6B6E76}.bdg.dk .kvp-r[aria-checked=true] .kvp-c{background:#fff;border-color:#fff}.bdg.dk .kvp-r[aria-checked=true] .kvp-c::after{border-color:#111}.bdg.dk .kvp-g{color:#A8ABB3}.bdg.dk .kvp-g span{color:#fff}.bdg.dk .kvp-g:hover{background:rgba(255,255,255,.07)}',
'.kvp-r{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:6px 8px;border:0;border-radius:12px;background:none;color:inherit;text-align:left;font:inherit;cursor:pointer}',
'.kvp-r:hover,.kvp-r:focus-visible{background:rgba(0,0,0,.05);outline:0}',
'.kvp-i{flex:none;width:40px;height:40px;border-radius:10px;overflow:hidden;background:#EEF0F3}',
'.kvp-i img{width:100%;height:100%;object-fit:cover;display:block}',
'.kvp-t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}',
'.kvp-t b{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.kvp-t small{font-size:12px;color:#65676B}',
'.kvp-v{flex:none;font-size:14px;font-weight:600;text-align:right}',
'.kvp-v small{display:block;font-size:11px;font-weight:400;color:#65676B}',
'.kvp-d{padding:2px 14px 14px}',
'.kvp-bk{display:inline-flex;align-items:center;gap:4px;min-height:36px;margin:0 0 6px -6px;padding:0 8px;border:0;border-radius:999px;background:none;color:#65676B;font:500 13px Inter,system-ui,sans-serif;cursor:pointer}',
'.kvp-bk:hover{background:rgba(0,0,0,.05)}',
'.kvp-d h2{margin:0;font-size:20px;font-weight:700;line-height:1.25}',
'.kvp-s{margin:2px 0 14px;font-size:13px;color:#65676B}',
'.kvp-p{margin:0 0 2px;font-size:13px;color:#65676B}',
'.kvp-pv{font-size:28px;font-weight:700;line-height:1.15}',
'.kvp-pv small{font-size:14px;font-weight:500;color:#65676B}',
'.kvp-pr{margin:4px 0 14px;font-size:13px;color:#65676B}',
'.kvp-f{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 16px}',
'.kvp-f div{padding:10px;border-radius:12px;background:#F5F6F8}',
'.kvp-f b{display:block;font-size:17px;font-weight:700}',
'.kvp-f span{font-size:12px;color:#65676B;line-height:1.25}',
'.kvp-h3{margin:0 0 4px;font-size:14px;font-weight:600}',
'.kvp-tr{list-style:none;margin:0 0 14px;padding:0}',
'.kvp-tr button{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;padding:4px 6px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}',
'.kvp-tr button:hover{background:rgba(0,0,0,.05)}',
'.kvp-tr .n{width:18px;font-size:12px;color:#65676B}.kvp-tr .t{flex:1;font-size:14px}.kvp-tr .v{font-size:13px;font-weight:600}',
'.kvp-a{display:flex;flex-direction:column;gap:8px}',
'.kvp-a a,.kvp-a button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border-radius:999px;font:600 14px Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer;box-sizing:border-box}',
'.kvp-a .p{background:#111;color:#fff;border:0}',
'.kvp-a .s{background:none;color:#111;border:1px solid #D9DCE1}',
'.kvp-a .s[aria-pressed=true]{background:#F1EFE9;border-color:#F1EFE9}',
'.kvp-n{margin:12px 0 0;font-size:12px;color:#65676B;line-height:1.4}',
'.kvp-e{padding:18px 10px;font-size:13px;color:#65676B}',
'.bdg.dk .kvp{background:rgba(20,20,24,.95);color:#fff;box-shadow:0 0 0 1px #2C2D33,0 8px 28px rgba(0,0,0,.4)}',
'.bdg.dk .kvp-sw{background:#26272C}.bdg.dk .kvp-sw button{color:#A8ABB3}.bdg.dk .kvp-sw button[aria-pressed=true]{background:#3A3B41;color:#fff}',
'.bdg.dk .kvp-q{background:#1B1C20;border-color:#3A3B41;color:#fff}',
'.bdg.dk .kvp-r:hover,.bdg.dk .kvp-tr button:hover,.bdg.dk .kvp-bk:hover,.bdg.dk .kvp-x:hover{background:rgba(255,255,255,.07)}',
'.bdg.dk .kvp-t small,.bdg.dk .kvp-v small,.bdg.dk .kvp-g,.bdg.dk .kvp-s,.bdg.dk .kvp-p,.bdg.dk .kvp-pr,.bdg.dk .kvp-f span,.bdg.dk .kvp-n,.bdg.dk .kvp-bk,.bdg.dk .kvp-e,.bdg.dk .kvp-pv small,.bdg.dk .kvp-tr .n{color:#A8ABB3}',
'.bdg.dk .kvp-f div{background:#26272C}.bdg.dk .kvp-i{background:#26272C}',
'.bdg.dk .kvp-a .p{background:#fff;color:#111}.bdg.dk .kvp-a .s{color:#fff;border-color:#3A3B41}.bdg.dk .kvp-a .s[aria-pressed=true]{background:#3A3B41}',
'.kn{margin:8px 0 0;padding:8px 0 0;border-top:1px solid rgba(0,0,0,.08);font-size:12px;line-height:1.45;color:#65676B}.kn:empty{display:none}.kn b{color:#111}.kn ul{margin:4px 0 0;padding:0;list-style:none}.kn li{display:flex;justify-content:space-between;gap:8px}.kn li span:last-child{color:#111;white-space:nowrap}.kn small{display:block;margin-top:3px;font-size:11px}.bdg.dk .kn{border-color:rgba(255,255,255,.12);color:#A8ABB3}.bdg.dk .kn b,.bdg.dk .kn li span:last-child{color:#fff}',
'.kx{margin:8px 0 0;padding:8px 0 0;border-top:1px solid rgba(0,0,0,.08);font-size:12px;line-height:1.4;color:#65676B}',
'.kx svg{display:block;width:100%;height:40px;margin:4px 0}',
'.kx b{color:#111}',
'.kx-a{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}',
'.kx-a button,.kx-a a{flex:1;min-height:36px;padding:0 10px;border:1px solid #D9DCE1;border-radius:999px;background:#fff;color:#111;font:600 12.5px Inter,system-ui,sans-serif;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;white-space:nowrap}',
'.kx-a [aria-pressed=true]{background:#F1EFE9;border-color:#F1EFE9}',
'.kga{position:absolute;z-index:6;left:50%;transform:translateX(-50%);bottom:96px;width:340px;max-width:calc(100% - 24px);box-sizing:border-box;padding:12px 14px;background:#fff;color:#111;border-radius:16px;box-shadow:0 0 0 1px rgba(0,0,0,.05),0 8px 28px rgba(0,0,0,.14);font:400 13px/1.4 Inter,system-ui,sans-serif}',
'.kga[hidden]{display:none}',
'.kga.kgp{width:auto;max-width:calc(100% - 24px);padding:8px 8px 8px 16px;border-radius:999px;white-space:nowrap}.kga.kgp .kga-h{margin:0;gap:10px}.kga.kgp .kga-h b{font-size:13.5px}.kga.kgp p{display:none}.kga.kgp .kvp-x{width:32px;height:32px;font-size:20px}',
'.kgs{position:relative;padding:7px 11px 8px;border-radius:12px;background:#fff;color:#111;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 6px 18px rgba(0,0,0,.18);font:400 12px/1.3 Inter,system-ui,sans-serif;white-space:nowrap;pointer-events:none;animation:kgsIn .42s cubic-bezier(.2,1.3,.4,1) both}',
'.kgs::after{content:"";position:absolute;left:50%;bottom:-5px;width:10px;height:10px;margin-left:-5px;background:inherit;transform:rotate(45deg);box-shadow:2px 2px 2px rgba(0,0,0,.06)}',
'.kgs b{display:block;font-size:13px;font-weight:600}.kgs span{color:#65676B}.kgs em{font-style:normal;font-weight:700;color:#08766e}',
'.bdg.dk .kgs{background:rgba(24,25,30,.96);color:#fff;box-shadow:0 0 0 1px #34363D,0 6px 18px rgba(0,0,0,.5)}.bdg.dk .kgs span{color:#A8ABB3}.bdg.dk .kgs em{color:#2FD3BE}',
'.kgs.kgs-at::after{top:-5px;bottom:auto}.kgs.kgs-al::after{left:-5px;top:50%;bottom:auto;margin:-5px 0 0}.kgs.kgs-ar::after{left:auto;right:-5px;top:50%;bottom:auto;margin:-5px 0 0}',
'@keyframes kgsIn{from{opacity:0;transform:translateY(8px) scale(.7)}to{opacity:1;transform:none}}',
'@media (prefers-reduced-motion:reduce){.kgs{animation:none}}',
'@media (max-width:700px){.kgs{padding:5px 9px 6px;font-size:11px;border-radius:10px}.kgs b{font-size:12px}}',
'.kga-lg{display:flex;gap:12px;margin:8px 0 0;font-size:12px;color:#65676B}.kga-lg span{display:flex;align-items:center;gap:5px}.kga-lg i{width:12px;height:12px;border-radius:50%;background:#08766e;border:1.5px solid #08766e}.bdg.dk .kga-lg{color:#A8ABB3}.bdg.dk .kga-lg i{background:#2FD3BE;border-color:#2FD3BE}',
'.kga-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 6px}',
'.kga-h b{font-size:14px}',
'.kga ol{margin:0;padding:0;list-style:none}',
'.kga li{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-top:1px solid #F0F1F3}',
'.kga li:first-child{border-top:0}',
'.kga li span{color:#65676B}',
'.kga p{margin:6px 0 0;font-size:12px;color:#65676B}',
'.bdg.dk .kga{background:rgba(20,20,24,.95);color:#fff;box-shadow:0 0 0 1px #2C2D33,0 8px 28px rgba(0,0,0,.4)}.bdg.dk .kga li{border-color:#2C2D33}.bdg.dk .kga li span,.bdg.dk .kga p{color:#A8ABB3}',
'.bdg-c.kgo[aria-pressed=true]{background:#111!important;color:#fff!important}',
'.bdg.dk .bdg-c.kgo[aria-pressed=true]{background:#fff!important;color:#111!important}',
'@media (min-width:701px){.bdg.kvo .bdg-tb{left:calc(50% + 166px);max-width:calc(100% - 356px)}}',
'@media (max-width:700px){/* dien thoai: khung tu duoi len */',
'.kvp{top:auto;left:0;right:0;bottom:var(--bdbh,0px);width:auto;max-height:64%;border-radius:18px 18px 0 0;box-shadow:0 -8px 28px rgba(0,0,0,.16)}',
'.kvp-h{padding-top:14px}',
'.kvp-pv{font-size:24px}',
'.kga{bottom:calc(var(--bdbh,0px) + 120px)}}',
'@media (prefers-reduced-motion:reduce){.kvp,.kga{transition:none}}'
].join('\n');document.head.appendChild(css);
/* ---------- du lieu ---------- */
var RGU={q:'./assets/data/quan-cu.json',p:'./assets/data/phuong-moi.json'},RD={},SEG=null,KHU=null,WL=null,AREA={q:null,p:null};
function getJ(u){return fetch(u,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw r.status;return r.json()})}
function loadSeg(){if(SEG)return Promise.resolve(SEG);return getJ('./assets/data/doan.json').then(function(a){SEG=a.filter(function(s){return s.c&&s.c.length>1}).map(function(s){return {r:s.r,d:s.d,v:+s.v,k:s.k,c:s.c,m:s.c[Math.floor(s.c.length/2)]}});return SEG})}
function loadKhu(){if(KHU)return Promise.resolve(KHU);return getJ('./assets/data/khu.json').then(function(o){KHU=o||{};return KHU}).catch(function(){KHU={};return KHU})}
function loadWl(){if(WL||!ME)return Promise.resolve(WL);return getJ('/api/theo-doi-kv').then(function(o){WL={};(o.list||[]).forEach(function(x){WL[x.k+'|'+x.v]=1});if(!o.me){ME=false}return WL}).catch(function(){return null})}
function build(k){if(AREA[k])return Promise.resolve(AREA[k]);
 var need=[loadSeg(),getJ(RGU[k]).then(function(d){RD[k]=d;return d})];if(k==='p')need.push(build('q'));
 return Promise.all(need).then(function(){var d=RD[k],A=[];
  d.a.features.forEach(function(f,i){var p=f.properties||{};var o={k:k,i:i,n:p.n||'',q:p.q||'',g:f.geometry,b:bbox(f.geometry),v:[],rd:{}};A.push(o)});
  SEG.forEach(function(s){for(var j=0;j<A.length;j++){var a=A[j],m=s.m;if(m[0]<a.b[0]||m[0]>a.b[2]||m[1]<a.b[1]||m[1]>a.b[3])continue;if(inG(m,a.g)){a.v.push(s.v);(a.rd[s.r]=a.rd[s.r]||{r:s.r,d:s.d,k:s.k,v:[],c:[]}).v.push(s.v);a.rd[s.r].c.push(s.c);break}}});
  A.forEach(function(a){a.med=med(a.v);a.p1=qt(a.v,.25);a.p3=qt(a.v,.75);a.top=Object.keys(a.rd).map(function(r){var x=a.rd[r];x.m=med(x.v);return x}).sort(function(x,y){return y.m-x.m}).slice(0,5)});
  if(k==='p'){var lb=d.l&&d.l.features||[];A.forEach(function(a){var c=lb[a.i]&&lb[a.i].geometry?lb[a.i].geometry.coordinates:[(a.b[0]+a.b[2])/2,(a.b[1]+a.b[3])/2];a.c=c;var Q=AREA.q||[];for(var j=0;j<Q.length;j++){if(inG(c,Q[j].g)){a.dq=Q[j].q||Q[j].n;break}}})}
  else A.forEach(function(a){a.c=[(a.b[0]+a.b[2])/2,(a.b[1]+a.b[3])/2]});
  AREA[k]=A;return A})}
var PRI=['Quận 1','Quận 3','Phú Nhuận','Quận 10','Bình Thạnh','Tân Bình','Quận 5','Quận 4','Quận 7','Quận 11','Quận 6','Quận 8','Tân Phú','Gò Vấp','Quận 2','Thủ Đức','Quận 12','Bình Tân','Bình Chánh','Quận 9','Nhà Bè','Hóc Môn','Củ Chi','Cần Giờ'];
function pri(d){var i=PRI.indexOf(d);return i<0?99:i}

var P=document.createElement('aside');P.className='kvp';P.id='kvp';P.hidden=true;P.setAttribute('aria-label','Chọn ranh giới');
P.innerHTML='<div class="kvp-h"><div class="kvp-sw" role="group" aria-label="Xem ranh giới theo"><button type="button" data-m="q" aria-pressed="true">Quận cũ</button><button type="button" data-m="p" aria-pressed="false">Phường mới</button><button type="button" data-m="m" aria-pressed="false">Metro</button></div><button type="button" class="kvp-x kvp-cl" aria-label="Thu gọn khung" title="Thu gọn"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button></div><input class="kvp-q" type="search" placeholder="Tìm quận, phường…" aria-label="Tìm quận, phường"><div class="kvp-s2" aria-live="polite"></div><div class="kvp-b" tabindex="-1"></div>';
sec.appendChild(P);
var PB=P.querySelector('.kvp-b'),PQ=P.querySelector('.kvp-q'),PS=P.querySelector('.kvp-s2'),MODE='q',SEL={q:{},p:{},m:{}};
try{['q','p','m'].forEach(function(k){var v=JSON.parse(ls('koh_bdg_k'+k)||'[]');if(Array.isArray(v))v.forEach(function(n){SEL[k][n]=1})})}catch(e){}
function chip(k){return document.querySelector('#bdgch [data-r="'+k+'"]')}
function rgOn(){var a=chip('q'),b=chip('p');return a&&a.getAttribute('aria-pressed')==='true'?'q':b&&b.getAttribute('aria-pressed')==='true'?'p':''}
function rgSet(k){var cur=rgOn();if(cur===k)return;if(k){var c=chip(k);if(c)c.click()}else if(cur){var d=chip(cur);if(d)d.click()}}
function swUi(){[].forEach.call(P.querySelectorAll('.kvp-sw button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-m')===MODE?'true':'false')})}
function names(k){return Object.keys(SEL[k])}
function save(k){ls('koh_bdg_k'+k,JSON.stringify(names(k)))}
function show(){P.hidden=false;sec.classList.add('kvo');ls('koh_bdg_kvc','0')}
function collapse(){P.hidden=true;sec.classList.remove('kvo');ls('koh_bdg_kvc','1')}
function mtChip(){return document.querySelector('#bdgch [data-m]')}
function mtIsOn(){var c=mtChip();return !!c&&c.getAttribute('aria-pressed')==='true'}
function open(k){MODE=k;swUi();show();if(k==='m'){if(!mtIsOn()){var c=mtChip();if(c)c.click()}setTimeout(mtApply,0)}else rgSet(k);render();flt()}
P.querySelector('.kvp-x').onclick=function(){collapse()};
[].forEach.call(P.querySelectorAll('.kvp-sw button'),function(b){b.onclick=function(){var m=b.getAttribute('data-m');if(MODE===m)return;open(m);setUrl()}});
PQ.oninput=function(){render()};
/* loc ranh gioi tren ban do: khong tich gi = hien tat ca */
function flt(){['q','p'].forEach(function(k){var n=names(k),f=n.length?['in',['get','n'],['literal',n]]:null,ft=n.length?['in',['get','n'],['literal',k==='p'?n.map(wn):n]]:null;
 ['f','b','l'].forEach(function(s){var id='rg-'+k+'-'+s;if(map.getLayer(id))try{map.setFilter(id,f)}catch(e){}});
 if(map.getLayer('rg-'+k+'-t'))try{map.setFilter('rg-'+k+'-t',ft)}catch(e){}})}
var FT=0;map.on('sourcedata',function(e){if(e&&e.sourceId&&String(e.sourceId).indexOf('rg')===0){clearTimeout(FT);FT=setTimeout(flt,30)}});
function fitSel(k){var n=names(k);if(!n.length||!AREA[k])return;var b=[180,90,-180,-90];AREA[k].forEach(function(a){if(!SEL[k][a.n])return;b=[Math.min(b[0],a.b[0]),Math.min(b[1],a.b[1]),Math.max(b[2],a.b[2]),Math.max(b[3],a.b[3])]});if(b[0]>b[2])return;map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:pad(),maxZoom:k==='p'?15:13.5,duration:rm?0:700})}
function lab(a){return a.k==='p'?wn(a.n):(a.q||a.n)}
function row(a,i){var ph=KHU&&KHU[a.k]&&KHU[a.k][lab(a)],im=ph&&ph.i?'<img loading="lazy" decoding="async" src="'+esc(ph.i)+'" alt="">':'',on=!!SEL[a.k][a.n];
 return '<button type="button" class="kvp-r" role="checkbox" aria-checked="'+on+'" data-i="'+i+'"><span class="kvp-c" aria-hidden="true"></span><span class="kvp-i">'+im+'</span><span class="kvp-t"><b>'+esc(lab(a))+'</b></span></button>'}
function fold(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase()}function ktk(q){var o=[];fold(q).replace(/[^a-z0-9]+/g,' ').trim().split(' ').forEach(function(t,i,A){if(!t)return;var m=t.match(/^([qp])([0-9]+)$/);if(m){o.push(m[1]==='q'?'quan':'phuong',m[2]);return}if((t==='q'||t==='p')&&/^[0-9]+$/.test(A[i+1]||'')){o.push(t==='q'?'quan':'phuong');return}o.push(t)});return o}function kmt(t,q){var Q=ktk(q);if(!Q.length)return true;var W=fold(t).replace(/[^a-z0-9]+/g,' ').trim().split(' ');return Q.every(function(x){return W.some(function(w){return /^[0-9]+$/.test(x)?w===x:w.indexOf(x)===0})})}window.__bdgKmt=kmt;
function stat(){if(MODE==='m'){var nm=names('m').filter(function(x){return x!=='0'}).length;PS.innerHTML=SEL.m['0']?'<span>Đang ẩn tất cả tuyến metro. Tích để hiện lại.</span><button type="button" class="kvp-clr">Hiện 1, 2, 6</button>':nm?'<span>Đang hiện '+nm+' tuyến đã chọn</span><button type="button" class="kvp-clr">Bỏ chọn</button>':'<span>Đang hiện tuyến 1, 2 và 6. Bỏ tích để ẩn bớt, tích thêm để hiện tuyến khác.</span>';return}var k=MODE,n=names(k).length,A=AREA[k],w=k==='p'?'phường':'quận';var tot=A?A.length:0,ca='<button type="button" class="kvp-clr kvp-sall">Chọn tất cả</button>'+('<button type="button" class="kvp-clr kvp-ctr">Vùng trung tâm</button>'),ba='<button type="button" class="kvp-clr">Bỏ tất cả</button>';PS.innerHTML=!n?'<span>Chưa chọn '+w+' nào. Tích để hiện '+w+' đó trên bản đồ.</span>'+(tot?'<span class="kvp-bb">'+ca+'</span>':''):n>=tot?'<span>Đang hiện tất cả '+n+' '+w+'</span><span class="kvp-bb">'+('<button type="button" class="kvp-clr kvp-ctr">Vùng trung tâm</button>')+ba+'</span>':'<span>Đã chọn '+n+' '+w+'</span><span class="kvp-bb">'+ca.replace('Chọn tất cả','Chọn hết').replace('Vùng trung tâm','Trung tâm')+ba.replace('Bỏ tất cả','Bỏ hết')+'</span>'}
function render(){if(MODE==='m'){renderM();return}PB.innerHTML='<p class="kvp-e">Đang tải khu vực…</p>';var k=MODE;
 Promise.all([build(k),loadKhu()]).then(function(A){if(MODE!==k)return;A=A[0];var q=fold(PQ.value.trim()),h='';
  var L=A.map(function(a,i){return [a,i]}).filter(function(x){return !q||kmt(x[0].n+' '+(x[0].q||'')+' '+(x[0].dq||''),q)});
  stat();
  if(!L.length){PB.innerHTML='<p class="kvp-e">Không thấy khu vực nào khớp. Thử gõ tên khác.</p>';return}
  if(k==='q'){L.sort(function(x,y){return pri(x[0].q||x[0].n)-pri(y[0].q||y[0].n)});h=L.map(function(x){return row(x[0],x[1])}).join('')}
  else{var G={};L.forEach(function(x){var g=x[0].dq||'Khác';(G[g]=G[g]||[]).push(x)});Object.keys(G).sort(function(a,b){return pri(a)-pri(b)||a.localeCompare(b,'vi')}).forEach(function(g){var all=G[g].every(function(x){return SEL.p[x[0].n]});h+='<button type="button" class="kvp-g" data-g="'+esc(g)+'" aria-pressed="'+all+'">'+esc(g==='Khác'?'Khu vực khác':g+' cũ')+'<span>'+(all?'Bỏ cả nhóm':'Chọn cả nhóm')+'</span></button>'+G[g].sort(function(x,y){return lab(x[0]).localeCompare(lab(y[0]),'vi')}).map(function(x){return row(x[0],x[1])}).join('')})}
  PB.innerHTML=h}).catch(function(){PB.innerHTML='<p class="kvp-e">Chưa tải được khu vực. Anh chị thử lại sau nhé.</p>'})}
function changed(k){if(k!=='m'&&rgOn()!==k)rgSet(k);save(k);flt();setUrl();stat();fitSel(k)}window.__bdgKvAdd=function(k,n){if(!SEL[k]||!n||SEL[k][n])return false;SEL[k][n]=1;if(k!=='m'&&rgOn()!==k)rgSet(k);save(k);flt();setUrl();stat();if(!P.hidden&&MODE===k)render();return true};
PS.onclick=function(e){if(MODE==='q'&&e.target.closest&&e.target.closest('.kvp-ctr')){var CQ=['Quận 1','Quận 3','Quận 5','Quận 10','Phú Nhuận','Bình Thạnh','Tân Bình'];SEL.q={};(AREA.q||[]).forEach(function(a){if(CQ.indexOf(a.q||a.n)>=0)SEL.q[a.n]=1});changed('q');render();return}if(MODE==='p'&&e.target.closest&&e.target.closest('.kvp-ctr')){var CT=['Quận 1','Quận 3','Quận 5','Quận 10','Phú Nhuận','Bình Thạnh','Tân Bình'];SEL.p={};(AREA.p||[]).forEach(function(a){if(CT.indexOf(a.dq)>=0&&String(a.n).indexOf('Bình Quới')<0)SEL.p[a.n]=1});changed('p');render();return}if(MODE!=='m'&&e.target.closest&&e.target.closest('.kvp-sall')){(AREA[MODE]||[]).forEach(function(a){SEL[MODE][a.n]=1});changed(MODE);render();return}if(e.target.closest&&e.target.closest('.kvp-clr')){SEL[MODE]={};if(MODE==='m'){save('m');mtApply();renderM()}else{changed(MODE);render()}}};
PB.onclick=function(e){var b=e.target.closest&&e.target.closest('.kvp-r');var k=MODE;
 if(b&&k==='m'){var t=b.getAttribute('data-t');if(!names('m').length&&/^[126]$/.test(t)){SEL.m['1']=1;SEL.m['2']=1;SEL.m['6']=1}delete SEL.m['0'];if(SEL.m[t])delete SEL.m[t];else SEL.m[t]=1;if(!names('m').length)SEL.m['0']=1;save('m');if(!mtIsOn()){var c=mtChip();if(c)c.click()}mtApply(true);renderM();return}
 if(b){var a=AREA[k]&&AREA[k][+b.getAttribute('data-i')];if(!a)return;if(SEL[k][a.n])delete SEL[k][a.n];else SEL[k][a.n]=1;b.setAttribute('aria-checked',SEL[k][a.n]?'true':'false');changed(k);if(k==='p')render();return}
 var g=e.target.closest&&e.target.closest('.kvp-g');if(g&&AREA.p){var gn=g.getAttribute('data-g'),grp=AREA.p.filter(function(a){return (a.dq||'Khác')===gn}),all=grp.every(function(a){return SEL.p[a.n]});grp.forEach(function(a){if(all)delete SEL.p[a.n];else SEL.p[a.n]=1});changed('p');render()}};
/* link rieng: ?quan=Quận 1,Quận 3 / ?phuong=Bàn Cờ,Tân Định */
function setUrl(){try{var u=new URL(location.href);u.searchParams.delete('quan');u.searchParams.delete('phuong');var k=rgOn()||'',n=k?names(k):[];if(n.length)u.searchParams.set(k==='p'?'phuong':'quan',n.map(function(x){return k==='p'?wn(x):x}).join(','));history.replaceState(history.state,'',u.pathname+(u.search||'')+u.hash)}catch(e){}}
/* nut theo doi (dung cho popup doan duong) */
function follow(b){if(!ME){location.href=LOGIN;return}var on=b.getAttribute('aria-pressed')!=='true',k=b.getAttribute('data-k'),v=b.getAttribute('data-v');b.disabled=true;
 fetch('/api/theo-doi-kv',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({k:k,v:v,on:on})}).then(function(r){return r.json().then(function(j){return [r.status,j]})}).then(function(x){b.disabled=false;var j=x[1]||{};
  if(x[0]===401){location.href=LOGIN;return}
  if(!j.ok){b.textContent=j.msg||'Chưa theo dõi được. Thử lại sau nhé.';return}
  WL=WL||{};if(j.on)WL[k+'|'+v]=1;else delete WL[k+'|'+v];b.setAttribute('aria-pressed',j.on?'true':'false');b.textContent=(j.on?'Đang theo dõi ':'Theo dõi ')+b.getAttribute('data-n')}).catch(function(){b.disabled=false;b.textContent='Chưa theo dõi được. Thử lại sau nhé.'})}
/* cham mot vung tren ban do: mo khung, giu khung chi tiet cu (Xem nha ban o ...) */
window.__bdgKhu=function(k,p,ll){if(GA.on){drop([ll.lng,ll.lat]);return true}if(!P.hidden&&MODE!==k){MODE=k;swUi();render()}return false};

var MTL=[['1','Tuyến 1','Bến Thành – Suối Tiên · đang chạy','#08766e'],['2','Tuyến 2','Thủ Thiêm – Tham Lương · đang xây','#325fb0'],['6','Tuyến 6','Bà Quẹo – Phú Hữu · chuẩn bị xây','#c2571a'],['q','Tuyến quy hoạch khác','Chưa xây, vẽ gần đúng','#8b6fd1']];
function mtlQ(){if(MTL.qd)return;var Q=window.__bdgMtq?window.__bdgMtq():null;if(!Q||!Q.length)return;MTL.qd=1;MTL.pop();Q.forEach(function(q){MTL.push(['q:'+q[0],q[1],'Quy hoạch, chưa xây, vẽ gần đúng','#8b6fd1'])});if(SEL.m.q){delete SEL.m.q;Q.forEach(function(q){SEL.m['q:'+q[0]]=1});save('m')}}
function renderM(){mtlQ();stat();var mq0=PQ.value.trim(),ML=MTL.filter(function(x){return !mq0||kmt(x[1]+' '+x[2],mq0)});PB.innerHTML=(ML.length?'':'<p class="kvp-e">Không thấy tuyến nào khớp. Thử gõ tên khác.</p>')+ML.map(function(x){var on=!!SEL.m[x[0]]||(!names('m').length&&/^[126]$/.test(x[0]));return '<button type="button" class="kvp-r" role="checkbox" aria-checked="'+on+'" data-t="'+x[0]+'"><span class="kvp-c" aria-hidden="true"></span><span class="kvp-ml" style="background:'+x[3]+'"></span><span class="kvp-t"><b>'+esc(x[1])+'</b><small>'+esc(x[2])+'</small></span></button>'}).join('')+'<p class="kvp-n">Ngoài tuyến 1 và tuyến 2, đường tuyến và vị trí ga chỉ gần đúng.</p>'}
var MTPK=null;function mtPk(){if(!MTPK)MTPK=document.querySelector('#bdgch select[aria-label^="Chọn tuyến metro"]');return MTPK}
function mtVis(ids,on){ids.forEach(function(id){if(map.getLayer(id))try{map.setLayoutProperty(id,'visibility',on?'visible':'none')}catch(e){}})}
function mtApply(fly){var T=names('m'),pk=mtPk();if(pk)pk.style.display='none';if(!mtIsOn())return;
 if(!T.length&&pk&&pk.value!=='active'){pk.value='active';if(pk.onchange)pk.onchange()}var DF=!T.length;
 mtlQ();var l1=DF||!!SEL.m['1'],l2=DF||!!SEL.m['2'],l6=DF||!!SEL.m['6'],QC=names('m').filter(function(n){return n.indexOf('q:')===0}).map(function(n){return n.slice(2)}),lq=QC.length>0||!!SEL.m.q;
 mtVis(['mt-l1','mt-st','mt-t'],l1);mtVis(['mt-l2','mt-s2','mt-t2','mt-l2e','mt-s2e','mt-t2e'],l2);mtVis(['mt-l6','mt-s6','mt-t6'],l6);mtVis(['mt-q','mt-qt','mt-qh','mt-qs','mt-qst'],lq);if(QC.length){['mt-q','mt-qt','mt-qh'].forEach(function(id){if(map.getLayer(id))try{map.setFilter(id,['in',['get','c'],['literal',QC]])}catch(e){}});var sf=['any'].concat(QC.map(function(c){return ['in',c,['get','c']]}));['mt-qs','mt-qst'].forEach(function(id){if(map.getLayer(id))try{map.setFilter(id,sf)}catch(e){}})}mtVis(['mt-c','mt-hit'],l1||l2||l6);
 var ts=[];if(l1)ts.push(1);if(l2)ts.push(2);if(l6)ts.push(6);['mt-c','mt-hit','mt-glow'].forEach(function(id){if(map.getLayer(id))try{map.setFilter(id,ts.length?['in',['get','t'],['literal',ts]]:null)}catch(e){}});
 if(map.getLayer('mt-glow')&&sec.classList.contains('dk'))mtVis(['mt-glow'],ts.length>0);
 if(fly){var MQ=window.__bdgMtq?window.__bdgMtq():[],MQC=function(s){if(!QC.length)return true;return MQ.some(function(q){return QC.indexOf(q[0])>=0&&q[3].some(function(p){return Math.abs(p[0]-s[1])<1e-6&&Math.abs(p[1]-s[2])<1e-6})})};var G=window.__bdgGa?window.__bdgGa():[],gi={0:'1',1:'2',2:'2',3:'6',4:'q'},b=[180,90,-180,-90];G.forEach(function(g,i){if(i===4){if(!lq)return}else if(!SEL.m[gi[i]])return;(g[0]||[]).forEach(function(s){if(i===4&&!MQC(s))return;b=[Math.min(b[0],s[1]),Math.min(b[1],s[2]),Math.max(b[2],s[1]),Math.max(b[3],s[2])]})});if(b[0]<b[2])map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:pad(),maxZoom:13,duration:rm?0:600})}}
var MTF=0;map.on('sourcedata',function(e){if(e&&(e.sourceId==='mt'||e.sourceId==='mts')&&names('m').length){clearTimeout(MTF);MTF=setTimeout(function(){mtApply()},40)}});
setTimeout(function(){var pk=mtPk();if(pk)pk.style.display='none'},0);
(function(){var c=mtChip();if(c)c.addEventListener('click',function(){setTimeout(function(){if(mtIsOn()){MODE='m';swUi();show();renderM();mtApply()}else if(MODE==='m'&&!P.hidden){P.hidden=true;sec.classList.remove('kvo')}rail()},0)})})();
/* bam chip Quan cu / Phuong moi: mo khung theo kieu do */
[].forEach.call(document.querySelectorAll('#bdgch [data-r]'),function(c){c.addEventListener('click',function(){setTimeout(function(){var k=rgOn();if(k){if(P.hidden||MODE!==k){MODE=k;swUi();show();render()}flt()}else if(!P.hidden){P.hidden=true;sec.classList.remove('kvo')}setUrl();rail()},0)})});
/* ---------- do toi ga metro ---------- */
var GA=window.__bdgGA={on:false,pt:null},GC=document.createElement('div');GC.className='kga';GC.hidden=true;GC.setAttribute('role','status');sec.appendChild(GC);
var gb=document.createElement('button');gb.setAttribute('aria-label','Đo tới ga Metro');gb.type='button';gb.className='bdg-c kgo';gb.setAttribute('aria-pressed','false');gb.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/></svg>Đo tới ga Metro';
var ch=document.getElementById('bdgch');if(ch)ch.appendChild(gb);
gb.onclick=function(){GA.on=!GA.on;gb.setAttribute('aria-pressed',GA.on?'true':'false');if(GA.on){GC.hidden=false;GC.innerHTML='<div class="kga-h"><b>Chạm một điểm trên bản đồ</b><button type="button" class="kvp-x kga-cl" data-gc aria-label="Thu gọn" title="Thu gọn">'+CHD+'</button></div><p>Em sẽ tô 3 vòng 300 m, 500 m, 1 km và tìm ga metro gần nhất.</p>'}else gOff()};
GC.onclick=function(e){if(e.target.closest&&e.target.closest('[data-gx]')){GA.on=false;gb.setAttribute('aria-pressed','false');gOff()}};
var GR=[[300,.07,'300 m'],[500,.13,'500 m'],[1000,.2,'1 km']],GAF=0,GT0=0,GLT=0;
function gStop(){if(GAF)cancelAnimationFrame(GAF);GAF=0}
function gOff(){GC.hidden=true;GA.pt=null;gStop();['kga-f','kga-c','kga-w','kga-p','kga-t','kga-l','kga-k'].forEach(function(id){if(map.getLayer(id))map.setLayoutProperty(id,'visibility','none')});gMk();gRest()}
function circ(c,m){var pts=[],R=6371000,la=c[1]*Math.PI/180;for(var i=0;i<=64;i++){var t=i/64*2*Math.PI;pts.push([c[0]+m/(R*Math.cos(la))*180/Math.PI*Math.cos(t),c[1]+m/R*180/Math.PI*Math.sin(t)])}return pts}
function ring(c,m){return {type:'FeatureCollection',features:[{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:circ(c,m)}}]}}
/* nhip dap nhu livestream: mot song lan tu tam ra 1 km, cac vung tho nhe */
function gTick(t){GAF=requestAnimationFrame(gTick);if(!GA.pt||t-GLT<33)return;GLT=t;var u=((t-GT0)%2400)/2400,b=.85+.15*Math.sin((t-GT0)/2400*2*Math.PI);
 try{map.getSource('kga-w').setData(ring(GA.pt,40+960*u));map.setPaintProperty('kga-w','line-opacity',.9*(1-u));map.setPaintProperty('kga-f','fill-opacity',['*',['get','o'],b])}catch(e){gStop()}}
function drop(c){GA.pt=c;var fs=GR.map(function(r,i){var o=circ(c,r[0]),g=i?{type:'Polygon',coordinates:[o,circ(c,GR[i-1][0]).reverse()]}:{type:'Polygon',coordinates:[o]};return {type:'Feature',properties:{o:r[1]},geometry:g}}),
 fc={type:'FeatureCollection',features:fs},ln={type:'FeatureCollection',features:GR.map(function(r){return {type:'Feature',properties:{},geometry:{type:'LineString',coordinates:circ(c,r[0])}}})},pt={type:'FeatureCollection',features:[{type:'Feature',properties:{},geometry:{type:'Point',coordinates:c}}]};
 var dk=sec.classList.contains('dk'),col=dk?'#2FD3BE':'#08766e';
 if(map.getSource('kga-f')){map.getSource('kga-f').setData(fc);map.getSource('kga-c').setData(ln);map.getSource('kga-w').setData(ring(c,40));map.getSource('kga-p').setData(pt)}else{map.addSource('kga-f',{type:'geojson',data:fc});map.addSource('kga-c',{type:'geojson',data:ln});map.addSource('kga-w',{type:'geojson',data:ring(c,40)});map.addSource('kga-p',{type:'geojson',data:pt});
  map.addLayer({id:'kga-f',type:'fill',source:'kga-f',paint:{'fill-color':col,'fill-opacity':['get','o']}});
  map.addLayer({id:'kga-c',type:'line',source:'kga-c',paint:{'line-color':col,'line-width':2,'line-opacity':.9}});
  map.addLayer({id:'kga-w',type:'line',source:'kga-w',paint:{'line-color':col,'line-width':3,'line-blur':1.5,'line-opacity':0}});
  map.addLayer({id:'kga-p',type:'circle',source:'kga-p',paint:{'circle-radius':7,'circle-color':'#7A1B22','circle-stroke-color':'#fff','circle-stroke-width':2.5}})}
 try{map.setPaintProperty('kga-f','fill-color',col);map.setPaintProperty('kga-c','line-color',col);map.setPaintProperty('kga-w','line-color',col)}catch(e){}
 ['kga-f','kga-c','kga-w','kga-p'].forEach(function(id){map.setLayoutProperty(id,'visibility','visible')});
 gStop();if(!rm){GT0=performance.now();GAF=requestAnimationFrame(gTick)}
 
 
 var G=window.__bdgGa?window.__bdgGa():[],MQ=window.__bdgMtq?window.__bdgMtq():[],GK=['1','2','2','6','q'],GS=['đang chạy','đang xây','nối dài','chuẩn bị xây','quy hoạch'],all=[];
 G.forEach(function(g,gi){var k0=GK[gi]||'q';(g[0]||[]).forEach(function(s){if(!s||s.length<3)return;var ln=[];
  if(k0==='q'){(MQ||[]).forEach(function(q){if((q[3]||[]).some(function(p){return Math.abs(p[0]-s[1])<1e-6&&Math.abs(p[1]-s[2])<1e-6}))ln.push({k:'q:'+q[0],n:gLn(q[1],q[0]),s:'quy hoạch'})});if(!ln.length){var mm=String(s[0]).match(/\((tuyến[^)]*)\)/i);ln.push({k:'q',n:mm?mm[1].toLowerCase():'tuyến quy hoạch',s:'quy hoạch'})}}
  else ln.push({k:k0,n:'tuyến '+k0,s:GS[gi]||''});
  all.push({n:String(s[0]).replace(/\s*\([^)]*\)\s*$/,''),ln:ln,m:km(c,[s[1],s[2]]),ll:[s[1],s[2]]})})});
 all.sort(function(a,b){return a.m-b.m});var mg=[];all.forEach(function(s){var f=null;for(var j=0;j<mg.length;j++){var o=mg[j];if(km(o.ll,s.ll)<180||(fold(o.n)===fold(s.n)&&km(o.ll,s.ll)<600)){f=o;break}}if(!f){mg.push({n:s.n,ln:s.ln.slice(),m:s.m,ll:s.ll});return}s.ln.forEach(function(x){if(!f.ln.some(function(y){return y.k===x.k||y.n===x.n}))f.ln.push(x)})});all=mg;var NT=['BD1','TDM','4'];(MQ||[]).forEach(function(q){if(NT.indexOf(q[0])<0)return;var co=q[3]||[];if(co.length<2)return;if(all.some(function(s){return s.m<=1200&&s.ln.some(function(x){return x.k==='q:'+q[0]})}))return;var cx=111320*Math.cos(c[1]*Math.PI/180),cy=110574,bd=1e9,bp=null;for(var i=0;i<co.length-1;i++){var ax=(co[i][0]-c[0])*cx,ay=(co[i][1]-c[1])*cy,bx=(co[i+1][0]-c[0])*cx,by=(co[i+1][1]-c[1])*cy,dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy,t=L2?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/L2)):0,px=ax+t*dx,py=ay+t*dy,d=Math.sqrt(px*px+py*py);if(d<bd){bd=d;bp=[c[0]+px/cx,c[1]+py/cy]}}if(bd<=1200)all.push({n:'Chưa công bố vị trí ga',ln:[{k:'q:'+q[0],n:gLn(q[1],q[0]),s:'quy hoạch'}],m:bd,ll:bp,nt:1})});all.sort(function(a,b){return a.m-b.m});
 var in5=all.filter(function(s){return s.m<=500}).length,in1=all.filter(function(s){return s.m<=1000}).length;
 var near=all.filter(function(s){return s.m<=1200});if(!near.length&&all.length)near=all.slice(0,1);
 GC.hidden=true;GC.classList.add('kgp');GC.innerHTML='<div class="kga-h"><b>'+(in1?(in5?'Có ga trong vòng 500 m':'Có ga trong vòng 1 km'):'Không có ga trong vòng 1 km')+'</b><button type="button" class="kvp-x kga-cl" data-gc aria-label="Thu gọn" title="Thu gọn">'+CHD+'</button></div><p>Đường chim bay, chỉ để tham khảo. Ngoài tuyến 1 và tuyến 2, vị trí ga gần đúng.</p>';
 gMk();gLbl(c);gLines(near);gFit(c,near);var dn=0,go=function(){if(dn)return;dn=1;if(GA.pt===c)gSta(c,near)};map.once('moveend',go);setTimeout(go,rm?40:700)}

var MTIDS=['mt-l1','mt-st','mt-t','mt-l2','mt-s2','mt-t2','mt-l2e','mt-s2e','mt-t2e','mt-l6','mt-s6','mt-t6','mt-q','mt-qt','mt-qh','mt-qs','mt-qst','mt-c','mt-hit','mt-glow'],GLS=null;
function gLn(lb,cd){var NM={BD1:'Bình Dương – Suối Tiên',TDM:'Thủ Dầu Một – Tao Đàn','Cần Giờ':'Bến Thành – Cần Giờ'};if(NM[cd])return 'tuyến '+NM[cd];var m=String(lb||'').match(/tuyến\s*[0-9A-Za-zĐđ]+/i);return m?'t'+m[0].slice(1):'tuyến '+cd}
function gRest(){if(!GLS)return;var S=GLS;GLS=null;Object.keys(S).forEach(function(id){if(map.getLayer(id))try{map.setLayoutProperty(id,'visibility',S[id][0]);map.setFilter(id,S[id][1]||null)}catch(e){}})}
function gLines(L){gRest();var K={};(L||[]).forEach(function(s){(s.ln||[]).forEach(function(x){K[x.k]=1})});var ks=Object.keys(K);if(!ks.length)return;GLS={};
 MTIDS.forEach(function(id){if(map.getLayer(id))GLS[id]=[map.getLayoutProperty(id,'visibility')||'visible',map.getFilter(id)]});
 var vis=function(ids,on){ids.forEach(function(id){if(map.getLayer(id))try{map.setLayoutProperty(id,'visibility',on?'visible':'none')}catch(e){}})};
 var f2=function(id,f){if(!map.getLayer(id))return;var b=GLS[id]&&GLS[id][1];try{map.setFilter(id,b?['all',b,f]:f)}catch(e){try{map.setFilter(id,f)}catch(e2){}}};
 var l1=!!K['1'],l2=!!K['2'],l6=!!K['6'],QC=ks.filter(function(k){return k.indexOf('q:')===0}).map(function(k){return k.slice(2)}),lq=QC.length>0||!!K.q;
 vis(['mt-l1','mt-st','mt-t'],l1);vis(['mt-l2','mt-s2','mt-t2','mt-l2e','mt-s2e','mt-t2e'],l2);vis(['mt-l6','mt-s6','mt-t6'],l6);vis(['mt-q','mt-qt','mt-qh','mt-qs','mt-qst'],lq);
 if(QC.length&&!K.q){['mt-q','mt-qt','mt-qh'].forEach(function(id){f2(id,['in',['get','c'],['literal',QC]])});var sf=['any'].concat(QC.map(function(cc){return ['in',cc,['get','c']]}));['mt-qs','mt-qst'].forEach(function(id){f2(id,sf)})}
 var ts=[];if(l1)ts.push(1);if(l2)ts.push(2);if(l6)ts.push(6);vis(['mt-c','mt-hit'],ts.length>0);if(ts.length)['mt-c','mt-hit','mt-glow'].forEach(function(id){f2(id,['in',['get','t'],['literal',ts]])});else vis(['mt-glow'],false)}

var GMK=[];function gMk(){GMK.forEach(function(m){m.remove()});GMK=[]}
function gLbl(c){var R=6371000,dk=sec.classList.contains('dk'),fc={type:'FeatureCollection',features:GR.map(function(r){return {type:'Feature',properties:{t:r[2]},geometry:{type:'Point',coordinates:[c[0],c[1]+r[0]/R*180/Math.PI]}}})};
 if(map.getSource('kga-t'))map.getSource('kga-t').setData(fc);else{map.addSource('kga-t',{type:'geojson',data:fc});map.addLayer({id:'kga-t',type:'symbol',source:'kga-t',layout:{'text-field':['get','t'],'text-font':['Noto Sans Bold'],'text-size':12.5,'text-allow-overlap':true,'text-ignore-placement':true}})}
 try{map.setPaintProperty('kga-t','text-color',dk?'#2FD3BE':'#08766e');map.setPaintProperty('kga-t','text-halo-color',dk?'#0e0f12':'#ffffff');map.setPaintProperty('kga-t','text-halo-width',3);map.setLayoutProperty('kga-t','visibility','visible')}catch(e){}}
function gSta(c,L){gMk();var dk=sec.classList.contains('dk'),fc={type:'FeatureCollection',features:L.map(function(s){return {type:'Feature',properties:{},geometry:{type:'LineString',coordinates:[c,s.ll]}}})};
 if(map.getSource('kga-l'))map.getSource('kga-l').setData(fc);else{map.addSource('kga-l',{type:'geojson',data:fc});map.addLayer({id:'kga-l',type:'line',source:'kga-l',paint:{'line-width':1.6,'line-dasharray':[2,2]}},'kga-p')}
 try{map.setPaintProperty('kga-l','line-color',dk?'#FFFFFF':'#111111');map.setPaintProperty('kga-l','line-opacity',dk?.55:.45);map.setLayoutProperty('kga-l','visibility','visible')}catch(e){}
 L.forEach(function(s){var d=document.createElement('div');d.className='kgw';d.innerHTML=s.nt?'<span class="kgd kgd-t"></span>':'<span class="kgd"><i>M</i></span>';GMK.push(new maplibregl.Marker({element:d,anchor:'center'}).setLngLat(s.ll).addTo(map))});
 
 var P2=map.project(c),obs=[[P2.x-11,P2.y-11,22,22]];L.forEach(function(s){var q=map.project(s.ll);obs.push([q.x-9,q.y-9,18,18])});
 if(!mq.matches&&gOut(c,L))return;else if(map.getLayer('kga-k'))map.setLayoutProperty('kga-k','visibility','none');
 var MB=document.createElement('div');MB.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden';sec.appendChild(MB);
 L.forEach(function(s,i){var el=document.createElement('div'),cd=document.createElement('div');cd.className='kgs'+(s.m<=500?' kgs-n':'');cd.style.animationDelay=(rm?0:120+i*140)+'ms';
  cd.innerHTML='<b>'+esc(s.n)+'</b><span><em>'+dist(s.m)+'</em> · '+'tuyến '+s.ln.slice().sort(function(p,r){var f=function(x){var m=String(x.n).match(/^tuyến\s*([0-9]+)$/i);return m?+m[1]:99};return f(p)-f(r)}).map(function(x){return esc(String(x.n).replace('tuyến ','').replace('Tuyến ',''))}).join(', ')+'</span>';
  MB.appendChild(cd);var w=cd.offsetWidth||170,h=cd.offsetHeight||40;el.appendChild(cd);
  var q=map.project(s.ll),D=14,C=[['bottom',[0,-D],q.x-w/2,q.y-D-h],['top',[0,D],q.x-w/2,q.y+D],['left',[D,0],q.x+D,q.y-h/2],['right',[-D,0],q.x-D-w,q.y-h/2]],best=null;
  C.forEach(function(o){var bx=[o[2],o[3],w,h],ov=0;obs.forEach(function(r){var x=Math.max(0,Math.min(bx[0]+bx[2],r[0]+r[2])-Math.max(bx[0],r[0])),y=Math.max(0,Math.min(bx[1]+bx[3],r[1]+r[3])-Math.max(bx[1],r[1]));ov+=x*y});if(!best||ov<best[1])best=[o,ov,bx]});
  obs.push(best[2]);cd.className+=' kgs-a'+best[0][0].charAt(0);
  GMK.push(new maplibregl.Marker({element:el,anchor:best[0][0],offset:best[0][1]}).setLngLat(s.ll).addTo(map))});MB.remove()}

var GSIDE='';
function gLx(){var sr=sec.getBoundingClientRect(),lx=0;[].forEach.call(sec.querySelectorAll('.maplibregl-popup'),function(e){if(!e.offsetWidth)return;var b=e.getBoundingClientRect();if(b.right<sr.left+sr.width/2)lx=Math.max(lx,b.right-sr.left)});return lx}
function gObs(){var sr=sec.getBoundingClientRect(),o=[];[].forEach.call(sec.querySelectorAll('.maplibregl-popup,#kvp,#bdgtop,.bxm,.bdg-dk,#bdgch,.bdg-tb,.kga'),function(e){if(e.hidden||!e.offsetWidth)return;var b=e.getBoundingClientRect();if(b.width&&b.height)o.push([b.left-sr.left-8,b.top-sr.top-8,b.width+16,b.height+16])});return o}
function gRx(){var sr=sec.getBoundingClientRect(),rx=sr.right;[P,document.getElementById('bdgtop'),document.querySelector('#bdg .bxm')].forEach(function(e){if(!e||e.hidden||!e.offsetWidth)return;var b=e.getBoundingClientRect();if(b.left>sr.left+sr.width/2)rx=Math.min(rx,b.left)});return rx-sr.left}
function gOut(c,L){var P0=map.project(c),R=6371000,pr=map.project([c[0],c[1]+1000/R*180/Math.PI]),rp=Math.abs(P0.y-pr.y)+30,rx=gRx(),lx=gLx(),OB=gObs(),SH=sec.clientHeight,MB=document.createElement('div');MB.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden';sec.appendChild(MB);
 var S={l:[],r:[]},feats=[];
 L.forEach(function(s,i){var cd=document.createElement('div');cd.className='kgs kgs-o'+(s.m<=500?' kgs-n':'');cd.style.animationDelay=(rm?0:120+i*140)+'ms';
  cd.innerHTML='<b>'+esc(s.n)+'</b><span><em>'+dist(s.m)+'</em> · '+'tuyến '+s.ln.slice().sort(function(p,r){var f=function(x){var m=String(x.n).match(/^tuyến\s*([0-9]+)$/i);return m?+m[1]:99};return f(p)-f(r)}).map(function(x){return esc(String(x.n).replace('tuyến ','').replace('Tuyến ',''))}).join(', ')+'</span>';
  MB.appendChild(cd);var o={s:s,cd:cd,q:map.project(s.ll),w:cd.offsetWidth||200,h:cd.offsetHeight||40},k=o.q.x<P0.x?'l':'r';
  var rr=rx-12-(P0.x+rp),rl=P0.x-rp-12-lx;if(k==='r'&&o.w>rr&&rl>rr)k='l';else if(k==='l'&&o.w>rl&&rr>rl)k='r';if(GSIDE)k=GSIDE;S[k].push(o)});
 ['l','r'].forEach(function(k){var A=S[k].sort(function(a,b){return a.q.y-b.q.y}),y0=-1e9;
  A.forEach(function(o){var y=Math.max(o.q.y,y0+o.h/2+10),x=k==='r'?P0.x+rp:P0.x-rp,bx0=k==='r'?x:x-o.w;for(var it=0;it<8;it++){var hit=null;OB.forEach(function(r){if(bx0<r[0]+r[2]&&bx0+o.w>r[0]&&y-o.h/2<r[1]+r[3]&&y+o.h/2>r[1])hit=r});if(!hit)break;y=hit[1]+hit[3]+o.h/2+4}if(y+o.h/2>SH-8)y=Math.max(o.h/2+8,SH-8-o.h/2);y0=y+o.h/2;var ll=map.unproject([x,y]),el=document.createElement('div');el.appendChild(o.cd);
   GMK.push(new maplibregl.Marker({element:el,anchor:k==='r'?'left':'right'}).setLngLat(ll).addTo(map));
   feats.push({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:[o.s.ll,[ll.lng,ll.lat]]}})})});
 MB.remove();var fc={type:'FeatureCollection',features:feats},dk=sec.classList.contains('dk');
 if(map.getSource('kga-k'))map.getSource('kga-k').setData(fc);else{map.addSource('kga-k',{type:'geojson',data:fc});map.addLayer({id:'kga-k',type:'line',source:'kga-k',layout:{'line-cap':'round'},paint:{'line-width':1.5}})}
 try{map.setLayoutProperty('kga-k','visibility','visible')}catch(e){}gKc();return true}

var GKO=0;function gKc(){var dk=sec.classList.contains('dk');try{if(map.getLayer('kga-k')){map.setPaintProperty('kga-k','line-color',dk?'#E4E6EB':'#1C1E21');map.setPaintProperty('kga-k','line-opacity',dk?.85:.9);map.setPaintProperty('kga-k','line-width',1.6)}if(map.getLayer('kga-l')){map.setPaintProperty('kga-l','line-color',dk?'#FFFFFF':'#1C1E21');map.setPaintProperty('kga-l','line-opacity',dk?.55:.7)}if(map.getLayer('kga-t')){map.setPaintProperty('kga-t','text-color',dk?'#2FD3BE':'#08766e');map.setPaintProperty('kga-t','text-halo-color',dk?'#0e0f12':'#ffffff')}}catch(e){}if(!GKO&&window.MutationObserver){GKO=1;new MutationObserver(function(){setTimeout(gKc,0)}).observe(sec,{attributes:true,attributeFilter:['class']})}}
function gFit(c,L){try{var cc=circ(c,1080),bb=[180,90,-180,-90];cc.concat((L||[]).map(function(s){return s.ll})).forEach(function(q){bb=[Math.min(bb[0],q[0]),Math.min(bb[1],q[1]),Math.max(bb[2],q[0]),Math.max(bb[3],q[1])]});var pd=pad(),sr=sec.getBoundingClientRect(),gr=GC.getBoundingClientRect();
 if(gr.height)pd.bottom=Math.max(mq.matches?24:pd.bottom,Math.round(sr.bottom-gr.top+18));if(P.hidden&&!mq.matches)pd.left=60;if(!mq.matches){var sw=sec.getBoundingClientRect().width,LX=Math.round(gLx()),RO=Math.round(sw-gRx());GSIDE='';if(sw-LX-RO>=980){pd.left=Math.max(330,LX+310);pd.right=Math.max(330,RO+310)}else if(RO<=LX){GSIDE='r';pd.left=LX+30;pd.right=RO+310}else{GSIDE='l';pd.left=LX+310;pd.right=RO+30}}pd.top=Math.max(pd.top,mq.matches?200:130);if(mq.matches){var kt=sec.querySelector('.bdg-dk'),kd=document.getElementById('bdgch'),kr=function(e){return e&&e.offsetHeight?e.getBoundingClientRect():null},k1=kr(kt),k2=kr(kd);pd={top:(k1?Math.max(0,k1.bottom-sr.top):60)+26,bottom:(k2?Math.max(0,sr.bottom-k2.top):60)+22,left:22,right:76}}var room=sr.height-pd.top-pd.bottom;if(room<180)pd.top=Math.max(70,pd.top-(180-room));
 map.fitBounds([[bb[0],bb[1]],[bb[2],bb[3]]],{padding:pd,duration:rm?0:500})}catch(e){}}

var CHD='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
var RL=document.createElement('div');RL.className='kvr';RL.hidden=true;RL.setAttribute('role','group');RL.setAttribute('aria-label','Mở lại khung');sec.appendChild(RL);var POPC=null,RLK='';
var RIC='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
function rail(){var a=[];if(P.hidden&&(MODE==='m'?mtIsOn():rgOn()===MODE))a.push(['p',MODE==='m'?'Metro':'Khu vực']);if(GA&&GA.on&&GC.hidden&&!GA.pt)a.push(['g','Đo tới ga Metro']);if(P.hidden&&window.__bdgXem&&__bdgXem.n())a.push(['c','Đã xem']);var key=a.map(function(x){return x.join(':')}).join('|');if(key===RLK)return;RLK=key;RL.innerHTML=a.map(function(x){return '<button type="button" data-rk="'+x[0]+'" aria-label="Mở lại '+x[1]+'">'+(window.__bdgIco?__bdgIco(x[0]==='p'&&MODE==='m'?'m':x[0]):RIC)+'<span>'+x[1]+'</span>'+'</button>'}).join('');RL.hidden=!a.length}
RL.onclick=function(e){var b=e.target.closest&&e.target.closest('[data-rk]');if(!b)return;var k=b.getAttribute('data-rk');
 if(k==='p'){if(MODE==='m')open('m');else{swUi();show();render();flt()}}
 else if(k==='g')GC.hidden=false;
 else if(k==='c'&&window.__bdgXem)__bdgXem.show(b)
 rail()};
GC.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-gc]'))GC.hidden=true});
if(window.MutationObserver){var MO=new MutationObserver(function(){if(!P.hidden&&window.__bdgXem)__bdgXem.hide();rail()});MO.observe(P,{attributes:true,attributeFilter:['hidden']});MO.observe(GC,{attributes:true,attributeFilter:['hidden']})}
gb.addEventListener('click',function(){setTimeout(rail,0)});
(function(){var pp=window.__bdgPop;if(!pp||!pp.on)return;pp.on('open',function(){POPC=null;rail()});window.__bdgRail=rail;document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.maplibregl-popup-close-button')&&pp.isOpen&&pp.isOpen()){POPC=pp;setTimeout(rail,0)}},true)})();
/* mac dinh mo khung tren may tinh, tru khi nguoi xem da thu gon; dien thoai mo bang nut canh trai */
(function(){function go(){if(P.hidden&&!mq.matches&&!sec.classList.contains('qhon')&&ls('koh_bdg_qh')!=='1'&&ls('koh_bdg_kvc')!=='1'){MODE=rgOn()||MODE||'q';swUi();show();if(MODE==='m')renderM();else render()}rail()}if(map.loaded())go();else map.once('load',go)})();
map.on('click',function(e){if(!GA.on)return;drop([e.lngLat.lng,e.lngLat.lat])});
/* ---------- popup doan duong: xu huong gia + theo doi duong ---------- */
window.__bdgSegX=function(p){return '<div class="kn" data-kn="'+esc(p.r)+'"></div><div class="kx" data-kx="'+esc(p.r+'|'+p.d)+'">Đang tải giá theo thời gian…</div>'};

var NN=null;function loadNn(){if(!NN)NN=getJ('./assets/data/gia-nn-2026.json').catch(function(){NN=null;return null});return NN}
function fk(s){return fold(s).replace(/\s+/g,' ').trim()}
function nf(x){return (Math.round(x*10)/10).toLocaleString('vi-VN')}
function bdist(c,b){var dx=Math.max(b[0]-c[0],0,c[0]-b[2]),dy=Math.max(b[1]-c[1],0,c[1]-b[3]);return Math.sqrt(dx*dx+dy*dy)}
function nnFill(p){var ll=window.__bdgPop&&window.__bdgPop.getLngLat&&window.__bdgPop.getLngLat();if(!ll)return;var c=[ll.lng,ll.lat],rk=fk(p.r);
 Promise.all([loadNn(),build('p')]).then(function(x){var N=x[0],A=x[1];if(!N||!N.w||!A)return;var hit=null,best=1e9;
  A.forEach(function(a){var t=N.w[fk(wn(a.n))];if(!t||!t[rk])return;var d=bdist(c,a.b);if(d===0&&!inG(c,a.g))d=1e-6;if(d<best){best=d;hit=t[rk]}});
  var el=document.querySelector('.maplibregl-popup [data-kn]');if(!el||el.getAttribute('data-kn')!==p.r)return;if(!hit||best>0.012)return;
  var ps=hit.map(function(y){return y[2]}),mn=Math.min.apply(null,ps),mx=Math.max.apply(null,ps),v=+p.v||0,h='Giá nhà nước 2026, đất ở: <b>'+(mn===mx?nf(mn):nf(mn)+' đến '+nf(mx))+' tr/m²</b>'+(mn===mx?'':' tùy đoạn');
  if(v>0)h+='<br>Giá thị trường gấp <b>'+(mn===mx?nf(v/mn):nf(v/mx)+' đến '+nf(v/mn))+' lần</b>';
  if(hit.length>1)h+='<ul>'+hit.slice(0,4).map(function(y){return '<li><span>'+(y[0]&&y[0]!=='Trọn đường'?(y[1]?'Từ '+esc(y[0])+' đến '+esc(y[1]):esc(y[0])):'Trọn đường')+'</span><span>'+nf(y[2])+'</span></li>'}).join('')+'</ul>'+(hit.length>4?'<small>Còn '+(hit.length-4)+' đoạn khác.</small>':'');
  h+='<small>Theo Nghị quyết 87/2025 của HĐND TP.HCM.</small>';el.innerHTML=h})}
window.__bdgSegY=function(p){var k=p.r+'|'+p.d;nnFill(p);getJ('/api/ban-do-gia/xu?k='+encodeURIComponent(k)).catch(function(){return {pts:[]}}).then(function(o){
 var el=document.querySelector('.maplibregl-popup [data-kx]');if(!el||el.getAttribute('data-kx')!==k)return;var a=(o&&o.pts)||[],h='';
 if(a.length>=2&&a[a.length-1][0]-a[0][0]>=30){var vs=a.map(function(x){return x[1]}),mn=Math.min.apply(null,vs),mx=Math.max.apply(null,vs),sp=mx-mn||1,t0=a[0][0],t1=a[a.length-1][0];
  var pts=a.map(function(x){return ((x[0]-t0)/(t1-t0)*196+2).toFixed(1)+','+(36-(x[1]-mn)/sp*32).toFixed(1)}).join(' ');var ch=(a[a.length-1][1]-a[0][1])/a[0][1]*100;
  h='Giá đất đoạn này <b>'+(Math.abs(ch)<1?'gần như không đổi':(ch>0?'tăng ':'giảm ')+Math.abs(Math.round(ch))+'%')+'</b> sau '+(t1-t0)+' ngày<svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.8" points="'+pts+'"/></svg>'}
 else h='Giá đoạn này được ghi lại mỗi ngày'+(o&&o.from?' từ '+esc(o.from):'')+'. Đủ 30 ngày sẽ hiện xu hướng.';
 var fv=p.r,on=WL&&WL['duong|'+fv];
 h+='<div class="kx-a">'+(ME?'<button type="button" data-follow data-k="duong" data-v="'+esc(fv)+'" data-n="đường '+esc(fv)+'" aria-pressed="'+(on?'true':'false')+'">'+(on?'Đang theo dõi':'Theo dõi đường này')+'</button>':'<a href="'+LOGIN+'">Đăng nhập để theo dõi</a>')+'<button type="button" data-gd>Đo tới ga Metro</button></div>';
 el.innerHTML=h;
 el.onclick=function(e){var f=e.target.closest&&e.target.closest('[data-follow]');if(f){follow(f);return}if(e.target.closest&&e.target.closest('[data-gd]')){GA.on=true;gb.setAttribute('aria-pressed','true');var ll=window.__bdgPop&&window.__bdgPop.getLngLat&&window.__bdgPop.getLngLat();if(ll)drop([ll.lng,ll.lat])}};
 if(ME&&!WL)loadWl().then(function(){var b=el.querySelector('[data-follow]');if(b&&WL&&WL['duong|'+fv]){b.setAttribute('aria-pressed','true');b.textContent='Đang theo dõi'}})})};
/* mo san tu link ?quan= / ?phuong= (nhieu khu cach nhau dau phay) */
(function(){var u;try{u=new URLSearchParams(location.search)}catch(e){return}var q=u.get('quan'),w=u.get('phuong');if(!q&&!w)return;var k=w?'p':'q',v=(w||q).split(',').map(function(x){return x.trim()}).filter(Boolean);
 function go(){build(k).then(function(A){SEL[k]={};A.forEach(function(a){if(v.indexOf(lab(a))>=0||v.indexOf(a.n)>=0)SEL[k][a.n]=1});save(k);open(k);fitSel(k)})}
 if(map.loaded())go();else map.once('load',go)})();
})();


(function wait(n){var map=window.__bdgMap,pop=window.__bdgPop,sec=document.getElementById('bdg'),dkB=document.querySelector('#bdg .bdg-dk');if(!map||!pop||!sec||!dkB||!window.maplibregl){if(n<150)setTimeout(function(){wait(n+1)},100);return}
var mq=matchMedia('(max-width:700px)'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}

function pip(r,p){var y=false;for(var i=0,k=r.length-1;i<r.length;k=i++){var a=r[i],b=r[k];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])y=!y}return y}
function AR(){var A=window.__bdgAR;return A&&A.g&&A.g.length?A:null}
function inA(x){var A=AR();return !A||A.g.some(function(pl){return pip(pl[0],x.c)&&!pl.slice(1).some(function(h){return pip(h,x.c)})})}
var L=[],ON=ls('koh_bdg_ddon')==='1',OPEN=false,MK=[],SEG=null,DQ=+(new URLSearchParams(location.search).get('dd'))||0;
var ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><path d="M12 7.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor" stroke="none"/></svg>';
/* nut tab */
var tb=document.createElement('button');tb.type='button';tb.setAttribute('role','tab');tb.setAttribute('aria-selected','false');tb.className='bdg-ddt';tb.title='Điểm đến Sài Gòn';tb.innerHTML=ICO+'<span>Điểm đến</span>';
var xm=dkB.querySelector('[data-d=xem]');if(xm&&xm.nextSibling)dkB.insertBefore(tb,xm.nextSibling);else dkB.appendChild(tb);
/* cong tac hien cham */
var sw=document.createElement('div');sw.className='bdg-ron bdg-ddon';sw.innerHTML='<button type="button" role="switch"><i></i></button>';dkB.appendChild(sw);
function swPos(){if(sec.classList.contains('r2')){swFix();return}var t=tb.querySelector('span');sw.style.left=Math.round(tb.offsetLeft+(t?t.offsetLeft+t.offsetWidth/2:tb.offsetWidth/2))+'px'}
function swUi(){var b=sw.querySelector('button');b.setAttribute('aria-checked',ON?'true':'false');b.setAttribute('aria-label',ON?'Ẩn điểm đến trên bản đồ':'Hiện điểm đến trên bản đồ');b.title=ON?'Đang hiện điểm đến':'Đang ẩn điểm đến';tb.setAttribute('data-on',ON?'true':'false');MK.forEach(function(m){m.getElement().hidden=!ON||!inA(m.__x)})}
sw.querySelector('button').onclick=function(e){e.stopPropagation();ON=!ON;ls('koh_bdg_ddon',ON?'1':'0');swUi()};
addEventListener('resize',swPos);setTimeout(swPos,0);setTimeout(swPos,600);
/* khung danh sach */
var P=document.createElement('div');P.className='bxm bdd';P.hidden=true;P.setAttribute('role','tabpanel');P.setAttribute('aria-label','Điểm đến Sài Gòn');sec.appendChild(P);
function near(c){if(!SEG)return '';var R=[],cl=Math.cos(c[1]*Math.PI/180);SEG.forEach(function(s){if(!s.c||!s.v)return;var b=1e9;for(var j=0;j<s.c.length;j++){var dx=(s.c[j][0]-c[0])*111320*cl,dy=(s.c[j][1]-c[1])*110540,q=dx*dx+dy*dy;if(q<b)b=q}if(b<450*450)R.push({r:s.r,v:+s.v,m:Math.sqrt(b)})});R.sort(function(a,b){return a.m-b.m});var u={},o=[];R.forEach(function(x){if(!u[x.r]&&o.length<3){u[x.r]=1;o.push(x)}});if(!o.length)return '';
 return '<div class="dd-g"><div class="dd-gh">Giá đất mặt tiền quanh đây</div>'+o.map(function(x){var v=x.v>=1000?(Math.round(x.v/10)/100).toString().replace('.',',')+' tỷ':Math.round(x.v)+' triệu';return '<div class="dd-gr"><span>'+esc(x.r)+'</span><b>'+v+'/m²</b></div>'}).join('')+'</div>'}
function html(x){return '<div class="pp-t">'+esc(x.t)+'</div><div class="pp-s">'+esc(x.tl?x.tl+' · ':'')+'Điểm Đến Sài Gòn</div>'+(x.im?'<img class="dd-im" src="'+esc(x.im)+'" alt="" loading="lazy" decoding="async">':'')+(x.s?'<div class="pp-v dd-sb">'+esc(x.s)+'</div>':'')+near(x.c)+hood(x)+'<a class="dd-rd" href="/bai/'+x.i+'" data-peek="/bai/'+x.i+'">Đọc bài</a>'}
function hood(x){if(!(x.nb||x.ns))return '';var g=document.querySelector('#bdgly a.bdg-c'),mem=!!document.querySelector('#bdgly [data-k=sale]');return '<div class="dd-n">Quanh đây 500 m: <b>'+(x.nb||0)+'</b> căn đang bán · <b>'+(x.ns||0)+'</b> căn đã bán</div>'+(mem?'<button type="button" class="dd-nb" data-ddn="'+L.indexOf(x)+'">Xem các căn quanh đây</button>':g?'<a class="dd-nb" href="'+esc(g.getAttribute('href'))+'">Đăng nhập để xem từng căn</a>':'')}
function circ(c,m){var p=[],la=c[1]*Math.PI/180;for(var i=0;i<=64;i++){var t=i/64*2*Math.PI;p.push([c[0]+m/(6371000*Math.cos(la))*180/Math.PI*Math.cos(t),c[1]+m/6371000*180/Math.PI*Math.sin(t)])}return p}
function rng(c){var d=c?{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:circ(c,500)}}:{type:'FeatureCollection',features:[]};var s=map.getSource('dd-r');if(!s){if(!c)return;try{map.addSource('dd-r',{type:'geojson',data:d});map.addLayer({id:'dd-r',type:'line',source:'dd-r',paint:{'line-color':'#B3261E','line-width':2,'line-dasharray':[2,2],'line-opacity':.9}})}catch(e){}return}s.setData(d)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ddn]');if(!b)return;var x=L[+b.getAttribute('data-ddn')];if(!x)return;['sale','sold'].forEach(function(k){var q=document.querySelector('#bdgly [data-k='+k+']');if(q&&q.getAttribute('aria-pressed')!=='true')q.click()});rng(x.c);var p=circ(x.c,560),bb=[180,90,-180,-90];p.forEach(function(q){bb=[Math.min(bb[0],q[0]),Math.min(bb[1],q[1]),Math.max(bb[2],q[0]),Math.max(bb[3],q[1])]});map.fitBounds([[bb[0],bb[1]],[bb[2],bb[3]]],{padding:mq.matches?{top:160,bottom:120,left:20,right:20}:{top:90,bottom:60,left:380,right:460},duration:RM?0:900});b.textContent='Đang hiện các căn quanh đây';b.disabled=true});
pop.on('close',function(){rng(null)});
var DP=null,DN=0;function ddsClose(k){DN++;if(!DP)return;DP.remove();DP=null;if(k===1)return;rng(null);MK.forEach(function(m){m.getElement().classList.remove('on')})}function ddsLoad(ok,no){if(window.__dds)return ok();var s=document.createElement('script');s.src='./assets/data/dd.jsons.js?v=6';s.onload=ok;s.onerror=no;document.head.appendChild(s)}function ddsOpen(x,fly){ddsClose(1);pop.remove();var n=++DN,no=function(){if(n!==DN)return;ddsClose();pop.setLngLat(x.c).setHTML(html(x)).addTo(map)},rq=fetch('./assets/data/dd.jsons?id='+x.i).then(function(r){if(!r.ok)throw 0;return r.text()});rq.catch(function(){});ddsLoad(function(){if(n!==DN)return;var d=document.createElement('div');d.className='ddsp';d.setAttribute('role','dialog');d.setAttribute('aria-label',x.t);d.innerHTML='<div class=ddsp-h><span>Điểm Đến Sài Gòn</span><button type=button aria-label=Đóng><svg viewBox=\'0 0 24 24\' width=18 height=18 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round aria-hidden=true><path d=\'M6 6l12 12M18 6L6 18\'/></svg></button></div><div class=ddsp-b><p class=ddsp-w>Đang mở '+esc(x.t)+'</p></div>';sec.appendChild(d);DP=d;var hd=document.querySelector('header');if(hd)d.style.setProperty('--hd',Math.max(0,Math.round(hd.getBoundingClientRect().bottom-sec.getBoundingClientRect().top))+'px');var h=d.firstChild,b=d.lastChild,y=null;h.querySelector('button').onclick=function(){ddsClose()};h.addEventListener('pointerdown',function(e){if(e.target.closest('button')||!mq.matches)return;y=e.clientY;h.setPointerCapture(e.pointerId)});h.addEventListener('pointerup',function(e){if(y===null)return;var g=e.clientY-y,f=d.classList.contains('full');y=null;if(g<-20||(Math.abs(g)<6&&!f))d.classList.add('full');else if(g>20&&!f)ddsClose();else d.classList.remove('full')});if(mq.matches&&fly===false){var p=map.project(x.c),t=innerHeight*.36;if(Math.abs(p.y-t)>innerHeight*.07)map.panBy([0,p.y-t],{duration:RM?0:400})}rq.then(function(t){if(n!==DN)return;b.innerHTML=t;b.scrollTop=0;var a=b.querySelector('[data-dds-nut]'),g=document.querySelector('#bdgly a.bdg-c');if(a){a.innerHTML=document.querySelector('#bdgly [data-k=sale]')?'<button type=button class=dds-go data-ddn='+L.indexOf(x)+'>Xem các căn quanh đây</button>':g?'<a class=dds-go href=\''+esc(g.getAttribute('href'))+'\'>Đăng nhập để xem từng căn</a>':'';a.addEventListener('click',function(e){if(mq.matches&&e.target.closest('[data-ddn]'))setTimeout(function(){ddsClose(1)},0)})}window.__dds(b.querySelector('.dds'))}).catch(no)},no)}pop.on('open',function(){ddsClose()});document.addEventListener('keydown',function(e){if(e.key==='Escape')ddsClose()});dkB.addEventListener('click',function(e){if(mq.matches&&e.isTrusted)ddsClose()},true);function go(x,fly){rng(null);if(fly!==false){var z=Math.max(map.getZoom(),15.5);map.flyTo({center:x.c,zoom:z,offset:mq.matches?[0,-Math.round(innerHeight*.15)]:[0,0],duration:RM?0:900})}ddsOpen(x,fly);MK.forEach(function(m){m.getElement().classList.toggle('on',m.__x===x)})}
pop.on('close',function(){MK.forEach(function(m){m.getElement().classList.remove('on')})});
function list(){var A=AR(),V=L.filter(inA);P.innerHTML='<div class="bxm-h"><b>Điểm đến Sài Gòn <small>'+(V.length||'')+'</small>'+(A?'<span class="dd-ar">Trong '+esc(A.n)+'</span>':'')+'</b><button type="button" class="kvp-x" data-ddx aria-label="Đóng"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+(V.length?'<ol>'+V.map(function(x){var j=L.indexOf(x);return '<li><button type="button" data-ddi="'+j+'">'+(x.im?'<img src="'+esc(x.im)+'" alt="" loading="lazy" decoding="async">':'<i class="dd-ph">'+ICO+'</i>')+'<span><b>'+esc(x.t)+'</b><em>'+esc(x.s||x.tl)+'</em></span></button></li>'}).join('')+'</ol>':'<p class="dd-no">'+(A&&L.length?'Chưa có điểm đến nào trong '+esc(A.n)+'.':'Chưa có điểm đến nào có vị trí.')+'</p>')+'<a class="dd-ch" href="/@diem.den.sai.gon">Xem kênh Điểm Đến Sài Gòn</a>'}
document.addEventListener('bdgar',function(){list();swUi()});
P.addEventListener('click',function(e){if(!e.target.closest)return;if(e.target.closest('[data-ddx]')){setOpen(false);return}var b=e.target.closest('[data-ddi]');if(!b)return;var x=L[+b.getAttribute('data-ddi')];if(!x)return;if(!ON){ON=true;ls('koh_bdg_ddon','1');swUi()}if(mq.matches)setOpen(false);go(x)});
function setOpen(v){if(v){var a=dkB.querySelector('[data-d][aria-selected=true]');if(a){OPEN=false;a.click()}}OPEN=v;P.hidden=!v;tb.setAttribute('aria-selected',v?'true':'false');sec.classList.toggle('ddo',v);if(v&&!ON){ON=true;ls('koh_bdg_ddon','1');swUi()}}
tb.addEventListener('click',function(e){e.stopPropagation();if(OPEN){setOpen(false);return}setOpen(true)});
dkB.addEventListener('click',function(e){if(!e.target.closest)return;if(e.target.closest('[data-d],.bdg-dka')&&OPEN)setOpen(false)},true);
map.on('click',function(){if(mq.matches&&OPEN)setOpen(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&OPEN)setOpen(false)});
/* nhan ten cham khi phong to */
function zl(){sec.classList.toggle('ddz',map.getZoom()>=14)}map.on('zoomend',zl);zl();
function marks(){MK.forEach(function(m){m.remove()});MK=L.map(function(x){var el=document.createElement('button');el.type='button';el.className='ddm';el.setAttribute('aria-label',x.t);el.innerHTML='<span class="ddm-p">'+ICO+'</span><span class="ddm-l">'+esc(x.t)+'</span>';el.addEventListener('click',function(e){e.stopPropagation();go(x,false)});var m=new maplibregl.Marker({element:el,anchor:'left',offset:[-15,0]}).setLngLat(x.c).addTo(map);m.__x=x;el.hidden=!ON||!inA(x);return m})}

var T=sec.querySelector('.bdg-tb'),RL=['r1','r2','r3','r4','r5','r6'],RB=false;
function row(){if(RB||!T)return;RB=true;try{
 if(mq.matches){T.style.removeProperty('left');T.style.removeProperty('right');sec.classList.remove('ddrow');RL.forEach(function(c){sec.classList.remove(c)});return}
 sec.classList.add('ddrow');var W=sec.clientWidth,ok=false;
 for(var l=0;l<=RL.length;l++){RL.forEach(function(c,j){sec.classList.toggle(c,j<l)});if(12+T.offsetWidth+10+dkB.offsetWidth+12<=W){ok=true;break}}
 if(ok&&!sec.classList.contains('dkup'))sec.classList.add('dkup');
 T.style.setProperty('left','var(--koh-l,auto)','important');T.style.setProperty('right','var(--koh-r,'+(12+dkB.offsetWidth+10)+'px)','important');
 dispatchEvent(new Event('resize'));swFix();requestAnimationFrame(swFix);
}finally{RB=false}}
function swFix(){if(!sec.classList.contains('r2'))return;[].forEach.call(dkB.querySelectorAll('.bdg-ron'),function(w){var t=w.classList.contains('bdg-kon')?dkB.querySelector('[data-d=k]'):w.classList.contains('bdg-ddon')?tb:dkB.querySelector('[data-d=re]');if(t)w.style.left=Math.round(t.offsetLeft+t.offsetWidth/2)+'px'})}
addEventListener('resize',row);[0,300,1000,2500].forEach(function(t){setTimeout(row,t)});if(window.ResizeObserver){var RO=new ResizeObserver(function(){row()});RO.observe(sec);RO.observe(T);RO.observe(dkB)}
fetch('./assets/data/doan.json').then(function(r){return r.json()}).then(function(a){SEG=Array.isArray(a)?a:null}).catch(function(){});
fetch('./assets/data/dd.json').then(function(r){return r.json()}).then(function(a){L=Array.isArray(a)?a:[];list();marks();swUi();
 if(DQ){var x=L.filter(function(y){return y.i===DQ})[0];if(x){if(!ON){ON=true;ls('koh_bdg_ddon','1');swUi()}if(!mq.matches)setOpen(true);setTimeout(function(){go(x)},SEG?0:700)}}}).catch(function(){list()});
swUi();
var NH=new URLSearchParams(location.search).get('nha');if(NH&&/^[0-9a-f]{32}$/.test(NH))fetch('/api/ban-do-gia/vt?id='+NH).then(function(r){return r.ok?r.json():null}).then(function(v){if(!v||!v.c)return;
 var el=document.createElement('a');el.className='ddm on ddh';el.href=v.u;el.setAttribute('data-peek',v.u);el.innerHTML='<span class="ddm-p"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/></svg></span><span class="ddm-l">'+esc(v.t)+'</span>';new maplibregl.Marker({element:el,anchor:'left',offset:[-15,0]}).setLngLat(v.c).addTo(map);
 function ga(){var gb=[].filter.call(document.querySelectorAll('#bdgch button'),function(b){return /Đo tới ga/.test(b.textContent)})[0];if(!gb){return}if(gb.getAttribute('aria-pressed')!=='true')gb.click();setTimeout(function(){map.fire('click',{lngLat:new maplibregl.LngLat(v.c[0],v.c[1]),point:map.project(v.c),originalEvent:null})},120)}
 map.jumpTo({center:v.c,zoom:15});if(map.loaded())setTimeout(ga,300);else map.once('idle',function(){setTimeout(ga,300)})}).catch(function(){})})(0);



(function(){
var sec=document.getElementById('bdg');if(!sec)return;
var mq=window.matchMedia?matchMedia('(max-width:700px)'):{matches:false};
function ls(k,v){try{if(v!=null)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}}
function esc(s){return String(s==null?'':s).replace(/[&<>']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;'}[c]})}
var ON=ls('koh_bdg_qh')==='1',map=null,LG=null,BTN=null,HINT=null,SEQ=0;
(function(){var y=document.getElementById('bdgly');if(!y)return;try{if(ls('koh_bdg_mem')==='1'&&!y.children.length)y.innerHTML='<button type=\'button\' class=\'bdg-c\' data-k=\'sale\' aria-pressed=\'false\'><i class=\'sale\'></i>Căn đang bán</button><button type=\'button\' class=\'bdg-c\' data-k=\'sold\' aria-pressed=\'false\'><i class=\'sold\'></i>Căn đã bán</button>';else if(ls('koh_bdg_mem')==='0'&&!y.children.length&&window.__bdgLyK)window.__bdgLyK();new MutationObserver(function(){if(y.querySelector('button[data-k]'))ls('koh_bdg_mem','1');else if(y.querySelector('a'))ls('koh_bdg_mem','0')}).observe(y,{childList:true})}catch(e){}})();

var ICO='<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'1.9\' stroke-linejoin=\'round\' aria-hidden=\'true\'><path d=\'M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z\'/><path d=\'M9 4v13.5M15 6.5V20\'/></svg>';
/* mau chinh cua ban do quy hoach phan khu (do tu du lieu that 20/12) */
var KEY=[['#A57C00','Đất ở hiện hữu'],['#FFA07F','Đất hỗn hợp, phức hợp'],['#FF3B30','Thương mại, công trình công cộng'],['#7F3F3F','Giáo dục'],['#7F3F00','Cơ quan'],['#53A500','Cây xanh, công viên'],['#AADAFF','Sông, kênh, mặt nước'],['#E6E6E6','Đường giao thông (theo lộ giới)']];
function legend(){if(LG)return LG;LG=document.createElement('div');LG.className='qh-lg';LG.setAttribute('role','region');LG.setAttribute('aria-label','Quy hoạch sử dụng đất');
LG.innerHTML='<div class=\'qh-lh\'><b>Quy hoạch sử dụng đất</b><button type=\'button\' class=\'qh-lx\' aria-label=\'Thu gọn chú giải\' aria-expanded=\'true\'><svg viewBox=\'0 0 24 24\' width=\'14\' height=\'14\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2.2\' stroke-linecap=\'round\'><path d=\'m6 9 6 6 6-6\'/></svg></button></div><div class="qh-scroll" id="qh-land-list" tabindex="0"><ul>'+KEY.map(function(k){return '<li><i style=\'background:'+k[0]+'\'></i>'+k[1]+'</li>'}).join('')+'</ul><p class=\'qh-lt\'>Chạm một điểm để xem chức năng đất và lộ giới. Vài tuyến như CMT8, Dương Quảng Hàm được vẽ gọn. Chạm vào thửa vẫn xem được số lộ giới.</p><p class=\'qh-hint\' hidden>Phóng to để thấy quy hoạch.</p></div>';
sec.appendChild(LG);HINT=LG.querySelector('.qh-hint');
if(mq.matches)LG.classList.add('mn');
var fold=LG.querySelector('.qh-lx');fold.setAttribute('aria-controls','qh-land-list');
function updateLegend(){var m=LG.classList.contains('mn');fold.setAttribute('aria-expanded',String(!m));fold.setAttribute('aria-label',(m?'Mở':'Thu gọn')+' danh sách quy hoạch sử dụng đất')}
fold.onclick=function(){if(LG.classList.contains('mn')){var c=sec.querySelector('.n3p:not([hidden]) .n3h button:not(.n3tat)');if(c)c.click()}LG.classList.toggle('mn');updateLegend()};updateLegend();
LG.querySelector('.qh-lh b').onclick=function(){LG.querySelector('.qh-lx').click()};
return LG}
function before(){var a=map.getStyle().layers;for(var i=0;i<a.length;i++){var l=a[i];if(l.type==='symbol'||/^(s|rg|rgl|mt|p|re|tod|kga|dd)-/.test(l.id))return l.id}return undefined}
function nen0(){if(map.getSource('qh-b'))return;var bf=before();map.addSource('qh-b',{type:'geojson',data:{type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[[[106.33,10.35],[107.03,10.35],[107.03,11.17],[106.33,11.17],[106.33,10.35]]]}}});map.addLayer({id:'qh-bg',type:'fill',source:'qh-b',minzoom:13,layout:{visibility:'none'},paint:{'fill-color':'#E9E5DC','fill-opacity':['interpolate',['linear'],['zoom'],13,0,14,.92]}},bf);}sec.__qhnen=nen0;function add(){if(map.getSource('qh'))return;map.addSource('qh',{type:'raster',tiles:[location.origin+'/qht/bdg9/{z}/{x}/{y}'],tileSize:256,minzoom:12,maxzoom:19,bounds:[106.33,10.35,107.03,11.17],attribution:'Quy hoạch © Sở Quy hoạch – Kiến trúc TP.HCM'});
nen0();var bf=before();map.addLayer({id:'qh-r',type:'raster',source:'qh',minzoom:12.5,paint:{'raster-opacity':['interpolate',['linear'],['zoom'],12.5,0,13.5,.62,17,.72],'raster-fade-duration':150}},bf);if(!map.getSource('ranhthua')){map.addSource('ranhthua',{type:'raster',tiles:[location.origin+'/qht/ranhthua/{z}/{x}/{y}'],tileSize:256,minzoom:16,maxzoom:21,bounds:[106.33,10.35,107.03,11.17]});map.addLayer({id:'ranhthua-r',type:'raster',source:'ranhthua',minzoom:16,paint:{'raster-opacity':.82,'raster-fade-duration':150}},bf)}}
function dkOp(){if(map&&map.getLayer('qh-bg'))map.setLayoutProperty('qh-bg','visibility',ON&&sec.classList.contains('dk')?'visible':'none');if(map&&map.getLayer('qh-r'))map.setPaintProperty('qh-r','raster-opacity',sec.classList.contains('dk')?['interpolate',['linear'],['zoom'],12.5,0,13.5,.8,17,.9]:['interpolate',['linear'],['zoom'],12.5,0,13.5,.62,17,.72])}
function hint(){if(HINT)HINT.hidden=!(ON&&map&&map.getZoom()<13)}
function apply(){if(!map)return;if(ON){add();map.setLayoutProperty('qh-r','visibility','visible');if(map.getLayer('ranhthua-r'))map.setLayoutProperty('ranhthua-r','visibility','visible')}else{if(map.getLayer('qh-r'))map.setLayoutProperty('qh-r','visibility','none');if(map.getLayer('ranhthua-r'))map.setLayoutProperty('ranhthua-r','visibility','none')}dkOp();
if(BTN)BTN.setAttribute('aria-pressed',ON?'true':'false');legend().hidden=!ON&&!sec.classList.contains('d3');sec.classList.toggle('qhon',ON);hint()}
function road(x){var r=String(x.road||'').trim(),d=String(x.dir||'').trim();if(/^Đường hướng/i.test(r)||!r)return 'Đường, hẻm phía '+(d||r.replace(/^Đường hướng\s*/i,''));return r+(d?' <small>phía '+esc(d)+'</small>':'')}
function wm(w){var v=parseFloat(String(w==null?'':w).replace(',','.'));return v>0?(Math.round(v*10)/10).toString().replace('.',',')+' m':''}
function sum(o){var lg=(o&&o.lg||[]).filter(function(x){return wm(x.w)});if(!lg.length)return '';var b=lg[0];return 'Lộ giới '+wm(b.w)+(/^Đường hướng/i.test(b.road||'')?'':' · '+esc(b.road))}
function body(o,sub){if(!o||!o.ok)return (sub?'':'<div class=\'pp-t\'>Quy hoạch tại điểm này</div>')+'<p class=\'qh-no\'>Chưa tra được quy hoạch tại điểm này. Thử chạm vào giữa thửa đất.</p>';
var h=sub?'<div class=\'qh-r\'><span>Chức năng</span><b>'+esc(o.cn)+'</b></div>':'<div class=\'pp-t\'>'+esc(o.cn)+'</div><div class=\'pp-s\'>'+(sum(o)||'Quy hoạch tại điểm này')+'</div>';
h+=(o.ma?'<div class=\'qh-r\'><span>Ô phố</span><b>'+esc(o.ma)+'</b></div>':'');
var lg=(o.lg||[]).filter(function(x){return wm(x.w)}),gn=!lg.length&&o.lgt;if(gn)lg=[gn];
h+='<div class=\'qh-lgx\'><div class=\'qh-lgh\'>Lộ giới</div>'+(lg.length?lg.map(function(x){return '<div class=\'qh-g\'><span>'+road(x)+'</span><b>'+wm(x.w)+'</b></div>'}).join(''):'<p class=\'qh-no\'>'+(o.lgm||(o.cho||o.kl?'Chạm vào giữa thửa để đo phần nằm trong lộ giới.':'Không có đường quy hoạch tiếp giáp.'))+'</p>')+(gn?'<p class=qh-no>Theo '+gn.n+' căn cùng đường gần đây.'+(o.lgm?' '+o.lgm:'')+'</p>':'')+'</div>';
return h+'<p class=\'qh-src\'>Nguồn: Cổng thông tin quy hoạch TP.HCM. Chỉ để tham khảo, cần đối chiếu cơ quan có thẩm quyền.</p>'}
var C={};
function lgNm(s){return String(s||'').normalize('NFC').toLowerCase().replace(/^đường +/,'').trim()}function lgIn(x,y,R){var c=false;for(var i=0,j=R.length-1;i<R.length;j=i++){var a=R[i],b=R[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}function lgDo(pc){/* phan thua nam trong lo gioi, tu do tren ban do */if(!pc||!pc.ring)return '';var a=pc.lg;return a&&a.m2>0?'Khoảng '+(a.m2<10?String(Math.round(a.m2*10)/10).replace('.',','):Math.round(a.m2))+' m² của thửa nằm trong lộ giới'+(a.d>=.5?', sâu khoảng '+String(Math.round(a.d*10)/10).replace('.',',')+' m':'')+'. Số này tự đo từ bản đồ.':'Trên bản đồ không thấy phần nào của thửa nằm trong lộ giới.'}function lgSan(o,pc){o=o||{ok:false,kl:1};o.lgm=lgDo(pc);if(!o.kl)return o;var L=(o.lu||[]).filter(function(u){return pc&&pc.ring?lgIn(u.lon,u.lat,pc.ring):u.d<=4.5}),u=L.filter(function(x){return (x.lg||[]).length})[0]||L[0];if(u)return{ok:true,cn:u.cn||o.cn||'Quy hoạch tại điểm này',ma:u.ma||o.ma||'',lg:u.lg||[],luu:1,lgm:o.lgm};var a=pc&&window.__bdgAdr?String(window.__bdgAdr(pc)||''):'',m=/^(?:Số )?[0-9]+[A-Za-z]?(?:-[0-9]+[A-Za-z]?)* +([^0-9/·][^/·]*)$/.exec(a);if(m)(o.tx||[]).forEach(function(x){if(lgNm(x.road)===lgNm(m[1]))o.lgt=x});o.hoi=1;return o}function lgLay(ll,TH){var la=Math.round(ll.lat*20000)/20000,lo=Math.round(ll.lng*20000)/20000,k=la+','+lo,P=TH?TH.then(function(p){return p},function(){return null}):Promise.resolve(null),Q=C[k]?Promise.resolve(C[k]):fetch('/api/ban-do-gia/qh?san=1&lat='+la+'&lon='+lo).then(function(r){return r.ok?r.json():null}).catch(function(){return null});return Promise.all([P,Q]).then(function(z){return lgSan(z[1],z[0])})}function lgHoi(ll,cb,n){/* thua minh chua co: hoi cong TP o phia sau, co so thi thay vao va may chu luu lai */get(ll).then(function(z){if(z&&z.ok&&!z.cho&&!z.kl)cb(z);else if(z&&z.cho&&n<3)setTimeout(function(){lgHoi(ll,cb,n+1)},n*4000)})}function get(ll){var la=Math.round(ll.lat*20000)/20000,lo=Math.round(ll.lng*20000)/20000,k=la+','+lo;if(C[k])return Promise.resolve(C[k]);
return fetch('/api/ban-do-gia/qh?lat='+la+'&lon='+lo).then(function(r){return r.ok?r.json():{ok:false}}).catch(function(){return {ok:false}}).then(function(o){if(o&&o.ok&&!o.cho&&!o.kl)C[k]=o;return o})}
var TOP=['p-sale','p-sold','s-hit','mt-hit','mt-st','re-pt','tod-f'];
function onClick(e){if(!ON||sec.classList.contains('d3')||map.getZoom()<13)return;var ga=document.querySelector('#bdgch .kgo[aria-pressed=true]');if(ga)return;
var ly=TOP.filter(function(x){return map.getLayer(x)}),f=ly.length?map.queryRenderedFeatures(e.point,{layers:ly}):[];var dot=window.__bdgCanQh?f.filter(function(x){return x.layer&&/^p-s/.test(x.layer.id)})[0]:null;if(!dot&&f.some(function(x){return x.layer&&/^p-s/.test(x.layer.id)}))return;if(dot){var dc=dot.geometry.coordinates;f=[];e={point:map.project(dc),lngLat:{lng:dc[0],lat:dc[1]}}}var my=++SEQ,pop=window.__bdgPop;if(!pop)return;
setTimeout(function(){if(my!==SEQ||sec.classList.contains('d3'))return;var box;
if(f.length&&pop.isOpen&&pop.isOpen()){var ct=pop.getElement()&&pop.getElement().querySelector('.maplibregl-popup-content');if(!ct)return;var old=ct.querySelector('.qh-in');if(old)old.remove();box=document.createElement('div');box.className='qh-in qh-sub';ct.appendChild(box);box.innerHTML=''}
else{pop.setLngLat(e.lngLat).setHTML('<div class=\'qh-in qh-top\'></div>').addTo(map);box=pop.getElement()&&pop.getElement().querySelector('.qh-in')}
if(!box)return;var TH=map.getZoom()>=16&&window.__bdgThua?window.__bdgThua(e.lngLat.lat,e.lngLat.lng):null;if(window.__bdgCanQh)window.__bdgCanQh(box,TH,dot,e.lngLat,function(){return my===SEQ});if(window.__bdgSnNear)window.__bdgSnNear(e.lngLat.lat,e.lngLat.lng).then(function(s){if(!s||my!==SEQ||!box.isConnected||box.querySelector('.qh-ad'))return;box.querySelectorAll('.qh-no').forEach(function(x){x.remove()});var a=document.createElement('div');a.className='qh-ad';a.textContent=s;box.insertBefore(a,box.firstChild)});function addT(pc){if(!pc||my!==SEQ||!box.isConnected)return;if(pc.snp&&!pc.sn&&!pc.snw){pc.snw=1;pc.snp.then(function(){addT(pc)})}var sb=box.classList.contains('qh-sub');box.querySelectorAll('.qh-th').forEach(function(x){x.remove()});var d=document.createElement('div');d.className='qh-th';d.innerHTML=window.__bdgThuaTxt?window.__bdgThuaTxt(pc,0):'<b>Thửa đất</b> khoảng '+Math.round(pc.m2)+' m²';box.insertBefore(d,box.children[sb?1:2]||null);var ad=window.__bdgAdr?window.__bdgAdr(pc):'';if(ad){box.querySelectorAll('.qh-ad').forEach(function(x){x.remove()});var a=document.createElement('div');a.className='qh-ad'+(pc.snx?' qh-adg':'');a.textContent=ad;box.insertBefore(a,box.children[sb?1:0]||null)}}if(TH)TH.then(addT);(TH||Promise.resolve(null)).then(function(pc){if(!pc&&my===SEQ&&box.isConnected&&!box.children.length)box.innerHTML='<p class=\'qh-no\'>Chạm vào giữa thửa đất để xem số nhà.</p>'});(TH?TH.then(function(){},function(){}):Promise.resolve()).then(function(){return lgLay(e.lngLat,TH)}).then(function H(o){if(o&&o.hoi){o.hoi=0;lgHoi(e.lngLat,function(z){z.lgm=o.lgm;H(z)},1)}if(my!==SEQ||!box.isConnected)return;if(o&&o.cho){H.n=(H.n||0)+1;if(H.n<4)setTimeout(function(){get(e.lngLat).then(H)},H.n*3000);if(H.n>1)return}var sb=box.classList.contains('qh-sub');if(!(o&&o.ok)){(TH||Promise.resolve(null)).then(function(pc){if(my!==SEQ||!box.isConnected)return;if(!pc&&!box.querySelector('.qh-ad'))box.innerHTML=body(o,sb);else if(window.__bdgTd)window.__bdgTd(e.lngLat,box,sb,TH)});return}box.innerHTML=(sb?'<div class=\'qh-lgh\'>Quy hoạch tại điểm này</div>':'')+body(o,sb);if(window.__bdgTd)window.__bdgTd(e.lngLat,box,sb,TH);if(TH)TH.then(addT)})},90)}
function chip(){var ch=document.getElementById('bdgch');if(!ch||BTN)return;BTN=document.createElement('button');BTN.type='button';BTN.className='bdg-c qh-c';BTN.title='Hiện bản đồ quy hoạch và lộ giới';BTN.innerHTML=ICO+'Quy hoạch';
var ga=ch.querySelector('.kgo');if(ga)ch.insertBefore(BTN,ga);else ch.appendChild(BTN);
BTN.onclick=function(){ON=!ON;if(ON){var region=sec.querySelector('#kvp:not([hidden]) .kvp-cl');if(region)region.click();if(window.__bdgXem)window.__bdgXem.hide()}ls('koh_bdg_qh',ON?'1':'0');apply();if(ON&&map.getZoom()<14){var c=map.getCenter();map.easeTo({center:c,zoom:15,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:700})}}}
function init(){map=window.__bdgMap;if(!map){return setTimeout(init,300)}chip();
var go=function(){apply();dkOp();try{new MutationObserver(dkOp).observe(sec,{attributes:true,attributeFilter:['class']})}catch(x){}map.on('zoomend',hint);map.on('click',onClick)};if(map.loaded()||map.isStyleLoaded())go();else map.once('load',go)}
init();
})();



/* v2 20/12: khung gom phan lo gioi (gach cheo), so nha trong thua, khung chuan theo ban ve (KV bdg:thua) */
/* v3 20/12: so do da sua: Mercator du 0,6% chieu Bac-Nam, canh trong phan lo gioi lui ve diem chuyen mau */






(function(){
var sec=document.getElementById('bdg');if(!sec&&!window.__thuaDet)return;
var mq=window.matchMedia?matchMedia('(max-width:700px)'):{matches:false};
function esc(s){return String(s==null?'':s).replace(/[&<>']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;'}[c]})}
var map=null,SEQ=0,SEG=null,TAB=0,EX=[],SNC={};
function nf(v,d){return (Math.round(v*Math.pow(10,d||0))/Math.pow(10,d||0)).toString().replace('.',',')}
function ty(v){if(!v)return '';return v>=1e9?nf(v/1e9,v>=1e10?1:2).replace(/,0+$/,'')+' tỷ':nf(v/1e6)+' triệu'}
function tr(v){return v?nf(v/1e6,1).replace(/,0$/,'')+' triệu/m²':''}
/* ---------- ranh thua tu anh quy hoach z19 (da luu san, khong goi them) ---------- */
var Z=19,N=Math.pow(2,Z),T=256;
function tx(lon){return (lon+180)/360*N}
function ty2(lat){var r=lat*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*N}
function lon2(x){return x/N*360-180}
function lat2(y){var n=Math.PI-2*Math.PI*y/N;return 180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n)))}
function img(u){return new Promise(function(ok){var i=new Image();setTimeout(function(){ok(null)},3000);i.crossOrigin='anonymous';i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=u})}
function dp(pts,eps){if(pts.length<3)return pts;var a=pts[0],b=pts[pts.length-1],mx=0,ix=0;for(var i=1;i<pts.length-1;i++){var p=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,d=Math.abs(dy*p[0]-dx*p[1]+b[0]*a[1]-b[1]*a[0])/L;if(d>mx){mx=d;ix=i}}if(mx>eps){var l=dp(pts.slice(0,ix+1),eps),r=dp(pts.slice(ix),eps);return l.slice(0,-1).concat(r)}return [a,b]}

function dseg(p,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L:0;t=t<0?0:t>1?1:t;return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
function pin(p,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function thCore(D,W,H,sx,sy,mpp,land,kx,ky){
 /* Web Mercator cau: 1 px = mpp; tren ellipsoid WGS84 Dong-Tay x nu/a, Bac-Nam x rho/a (o TP.HCM 1,00012 va 0,99366) */
 var MX=mpp*(kx||1),MY=mpp*(ky||1);function lm(p,q){return Math.hypot((q[0]-p[0])*MX,(q[1]-p[1])*MY)}
 var WH=W*H,lab=new Int32Array(WH),lab2=new Int32Array(WH),id=0,gid=0,G={},RI={},R=[],DX=[1,-1,0,0],DY=[0,0,1,-1];
 function okp(i){var a=D[i*4+3];if(a<150)return false;if(D[i*4]>228&&D[i*4+1]>228&&D[i*4+2]>228)return false;return true}
 function same(i,j){return Math.abs(D[i*4]-D[j*4])+Math.abs(D[i*4+1]-D[j*4+1])+Math.abs(D[i*4+2]-D[j*4+2])<40}
 /* nen xam trong suot = dat thuoc duong quy hoach (lo gioi) */
 function gry(i){var a=D[i*4+3];return a>=6&&a<=48&&Math.abs(D[i*4]-127)<=18&&Math.abs(D[i*4+1]-127)<=18&&Math.abs(D[i*4+2]-127)<=18}
 function wht(i){return D[i*4]>=170&&D[i*4+1]>=170&&D[i*4+2]>=110}
 var MAXPX=Math.round(5000/(mpp*mpp)),GMAX=Math.round(2500/(mpp*mpp));
 function fill(s){id++;var q=[s],P=[];lab[s]=id;while(q.length){var i=q.pop();P.push(i);if(P.length>MAXPX)return null;var x=i%W,y=(i-x)/W;if(x===0||y===0||x===W-1||y===H-1)return null;for(var k=0;k<4;k++){var j=(y+DY[k])*W+x+DX[k];if(lab[j])continue;if(okp(j)&&same(s,j)){lab[j]=id;q.push(j)}}}return RI[id]={id:id,P:P,n:P.length}}
 function gfill(s){gid++;var q=[s],h=0,ok=true;lab2[s]=gid;while(h<q.length){var i=q[h++];if(q.length>GMAX){ok=false;break}var x=i%W,y=(i-x)/W;if(x===0||y===0||x===W-1||y===H-1){ok=false;break}for(var k=0;k<4;k++){var j=(y+DY[k])*W+x+DX[k];if(!lab2[j]&&gry(j)){lab2[j]=gid;q.push(j)}}}return G[gid]={id:gid,ok:ok,P:ok?q:null,n:q.length}}
 function seedAt(x,y){if(x<0||y<0||x>=W||y>=H)return null;var i=y*W+x;if(lab[i]||!okp(i))return null;var f=fill(i);if(!f)return null;f.x=x;f.y=y;f.d=Math.hypot(x-sx,y-sy);return f}
 function ax(P,t){var n=P.length,k,x,y;if(t==null){var mx=0,my=0,a=0,b=0,c=0;for(k=0;k<n;k++){x=P[k]%W;mx+=x;my+=(P[k]-x)/W}mx/=n;my/=n;for(k=0;k<n;k++){x=P[k]%W;y=(P[k]-x)/W-my;x-=mx;a+=x*x;b+=y*y;c+=x*y}t=.5*Math.atan2(2*c,a-b)}var cs=Math.cos(t),sn=Math.sin(t),o={t:t,u0:1e9,u1:-1e9,v0:1e9,v1:-1e9};for(k=0;k<n;k++){x=P[k]%W;y=(P[k]-x)/W;var u=x*cs+y*sn,v=y*cs-x*sn;if(u<o.u0)o.u0=u;if(u>o.u1)o.u1=u;if(v<o.v0)o.v0=v;if(v>o.v1)o.v1=v}o.cp=n/((o.u1-o.u0+1)*(o.v1-o.v0+1));return o}
 function cmp(r){if(!r.A)r.A=ax(r.P);return r.A.cp}
 /* goc hinh chu nhat nho nhat bao vung (on dinh hon PCA voi thua gan vuong) */
 function mar(r){var B=[],P=r.P,k,i,x,y;for(k=0;k<P.length;k++){i=P[k];x=i%W;y=(i-x)/W;if(lab[i-1]!==r.id||lab[i+1]!==r.id||lab[i-W]!==r.id||lab[i+W]!==r.id)B.push(x,y)}var bt=0,ba=1e18;for(var a=0;a<90;a+=3){var t=a*Math.PI/180,cs=Math.cos(t),sn=Math.sin(t),u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(k=0;k<B.length;k+=2){var u=B[k]*cs+B[k+1]*sn,v=B[k+1]*cs-B[k]*sn;if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v}var ar=(u1-u0)*(v1-v0);if(ar<ba){ba=ar;bt=t}}return bt}
 /* quet ra ngoai vung toi 3 px (khong vuot net trang) */
 function near(P,me,hit){var out={},k,d,s,i,x,y,nx,ny,j,h;for(k=0;k<P.length;k++){i=P[k];x=i%W;y=(i-x)/W;for(d=0;d<4;d++)for(s=1;s<=3;s++){nx=x+DX[d]*s;ny=y+DY[d]*s;if(nx<0||ny<0||nx>=W||ny>=H)break;j=ny*W+nx;if(me(j)||wht(j))break;h=hit(j,nx,ny);if(h!==undefined){if(h)out[h.id]=h;break}}}return out}
 function span(P,A,sg,w,tl){var cs=Math.cos(A.t),sn=Math.sin(A.t),lo=1e9,hi=-1e9;for(var k=0;k<P.length;k++){var x=P[k]%W,y=(P[k]-x)/W,u=x*cs+y*sn,v=y*cs-x*sn,o=w?(sg>0?v-A.v1:A.v0-v):(sg>0?u-A.u1:A.u0-u);if(o>tl){var z=w?u:v;if(z<lo)lo=z;if(z>hi)hi=z}}return hi-lo>=.6*(w?A.u1-A.u0:A.v1-A.v0)}
 
 /* dem diem xam giap THANG vung mau thua (chi qua diem pha mau, khong qua net trang) va giap bat ky */
 function dct(P,rid){var cd=0,ct=0,k,i,x,y,d,s,nx,ny,j,gl=lab2[P[0]];for(k=0;k<P.length;k++){i=P[k];x=i%W;y=(i-x)/W;var dr=0,an=0;for(d=0;d<4;d++){var cl=1;for(s=1;s<=3;s++){nx=x+DX[d]*s;ny=y+DY[d]*s;if(nx<0||ny<0||nx>=W||ny>=H)break;j=ny*W+nx;if(lab2[j]===gl)break;if(okp(j)){if(lab[j]===rid){an=1;if(cl)dr=1}break}if(wv(nx,ny)>=.3)cl=0}}if(dr)cd++;if(an)ct++}return [cd,ct]}
 function own(g,r){var c=0,tot=0,k,i,x,y,d,s,nx,ny,j;for(k=0;k<g.P.length;k++){i=g.P[k];x=i%W;y=(i-x)/W;for(d=0;d<4;d++)for(s=1;s<=3;s++){nx=x+DX[d]*s;ny=y+DY[d]*s;if(nx<0||ny<0||nx>=W||ny>=H)break;j=ny*W+nx;if(lab2[j]===g.id||wht(j))break;if(!okp(j))continue;tot++;if(lab[j]===r.id)c++;break}}
  /* phai giap thang vung mau (chuyen mau, khong co net trang o giua) doc phan lon canh chung: o xam sau 1 net trang la thua khac */
  var q=dct(g.P,r.id),ok=tot>=6&&c>=.9*tot&&q[0]>=4&&q[0]>=.5*q[1];return ok}
 /* phan xam ke ben thua, bi chan boi net ranh thua = phan thua nam trong lo gioi */
 function ext(r){if(r.X)return r.X;var S=[],sn=0,adj=near(r.P,function(j){return lab[j]===r.id},function(j){if(!gry(j))return undefined;var g=lab2[j]?G[lab2[j]]:gfill(j);return g.ok?g:null});
  var A=null,tl=1.5/mpp;for(var k in adj){var g=adj[k];if(g.n<8||g.n>2.5*r.n+300)continue;if(!A)A=ax(r.P,mar(r));var B=ax(g.P,A.t),o=[A.u0-B.u0,B.u1-A.u1,A.v0-B.v0,B.v1-A.v1];
   if(Math.max(o[0],o[1],o[2],o[3])*mpp>25)continue;var U=o[0]>tl?-1:o[1]>tl?1:0,V=o[2]>tl?-1:o[3]>tl?1:0;
   if(((o[0]>tl&&o[1]>tl)||(o[2]>tl&&o[3]>tl)||(U&&V&&!(span(g.P,A,U,0,tl)&&span(g.P,A,V,1,tl))))&&!own(g,r))continue;
   S.push(g);sn+=g.n}
  return r.X={S:S,n:sn}}
 var f0=seedAt(sx,sy);if(f0)R.push(f0);
 for(var rr=3;rr<=44&&R.length<8;rr+=3)for(var a=0;a<24;a++){var t=a/24*2*Math.PI,f=seedAt(Math.round(sx+rr*Math.cos(t)),Math.round(sy+rr*Math.sin(t)));if(f)R.push(f)}
 var best=null,i0=sy*W+sx;
 if(!land){best=R.filter(function(r){return r.d<=5&&cmp(r)>=.45}).sort(function(a,b){return a.d-b.d})[0];
  /* cham dung vao phan lo gioi: tim thua ke ben */
  if(!best&&gry(i0)){var g0=lab2[i0]?G[lab2[i0]]:gfill(i0);if(g0.ok){var nb=near(g0.P,function(j){return lab2[j]===g0.id},function(j,nx,ny){if(!okp(j))return undefined;return (lab[j]?RI[lab[j]]:seedAt(nx,ny))||null});for(var kk in nb){var r0=nb[kk];if(cmp(r0)>=.45&&ext(r0).S.indexOf(g0)>=0){best=r0;break}}}}
  if(!best)return null}
 else{if(!R.length)return null;R.forEach(function(r){r.mx=(r.n+ext(r).n)*MX*MY;r.sc=Math.abs(Math.log((r.mx||1)/land))+r.d*.012});
  if(f0&&f0.mx/land>.45&&f0.mx/land<2.2&&cmp(f0)>=.4)best=f0;else{var RR=R.filter(function(r){return cmp(r)>=.4});RR.sort(function(a,b){return a.sc-b.sc});best=RR[0];if(!best||!(best.mx/land>.5&&best.mx/land<2)||best.d>40)return null}}
 var X=ext(best),MU=new Uint8Array(WH);
 function mk(P,v){for(var k=0;k<P.length;k++)MU[P[k]]=v}
 /* dai xam mong (< 0,5 m) doc canh thua: khong tinh lo gioi nhung van la phan thua toi net trang ngoai; cum xam nho o cho giao net thi bo */
 function thin(P){var x0=1e9,x1=-1,y0=1e9,y1=-1;for(var k=0;k<P.length;k++){var x=P[k]%W,y=(P[k]-x)/W;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}var e=Math.max(x1-x0,y1-y0)+1;if(!(e*mpp>=1.5&&P.length<=3.5*e))return false;var q=dct(P,best.id);return q[0]>=4&&q[0]>=.5*q[1]}
 mk(best.P,1);X.S.forEach(function(g,q){mk(g.P,2+q)});
 /* canh trong cua phan lo gioi = canh sat vung vang cua thua */
 function inner(a,b){var c=0;for(var t=.2;t<.85;t+=.15){var x=Math.round(a[0]+(b[0]-a[0])*t),y=Math.round(a[1]+(b[1]-a[1])*t),f=false;for(var dy=-1;dy<=1&&!f;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&lab[yy*W+xx]===best.id){f=true;break}}if(f)c++}return c>=3}
 /* lay them nua net trang quanh vung de khung nam giua net */
 function grow(f){var O=new Uint8Array(WH),i,x,y;for(i=0;i<WH;i++)if(f(MU[i]))O[i]=1;for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){i=y*W+x;if(!MU[i]&&!okp(i)&&(f(MU[i-1])||f(MU[i+1])||f(MU[i-W])||f(MU[i+W])))O[i]=1}return O}
 function trace(M2){var st=-1;for(var j=0;j<WH&&st<0;j++)if(M2[j])st=j;if(st<0)return null;var EX=[1,1,0,-1,-1,-1,0,1],EY=[0,1,1,1,0,-1,-1,-1];
  var cx=st%W,cy=(st-cx)/W,dir=7,pts=[[cx,cy]],guard=0;
  do{var fnd=false;for(var k=0;k<8;k++){var d=(dir+6+k)%8,nx=cx+EX[d],ny=cy+EY[d];if(nx>=0&&ny>=0&&nx<W&&ny<H&&M2[ny*W+nx]){cx=nx;cy=ny;dir=d;fnd=true;break}}if(!fnd)break;pts.push([cx,cy]);guard++}while((cx!==pts[0][0]||cy!==pts[0][1])&&guard<20000);
  if(pts.length>1&&pts[pts.length-1][0]===pts[0][0]&&pts[pts.length-1][1]===pts[0][1])pts.pop();if(pts.length<3)return null;var fi=0,fd=-1;pts.forEach(function(q,i){var d=Math.hypot(q[0]-pts[0][0],q[1]-pts[0][1]);if(d>fd){fd=d;fi=i}});var sp=dp(pts.slice(0,fi+1),2.2).slice(0,-1).concat(dp(pts.slice(fi).concat([pts[0]]),2.2));if(sp.length>1&&sp[0][0]===sp[sp.length-1][0]&&sp[0][1]===sp[sp.length-1][1])sp.pop();for(var it=0;it<3;it++){var o=[];for(var v=0;v<sp.length;v++){var A=sp[(v-1+sp.length)%sp.length],B=sp[v],C=sp[(v+1)%sp.length],a1=Math.atan2(B[1]-A[1],B[0]-A[0]),a2=Math.atan2(C[1]-B[1],C[0]-B[0]),tn=Math.abs(((a2-a1+3*Math.PI)%(2*Math.PI))-Math.PI);if(tn>.32||Math.hypot(C[0]-B[0],C[1]-B[1])>9&&Math.hypot(B[0]-A[0],B[1]-A[1])>9&&tn>.12)o.push(B)}sp=o}if(sp.length<3)return null;sp.push(sp[0]);return refine(pts,sp)}

 
 function wv(x,y){var xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,s=0;if(xi<0||yi<0||xi>=W-1||yi>=H-1)return -1;
  for(var k=0;k<4;k++){var i=((yi+(k>>1))*W+xi+(k&1))*4;s+=Math.min(D[i],D[i+1],D[i+2])*D[i+3]/65025*((k&1)?fx:1-fx)*((k>>1)?fy:1-fy)}return s}
 /* vi tri tam net trang tren tia (px,py)+u*s, s tu s0 (phia trong thua) ra ngoai; null neu khong thay net ro */
 function prof(px,py,ux,uy,s0,s1){var S=[],k,n=Math.round((s1-s0)/.25);for(k=0;k<=n;k++){var w=wv(px+ux*(s0+k*.25),py+uy*(s0+k*.25));if(w<0)return null;S.push(w)}
  var b=Math.min(S[0],S[1],S[2],S[3]);if(b>.5)return null;var cv=S.map(function(v){return Math.max(0,(v-b)/(1-b))}),h=-1;
  for(k=4;k<cv.length;k++)if(cv[k]>=.45){h=k;break}if(h<0)return null;
  var pk=h;while(pk+1<cv.length&&cv[pk+1]>=cv[pk])pk++;var a0=pk,b0=pk;
  while(a0>0&&cv[a0-1]>.08&&cv[a0-1]<=cv[a0]+.02)a0--;while(b0<cv.length-1&&cv[b0+1]>.08&&cv[b0+1]<=cv[b0]+.02)b0++;
  if(a0<2||b0>cv.length-2)return null;var sw=0,ss=0;for(k=a0;k<=b0;k++){sw+=cv[k];ss+=cv[k]*(s0+k*.25)}return sw>0?ss/sw:null}
 /* duong thang qua cac diem (PCA), bo diem lech > .6 px roi khop lai */
 function lfit(Q){for(var r=0;r<2;r++){if(Q.length<2)return null;var mx=0,my=0;Q.forEach(function(z){mx+=z[0];my+=z[1]});mx/=Q.length;my/=Q.length;var xx=0,yy=0,xy=0;Q.forEach(function(z){var dx=z[0]-mx,dy=z[1]-my;xx+=dx*dx;yy+=dy*dy;xy+=dx*dy});var t=.5*Math.atan2(2*xy,xx-yy),c=Math.cos(t),s=Math.sin(t);
   if(r)return {x:mx,y:my,dx:c,dy:s,n:Q.length};Q=Q.filter(function(z){return Math.abs((z[1]-my)*c-(z[0]-mx)*s)<=.6})}}
 function refine(pts,sp){var n=pts.length,V=[],i,e;for(i=0;i<sp.length-1;i++){var k=pts.indexOf(sp[i]);if(k<0)return sp;V.push(k)}
  var m=V.length;if(m<3)return sp;var s=0;for(i=0;i<m;i++){var p=pts[V[i]],q=pts[V[(i+1)%m]];s+=p[0]*q[1]-q[0]*p[1]}var sg=s>0?1:-1;
  function fit(a,b){var len=(b-a+n)%n,mg=Math.min(3,Math.floor(len*.2)),seg=[],P0=pts[a],P1=pts[b],k;for(k=mg;k<=len-mg;k++)seg.push(pts[(a+k)%n]);var D=Math.hypot(P1[0]-P0[0],P1[1]-P0[1])||1,L={x:(P0[0]+P1[0])/2,y:(P0[1]+P1[1])/2,dx:(P1[0]-P0[0])/D,dy:(P1[1]-P0[1])/D,len:D,p0:P0,p1:P1};
   if(seg.length>=5){var mx=0,my=0;seg.forEach(function(z){mx+=z[0];my+=z[1]});mx/=seg.length;my/=seg.length;var xx=0,yy=0,xy=0;seg.forEach(function(z){var dx=z[0]-mx,dy=z[1]-my;xx+=dx*dx;yy+=dy*dy;xy+=dx*dy});var t=.5*Math.atan2(2*xy,xx-yy),cx=Math.cos(t),cy=Math.sin(t);if(cx*L.dx+cy*L.dy<0){cx=-cx;cy=-cy}if(cx*L.dx+cy*L.dy>.94){L.x=mx;L.y=my;L.dx=cx;L.dy=cy}}
   return L}
  var Ls=[];for(e=0;e<m;e++)Ls.push(fit(V[e],V[(e+1)%m]));
  var ch=true;while(ch&&Ls.length>3){ch=false;for(e=0;e<Ls.length;e++){var A=Ls[(e-1+Ls.length)%Ls.length],B=Ls[e],C=Ls[(e+1)%Ls.length];if(B.len<4&&Math.abs(A.dx*C.dy-A.dy*C.dx)>.5){Ls.splice(e,1);ch=true;break}}}
  /* dat canh vao tam net: canh dai do theo phap tuyen; canh ngan giua 2 canh dai gan song song do doc theo 2 canh do (tia cat net gan vuong goc) */
  function put(B,Q,lim,nt){var f=Q.length>=4?lfit(Q):null;if(!f||f.n<Math.max(4,nt*.5))return false;if(f.dx*B.dx+f.dy*B.dy<0){f.dx=-f.dx;f.dy=-f.dy}if(f.dx*B.dx+f.dy*B.dy<Math.cos(lim))return false;B.x=f.x;B.y=f.y;B.dx=f.dx;B.dy=f.dy;return B.ok=true}
  function xl(P,v,L){var cr=v[0]*L.dy-v[1]*L.dx;if(Math.abs(cr)<.05)return null;return ((L.x-P[0])*L.dy-(L.y-P[1])*L.dx)/cr}
  function brd(B,A,C){return B.len<20&&A.len>B.len*1.5&&C.len>B.len*1.5&&Math.abs(A.dx*C.dy-A.dy*C.dx)<.21&&A.dx*C.dx+A.dy*C.dy<0}
  function snap(e,pass){var M=Ls.length,A=Ls[(e-1+M)%M],B=Ls[e],C=Ls[(e+1)%M],Q=[],t,c;if(B.ok)return;
   if(brd(B,A,C)){if(!pass)return;var ux=A.dx-C.dx,uy=A.dy-C.dy,ul=Math.hypot(ux,uy);ux/=ul;uy/=ul;var v=[-uy,ux],P=[B.x-ux*2,B.y-uy*2],ta=xl(P,v,A),tc=xl(P,v,C);if(ta==null||tc==null)return;var t0=Math.min(ta,tc)+1.6,t1=Math.max(ta,tc)-1.6;if(t1-t0<2)return;
    var nt=0;for(t=t0;t<=t1+1e-6;t+=.5){nt++;c=prof(P[0]+v[0]*t,P[1]+v[1]*t,ux,uy,-1.5,6);if(c!=null)Q.push([P[0]+v[0]*t+ux*c,P[1]+v[1]*t+uy*c])}
    var o=[B.dx,B.dy],sv=v[0]*(B.p1[0]-B.p0[0])+v[1]*(B.p1[1]-B.p0[1])<0?-1:1;B.dx=v[0]*sv;B.dy=v[1]*sv;if(!put(B,Q,.61,nt)){B.dx=o[0];B.dy=o[1]}return}
   if(pass)return;var nx=B.dy*sg,ny=-B.dx*sg,a=(B.p0[0]-B.x)*B.dx+(B.p0[1]-B.y)*B.dy,b=(B.p1[0]-B.x)*B.dx+(B.p1[1]-B.y)*B.dy,lo=Math.min(a,b),hi=Math.max(a,b),tm=Math.max(1.5,(hi-lo)*.12),st=B.len<20?.5:1;
   var nt=0;for(t=lo+tm;t<=hi-tm+1e-6;t+=st){nt++;var X=B.x+B.dx*t,Y=B.y+B.dy*t;c=prof(X,Y,nx,ny,-2.5,3.5);if(c!=null)Q.push([X+nx*c,Y+ny*c])}put(B,Q,B.len<20?.35:.21,nt)}
  for(e=0;e<Ls.length;e++)snap(e,0);for(e=0;e<Ls.length;e++)snap(e,1);
  Ls.forEach(function(L){if(!L.ok){L.x+=L.dy*sg*.6;L.y-=L.dx*sg*.6}});
  var out=[];for(e=0;e<Ls.length;e++){var A2=Ls[(e-1+Ls.length)%Ls.length],B2=Ls[e],cr=A2.dx*B2.dy-A2.dy*B2.dx,fb=[(A2.p1[0]+B2.p0[0])/2,(A2.p1[1]+B2.p0[1])/2],pt=null;if(Math.abs(cr)>=.17){var t2=((B2.x-A2.x)*B2.dy-(B2.y-A2.y)*B2.dx)/cr;pt=[A2.x+t2*A2.dx,A2.y+t2*A2.dy]}if(!pt||Math.hypot(pt[0]-fb[0],pt[1]-fb[1])>(A2.ok&&B2.ok&&Math.abs(cr)>.5?9:5))pt=fb;out.push(pt)}
  out.push(out[0]);return out}
 
 function cont(M2){var st=-1;for(var j=0;j<WH&&st<0;j++)if(M2[j])st=j;if(st<0)return null;var EX=[1,1,0,-1,-1,-1,0,1],EY=[0,1,1,1,0,-1,-1,-1];
  var cx=st%W,cy=(st-cx)/W,dir=7,pts=[[cx,cy]],guard=0;
  do{var fnd=false;for(var k=0;k<8;k++){var d=(dir+6+k)%8,nx=cx+EX[d],ny=cy+EY[d];if(nx>=0&&ny>=0&&nx<W&&ny<H&&M2[ny*W+nx]){cx=nx;cy=ny;dir=d;fnd=true;break}}if(!fnd)break;pts.push([cx,cy]);guard++}while((cx!==pts[0][0]||cy!==pts[0][1])&&guard<20000);
  if(pts.length>1&&pts[pts.length-1][0]===pts[0][0]&&pts[pts.length-1][1]===pts[0][1])pts.pop();return pts.length<3?null:pts}
 function pca(R){var n=R.length,mx=0,my=0,xx=0,yy=0,xy=0,i;for(i=0;i<n;i++){mx+=R[i][0];my+=R[i][1]}mx/=n;my/=n;for(i=0;i<n;i++){var dx=R[i][0]-mx,dy=R[i][1]-my;xx+=dx*dx;yy+=dy*dy;xy+=dx*dy}
  var t=.5*Math.atan2(2*xy,xx-yy),c=Math.cos(t),s=Math.sin(t),r=0;for(i=0;i<n;i++){var e=(R[i][1]-my)*c-(R[i][0]-mx)*s;r+=e*e}return {x:mx,y:my,dx:c,dy:s,rms:Math.sqrt(r/n)}}
 /* canh khong co net trang (giap duong, giap vung mau khac): cho chuyen mau that, do duoi diem anh */
 function edg(px,py,ux,uy){var V=[],k,j;for(k=0;k<=16;k++){var x=px+ux*(-1.5+k*.25),y=py+uy*(-1.5+k*.25),xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;if(xi<0||yi<0||xi>=W-1||yi>=H-1)return null;var c=[0,0,0,0];
   for(var q=0;q<4;q++){var i=((yi+(q>>1))*W+xi+(q&1))*4,wq=((q&1)?fx:1-fx)*((q>>1)?fy:1-fy),a=D[i+3];c[0]+=D[i]*a/255*wq;c[1]+=D[i+1]*a/255*wq;c[2]+=D[i+2]*a/255*wq;c[3]+=a*wq}V.push(c)}
  var A=[0,0,0,0],B=[0,0,0,0];for(k=0;k<4;k++){A[k]=(V[0][k]+V[1][k]+V[2][k])/3;B[k]=(V[14][k]+V[15][k]+V[16][k])/3}var d=[B[0]-A[0],B[1]-A[1],B[2]-A[2],B[3]-A[3]],dd=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]+d[3]*d[3];if(dd<900)return null;
  var pl=0;for(k=0;k<=16;k++){var l=((V[k][0]-A[0])*d[0]+(V[k][1]-A[1])*d[1]+(V[k][2]-A[2])*d[2]+(V[k][3]-A[3])*d[3])/dd;if(l>=.5){if(k<3)return null;return -1.5+(k-1+(.5-pl)/((l-pl)||1))*.25}pl=l}return null}
 /* nhu prof nhung cua so quanh dinh dung o 25% dinh (net sat vung mau nhat, vd hong, khong bi keo dai) */
 function prf(px,py,ux,uy,s0,s1){var S=[],k,n=Math.round((s1-s0)/.25);for(k=0;k<=n;k++){var w=wv(px+ux*(s0+k*.25),py+uy*(s0+k*.25));if(w<0)return null;S.push(w)}
  var b=Math.min(S[0],S[1],S[2],S[3]);if(b>.5)return null;var cv=S.map(function(v){return Math.max(0,(v-b)/(1-b))}),h=-1;
  for(k=4;k<cv.length;k++)if(cv[k]>=.45){h=k;break}if(h<0)return null;
  var pk=h;while(pk+1<cv.length&&cv[pk+1]>=cv[pk])pk++;var lo=Math.max(.08,.25*cv[pk]),a0=pk,b0=pk;
  while(a0>0&&cv[a0-1]>lo&&cv[a0-1]<=cv[a0]+.02)a0--;while(b0<cv.length-1&&cv[b0+1]>lo&&cv[b0+1]<=cv[b0]+.02)b0++;
  if(a0<2||b0>cv.length-2)return null;var sw=0,ss=0;for(k=a0;k<=b0;k++){var q=cv[k]-lo*.5;if(q>0){sw+=q;ss+=q*(s0+k*.25)}}return sw>0?ss/sw:null}
 function ring8(M2){var P=cont(M2);if(!P)return null;var n=P.length,i,k,s=0;
  for(i=0;i<n;i++){var a=P[i],b=P[(i+1)%n];s+=a[0]*b[1]-b[0]*a[1]}var sg=s>0?1:-1;
  var GW=[.06,.24,.4,.24,.06],S=[];for(i=0;i<n;i++){var sx=0,sy=0;for(k=-2;k<=2;k++){var z=P[(i+k+n)%n];sx+=z[0]*GW[k+2];sy+=z[1]*GW[k+2]}S.push([sx,sy])}
  var cl=[0];for(i=1;i<=n;i++)cl.push(cl[i-1]+Math.hypot(S[i%n][0]-S[i-1][0],S[i%n][1]-S[i-1][1]));var tot=cl[n];if(tot<6)return null;
  var U=[],h=0;for(var tt=0;tt<tot;tt+=.5){while(cl[h+1]<tt)h++;var f0=(tt-cl[h])/((cl[h+1]-cl[h])||1),pa=S[h],pb=S[(h+1)%n];U.push([pa[0]+(pb[0]-pa[0])*f0,pa[1]+(pb[1]-pa[1])*f0])}
  var nu=U.length,Q0=[];for(i=0;i<nu;i++){var A=U[(i-2+nu)%nu],B=U[(i+2)%nu],tx=B[0]-A[0],ty=B[1]-A[1],tl=Math.hypot(tx,ty);if(!tl)continue;tx/=tl;ty/=tl;var nx=ty*sg,ny=-tx*sg,p=U[i],c=prf(p[0],p[1],nx,ny,-1.5,4);
   var fl=1;if(c==null){fl=0;var e2=edg(p[0],p[1],nx,ny);c=e2==null?.5:e2}Q0.push([p[0]+nx*c,p[1]+ny*c,fl])}
  /* diem khong do duoc net (thuong o cho net khac cham vao canh) nam giua 2 doan co net: bo, khong de thanh canh gia */
  var m0=Q0.length,keep=Q0.map(function(){return 1});if(Q0.some(function(q){return q[2]})){for(i=0;i<m0;i++){if(Q0[i][2]||!Q0[(i-1+m0)%m0][2])continue;var j=i,c0=0;while(!Q0[j%m0][2]&&c0<m0){j++;c0++}if(c0<8)for(k=i;k<j;k++)keep[k%m0]=0}}
  Q0=Q0.filter(function(q,j){return keep[j]});
  var m=Q0.length;if(m<10)return null;
  /* bat dau o diem cong nhat */
  var st=0,bw=-1;for(i=0;i<m;i++){var R=[];for(k=-3;k<=3;k++)R.push(Q0[(i+k+m)%m]);var f=pca(R);if(f.rms>bw){bw=f.rms;st=i}}
  var Q=[];for(i=0;i<=m;i++)Q.push(Q0[(st+i)%m]);
  /* canh khong co net (mep mau co bac thang) cho phep lech nhieu hon */
  function nlf(a,b){var c=0;for(var j=a;j<=b;j++)if(!Q[j][2])c++;return c/(b-a+1)}
  var VI=[];function dpi(a,b){var mx=0,ix=-1,j;for(j=a+1;j<b;j++){var d=dseg(Q[j],Q[a],Q[b]);if(d>mx){mx=d;ix=j}}if(mx>(nlf(a,b)>.5?1.2:.6)){dpi(a,ix);dpi(ix,b)}else VI.push(a)}dpi(0,m);VI.push(m);
  /* doan thang co du diem doi chung */
  function fitI(a,b){var R=Q.slice(a,b+1),f=pca(R),nl=nlf(a,b)>.5,tol=nl?1:.5;for(var r=0;r<2;r++){var R2=R.filter(function(z){return Math.abs((z[1]-f.y)*f.dx-(z[0]-f.x)*f.dy)<tol});if(R2.length<2)break;f=pca(R2);f.n=R2.length;f.R=R2}
   if(!f.R){f.R=R;f.n=R.length}var lo=1e9,hi=-1e9;f.R.forEach(function(z){var t=(z[0]-f.x)*f.dx+(z[1]-f.y)*f.dy;if(t<lo)lo=t;if(t>hi)hi=t});
   var ux=Q[b][0]-Q[a][0],uy=Q[b][1]-Q[a][1];if(f.dx*ux+f.dy*uy<0){f.dx=-f.dx;f.dy=-f.dy;var t0=lo;lo=-hi;hi=-t0}f.lo=lo;f.hi=hi;f.a=a;f.b=b;f.nl=nl;f.ok=f.n>=4&&hi-lo>=1.6&&f.rms<(nl?.6:.35);return f}
  var G=[];for(i=0;i<VI.length-1;i++)G.push(fitI(VI[i],VI[i+1]));
  /* gop 2 canh that lien tiep cung 1 duong */
  var ch=true;while(ch){ch=false;for(i=0;i<G.length-1;i++){var g1=G[i],g2=G[i+1];if(!g1.ok||!g2.ok)continue;if(Math.abs(g1.dx*g2.dy-g1.dy*g2.dx)<.12&&Math.abs((g2.y-g1.y)*g1.dx-(g2.x-g1.x)*g1.dy)<1){var g3=fitI(g1.a,g2.b);if(g3.rms<(g3.nl?.6:.45)&&g3.ok){G.splice(i,2,g3);ch=true;break}}}}
  /* noi vong: canh dau va canh cuoi co the la 1 */
  var E=G.filter(function(g){return g.ok});
  if(E.length>=2){var e1=E[E.length-1],e0=E[0];if(Math.abs(e1.dx*e0.dy-e1.dy*e0.dx)<.12&&Math.abs((e0.y-e1.y)*e1.dx-(e0.x-e1.x)*e1.dy)<1){var R3=Q.slice(e1.a,e1.b+1).concat(Q.slice(e0.a,e0.b+1)),f3=pca(R3);if(f3.rms<.45){if(f3.dx*e1.dx+f3.dy*e1.dy<0){f3.dx=-f3.dx;f3.dy=-f3.dy}
   var lo3=1e9,hi3=-1e9;R3.forEach(function(z){var t=(z[0]-f3.x)*f3.dx+(z[1]-f3.y)*f3.dy;if(t<lo3)lo3=t;if(t>hi3)hi3=t});f3.lo=lo3;f3.hi=hi3;f3.ok=true;f3.R=R3;f3.n=R3.length;E[E.length-1]=f3;E.shift()}}}
  /* bo canh ngan thua: neu bo di ma cac diem cua no van nam sat 2 canh ben (< 0,8 px) thi do chi la cum diem o goc */
  function dl(g,z){return Math.abs((z[1]-g.y)*g.dx-(z[0]-g.x)*g.dy)}
  ch=true;while(ch&&E.length>3){ch=false;for(i=0;i<E.length;i++){var Lq=E.length,B2=E[i],A2=E[(i-1+Lq)%Lq],C2=E[(i+1)%Lq];if(B2.hi-B2.lo>=6)continue;
    var c2=A2.dx*C2.dy-A2.dy*C2.dx,rm=false;
    if(Math.abs(c2)>=.34){rm=B2.R.every(function(z){return Math.min(dl(A2,z),dl(C2,z))<=.8})}
    else rm=dl(A2,[C2.x,C2.y])<1&&B2.R.every(function(z){return Math.min(dl(A2,z),dl(C2,z))<=1});
    if(rm){E.splice(i,1);ch=true;break}}
   if(!ch)for(i=0;i<E.length;i++){var Lr=E.length,g1=E[i],g2=E[(i+1)%Lr];if(Math.abs(g1.dx*g2.dy-g1.dy*g2.dx)<.26&&g1.dx*g2.dx+g1.dy*g2.dy>0&&dl(g1,[g2.x,g2.y])<1.5){var Rm=g1.R.concat(g2.R),fm=pca(Rm);if(fm.rms<(g1.nl&&g2.nl?.6:.4)){fm.nl=g1.nl&&g2.nl;if(fm.dx*g1.dx+fm.dy*g1.dy<0){fm.dx=-fm.dx;fm.dy=-fm.dy}var lm2=1e9,hm2=-1e9;Rm.forEach(function(z){var t=(z[0]-fm.x)*fm.dx+(z[1]-fm.y)*fm.dy;if(t<lm2)lm2=t;if(t>hm2)hm2=t});fm.lo=lm2;fm.hi=hm2;fm.R=Rm;fm.ok=true;fm.n=Rm.length;
     if(i===Lr-1){E[i]=fm;E.shift()}else E.splice(i,2,fm);ch=true;break}}}}
  if(E.length<3)return null;
  var out=[],L=E.length;function at(g,t){return [g.x+g.dx*t,g.y+g.dy*t]}
  for(i=0;i<L;i++){var A1=E[(i-1+L)%L],B1=E[i],ea=at(A1,A1.hi),eb=at(B1,B1.lo),cr=A1.dx*B1.dy-A1.dy*B1.dx,gap=Math.hypot(eb[0]-ea[0],eb[1]-ea[1]),pt=null;
   if(Math.abs(cr)>=.17){var t1=((B1.x-A1.x)*B1.dy-(B1.y-A1.y)*B1.dx)/cr,t2=((B1.x-A1.x)*A1.dy-(B1.y-A1.y)*A1.dx)/cr;pt=[A1.x+t1*A1.dx,A1.y+t1*A1.dy];
    if(Math.hypot(pt[0]-(ea[0]+eb[0])/2,pt[1]-(ea[1]+eb[1])/2)>Math.max(3,gap+1.5)||t1<A1.hi-2.5||t2>B1.lo+2.5)pt=null}
   if(pt)out.push(pt);else{out.push(ea);out.push(eb)}}
  out.push(out[0]);if(globalThis.DBG5)globalThis.DBG5.push({P:P,Q:Q,RU:E.map(function(g){return [at(g,g.lo),at(g,g.hi)]})});return out}
 
 function fix6(R){if(!R||R.length<5)return R;var P=R.slice(0,-1),n,i,j,k,ch;
  function sub(a,b){return [a[0]-b[0],a[1]-b[1]]}function len(v){return Math.hypot(v[0],v[1])}function nrm(v){var l=len(v)||1;return [v[0]/l,v[1]/l]}
  function crs(a,b){return a[0]*b[1]-a[1]*b[0]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]}
  function sa(Q){var s=0;for(var q=0;q<Q.length;q++){var a=Q[q],b=Q[(q+1)%Q.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2}
  function xln(p,d,q,e){var c=crs(d,e);if(Math.abs(c)<1e-6)return null;var t=crs(sub(q,p),e)/c;return [p[0]+d[0]*t,p[1]+d[1]*t]}
  function pix(v){var x=Math.round(v[0]),y=Math.round(v[1]);return x<1||y<1||x>=W-1||y>=H-1?-1:y*W+x}
  function mine(q){return q>=0&&(lab[q]===best.id||MU[q]>0)}
  function fgn(q){return q>=0&&okp(q)&&!mine(q)}
  /* manh mau nho bi net khep lai (mui hep) khong tinh la thua khac */
  function big(q){if(!fgn(q))return false;var f=lab[q]?RI[lab[q]]:fill(q);return !f||f.n>60}
  /* dinh lot trong vung mau (khong o net, khong o cho chuyen mau) */
  function off(v){var q=pix(v);return q>=0&&okp(q)&&wv(v[0],v[1])<.2}
  /* trong da giac nho: dem diem mau thua khac / diem mau thua minh */
  function cnt(Q){var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,f=0,o=0;Q.forEach(function(v){x0=Math.min(x0,v[0]);x1=Math.max(x1,v[0]);y0=Math.min(y0,v[1]);y1=Math.max(y1,v[1])});
   for(var y=Math.ceil(y0);y<=y1;y++)for(var x=Math.ceil(x0);x<=x1;x++){var ins=false;for(var a=0,b=Q.length-1;a<Q.length;b=a++){if((Q[a][1]>y)!==(Q[b][1]>y)&&x<(Q[b][0]-Q[a][0])*(y-Q[a][1])/(Q[b][1]-Q[a][1])+Q[a][0])ins=!ins}
    if(!ins)continue;var q=pix([x,y]);if(fgn(q))f++;else if(q>=0&&lab[q]===best.id)o++}return [f,o]}
  function mw(a,b){var L=len(sub(b,a)),m=Math.max(4,Math.ceil(L/.25)),s=0,c=0;for(var q=Math.round(m*.15);q<=m-Math.round(m*.15);q++){var w=wv(a[0]+(b[0]-a[0])*q/m,a[1]+(b[1]-a[1])*q/m);if(w>=0){s+=w;c++}}return c?s/c:0}
  /* tam net tuong 2 ben long ranh, tu diem cc theo huong (dx,dy) */
  function wal(cc,dx,dy){var bw=-1,bt=0,t,w;for(t=.25;t<=3.25;t+=.125){w=wv(cc[0]+dx*t,cc[1]+dy*t);if(w>bw){bw=w;bt=t}}if(bw<.45)return null;var sw=0,st=0;for(t=Math.max(.25,bt-1);t<=bt+1.001;t+=.125){w=wv(cc[0]+dx*t,cc[1]+dy*t);if(w>=.5*bw){sw+=w;st+=w*t}}return sw?[cc[0]+dx*st/sw,cc[1]+dy*st/sw]:null}
  /* duong tuong: khop thang neu du dai, khong thi qua trung binh diem tuong theo huong canh cu */
  function wln(Wp,p0,d0){if(Wp.length<3)return [p0,d0];var f=pca(Wp),lo=1e9,hi=-1e9;Wp.forEach(function(z){var t=(z[0]-f.x)*f.dx+(z[1]-f.y)*f.dy;lo=Math.min(lo,t);hi=Math.max(hi,t)});
   if(hi-lo>=3&&f.rms<.35){var d=[f.dx,f.dy];if(dot(d,d0)<0)d=[-d[0],-d[1]];return [[f.x,f.y],d]}return [[f.x,f.y],d0]}
  function dl2(z,L){return Math.abs(crs(sub(z,L[0]),L[1]))}
  var sg=sa(P)>0?1:-1;
  /* 1) dau hep */
  for(i=0;i<P.length&&P.length>3;i++){n=P.length;var a0=P[(i-1+n)%n],p=P[i],q2=P[(i+1)%n],b0=P[(i+2)%n],cap=len(sub(q2,p));if(cap>=4.5||cap<.3)continue;
   var lA=len(sub(p,a0)),lC=len(sub(b0,q2));if(lA<2||lC<2)continue;var dA=nrm(sub(p,a0)),dC=nrm(sub(b0,q2));if(dot(dA,dC)>-.8)continue;
   
   if(crs(dA,sub(q2,p))*sg<=0||crs(sub(q2,p),dC)*sg<=0)continue;
   var m=nrm([dA[0]-dC[0],dA[1]-dC[1]]),nx=-m[1],ny=m[0],c=[(p[0]+q2[0])/2,(p[1]+q2[1])/2],c0=c,go=0,WL=[],WR=[];
   for(var s=0;s<64;s++){var cc=[c[0]+m[0]*.25,c[1]+m[1]*.25],bt=0,bw=9,t;
    for(t=-.75;t<=.7501;t+=.125){var w=wv(cc[0]+nx*t,cc[1]+ny*t);if(w>=0&&w<bw){bw=w;bt=t}}
        if(bw>=.5){break}cc=[cc[0]+nx*bt,cc[1]+ny*bt];if(big(pix(cc))){break}
    var L1=0,L2=0;for(t=.5;t<=3.001;t+=.25){L1=Math.max(L1,wv(cc[0]+nx*t,cc[1]+ny*t));L2=Math.max(L2,wv(cc[0]-nx*t,cc[1]-ny*t))}
    if(L1<.45||L2<.45){break}c=cc;go++;var wl=wal(cc,nx,ny),wr=wal(cc,-nx,-ny);if(wl)WL.push(wl);if(wr)WR.push(wr)}
   if(go<3)continue;
   var E=[c[0]+m[0]*.6,c[1]+m[1]*.6],sp=dot(sub(p,c0),[nx,ny])>0,wp2=wln(sp?WL:WR,p,dA),wq2=wln(sp?WR:WL,q2,dC),X=xln(wp2[0],wp2[1],wq2[0],wq2[1]),nv,tE=dot(sub(E,c0),m);
   /* canh dai giu nguyen duong da do; canh ngan lay theo tuong do trong long ranh */
   var lp=lA>=6?[p,dA]:wp2,lq=lC>=6?[q2,dC]:wq2;
   if(X&&dot(sub(X,c0),m)>0&&dot(sub(X,c0),m)<tE+6&&dl2(X,lp)<.8&&dl2(X,lq)<.8)nv=[X];
   else{var e1=xln(lp[0],lp[1],E,[nx,ny]),e2=xln(lq[0],lq[1],E,[nx,ny]);if(!e1||!e2||dot(sub(e1,p),m)<-.2||dot(sub(e2,q2),m)<-.2)continue;nv=len(sub(e1,e2))<.8?[[(e1[0]+e2[0])/2,(e1[1]+e2[1])/2]]:[e1,e2];
    /* dau hep ma 2 net nhap lai thanh 1 (qua diem cuoi van trang, khong phai net ngang mong) thi them mui nhon */
    if(nv.length===2&&len(sub(e1,e2))<3.2){var wp=0;for(var tq=-.5;tq<=.501;tq+=.25)wp=Math.max(wp,wv(E[0]+m[0]*1.5+nx*tq,E[1]+m[1]*1.5+ny*tq));if(wp>=.5)nv=[e1,[(e1[0]+e2[0])/2+m[0]*1.2,(e1[1]+e2[1])/2+m[1]*1.2],e2]}}
   if(nv.some(function(v){return len(sub(v,c0))>17}))continue;
   if(i===n-1){P.splice(i,1);P.splice(0,1);Array.prototype.push.apply(P,nv)}else{var arg=[i,2].concat(nv);Array.prototype.splice.apply(P,arg)}
   i+=nv.length-1}
  /* 2) canh ngan lech net */
  n=P.length;var NV={};
  for(i=0;i<n;i++){var u=P[i],v2=P[(i+1)%n],L=len(sub(v2,u));if(L<2||L>=9)continue;if(!off(u)&&!off(v2))continue;
   var pa=P[(i-1+n)%n],pb=P[(i+2)%n];if(len(sub(u,pa))<2||len(sub(pb,v2))<2)continue;var dP=nrm(sub(u,pa)),dN=nrm(sub(pb,v2)),w0=mw(u,v2),d0=nrm(sub(v2,u)),mid=[(u[0]+v2[0])/2,(u[1]+v2[1])/2],bst=null,bv=w0;
   for(var an=-45;an<=45;an+=3){var ca=Math.cos(an*Math.PI/180),sn=Math.sin(an*Math.PI/180),dd=[d0[0]*ca-d0[1]*sn,d0[0]*sn+d0[1]*ca],nn=[-dd[1],dd[0]];
    for(var of=-2;of<=2.001;of+=.25){var pt=[mid[0]+nn[0]*of,mid[1]+nn[1]*of],u2=xln(pa,dP,pt,dd),v3=xln(v2,dN,pt,dd);if(!u2||!v3)continue;
     if(len(sub(u2,u))>3||len(sub(v3,v2))>3||len(sub(v3,u2))<1.5||dot(sub(v3,u2),d0)<=0)continue;var w2=mw(u2,v3);if(w2>bv){bv=w2;bst=[u2,v3]}}}
   if(bst&&bv>=Math.max(.6,w0+.2)&&!off(bst[0])&&!off(bst[1])){P[i]=bst[0];P[(i+1)%n]=bst[1];NV[i]=NV[(i+1)%n]=1}}
  /* 3) cum canh ngan o goc */
  ch=true;var guard=0;while(ch&&guard++<20){ch=false;n=P.length;if(n<5)break;
   for(i=0;i<n;i++){var A0=P[i],A1=P[(i+1)%n];if(len(sub(A1,A0))<6)continue;
    var run=[],jj=(i+1)%n;while(run.length<4){var e0=P[jj],e3=P[(jj+1)%n];if(len(sub(e3,e0))>=6)break;run.push(jj);jj=(jj+1)%n}
    if(!run.length||run.length>=4)continue;var C0=P[jj],C1=P[(jj+1)%n];if(len(sub(C1,C0))<6)continue;
    var da=nrm(sub(A1,A0)),dc=nrm(sub(C1,C0));if(Math.abs(crs(da,dc))<.42)continue;var X2=xln(A0,da,C0,dc);if(!X2)continue;
    
    if(dot(sub(X2,A1),da)<-2||dot(sub(X2,C0),dc)>2)continue;
    var V=[];for(k=(i+1)%n;;k=(k+1)%n){V.push(P[k]);if(k===jj)break}
    var far=0;V.forEach(function(z){far=Math.max(far,len(sub(z,X2)))});if(far>9)continue;
    /* 1 canh ngan cat goc gon (vat goc that, goc X nam ngoai net) thi giu; goc X nam tren net trang (cho 2 net gap nhau), chop vuot qua goc hoac cum >= 2 canh ngan thi gom */
    if(V.length===2){var ov=dot(sub(V[0],X2),da)>.5||dot(sub(V[1],X2),dc)<-.5;if(!ov&&wv(X2[0],X2[1])<.6)continue}
    /* cac canh ngan nam tren net trang that (bac thang that) ma duong moi qua X lai cat qua mau thi giu */
    var wr=0,lr=0;for(k=0;k<V.length-1;k++){var L3=len(sub(V[k+1],V[k]));wr+=mw(V[k],V[k+1])*L3;lr+=L3}wr=lr?wr/lr:0;
    var la=len(sub(X2,V[0])),lc=len(sub(V[V.length-1],X2)),wn=((la>=1?mw(V[0],X2)*la:0)+(lc>=1?mw(X2,V[V.length-1])*lc:0))/Math.max(1,(la>=1?la:0)+(lc>=1?lc:0));
    if(wr>=.55&&wn<wr-.25)continue;
    var poly=V.concat([X2]);if(Math.abs(sa(poly))>25)continue;var cf=cnt(poly);if(cf[0]>=2||cf[1]>8)continue;
    var keep=[];for(k=0;k<n;k++){var inr=false;for(var z=0;z<V.length;z++)if(P[k]===V[z])inr=true;if(!inr)keep.push(k)}
    var NP=[],put=false;for(k=0;k<n;k++){var isV=V.indexOf(P[k])>=0;if(isV){if(!put){NP.push(X2);put=true}}else NP.push(P[k])}
    P=NP;ch=true;break}}
  /* bo dinh trung / thang hang */
  ch=true;while(ch&&P.length>3){ch=false;n=P.length;for(i=0;i<n;i++){var pp=P[(i-1+n)%n],cu=P[i],nx2=P[(i+1)%n];var dd2=dseg(cu,pp,nx2);if(len(sub(cu,pp))<.3||dd2<.12||dd2<.4&&Math.min(len(sub(cu,pp)),len(sub(nx2,cu)))<4){P.splice(i,1);ch=true;break}}}
  if(P.length<3)return R;P.push(P[0]);return P}
 
 function orth(R){if(!R||R.length<5)return R;var P=R.slice(0,-1),n=P.length,i,it;
  function sb(a,b){return [a[0]-b[0],a[1]-b[1]]}function dt(a,b){return a[0]*b[0]+a[1]*b[1]}function cr(a,b){return a[0]*b[1]-a[1]*b[0]}function ln(v){return Math.hypot(v[0],v[1])}
  function mws(a,b){var l=ln(sb(b,a)),m=Math.max(4,Math.ceil(l/.25)),s=0,c=0;for(var q=Math.round(m*.2);q<=m-Math.round(m*.2);q++){var w=wv(a[0]+(b[0]-a[0])*q/m,a[1]+(b[1]-a[1])*q/m);if(w>=0){s+=w;c++}}return c?s/c:0}
  function sa(Q){var s=0;for(var q=0;q<Q.length;q++){var a=Q[q],b=Q[(q+1)%Q.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2}
  var EL=[];for(i=0;i<n;i++){var a=P[i],b=P[(i+1)%n],v=sb(b,a),l=ln(v);EL.push({a:a,l:l,d:l?[v[0]/l,v[1]/l]:[1,0],w:l>=2?mws(a,b):0})}
  /* huong chuan = cac canh dai nam tren net trang (va huong vuong goc voi chung) */
  var RF=[];EL.forEach(function(e){if(e.l>=16&&e.w>=.5)RF.push(e.d)});if(!RF.length)return R;
  function near(d){var bd=null,bc=1;RF.forEach(function(r){[r,[-r[1],r[0]]].forEach(function(u){var c=Math.abs(cr(d,u));if(c<bc){bc=c;bd=dt(d,u)>=0?u:[-u[0],-u[1]]}})});return [bd,bc]}
  var LN=EL.map(function(e){return {p:e.a,d:e.d,s:0}}),ns=0;
  for(i=0;i<n;i++){var e=EL[i];if(e.l<2.5||e.l>=16||e.w<.6)continue;var nr=near(e.d),u=nr[0],sn=nr[1];
   if(!u||sn<.004||sn>Math.sin((e.l<8?15:e.l<12?12:9)*Math.PI/180))continue;
   var b2=P[(i+1)%n],m=[(e.a[0]+b2[0])/2,(e.a[1]+b2[1])/2],nn=[-u[1],u[0]],ta=dt(sb(e.a,m),u),tb=dt(sb(b2,m),u),S=[],bw=-1;
   for(var of=-1;of<=1.001;of+=.125){var c0=[m[0]+nn[0]*of,m[1]+nn[1]*of],w=mws([c0[0]+u[0]*ta,c0[1]+u[1]*ta],[c0[0]+u[0]*tb,c0[1]+u[1]*tb]);S.push([of,w]);if(w>bw)bw=w}
   /* lech ngang ca canh duoi 1 px (nho hon do phan giai ban do) thi dat thang neu net trang khong kem ro; lech hon thi chi dat thang khi duong thang trang ro hon */
   if(bw<.6||bw<e.w+(e.l*sn<=1?-.02:.02))continue;
   /* giua vung trang nhat */
   var so=0,sc=0;S.forEach(function(z){if(z[1]>=bw-.03){so+=z[0];sc++}});var bo=so/sc;
   LN[i]={p:[m[0]+nn[0]*bo,m[1]+nn[1]*bo],d:u,s:1};ns++}
  if(!ns)return R;
  function X(A,B){var c=cr(A.d,B.d);if(Math.abs(c)<.17)return null;var t=cr(sb(B.p,A.p),B.d)/c;return [A.p[0]+A.d[0]*t,A.p[1]+A.d[1]*t]}
  var NP=null;
  for(it=0;it<=n;it++){var bad=-1;NP=[];
   for(i=0;i<n;i++){var A=LN[(i-1+n)%n],B=LN[i];if(!A.s&&!B.s){NP.push(P[i]);continue}var x=X(A,B);if(!x||ln(sb(x,P[i]))>1.6){bad=i;break}NP.push(x)}
   if(bad<0)break;
   /* dinh loi: bo dat thang canh ngan hon trong 2 canh ke */
   var ia=(bad-1+n)%n,ib=bad,la=LN[ia].s?EL[ia].l:1e9,lb=LN[ib].s?EL[ib].l:1e9,ir=la<=lb?ia:ib;LN[ir]={p:EL[ir].a,d:EL[ir].d,s:0};NP=null}
  if(!NP||!LN.some(function(z){return z.s}))return R;
  var A0=Math.abs(sa(P)),A1=Math.abs(sa(NP));if(!A0||Math.abs(A1-A0)/A0>.04)return R;
  /* khong tu cat */
  function sx(p1,p2,p3,p4){var d1=cr(sb(p2,p1),sb(p3,p1)),d2=cr(sb(p2,p1),sb(p4,p1)),d3=cr(sb(p4,p3),sb(p1,p3)),d4=cr(sb(p4,p3),sb(p2,p3));return d1*d2<0&&d3*d4<0}
  for(i=0;i<n;i++)for(var j=i+2;j<n;j++){if(i===0&&j===n-1)continue;if(sx(NP[i],NP[(i+1)%n],NP[j],NP[(j+1)%n]))return R}
  if(globalThis.DBG9)globalThis.DBG9.push({n:LN.filter(function(z){return z.s}).length});
  NP.push(NP[0]);return NP}
 function area(r){var s=0;for(var i=0;i<r.length-1;i++)s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(s)/2}
 function dring(p,r){var d=1e9;for(var i=0;i<r.length-1;i++)d=Math.min(d,dseg(p,r[i],r[i+1]));return d}
 var As=0,ls=[],ln=[],lL=0;
 X.S.forEach(function(g,q){var rs=trace(grow(function(v){return v===2+q})),a=0,L=[],IE=[],l=0;if(rs){rs[rs.length-1]=rs[0];a=area(rs)*MX*MY;for(var e=0;e<rs.length-1;e++)if(inner(rs[e],rs[e+1])){IE.push(e);L.push([rs[e],rs[e+1]]);l+=lm(rs[e],rs[e+1])}}
  /* bo mau xam vun (khe giua 2 net, goc giao net): phai co canh trong, rong >= 2,5 m2, sau >= 0,5 m */
  if(!rs||a<2.5||l<1.5||a/l<.5){mk(g.P,thin(g.P)?250:0);return}
  /* canh trong (giap phan vang) khong co net trang: duong ve da lan qua diem anh pha mau ~0,6 px; lui ve dung cho chuyen mau theo do phu that cua diem anh do */
  var nv=rs.length-1,SH=[],sv=0;for(e=0;e<nv;e++){SH.push([0,0]);sv+=rs[e][0]*rs[e+1][1]-rs[e+1][0]*rs[e][1]}var sg=sv>0?1:-1;
  IE.forEach(function(e){var p=rs[e],u=rs[e+1],dx=u[0]-p[0],dy=u[1]-p[1],LL=Math.hypot(dx,dy)||1,ox=dy/LL*sg,oy=-dx/LL*sg,cs=0,cn=0,ns=Math.max(3,Math.floor(LL));
   for(var k=0;k<=ns;k++){var t=.15+.7*k/ns,x=Math.round(p[0]+dx*t-ox*.6),y=Math.round(p[1]+dy*t-oy*.6);if(x<0||y<0||x>=W||y>=H)continue;var i=y*W+x,al=D[i*4+3];cn++;if(lab[i]===best.id)cs+=1;else if(wht(i)&&al>=150)cs+=.5;else if(al>=150)cs+=1;else if(!gry(i)&&al>26)cs+=Math.min(1,(al-26)/153)}
   var sh=cn?Math.min(1.1,.1+cs/cn):.6;[e,(e+1)%nv].forEach(function(v){SH[v][0]-=ox*sh;SH[v][1]-=oy*sh})});
  for(e=0;e<nv;e++){rs[e][0]+=SH[e][0];rs[e][1]+=SH[e][1]}a=area(rs)*MX*MY;l=0;L.forEach(function(z){l+=lm(z[0],z[1])});
  As+=a;lL+=l;ls.push(rs);ln=ln.concat(L)});
 var M0=grow(function(v){return v>0}),ring=orth(fix6(ring8(M0))||trace(M0));if(!ring)return null;
 var A2=area(ring)*MX*MY;
 var ed=[];for(var e=0;e<ring.length-1;e++){var P1=ring[e],P2=ring[e+1],len=lm(P1,P2);if(len>=1.6)ed.push({m:len,c:[(P1[0]+P2[0])/2,(P1[1]+P2[1])/2],r:Math.atan2(P2[1]-P1[1],P2[0]-P1[0])*180/Math.PI})}
 As=Math.min(As,A2*.95);
 
 (function(){function vg(x,y){if(x<0||y<0||x>=W||y>=H)return 0;var i=(y*W+x)*4;return D[i+3]>=150&&!(D[i]>=205&&D[i+1]>=205&&D[i+2]>=150)?1:0}
  function vb(x,y){var a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b;return vg(a,b)*(1-f)*(1-g)+vg(a+1,b)*f*(1-g)+vg(a,b+1)*(1-f)*g+vg(a+1,b+1)*f*g}
  var n=ring.length-1,s=0,i,t,k,S=[],nong=0,sl=0;for(i=0;i<n;i++)s+=ring[i][0]*ring[i+1][1]-ring[i+1][0]*ring[i][1];var sg=s>0?1:-1;
  for(i=0;i<n;i++){var a=ring[i],b=ring[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L*mpp<1.5)continue;var ux=dx/L,uy=dy/L,nx=-uy*sg,ny=ux*sg,Q=[],m=Math.min(2.5,L*.2),xa=0,xm=0;
   for(t=m;t<=L-m;t+=.5){var g=24;for(k=0;k<=24;k+=.125)if(vb(a[0]+ux*t+nx*k,a[1]+uy*t+ny*k)>=.5){g=k;break}Q.push(g);var c=0;for(k=2;k<=7;k++){var X0=Math.round(a[0]+ux*t-nx*k),Y0=Math.round(a[1]+uy*t-ny*k);if(X0>=0&&Y0>=0&&X0<W&&Y0<H){var j=(Y0*W+X0)*4;if(D[j+3]>=6&&D[j+3]<=48&&Math.abs(D[j]-127)<=18)c++}}xm++;if(c>=3)xa++}
   if(!xm)continue;Q.sort(function(p,q){return p-q});var g5=Q[Q.length>>1]*mpp;if(g5>.3&&g5<=2&&(Q[Math.floor(Q.length*.75)]-Q[Math.floor(Q.length*.25)])*mpp<.8&&xa/xm>=.5){var h=(g5-.15)/mpp;S.push([a,b,[b[0]+nx*h,b[1]+ny*h],[a[0]+nx*h,a[1]+ny*h]]);nong+=(g5-.15)*L*mpp;sl+=L*mpp}}
  if(S.length&&nong>As&&(As<1||As/lL<=2)){As=Math.min(nong,A2*.95);lL=sl;ls=S.map(function(z){return [z[0],z[1],z[2],z[3],z[0]]});ln=S.map(function(z){return [z[3],z[2]]})}})();
 return {ring:ring,m2:A2,ed:ed,lg:As>=1?{m2:As,rings:ls,ln:ln,d:lL>=1?As/lL:0}:null,g0:best.n*MX*MY}}
function parcel(lat,lon,land){
 var ex=exact(lat,lon);if(ex)return Promise.resolve(ex);
 var fx=tx(lon),fy=ty2(lat),X0=Math.floor(fx)-1,Y0=Math.floor(fy)-1,W=T*3,H=T*3;
 var L=[];for(var dy=0;dy<3;dy++)for(var dx=0;dx<3;dx++)L.push([dx,dy,img('/qht/bandoso/'+Z+'/'+(X0+dx)+'/'+(Y0+dy))]);
 return Promise.all(L.map(function(x){return x[2]})).then(function(ims){
  var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d',{willReadFrequently:true});var got=0;
  ims.forEach(function(im,k){if(im){g.drawImage(im,L[k][0]*T,L[k][1]*T);got++}});if(got<5)return null;
  var D;try{D=g.getImageData(0,0,W,H).data}catch(e){return null}
  var e2=.00669437999014,sn=Math.sin(lat*Math.PI/180),w2=1-e2*sn*sn;
  var r=thCore(D,W,H,Math.round((fx-X0)*T),Math.round((fy-Y0)*T),40075016.686*Math.cos(lat*Math.PI/180)/N/T,land,1/Math.sqrt(w2),(1-e2)/Math.pow(w2,1.5));if(!r)return null;r.land=land||0;
  function ll(p){return [lon2(X0+(p[0]+.5)/T),lat2(Y0+(p[1]+.5)/T)]}
  r.ring=r.ring.map(ll);r.ed.forEach(function(e){e.c=ll(e.c)});if(r.lg){r.lg.rings=r.lg.rings.map(function(q){return q.map(ll)});r.lg.ln=r.lg.ln.map(function(s){return s.map(ll)})}
  return r})}

function exact(lat,lon){for(var i=0;i<EX.length;i++){var e=EX[i];if(e&&e.ring&&pin([lon,lat],e.ring))return JSON.parse(JSON.stringify(e))}return null}
/* ---------- so nha tu ban do so nha rieng (R2 snt/16) ---------- */
function snGet(lat,lon){var k=lat.toFixed(5)+','+lon.toFixed(5);if(SNC[k])return SNC[k];var p=fetch('/api/ban-do-gia/sonha?lat='+lat.toFixed(6)+'&lon='+lon.toFixed(6)).then(function(r){return r.ok?r.json():null}).catch(function(){return null}),to=new Promise(function(ok){setTimeout(function(){ok(null)},15000)});return SNC[k]=Promise.race([p,to]).then(function(o){if(!o||!o.ok){delete SNC[k];return null}return o})}
function snPick(pc,S,lat,lon){if(!pc||pc.sn||!S||!S.p)return;var c=Math.cos(lat*Math.PI/180),M=111320,ins=[],nb=null,bd=1e9;function xy(q){return [(q[0]-lon)*M*c,(q[1]-lat)*M]}var R=pc.ring.map(xy);
 var ins2=[],nb2=null,bd2=1e9;S.p.forEach(function(q){var s=String(q[0]||'').trim(),k=q[1];if(k===2)s=s.replace(/[ ?]+$/,'');if((k!==1&&k!==2)||!/^[0-9]/.test(s)||/[?~]/.test(s))return;var p=xy([q[2],q[3]]),i=pin(p,R);if(!i){var d=1e9;for(var j=0;j<R.length-1;j++)d=Math.min(d,dseg(p,R[j],R[j+1]));i=d<=1.2}
  if(i){var A=k===1?ins:ins2;if(!A.some(function(z){return z[0]===s}))A.push([s,q[4]||''])}else{var dd=Math.hypot(p[0],p[1]);if(k===1){if(dd<bd){bd=dd;nb=[s,q[4]||'']}}else if(dd<bd2){bd2=dd;nb2=[s,q[4]||'']}}});
 if(ins.length){pc.sn=ins.slice(0,3);pc.snx=0}else if(ins2.length){pc.sn=ins2.slice(0,3);pc.snx=0}else if(nb&&bd<=15){pc.sn=[nb];pc.snx=1}else if(nb2&&bd2<=15){pc.sn=[nb2];pc.snx=1}}
function adr(pc){if(!pc||!pc.sn||!pc.sn.length)return '';var g={},o=[];pc.sn.forEach(function(z){var k=z[1]||'';if(!g[k]){g[k]=[];o.push(k)}g[k].push(z[0])});var s=o.map(function(k){return g[k].join(', ')+(k?' '+k:'')}).join(' · ');return pc.snx?'Gần số '+s:(o.length===1&&!o[0]?'Số '+s:s)}
window.__bdgAdr=adr;
window.__bdgSnNear=function(lat,lon){return snGet(lat,lon).then(function(S){if(!S||!S.p)return '';var c=Math.cos(lat*Math.PI/180),M=111320,b1=null,d1=9,b2=null,d2=9;S.p.forEach(function(q){var s=String(q[0]||'').trim(),k=q[1];if(k===2)s=s.replace(/[ ?]+$/,'');if((k!==1&&k!==2)||!/^[0-9]/.test(s)||/[?~]/.test(s))return;var d=Math.hypot((q[2]-lon)*M*c,(q[3]-lat)*M);if(k===1&&d<d1){d1=d;b1=[s,q[4]||'']}else if(k===2&&d<d2){d2=d;b2=[s,q[4]||'']}});var b=b1||b2;return b?b[0]+(b[1]?' '+b[1]:''):''})};
/* cho dat so nha: trong thua, xa cac so do canh */
function lblAt(p){var R=p.ring,o=R[0],c=Math.cos(o[1]*Math.PI/180),M=111320;function xy(q){return [(q[0]-o[0])*M*c,(q[1]-o[1])*M]}
 var P=R.map(xy),Lp=p.ed.map(function(e){return xy(e.c)}),G=p.lg?(p.lg.rings||[]).map(function(r){return r.map(xy)}):[],x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 P.forEach(function(q){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])});
 var best=null,bs=-1;for(var i=1;i<16;i++)for(var j=1;j<16;j++){var q=[x0+(x1-x0)*i/16,y0+(y1-y0)*j/16];if(!pin(q,P)||G.some(function(g){return pin(q,g)}))continue;var dl=1e9;Lp.forEach(function(z){dl=Math.min(dl,Math.hypot(z[0]-q[0],z[1]-q[1]))});var de=1e9;for(var e=0;e<P.length-1;e++)de=Math.min(de,dseg(q,P[e],P[e+1]));var s=Math.min(dl,de*2.2);if(s>bs){bs=s;best=q}}
 return best?[o[0]+best[0]/(M*c),o[1]+best[1]/M]:null}
function fit(pc,du){try{if(map.getMaxZoom()<20)map.setMaxZoom(20)}catch(x){}var bb=[180,90,-180,-90];pc.ring.forEach(function(q){bb=[Math.min(bb[0],q[0]),Math.min(bb[1],q[1]),Math.max(bb[2],q[0]),Math.max(bb[3],q[1])]});map.fitBounds([[bb[0],bb[1]],[bb[2],bb[3]]],{padding:mq.matches?{top:200,bottom:260,left:60,right:60}:{top:140,bottom:120,left:420,right:440},maxZoom:19.8,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:du})}
/* ---------- lop ve tren ban do ---------- */
function font(){try{return map.getLayoutProperty('s-lbl','text-font')||['Noto Sans Regular']}catch(e){return ['Noto Sans Regular']}}
function hatch(){try{if(map.hasImage('tt-h'))return;var s=24,c=document.createElement('canvas');c.width=c.height=s;var g=c.getContext('2d');g.strokeStyle='rgba(217,45,32,.85)';g.lineWidth=2.4;g.beginPath();for(var k=-s;k<=s;k+=12){g.moveTo(k,s);g.lineTo(k+s,0)}g.stroke();map.addImage('tt-h',g.getImageData(0,0,s,s),{pixelRatio:2})}catch(e){}}
function draw(p){p=gtCut(p);var fc={type:'FeatureCollection',features:[]},lb={type:'FeatureCollection',features:[]};
 if(p){fc.features.push({type:'Feature',properties:{k:'u'},geometry:{type:'Polygon',coordinates:[p.ring]}});
  if(p.lg){(p.lg.rings||[]).forEach(function(r){fc.features.push({type:'Feature',properties:{k:'s'},geometry:{type:'Polygon',coordinates:[r]}})});(p.lg.ln||[]).forEach(function(s){fc.features.push({type:'Feature',properties:{k:'l'},geometry:{type:'LineString',coordinates:s}})})}
  edL(p,Math.pow(2,19.8)*256/(40075016.686*Math.cos(p.ring[0][1]*Math.PI/180)),0).forEach(function(e){var r=e.r;if(r>90)r-=180;if(r<-90)r+=180;lb.features.push({type:'Feature',properties:{t:e.t,r:r},geometry:{type:'Point',coordinates:e.c}})});
  if(p.sn&&p.sn.length&&!p.snx){var at=lblAt(p);if(at)lb.features.push({type:'Feature',properties:{t:p.sn[0][0],r:0,n:1},geometry:{type:'Point',coordinates:at}})}}
 if(!map.getSource('tt-p')){hatch();map.addSource('tt-p',{type:'geojson',data:fc});map.addSource('tt-l',{type:'geojson',data:lb});
  map.addLayer({id:'tt-f',type:'fill',source:'tt-p',filter:['==',['get','k'],'u'],paint:{'fill-color':'#FFC53D','fill-opacity':.32}});
  map.addLayer({id:'tt-g',type:'fill',source:'tt-p',filter:['==',['get','k'],'s'],paint:{'fill-pattern':'tt-h'}});
  map.addLayer({id:'tt-d',type:'line',source:'tt-p',filter:['==',['get','k'],'l'],paint:{'line-color':'#B42318','line-width':1.8,'line-dasharray':[3,2]}});
  map.addLayer({id:'tt-o',type:'line',source:'tt-p',filter:['==',['get','k'],'u'],paint:{'line-color':'#fff','line-width':5,'line-opacity':.9}});
  map.addLayer({id:'tt-k',type:'line',source:'tt-p',filter:['==',['get','k'],'u'],paint:{'line-color':'#D92D20','line-width':2.4}});
  map.addLayer({id:'tt-t',type:'symbol',source:'tt-l',minzoom:17,layout:{'text-field':['get','t'],'text-font':font(),'text-size':['case',['has','n'],17,12],'text-rotate':['get','r'],'text-rotation-alignment':'map','text-allow-overlap':true,'text-ignore-placement':true},paint:{'text-color':['case',['has','n'],'#1C1E21','#B42318'],'text-halo-color':'#fff','text-halo-width':['case',['has','n'],2.6,2]}})}
 else{map.getSource('tt-p').setData(fc);map.getSource('tt-l').setData(lb)}}
/* tom tat thua: tong, phan trong lo gioi, con lai */
function thTxt(pc,L){if(!pc)return '';var gc=gtCut(pc),gt=gc.gt,gh=hauT(gc);if(gc.pg)pc=gc.pg;var x=pc.x,k=x?'':'khoảng ',h=pc.gp?'<b>'+(L?'Ranh ':'')+pc.gp.length+' thửa '+esc(pc.sn&&pc.sn[0]?pc.sn[0][0]:'')+'</b> gộp chung '+k+nf(pc.m2,x?1:0)+' m²':'<b>'+(L?'Ranh thửa':'Thửa đất')+'</b> '+k+nf(pc.m2,x?1:0)+' m²';
 if(pc.sm)h+=', '+esc(pc.sm);else if(!gt)h+=', '+(pc.nc||pc.ed.length)+' cạnh'+(!L&&pc.ed.length<=8?': '+hauE(pc).map(function(e){return e.t||nf(e.m,1)+' m'}).join(' · '):', số đo ghi trên từng cạnh');
 h+='.';if(pc.gp)h+='<span class=\'tt-lgp\'>'+pc.gp.map(function(g,i){return (g.n?'Số '+esc(g.n):'Thửa liền kề')+': '+k+nf(g.m2,x?1:0)+' m²'}).join(' · ')+'.</span>';if(gt)h+='<span class=\'tt-lgp\'>Trong đó '+k+nf(pc.lg&&pc.lg.m2||gt.m2,x?1:0)+' m² thuộc lộ giới, chưa rõ đã đền bù.</span>';else if(pc.lg&&pc.lg.m2){var a=pc.lg;h+='<span class=\'tt-lgp\'><i class=\'tt-hx\'></i>Phần gạch chéo nằm trong lộ giới: '+k+nf(a.m2,x?1:0)+' m²'+(a.dt?', sâu '+esc(a.dt):a.d>=.5?', sâu khoảng '+nf(a.d,1)+' m':'')+'. Còn lại '+k+nf(pc.m2-a.m2,x?1:0)+' m².</span>'}
 if(!x&&pc.land>0&&pc.m2>0){var rt=pc.land/pc.m2;if(pc.gp&&pc.lg&&pc.lg.m2&&Math.abs(Math.log(pc.land/(pc.m2-pc.lg.m2)))<Math.abs(Math.log(rt)))h+='<span class=tt-lgp>Tin ghi '+nf(pc.land,1)+' m², gần với phần đất ngoài lộ giới. Đối chiếu trên sổ.</span>';else if(Math.abs(rt-1)>=.08)h+='<span class=tt-lgp>Tin ghi '+nf(pc.land,1)+' m², lệch '+nf(Math.abs(rt-1)*100)+'% so với bản đồ TP. Bản đồ TP có thể chưa cập nhật, giá tính theo '+nf(pc.land,1)+' m²'+(pc.lg&&pc.lg.m2?'. Lộ giới quy theo tỷ lệ: khoảng '+nf(pc.lg.m2*rt,1)+' m², còn lại '+nf(pc.land-pc.lg.m2*rt,1)+' m²':'')+'.</span>'}
 return h+gh+'<small>'+(x?'Số đo theo '+esc(pc.src||'bản vẽ chuẩn')+'.':'Đo từ bản đồ quy hoạch TP.HCM.')+' Số liệu pháp lý theo sổ.</small>'}
window.__bdgThuaTxt=thTxt;
/* ---------- bang thong tin ---------- */
function segNear(c,road){if(!SEG)return null;var b=null,bd=1e9,ca=Math.cos(c[1]*Math.PI/180),rn=String(road||'').toLowerCase();SEG.forEach(function(s){if(!s.c||String(s.r||'').toLowerCase()!==rn)return;s.c.forEach(function(q){var dx=(q[0]-c[0])*ca*111320,dy=(q[1]-c[1])*111320,d=dx*dx+dy*dy;if(d<bd){bd=d;b=s}})});return bd<250*250?b:null}
function dirOf(d){var qh=d.qh;if(!qh||!qh.lg||!qh.lg.length)return '';var rn=String(d.road||'').toLowerCase(),m=qh.lg.filter(function(x){return String(x.road||'').toLowerCase()===rn})[0]||qh.lg[0];return m&&m.dir?m.dir:''}
function row(k,v){return v?'<div class=\'tt-r\'><span>'+k+'</span><b>'+v+'</b></div>':''}
function paneA(d,p,pc){var h=row(d.wt?'Mặt tiền':'Ngang',d.wt?d.wt:d.w?nf(d.w,2)+' m':'')+row('Dài',d.l?nf(d.l,2)+' m':'')+row('Diện tích đất',d.land?nf(d.land,1)+' m²':'')+row('Diện tích sàn',d.floor?nf(d.floor,1)+' m²':'')+row('Kết cấu',esc(d.st))+row('Vị trí',esc(d.pos))+row('Hậu',esc(/^[0-9]/.test(d.shape||'')?'Nở hậu '+d.shape:d.shape))+row('Hướng',esc(dirOf(d)));
 h+='<div class=\'tt-pc\'>'+(pc?thTxt(pc,1):'<b>Ranh thửa</b> chưa xác định được tại vị trí này.<small>Đo từ bản đồ quy hoạch TP.HCM. Số liệu pháp lý theo sổ.</small>')+'</div>';return h}
function paneB(d,p){var c=[p.lon,p.lat],s=segNear(c,d.road),h=row(d.s==='Đã bán'?'Giá đã bán':'Giá chào',ty(d.price))+row('Đơn giá đất',tr(d.up))+row('Đơn giá sàn',d.floor&&d.price?tr(d.price/d.floor):'');
 if(s&&d.up){var v=+s.v*1e6,ch=(d.up/v-1)*100;h+='<div class=\'tt-cmp\'><span>Giá đất mặt tiền đoạn '+esc(s.r)+'</span><b>'+tr(v)+'</b><i class=\''+(ch<0?'dn':'up')+'\'>'+(Math.abs(ch)<3?'Ngang mức đoạn đường':(ch<0?'Thấp hơn ':'Cao hơn ')+nf(Math.abs(ch))+'%')+'</i></div>'}
 return h+'<p class=\'tt-n\'>Giá đất = giá chào trừ phần xây dựng, chia diện tích đất.</p>'}
function paneC(d){var q=d.qh;var h=q?row('Quy hoạch',esc(q.cn))+row('Ô phố',esc(q.ma)):'<p class=\'tt-n\'>Chưa có dữ liệu quy hoạch cho căn này.</p>';
 if(q&&q.lg&&q.lg.length){h+='<div class=\'tt-h\'>Lộ giới</div>'+q.lg.map(function(x){var w=parseFloat(String(x.w).replace(',','.'));return w>0?'<div class=\'tt-r\'><span>'+(/^Đường hướng/i.test(x.road||'')?'Đường, hẻm phía '+esc(x.dir):esc(x.road)+' <small>phía '+esc(x.dir)+'</small>')+'</span><b>'+nf(w,1)+' m</b></div>':''}).join('')}
 return h+'<button type=\'button\' class=\'tt-ga\'>Đo khoảng cách tới ga metro</button><p class=\'tt-n\'>Nguồn quy hoạch: Cổng thông tin quy hoạch TP.HCM, chỉ để tham khảo.</p>'}
function panel(d,p,pc){var u=p.u||'',im=p.i||'';
 return '<div class=\'tt\'>'+(im?'<a class=\'tt-im\' href=\''+esc(u)+'\' data-peek=\''+esc(u)+'\'><img src=\''+esc(im)+'\' alt=\'\' decoding=\'async\'></a>':'')+'<div class=\'pp-t\'>'+esc(d.n||p.n)+'</div><div class=\'pp-s\'>'+esc([d.ward,d.dist].filter(Boolean).join(', '))+' · '+esc(d.s==='Đã bán'?'Đã bán'+(d.yr?' năm '+d.yr:''):'Đang bán')+(d.gd?' · Vị trí gần đúng':'')+'</div>'
 +'<div class=\'tt-pr\'><b>'+ty(d.price)+'</b><span>'+tr(d.up)+(d.up?' đất':'')+'</span></div>'
 +'<div class=\'tt-tb\' role=\'tablist\'>'+['Tổng quan','Giá','Hạ tầng'].map(function(t,i){return '<button type=\'button\' role=\'tab\' data-tt=\''+i+'\' aria-selected=\''+(i===TAB)+'\'>'+t+'</button>'}).join('')+'</div>'
 +'<div class=\'tt-pn\' data-p=\'0\''+(TAB===0?'':' hidden')+'>'+paneA(d,p,pc)+'</div><div class=\'tt-pn\' data-p=\'1\''+(TAB===1?'':' hidden')+'>'+paneB(d,p)+'</div><div class=\'tt-pn\' data-p=\'2\''+(TAB===2?'':' hidden')+'>'+paneC(d)+'</div>'
 +(u?'<a class=\'tt-go\' href=\''+esc(u)+'\' data-peek=\''+esc(u)+'\'>Xem chi tiết căn</a>':'')+'</div>'}
function open(e){var f=e.features&&e.features[0];if(!f)return;if(window.__bdgCanQh&&sec.classList.contains('qhon')&&map.getZoom()>=13&&!document.querySelector('#bdgch .kgo[aria-pressed=true]'))return;var p=Object.assign({},f.properties),c=f.geometry.coordinates;p.lon=c[0];p.lat=c[1];var my=++SEQ,pop=window.__bdgPop;draw(null);
 setTimeout(function(){if(my!==SEQ||!pop)return;var sp=exact(p.lat,p.lon)?Promise.resolve(null):snGet(p.lat,p.lon);var el=pop.getElement&&pop.getElement(),ct=el&&el.querySelector('.maplibregl-popup-content');if(!ct)return;var ld=document.createElement('p');ld.className='tt-ld';ld.textContent='Đang tải thông tin căn…';ct.appendChild(ld);
  fetch('/api/ban-do-gia/can?n='+encodeURIComponent(p.n||'')+'&lat='+p.lat+'&lon='+p.lon,{credentials:'same-origin'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(d){if(my!==SEQ)return;if(!d||!d.ok){ld.remove();return}
   (d.gd?Promise.resolve(null):gpPar(p.lat,p.lon,d.land,d.n||p.n,d.w,sp)).then(function(pc){if(my!==SEQ)return;if(pc)pc.hd={w:d.w,l:d.l,land:d.land,nh:d.shape};draw(pc);var h=panel(d,p,pc),pe=pop.getElement&&pop.getElement(),c2=pe&&pe.querySelector('.maplibregl-popup-content');if(!c2)return;var cb=c2.querySelector('.maplibregl-popup-close-button');c2.innerHTML=h;if(cb)c2.insertBefore(cb,c2.firstChild);c2.__tt={d:d,p:p,pc:pc};
    if(pc){fit(pc,700);gpGo(pc,sp,p.lat,p.lon,d.n||p.n,d.land,d.w,1).then(function(gp){if(my!==SEQ)return;if(gp){draw(pc);fit(pc,500);ofCap(pc);return}ofRun(pc,p.lat,p.lon,1,my);sp.then(function(S){if(my!==SEQ)return;snPick(pc,S,p.lat,p.lon);if(!pc.sn||pc.snx)return;var m=String(d.n||p.n||'').match(/^\s*([0-9][0-9A-Za-z\/]*)/);if(m){gpSn(pc,gpNum(d.n||p.n)?gpNum(d.n||p.n).t:m[1]);if(!pc.sn)return}draw(pc)})})}})})},40)}
if(sec)document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-tt]');if(b){TAB=+b.getAttribute('data-tt');var w=b.closest('.tt');[].forEach.call(w.querySelectorAll('[data-tt]'),function(x){x.setAttribute('aria-selected',x===b?'true':'false')});[].forEach.call(w.querySelectorAll('.tt-pn'),function(x){x.hidden=+x.getAttribute('data-p')!==TAB});e.stopPropagation();return}
 var g=e.target.closest&&e.target.closest('.tt-ga');if(g){var ct=g.closest('.maplibregl-popup-content'),x=ct&&ct.__tt;if(!x)return;var kb=document.querySelector('#bdgch .kgo');if(kb&&kb.getAttribute('aria-pressed')!=='true')kb.click();setTimeout(function(){var pt=map.project([x.p.lon,x.p.lat]);map.fire('click',{point:pt,lngLat:map.unproject(pt),originalEvent:new MouseEvent('click')})},60)}},true);

var OFQ={};
function ofCtr(R,ll){var o=R[0],A=0,cx=0,cy=0;for(var i=0;i<R.length-1;i++){var ax=R[i][0]-o[0],ay=R[i][1]-o[1],bx=R[i+1][0]-o[0],by=R[i+1][1]-o[1],f=ax*by-bx*ay;A+=f;cx+=(ax+bx)*f;cy+=(ay+by)*f}
 if(Math.abs(A)>1e-16){var c=[o[0]+cx/(3*A),o[1]+cy/(3*A)];if(pin(c,R))return c}return ll&&pin(ll,R)?ll:null}
function ofq(q,f,n){if(!q)return Promise.resolve(null);var u='/api/ban-do-gia/td?v=7'+(f?'&f=r':'')+'&lat='+q[1].toFixed(6)+'&lon='+q[0].toFixed(6);if(OFQ[u])return OFQ[u];
 return OFQ[u]=fetch(u).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(o){if(!o||!o.ok){delete OFQ[u];if(o&&o.cho&&!(n>1))return new Promise(function(z){setTimeout(function(){z(ofq(q,f,(n||0)+1))},4000)});return null}return o})}
function ofA(P){var s=0;for(var i=0;i<P.length-1;i++)s+=P[i][0]*P[i+1][1]-P[i+1][0]*P[i][1];return Math.abs(s)/2}
function ofIou(P,Q){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.concat(Q).forEach(function(p){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});
 var a=0,u=0,n=30;for(var i=0;i<n;i++)for(var j=0;j<n;j++){var p=[x0+(x1-x0)*(i+.5)/n,y0+(y1-y0)*(j+.5)/n],b1=pin(p,P),b2=pin(p,Q);if(b1&&b2)a++;if(b1||b2)u++}return u?a/u:0}
function ofCr(a,b){return a[0]*b[1]-a[1]*b[0]}
/* v11 21/12: phan lo gioi tren ranh TP = cat thua bang chinh duong vach lo gioi da do (noi cac doan lai, chi keo dai 2 dau toi mep thua), chon phia co phan gach cheo ngay sat vach. Ban truoc keo dai tung doan thanh duong thang vo tan va chon phia theo tam vung gach cheo: can goc co vat goc (150 Rach Bung Binh Q3, 40 Tran Nhat Duat Q1) bi tinh gan ca thua nam trong lo gioi */
function ofDd(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
/* noi cac doan vach thanh duong lien (dau doan nay trung cuoi doan kia, lech duoi 0,15 m) */
function ofChains(S){S=S.slice();var C=[];while(S.length){var c=S.shift(),g=1;while(g){g=0;for(var i=0;i<S.length;i++){var s=S[i],a=c[0],b=c[c.length-1],p=s[0],q=s[s.length-1];
 if(ofDd(b,p)<.15)c=c.concat(s.slice(1));else if(ofDd(b,q)<.15)c=c.concat(s.slice(0,-1).reverse());else if(ofDd(a,q)<.15)c=s.slice(0,-1).concat(c);else if(ofDd(a,p)<.15)c=s.slice(1).reverse().concat(c);else continue;S.splice(i,1);g=1;break}}
 var d=[c[0]];for(var k=1;k<c.length;k++)if(ofDd(c[k],d[d.length-1])>=.05)d.push(c[k]);if(d.length>=2)C.push(d)}return C}
/* cat da giac kin P bang duong c (2 dau keo dai toi mep thua), lay khuc nam trong P quanh doan dai nhat; tra ve [khuc cat, manh 1, manh 2] */
function ofSplit(P,c){var n=P.length-1,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(function(p){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});
 var D=Math.hypot(x1-x0,y1-y0)+5,k=c.length-1,u0=ofDd(c[0],c[1]),u1=ofDd(c[k],c[k-1]);if(n<3||!(u0>0)||!(u1>0))return null;
 var X=[[c[0][0]+(c[0][0]-c[1][0])/u0*D,c[0][1]+(c[0][1]-c[1][1])/u0*D]].concat(c,[[c[k][0]+(c[k][0]-c[k-1][0])/u1*D,c[k][1]+(c[k][1]-c[k-1][1])/u1*D]]);
 var H=[],L=[0],bm=-1,sm=-1;for(var j=0;j<X.length-1;j++){var a=X[j],b=X[j+1],d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(d[0],d[1]);L.push(L[j]+l);
  if(j>0&&j<X.length-2&&l>bm&&pin([a[0]+d[0]/2,a[1]+d[1]/2],P)){bm=l;sm=L[j]+l/2}
  for(var i=0;i<n;i++){var q=P[i],e=[P[i+1][0]-q[0],P[i+1][1]-q[1]],den=ofCr(d,e);if(Math.abs(den)<1e-12)continue;var w=[q[0]-a[0],q[1]-a[1]],t=ofCr(w,e)/den,s=ofCr(w,d)/den;if(t>=0&&t<1&&s>=0&&s<1)H.push({s:L[j]+t*l,i:i,u:s,p:[a[0]+d[0]*t,a[1]+d[1]*t]})}}
 if(sm<0)return null;var A=null,B=null;H.forEach(function(h){if(h.s<sm&&(!A||h.s>A.s))A=h;if(h.s>sm&&(!B||h.s<B.s))B=h});if(!A||!B)return null;
 var K=[A.p];for(var m=1;m<X.length-1;m++)if(L[m]>A.s&&L[m]<B.s)K.push(X[m]);K.push(B.p);
 function wk(f,t){var r=[];if(f.i===t.i&&f.u<=t.u)return r;var m=f.i;do{m=(m+1)%n;r.push(P[m])}while(m!==t.i);return r}
 return [K,K.concat(wk(B,A),[A.p]),K.slice().reverse().concat(wk(A,B),[B.p])]}
/* phan chong lan giua cac manh lo gioi (lay mau luoi 60 x 60 tren khung thua) */
function ofOv(P,ST){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(function(p){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});
 var n=60,v=0;for(var i=0;i<n;i++)for(var j=0;j<n;j++){var p=[x0+(x1-x0)*(i+.5)/n,y0+(y1-y0)*(j+.5)/n],k=0;ST.forEach(function(K){if(pin(p,K))k++});if(k>1)v+=k-1}return v*(x1-x0)*(y1-y0)/n/n}
function ofApply(pc,o){if(!pc||pc.x||pc.of||!o||!o.ok||!o.rg||o.rg.length<4||!pc.ring||pc.ring.length<4)return false;
 var R=o.rg.map(function(q){return [+q[0],+q[1]]}).filter(function(q){return q[0]>100&&q[1]>5});if(R.length<4)return false;var z=R[0],w=R[R.length-1];if(z[0]!==w[0]||z[1]!==w[1])R.push([z[0],z[1]]);if(R.length<5)return false;
 var O=R[0],la=O[1]*Math.PI/180,e2=.00669437999014,sn=Math.sin(la),w2=1-e2*sn*sn,K=40075016.686/360,MX=K*Math.cos(la)/Math.sqrt(w2),MY=K*(1-e2)/Math.pow(w2,1.5);
 function xy(q){return [(q[0]-O[0])*MX,(q[1]-O[1])*MY]}function lo(p){return [O[0]+p[0]/MX,O[1]+p[1]/MY]}
 var P=R.map(xy),Q=pc.ring.map(xy),Ao=ofA(P),At=ofA(Q);if(!(Ao>=3)||!(At>0)||Ao/At>1.5||Ao/At<.67||ofIou(P,Q)<.6)return false;
 var ed=[],cl=Math.cos(la);for(var i=0;i<R.length-1;i++){var a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L>=1.6)ed.push({m:L,t:nf(L,2)+' m',c:[(R[i][0]+R[i+1][0])/2,(R[i][1]+R[i+1][1])/2],r:Math.atan2(-(R[i+1][1]-R[i][1])/cl,R[i+1][0]-R[i][0])*180/Math.PI})}
 var m2=+o.dt>0?+o.dt:Ao,g=pc.lg,lg=null;
 if(g&&g.ln&&g.ln.length&&g.rings&&g.rings.length){var G=g.rings.map(function(r){return r.map(xy)}),ST=[],ln=[],lL=0;
  function inG(p){return G.some(function(r){return pin(p,r)})}
  ofChains(g.ln.map(function(s){return s.map(xy)})).forEach(function(c){var r=ofSplit(P,c);if(!r)return;var n1=0,n2=0;
   for(var i=0;i<c.length-1;i++){var a=c[i],b=c[i+1],l=ofDd(a,b);if(l<.2)continue;var nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
    [.25,.5,.75].forEach(function(f){[-.3,.3].forEach(function(o){var p=[a[0]+(b[0]-a[0])*f+nx*o,a[1]+(b[1]-a[1])*f+ny*o];if(!inG(p))return;if(pin(p,r[1]))n1++;else if(pin(p,r[2]))n2++})})}
   if(n1===n2)return;var K=n1>n2?r[1]:r[2];if(ofA(K)<.3)return;ST.push(K);ln.push(r[0].map(lo));for(var j=0;j<r[0].length-1;j++)lL+=ofDd(r[0][j],r[0][j+1])});
  if(ST.length){var As=0;ST.forEach(function(K){As+=ofA(K)});if(ST.length>1)As-=ofOv(P,ST);As=Math.min(As*m2/Ao,m2*.95);
   if(As>=.5&&!(g.m2>0&&Math.abs(As-g.m2)>Math.max(3,g.m2*.6)))lg={m2:As,rings:ST.map(function(K){return K.map(lo)}),ln:ln,d:lL>=1?As/lL:0,dt:g.dt}}
  /* khong cat duoc tren ranh TP, hoac lech xa phan gach cheo da do: giu phan lo gioi da do */
  if(!lg)lg=g}
 pc.ring=R;pc.ed=ed;pc.m2=m2;pc.lg=lg;pc.x=1;pc.of=1;pc.src='ranh thửa trên cổng quy hoạch TP.HCM';delete pc.sm;delete pc.nc;return true}

function gpNum(n){var s=String(n||'').trim(),m=s.match(/^\d[0-9A-Za-z\/]*(?:\s*[-–+&]\s*(?:\d[0-9A-Za-z\/]*|[A-Z](?![0-9A-Za-zÀ-ỹ])))+/);if(!m)return null;
 var T=m[0].split(/\s*[-–+&]\s*/),f=T[0],O=[],seen={};T.forEach(function(t,i){var a=[t];if(/^[A-Z]$/.test(t))a=[f.replace(/[A-Za-z]+$/,'')+t];else if(i&&t.indexOf('/')<0&&f.indexOf('/')>0)a=[f.replace(/[^\/]*$/,'')+t,t];var k=a[0].toLowerCase();if(!seen[k]){seen[k]=1;O.push(a)}});
 if(O.length<2||O.length>6)return null;var r={t:m[0].replace(/\s+/g,''),L:O,mid:[]};
 /* 506-510: so o giua (cung chan / le) */
 if(O.length===2&&/^\d+$/.test(T[0])&&/^\d+$/.test(T[1])){var a=+T[0],b=+T[1];if(b>a+2&&b-a<=10&&(b-a)%2===0)for(var i=a+2;i<b;i+=2)r.mid.push([String(i)])}
 return r}
function gpXY(o){var la=o[1]*Math.PI/180,e2=.00669437999014,sn=Math.sin(la),w2=1-e2*sn*sn,K=40075016.686/360,X=K*Math.cos(la)/Math.sqrt(w2),Y=K*(1-e2)/Math.pow(w2,1.5);return {f:function(q){return [(q[0]-o[0])*X,(q[1]-o[1])*Y]},b:function(p){return [o[0]+p[0]/X,o[1]+p[1]/Y]}}}
/* hop 2 da giac kin lien ranh (met): khop dinh lech duoi tl, bo doan ranh chung, noi phan con lai; null neu khong lien ranh */
function gpUni(P,Q,tl){function ccw(R){var s=0;for(var i=0;i<R.length-1;i++)s+=R[i][0]*R[i+1][1]-R[i+1][0]*R[i][1];R=R.slice(0,-1).map(function(p){return [p[0],p[1]]});return s<0?R.reverse():R}
 function ar(R){var s=0;for(var i=0;i<R.length;i++){var a=R[i],b=R[(i+1)%R.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2}
 var A=ccw(P),B=ccw(Q),a0=ar(A),b0=ar(B),d=ofDd;
 B=B.map(function(q){var b=null,m=tl;A.forEach(function(p){var x=d(p,q);if(x<m){m=x;b=p}});return b||q});
 function ins(R,V){V.forEach(function(v){if(R.some(function(p){return d(p,v)<1e-6}))return;var m=tl,k=-1;for(var i=0;i<R.length;i++){var x=dseg(v,R[i],R[(i+1)%R.length]);if(x<m){m=x;k=i}}if(k>=0)R.splice(k+1,0,v)});return R.filter(function(p,i){return d(p,R[(i+1)%R.length])>1e-6})}
 A=ins(A,B.slice());B=ins(B,A.slice());
 function ky(p){return p[0].toFixed(4)+','+p[1].toFixed(4)}
 var E=[],H={},sh=0;for(var i=0;i<A.length;i++){var e=[A[i],A[(i+1)%A.length],0];E.push(e);H[ky(e[0])+'|'+ky(e[1])]=e}
 var F=[];for(i=0;i<B.length;i++){var p=B[i],q=B[(i+1)%B.length],h=H[ky(q)+'|'+ky(p)];if(h&&!h[2]){h[2]=1;sh+=d(p,q)}else F.push([p,q,0])}
 E=E.filter(function(e){return !e[2]}).concat(F);if(sh<1.5)return null;
 var best=null,ba=0;E.forEach(function(s){if(s[2])return;var R=[s[0]],c=s,g=0;s[2]=1;while(g++<400){if(ky(c[1])===ky(s[0])){var x=ar(R);if(x>ba){ba=x;best=R}return}R.push(c[1]);var nx=null;for(var j=0;j<E.length;j++)if(!E[j][2]&&ky(E[j][0])===ky(c[1])){nx=E[j];break}if(!nx)return;nx[2]=1;c=nx}});
 if(!best||Math.abs(ba-a0-b0)>.07*(a0+b0)+1)return null;
 /* canh thang hang cua 2 thua noi thanh mot canh */
 var ch=true;while(ch&&best.length>4){ch=false;for(i=0;i<best.length;i++){var u=best[(i-1+best.length)%best.length],v=best[i],w=best[(i+1)%best.length],l1=d(u,v),l2=d(v,w);if(l1<.05||l2<.05||dseg(v,u,w)<.3&&((v[0]-u[0])*(w[0]-v[0])+(v[1]-u[1])*(w[1]-v[1]))>.98*l1*l2){best.splice(i,1);ch=true;break}}}
 best.push(best[0]);return {R:best,sh:sh}}
/* be ngang + dai cua khung chu nhat nho nhat */
function gpDim(P){var b=null;for(var a=0;a<90;a+=1.5){var c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;P.forEach(function(p){var u=p[0]*c+p[1]*s,v=p[1]*c-p[0]*s;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)});var r=(u1-u0)*(v1-v0);if(!b||r<b[2])b=[Math.min(u1-u0,v1-v0),Math.max(u1-u0,v1-v0),r]}return b}
function gpLab(q){var s=String(q[0]||'').trim();if(q[1]===2)s=s.replace(/[ ?]+$/,'');if((q[1]!==1&&q[1]!==2)||!/^[0-9]/.test(s)||/[?~]/.test(s))return [];return s.toLowerCase().split(/\s*[·;]\s*/)}
/* gop thua: tra ve pc (da doi thanh khung gop) hoac null neu giu mot thua */
function gpRun(pc,S,lat,lon,num,land,wd,f){var N=gpNum(num);if(!N||!pc||!pc.ring||!S||!S.p||(pc.x&&!pc.of))return Promise.resolve(null);
 var G=gpXY([lon,lat]),EN=S.p.map(function(q){return {l:gpLab(q),r:q[4]||'',q:[q[2],q[3]],d:ofDd(G.f([q[2],q[3]]),[0,0]),x:[]}}).filter(function(e){return e.l.length&&e.d<=60});
 /* nhan chung cua ban do (349-351) tinh cho tung so, dung sau nhan rieng */
 EN.forEach(function(e){e.l.forEach(function(t){var M=t!==N.t.toLowerCase()&&gpNum(t);if(M)M.L.forEach(function(a){e.x.push(a[0].toLowerCase())})})});
 function fnd(a,rd,z){for(var i=0;i<a.length;i++){var k=a[i].toLowerCase(),c=EN.filter(function(e){return (z===2?e.l.some(function(t){return /^\d+$/.test(k)&&t.replace(/[a-z]$/,'')===k}):(z?e.x:e.l).indexOf(k)>=0)&&(rd==null||!e.r||!rd||e.r===rd||e.d<=12)}).sort(function(x,y){return x.d-y.d})[0];if(c)return {n:a[i],e:c}}return z===2?null:fnd(a,rd,z?2:1)}
 var all=N.L.map(function(a){return fnd(a,null)}).filter(Boolean).sort(function(x,y){return x.e.d-y.e.d});if(!all.length)return Promise.resolve(null);var rd=all[0].e.r;
 var W=N.L.map(function(a){return fnd(a,rd)}).filter(Boolean),M=N.mid.map(function(a){return fnd(a,rd)}).filter(Boolean),PT=[];
 function cl(o){return JSON.parse(JSON.stringify(o))}
 function add(w){for(var i=0;i<PT.length;i++)if(pin(w.e.q,PT[i].pc.ring)){PT[i].n.push(w.n);return Promise.resolve()}
  if(pin(w.e.q,pc.ring)){PT.push({pc:cl(pc),n:[w.n],q:w.e.q});return Promise.resolve()}
  return parcel(w.e.q[1],w.e.q[0],null).catch(function(){return null}).then(function(p){if(!p||p.x)return;var c=ofCtr(p.ring,w.e.q);for(var i=0;i<PT.length;i++)if(c&&pin(c,PT[i].pc.ring)||ofIou(p.ring,PT[i].pc.ring)>.5){PT[i].n.push(w.n);return}PT.push({pc:p,n:[w.n],q:w.e.q})})}
 function seq(A){return A.reduce(function(p,w){return p.then(function(){return add(w)})},Promise.resolve())}
 function uni(L){var R=L[0].ring.map(G.f),left=L.slice(1),sh=0,g=1;while(left.length&&g){g=0;for(var i=0;i<left.length;i++){var u=gpUni(R,left[i].ring.map(G.f),.6);if(u){R=u.R;sh+=u.sh;left.splice(i,1);g=1;break}}}return left.length?null:R}
 return seq(W).then(function(){
  /* ban do thieu mot so (565-567 chi co 565): thu cac thua sat ben, chi nhan khi be ngang va dien tich gop khop so do cua tin va thua do khong mang so khac */
  if(PT.length&&W.length===N.L.length-1&&land&&wd){var kn=W.map(function(w){return w.n}),ms=N.L.filter(function(a){return !a.some(function(t){return kn.indexOf(t)>=0})})[0],U0=uni(PT.map(function(x){return x.pc}));if(!U0||!ms)return;
   var CD=[],P0=U0.slice(0,-1);P0.forEach(function(p,i){var q=P0[(i+1)%P0.length],l=ofDd(p,q);if(l<5)return;[1,-1].forEach(function(s){var m=[(p[0]+q[0])/2-(q[1]-p[1])/l*1.2*s,(p[1]+q[1])/2+(q[0]-p[0])/l*1.2*s];if(!pin(m,U0))CD.push(G.b(m))})});
   var bs=null;return CD.reduce(function(pr,c){return pr.then(function(){return parcel(c[1],c[0],null).catch(function(){return null}).then(function(p){if(!p||p.x||EN.some(function(e){return e.l[0]!==N.t.toLowerCase()&&pin(e.q,p.ring)}))return;
    var R=uni(PT.map(function(x){return x.pc}).concat([p]));if(!R)return;var D=gpDim(R),m=p.m2,g=p.lg?p.lg.m2:0;PT.forEach(function(x){m+=x.pc.m2;g+=x.pc.lg?x.pc.lg.m2:0});
    var ew=Math.min(Math.abs(Math.log(D[0]/wd)),Math.abs(Math.log(D[1]/wd))),ea=Math.min(Math.abs(Math.log(m/land)),Math.abs(Math.log((m-g)/land)));if(ew<.12&&ea<.2&&(!bs||ew+ea<bs.s))bs={s:ew+ea,p:p,q:c}})})},Promise.resolve()).then(function(){if(bs)PT.push({pc:bs.p,n:[ms[0]],q:bs.q})})}
 }).then(function(){
  if(PT.length<2)return null;
  if(!uni(PT.map(function(x){return x.pc}))&&M.length)return seq(M)}).then(function(z){
  if(z===null||PT.length<2)return null;var R=uni(PT.map(function(x){return x.pc}));if(!R)return null;
  /* so do cua tin noi ro la chi mot thua thi khong gop */
  var m2=0,lg=0;PT.forEach(function(x){m2+=x.pc.m2;lg+=x.pc.lg?x.pc.lg.m2:0});var b0=pc.m2,b1=b0-(pc.lg?pc.lg.m2:0),L=Math.log,A=Math.abs;
  var eb=land?Math.min(A(L(b0/land)),A(L(b1/land))):9,eg=land?Math.min(A(L(m2/land)),A(L((m2-lg)/land))):0,D0=gpDim(pc.ring.map(G.f)),D1=gpDim(R),wb=wd?Math.min(A(L(D0[0]/wd)),A(L(D0[1]/wd))):0,wg=wd?Math.min(A(L(D1[0]/wd)),A(L(D1[1]/wd))):0;
  pc.gpd={eb:eb,eg:eg,wb:wb,wg:wg,k:PT.length,b0:b0,m2:m2,lg:lg,D0:D0,D1:D1,n:PT.map(function(x){return x.n.join('+')+':'+x.pc.m2.toFixed(0)}).join(' ')};
  /* thua dang ve mang so khac (565-567 dang ve nham thua 563): chi can khung gop hop ly voi so do cua tin */
  var ct=ofCtr(pc.ring,[lon,lat]),bi=!ct||PT.some(function(x){return pin(ct,x.pc.ring)}),fr=!bi&&EN.some(function(e){return e.l[0]!==N.t.toLowerCase()&&pin(e.q,pc.ring)});
  if(eg+wg>.45||!fr&&eb+wb+.1<eg+wg)return null;
  var T0=PT.map(function(x){return cl(x.pc)});
  return Promise.race([PT.reduce(function(p,x){return p.then(function(){return ofq(ofCtr(x.pc.ring,x.q),f).then(function(o){ofApply(x.pc,o)})})},Promise.resolve()),new Promise(function(ok){setTimeout(ok,5000)})]).then(function(){
   var P=PT.map(function(x){return x.pc}),of=P.every(function(p){return p.of}),R2=of?uni(P):null;if(!R2){of=false;P=T0;R2=R}
   var rg=R2.map(G.b),ed=[],cs=Math.cos(lat*Math.PI/180);for(var i=0;i<R2.length-1;i++){var l=ofDd(R2[i],R2[i+1]);if(l>=1.6){var e={m:l,c:[(rg[i][0]+rg[i+1][0])/2,(rg[i][1]+rg[i+1][1])/2],r:Math.atan2(-(rg[i+1][1]-rg[i][1])/cs,rg[i+1][0]-rg[i][0])*180/Math.PI};if(of)e.t=nf(l,2)+' m';ed.push(e)}}
   var g={m2:0,rings:[],ln:[],d:0},ll=0,M2=0;P.forEach(function(p){M2+=p.m2;if(p.lg){g.m2+=p.lg.m2;g.rings=g.rings.concat(p.lg.rings||[]);g.ln=g.ln.concat(p.lg.ln||[]);if(p.lg.d>0)ll+=p.lg.m2/p.lg.d}});if(ll)g.d=g.m2/ll;
   pc.ring=rg;pc.ed=ed;pc.m2=M2;pc.lg=g.m2>=.5?g:null;delete pc.sm;delete pc.nc;if(of){pc.x=1;pc.of=1;pc.src='ranh thửa trên cổng quy hoạch TP.HCM'}else{delete pc.x;delete pc.of;delete pc.src}
   pc.sn=[[N.t,rd]];pc.snx=0;pc.gp=PT.map(function(x,i){return {n:x.n.join(', '),m2:P[i].m2}});return pc})})}

function gpIn(pc,S){if(!pc||pc.x||!S||!S.p)return '';var I=[],o='';S.p.forEach(function(q){if(pin([q[2],q[3]],pc.ring))gpLab(q).forEach(function(l){I.push([l,q[4]||''])})});
 S.p.some(function(q){var t=String(q[0]||'').trim(),N=q[1]===1?gpNum(t):null;if(!N)return false;if(I.some(function(z){return z[1]===(q[4]||'')&&(z[0]===t.toLowerCase()||N.L.some(function(a){return a[0].toLowerCase()===z[0]}))})){o=t;return true}});return o}

function gpSeed(S,lat,lon,num){var N=gpNum(num);if(!N||!S||!S.p)return Promise.resolve(null);var G=gpXY([lon,lat]),k=[],C=[];N.L.forEach(function(a){a.forEach(function(t){k.push(t.toLowerCase())})});S.p.forEach(function(q){var d=ofDd(G.f([q[2],q[3]]),[0,0]);if(d<=25&&gpLab(q).some(function(t){if(t===N.t.toLowerCase()||k.indexOf(t)>=0)return true;var M=gpNum(t);return M&&M.L.some(function(a){return k.indexOf(a[0].toLowerCase())>=0})}))C.push([d,q])});C.sort(function(a,b){return a[0]-b[0]});return C.slice(0,4).reduce(function(p,c){return p.then(function(r){return r||parcel(c[1][3],c[1][2],null).catch(function(){return null})})},Promise.resolve(null))}
function gpPar(lat,lon,land,num,wd,sp){return parcel(lat,lon,land||null).catch(function(){return null}).then(function(pc){if(pc||!gpNum(num))return pc;return parcel(lat,lon,null).catch(function(){return null}).then(function(p){return p||sp.then(function(S){return gpSeed(S,lat,lon,num)})}).then(function(p){if(!p||p.x)return null;p.land=land||0;return gpGo(p,sp,lat,lon,num,land,wd,1).then(function(gp){if(gp){gp.gpk=1;return gp}return land>0&&Math.abs(Math.log(land/p.m2))<=.35?p:null})}).catch(function(){return null})})}
function gpGo(pc,sp,lat,lon,num,land,wd,f){if(pc&&pc.gpk)return Promise.resolve(pc);if(!pc||pc.x||!gpNum(num))return Promise.resolve(null);return Promise.race([sp.then(function(S){return gpRun(pc,S,lat,lon,num,land,wd,f)}).catch(function(){return null}),new Promise(function(ok){setTimeout(function(){ok(null)},12000)})])}

var GT=[
['Hoàng Hoa Thám',[[106.6481400,10.8069854]],[106.6480362879,10.8070113521],[106.6480362879,10.8069762321]],
['Hoàng Hoa Thám',[[106.6478600,10.8081200]],[106.6479320550,10.8080838311],[106.6479331287,10.8081535816]],
['Hoàng Hoa Thám',[[106.6479180,10.8087500]],[106.6479836377,10.8087134572],[106.6479885887,10.8087685104]],
['Hoàng Hoa Thám',[[106.6479230,10.8087930]],[106.6479896811,10.8087684991],[106.6479896811,10.8088022498]]];
/* vach lo gioi song song va sat duong CMT8: tim duong cach 9-24 m, lech huong duoi 22 do; tra ve [ten, vach a, vach b, diem phia giu lai] theo met */
/* duong thang qua cac ga dang rao cong truong (OSM ve duong tam) */var GTR=[['Cách Mạng Tháng Tám',9,24,[[106.6534,10.792894],[106.6545,10.792293],[106.6556,10.791706],[106.6575,10.790697],[106.6588,10.790019],[106.6605,10.789125],[106.661946,10.788365],[106.664346,10.787063],[106.666946,10.785675],[106.672146,10.782893],[106.677946,10.779814],[106.679946,10.778721],[106.684346,10.776352],[106.688946,10.773875],[106.691946,10.77225],[106.693746,10.771256]]],['Hoàng Hoa Thám',5.5,18,[[106.647487,10.802001],[106.647701,10.804524],[106.64791,10.806684],[106.6481,10.8095]]],['Dương Quảng Hàm',13,27.5,[[106.6829,10.8375],[106.683154,10.836901],[106.684637,10.833996],[106.684808,10.833676],[106.685005,10.833373],[106.685247,10.833107],[106.687836,10.830552],[106.689772,10.828382],[106.690284,10.827867],[106.690854,10.827415]]],['Nguyễn Thị Định',11,20,[[106.7627,10.77992],[106.763203,10.779307],[106.764311,10.77787],[106.765058,10.777075],[106.765621,10.776618],[106.767803,10.775299],[106.769001,10.774467],[106.769616,10.774076]]]],GTX=[];
function gtTd(pc,G){if(!pc.lg||!pc.lg.ln)return null;var bs=null,q0=pc.ring[0];if(GTX.some(function(q){return pin(q,pc.ring)}))return null;GTR.forEach(function(R){var w=R[3],x0=1e9,x1=0,y0=1e9,y1=0;w.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});if(q0[0]<x0-.0008||q0[0]>x1+.0008||q0[1]<y0-.0008||q0[1]>y1+.0008)return;var W=w.map(G.f);pc.lg.ln.forEach(function(s){var m=s.map(G.f);for(var i=0;i<m.length-1;i++){var a=m[i],b=m[i+1],l=ofDd(a,b);if(l<1)continue;var c=[(a[0]+b[0])/2,(a[1]+b[1])/2],n=null,nd=R[2];for(var j=0;j<W.length-1;j++){var d=dseg(c,W[j],W[j+1]);if(d<nd){nd=d;n=[W[j],W[j+1]]}}if(!n||nd<R[1])continue;var L=ofDd(n[0],n[1]),sn=Math.abs((b[0]-a[0])*(n[1][1]-n[0][1])-(b[1]-a[1])*(n[1][0]-n[0][0]))/l/L;if(sn>.375)continue;if(!bs||l>bs.l){var t=Math.max(0,Math.min(1,((c[0]-n[0][0])*(n[1][0]-n[0][0])+(c[1]-n[0][1])*(n[1][1]-n[0][1]))/L/L)),f=[n[0][0]+t*(n[1][0]-n[0][0]),n[0][1]+t*(n[1][1]-n[0][1])];bs={l:l,h:[R[0],a,b,[2*c[0]-f[0],2*c[1]-f[1]]]}}}})});return bs&&bs.h}
function gtClip(P,a,b,rf){var nx=b[0]-a[0],ny=b[1]-a[1],L=Math.hypot(nx,ny);function sd(p){return (nx*(p[1]-a[1])-ny*(p[0]-a[0]))/L}var s=sd(rf)>0?1:-1,O=[];for(var i=0;i<P.length-1;i++){var p=P[i],q=P[i+1],x=sd(p)*s,y=sd(q)*s;if(x>=-.02)O.push(p);if(x>.02&&y<-.02||x<-.02&&y>.02){var t=x/(x-y);O.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}}
 O=O.filter(function(p,i){return ofDd(p,O[(i+1)%O.length])>.05});if(O.length>2)O.push(O[0]);return {R:O.length>3?O:null,sd:function(p){return sd(p)*s}}}
function gtCut(pc){if(!pc||!pc.ring||pc.ring.length<4||pc.gt)return pc;var G=gpXY(pc.ring[0]),H=GT.filter(function(h){return h[1].some(function(q){return pin(q,pc.ring)})})[0];H=H?[H[0],G.f(H[2]),G.f(H[3]),G.f(H[1][0])]:gtTd(pc,G);if(!H)return pc;
 var A=H[1],B=H[2],rf=H[3],P=pc.ring.map(G.f),C=gtClip(P,A,B,rf);if(!C.R)return pc;var a0=ofA(P),a1=ofA(C.R);if(!(a0-a1>=1)||a1<Math.max(6,a0*.15))return pc;
 var o={};for(var k in pc)o[k]=pc[k];var rt=a1/a0,cs=Math.cos(pc.ring[0][1]*Math.PI/180);o.ring=C.R.map(G.b);o.m2=pc.m2*rt;o.gt={r:H[0],m2:pc.m2-o.m2};o.pg=pc;delete o.nc;delete o.sm;o.ed=[];
 for(var i=0;i<C.R.length-1;i++){var l=ofDd(C.R[i],C.R[i+1]);if(l<1.6)continue;var u=o.ring[i],v=o.ring[i+1],e={m:l,c:[(u[0]+v[0])/2,(u[1]+v[1])/2],r:Math.atan2(-(v[1]-u[1])/cs,v[0]-u[0])*180/Math.PI};if(pc.x)e.t=nf(l,2)+' m';o.ed.push(e)}
 o.lg=null;if(pc.lg){var g={m2:0,rings:[],ln:[],d:0},ll=0;(pc.lg.rings||[]).forEach(function(r){var c=gtClip(r.map(G.f),A,B,rf).R;if(!c||ofA(c)<1)return;g.m2+=ofA(c)*pc.m2/a0;g.rings.push(c.map(G.b))});
  (pc.lg.ln||[]).forEach(function(s){var m=s.map(G.f);if(m.every(function(p){return C.sd(p)<.3}))return;g.ln.push(s);for(var j=0;j<m.length-1;j++)ll+=ofDd(m[j],m[j+1])});if(g.m2>=1){if(ll>=1)g.d=g.m2/ll;o.lg=g}}
 return o}
/* cap nhat chu tom tat thua trong o dang mo (o quy hoach, bang thong tin can) sau khi doi sang ranh TP */
function ofCap(pc){var pop=window.__bdgPop,pe=pop&&pop.getElement&&pop.getElement();if(!pe)return;var a=pe.querySelector('.qh-th');if(a)a.innerHTML=thTxt(pc,0);var b=pe.querySelector('.tt-pc');if(b)b.innerHTML=thTxt(pc,1)}
function ofRun(pc,lat,lon,f,my){if(!pc||pc.x||pc.ofp||!pc.ring||pc.ring.length<4)return;var q=ofCtr(pc.ring,[lon,lat]);if(!q)return;pc.ofp=ofq(q,f);pc.ofp.then(function(o){if(my!==SEQ)return;if(ofApply(pc,o)){draw(pc);ofCap(pc)}})}
/* o quy hoach (dong To, thua) dung chung lan hoi nay, khong hoi TP hai lan */
window.__thuaOfq=function(pc,q){return pc&&pc.ofp?pc.ofp:ofq(q,0)};
window.__bdgThua=function(lat,lon){var my=++SEQ;draw(null);var sp=exact(lat,lon)?Promise.resolve(null):snGet(lat,lon);return parcel(lat,lon,null).catch(function(){return null}).then(function(pc){if(my!==SEQ||!pc)return null;draw(pc);if(map.getZoom()<19.3)fit(pc,600);var lt=sp.then(function(S){if(my!==SEQ)return pc;var gl=gpIn(pc,S);return (gl?gpGo(pc,sp,lat,lon,gl,0,0,0):Promise.resolve(null)).then(function(gp){if(my!==SEQ)return pc;if(gp){draw(pc);fit(pc,500);ofCap(pc);return pc}ofRun(pc,lat,lon,0,my);snPick(pc,S,lat,lon);if(pc.sn&&!pc.snx)draw(pc);return pc})});pc.snp=lt;return Promise.race([lt,new Promise(function(ok){setTimeout(function(){ok(pc)},1200)})])})};

var EXP=null;function exL(){if(EX.length)return Promise.resolve();if(!EXP)EXP=fetch('./assets/data/thua.json').then(function(r){return r.ok?r.json():[]}).then(function(a){if(Array.isArray(a)&&a.length&&!EX.length)EX=a}).catch(function(){});return EXP}

function exSo(lat,lon,land,num){var k=String(num||'').toUpperCase(),c=Math.cos(lat*Math.PI/180)*111320;if(!k||!(land>0)||exact(lat,lon))return null;for(var i=0;i<EX.length;i++){var e=EX[i];if(!e||!e.ring||!e.sn||!(e.m2>0)||Math.abs(e.m2-land)>land*.1)continue;if(!e.sn.some(function(s){return String(s[0]).toUpperCase()===k}))continue;var x=0,y=0,n=e.ring.length-1;for(var j=0;j<n;j++){x+=e.ring[j][0]/n;y+=e.ring[j][1]/n}if(Math.hypot((x-lon)*c,(y-lat)*110574)<60&&exact(y,x))return [y,x]}return null}
window.__thuaCore=function(lat,lon,land,num,wd){return exL().then(function(){var zs=exSo(lat,lon,land,num);if(zs){lat=zs[0];lon=zs[1]}var sp=exact(lat,lon)?Promise.resolve(null):snGet(lat,lon);return gpPar(lat,lon,land,num,wd,sp).then(function(pc){if(!pc)return null;return gpGo(pc,sp,lat,lon,num,land,wd,1).then(function(gp){if(gp)return gtCut(gp);return Promise.race([pc.x?null:ofq(ofCtr(pc.ring,[lon,lat]),1),new Promise(function(ok){setTimeout(function(){ok(null)},3500)})]).then(function(o){ofApply(pc,o);return sp}).then(function(S){snPick(pc,S,lat,lon);gpSn(pc,num);return gtCut(pc)})})})})};
/* so nha trong thua phai la so cua tin; tin nhieu so nha: chi can trung mot so */
function gpSn(pc,num){if(!pc.sn||pc.snx||!num)return;var N=gpNum(num),k=[String(num).toLowerCase()];if(N)N.L.forEach(function(a){a.forEach(function(t){k.push(t.toLowerCase())})});var F=pc.sn.filter(function(z){return k.indexOf(String(z[0]).toLowerCase())>=0});if(!F.length){pc.sn=null;return}pc.sn=F.filter(function(z){return !N||z[0]===N.t}).concat(F.filter(function(z){return N&&z[0]!==N.t}))}
window.__thuaLbl=lblAt;
/* nhan so do canh: canh lien tiep thang hang (lech duoi 4 do) ma nhan de len nhau o muc phong dang xem, hoac canh ngan hon mn px, gop thanh mot nhan a + b m dat giua ca doan */
function edCol(a,b){var d=Math.abs(((a-b)%180+180)%180);return Math.min(d,180-d)<4}
/* v10 20/12: hai canh song song nhung lech nhau mot khuc gay (vd ranh TP 160/22 Vo Thi Sau: 1,9 m va 14,12 m cach nhau 1,38 m) thi khong gop nhan; chi gop khi nam tren cung mot duong thang (lech duoi 0,35 m) */
function edOff(a,b){var cl=Math.cos(a.c[1]*Math.PI/180),dx=(b.c[0]-a.c[0])*111320*cl,dy=(b.c[1]-a.c[1])*110574,r=a.r*Math.PI/180;return Math.abs(Math.cos(r)*dy+Math.sin(r)*dx)}

function hauV(pc){var R0=pc&&pc.ring;if(!R0||R0.length<4||pc.x&&!pc.of)return null;var G=gpXY(R0[0]),R=R0.slice(0,-1).map(G.f),n=R.length,h=pc.hd||null,w=h&&+h.w>0?+h.w:0,l=h&&+h.l>0?+h.l:0,A=Math.abs,i,a,b;
 function box(t){var c=Math.cos(t),s=Math.sin(t),q=[1e9,-1e9,1e9,-1e9];R.forEach(function(p){var u=p[0]*c+p[1]*s,v=p[1]*c-p[0]*s;q=[Math.min(q[0],u),Math.max(q[1],u),Math.min(q[2],v),Math.max(q[3],v)]});return q}
 var bt=0,ba=1e18,q,z;for(i=0;i<n;i++){a=R[i];b=R[(i+1)%n];z=Math.atan2(b[1]-a[1],b[0]-a[0]);q=box(z);var ar=(q[1]-q[0])*(q[3]-q[2]);if(ar<ba){ba=ar;bt=z}}
 q=box(bt);var d1=q[1]-q[0],d2=q[3]-q[2],L=Math.log;
 function er(dp,ng){return A(L(ng/w))+(l?A(L(dp/l)):0)}
 var sw=w?er(d2,d1)<er(d1,d2):d2>d1;if(!w&&Math.max(d1,d2)<1.25*Math.min(d1,d2))return null;
 var t0=bt+(sw?Math.PI/2:0),sx=0,sy=0;for(i=0;i<n;i++){a=R[i];b=R[(i+1)%n];var dx=b[0]-a[0],dy=b[1]-a[1],m=dx*dx+dy*dy,e=Math.atan2(dy,dx)-t0;e=Math.atan2(Math.sin(2*e),Math.cos(2*e))/2;if(A(e)<.52){sx+=m*Math.cos(2*e);sy+=m*Math.sin(2*e)}}
 var th=t0+Math.atan2(sy,sx)/2,c=Math.cos(th),s=Math.sin(th),U=R.map(function(p){return [p[0]*c+p[1]*s,p[1]*c-p[0]*s]});q=box(th);var D=q[1]-q[0];if(!(D>2))return null;
 function wid(f){var u=q[0]+D*f,X=[],r=0;for(var i=0;i<n;i++){var a=U[i],b=U[(i+1)%n];if((a[0]>u)!==(b[0]>u))X.push(a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]))}X.sort(function(a,b){return a-b});for(i=0;i+1<X.length;i+=2)r+=X[i+1]-X[i];return r}
 function md(f){return [0,.025,.05,.075,.1].map(function(d){return wid(f+d)}).sort(function(a,b){return a-b})[2]}
 var o={W:[md(.06),md(.84)],G:G,c:c,s:s,u0:q[0],D:D,w:w},dl=A(o.W[0]-o.W[1]),bg=w||(o.W[0]+o.W[1])/2,T=Math.max(.5,.09*bg),mn=o.W[0]<o.W[1]?0:1;o.T=T;
 if(!w){o.v=dl<T?'bang':'do';return o}
 var ld=+h.land||0,nh=String(h.nh||'').trim(),k=/t[oó]p/i.test(nh)?-1:/n[oở]/i.test(nh)?1:0,x=nh.replace(/,/g,'.').match(/(?:^|[^0-9.])([0-9]+(?:[.][0-9]+)?)(?![0-9.]*[ ]*(?:MT|mặt))/i),bn=x?+x[1]:0;if(!(bn>w*.15&&bn<w*4)||/chữ L|×/i.test(nh))bn=0;if(bn&&!k)k=bn<w?-1:1;if(bn&&(bn-w)*k<0)bn=0;
 var g=pc.lg&&pc.lg.m2||0,M=pc.m2+(pc.gt?pc.gt.m2:0);o.kh=(!ld||Math.min(A(M/ld-1),A((M-g)/ld-1),A(pc.m2/ld-1))<=.08)&&Math.min(A(o.W[0]/w-1),A(o.W[1]/w-1),A(wid(.5)/w-1))<=.12;
 o.f=A(L(o.W[0]/w))<=A(L(o.W[1]/w))?0:1;
 if(nh&&(k||bn)){o.v='tin';o.k=k;o.b=bn;o.f=k<0?1-mn:mn;return o}
 if(!o.kh){o.v='lech';o.eq=dl<Math.max(.5,.045*(o.W[0]+o.W[1]));return o}
 if(l&&ld&&A(w*l/ld-1)<=.03||dl<T){o.v='vuong';return o}
 var im=l&&ld?2*(ld/l-w):0;o.r=o.W[1-o.f];if(A(im)>T/2&&(im<0)===(o.r<w)){o.v='ban do';o.k=im<0?-1:1;return o}
 o.v='chua ro';return o}
/* nhan canh truoc, canh sau theo ket luan tren; canh hong va hinh khung giu nguyen */

function edAl(a,b){var cl=Math.cos(a.c[1]*Math.PI/180),r=a.r*Math.PI/180;return Math.cos(r)*(b.c[0]-a.c[0])*111320*cl-Math.sin(r)*(b.c[1]-a.c[1])*110574}
function edSd(a,b){var d=Math.abs(((a.r-b.r)%360+360)%360);return d<4||d>356}
function edGc(e,f){var d;return e!==f&&edSd(e,f)&&(d=edOff(e,f))>=.35&&d<=4&&Math.abs(edAl(e,f))-(e.m+f.m)/2<2}
/* doan ngan 1 den 1,6 m (truoc gio khong co nhan) ma la mot nhanh giat cap o dau thua thi them nhan, xep dung thu tu quanh thua; khong thuoc dau giat cap thi bo (x:1) */
function edX(pc,E){var R=pc&&pc.ring;if(!R||R.length<4||!E.length)return E;var G=gpXY(R[0]),P=R.map(G.f),A=[],M=[],i;
 for(i=0;i<P.length-1;i++){var dx=P[i+1][0]-P[i][0],dy=P[i+1][1]-P[i][1],L=Math.hypot(dx,dy);M.push([(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2]);if(L<1||L>=1.6)continue;var e={m:L,c:[(R[i][0]+R[i+1][0])/2,(R[i][1]+R[i+1][1])/2],r:Math.atan2(-dy,dx)*180/Math.PI,x:1};if(E.some(function(z){var p=G.f(z.c);return Math.hypot(p[0]-M[i][0],p[1]-M[i][1])<.3})||!E.some(function(f){return edGc(e,f)}))continue;if(E[0].t)e.t=nf(L,2)+' m';A.push([i,e])}
 if(!A.length)return E;
 return E.map(function(z){var p=G.f(z.c),b=0,bd=1e9;M.forEach(function(m,k){var d=Math.hypot(p[0]-m[0],p[1]-m[1]);if(d<bd){bd=d;b=k}});return [b,z]}).concat(A).sort(function(a,b){return a[0]-b[0]}).map(function(a){return a[1]})}
/* cac doan ngang o mot dau thua: cung huong voi doan dai nhat, lech nhau tu 0,35 m, cong lai vua bang be ngang do duoc o dau do (sai duoi 0,5 m hoac 12%) thi la giat cap; khong thi giu cach ghi cu */
function hauG(E,I,W){var b=I[0];I.forEach(function(i){if(E[i].m>E[b].m)b=i});var B=E[b],K=I.filter(function(i){return edSd(E[i],B)}).map(function(i){return E[i]}),d=0,s=0;K.forEach(function(e){d=Math.max(d,edOff(B,e));s+=e.m});if(d<.35||Math.abs(s-W)>Math.max(.5,.12*W))return null;K.s=s;K.sort(function(a,z){return edAl(B,a)-edAl(B,z)});K.d=d;return K}
function hauE(pc,Q){var E=(pc&&pc.ed||[]).filter(function(e){return e&&e.c}),o=null;try{o=hauV(pc)}catch(x){}if(!o||o.v==='do')return E;E=edX(pc,E);
 var S=[[],[]],C=E.map(function(e){return e});E.forEach(function(e,i){var p=o.G.f(e.c),u=(p[0]*o.c+p[1]*o.s-o.u0)/o.D,r=-e.r*Math.PI/180;if(Math.abs(Math.cos(r)*o.c+Math.sin(r)*o.s)>.72)return;if(u<.3)S[0].push(i);else if(u>.7)S[1].push(i)});
 var f=o.f||0,V=[0,0],m=(o.W[0]+o.W[1])/2;
 if(o.v==='bang'||o.eq)V=[m,m];else if(o.v==='vuong')V=[o.w,o.w];else{V[f]=(o.kh||o.v==='tin')&&Math.abs(o.W[f]/o.w-1)<=.2?o.w:0;V[1-f]=o.v==='tin'?o.b||0:o.v==='ban do'?o.r:0}
 [0,1].forEach(function(j){var I=S[j];if(!I.length||o.v==='lech'&&!o.eq&&j===f)return;var b=I[0];I.forEach(function(i){if(E[i].m>E[b].m)b=i});I.forEach(function(i){C[i]=null});var K=V[j]?hauG(E,I,o.W[j]):null;if(K){var kk=Math.abs(K.s-V[j])<=Math.max(.5,.12*V[j])?V[j]/K.s:1,q={j:j,T:[],d:K.d};K.forEach(function(e){var n={};for(var k in e)n[k]=e[k];if(!n.t)n.t=nf(e.m*kk,1)+' m';n.g=2;delete n.x;C[E.indexOf(e)]=n;q.T.push(n.t)});if(Q)Q.push(q);return}if(V[j]){var e={};for(var k in E[b])e[k]=E[b][k];e.t=nf(V[j],o.v==='bang'||o.v==='lech'||o.v==='ban do'&&j!==f?1:2)+' m';C[b]=e}});
 return C.filter(function(e){return e&&!e.x})}
function hauT(pc){var o=null,Q=[],gc='';try{o=hauV(pc);hauE(pc,Q)}catch(x){}Q.forEach(function(q){gc+=' '+(o.v==='tin'||o.v==='ban do'?q.j===(o.f||0)?'Mặt trước':'Mặt sau':'Một cạnh ngang')+' giật cấp, không liền một đường: '+q.T.join(' + ')+', lệch nhau'+(q.T.length===2?' '+nf(q.d,1)+' m':'')+'.'});if(!o||!o.w||o.eq)return gc?'<span class=tt-lgp>'+gc.slice(1)+'</span>':'';var t=o.v==='vuong'?'Ngang trước và sau bằng nhau, '+nf(o.w,2)+' m.':o.v==='tin'?(o.k<0?'Tóp hậu':'Nở hậu')+(o.b?' '+nf(o.b,2)+' m':'')+' theo tin.':o.v==='ban do'?(o.k<0?'Phía sau hẹp hơn':'Phía sau rộng hơn')+', khoảng '+nf(o.r,1)+' m.':'Có một cạnh ngang chưa đủ chắc nên không ghi số.';return '<span class=tt-lgp>'+t+gc+'</span>'}
function edL(pc,pxm,mn){var E=hauE(pc),G=[];mn=mn||0;
 E=E.map(function(e){if(e.g||!E.some(function(f){return edGc(e,f)}))return e;var n={};for(var k in e)n[k]=e[k];n.g=1;return n});
 function tx(e){return e.t||nf(e.m,1)+' m'}
 function jn(l,e){return edCol(l.r,e.r)&&edOff(l,e)<.35&&((l.m+e.m)/2*pxm<(tx(l).length+tx(e).length)*3.4+10||l.m*pxm<mn||e.m*pxm<mn)}
 E.forEach(function(e){var g=G[G.length-1];if(g&&jn(g[g.length-1],e))g.push(e);else G.push([e])});
 if(G.length>1){var gl=G[G.length-1];if(jn(gl[gl.length-1],G[0][0])){G.pop();G[0]=gl.concat(G[0])}}
 return edG(G.map(function(g){if(g.length===1)return g[0].g?{t:tx(g[0]),c:g[0].c,r:g[0].r,m:g[0].m,g:g[0].g}:{t:tx(g[0]),c:g[0].c,r:g[0].r,m:g[0].m};
  var M=0,x=0,y=0;g.forEach(function(e){M+=e.m;x+=e.c[0]*e.m;y+=e.c[1]*e.m});
  var q=g.map(function(e){return tx(e).replace(/ m$/,'')});if(g[0].r>90||g[0].r<-90)q.reverse();
  return {t:q.join(' + ')+' m',c:[x/M,y/M],r:g[0].r,m:M}}),pxm,mn)}
/* canh thua 25/12: hai nhan giat cap song song ma de len nhau thi day moi nhan doc theo canh cua no, ra xa khuc gay. Trang can (mn>0) nhan nam ngoai vien nen chi day nhan cua dau thua giat cap */
function edG(L,pxm,mn){var P=[],D=L.map(function(){return 0});for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++){var a=L[i],b=L[j];if(!a.g||!b.g||mn&&(a.g<2||b.g<2)||!edSd(a,b))continue;var du=edAl(a,b)*pxm,w=(a.t.length+b.t.length)*3.4+8;if(edOff(a,b)*pxm>=15||Math.abs(du)>=w)continue;P.push([i,j,(w-Math.abs(du))/pxm*(du<0?-1:1)]);D[i]++;D[j]++}
 /* nhan nam giua hai nhan khac thi dung yen, nhan ngoai dich du; con lai moi nhan dich mot nua */
 P.forEach(function(p){var a=L[p[0]],b=L[p[1]],fa=D[p[0]]>D[p[1]]?0:D[p[0]]<D[p[1]]?1:.5,r=a.r*Math.PI/180,cl=Math.cos(a.c[1]*Math.PI/180),ex=Math.cos(r)*p[2]/(111320*cl),ey=-Math.sin(r)*p[2]/110574;a.c=[a.c[0]-ex*fa,a.c[1]-ey*fa];b.c=[b.c[0]+ex*(1-fa),b.c[1]+ey*(1-fa)]});return L}
window.__thuaEdl=edL;
function init(){if(!sec)return;map=window.__bdgMap;if(!map||!window.__bdgPop)return setTimeout(init,300);
 var go=function(){['p-sale','p-sold'].forEach(function(id){map.on('click',id,open)});window.__bdgPop.on('close',function(){SEQ++;draw(null)});fetch('./assets/data/doan.json').then(function(r){return r.json()}).then(function(a){SEG=a}).catch(function(){});fetch('./assets/data/thua.json').then(function(r){return r.ok?r.json():[]}).then(function(a){if(Array.isArray(a))EX=a}).catch(function(){})};
 if(map.loaded()||map.isStyleLoaded())go();else map.once('load',go)}
init();
})();


(function(){
var sec=document.getElementById('bdg');if(!sec)return;
var map=null,B=['literal',['Noto Sans Bold']],R=['literal',['Noto Sans Regular']],RED='rgb(122,27,34)',INK='#1d1d1f';
var TF=['format',['coalesce',['get','lb1'],''],{'text-font':B,'text-color':INK},['case',['all',['has','lb1'],['has','lb2']],['concat','  ',['get','lb2']],['has','lb2'],['get','lb2'],''],{'text-font':B,'text-color':['case',['>',['coalesce',['get','ct'],0],6],RED,INK]},'\n',{},['coalesce',['get','lb3'],''],{'text-font':R,'font-scale':.88,'text-color':'#48484a'}];
var PT={'text-color':INK,'text-halo-color':'rgba(255,255,255,.92)','text-halo-width':1.4,'text-halo-blur':.2};
function qon(){return sec.classList.contains('qhon')}
function opOn(){if(sec.classList.contains('d3'))return qon()&&!!sec.__opd;try{return localStorage.getItem('koh_bdg_op')!=='0'}catch(e){return true}}
function on(){return qon()&&opOn()}
function add(){if(map.getSource('opho'))return;
 map.addSource('opho',{type:'vector',tiles:[location.origin+'/qpk/{z}/{x}/{y}.pbf'],minzoom:14,maxzoom:15,bounds:[106.33,10.35,107.03,11.17],attribution:'Ô phố theo đồ án quy hoạch phân khu TP.HCM'});
 var bf=map.getLayer('mt-glow')?'mt-glow':undefined;
 map.addLayer({id:'opho-ln',type:'line',source:'opho','source-layer':'qh_phankhu',minzoom:14,filter:['!=',['get','KyHieuLoaiDat'],'DGT'],layout:{visibility:'none','line-join':'round'},paint:{'line-color':INK,'line-opacity':['interpolate',['linear'],['zoom'],14,.3,17,.55],'line-width':['interpolate',['linear'],['zoom'],14,.6,18,1.4]}},bf);
 map.addLayer({id:'opho-lb',type:'symbol',source:'opho','source-layer':'qh_phankhu',minzoom:16,filter:['any',['has','lb2'],['has','lb3']],layout:{visibility:'none','text-field':TF,'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],15,11,18,13],'text-line-height':1.25,'text-max-width':12,'text-padding':6},paint:PT},bf)}
function keep(){if(!map.getLayer('opho-lb'))return;for(var k in PT){try{if(JSON.stringify(map.getPaintProperty('opho-lb',k))!==JSON.stringify(PT[k]))map.setPaintProperty('opho-lb',k,PT[k])}catch(e){}}}
function vis(){if(!map)return;var v=on();if(map.getLayer('label_other')){var kp=map.getLayoutProperty('label_other','visibility')||'visible';if(v&&kp!=='none'){map.setLayoutProperty('label_other','visibility','none');sec.__kpH=1}else if(!v&&sec.__kpH){map.setLayoutProperty('label_other','visibility','visible');sec.__kpH=0}}if(v)add();['opho-ln','opho-lb'].forEach(function(id){if(map.getLayer(id)&&map.getLayoutProperty(id,'visibility')!==(v?'visible':'none'))map.setLayoutProperty(id,'visibility',v?'visible':'none')});keep()}
function init(){map=window.__bdgMap;if(!map)return setTimeout(init,300);
 var go=function(){vis();new MutationObserver(vis).observe(sec,{attributes:true,attributeFilter:['class']});map.on('styledata',function(){if(on()&&!map.getSource('opho')){try{vis()}catch(e){}}else keep()})};
 if(map.loaded()||map.isStyleLoaded())go();else map.once('load',go)}


var CSS='.op-tg{position:absolute;z-index:4;display:flex;align-items:center;gap:7px;height:40px;padding:0 13px 0 12px;border:0;border-radius:999px;font:600 12px/1 Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 0 0 1px rgba(0,0,0,.05),0 6px 20px rgba(0,0,0,.14);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);-webkit-tap-highlight-color:transparent}.op-tg[hidden]{display:none}.op-tg.mn{border-radius:0 999px 999px 0;width:44px;padding:0 0 0 12px}.op-tg.mn span{display:none}.op-tg svg{flex:none;width:19px;height:19px}.op-tg svg,.op-tg span{transition:opacity .15s}.op-tg[aria-pressed=false] svg,.op-tg[aria-pressed=false] span{opacity:.4}.op-tg:focus-visible{outline:2px solid #1877F2;outline-offset:2px}@media (prefers-reduced-motion:reduce){.op-tg svg,.op-tg span{transition:none}}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
var BT=document.createElement('button');BT.type='button';BT.className='op-tg';BT.hidden=true;BT.setAttribute('aria-label','Bật hoặc tắt tầng cao, hệ số, mật độ của ô phố');
BT.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V7l6-3v17"/><path d="M10 21V9l10 3v9"/><path d="M3 21h18"/><path d="M7 9v.01M7 12v.01M7 15v.01M14 14v.01M17 14v.01M14 17v.01M17 17v.01"/></svg><span>Tầng cao · Hệ số · Mật độ</span>';BT.setAttribute('aria-label','Tầng cao, hệ số, mật độ');BT.title='Bật hoặc tắt tầng cao, hệ số, mật độ';
function syncB(){BT.setAttribute('aria-pressed',opOn()?'true':'false')}
BT.addEventListener('click',function(e){e.stopPropagation();if(sec.classList.contains('d3')){sec.__opd=!opOn();if(sec.__opd){var A3=window.__bdg3d;if(A3&&A3.moqh)A3.moqh();if(sec.__qhm)sec.__qhm()}}else try{localStorage.setItem('koh_bdg_op',opOn()?'0':'1')}catch(x){}syncB();vis()});
var LGo=null,RO=window.ResizeObserver?new ResizeObserver(function(){pos()}):null;
function pos(){var lg=sec.querySelector('.qh-lg');
 if(lg&&lg!==LGo){LGo=lg;new MutationObserver(pos).observe(lg,{attributes:true,attributeFilter:['class','hidden','style']});if(RO)RO.observe(lg)}
 var show=!!(lg&&!lg.hidden&&(qon()||sec.classList.contains('d3'))&&lg.getClientRects().length);BT.hidden=!show;if(!show)return;
 if(BT.parentNode!==lg.parentNode)lg.parentNode.insertBefore(BT,lg);
 var cs=getComputedStyle(lg),bg=cs.backgroundColor;if(BT.style.background!==bg){BT.style.background=bg;BT.style.color=cs.color;BT.style.setProperty('--opbg',bg)}
 BT.classList.toggle('mn',lg.classList.contains('mn'));syncB();
 BT.style.left=lg.offsetLeft+'px';BT.style.top=(lg.offsetTop-BT.offsetHeight-8)+'px'}
new MutationObserver(function(){pos()}).observe(sec,{attributes:true,attributeFilter:['class']});
window.addEventListener('resize',function(){pos()});setInterval(pos,1500);setTimeout(pos,300);
init();
})();


(function(){
var sec=document.getElementById('bdg');if(!sec||!window.__bdgMap)return;
var mq=window.matchMedia?matchMedia('(max-width:700px)'):{matches:false};
function lg(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lp(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
var S=null;
function tabOn(){return sec.querySelector('.bdg-dk [role=tab][aria-selected=true]')}
function nbB(){return sec.querySelector('.bdg-nenx')}
/* tat cham can; nut hien san truoc khi tai xong du lieu chua bam duoc thi cho lan ve lai */
function lyOff(){if(!S)return;['sale','sold'].forEach(function(k){if(S.lyd[k])return;var q=document.querySelector('#bdgly [data-k='+k+']');if(!q||!q.onclick)return;S.lyd[k]=1;if(q.getAttribute('aria-pressed')==='true'){q.click();S.ly.push(k)}})}
function on(){if(S)return;S={ly:[],lyd:{},dk:null,nen:false};lyOff();
 var a=tabOn();if(a){var d=a.getAttribute('data-d');S.dk=d?'[data-d='+d+']':a.classList.contains('bdg-ddt')?'.bdg-ddt':null;a.click()}
 if(lg('koh_bdg_ga1')!=='1'){if(sec.classList.contains('dk'))lp('koh_bdg_ga1','1');else{var nb=nbB();if(nb){var o=lg('koh_bdg_nen');nb.click();lp('koh_bdg_nen',o);S.nen=true;lp('koh_bdg_ga1','1')}}}}
function off(){if(!S)return;var s=S;S=null;
 s.ly.forEach(function(k){var q=document.querySelector('#bdgly [data-k='+k+']');if(q&&q.getAttribute('aria-pressed')!=='true')q.click()});
 if(s.dk&&!mq.matches&&!tabOn()){var b=sec.querySelector('.bdg-dk '+s.dk);if(b){var sv=[].map.call(sec.querySelectorAll('.bdg-dk [role=switch],#bdgch > button.bdg-c:first-child'),function(x){return [x,x.getAttribute('aria-checked'),x.getAttribute('aria-pressed')]});b.click();sv.forEach(function(x){if(x[0].getAttribute('aria-checked')!==x[1]||x[0].getAttribute('aria-pressed')!==x[2])x[0].click()})}}
 if(s.nen&&sec.classList.contains('dk')){var nb=nbB();if(nb){var o=lg('koh_bdg_nen');nb.click();lp('koh_bdg_nen',o)}}}
function hook(n){var g=sec.querySelector('.kgo');if(!g){if(n<60)setTimeout(function(){hook(n+1)},250);return}
 var st=g.getAttribute('aria-pressed')==='true';if(st)on();
 if(!window.MutationObserver)return;
 new MutationObserver(function(){var v=g.getAttribute('aria-pressed')==='true';if(v===st)return;st=v;if(v)on();else off()}).observe(g,{attributes:true,attributeFilter:['aria-pressed']});
 var y=document.getElementById('bdgly');if(y)new MutationObserver(function(){if(S)lyOff()}).observe(y,{childList:true})}
hook(0);
/* nut Do toi ga trong o duong: thu gon truoc khi do; nguoi xem tu bam nen, tab, cham can khi dang do thi giu lua chon do */
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
 if(t.closest('#bdg [data-gd]')){on();setTimeout(function(){var g=sec.querySelector('.kgo');if(S&&g&&g.getAttribute('aria-pressed')!=='true')off()},400);return}
 if(!S||!e.isTrusted)return;
 if(t.closest('#bdg .bdg-nenx'))S.nen=false;
 else if(t.closest('#bdg .bdg-dk'))S.dk=null;
 else{var q=t.closest('#bdgly [data-k]');if(q){var k=q.getAttribute('data-k');S.lyd[k]=1;S.ly=S.ly.filter(function(x){return x!==k})}}},true);
})();


(function(){
var sec=document.getElementById('bdg'),map=window.__bdgMap,ML=window.maplibregl;if(!sec||!map||map.__gtt)return;map.__gtt=1;
var AREA='#kvp,.bdg-dk,#bdgch,#bdgly,.bdg-rc',WIN=1600,T0=0,BY=0,PO=[],th=0,el=null;
function now(){return Date.now()}
function rm(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}
/* nho cac o thong tin dang mo tren ban do */
try{if(ML&&ML.Popup&&!ML.Popup.prototype.__gtt){var pa=ML.Popup.prototype.addTo;ML.Popup.prototype.__gtt=1;ML.Popup.prototype.addTo=function(){var r=pa.apply(this,arguments);try{var i=PO.indexOf(this);if(i>=0)PO.splice(i,1);PO.push(this);if(PO.length>12)PO.shift()}catch(e){}return r}}}catch(e){}
function kgo(){var b=sec.querySelector('.kgo');return !!b&&b.getAttribute('aria-pressed')==='true'}
/* diem quan tam: diem Do toi ga, roi den o thong tin mo gan nhat */
function foc(){var g=window.__bdgGA;if(g&&g.pt&&kgo())return [+g.pt[0],+g.pt[1]];
 var w=window.__bdgPop;if(w&&PO.indexOf(w)<0)PO.unshift(w);
 for(var i=PO.length-1;i>=0;i--){var p=PO[i];try{if(p.isOpen&&p.isOpen()){var l=p.getLngLat();if(l)return [l.lng,l.lat]}}catch(e){}}return null}
function seen(c){try{var p=map.project(c),k=map.getCanvas(),w=k.clientWidth||k.width,h=k.clientHeight||k.height;return p.x>=0&&p.y>=0&&p.x<=w&&p.y<=h}catch(e){return false}}
function run(f,ar){BY++;try{return f.apply(map,ar)}finally{BY--}}
/* ban do tu di chuyen ngay sau khi bam tab / lop / khu vuc: giu nguyen diem quan tam. Phong to (nut Quy hoach) thi phong to ngay tai diem do; thu ve vung chon thi de nut Xem ca vung */
function wrap(nm){var f=map[nm];if(typeof f!=='function')return;
 map[nm]=function(a){
  if(BY||!T0||now()-T0>WIN)return f.apply(map,arguments);
  var c=foc();if(!c||!seen(c))return f.apply(map,arguments);
  if(nm!=='fitBounds'){var o=a||{};if(o.zoom!=null&&+o.zoom>=map.getZoom()+0.5){var o2={},k;for(k in o)o2[k]=o[k];o2.center=c;delete o2.offset;delete o2.around;return run(f,[o2])}return map}
  var ar=[].slice.call(arguments);say(function(){run(f,ar)});return map}}
['fitBounds','flyTo','easeTo','jumpTo'].forEach(wrap);
/* o nho bao ban do dang giu diem, kem nut xem ca vung vua chon */
function say(go){if(!el){el=document.createElement('div');el.className='bdg-gtt';el.setAttribute('role','status');el.hidden=true;
  el.innerHTML='<span>Giữ nguyên điểm đang xem</span><button type=button>Xem cả vùng</button>';sec.appendChild(el);
  el.querySelector('button').addEventListener('click',function(){var g=el._go;hide();if(g)g()})}
 el._go=go;el.hidden=false;void el.offsetWidth;el.classList.add('on');clearTimeout(th);th=setTimeout(hide,6000)}
function hide(){if(!el)return;el.classList.remove('on');el._go=null;clearTimeout(th);setTimeout(function(){if(el&&!el.classList.contains('on'))el.hidden=true},rm()?0:220)}
map.on('movestart',function(e){if(e&&e.originalEvent)hide()});
var cs=document.createElement('style');cs.textContent='#bdg .bdg-gtt{position:absolute;left:0;right:0;margin:0 auto;width:max-content;bottom:calc(var(--bdbh,0px) + 44px);z-index:7;display:flex;align-items:center;gap:12px;max-width:calc(100% - 24px);box-sizing:border-box;padding:4px 4px 4px 16px;border-radius:999px;background:#111;color:#fff;font:500 14px/1.3 Inter,system-ui,-apple-system,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.22);opacity:0;transform:translateY(8px);transition:opacity .18s ease,transform .18s ease;pointer-events:none}#bdg .bdg-gtt.on{opacity:1;transform:none;pointer-events:auto}#bdg .bdg-gtt[hidden]{display:none}#bdg .bdg-gtt span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#bdg .bdg-gtt button{flex:none;height:40px;padding:0 16px;border:0;border-radius:999px;background:#fff;color:#111;font:600 14px/1 Inter,system-ui,-apple-system,sans-serif;cursor:pointer}#bdg .bdg-gtt button:focus-visible{outline:2px solid #2FD3BE;outline-offset:2px}#bdg.dk .bdg-gtt{background:#F5F6F7;color:#111}#bdg.dk .bdg-gtt button{background:#111;color:#fff}@media (prefers-reduced-motion:reduce){#bdg .bdg-gtt{transition:none}}';document.head.appendChild(cs);
/* nguon cua lan di chuyen: bam tab / lop / khu vuc thi giu trong tam trong 1,6 giay; cham, keo, cuon ban do hay bam cho khac thi bo */
document.addEventListener('click',function(e){if(!e.isTrusted)return;var t=e.target;if(!t||!t.closest||!t.closest('#bdg'))return;if(t.closest('.bdg-gtt'))return;
 hide();T0=t.closest(AREA)&&!t.closest('.maplibregl-popup')?now():0},true);
var mc=map.getContainer();['pointerdown','wheel','touchstart','keydown'].forEach(function(n){mc.addEventListener(n,function(e){if(e.isTrusted)T0=0},{capture:true,passive:true})});
})();


(function(){
var sec=document.getElementById('bdg'),map=window.__bdgMap;if(!sec||!map||sec.__tim)return;sec.__tim=1;
var DURL='./assets/data/duong.json',LS='koh_bdg_tim';
var D=null,DP=null,E=[],QA=[],el=null,inp=null,lst=null,stt=null,opn=null,clr=null,ON=false,act=-1,rows=[],seq=0,tmr=0,TDC={},KB=0;
var CM=new RegExp('['+String.fromCharCode(768)+'-'+String.fromCharCode(879)+']','g');
var AL={'cmt8':'cach mang thang tam','cach mang thang 8':'cach mang thang tam','ba thang hai':'3 thang 2','ba thang 2':'3 thang 2','3/2':'3 thang 2','xvnt':'xo viet nghe tinh','nkkn':'nam ky khoi nghia','ntmk':'nguyen thi minh khai','2/9':'2 thang 9'};
function rm(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}
function mob(){return !!(window.matchMedia&&matchMedia('(max-width:700px)').matches)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function sq(s){return String(s||'').split(' ').filter(function(x){return x}).join(' ')}
function nm0(s){return sq(String(s||'').normalize('NFD').replace(CM,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase().replace(/[,.;:()]/g,' '))}
function nm(s){return strip(nm0(s))}
function strip(s){if(s.indexOf('duong ')===0)return s.slice(6);if(s.indexOf('dai lo ')===0)return s.slice(7);return s}
function isN(x){return /^[0-9][0-9a-z]*([/-][0-9a-z]+)*$/.test(x||'')}
function alias(R){if(AL[R])return AL[R];for(var k in AL){if(R.indexOf(k+' ')===0)return AL[k]+R.slice(k.length)}return R}
function ini(k){return k.split(' ').map(function(w){return w[0]}).join('')}
function tok(R,k){var a=R.split(' '),b=k.split(' '),j=0;for(var i=0;i<a.length;i++){while(j<b.length&&b[j].indexOf(a[i])!==0)j++;if(j>=b.length)return false;j++}return true}
/* danh sach ten duong (OpenStreetMap), tai khi go lan dau */
function load(){if(D)return Promise.resolve(D);if(DP)return DP;
 DP=fetch(DURL).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D=j;
  E=j.d.map(function(a){var k=nm(a[0]),ds=[];for(var i=3;i+1<a.length;i+=2)ds.push([a[i],a[i+1]]);return {n:a[0],r:a[1],t:a[2],k:k,i:ini(k),ds:ds}});
  QA=[];j.q.forEach(function(q,i){var n=nm(q),a=[n],m=n.match(/^quan ([0-9]+)$/);if(m)a.push('q'+m[1],'q '+m[1],'quan'+m[1]);else if(n!=='binh tan'){var w=n.split(' ');if(w.length===2)a.push(w[0][0]+w[1][0])}a.forEach(function(x){QA.push([x,i])})});
  return D}).catch(function(){DP=null;return null});return DP}
/* phan go sau ten duong: tim ten quan; phuong, thanh pho thi bo qua; con chu la thi khong phai cach doc nay */
function noise(a){var o=[],k=0;while(k<a.length){var t=a[k];
 if(/^[pf][0-9]+[a-z]?$/.test(t)||t==='tp'||t==='tphcm'||t==='hcm'||t==='vn'||t==='saigon'){k++;continue}
 if(t==='p'||t==='f'||t==='phuong'||t==='xa'){k=a.length;continue}
 if((t==='thanh'&&a[k+1]==='pho')||(t==='sai'&&a[k+1]==='gon')||(t==='viet'&&a[k+1]==='nam')){k+=2;continue}
 if(t==='ho'&&a[k+1]==='chi'){k+=2;if(a[k]==='minh')k++;continue}
 o.push(t);k++}return o}
function qhint(h){if(!h)return -1;var w=h.split(' '),b=-1,bi=0,bl=0,i,j,q;
 for(i=0;i<w.length;i++)for(j=i+1;j<=w.length&&j<=i+3;j++){var x=w.slice(i,j).join(' ');for(q=0;q<QA.length;q++)if(QA[q][0]===x&&j-i>bl){b=QA[q][1];bi=i;bl=j-i}}
 var rest;if(b>=0)rest=w.slice(0,bi).concat(w.slice(bi+bl));
 else{var l2=w.slice(-2).join(' '),l1=w[w.length-1];rest=w;
  for(q=0;q<QA.length;q++){var y=QA[q][0];if(w.length>=2&&l2.length>=3&&y.indexOf(l2)===0){b=QA[q][1];rest=w.slice(0,-2);break}if(l1.length>=2&&y.indexOf(l1)===0){b=QA[q][1];rest=w.slice(0,-1);break}}}
 if(noise(rest).length)return -2;return b}
function cell(c){return [106+Math.floor(c/1000)/1000,10+(c%1000)/1000]}
function qn(i){return D&&D.q[i]||''}
/* tim: so nha (neu co) + ten duong + quan (neu go them) */
function srch(q){var t=nm(q);if(!t||!E.length)return [];var w=t.split(' '),i0=0,C=[],du=nm0(q).indexOf('duong ')===0;
 if((w[0]==='so'||w[0]==='sn')&&w.length>2&&isN(w[1]))i0=1;
 if(isN(w[i0])&&w.length>i0+1)add(C,w.slice(i0+1).join(' '),w[i0].toUpperCase());
 add(C,t,'',0,du);if(/^[0-9]/.test(t)&&(w.length>1||du))add(C,'so '+t,'',15);
 if(!C.length)gan1(C,w.slice(i0));C.sort(function(a,b){return b.s-a.s});var seen={},out=[];
 for(var i=0;i<C.length&&out.length<6;i++){var c=C[i],key=c.e.n+'|'+c.so+'|'+c.ds.map(function(d){return d[0]}).join(',');if(seen[key])continue;seen[key]=1;out.push(c)}
 return out}
/* go hoac doc lech mot chu (Tran Mao thay cho Tran Nao): chi dung khi khong thay ten nao khop */function hopq(i,d){return i<0||d===i||qn(i)==='Thủ Đức'&&/^Quận [29]$/.test(qn(d))}function lech1(a,b){if(a===b)return true;var m=a.length,n=b.length,i=0,j=0;if(Math.abs(m-n)>1)return false;while(i<m&&i<n&&a[i]===b[i])i++;while(j<m-i&&j<n-i&&a[m-1-j]===b[n-1-j])j++;var x=m-i-j,y=n-i-j;return x<=1&&y<=1||x===2&&y===2&&a[i]===b[i+1]&&a[i+1]===b[i]}function am(s){return s.split(' ').map(function(w){return w.replace(/^(m|l)/,'n').replace(/^x/,'s').replace(/^ch/,'tr').replace(/^(gi|v|r)/,'d').replace(/ng$/,'n').replace(/c$/,'t')}).join(' ')}function gan1(C,W){var so='';if(W.length>1&&isN(W[0])){so=W[0].toUpperCase();W=W.slice(1)}E.forEach(function(e){var n=e.k.split(' ').length,x=W.slice(0,n).join(' ');if(W.length<n||x.length<5||/[0-9]/.test(x)||!lech1(x,e.k))return;var h=W.slice(n).join(' '),qi=qhint(h);if(h&&qi===-2)return;var ds=e.ds.filter(function(d){return hopq(qi,d[0])}),b=50-(e.r-1)*0.4+Math.min(3,e.t/60)+(am(x)===am(e.k)?6:0);ds.slice(0,3).forEach(function(d,j){C.push({e:e,so:so,ds:[d],s:b-j*0.6})})})}function add(C,R,so,pen,fo){R=alias(strip(sq(R)));if(!R||(!so&&!fo&&R.indexOf(' ')<0&&isN(R)))return;pen=pen||0;
 E.forEach(function(e){var s=0,h='',k=e.k;
  if(R===k)s=100;else if(R.indexOf(k+' ')===0){s=92;h=R.slice(k.length+1)}else if(R.length>=2&&k.indexOf(R)===0)s=80-Math.min(10,(k.length-R.length)/3);else if(R.length>=2&&R.length<=4&&R.indexOf(' ')<0&&R===e.i)s=66;else if(R.length>=3&&tok(R,k))s=58;
  if(!s)return;var qi=qhint(h);if(h&&qi===-2){if(h.length>=3)return;s-=8}
  var ds=e.ds.filter(function(d){return hopq(qi,d[0])});if(!ds.length)return;
  var b=s-pen-(e.r-1)*0.4+Math.min(3,e.t/60);
  if(so&&ds.length<=3){C.push({e:e,so:so,ds:ds,s:b});return}
  ds.slice(0,3).forEach(function(d,j){C.push({e:e,so:so,ds:[d],s:b-j*0.6})})})}
/* giao dien */
function ico(p){return '<svg viewBox=0,0,24,24 width=18 height=18 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true focusable=false>'+p+'</svg>'}
var IS=ico('<circle cx=11 cy=11 r=7></circle><path d=M20,20l-3.5,-3.5></path>'),IX=ico('<path d=M6,6l12,12M18,6L6,18></path>'),IH=ico('<path d=M15,6l-6,6l6,6></path>');

function build(){if(el)return;el=document.createElement('div');el.className='bdg-tim';el.id='bdgtim';el.hidden=true;
 el.innerHTML='<button type=button class=tim-h aria-label=Thu&#32;gọn&#32;cột&#32;trái title=Thu&#32;gọn>'+IH+'</button><button type=button class=tim-o aria-label=Mở&#32;cột&#32;trái title=Mở&#32;rộng>'+IH+'</button>';
 sec.appendChild(el);opn=el.querySelector('.tim-o');
 el.querySelector('.tim-h').addEventListener('click',function(){var c=sec.querySelector('.d3c'),A=window.__bdg3d;if(c&&c.getClientRects().length&&A&&A.thu)A.thu();mode(false)});opn.addEventListener('click',function(){mode(true)});
 stt=document.createElement('p');stt.className='tim-s';stt.setAttribute('role','status');stt.setAttribute('aria-live','polite');stt.hidden=true;sec.appendChild(stt);stt.addEventListener('click',function(){say('')});
 var IA='role=combobox aria-autocomplete=list aria-expanded=false aria-controls=bdgtiml';
 bx=document.createElement('div');bx.id='bdgtk';bx.hidden=true;
 bx.innerHTML='<div class=tk-b>'+IS+'<input id=bdgtimq type=text '+IA+' autocomplete=off autocapitalize=off spellcheck=false enterkeyhint=search aria-label="Tìm trên Koh Map" placeholder="Địa chỉ, tên dự án, nhà phố 3D"><button type=button class=tim-x aria-label="Xoá chữ" hidden>'+IX+'</button><button type=button class=tk-d>Đóng</button></div><div class=tim-l id=bdgtiml role=listbox aria-label="Kết quả tìm" hidden></div><button type=button class=tk-w>'+IS+'<span></span></button>';
 
 nn=document.createElement('div');nn.id='bdgtkn';nn.hidden=true;nn.addEventListener('click',dong);document.body.appendChild(nn);document.body.appendChild(bx);own=inp=bx.querySelector('input');lst=bx.querySelector('.tim-l');clr=bx.querySelector('.tim-x');
 own.addEventListener('input',go1);own.addEventListener('keydown',key);
 clr.addEventListener('click',function(){inp.value='';clr.hidden=true;say('');show(false);inp.focus()});
 bx.querySelector('.tk-d').addEventListener('click',dong);bx.querySelector('.tk-w').addEventListener('click',toan);
 bx.addEventListener('mousedown',function(e){if(!e.target.closest('input'))e.preventDefault()});
 lst.addEventListener('click',function(e){var o=e.target.closest('[role=option]');if(o){KB=0;pick(+o.getAttribute('data-i'),!!e.target.closest('.tim-3'))}});
 /* may tinh: muon chinh o tim cua header; bat su kien truoc bang goi y chung cua trang */
 hf=document.querySelector('header.top .hsf');hi=hf&&hf.querySelector('input');
 if(hi){hi.placeholder='Tìm địa chỉ, tên dự án, nhà phố 3D…';hi.setAttribute('aria-label','Tìm trên Koh Map');IA.split(' ').forEach(function(x){x=x.split('=');hi.setAttribute(x[0],x[1])});
  var BT={focus:mo,click:mo,input:function(){mo();go1()},keydown:key};Object.keys(BT).forEach(function(k){hf.addEventListener(k,function(e){if(e.target!==hi)return;e.stopPropagation();BT[k](e)},true)});
  hi.addEventListener('blur',function(){setTimeout(function(){if(may()&&!bx.hidden&&document.activeElement!==hi&&!bx.contains(document.activeElement))dong()},180)});
  var o=document.querySelector('.so.dk .sx');if(o)o.click();if(document.activeElement===hi)setTimeout(mo,0)}
 /* dien thoai, may tinh bang: nut tim footer va bieu tuong tim header deu bam vao .hsrch */
 document.addEventListener('click',function(e){if(qua||!sec.isConnected||!e.target.closest||!e.target.closest('header.top .hsrch'))return;e.preventDefault();e.stopImmediatePropagation();mo()},true);
 document.addEventListener('pointerdown',function(e){if(!bx.hidden&&may()&&!bx.contains(e.target)&&!hf.contains(e.target))dong()},true);
 var vv=window.visualViewport;function cao(){if(bx.hidden)return;if(may())dat();else thap()}
 if(vv)vv.addEventListener('resize',cao);window.addEventListener('resize',cao);
 /* ban do mo trong khung xem nhanh khong co header, footer: them nut tim o cum nut duoi */
 if(document.body.classList.contains('pk')){var g=document.createElement('div'),c=sec.querySelector('.maplibregl-ctrl-bottom-right');g.className='maplibregl-ctrl maplibregl-ctrl-group bdg-neng tk-n';g.innerHTML='<button type=button aria-label="Tìm trên Koh Map" title="Tìm">'+IS+'</button>';g.firstChild.addEventListener('click',mo);if(c)c.insertBefore(g,c.firstChild)}
 var cs=document.createElement('style');cs.textContent=CSS;document.head.appendChild(cs)}
var bx=null,nn=null,own=null,hf=null,hi=null,qua=0,ts=0;
function may(){return !!hf&&hf.offsetWidth>0}
function dat(){var r=hf.getBoundingClientRect(),w=Math.min(innerWidth-32,Math.max(r.width,380));bx.style.setProperty('--tkh','248px');bx.style.width=w+'px';bx.style.left=Math.max(16,Math.min(r.left,innerWidth-16-w))+'px';bx.style.top=Math.round(r.bottom+8)+'px'}
/* dien thoai: danh sach cao nhat 4 dong, ban phim cang cao thi cang thap, luon chua cho thay ban do */
function thap(){var v=window.visualViewport,h=v&&v.scale===1?v.height:innerHeight;bx.style.setProperty('--tkh',Math.max(92,Math.min(188,Math.round(h*.6-104)))+'px')}
function mo(){if(!bx.hidden)return;var m=may();inp=m?hi:own;bx.hidden=false;bx.className=m?'tk-m':'';if(m)dat();else{bx.removeAttribute('style');thap();nn.hidden=false;clr.hidden=!own.value;own.focus();own.select()}
 nhan();load();if(window.__bdgDA)window.__bdgDA.tai();run()}
function dong(){if(!bx||bx.hidden)return;show(false);bx.hidden=nn.hidden=true;inp.setAttribute('aria-expanded','false');if(inp===own)own.blur()}
function go1(){clr.hidden=!inp.value;say('');nhan();clearTimeout(tmr);tmr=setTimeout(run,70)}
function nhan(){var q=sq(inp.value);bx.classList.toggle('tk-r',!q);bx.querySelector('.tk-w span').textContent='Tìm tin đăng, thành viên'+(q?': '+q:'')}
/* sang tim kiem chung cua trang, mang theo chu dang go */
function toan(){var v=inp.value,b=document.querySelector('header.top .hsrch'),i;dong();if(!b){location.href='/mua-ban'+(v?'?q='+encodeURIComponent(v):'');return}qua=1;b.click();qua=0;i=document.querySelector('.so .sh2 input');if(i){i.focus();if(v){i.value=v;if(i.oninput)i.oninput()}}}
function mode(o){try{localStorage.setItem(LS,o?'1':'0')}catch(e){}render()}
function isOpen(){if(mob())return false;try{return localStorage.getItem(LS)!=='0'}catch(e){return true}}
function render(){if(!el)build();el.__m=mob();var o=isOpen();el.hidden=!ON;el.classList.toggle('mn',!o);sec.classList.toggle('tim-on',ON&&o);sec.classList.toggle('tim-mn',ON&&!o)}
function show(v){if(!lst)return;lst.hidden=!v;nhan();inp.setAttribute('aria-expanded',v?'true':'false');if(!v){act=-1;inp.removeAttribute('aria-activedescendant')}}
function say(t){if(!stt)return;clearTimeout(ts);stt.textContent=t||'';stt.hidden=!t;if(t&&t.indexOf('Đang ')!==0)ts=setTimeout(function(){say('')},9000)}
function run(){var q=inp.value;if(!sq(q)){show(false);return}
 if(!D&&!(inProjectSearch()&&window.__bdgDA&&window.__bdgDA.tim(q).length)){lst.innerHTML='<div class=tim-n>Đang tải danh sách đường…</div>';show(true);load().then(function(){if(D&&inp.value===q)run();else if(!D){lst.innerHTML='<div class=tim-n>Chưa tải được danh sách đường. Kiểm tra mạng rồi gõ lại.</div>'}});return}
 rows=D?srch(q):[];if(window.__bdgDA)rows=window.__bdgDA.gop(q,rows);act=rows.length?0:-1;
 if(!rows.length){var w=nm(q).split(' ');lst.innerHTML='<div class=tim-n>'+(w.length===1&&isN(w[0])?'Gõ thêm tên đường, ví dụ '+esc(w[0])+' Hoàng Văn Thụ.':'Chưa thấy đường hay dự án này. Thử gõ không dấu hoặc thêm quận.')+'</div>';show(true);return}
 lst.innerHTML=rows.map(function(r,i){if(r.da)return window.__bdgDA.the(r,i,i===act);var t=(r.so?r.so+' ':'')+r.e.n,s=r.ds.map(function(d){return qn(d[0])}).join(', ');return '<div role=option id=bdgtimo'+i+' data-i='+i+' aria-selected='+(i===act?'true':'false')+'><b>'+esc(t)+'</b><span>'+esc(s)+'</span></div>'}).join('');
 show(true);hl()}
function hl(){var a=lst.querySelectorAll('[role=option]');for(var i=0;i<a.length;i++)a[i].setAttribute('aria-selected',i===act?'true':'false');if(act>=0&&a[act]){inp.setAttribute('aria-activedescendant',a[act].id);a[act].scrollIntoView({block:'nearest'})}else inp.removeAttribute('aria-activedescendant')}
function key(e){var k=e.key;
 if(k==='ArrowDown'||k==='ArrowUp'){if(lst.hidden){run();return}if(!rows.length)return;e.preventDefault();act=(act+(k==='ArrowDown'?1:-1)+rows.length)%rows.length;hl()}
 else if(k==='Enter'){e.preventDefault();KB=1;if(lst.hidden||!rows.length){run();if(rows.length)pick(0);return}pick(act<0?0:act)}
 else if(k==='Escape'){e.preventDefault();dong();inp.blur()}}

function pip(r,p){var y=false;for(var i=0,k=r.length-1;i<r.length;k=i++){var a=r[i],b=r[k];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])y=!y}return y}
function inPs(P,p){return P.some(function(pl){return pl&&pl[0]&&pip(pl[0],p)&&!pl.slice(1).some(function(h){return pip(h,p)})})}
function vtx(n){return 'Đã tích thêm '+n+' trong Khu vực để hiện căn quanh đây.'}
function vung(lo,la){var A=window.__bdgAR,p=[lo,la];if(!A||!A.g||!A.g.length||!window.__bdgKvAdd||!(lo>0)||!(la>0)||inPs(A.g,p))return Promise.resolve('');
 var k='';['q','p'].forEach(function(x){var l='rg-'+x+'-f';if(map.getLayer(l)&&map.getLayoutProperty(l,'visibility')!=='none')k=x});var s=k&&map.getSource('rg-'+k);if(!s)return Promise.resolve('');
 return Promise.resolve().then(function(){return s.getData()}).then(function(d){var f=(d&&d.features||[]).filter(function(ft){var g=ft&&ft.geometry;if(!g)return false;return inPs(g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[],p)})[0];var n=f&&f.properties&&String(f.properties.n||'');if(!n)return '';return window.__bdgKvAdd(k,n)?n:''}).catch(function(){return ''})}
/* chon goi y */
function off(){if(mob()){var h=map.getCanvas().clientHeight||600;return [0,-Math.round(h*0.14)]}return [176,0]}
function pick(i,ba){var r=rows[i];if(!r)return;var my=++seq;if(window.__bdgDA)window.__bdgDA.ngung();inp.value=r.da?r.da.n:inp.value;dong();if(r.da){inp.blur();window.__bdgDA.mo(r.da,say,ba);return}var lab=(r.so?r.so+' ':'')+r.e.n;inp.value=lab+(r.ds.length===1?', '+qn(r.ds[0][0]):'');
 if(!r.so){say('');var c=cell(r.ds[0][1]);map.flyTo({center:c,zoom:Math.max(16.4,Math.min(map.getZoom(),17)),offset:off(),duration:rm()?0:1200,essential:true});vung(c[0],c[1]).then(function(n){if(n&&my===seq)say(vtx(n))});return}
 say('Đang tìm số '+r.so+' '+r.e.n+'…');
 if(r.ds.length===1)map.flyTo({center:cell(r.ds[0][1]),zoom:16,offset:off(),duration:rm()?0:1000,essential:true});
 Promise.all(r.ds.map(function(d){return fetch('/api/ban-do-gia/tim?so='+encodeURIComponent(r.so)+'&st='+encodeURIComponent(r.e.n)+'&d='+encodeURIComponent(qn(d[0]))).then(function(x){return x.ok?x.json():{ok:false,e:x.status===429?'nhieu':'loi'}}).catch(function(){return {ok:false,e:'mang'}}).then(function(o){o.q=d[0];return o})})).then(function(a){if(my!==seq)return;
  var ok=a.filter(function(o){return o.ok});
  if(!ok.length){var e=a.map(function(o){return o.e}),m='Chưa tìm thấy số '+r.so+' trên '+r.e.n+'. Thử số gần đó, hoặc bấm thẳng vào căn trên bản đồ.';
   if(e.indexOf('nhieu_cho')>=0)m='Có nhiều căn số '+r.so+' trên '+r.e.n+'. Gõ thêm số hẻm, ví dụ '+r.so+'/2.';else if(e.indexOf('mang')>=0||e.indexOf('loi')>=0)m='Mạng chậm, chưa tìm được. Anh chị tìm lại lần nữa.';else if(e.indexOf('nhieu')>=0)m='Anh chị tìm hơi nhanh, đợi vài giây rồi thử lại.';
   say(m);return}
  var o=ok[0];inp.value=lab;
  var cu=ok.length>1?'Cũng có số '+r.so+' '+r.e.n+' ở '+ok.slice(1).map(function(x){return qn(x.q)}).join(', ')+'.':'';say(cu);/* o tim nay gio luc nao cung co: tim so nha thi mo Quy hoach de hien o thong tin cua thua */if(!ON){var b=qb();if(b)b.click()}
  var ap=vung(+o.lon,+o.lat).then(function(n){if(n&&my===seq)say((cu?cu+' ':'')+vtx(n));return n});
  go(+o.lon,+o.lat,my,ap)})}
function go(lo,la,my,ap){var done=false;function t(){if(done||my!==seq)return;done=true;Promise.resolve(ap).then(function(n){setTimeout(function(){if(my===seq)tap(lo,la)},n?160:80)})}
 map.once('moveend',t);map.flyTo({center:[lo,la],zoom:18.6,offset:off(),duration:rm()?0:1300,essential:true});setTimeout(t,rm()?400:2600)}
/* mo o quy hoach dung nhu khi bam vao can (nen chi hien so nha cua can nay) */
function tap(lo,la){var cv=map.getCanvas(),r=cv.getBoundingClientRect(),p=map.project([lo,la]);if(p.x<0||p.y<0||p.x>r.width||p.y>r.height)return;
 if(document.activeElement===inp)inp.blur();
 var o={bubbles:true,cancelable:true,view:window,clientX:r.left+p.x,clientY:r.top+p.y,button:0};
 if(!KB){if(document.activeElement===inp)inp.blur();nofr()}
 ['mousedown','mouseup','click'].forEach(function(n){cv.dispatchEvent(new MouseEvent(n,o))})}
/* chon bang chuot: o quy hoach mo ra khong hien khung focus o nut dong (giong khi bam thang vao ban do); chon bang ban phim thi giu focus cho nguoi dung ban phim */
function nofr(){function h(e){var t=e.target;if(t&&t.classList&&t.classList.contains('maplibregl-popup-close-button')){t.blur();x()}}function x(){sec.removeEventListener('focusin',h,true)}sec.addEventListener('focusin',h,true);setTimeout(x,1500)}
/* dong to, thua trong o quy hoach: chi khi da ve duoc thua (zoom 16+), hoi cong quy hoach TP tai diem trong thua (trong tam neu nam trong thua, khong thi diem cham) */
function pin(p,R){var c=false;for(var i=0,j=R.length-1;i<R.length;j=i++){var a=R[i],b=R[j];if(((a[1]>p[1])!==(b[1]>p[1]))&&(p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]))c=!c}return c}
function ipt(R,ll){var o=R[0],A=0,cx=0,cy=0;for(var i=0;i<R.length-1;i++){var ax=R[i][0]-o[0],ay=R[i][1]-o[1],bx=R[i+1][0]-o[0],by=R[i+1][1]-o[1],f=ax*by-bx*ay;A+=f;cx+=(ax+bx)*f;cy+=(ay+by)*f}
 if(Math.abs(A)>1e-16){var c=[o[0]+cx/(3*A),o[1]+cy/(3*A)];if(pin(c,R))return c}return ll?[+ll.lng,+ll.lat]:null}
window.__bdgTd=function(ll,box,sb,TH){if(!box||!TH||!TH.then)return;
 TH.then(function(pc){if(!pc||!pc.ring||pc.ring.length<4||!box.isConnected)return;var q=ipt(pc.ring,ll);if(!q)return;var k=q[1].toFixed(6)+','+q[0].toFixed(6);
  var p=TDC[k]||(TDC[k]=window.__thuaOfq?window.__thuaOfq(pc,q):fetch('/api/ban-do-gia/td?lat='+q[1].toFixed(6)+'&lon='+q[0].toFixed(6)).then(function(r){return r.ok?r.json():null}).catch(function(){return null}));
  p.then(function(o){if(!o||!o.ok){delete TDC[k];return}if(!box.isConnected||box.querySelector('.qh-td'))return;
   var d=document.createElement('div');d.className='qh-r qh-td';d.innerHTML='<span>Tờ, thửa</span><b>Tờ '+esc(o.to)+' · Thửa '+esc(o.th)+'</b>';
   var rs=box.querySelectorAll(':scope > .qh-r'),ref=rs.length?rs[rs.length-1].nextSibling:box.querySelector(':scope > .qh-lgx, :scope > .qh-src');box.insertBefore(d,ref||null)})})};

/* chi hien khi nut Quy hoach dang bat */
function qb(){return document.querySelector('#bdgch .qh-c')}
var lastProjectSearch=false;window.__bdgQn=qn;function inProjectSearch(){return sec.classList.contains('d3')}function sync(){var b=qb(),project=inProjectSearch(),on=project||!!b&&b.getAttribute('aria-pressed')==='true';if(el&&mob()===el.__m&&on===ON&&project===lastProjectSearch)return;if(project!==lastProjectSearch){lastProjectSearch=project;say('')}ON=on;render()}
new MutationObserver(sync).observe(sec,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});new MutationObserver(sync).observe(sec,{attributes:true,attributeFilter:['class']});window.addEventListener('resize',sync);
var n0=0,iv=setInterval(function(){sync();if(qb()||++n0>60)clearInterval(iv)},500);
var CSS='#bdg .bdg-tim{position:absolute;left:0;top:68px}#bdg .bdg-tim[hidden]{display:none}@media(max-width:700px){#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim{display:none!important}}@media(min-width:701px){#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim:not([hidden]){display:block!important;z-index:9!important;width:288px!important;max-width:none!important;min-width:0!important;height:1px!important;min-height:0!important;pointer-events:none;background:none!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim.mn:not([hidden]){width:44px!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim button{position:absolute!important;left:100%!important;top:0!important;width:24px!important;min-width:0!important;max-width:none!important;height:44px!important;min-height:0!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0 12px 12px 0!important;display:grid!important;place-items:center;background:var(--tool-bg)!important;color:var(--tool-fg)!important;box-shadow:2px 1px 4px #0003!important;pointer-events:auto;cursor:pointer}#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim button::after{content:"";position:absolute;left:0;right:-18px;top:-2px;bottom:-2px}#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim:not(.mn) .tim-o,#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim.mn .tim-h,#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg.cotp .bdg-tim button{display:none!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim .tim-o svg{transform:rotate(180deg)}#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim button svg{width:16px!important;height:16px!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim button:focus-visible{outline:2px solid currentColor;outline-offset:-3px}}@media(min-width:701px) and (max-height:500px) and (pointer:coarse){#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-tim .tim-o{display:none!important}}#bdg .tim-s{position:absolute;z-index:12;left:50%;top:70px;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:min(440px,calc(100% - 32px));margin:0;padding:10px 16px;border-radius:14px;background:#fff;color:#1c1e21;font:500 14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 8px 24px rgba(0,0,0,.18);cursor:pointer}#bdg.dk .tim-s{background:#1c1e22;color:#f5f6f7}#bdg .tim-s[hidden]{display:none}@media(max-width:700px){#bdg .tim-s{top:calc(var(--bdt,104px) + 66px)}}#bdgtk{position:fixed;z-index:401;left:8px;right:8px;top:calc(env(safe-area-inset-top,0px) + 6px);max-width:480px;margin:0 auto;display:flex;flex-direction:column;box-sizing:border-box;border-radius:16px;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 10px 32px rgba(0,0,0,.22);background:#fff;color:#111;font-family:Inter,system-ui,sans-serif;overflow:hidden}#bdgtk[hidden],#bdgtk [hidden]{display:none!important}#bdgtk.tk-m{right:auto;max-width:none;margin:0}#bdgtk.tk-m.tk-r,#bdgtk.tk-r .tk-w{display:none}#bdgtkn{position:fixed;z-index:400;inset:0}#bdgtkn[hidden]{display:none}#bdgtk.tk-m .tk-b{display:none}#bdgtk svg{flex:none;color:#65676B}#bdgtk .tk-b{flex:none;display:flex;align-items:center;gap:10px;height:48px;padding:0 4px 0 14px}#bdgtk .tk-b input{flex:1;min-width:0;height:44px;margin:0;padding:0;border:0;outline:0;background:none;color:#111;font:500 16px/1.2 Inter,system-ui,sans-serif}#bdgtk .tk-b input::placeholder{color:#65676B;opacity:1}#bdgtk button{font-family:Inter,system-ui,sans-serif;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}#bdgtk .tk-b button{height:44px;min-width:44px;padding:0 10px;display:grid;place-items:center;color:#3A3B3C;font-size:15px;font-weight:500}#bdgtk .tim-l{flex:0 1 auto;min-height:0;max-height:var(--tkh,188px);box-sizing:border-box;overflow:auto;overscroll-behavior:contain;padding:4px;border-top:1px solid #E4E6EB}#bdgtk.tk-m .tim-l{border-top:0}#bdgtk [role=option]{display:flex;align-items:center;gap:10px;min-height:44px;box-sizing:border-box;padding:0 6px 0 10px;border-radius:10px;cursor:pointer}#bdgtk [role=option] b{min-width:0;font:600 15px/1.3 Inter,system-ui,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bdgtk [role=option]>b{flex:1}#bdgtk [role=option]>span{flex:none;max-width:46%;font-size:14px;color:#65676B;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bdgtk [aria-selected=true],#bdgtk [role=option]:hover{background:#F0F2F5}#bdgtk .tim-n{padding:6px 10px 8px;font-size:14px;line-height:1.4;color:#3A3B3C}#bdgtk .tk-w{flex:none;display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:4px 14px;border-top:1px solid #E4E6EB;color:#111;font-size:14px;font-weight:600;text-align:left}#bdgtk .tk-w span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bdgtk .tk-w:hover{background:#F0F2F5}#bdgtk :focus-visible:not(input){outline:2px solid #111;outline-offset:-3px}#bdg .tk-n button{display:grid;place-items:center;color:#111}@media(max-width:700px){#bdg .tk-n,#bdg .tk-n button{width:44px;height:44px;border-radius:50%}#bdg .tk-n{margin-bottom:8px}}';
})();


(function(){try{var sec=document.getElementById('bdg'),y=document.getElementById('bdgly'),ch=document.getElementById('bdgch');if(!sec||!y||!ch||!window.matchMedia)return;
var mq=matchMedia('(max-width:700px)'),rc=document.createElement('div'),mk=document.createComment('bdgly');rc.className='bdg-rc';rc.hidden=true;rc.setAttribute('role','group');rc.setAttribute('aria-label','Căn trên bản đồ');sec.appendChild(rc);
var ro=null,br=null,tm=0;function hgt(){var b=sec.querySelector('.maplibregl-ctrl-bottom-right');if(b&&b!==br){br=b;if(window.ResizeObserver){if(ro)ro.disconnect();ro=new ResizeObserver(hgt);ro.observe(b)}}var h=b?Math.round(b.getBoundingClientRect().height):0;sec.style.setProperty('--rch',h+'px')}
function deco(){[].forEach.call(y.querySelectorAll('button[data-k]'),function(b){var k=b.getAttribute('data-k'),i=b.querySelector('i');if(!i||i.querySelector('svg.rct')||(k!=='sale'&&k!=='sold'))return;var id='rct-'+k,t=k==='sale'?'ĐANG BÁN':'ĐÃ BÁN';i.innerHTML='<svg class="rct" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><defs><path id="'+id+'" d="M7.2 24 A14.8 14.8 0 0 1 36.8 24"/></defs><circle class="h" cx="22" cy="24" r="10"/><text><textPath href="#'+id+'" startOffset="50%" text-anchor="middle">'+t+'</textPath></text><circle class="d" cx="22" cy="24" r="6"/></svg>'})}
function place(){var on=mq.matches&&!!y.querySelector('button[data-k]');if(on&&y.parentNode!==rc){if(!mk.parentNode)y.parentNode.insertBefore(mk,y);rc.appendChild(y)}else if(!on&&y.parentNode===rc){if(mk.parentNode)mk.parentNode.insertBefore(y,mk);else ch.appendChild(y)}rc.classList.add('rcx');rc.hidden=!on;if(on){deco();hgt()}}
new MutationObserver(place).observe(y,{childList:true});if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place);
var n=0,t=setInterval(function(){hgt();if(++n>40||br)clearInterval(t)},250);place()}catch(e){}})();


(function(){try{var bx=document.getElementById('bdgm');if(!bx||!window.matchMedia)return;var mq=matchMedia('(max-width:700px)'),d=null,mo=null;function ex(s){return /^(Chạm đoạn đường|Chọn một đoạn đường màu|Xanh ngọc ·|Đã ẩn đường sắt)/.test(s)||s.indexOf('· Chạm ga hoặc tuyến')>=0}function f(){if(d)d.hidden=mq.matches&&ex((d.textContent||'').trim())}function bind(){var e=document.getElementById('liteDesc');if(e===d)return;d=e;if(mo)mo.disconnect();if(!d)return;mo=new MutationObserver(f);mo.observe(d,{childList:true,characterData:true,subtree:true});f()}new MutationObserver(bind).observe(bx,{childList:true});if(mq.addEventListener)mq.addEventListener('change',f);bind()}catch(e){}})();


(function(){try{if(!window.matchMedia)return;var mq=matchMedia('(max-width:700px)');function go(n){var sec=document.getElementById('bdg'),dk=sec&&sec.querySelector('.bdg-dk');if(!dk){if(n<150)setTimeout(function(){go(n+1)},200);return}var t=0;function rp(){if(!mq.matches||t)return;t=requestAnimationFrame(function(){dk.style.webkitTransform=dk.style.transform='translateZ(0) scale(1.0001)';requestAnimationFrame(function(){requestAnimationFrame(function(){dk.style.webkitTransform=dk.style.transform='';t=0})})})}var mo=new MutationObserver(rp);mo.observe(dk,{subtree:true,attributes:true,attributeFilter:['aria-selected','aria-checked','aria-expanded']});mo.observe(sec,{attributes:true,attributeFilter:['data-dk','class']});var kv=document.getElementById('kvp');if(kv)mo.observe(kv,{attributes:true,attributeFilter:['hidden']})}go(0)}catch(e){}})();


(function(){
var sec=document.getElementById('bdg'),map=window.__bdgMap;if(!sec||!map||!window.maplibregl)return;
var mq=matchMedia('(max-width:700px)');
function gaOn(){var b=document.querySelector('#bdgch .kgo');return !!(b&&b.getAttribute('aria-pressed')==='true')}
function qhOn(){return sec.classList.contains('qhon')}
/* ---- (4) mot cham khi dang Do toi ga = chi do ---- */
var TAP=0;
map.getCanvasContainer().addEventListener('click',function(e){if(e.isTrusted)TAP=Date.now()},true);
var pop=window.__bdgPop;
if(pop&&!pop.__rsGa){pop.__rsGa=1;var oa=pop.addTo;pop.addTo=function(m){if(gaOn()&&Date.now()-TAP<600){if(this.isOpen&&this.isOpen())this.remove();return this}return oa.call(this,m)}}
/* ---- (2) bat Quy hoach (zoom 15) roi bam thua: phong toi 16.2 quanh diem cham de dong quy hoach ve duoc khung thua ---- */
var TOPQ=['p-sale','p-sold','s-hit','mt-hit','mt-st','re-pt','tod-f'];
map.on('click',function(e){if(!qhOn()||gaOn())return;var z=map.getZoom();if(z<13||z>=16)return;
 var ly=TOPQ.filter(function(x){return map.getLayer(x)}),f=ly.length?map.queryRenderedFeatures(e.point,{layers:ly}):[];
 if(f.some(function(x){return x.layer&&/^p-s/.test(x.layer.id)}))return;
 try{map.jumpTo({zoom:16.2});var p=map.project(e.lngLat);map.panBy([p.x-e.point.x,p.y-e.point.y],{duration:0})}catch(x){}});
/* ---- (5) dang Do toi ga + Quy hoach: lop quy hoach mo bot de vong va nhan ga de doc ---- */
var QO=null,QD=0;function sc(v,k){if(typeof v==='number')return Math.round(v*k*100)/100;if(Array.isArray(v)&&v[0]==='interpolate'){var o=v.slice(0,3);for(var i=3;i<v.length;i+=2)o.push(v[i],typeof v[i+1]==='number'?Math.round(v[i+1]*k*100)/100:v[i+1]);return o}return k<1?k:v}
function dim(){if(!map.getLayer('qh-r'))return;var want=gaOn()&&qhOn()?1:0;if(want===QD)return;try{if(want){QO=map.getPaintProperty('qh-r','raster-opacity');if(QO==null)QO=1;map.setPaintProperty('qh-r','raster-opacity',sc(QO,0.5))}else{map.setPaintProperty('qh-r','raster-opacity',QO==null?1:QO)}QD=want}catch(x){}}
/* ---- (3) dien thoai: xep lai nhan ga ---- */
var BUSY=0,TMR=0;
function boxes(){var sr=sec.getBoundingClientRect(),o=[],mapEl=document.getElementById('bdgm');
 function add(el){if(!el||!el.offsetWidth)return;var cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return;var b=el.getBoundingClientRect();if(!b.width||!b.height)return;if(b.width*b.height>sr.width*sr.height*0.6)return;o.push([b.left-sr.left-6,b.top-sr.top-6,b.width+12,b.height+12])}
 [].forEach.call(sec.children,function(el){if(el===mapEl||el.hidden)return;add(el)});
 [].forEach.call(sec.querySelectorAll('.maplibregl-ctrl,.maplibregl-popup,.kgw,.bdg-lg,#bdgch>*,.bdg-tim,.bdg-rc>*'),add);
 /* phan tren cung: header noi ben tren map (dien thoai an hien) */
 return o}
function ov(a,b){var x=Math.max(0,Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0])),y=Math.max(0,Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]));return x*y}

var VG={300:0,500:0,1000:0},VP='',TK='',TM={};
function VL(c,r,g){return [+c[0]+r/6371000*180/Math.PI*Math.sin(g)/Math.cos(c[1]*Math.PI/180),+c[1]+r/6371000*180/Math.PI*Math.cos(g)]}
function vong(){var G0=window.__bdgGA,s=map.getSource('kga-t');if(!G0||!G0.pt||!s)return;var k=G0.pt.join();if(k!==VP){VP=k;VG={300:0,500:0,1000:0}}
 var W=sec.clientWidth,H=sec.clientHeight,O=boxes(),R=[300,500,1000],b=map.getBearing()*Math.PI/180;
 [].forEach.call(sec.querySelectorAll('.ddh .ddm-l,.ddh .ddm-p'),function(e){if(!e.offsetWidth)return;var q=e.getBoundingClientRect(),z=sec.getBoundingClientRect();O.push([q.left-z.left-2,q.top-z.top-2,q.width+4,q.height+4])});
 function xau(r,g){var t=map.project(VL(G0.pt,r,g)),x=[t.x-24,t.y-11,48,22];return x[0]<2||x[1]<2||x[0]+48>W-2||x[1]+22>H-2||O.some(function(o){return ov(x,o)>0})}
 var A=[0,180,30,-30,150,-150,60,-60,120,-120,90,-90].map(function(d){return b+d*Math.PI/180});
 if(R.some(function(r){return xau(r,VG[r])})){var c=A.filter(function(g){return !R.some(function(r){return xau(r,g)})})[0];
  R.forEach(function(r){if(c!=null)VG[r]=c;else if(xau(r,VG[r])){var e=A.filter(function(g){return !xau(r,g)})[0];if(e!=null)VG[r]=e}})}
 s.setData({type:'FeatureCollection',features:R.map(function(r){return {type:'Feature',properties:{t:r<1000?r+' m':'1 km'},geometry:{type:'Point',coordinates:VL(G0.pt,r,VG[r])}}})})}

function diachi(){var m=sec.querySelector('.ddh'),l=m&&m.querySelector('.ddm-l'),q=m&&m.querySelector('.ddm-p');if(!l||!mq.matches)return;
 l.style.cssText='';var sr=sec.getBoundingClientRect(),a=q.getBoundingClientRect(),w=l.offsetWidth,y0=a.top-sr.top-2,y1=a.bottom-sr.top+2,L=6,R=sr.width-6;if(!w)return;
 boxes().forEach(function(o){if(o[1]>y1||o[1]+o[3]<y0||o[2]>sr.width*.6)return;var x=o[0]+o[2]/2;if(Math.abs(x-(a.left+a.width/2-sr.left))<18)return;if(x>a.left-sr.left)R=Math.min(R,o[0]);else L=Math.max(L,o[0]+o[2])});
 var rp=R-(a.right-sr.left)-6,rt=a.left-sr.left-6-L,t=w>rp&&rt>rp;l.style.cssText='position:absolute;top:50%;transform:translateY(-50%);overflow:hidden;text-overflow:ellipsis;box-sizing:border-box;max-width:'+Math.max(56,Math.floor(t?rt:rp))+'px;'+(t?'right:calc(100% + 6px)':'left:calc(100% + 6px)')}

function tenga(c){var k=JSON.stringify(c);['mt-t','mt-t2','mt-t2e','mt-t6','mt-qst'].forEach(function(id){if(!map.getLayer(id))return;try{var f=map.getFilter(id),m=TM[id];if(m&&JSON.stringify(f)===m[1]){if(m[2]===k)return;f=m[0]}if(!c.length){if(m&&f===m[0])map.setFilter(id,f||null);delete TM[id];return}
 var g=['>',['distance',{type:'MultiPoint',coordinates:c}],200],n=f?['all',f,g]:g;map.setFilter(id,n);TM[id]=[f,JSON.stringify(map.getFilter(id)),k]}catch(e){}})}
function lay(){if(!mq.matches)return;diachi();if(!gaOn())return;vong();var G0=window.__bdgGA;
 var L=[].slice.call(sec.querySelectorAll('.maplibregl-marker .kgs:not(.kgs-o)')),M=[].slice.call(sec.querySelectorAll('.kgw'));if(!L.length||L.length!==M.length)return;
 BUSY=1;var sr=sec.getBoundingClientRect(),W=sr.width,H=sr.height,OB=boxes(),placed=[];
 if(G0&&G0.pt){var c0=map.project(G0.pt);OB.push([c0.x-14,c0.y-14,28,28]);[300,500,1000].forEach(function(r){var t=map.project(VL(G0.pt,r,VG[r]));OB.push([t.x-24,t.y-11,48,22])});var dl=sec.querySelector('.ddh .ddm-l');if(dl&&dl.offsetWidth){var db=dl.getBoundingClientRect();OB.push([db.left-sr.left-3,db.top-sr.top-3,db.width+6,db.height+6])}}
 var items=L.map(function(cd,i){cd.style.translate='';cd.classList.remove('kgs-c','kgs-d','kgs-h');tpOff(cd);var b=M[i].getBoundingClientRect();return {cd:cd,q:{x:b.left+b.width/2-sr.left,y:b.top+b.height/2-sr.top},i:i}});
 /* ga gan dat truoc, ga xa thu gon truoc */
 function dm(cd){var e=cd.querySelector('em'),t=e?e.textContent.replace(',','.'):'';var v=parseFloat(t)||9;return /km/.test(t)?v*1000:v}
 items.sort(function(a,b){return dm(a.cd)-dm(b.cd)});
 var TN=[];items.forEach(function(it){var cd=it.cd,best=null;
  /* muc 0 day du, 1 ten + khoang cach, 2 chi khoang cach; khong cho nao trong thi an nhan (van con o M) */
  [0,1,2].forEach(function(lv){if(best&&best.k===0)return;cd.classList.toggle('kgs-c',lv===1);cd.classList.toggle('kgs-d',lv===2);var w=cd.offsetWidth,h=cd.offsetHeight,q=it.q,G=[12,30,52];
   G.forEach(function(g){[[-w/2,-g-h],[-w/2,g],[g,-h/2],[-g-w,-h/2],[g*.7,-g*.7-h],[-g*.7-w,-g*.7-h],[g*.7,g*.7],[-g*.7-w,g*.7]].forEach(function(o){var bx=[q.x+o[0],q.y+o[1],w,h],k=0;
    OB.forEach(function(b){k+=ov(bx,b)});placed.forEach(function(b){k+=ov(bx,b)});
    if(bx[0]<4||bx[1]<4||bx[0]+w>W-4||bx[1]+h>H-4)k+=1e6;
    var pr=(g>12?(g>30?90:40):0)+lv*60+(window.__bdgSoftX?window.__bdgSoftX(bx):0),sc2=(k>0?1e7+k:0)+pr;
    if(!best||sc2<best.s)best={s:sc2,k:k,bx:bx,lv:lv}})})});
  cd.classList.toggle('kgs-c',best.lv===1);cd.classList.toggle('kgs-d',best.lv===2);
  if(best.k>0){cd.classList.add('kgs-h');return}
  if(best.lv<2){var gl=map.unproject([it.q.x,it.q.y]);TN.push([+gl.lng.toFixed(5),+gl.lat.toFixed(5)])}
  var r2=cd.parentNode.getBoundingClientRect();
  var dx=best.bx[0]-(r2.left-sr.left),dy=best.bx[1]-(r2.top-sr.top);cd.style.translate=Math.round(dx)+'px '+Math.round(dy)+'px';tpOn(cd,best.bx,it.q);placed.push([best.bx[0]-4,best.bx[1]-4,best.bx[2]+8,best.bx[3]+8])});
 tenga(TN);setTimeout(function(){BUSY=0},50)}

function tpOff(cd){if(cd.dataset.ka==null)cd.dataset.ka=(cd.className.match(/kgs-a[btlr]/)||[''])[0];cd.classList.remove('kgs-tp','kgs-ab','kgs-at','kgs-al','kgs-ar');if(cd.dataset.ka)cd.classList.add(cd.dataset.ka);cd.style.removeProperty('--kx');cd.style.removeProperty('--ky');[].forEach.call(cd.querySelectorAll('.kgs-ln'),function(e){e.remove()})}
function tpOn(cd,bx,q){var x=bx[0],y=bx[1],w=bx[2],h=bx[3],c='';
 if(q.y>=y+h)c='kgs-ab';else if(q.y<=y)c='kgs-at';else if(q.x>=x+w)c='kgs-ar';else if(q.x<=x)c='kgs-al';
 if(!c){var dl=q.x-x,dr=x+w-q.x,dt=q.y-y,db=y+h-q.y,m=Math.min(dl,dr,dt,db);c=m===db?'kgs-ab':m===dt?'kgs-at':m===dr?'kgs-ar':'kgs-al'}
 cd.classList.remove('kgs-ab','kgs-at','kgs-al','kgs-ar');cd.classList.add(c,'kgs-tp');
 var cl=function(v,a,b){return Math.max(a,Math.min(b,v))};
 var kx=Math.round(cl(q.x-x,12,w-12)),ky=Math.round(cl(q.y-y,9,h-9));
 if(c==='kgs-ab'||c==='kgs-at')cd.style.setProperty('--kx',kx+'px');else cd.style.setProperty('--ky',ky+'px');
 /* nhan bi day xa o M: them duong noi manh tu mui nhon toi o M */
 var t=c==='kgs-ab'?[kx,h+5]:c==='kgs-at'?[kx,-5]:c==='kgs-ar'?[w+5,ky]:[-5,ky],vx=q.x-x-t[0],vy=q.y-y-t[1],ln=Math.sqrt(vx*vx+vy*vy)-12;
 if(ln>6){var e=document.createElement('i');e.className='kgs-ln';e.style.left=t[0]+'px';e.style.top=t[1]+'px';e.style.width=Math.round(ln)+'px';e.style.transform='rotate('+Math.atan2(vy,vx)+'rad)';cd.appendChild(e)}}
function later(ms){clearTimeout(TMR);TMR=setTimeout(lay,ms||0)}
map.on('moveend',function(){dim();later(30)});
map.on('styledata',function(){setTimeout(dim,0)});
new MutationObserver(function(ms){if(BUSY)return;var hit=ms.some(function(m){return [].some.call(m.addedNodes,function(n){return n.nodeType===1&&(n.classList.contains('maplibregl-marker')||n.querySelector&&n.querySelector('.kgs'))})});if(hit)later(700)}).observe(sec,{childList:true,subtree:true});
function wkgo(n){var b=document.querySelector('#bdgch .kgo');if(!b)return n>0&&setTimeout(function(){wkgo(n-1)},400);new MutationObserver(function(){dim();if(!gaOn()){[].forEach.call(sec.querySelectorAll('.kgs'),function(cd){cd.style.translate='';cd.classList.remove('kgs-c','kgs-d','kgs-h');tpOff(cd)})}}).observe(b,{attributes:true,attributeFilter:['aria-pressed']})}
wkgo(30);
(function(){var s=document.createElement('style');s.textContent='@media(max-width:700px){#bdg#bdg#bdg:not(.d3) .bdg-ft .maplibregl-ctrl-scale{background:rgba(255,255,255,.86);text-shadow:none;border-radius:3px 3px 0 0}#bdg#bdg#bdg.dk:not(.d3) .bdg-ft .maplibregl-ctrl-scale{background:rgba(20,20,24,.86)}}';document.head.appendChild(s)})();
new MutationObserver(function(){dim()}).observe(sec,{attributes:true,attributeFilter:['class']});
addEventListener('resize',function(){later(200)});
})();


(function(){
var sec=document.getElementById('bdg');if(!sec)return;
var map=null;
function nf(v,d){var p=Math.pow(10,d||0);return (Math.round(v*p)/p).toString().replace('.',',')}
function ty(v){v=+v;if(!(v>0))return '';return v>=1e9?nf(v/1e9,v>=1e10?1:2).replace(/,0+$/,'')+' tỷ':nf(v/1e6)+' triệu'}
function tr(v){v=+v;if(!(v>0))return '';if(v<1e5)v=v*1e6;return nf(v/1e6,1).replace(/,0$/,'')+' triệu/m² đất'}
function wm(w){var v=parseFloat(String(w==null?'':w).replace(',','.'));return v>0?nf(v,1)+' m':''}
/* cong TP cham hoac khong tra: dung quy hoach da luu cua can */
function qhB(box,q){if(!q||!box.isConnected||box.querySelector('.qh-lgx'))return;box.querySelectorAll('.qc-qh').forEach(function(x){x.remove()});var w=el('div','qc-qh');
 function r(k,v){if(!v)return;var d=el('div','qh-r');d.appendChild(el('span','',k));d.appendChild(el('b','',v));w.appendChild(d)}r('Chức năng',q.cn);r('Ô phố',q.ma);
 var L=(q.lg||[]).filter(function(x){return wm(x.w)}),g=el('div','qh-lgx');g.appendChild(el('div','qh-lgh','Lộ giới'));if(L.length)L.forEach(function(x){var d=el('div','qh-g'),rd=String(x.road||'').trim(),sp=el('span','',/^Đường hướng/i.test(rd)||!rd?'Đường, hẻm phía '+(x.dir||''):rd);if(rd&&!/^Đường hướng/i.test(rd)&&x.dir)sp.appendChild(el('small','',' phía '+x.dir));d.appendChild(sp);d.appendChild(el('b','',wm(x.w)));g.appendChild(d)});else g.appendChild(el('p','qh-no','Không có đường quy hoạch tiếp giáp.'));w.appendChild(g);
 w.appendChild(el('p','qh-src','Nguồn: Cổng thông tin quy hoạch TP.HCM. Chỉ để tham khảo, cần đối chiếu cơ quan có thẩm quyền.'));box.appendChild(w)}
function pin(p,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function pts(){try{var s=map&&map.getSource('pts');if(!s)return Promise.resolve([]);var d=s.getData?s.getData():s._data;return Promise.resolve(d).then(function(x){return x&&x.features||[]},function(){return []})}catch(e){return Promise.resolve([])}}
/* can nam trong thua: uu tien dang ban, roi can ban gan nhat */
function pick(pc,F){var R=(pc&&(pc.rings||(pc.ring?[pc.ring]:[])))||[];R=R.filter(function(r){return r&&r.length>=4});if(!R.length)return null;
 var A=F.filter(function(f){var c=f.geometry&&f.geometry.coordinates,s=f.properties&&f.properties.s;return c&&(s==='c'||s==='b')&&R.some(function(r){return pin(c,r)})});
 A.sort(function(a,b){var x=a.properties,y=b.properties;if(x.s!==y.s)return x.s==='c'?-1:1;return (+y.y||0)-(+x.y||0)});return A[0]||null}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function st(p,d){var s=(d&&d.s)||(p.s==='b'?'Đã bán':'Đang bán');if(s==='Đã bán'){var y=(d&&d.yr)||p.y;return 'Đã bán'+(y?' năm '+y:'')}return 'Đang bán'}
function card(box,f,live){var ct=box.parentNode;if(!ct||!box.isConnected||!live())return;var p=f.properties||{},c=f.geometry.coordinates,u=p.u||'';
 ct.querySelectorAll(':scope > .qc, :scope > .qc-go').forEach(function(x){x.remove()});
 var w=el('div','qc');if(p.i){var a=el('a','qc-im');a.href=u;a.setAttribute('data-peek',u);a.setAttribute('aria-label','Xem căn');var im=el('img');im.src=p.i;im.alt='';im.decoding='async';a.appendChild(im);w.appendChild(a)}
 var b=el('div','qc-b'),s=el('div','qc-s',st(p,null)),t=el('div','qc-t',p.n||''),pr=el('div','qc-p');var v=tr(p.v);pr.textContent=v;b.appendChild(s);b.appendChild(t);b.appendChild(pr);w.appendChild(b);
 ct.insertBefore(w,box);box.classList.add('qc-on');box.querySelectorAll('.qh-td').forEach(function(x){x.remove()});
 if(u){var g=el('a','qc-go','Xem chi tiết căn');g.href=u;g.setAttribute('data-peek',u);ct.appendChild(g)}
 /* o quy hoach ve lai noi dung sau: van bo dong to, thua */
 try{var mo=new MutationObserver(function(){if(!box.isConnected){mo.disconnect();return}box.querySelectorAll('.qh-td').forEach(function(x){x.remove()})});mo.observe(box,{childList:true,subtree:true})}catch(x){}
 fetch('/api/ban-do-gia/can?n='+encodeURIComponent(p.n||'')+'&lat='+c[1]+'&lon='+c[0],{credentials:'same-origin'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(d){if(!d||!d.ok||!w.isConnected||!live())return;
  s.textContent=st(p,d)+([d.ward,d.dist].filter(Boolean).length?' · '+[d.ward,d.dist].filter(Boolean).join(', '):'');var pv=ty(d.price);pr.textContent='';if(pv){var k=el('b','',pv);pr.appendChild(k)}var uv=tr(d.up||p.v);if(uv)pr.appendChild(document.createTextNode(uv));qhB(box,d.qh);setTimeout(function(){if(live())qhB(box,d.qh)},400)})}
window.__bdgCanQh=function(box,TH,dot,ll,live){if(!box||box.classList.contains('qh-sub'))return;map=map||window.__bdgMap;
 if(dot){card(box,dot,live);return}if(!TH||!TH.then)return;
 TH.then(function(pc){if(!pc)return;var k=0,W=[0,1500,4000,8000,12500];/* thua nhieu so nha duoc gop sau lan ve dau (toi da 12 giay): chua thay can thi tim lai */function go(){if(!live()||!box.isConnected||box.parentNode.querySelector(':scope > .qc'))return;pts().then(function(F){var f=pick(pc,F);if(f)card(box,f,live);else if(++k<W.length)setTimeout(go,W[k]-W[k-1])})}go()}).catch(function(){})};
var CSS='#bdg .qc{display:flex;gap:12px;align-items:flex-start;margin:0 0 10px;padding:0 26px 12px 0;border-bottom:1px solid rgba(0,0,0,.08)}'+
'#bdg .qc-im{flex:none;display:block;width:96px;height:72px;border-radius:10px;overflow:hidden;background:#F0F2F5}#bdg .qc-im img{display:block;width:100%;height:100%;object-fit:cover}'+
'#bdg .qc-b{min-width:0;display:flex;flex-direction:column;gap:2px}#bdg .qc-s{font-size:12.5px;font-weight:600;color:#65676B}'+
'#bdg .qc-t{font-size:15px;font-weight:600;line-height:1.3;color:#111;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'#bdg .qc-p{font-size:13px;color:#65676B;line-height:1.35}#bdg .qc-p b{font-size:16px;font-weight:700;color:#111;margin-right:6px}'+
'#bdg .qc-go{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:12px;border-radius:10px;background:#111;color:#fff;font-size:14px;font-weight:600;text-decoration:none}#bdg .qc-go:focus-visible{outline:2px solid #111;outline-offset:2px}'+
'#bdg .qc-on .qh-ad,#bdg .qc-on .qh-td{display:none}'+
'#bdg .qc-qh{margin-top:6px}#bdg .qh-in.qc-on{display:flex;flex-direction:column}#bdg .qc-on > .qh-th{order:-1;margin-bottom:6px}'+
'@media (max-width:700px){#bdg .maplibregl-popup:not(.ppx) .qc-im{display:none}#bdg .maplibregl-popup:not(.ppx) .qc{padding:0;margin:0 0 6px;border:0}#bdg .maplibregl-popup:not(.ppx) .qc-t{font-size:14px}}';
var se=document.createElement('style');se.textContent=CSS;document.head.appendChild(se);
})();


(function(){var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||window.__bdgLK)return;window.__bdgLK=1;
var LOGIN='/tin-cua-toi/vao?ret='+encodeURIComponent(location.origin+'/auth/nhan?r=/koh-map');
function esc(s){return String(s==null?'':s).replace(/[&<>']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function fold(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase().replace(/\s+/g,' ').trim()}
var SG=null;function seg(){if(SG)return SG;SG=fetch('./assets/data/doan.json').then(function(r){return r.json()}).then(function(a){return Array.isArray(a)?a:[]}).catch(function(){SG=null;return []});return SG}
var ME=null;function me(){if(ME)return ME;ME=fetch('/api/toi',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():{}}).then(function(j){return !!(j&&j.in)}).catch(function(){return false});return ME}
/* ---- (1) Uoc tinh gia can nay ---- */
var LP=null,oA=window.__bdgAdr;if(oA&&!oA.__lk){window.__bdgAdr=function(pc){LP=pc;return oA.apply(this,arguments)};window.__bdgAdr.__lk=1}
function quanOf(pc,rd){var c=pc.ring&&pc.ring[0];if(!c)return Promise.resolve('');var f=fold(rd),ca=Math.cos(c[1]*Math.PI/180);return seg().then(function(a){var b='',bd=4e5;a.forEach(function(s){if(!s.c||fold(s.r)!==f)return;s.c.forEach(function(q){var dx=(q[0]-c[0])*ca*111320,dy=(q[1]-c[1])*111320,d=dx*dx+dy*dy;if(d<bd){bd=d;b=s.d||''}})});return b})}
function uoc(th){var pc=LP;if(!pc||!pc.sn||!pc.sn.length||!th.parentNode)return;var z=pc.sn[0],no=String(z[0]||''),rd=String(z[1]||'').trim();var dt=Math.round(pc.m2||0);if(!rd||dt<15||dt>3000)return;var box=th.parentNode;[].forEach.call(box.querySelectorAll('.qh-uoc'),function(x){x.remove()});var a=document.createElement('a');a.className='qh-uoc';a.textContent='Ước tính giá căn này';var base='/uoc-tinh-gia-nha?duong='+encodeURIComponent(rd)+'&dt='+dt+(/\//.test(no)?'&vt=hem':'');a.href=base;a.target='_blank';a.rel='noopener';box.insertBefore(a,th.nextSibling);quanOf(pc,rd).then(function(q){if(q)a.href=base+'&quan='+encodeURIComponent(q)})}

function GF(){try{return JSON.parse(localStorage.getItem('koh_gf')||'[]')||[]}catch(e){return []}}
function GFs(l){try{if(l.length)localStorage.setItem('koh_gf',JSON.stringify(l.slice(0,20)));else localStorage.removeItem('koh_gf')}catch(e){}}
function has(k,v){return GF().some(function(c){return c.k===k&&c.v===v})}
function lab(k,v,on){return on?'Đang theo dõi':(k==='quan'?'Theo dõi '+v:'Theo dõi đường này')}
function gBtn(k,v,d){var on=has(k,v);return '<button type=button class=lk-gf data-k='+k+' data-v=\x27'+esc(v)+'\x27 data-d=\x27'+esc(d||'')+'\x27 aria-pressed='+(on?'true':'false')+'>'+esc(lab(k,v,on))+'</button>'}
function kx(el){var a=[].filter.call(el.querySelectorAll('a'),function(x){return x.textContent==='Đăng nhập để theo dõi'})[0];if(!a)return;var kxe=a.closest('[data-kx]'),p=kxe?String(kxe.getAttribute('data-kx')).split('|'):[];if(!p[0])return;var w=document.createElement('span');w.innerHTML=gBtn('duong',p[0],p[1]||'');a.parentNode.replaceChild(w.firstChild,a)}
function qn(el){[].forEach.call(el.querySelectorAll('a[href^=\x27/mua-ban?quan=\x27]'),function(a){if(a.nextSibling&&a.nextSibling.classList&&a.nextSibling.classList.contains('lk-qf'))return;var v='';try{v=decodeURIComponent(a.getAttribute('href').split('quan=')[1]||'')}catch(e){}if(!/^(Quận|Huyện|Thành phố) /.test(v))return;me().then(function(m){if(a.nextSibling&&a.nextSibling.classList&&a.nextSibling.classList.contains('lk-qf'))return;var w=document.createElement('span');if(m){var on=WLQ[v];w.innerHTML='<button type=button class=\x27lk-gf lk-qf\x27 data-m=1 data-k=quan data-v=\x27'+esc(v)+'\x27 aria-pressed='+(on?'true':'false')+'>'+esc(lab('quan',v,on))+'</button>'}else{w.innerHTML=gBtn('quan',v,v);w.firstChild.classList.add('lk-qf')}a.parentNode.insertBefore(w.firstChild,a.nextSibling)})})}
var WLQ={};me().then(function(m){if(!m)return;fetch('/api/theo-doi-kv',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():{}}).then(function(o){(o.list||[]).forEach(function(x){if(x.k==='quan')WLQ[x.v]=1})}).catch(function(){})});
function note(b){var n=b.parentNode.querySelector('.lk-gn');if(n)n.remove();if(b.getAttribute('aria-pressed')!=='true')return;n=document.createElement('div');n.className='lk-gn';n.innerHTML='Đã lưu trên máy này. <a href=\x27'+LOGIN+'\x27>Đăng ký bằng số điện thoại</a> để được báo khi có căn mới.';b.parentNode.insertBefore(n,b.nextSibling)}
sec.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.lk-gf');if(!b)return;e.preventDefault();e.stopPropagation();var k=b.getAttribute('data-k'),v=b.getAttribute('data-v'),d=b.getAttribute('data-d')||'';
 if(b.getAttribute('data-m')){var on=b.getAttribute('aria-pressed')!=='true';b.disabled=true;fetch('/api/theo-doi-kv',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({k:k,v:v,on:on})}).then(function(r){return r.json()}).then(function(j){b.disabled=false;if(!j||!j.ok){b.textContent=(j&&j.msg)||'Chưa theo dõi được. Thử lại sau nhé.';return}if(j.on)WLQ[v]=1;else delete WLQ[v];b.setAttribute('aria-pressed',j.on?'true':'false');b.textContent=lab(k,v,j.on)}).catch(function(){b.disabled=false;b.textContent='Chưa theo dõi được. Thử lại sau nhé.'});return}
 var l=GF(),had=l.some(function(c){return c.k===k&&c.v===v});l=l.filter(function(c){return !(c.k===k&&c.v===v)});if(!had)l.unshift({k:k,v:v,d:d,t:Date.now()});GFs(l);b.setAttribute('aria-pressed',had?'false':'true');b.textContent=lab(k,v,!had);note(b)},true);
new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;if(n.classList.contains('qh-th'))uoc(n);if(n.querySelector){if(n.matches('.kx-a')||n.querySelector('.kx-a'))kx(n.matches('.kx-a')?n:n);if(n.querySelector('a[href^=\x27/mua-ban?quan=\x27]'))qn(n)}})})}).observe(sec,{childList:true,subtree:true});
/* ---- (3) mo tu trang tuyen duong: ?duong=<ten>&dq=<quan> ---- */
var U;try{U=new URLSearchParams(location.search)}catch(e){}var DU=U&&U.get('duong'),DQ=U&&U.get('dq');
if(DU){var fr=fold(DU),fq=fold(DQ||'');var t0=Date.now();(function go(){if(!map.getLayer('s-case')){if(Date.now()-t0<20000)setTimeout(go,200);return}seg().then(function(a){var S=a.filter(function(s){return s.c&&fold(s.r)===fr&&(!fq||fold(s.d)===fq)});if(!S.length)return;var b=[1e9,1e9,-1e9,-1e9];S.forEach(function(s){s.c.forEach(function(q){b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[0]);b[3]=Math.max(b[3],q[1])})});
 var fc={type:'FeatureCollection',features:S.map(function(s){return {type:'Feature',properties:{},geometry:{type:'LineString',coordinates:s.c}}})};try{if(map.getSource('lk-du'))map.getSource('lk-du').setData(fc);else{map.addSource('lk-du',{type:'geojson',data:fc});map.addLayer({id:'lk-du',type:'line',source:'lk-du',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#FFFFFF','line-width':['interpolate',['linear'],['zoom'],11,6,15,14,17,20],'line-opacity':.55,'line-blur':2}},'s-case')}}catch(x){}
 map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:{top:120,bottom:120,left:60,right:60},maxZoom:16.5,duration:0});map.once('click',function(){try{map.removeLayer('lk-du');map.removeSource('lk-du')}catch(x){}})})})()}
})();

(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||sec.__hem)return;sec.__hem=1;
var T=new Date(),U='./assets/data/hem.json?v='+T.getFullYear()+'-'+(T.getMonth()+1),VN=['coalesce',['get','name'],['get','name_en']],busy=0,D=null,VI=0;
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
/* nen openfreemap uu tien name_en (Vo Van Kiet Highway): doi sang ten tieng Viet, moi lop mot lan */
function viet(){if(VI)return;var L;try{L=map.getStyle().layers}catch(e){return}if(!L)return;
 L.forEach(function(l){if(l.source!=='openmaptiles'||l.type!=='symbol'||!l.layout)return;var t=l.layout['text-field'];if(t&&JSON.stringify(t).indexOf('name_en')>=0){VI=1;map.setLayoutProperty(l.id,'text-field',VN);
  if(l.id==='highway-name-major')map.setLayoutProperty(l.id,'symbol-spacing',220);
  /* nhan KHU PHO 7, KHU PHO 12... day kin man hinh, chiem cho cua ten duong: an di, giu ten khu vuc that */
  if(l['source-layer']==='place'&&/other|village|suburb|neighb/.test(l.id)){var kp=['!=',['downcase',['slice',['coalesce',['get','name'],''],0,7]],'khu phố'];map.setFilter(l.id,l.filter?['all',l.filter,kp]:kp)}}})}
function fc(j){return {type:'FeatureCollection',features:j.h.map(function(r){return {type:'Feature',properties:{n:r[0]},geometry:{type:'MultiLineString',coordinates:r.slice(1).map(function(a){var x=0,y=0,o=[];for(var i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/1e5,y/1e5])}return o})}}})}}
function mau(){if(!map.getLayer('hem-ten'))return;var dk=sec.classList.contains('dk'),c=dk?'#8B8E96':'#666666',h=dk?'#0e0f12':'#ffffff';
 if(!same(map.getPaintProperty('hem-ten','text-color'),c))map.setPaintProperty('hem-ten','text-color',c);
 if(!same(map.getPaintProperty('hem-ten','text-halo-color'),h))map.setPaintProperty('hem-ten','text-halo-color',h)}
function them(){if(!D||map.getSource('hem'))return;var b=map.getLayer('highway-name-path')?'highway-name-path':undefined;
 map.addSource('hem',{type:'geojson',data:D,maxzoom:17,tolerance:.2});
 map.addLayer({id:'hem-ten',type:'symbol',source:'hem',minzoom:16.5,layout:{'symbol-placement':'line','symbol-spacing':260,'text-field':['get','n'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],16.5,11,19,13],'text-max-angle':38,'text-padding':3},paint:{'text-color':'#8B8E96','text-halo-color':'#0e0f12','text-halo-width':1.2}},b);mau()}
/* chi tai tep (khoang 80 KB) khi nguoi xem phong toi muc nhin thay hem */
function tai(){if(D||busy||map.getZoom()<16.3)return;busy=1;fetch(U).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D=fc(j);try{them()}catch(e){}}).catch(function(){setTimeout(function(){busy=0},30000)})}
function go(){try{viet();mau()}catch(e){}tai()}
map.on('styledata',go);map.on('moveend',tai);go();
})();

(function(){
var sec=document.getElementById('bdg'),map=window.__bdgMap;if(!sec||!map||!window.maplibregl)return;
var mq=matchMedia('(max-width:700px)');
function gaOn(){var b=document.querySelector('#bdgch .kgo');return !!(b&&b.getAttribute('aria-pressed')==='true')}
var BASE=null,MINE=null,BUSY=0,TMR=0;
function src(){var s=map.getSource('kga-k');return s&&s._data&&s._data.geojson?s._data.geojson:(s&&s._data)}
function rings(){var s=map.getSource('kga-c'),d=s&&s._data&&(s._data.geojson||s._data),G0=window.__bdgGA;if(!d||!d.features||!G0||!G0.pt)return null;var c=map.project(G0.pt),R=[];
 d.features.forEach(function(f){var q=f.geometry&&f.geometry.coordinates;if(!q||!q.length)return;var p=map.project(q[0]);R.push(Math.hypot(p.x-c.x,p.y-c.y))});return {c:c,r:R}}
function obs(){var sr=sec.getBoundingClientRect(),o=[],mapEl=document.getElementById('bdgm');
 function add(el,pd){if(!el||!el.offsetWidth)return;var cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return;var b=el.getBoundingClientRect();if(!b.width||!b.height)return;if(b.width*b.height>sr.width*sr.height*0.5)return;pd=pd||8;o.push([b.left-sr.left-pd,b.top-sr.top-pd,b.width+2*pd,b.height+2*pd])}
 [].forEach.call(sec.children,function(el){if(el===mapEl||el.hidden)return;add(el)});
 [].forEach.call(sec.querySelectorAll('.maplibregl-ctrl,.maplibregl-popup,#bdgch>*,.bdg-tim,.bdg-rc>*,.qh-lg,#kvp,#bdgtop,.bxm,.bdg-dk,.bdg-tb'),function(e){add(e)});
 [].forEach.call(sec.querySelectorAll('.kgw,.ddm'),function(e){add(e,3)});
 [].forEach.call(sec.querySelectorAll('.ddm'),function(e){var t=e.nextElementSibling||e.querySelector('span,b');if(t)add(t,3)});
 return o}
function ov(a,b){var x=Math.max(0,Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0])),y=Math.max(0,Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]));return x*y}
function cross(bx,R){if(!R)return 0;var cx=R.c.x,cy=R.c.y,nx=Math.max(bx[0],Math.min(cx,bx[0]+bx[2])),ny=Math.max(bx[1],Math.min(cy,bx[1]+bx[3])),mn=Math.hypot(nx-cx,ny-cy),fx=Math.max(Math.abs(bx[0]-cx),Math.abs(bx[0]+bx[2]-cx)),fy=Math.max(Math.abs(bx[1]-cy),Math.abs(bx[1]+bx[3]-cy)),mx=Math.hypot(fx,fy),n=0;R.r.forEach(function(r){if(mn<r+8&&mx>r-8)n++});return n}
function lay(){if(mq.matches||!gaOn())return;var d=src();if(!d||!d.features)return;if(d!==MINE)BASE=d;if(!BASE||!BASE.features.length)return;
 var L=[].slice.call(sec.querySelectorAll('.maplibregl-marker .kgs-o'));if(!L.length)return;BUSY=1;
 L.forEach(function(cd){cd.style.translate=''});
 var sr=sec.getBoundingClientRect(),W=sr.width,H=sr.height,R=rings(),OB=obs(),placed=[],used={};
 if(R)R.r.forEach(function(r){OB.push([R.c.x-26,R.c.y-r-12,52,24])});if(R)OB.push([R.c.x-16,R.c.y-16,32,32]);
 /* ghep moi chu thich voi ga cua no qua duong noi goc */
 var items=BASE.features.map(function(f){var a=f.geometry.coordinates[0],e=f.geometry.coordinates[1],pe=map.project(e),best=null,bd=1e9;
  L.forEach(function(cd,i){if(used[i])return;var b=cd.getBoundingClientRect(),y=b.top+b.height/2-sr.top,d1=Math.hypot(b.left-sr.left-pe.x,y-pe.y),d2=Math.hypot(b.right-sr.left-pe.x,y-pe.y),dd=Math.min(d1,d2);if(dd<bd){bd=dd;best=i}});
  if(best==null)return null;used[best]=1;var cd=L[best],b=cd.getBoundingClientRect();return {cd:cd,ll:a,q:map.project(a),b0:[b.left-sr.left,b.top-sr.top,b.width,b.height]}}).filter(Boolean);
 items.sort(function(a,b){var da=R?Math.hypot(a.q.x-R.c.x,a.q.y-R.c.y):0,db=R?Math.hypot(b.q.x-R.c.x,b.q.y-R.c.y):0;return da-db});
 var feats=[];
 items.forEach(function(it){var w=it.b0[2],h=it.b0[3],q=it.q,best=null;
  function tryAt(x,y,pr){var bx=[x,y,w,h],k=0;OB.forEach(function(b){k+=ov(bx,b)});placed.forEach(function(b){k+=ov(bx,b)*3});if(x<6||y<6||x+w>W-6||y+h>H-6)k+=1e6;var s=k*4+cross(bx,R)*6000+pr;if(!best||s<best.s)best={s:s,bx:bx}}
  [14,34,60,95,140].forEach(function(g,gi){var pr=gi*70;[[-w/2,-g-h],[-w/2,g],[g,-h/2],[-g-w,-h/2],[g*.7,-g*.7-h],[-g*.7-w,-g*.7-h],[g*.7,g*.7],[-g*.7-w,g*.7]].forEach(function(o){tryAt(q.x+o[0],q.y+o[1],pr)})});
  if(R&&R.r.length){var ro=Math.max.apply(null,R.r)+12,a0=Math.atan2(q.y-R.c.y,q.x-R.c.x);for(var da=-75;da<=75;da+=15){var a=a0+da*Math.PI/180,px=R.c.x+Math.cos(a)*ro,py=R.c.y+Math.sin(a)*ro,ox=Math.cos(a)>=0?0:-w,oy=Math.sin(a)>=0?0:-h;tryAt(px+ox,py+oy,200+Math.abs(da)*3)}}
  var bx=best.bx;it.cd.style.translate=Math.round(bx[0]-it.b0[0])+'px '+Math.round(bx[1]-it.b0[1])+'px';placed.push([bx[0]-6,bx[1]-6,bx[2]+12,bx[3]+12]);
  var ex=Math.max(bx[0],Math.min(q.x,bx[0]+bx[2])),ey=Math.max(bx[1],Math.min(q.y,bx[1]+bx[3]));if(Math.hypot(ex-q.x,ey-q.y)>14){var e2=map.unproject([ex,ey]);feats.push({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:[it.ll,[e2.lng,e2.lat]]}})}});
 MINE={type:'FeatureCollection',features:feats};try{map.getSource('kga-k').setData(MINE)}catch(e){}
 setTimeout(function(){BUSY=0},60)}
function later(ms){clearTimeout(TMR);TMR=setTimeout(lay,ms||0)}
var KG='';map.on('moveend',function(){var k=map.getZoom().toFixed(2)+'|'+Math.round(map.getBearing())+'|'+Math.round(map.getPitch());if(k===KG)return;KG=k;later(40)});
new MutationObserver(function(ms){if(BUSY||mq.matches)return;if(ms.some(function(m){return [].some.call(m.addedNodes,function(n){return n.nodeType===1&&(n.querySelector&&n.querySelector('.kgs-o')||n.classList&&n.classList.contains('kgs-o'))})}))later(900)}).observe(sec,{childList:true,subtree:true});
addEventListener('resize',function(){later(250)});
window.__bdgDkLay=lay;var SC={t:0,R:null,D:[]};window.__bdgSoftX=function(bx){var n=Date.now();if(n-SC.t>250){SC.t=n;try{SC.R=rings()}catch(e){SC.R=null}var sr=sec.getBoundingClientRect();SC.D=[].map.call(sec.querySelectorAll('.ddm-p,.ddm.on .ddm-l'),function(e){var b=e.getBoundingClientRect();return [b.left-sr.left-2,b.top-sr.top-2,b.width+4,b.height+4]}).filter(function(b){return b[2]>4})}var s=cross(bx,SC.R)*400;SC.D.forEach(function(b){s+=ov(bx,b)*0.6});return s};
})();


(function(){var k=document.getElementById('bdgk');if(!k)return;var done=0,s1=0;function go(){if(done)return;done=1;k.classList.add('xong');setTimeout(function(){if(k.parentNode)k.parentNode.removeChild(k)},800)}setTimeout(go,9000);
(function w(n){var m=window.__bdgMap;if(!m){if(n<200)setTimeout(function(){w(n+1)},50);return}m.on('render',function f(){if(done){m.off('render',f);return}try{if(!m.getLayer('s-line')||!m.isSourceLoaded('seg'))return;if(!s1){s1=1;setTimeout(go,1500)}if(m.isSourceLoaded('openmaptiles'))setTimeout(go,150)}catch(e){}})})(0)})();


(function(){if(window.__xemanh)return;var css=".xem3{position:fixed;inset:0;z-index:99999;background:#fff;color:#111;font:600 15px/1.35 Inter,system-ui,sans-serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none} .xem3-k{position:absolute;inset:0;overflow:hidden;cursor:grab;outline:0}.xem3-k.keo{cursor:grabbing} .xem3-o{position:absolute;inset:0;overflow:hidden} .xem3-o img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;background:#F1F2F4;pointer-events:none} .xem3-h{position:absolute;left:16px;top:12px;right:80px;display:flex;pointer-events:none} .xem3-h p{margin:0;min-height:48px;box-sizing:border-box;padding:6px 18px;border-radius:24px;background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.16);display:flex;flex-direction:column;justify-content:center} .xem3-h span{font-weight:400;font-size:14px;color:#55585E} .xem3-x{position:absolute;right:16px;top:12px;width:48px;height:48px;border:0;border-radius:50%;background:#111;color:#fff;font:400 26px/1 Inter,system-ui,sans-serif;cursor:pointer} .xem3-d{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #E3E5E8;padding:10px 0 calc(10px + env(safe-area-inset-bottom));overflow-x:auto;overflow-y:hidden;touch-action:pan-x;scrollbar-width:none;white-space:nowrap;text-align:center} .xem3-d::-webkit-scrollbar{display:none} .xem3-d button{display:inline-block;vertical-align:top;width:84px;height:60px;margin:0 4px;padding:0;border:0;border-radius:8px;overflow:hidden;background:#F1F2F4;cursor:pointer;box-shadow:inset 0 0 0 1px #E3E5E8} .xem3-d button:first-child{margin-left:16px}.xem3-d button:last-child{margin-right:16px} .xem3-d img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none} .xem3-d [aria-current=true]{outline:3px solid #111;outline-offset:1px} .xem3 button:focus-visible{outline:3px solid #1B66FF;outline-offset:2px}";
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
window.__xemanh=function(ds,vt,o){if(!ds||!ds.length)return;o=o||{};
if(!document.getElementById('xem3c')){var st=E('style');st.id='xem3c';st.textContent=css;document.head.appendChild(st)}
var N=ds.length,c=Math.max(0,Math.min(N-1,vt||0)),v=E('div','xem3'),K=E('div','xem3-k'),hd=E('div','xem3-h'),p=E('p'),b=E('b'),sp=E('span'),q=E('button','xem3-x','×'),d=N>1?E('div','xem3-d'):null,ob={},W,H,T0=72,m,k,x,y,dx=0,ps={},raf=0,an=0,tap=0,vs=[],cu=null,bk=document.activeElement,cham=matchMedia('(prefers-reduced-motion:reduce)').matches,banh=0,bt=0;
v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');K.tabIndex=-1;q.type='button';q.setAttribute('aria-label','Đóng');p.setAttribute('aria-live','polite');
p.appendChild(b);p.appendChild(sp);hd.appendChild(p);v.appendChild(K);v.appendChild(hd);v.appendChild(q);
if(d){d.setAttribute('role','group');d.setAttribute('aria-label','Các ảnh của dự án');ds.forEach(function(a,i){var e=E('button'),g=E('img');e.type='button';e.setAttribute('aria-label','Xem '+a.n);g.alt='';g.loading='lazy';g.decoding='async';g.src=a.t||a.s;e.appendChild(g);e.onclick=function(){if(i!==c)den(i)};d.appendChild(e)});v.appendChild(d)}
/* moi anh mot o; chi giu anh dang xem va hai anh moi ben, tai san de luc keo da net */
function o1(i){if(ob[i]||i<0||i>=N)return;var a=ds[i],e=E('div','xem3-o'),g=new Image();g.decoding='async';g.alt=a.n;g.width=a.w;g.height=a.h;g.draggable=false;g.src=a.s;if(g.decode)g.decode().catch(function(){});e.appendChild(g);K.appendChild(e);ob[i]={e:e,g:g}}
function vua(a){return Math.min(W/a.w,(H-T0)/a.h)}
function dat1(i,kk,xx,yy){ob[i].g.style.transform='translate('+xx+'px,'+yy+'px) scale('+kk+')'}
function nam(i){var a=ds[i],s=vua(a);dat1(i,s,(W-a.w*s)/2,T0+(H-T0-a.h*s)/2)}
function o3(){[c,c+1,c-1,c+2,c-2].forEach(o1);Object.keys(ob).forEach(function(i){if(Math.abs(i-c)>2){ob[i].e.remove();delete ob[i]}else if(+i!==c)nam(+i)})}
function ve(){raf=0;dat1(c,k,x,y);Object.keys(ob).forEach(function(i){var z=(i-c)*(W+24)+dx;ob[i].e.style.transform='translate3d('+z+'px,0,0)';ob[i].e.style.visibility=Math.abs(z)<W+24?'':'hidden'})}
function xin(){if(!raf)raf=requestAnimationFrame(ve)}
/* giu anh trong khung, tra ve phan keo du theo chieu ngang */
function kep(){var a=ds[c],w=a.w*k,h=a.h*k,x0=x;x=w<=W?(W-w)/2:Math.min(0,Math.max(W-w,x));y=h<=H-T0?T0+(H-T0-h)/2:Math.min(T0,Math.max(H-h,y));return w<=W?0:x0-x}
function to(){return k>m*1.02}
function zo(f,px,py){var a=ds[c],n=Math.max(m,Math.min(Math.max(m*2.5,1.2),k*f));x=px-(px-x)*n/k;y=py-(py-y)*n/k;k=n;kep();xin()}
function mo(){o3();m=k=vua(ds[c]);x=y=0;kep();b.textContent=ds[c].n;sp.textContent=(o.ten||'')+(N>1?(o.ten?', ':'')+'ảnh '+(c+1)+'/'+N:'');v.setAttribute('aria-label',ds[c].n);
if(d)[].forEach.call(d.children,function(e,i){e.setAttribute('aria-current',i===c);if(i===c){var l=e.offsetLeft-(d.clientWidth-e.offsetWidth)/2;if(d.scrollTo)d.scrollTo({left:l,behavior:cham?'auto':'smooth'})}})}
function chay(){cancelAnimationFrame(an);an=0;if(cham||Math.abs(dx)<1){dx=0;xin();return}var a=dx,t0=0,T=Math.min(260,140+Math.abs(dx)*.18);function f(t){if(!t0)t0=t;var u=Math.min(1,(t-t0)/T);dx=a*Math.pow(1-u,3);ve();an=u<1?requestAnimationFrame(f):0}an=requestAnimationFrame(f)}
/* sang anh i; giu nguyen vi tri dang keo de truot lien mach */
function den(i){if(i<0||i>=N||i===c){chay();return}var g=i-c;c=i;if(Math.abs(g)===1)dx+=g*(W+24);else dx=0;mo();ve();chay()}
function do_(){W=v.clientWidth;var r=d?d.offsetHeight:0;H=v.clientHeight-r;K.style.bottom=r+'px';mo();dx=0;ve()}
function xong(){cancelAnimationFrame(an);cancelAnimationFrame(raf);removeEventListener('keydown',phim,true);removeEventListener('resize',do_);v.remove();if(bk&&bk.isConnected)bk.focus({preventScroll:true})}
function phim(e){var s=e.key;if(s==='Escape')xong();else if(s==='ArrowRight')den(c+1);else if(s==='ArrowLeft')den(c-1);else if(s==='+'||s==='=')zo(1.5,W/2,H/2);else if(s==='-')zo(1/1.5,W/2,H/2);
else if(s==='Tab'){var n=[q].concat(d?[].slice.call(d.children):[]),i=n.indexOf(document.activeElement);n[(i+(e.shiftKey?-1:1)+n.length)%n.length].focus()}else return;e.preventDefault();e.stopPropagation()}
K.addEventListener('wheel',function(e){e.preventDefault();var ngang=!e.ctrlKey&&Math.abs(e.deltaX)>Math.abs(e.deltaY);if(!ngang){zo(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.clientX,e.clientY);return}
if(to()){x-=e.deltaX;kep();xin();return}if(e.timeStamp-bt>160)banh=0;bt=e.timeStamp;if(banh===null)return;banh+=e.deltaX;if(Math.abs(banh)>40){den(c+(banh>0?1:-1));banh=null}},{passive:false});
K.addEventListener('pointerdown',function(e){if(e.button)return;K.setPointerCapture(e.pointerId);ps[e.pointerId]=[e.clientX,e.clientY];cancelAnimationFrame(an);an=0;if(Object.keys(ps).length===1){cu=[e.clientX,e.clientY,e.timeStamp,0];vs=[[e.clientX,e.timeStamp]];K.classList.add('keo')}else if(cu)cu[3]=2});
K.addEventListener('pointermove',function(e){var r=ps[e.pointerId];if(!r)return;var ks=Object.keys(ps),n=[e.clientX,e.clientY];
if(ks.length===1){if(cu[3]!==2){if(!cu[3]&&Math.hypot(n[0]-cu[0],n[1]-cu[1])>6)cu[3]=1;var g=n[0]-r[0];vs.push([n[0],e.timeStamp]);if(vs.length>6)vs.shift();
if(!to()||dx){var bien=(c===0&&dx+g>0)||(c===N-1&&dx+g<0),t=dx;dx+=bien?g*.3:g;if(to()&&t*dx<=0){x+=dx;dx=0;kep()}}else{x+=g;y+=n[1]-r[1];var du=kep();if(N>1&&du)dx=du}xin()}else if(to()){x+=n[0]-r[0];y+=n[1]-r[1];kep();xin()}}
else{var z=ps[ks[0]==e.pointerId?ks[1]:ks[0]];x+=(n[0]-r[0])/2;y+=(n[1]-r[1])/2;zo(Math.hypot(n[0]-z[0],n[1]-z[1])/Math.max(1,Math.hypot(r[0]-z[0],r[1]-z[1])),(n[0]+z[0])/2,(n[1]+z[1])/2)}ps[e.pointerId]=n});
function tha(e){if(!ps[e.pointerId])return;delete ps[e.pointerId];if(Object.keys(ps).length)return;K.classList.remove('keo');
if(!cu[3]&&e.type==='pointerup'){if(e.timeStamp-tap<320){zo(to()?m/k:2.5,e.clientX,e.clientY);tap=0}else tap=e.timeStamp;if(dx)chay();return}
var f=vs[0],l=vs[vs.length-1],vx=e.timeStamp-l[1]<80&&l[1]>f[1]?(l[0]-f[0])/(l[1]-f[1]):0;if(!dx)return;var h=dx<0?1:-1;if(e.type==='pointerup'&&(Math.abs(dx)>W*.22||(Math.abs(vx)>.3&&vx*dx>0)))den(c+h);else chay()}
K.addEventListener('pointerup',tha);K.addEventListener('pointercancel',tha);
q.onclick=xong;addEventListener('keydown',phim,true);addEventListener('resize',do_);document.body.appendChild(v);do_();q.focus({preventScroll:true});return xong}})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),ch=document.getElementById('bdgch');if(!map||!sec||!ch||sec.__d3)return;sec.__d3=1;
var B='./assets/3d/',V='v18p',on=false,api=null,D=null,job=null,mk=[],cur=null,card=null,LS='koh_bdg_3d';
var ic='<svg viewBox=~0 0 24 24~ width=~16~ height=~16~ fill=~none~ stroke=~currentColor~ stroke-width=~1.8~ stroke-linecap=~round~ stroke-linejoin=~round~ aria-hidden=~true~><path d=~M12 3l8 4.5v9L12 21l-8-4.5v-9z~/><path d=~M4 7.5l8 4.5 8-4.5M12 12v9~/></svg>'.split('~').join(String.fromCharCode(34));
var b=document.createElement('button');b.type='button';b.className='bdg-c d3o';b.setAttribute('aria-pressed','false');b.innerHTML=ic+'Dự án 3D';ch.appendChild(b);
function ss(v){try{localStorage.setItem(LS,v)}catch(e){}}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
var bin=null;
function load(){return job||(job=Promise.all([fetch(B+'bcons-v22a-tiq.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}),window.dnp3d?1:js(B+'lop-v22a.js'),window.dnp3dp?1:js(B+'mbk-v19l.js')]).then(function(a){bin=a[0]}).catch(function(e){job=null;throw e}))}
function ll(c){return [D.o[0]+c[0]/(111319.49*Math.cos(D.o[1]*Math.PI/180)),D.o[1]-c[1]/110575]}
/* bat Quy hoach thi nen ban do chuyen sang mau sang, mo hinh doi theo */
function dark(){return sec.classList.contains('d3dem')||sec.classList.contains('dk')&&!sec.classList.contains('qhon')&&!on}
/* luc xem 3D: tam an chu, cham va lop phu cua ban do phang de may nhe; tat 3D thi hien lai dung nhu cu */
var an=[],qa=null;function qc(){if(!qa){var x=ch.querySelectorAll('button');for(var i=0;i<x.length;i++)if(x[i].textContent.trim()==='Quy hoạch')qa=x[i]}return qa}

var TR=null;function nutx(k){if(k==='qh')return qc();if(k!=='gia')return ch.querySelector('[data-k='+k+']');var x=ch.querySelectorAll('button');for(var i=0;i<x.length;i++)if(x[i].textContent.trim()==='Giá đất')return x[i]}
function dang(k,n){return k==='qh'?sec.classList.contains('qhon'):n.getAttribute('aria-pressed')==='true'}
function nho(f){var a={},i,k;try{for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(k.indexOf('koh_')===0)a[k]=localStorage.getItem(k)}['koh_bdg_qh','koh_mt_price','koh_price_lines'].forEach(function(k){if(!(k in a))a[k]=null})}catch(e){}f();try{for(k in a)if(localStorage.getItem(k)!==a[k]){if(a[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,a[k])}}catch(e){}}

var UT={},SO={},EP=0;function kn(n){return n===qc()?'qh':n.getAttribute('data-k')||(n===nutx('gia')?'gia':'')}
ch.addEventListener('click',function(e){var n=on&&e.isTrusted&&e.target.closest&&e.target.closest('button'),k=n&&kn(n);if(n)SO={};if(k)UT[k]=1},true);
function ep(){[['gia',false],['sale',false],['sold',false],['qh',nha3()]].forEach(function(a){var k=a[0],n=!UT[k]&&nutx(k);if(k==='qh'&&QM!==a[1]){QM=a[1];SO.qh=0}if(!n||dang(k,n)===a[1]||(SO[k]||0)>5)return;if((k==='sale'||k==='sold')&&!n.onclick)return;if(k==='qh'&&!(map.style&&map.style._loaded))return;SO[k]=(SO[k]||0)+1;nho(function(){n.click();if(k==='qh')map.stop()});if(k!=='qh'&&!TR.some(function(t){return t[0]===k}))TR.push(a)});if((SO.dk||0)<12){var d=sel(),p=sec.querySelector('#kvp');if(d||p&&!p.hidden){SO.dk=(SO.dk||0)+1;nho(function(){if(d)gon();else p.querySelector('.kvp-x').click()})}}}
function nha3(){var n=window.__bdgN3;return !!(n&&n.bat&&n.bat())}var Q0=false,QM=null;function moqh(){UT.qh=1;var n=qc();if(n&&!dang('qh',n))nho(function(){n.click()})}function gonlop(){if(!TR){Q0=sec.classList.contains('qhon');QM=null;TR=[];UT={};SO={}}ep();clearInterval(EP);EP=setInterval(function(){if(!on){clearInterval(EP);return}ep();if(!map.isMoving()){var c=chan().join();if(c!==CS){CS=c;place()}}},400)}
function tralop(){var t=TR;TR=null;if(t)nho(function(){var q=qc();if(q&&!UT.qh&&dang('qh',q)!==(Q0||nha3())){q.click();map.stop()}t.forEach(function(a){var n=nutx(a[0]);if(n&&dang(a[0],n)===a[1]){n.click();if(a[0]==='qh')map.stop()}})})}
function flat(h){if(!h){an.forEach(function(i){if(map.getLayer(i)&&map.getLayoutProperty(i,'visibility')==='none')map.setLayoutProperty(i,'visibility','visible')});an=[];return}
map.getStyle().layers.forEach(function(l){if((l.layout||{}).visibility==='none'||l.id==='dnp3d')return;if(/^mt-(?!glow)/.test(l.id)||/^d3/.test(l.id))return;var hide=l.type==='symbol'?!/highway-name-major|highway-name-path-0|lbl/.test(l.id):l.type==='circle'||l.type==='fill-extrusion'||/^(hem|s-hit|s-glow|s-case|rg-|rgl-|mr-|mt|todx|opho)/.test(l.id)||(l.type==='fill'&&/building|landuse|landcover/.test(l.id))||(l.type==='line'&&/^(tunnel|aeroway|road_pier|highway_path|railway_service|railway_transit)|_casing$/.test(l.id));if(hide){an.push(l.id);map.setLayoutProperty(l.id,'visibility','none')}})}
var pd=null;function paint(){if(!api||!on)return;var d=dark();if(d!==pd){pd=d;api.dark(d);around();tell()}}
function xa(l,c){var p=l.p||ll(l.c);return Math.hypot((p[0]-c.lng)*109000,(p[1]-c.lat)*110575)}

var cx2=null;function rong(l){if(l.__w)return l.__w;if(!cx2)cx2=document.createElement('canvas').getContext('2d');cx2.font=(l.l?'600 12px':'600 13px')+' Inter,system-ui,sans-serif';return l.__w=Math.ceil(cx2.measureText(l.n).width)+(l.l?34:22)}
function labels(){if(!on){mk.forEach(function(m){m.m.remove()});mk=[];return}var mc=map.getCenter(),L=(PN?[PN]:[]).concat(D.labels.filter(function(l){return l===cur||xa(l,mc)<9000}),GA.filter(function(l){return lon[l.l]&&xa(l,mc)<4500}),GN.filter(function(l){return !lon[l.l]}));
mk=mk.filter(function(m){if(L.indexOf(m.l)>=0&&m.n===m.l.n)return true;m.m.remove();return false});var co=mk.map(function(m){return m.l});
L.forEach(function(l){if(co.indexOf(l)>=0)return;var e=document.createElement('button');e.type='button';e.className='d3l'+(l.pn?' d3n':'')+(l.l?' d3m d3m'+l.l:'');var t=document.createElement('span');t.textContent=l.n;e.appendChild(t);e.setAttribute('aria-label','Xem '+l.n);e.onclick=function(x){x.stopPropagation();if(l.g)mt3(1,l);else if(!l.pn)go(l)};mk.push({e:e,l:l,n:l.n,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(l.p||ll(l.c)).addTo(map)})});place()}
/* nhan nam tren noc nha: nang theo do nghieng cua ban do; nhan de len nhau thi giu nhan gan nguoi xem */
/* nhan nam mot phan duoi dau trang, thanh nut hay khung ben canh thi an han, khong de cat nua chu */
var CS='',CH=[],ct=0;function chan(){if(Date.now()-ct<400)return CH;ct=Date.now();var b=sec.getBoundingClientRect();CH=[];['.bdg-tb','.d3c','.d3k','.bdg-tim'].forEach(function(q){[].forEach.call(sec.querySelectorAll(q),function(e){var r=e.getBoundingClientRect();if(r.width&&r.height)CH.push([r.left-b.left,r.top-b.top,r.right-b.left,r.bottom-b.top])})});return CH}
function place(){if(!on||!mk.length)return;var CB=chan();var z=map.getZoom(),mpp=40075016*Math.cos(10.89*Math.PI/180)/(512*Math.pow(2,z)),up=Math.sin(map.getPitch()*Math.PI/180)/mpp,K=[],W=map.transform.width||1e4,H=map.transform.height||1e4;mk.map(function(m){return{m:m,p:map.project(m.m.getLngLat())}}).sort(function(a,b){return(b.m.l===PN)-(a.m.l===PN)||(b.m.l===cur)-(a.m.l===cur)||b.p.y-a.p.y}).forEach(function(q){var m=q.m,h=m.l.h*up,y=q.p.y-h,w=rong(m.l),hide=z<12.2||q.p.x<w/2+4||q.p.x>W-w/2-4||y<34||y>H+60||CB.some(function(k){return q.p.x+w/2>k[0]+3&&q.p.x-w/2<k[2]-3&&y>k[1]+3&&y-32<k[3]-3})||K.some(function(k){return Math.abs(k[0]-q.p.x)<(k[2]+w)/2+6&&Math.abs(k[1]-y)<34}),o=Math.round(-h-4),c=m.l===cur;
if(m.h!==hide){m.h=hide;m.e.style.visibility=hide?'hidden':''}if(m.c!==c){m.c=c;m.e.classList.toggle('on',c)}if(hide)return;if(m.o!==o){m.o=o;m.m.setOffset([0,o])}K.push([q.p.x,y,w])})}
/* metro trong 3D: tuyen nao dang bat trong Khu vuc thi dung ga 3D cua tuyen do; bat tat tuyen khong lam ban do thu nho lai */
var GA=[],lon={},lk='',BL=null,qk=false,M3=null,TX=['mt-t','mt-t2','mt-t2e','mt-t6'];
function vz(i){return map.getLayer(i)&&map.getLayoutProperty(i,'visibility')!=='none'}
function mesh(){if(M3||!map.getSource('mt')||!window.dnp3dm||!window.__bdgGa)return;var d=map.getSource('mt').serialize().data;if(!d||!d.features)return;M3=dnp3dm(D.o,d,window.__bdgGa());M3.ga.forEach(function(s){var m=s.n.replace(/^Ga /,'');GA.push({i:s.i,l:s.l,n:m,c:s.c,p:s.ll,h:s.h,b:s.b,s:s.s})});api.metro(M3)}

var GN=[],NN='',m3=0;
function gan(){GN=[];NN='';var l=cur,g=on&&l&&window.__bdgGa&&window.__bdgGa(),t={};if(g&&g[0]&&!l.l){var p=l.p||ll(l.c),A=[];[[0,1,'Tuyến 1, đang chạy'],[1,2,'Tuyến 2, đang xây'],[2,2,'Tuyến 2, đang xây'],[3,6,'Tuyến 6, chuẩn bị xây']].forEach(function(a){((g[a[0]]||[])[0]||[]).forEach(function(s){A.push({g:1,i:'gn-'+A.length,n:s[0].replace(/^Ga /,''),l:a[1],s:a[2],p:[s[1],s[2]],h:4,d:xa({p:p},{lng:s[1],lat:s[2]})})})});A.sort(function(a,b){return a.d-b.d});
if(A[0]&&A[0].d<5000){GN=A.filter(function(s,i){return !i||s.d<2500}).slice(0,6);GN.forEach(function(s){t[s.l]=1});var d=A[0].d;NN=A[0].n+' ('+A[0].s.charAt(0).toLowerCase()+A[0].s.slice(1)+'), khoảng '+(d<975?Math.max(50,Math.round(d/50)*50)+' m':(Math.round(d/100)/10).toString().replace('.',',')+' km')+' đường thẳng'}}
var k=Object.keys(t).map(Number);if(k.length&&map.getSource('mt')&&!map.getLayer('d3mt'))map.addLayer({id:'d3mt',type:'line',source:'mt',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['match',['get','t'],1,'#08766e',2,'#325fb0','#c2571a'],'line-width':['interpolate',['linear'],['zoom'],11,2.5,17,7],'line-opacity':.9}},map.getLayer('dnp3d')?'dnp3d':undefined);
if(map.getLayer('d3mt')){k=k.filter(function(n){return !lon[n]});if(k.length)map.setFilter('d3mt',['in',['get','t'],['literal',k]]);lay('d3mt',on&&k.length>0)}}
function mt3(v,s){m3=v;if(!lines()&&v)mesh();gan();labels();show();if(!v)return;var p=s?s.p:cur?cur.p||ll(cur.c):[map.getCenter().lng,map.getCenter().lat],b=null,d=9;GA.forEach(function(l){if(s&&l.l!==s.l)return;var e=Math.hypot(l.p[0]-p[0],l.p[1]-p[1]);if(e<d){d=e;b=l}});if(b)go(b)}
/* chi ve cum Bcons khi dang xem gan do; du an o khu khac tu tai mo hinh rieng cua no khi duoc chon */
function khuat(){if(!on||!map.getLayer('dnp3d')||!BL)return;var c=map.getCenter();lay('dnp3d',!!Object.keys(lon).length||BL.some(function(l){return xa(l,c)<6000}));lay('dnp3dl',xa({c:[146,1500]},c)<6000)}
function lines(){if(!on||!api)return;var a={};[1,2,6].forEach(function(n){if(vz('mt-l'+n)||m3)a[n]=1});var k=Object.keys(a).join();TX.forEach(function(i){if(map.getLayer(i)&&map.getPaintProperty(i,'text-opacity')!==0)map.setPaintProperty(i,'text-opacity',0)});if(k===lk)return false;lk=k;lon=a;if(k)mesh();api.lines(a);return true}
/* quy hoach dang hien mau thi quanh ga co them khoi tang cao toi da */
function qhv(){return vz('qh-r')===true}
/* nha quanh ga (ngoai khu Bcons) va khoi quy hoach theo tang cao toi da */
var cf=0;function lay(i,v){if(map.getLayer(i)&&vz(i)!==v)map.setLayoutProperty(i,'visibility',v?'visible':'none')}
function around(){var st=on&&cur&&cur.l?cur:null,cp=on&&cur&&cur.i==='cpark',d=dark(),bl=map.getLayer('building');
if((st||cp)&&bl&&!map.getLayer('d3b'))map.addLayer({id:'d3b',type:'fill-extrusion',source:bl.source,'source-layer':'building',minzoom:14.5,paint:{'fill-extrusion-height':['coalesce',['get','render_height'],5],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-vertical-gradient':true}},'dnp3d');
if(map.getLayer('d3b')){lay('d3b',!!(st||cp));if(cp&&!cf){cf=1;map.setFilter('d3b',['>',['distance',{type:'Polygon',coordinates:[D.cp.site.concat([D.cp.site[0]]).map(ll)]}],1])}else if(!cp&&cf){cf=0;map.setFilter('d3b',null)}map.setPaintProperty('d3b','fill-extrusion-color',d?'#4A505C':'#D3D1CB')}
if(st&&qhv()&&!map.getSource('d3op')){map.addSource('d3op',{type:'vector',tiles:[location.origin+'/qpk/{z}/{x}/{y}.pbf'],minzoom:14,maxzoom:15,bounds:[106.33,10.35,107.03,11.17]});var t=['to-string',['get','TangCaoXayDung']],k=['get','KyHieuLoaiDat'];
map.addLayer({id:'d3qh',type:'fill-extrusion',source:'d3op','source-layer':'qh_phankhu',minzoom:14,paint:{'fill-extrusion-height':['*',3.4,['to-number',['case',['in','-',t],['slice',t,['+',['index-of','-',t],1]],t],0]],'fill-extrusion-color':['match',k,['ONT','OLK','ODC','OCT','KDC','NCD','DAN'],'#EFC15A',['TMD','HCD','DVO','OTT','HH'],'#EE7B5C',['DGD','DYT','DKH','DVH','TSC','DTT'],'#7BA4F0','#B4BAC4'],'fill-extrusion-opacity':.36}})}
if(map.getLayer('d3qh')){lay('d3qh',!!st&&qhv());if(st)map.setFilter('d3qh',['all',['has','TangCaoXayDung'],['!',['in',['slice',['to-string',['get','KyHieuLoaiDat']],0,2],['literal',['DC','CX','DG']]]],['<',['distance',{type:'Point',coordinates:st.p}],800]])}}
var kt=0,ck=0;sec.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#kvp')&&sec.querySelector('#kvp .kvp-sw [data-m=m][aria-pressed=true]'))ck=Date.now()},true);
map.on('styledata',function(){if(!on||!api||kt)return;kt=setTimeout(function(){kt=0;if(!on)return;var od=map.getLayersOrder(),tp=od[od.length-1];if(!/^d(np3d|3)/.test(tp)&&/^kga?-/.test(tp)&&map.getLayer('dnp3d')){map.moveLayer('dnp3d');if(map.getLayer('d3qh'))map.moveLayer('d3qh')}/* chu ten o pho tai xong muon hon thi an tiep, khoi lan giua cac toa nha */['opho-lb','opho-ln','hem-ten'].forEach(function(i){if(vz(i)&&!(sec.__opd&&i!=='hem-ten')){if(an.indexOf(i)<0)an.push(i);map.setLayoutProperty(i,'visibility','none')}});var o=lon;if(lines()){khuat();gan();labels();if(Date.now()-ck<3000){var n=[1,2,6].filter(function(i){return lon[i]&&!o[i]})[0];if(n)tip(n)}}if(qhv()!==qk){qk=qhv();around();show()}},120)});
map.on('moveend',function(){if(!on||!D)return;khuat();labels()});
/* dang xem 3D: khung nhin nao tu dong doi thi van giu do nghieng; bat tat tuyen metro thi dung yen */
/* dang bat Do toi ga Metro ma cham vao mo hinh: van do, nhung dung yen tai cho de con xem va xoay; bam nut duoi thi moi lui ra xem duong do */
var pt=0,gx=null;map.getCanvasContainer().addEventListener('pointerdown',function(){pt=Date.now();gx=null;if(hint&&hint.getAttribute('data-g'))tip(0)},true);
function doga(){var x=ch.querySelectorAll('button');for(var i=0;i<x.length;i++)if(x[i].textContent.indexOf('Đo tới ga')===0||x[i].textContent.trim().indexOf('Đo tới ga')===0)return x[i].getAttribute('aria-pressed')==='true';return false}
function kq(b,o){gx=[b,o];var n=0;function xem(){if(!on||!gx||gx[0]!==b)return;var l=null;[].forEach.call(sec.querySelectorAll('.maplibregl-marker:not(.d3l)'),function(m){var s=m.textContent.trim(),g=s.search(/[0-9,.]+ ?k?m([^a-z]|$)/);if(s.indexOf('Ga ')===0&&g>3)l=[s.slice(0,g).trim(),s.slice(g).split('·')[0].trim()]});if(!hint)hint=nut();if(!l&&n++<12){setTimeout(xem,250);if(n<4)return}hint.textContent=l?l[0]+' cách '+l[1]+'. Xem đường đo':'Xem đường đo tới ga';hint.setAttribute('data-g','1');hint.hidden=false;hint.onclick=function(){tip(0);var g=gx;gx=null;pt=0;if(g)map.fitBounds(g[0],g[1])}}setTimeout(xem,300)}
var fb=map.fitBounds;map.fitBounds=function(b,o,x){if(!on)return fb.apply(map,arguments);if(Date.now()-ck<1500)return map;if(Date.now()-pt<3000&&map.getZoom()>14.6&&doga()){kq(b,o);return map}o=Object.assign({},o);var c=null,p=o.padding||0,q=map.getPadding();if(typeof p==='number')p={top:p,bottom:p,left:p,right:p};var r={};['top','bottom','left','right'].forEach(function(k){r[k]=Math.max(0,(p[k]||0)-(q[k]||0))});try{c=map.cameraForBounds(b,{padding:r,maxZoom:o.maxZoom||18,bearing:map.getBearing(),pitch:map.getPitch()})}catch(e){}if(!c)return map;return map.easeTo({center:c.center,zoom:c.zoom,pitch:map.getPitch(),bearing:map.getBearing(),duration:o.duration===undefined?700:o.duration},x)};

var NH={r:1,m:0,l:0,e:0,n:0,t:0,x:window.innerWidth>700?3:0,k:0,q:[],mv:0,e0:0,e1:0},P0=null,VK=null;sec.__nh=NH;try{(function(){var m=window.__bdgMap,P=Object.getPrototypeOf(m.transform.getCoveringTilesDetailsProvider()),g=P.allowVariableZoom;if(typeof g==='function'&&!P.__dnp){P.__dnp=1;var fn=function(z,d2,dz,dc,fov){return Math.min(Math.round(z),z+Math.log2(dc/Math.hypot(d2,dz)/Math.max(.5,Math.cos(fov*Math.PI/360))))};P.allowVariableZoom=function(t,o){return!!(o&&o.calculateTileZoom===fn&&t.pitch>25)||g.call(this,t,o)};var ap=function(){try{var s=m.getSource('qh');if(s&&s.calculateTileZoom!==fn)s.calculateTileZoom=fn}catch(e){}};ap();m.on('sourcedata',ap)}})()}catch(e){}try{(function(){var m=window.__bdgMap,D=Object.getOwnPropertyDescriptor(Element.prototype,'clientWidth'),E=Object.getOwnPropertyDescriptor(Element.prototype,'clientHeight');if(!D||!E||!D.get||!E.get||sec.__cw)return;sec.__cw=1;var w=0,h=0,ok=0,mv=0,xoa=function(){ok=0},doc=function(){w=D.get.call(sec);h=E.get.call(sec);ok=1;requestAnimationFrame(xoa)};Object.defineProperty(sec,'clientWidth',{configurable:true,get:function(){if(performance.now()-mv>300)return D.get.call(sec);if(!ok)doc();return w}});Object.defineProperty(sec,'clientHeight',{configurable:true,get:function(){if(performance.now()-mv>300)return E.get.call(sec);if(!ok)doc();return h}});m.on('move',function(){mv=performance.now()});window.addEventListener('resize',function(){ok=0;mv=0})})()}catch(e){}try{(function(){if(sec.__dem)return;sec.__dem=1;var m=window.__bdgMap,K='koh_d3_dem',nb=null,cu=null,QQ=String.fromCharCode(34),SV=('<svg viewBox=~0 0 24 24~ fill=~none~ stroke=~currentColor~ stroke-width=~2~ stroke-linecap=~round~ stroke-linejoin=~round~ aria-hidden=~true~>').split('~').join(QQ),MT=SV+('<path d=~M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.6 6.6 0 0 0 9.7 9.7z~/></svg>').split('~').join(QQ),MS=SV+('<circle cx=~12~ cy=~12~ r=~4~/><path d=~M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4~/></svg>').split('~').join(QQ),lay=function(){try{return localStorage.getItem(K)==='1'}catch(e){return false}},sp=function(l,k,v){if(m.getLayer(l)&&m.getPaintProperty(l,k)!==v)m.setPaintProperty(l,k,v)},dat=function(){var d=sec.classList.contains('d3dem');try{if(sec.__qhnen&&(d||sec.classList.contains('dk')&&sec.classList.contains('d3')))sec.__qhnen();sp('qh-bg','fill-color',d?'#15181e':sec.classList.contains('d3')?'#D8D4CC':'#E9E5DC');if(m.getLayer('qh-bg')){var v=d||(sec.classList.contains('dk')&&(sec.classList.contains('qhon')||sec.classList.contains('d3')))?'visible':'none';if((m.getLayoutProperty('qh-bg','visibility')||'visible')!==v)m.setLayoutProperty('qh-bg','visibility',v)}sp('qh-r','raster-brightness-max',d?.42:1);sp('qh-r','raster-saturation',d?-.3:0)}catch(e){}},ui=function(){if(!nb)return;var d=sec.classList.contains('d3dem');nb.innerHTML=d?MS:MT;nb.setAttribute('aria-label',d?'Xem ban ngày':'Xem ban đêm');nb.title=d?'Ban ngày':'Ban đêm'},vao=function(){if(!sec.classList.contains('d3'))return;nb=sec.querySelector('.bdg-nenx');if(nb&&!cu)cu=[nb.innerHTML,nb.getAttribute('aria-label'),nb.title];sec.classList.toggle('d3dem',lay());ui();dat()},ra=function(){if(!cu&&!sec.classList.contains('d3dem'))return;sec.classList.remove('d3dem');dat();if(nb&&cu){nb.innerHTML=cu[0];nb.setAttribute('aria-label',cu[1]);nb.title=cu[2]}cu=null};sec.addEventListener('click',function(e){if(!sec.classList.contains('d3')||!e.target.closest||!e.target.closest('.bdg-nenx'))return;e.stopPropagation();e.preventDefault();var d=!sec.classList.contains('d3dem');try{localStorage.setItem(K,d?'1':'0')}catch(x){}sec.classList.toggle('d3dem',d);ui();dat()},true);var g0=null,nenDat=function(){try{var w=sec.classList.contains('d3')&&sec.classList.contains('dk')&&!sec.classList.contains('d3dem'),id=(m.getLayersOrder()||[]).filter(function(k){return m.getLayer(k).type==='background'})[0];if(!id||w===!!g0)return;if(w){g0=[id,m.getPaintProperty(id,'background-color')];m.setPaintProperty(id,'background-color','#D8D4CC');sp('qh-bg','fill-color','#D8D4CC')}else{m.setPaintProperty(g0[0],'background-color',g0[1]);g0=null;if(!sec.classList.contains('d3dem'))sp('qh-bg','fill-color','#E9E5DC')}}catch(e){g0=null}};new MutationObserver(function(){setTimeout(nenDat,0)}).observe(sec,{attributes:true,attributeFilter:['class']});m.on('style.load',function(){g0=null;nenDat()});nenDat();setTimeout(function(){HK.push(function(o){if(o)setTimeout(vao,0);else ra()})},0);new MutationObserver(function(){if(sec.classList.contains('d3dem')||sec.classList.contains('dk')&&sec.classList.contains('d3'))setTimeout(dat,0)}).observe(sec,{attributes:true,attributeFilter:['class']})})()}catch(e){}
function nhe(){if(P0)return;P0=map.painter;if(!P0||!P0.render||!P0.resize||!map._resizeCanvas)return;var cv=map.getCanvas();['Width','Height'].forEach(function(k){try{Object.defineProperty(cv,'client'+k,{configurable:true,get:function(){return Math.round(map.transform[k.toLowerCase()])}})}catch(e){}});
if(cv.width*cv.height>2e6)NH.r=.8;var g=P0.render;P0.render=function(){var t=performance.now(),d=t-NH.l,full=map.getPixelRatio(),w=full;if(on&&NH.m){NH.l=t;if(d<700&&++NH.n>2){NH.e=NH.e?NH.e*.7+d*.3:d;if(NH.n%4===0){var min=map.transform.width>700?Math.max(.38,.68/full):Math.max(.6,.8/full);if(NH.e>30&&NH.r>min)NH.r=Math.max(min,NH.r*(NH.e>55?.68:.84));else if(NH.e<19&&NH.r<1&&NH.n>40){NH.r=Math.min(1,NH.r*1.1);NH.n=3}NH.e=0}}w=full*NH.r;if(map.transform.width>700){var cap=Math.sqrt(1450000/Math.max(1,map.transform.width*map.transform.height));w=Math.min(w,Math.max(.68,cap))}if(!NH.x){w=full;if(NH.mv>1&&d<700&&++NH.k>3){NH.q.push(d);if(NH.q.length>=9){NH.q.sort(function(a,b){return a-b});NH.e0=NH.q[4];NH.q=[];NH.k=0;NH.x=1}}}else if(NH.x===1){w=Math.min(w,full*.68);if(d<700&&++NH.k>3){NH.q.push(d);if(NH.q.length>=9){NH.q.sort(function(a,b){return a-b});NH.e1=NH.q[4];NH.x=NH.e1<NH.e0*.8?2:3}}}}w=full;
if(Math.abs(P0.pixelRatio-w)>.01){var W=map.transform.width,H=map.transform.height;map._resizeCanvas(W,H,w);P0.resize(W,H,w)}VK=null;return g.apply(P0,arguments)}}
map.on('movestart',function(){clearTimeout(NH.t);if(!NH.m){NH.m=1;NH.mv++;NH.n=0;NH.e=0;NH.l=performance.now()}});
map.on('moveend',function(){clearTimeout(NH.t);NH.t=setTimeout(function(){if(map.isMoving())return;NH.m=0;if(P0&&P0.pixelRatio<map.getPixelRatio()-.01)map.triggerRepaint()},220)});
/* khung nhin tren mat dat (met tu D.o) so voi vong tron quanh du an */
function met(p){return[(p.lng-D.o[0])*109320,(D.o[1]-p.lat)*110575]}
function ngoai(l,R){if(!VK){var W=map.transform.width,H=map.transform.height;VK=[[0,0],[W,0],[W,H],[0,H]].map(function(q){return met(map.unproject(q))})}var c=l.p?met({lng:l.p[0],lat:l.p[1]}):l.c,i,a,b,dx,dy,n,s=0;for(i=0;i<4;i++){a=VK[i];b=VK[(i+1)%4];s+=a[0]*b[1]-b[0]*a[1]}s=s<0?-1:1;for(i=0;i<4;i++){a=VK[i];b=VK[(i+1)%4];dx=b[0]-a[0];dy=b[1]-a[1];n=Math.hypot(dx,dy)||1;if(((c[1]-a[1])*dx-(c[0]-a[0])*dy)/n*s<-R)return true}return false}
var adl=map.addLayer;map.addLayer=function(l){if(l&&l.type==='custom'&&/^dnp(ngx|cpd-|hoe|gsl)/.test(l.id||'')&&!l.__c){l.__c=1;var r=l.render,k=l.id.replace(/^dnp(cpd-)?/,''),n=0,L=null;l.render=function(){if(on&&D&&n>20){L=L||D.labels.filter(function(x){return x.i===k})[0];if(L&&L!==cur&&ngoai(L,520))return}n++;return r.apply(this,arguments)}}return adl.apply(map,arguments)};
var raf=0;function mv(){if(on&&!raf)raf=requestAnimationFrame(function(){raf=0;place()})}
map.on('move',mv);
function tilt(v){var h=map.dragRotate,t=map.touchZoomRotate,p=map.touchPitch;if(!xo)xoay();xo.hidden=!v;if(v){h._pitchWithRotate=true;h.enable();t.enableRotation();if(p)p.enable()}else{h.disable();if(p)p.disable()}}
/* hai nut xoay mo hinh cho nguoi dung chuot va ban di chuot: cham la xoay 30 do, giu la xoay lien tuc */
var xo=null;function xoay(){xo=document.createElement('div');xo.className='d3x';[[1,'Xoay trái','M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5'],[-1,'Xoay phải','M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5']].forEach(function(a){var e=btn('','xo',a[1],'<svg viewBox=~0 0 24 24~ width=~20~ height=~20~ fill=~none~ stroke=~currentColor~ stroke-width=~1.9~ stroke-linecap=~round~ stroke-linejoin=~round~ aria-hidden=~true~><path d=~'.split('~').join(String.fromCharCode(34))+a[2]+String.fromCharCode(34)+'/></svg>'),r=0,t0=0,l=0,h=false;e.title=a[1];
function qu(t){if(!r)return;if(t-t0>260){h=true;map.jumpTo({bearing:map.getBearing()+a[0]*Math.min(50,t-l)*.05})}l=t;r=requestAnimationFrame(qu)}function th(){if(r)cancelAnimationFrame(r);r=0}
e.addEventListener('pointerdown',function(){map.stop();h=false;t0=l=performance.now();r=requestAnimationFrame(qu)});['pointerup','pointerleave','pointercancel'].forEach(function(k){e.addEventListener(k,th)});
e.onclick=function(){if(h){h=false;return}map.easeTo({bearing:map.getBearing()+a[0]*30,duration:450})};xo.appendChild(e)});if(window.__vong)try{xo.appendChild(window.__vong.nut({tam:function(){return cur?(cur.p||ll(cur.c)):null},truoc:null,sau:null}))}catch(e){}sec.appendChild(xo)}
function sel(){return sec.querySelector('.bdg-dk button[aria-selected=true]')}
function gon(){var d=sel();if(d){if(!bk||!document.contains(bk))bk=d;d.click()}}
/* khung mat bang ben phai: thay cho noi dung tab dang mo, dong lai thi tab cu hien lai; nguoi xem bam tab khac thi nhuong cho */
var KP=null,PN=null,bk=null;
function kx(){if(!KP||!KP.is())return;KP.close();map.easeTo({padding:pads(),duration:400})}
function pads(){var ph=sec.clientWidth<701,op=!shut(),k=KP&&KP.is();return{top:ph?(k?96:130):80,bottom:ph?(k?Math.round(sec.clientHeight*.52)+56:120):40,left:op&&!(ph&&k)?(ph?204:300):0,right:k&&!ph?440:0}}
function mark(l,z,v){PN=l;labels();if(l&&z)map.easeTo({center:ll(v?v.c:l.c),zoom:z-(sec.clientWidth<701?1.1:0),pitch:v?52:map.getPitch(),bearing:v?v.b:map.getBearing(),duration:900,padding:Object.assign(pads(),v&&sec.clientWidth<701?{top:190}:{})})}
var dt=0;sec.addEventListener('click',function(e){if(!KP||!KP.is()||!e.isTrusted||!e.target.closest||!e.target.closest('.bdg-dk'))return;dt=Date.now();setTimeout(function(){if(sel()&&KP.is()){bk=null;KP.close();map.easeTo({padding:pads(),duration:400})}},30)},true);
new MutationObserver(function(){sec.classList.toggle('d3tb',!!sel());if(KP&&KP.is()&&Date.now()-dt>600&&sel())gon()}).observe(sec,{attributes:true,attributeFilter:['data-dk']});
function go(l,q){cur=l;PN=null;gan();try{sec.dispatchEvent(new CustomEvent('d3muc',{detail:l.l?null:{i:l.i,n:l.n,c:l.c,kv:l.kv,nh:l.nh}}))}catch(e){}if(l.go){kx();around();show();labels();l.go(l);return}if(KP){if(l.l||q)kx();else KP.open(l)}var ph=sec.clientWidth<701,mc=map.getCenter(),q=l.p||ll(l.c),far=Math.hypot(q[0]-mc.lng,q[1]-mc.lat)>.05;around();map[far?'jumpTo':'easeTo']({center:l.p||ll(l.i==='uni'?[ph?-98:-70,165]:l.c),zoom:(l.i==='uni'?17.3:l.l?(qhv()?15.7:16.5):l.i==='cpark'?16.9:16.6)-(ph?l.i==='uni'||l.l?.7:1.05:0),pitch:l.l?58:55,bearing:l.l?l.b+38:l.i==='uni'?-15:l.i==='center'?25:-20,duration:1600,padding:Object.assign(pads(),ph&&l.i!=='uni'&&!l.l?{top:190}:{})});show()}
/* thanh doc ben trai: chi co danh sach du an; an di con mot nut nho, bam lai thi hien */
var pin=null,LP='koh_bdg_3dp',sh=null;
function shut(){if(sh===null){try{sh=localStorage.getItem(LP)==='0'}catch(e){sh=false}}return sh}
function fold(v){sh=v;try{localStorage.setItem(LP,v?'0':'1')}catch(e){}var a=document.activeElement;show();if(a&&(card.contains(a)||a===pin))(v?pin:card.querySelector('[data-x=an]')).focus()}
function btn(c,x,l,t){var b=document.createElement('button');b.type='button';b.className=c;b.setAttribute('data-x',x);b.setAttribute('aria-label',l);b.innerHTML=t;return b}
var AR='<svg viewBox=~0 0 24 24~ width=~18~ height=~18~ fill=~none~ stroke=~currentColor~ stroke-width=~2~ stroke-linecap=~round~ stroke-linejoin=~round~ aria-hidden=~true~><path d=~M15 5l-7 7 7 7~/></svg>'.split('~').join(String.fromCharCode(34));

var U='Dĩ An · Đông Hòa',DA=U,TD='Thủ Đức',TT='Thủ Thiêm',KU=[U,TD,TT,'Quận 10','Nhà Bè','Cần Giờ','Biên Hòa'],
KV={uni:U,center:U,aria:U,plaza:U,diamond:U,city:U,emerald:U,topaz:U,bee:U,champaca:U,eden:U,ngx:U,gsl:DA,greenview:DA,garden:DA,polygon:DA,polaris:DA,sala:DA,stellars:TD,golfpark:TD,thaonguyen:TD,hoe:TD,empire:TT,metropole:TT,theriver:TT,zeit:TT,lotte:TT,r1r5:TT,qcnb:'Nhà Bè',cg:'Cần Giờ',cpark:'Biên Hòa',vkh:'Quận 10'},
HT={anphu:'Ga và nút giao An Phú',tanvan:'Ga và nút giao Tân Vạn',ldh:'Làng Đại học Quốc gia TP.HCM'},
TN={cg:'Vinhomes Green Paradise Cần Giờ',qcnb:'Khu dân cư Bắc Phước Kiển',empire:'Empire City Thủ Thiêm',metropole:'The Metropole Thủ Thiêm',zeit:'Zeit River Thủ Thiêm',lotte:'Lotte Eco Smart City Thủ Thiêm',r1r5:'Khu đất R1 đến R5 Thủ Thiêm'};
function xepmuc(l){if(l.nh||l.kv||KV[l.i]||HT[l.i]){l.nh=l.nh||(HT[l.i]?'ht':'da');l.kv=l.kv||KV[l.i]}else{l.nh='da'}l.n=TN[l.i]||HT[l.i]||l.n;
if(l.nh==='da'&&!l.kv){var b=null,d=2500,p=ll(l.c);D.labels.forEach(function(k){if(k===l||!k.kv)return;var e=xa(k,{lng:p[0],lat:p[1]});if(e<d){d=e;b=k.kv}});l.kv=b||'Khu khác'}}
function muc(l){var c=document.createElement('button');c.type='button';c.setAttribute('data-i',l.i);var a=document.createElement('b'),d=document.createElement('span');a.textContent=l.n;d.textContent=l.s;c.appendChild(a);c.appendChild(d);return c}
var tb='da',mo=U,ox='';
function ds(){var r=card.querySelector('.d3ls');r.textContent='';[].forEach.call(card.querySelectorAll('.d3tt button'),function(b){b.setAttribute('aria-selected',b.getAttribute('data-x')===tb?'true':'false')});
if(tb==='ht'){D.labels.forEach(function(l){if(l.nh==='ht')r.appendChild(muc(l))});var m=muc({i:'',n:'Metro 3D',s:'Tuyến 1, 2, 6 và các nhà ga'});m.removeAttribute('data-i');m.setAttribute('data-x','mt3');r.appendChild(m);return}
var k=KU.slice();D.labels.forEach(function(l){if(l.nh==='da'&&k.indexOf(l.kv)<0)k.push(l.kv)});k.forEach(function(v){var L=D.labels.filter(function(l){return l.nh==='da'&&l.kv===v});if(!L.length)return;var h=btn('d3k0','kv',v,'<span></span>'+AR);h.firstChild.textContent=v;h.setAttribute('data-v',v);h.setAttribute('aria-expanded',v===mo?'true':'false');h.removeAttribute('aria-label');r.appendChild(h);if(v===mo)L.forEach(function(l){r.appendChild(muc(l))})})}
function build(){card=document.createElement('section');card.className='d3c';card.setAttribute('aria-label','Danh sách dự án 3D');var h=document.createElement('div');h.className='d3h';var n=document.createElement('b');n.textContent='Dự án 3D';h.appendChild(n);h.appendChild(btn('d3a','an','Thu gọn danh sách 3D',AR));card.appendChild(h);
var w=document.createElement('div');w.className='d3tt';w.setAttribute('role','tablist');[['da','Dự án'],['ht','Hạ tầng']].forEach(function(a){var t=btn('',a[0],a[1],a[1]);t.setAttribute('role','tab');w.appendChild(t)});card.appendChild(w);var r=document.createElement('div');r.className='d3ls';card.appendChild(r);var p=document.createElement('p');card.appendChild(p);sec.appendChild(card);ds();
pin=btn('d3p','mo','Hiện thanh dự án',ic+'<span>Dự án</span>');sec.appendChild(pin);pin.onclick=function(){fold(false)};
card.onclick=function(e){var t=e.target.closest&&e.target.closest('[data-i],[data-x]');if(!t)return;var x=t.getAttribute('data-x');if(x==='tat')off(true);else if(x==='da'||x==='ht'){tb=x;ds();show(1)}else if(x==='kv'){var v=t.getAttribute('data-v');mo=mo===v?'':v;ds();show(1);var h=card.querySelector('[data-v=~'.replace('~',String.fromCharCode(34))+v+String.fromCharCode(34)+']');if(h){h.focus({preventScroll:true});var w=h.parentNode,y=h.offsetTop;if(y<w.scrollTop||y>w.scrollTop+w.clientHeight-120)w.scrollTop=y}}else if(x==='mt3')mt3(m3?0:1);else if(x)fold(true);else{var l=D.labels.filter(function(k){return k.i===t.getAttribute('data-i')})[0];if(l)go(l)}}}
function show(q){if(!card)build();/* doi du an thi mo dung nhom va khu vuc cua no */var cx=cur&&!cur.l?cur.i:'';if(!q&&cx&&cx!==ox){tb=cur.nh;if(cur.kv)mo=cur.kv;ds()}ox=cx;var mb=card.querySelector('[data-x=mt3]');if(mb)mb.setAttribute('aria-pressed',m3?'true':'false');sec.classList.toggle('d3f',on&&shut());card.hidden=!on||shut();pin.hidden=!on||!shut();if(!on)return;[].forEach.call(card.querySelectorAll('[data-i]'),function(c){var v=!!cur&&c.getAttribute('data-i')===cur.i;if(v&&c.getAttribute('aria-pressed')!=='true'&&!card.hidden){var r=c.parentNode;setTimeout(function(){/* ten khu vuc dinh tren dau danh sach thi tru phan do */var hd=r.querySelector('.d3k0'),dau=hd&&getComputedStyle(hd).position==='sticky'?hd.offsetHeight:0;if(c.offsetTop<r.scrollTop+dau-2||c.offsetTop+c.offsetHeight>r.scrollTop+r.clientHeight-18)r.scrollTop=c.offsetTop-dau},0)}c.setAttribute('aria-pressed',v?'true':'false')});
var p=card.querySelector('p');p.textContent='';p.hidden=!(cur&&cur.u);var nq=card.querySelector('.d3nq');if(!nq){nq=document.createElement('p');nq.className='d3nq';card.appendChild(nq)}nq.textContent=(cur&&cur.l&&vz('d3qh')?'Khối mờ là tầng cao tối đa theo quy hoạch, không phải nhà sẽ xây. ':'')+(cur&&cur.i==='cpark'?'Dựng theo mặt bằng tổng thể. Màu mặt ngoài, cây và chiều cao tầng là ước lượng.':'Hình mô phỏng, gần đúng.')+' © OpenStreetMap. Mô hình xe: Bandit.545, phamgamer36, ndnosleep, Diego G., Daniel Zhabotinsky, PolyLabs, Willy Decarpentrie, businessyuen (CC BY 4.0).';if(cur&&cur.u){var a=document.createElement('a');a.href=cur.u;a.textContent='Xem dự án';p.appendChild(a)}}
/* vua bat mot tuyen metro ma ga con o xa: moi bay toi, khong tu di chuyen */
var hint=null,ht=0;function nut(){var h=document.createElement('button');h.type='button';h.className='d3t';sec.appendChild(h);return h}
function tip(n){if(!hint)hint=nut();clearTimeout(ht);hint.removeAttribute('data-g');if(!n){hint.hidden=true;return}var c=map.getCenter(),b=null,d=9;GA.forEach(function(l){if(l.l!==n)return;var e=Math.hypot(l.p[0]-c.lng,l.p[1]-c.lat);if(e<d){d=e;b=l}});if(!b||d<.01){hint.hidden=true;return}hint.textContent='Bay tới metro tuyến '+n;hint.hidden=false;hint.onclick=function(){tip(0);go(b)};ht=setTimeout(function(){tip(0)},8000)}
/* cho lop khac dung chung (nha pho 3D) */
var HK=[];function tell(){HK.forEach(function(f){try{f(on,dark())}catch(e){}})}/* lop khac them muc vao thanh Du an 3D: add({i,n,s,c:[dong,nam] met tu D.o,h:chieu cao nhan,go:ham bay toi,u}) */
var TH=[];function nap(initial){if(!D)return;while(TH.length){var l=TH.shift();if(D.labels.some(function(k){return k.i===l.i}))continue;/* Can Gio: lop goc ghi toa do tam, dat lai dung cho */if(l.i==='cg')l.c=[(106.9381-D.o[0])*111319.49*Math.cos(D.o[1]*Math.PI/180),(D.o[1]-10.3829)*110575];xepmuc(l);D.labels.push(l);var them=1}if(them&&card)ds();if(initial)return;if(on){labels();show(1)}}
window.__bdg3d={nho:function(){return !!(window.matchMedia&&matchMedia('(max-width:700px),(pointer:coarse)').matches)},xa:function(a,b){return this.nho()?Math.min(a,b):a},roi:function(){if(!on)return;try{sec.dispatchEvent(new CustomEvent('d3muc',{detail:null}))}catch(e){}if(KP&&KP.is())KP.close();cur=null;PN=null;if(sec.clientWidth<701)sh=true;around();show(1)},f:B+'bcons-v22a-tiq.bin',add:function(l){TH.push(l);nap()},go:function(i){start(false);var ticket=turn3;ready3.then(function(){setTimeout(function(){if(!on||ticket!==turn3)return;var l=D&&D.labels.filter(function(k){return k.i===i})[0];if(l)go(l)},60)}).catch(function(){})},o:function(){return D&&D.o},cur:function(){return cur&&cur.i},kp:function(v){if(v===undefined)return KP?KP.get():null;if(KP)KP.put(v)},moqh:moqh,giu:function(k){UT[k]=1},muc:function(){return cur&&!cur.l?{i:cur.i,n:cur.n,c:cur.c,kv:cur.kv,nh:cur.nh}:null},on:function(){return on},start:function(){start(false)},off:function(){off(true)},thu:function(){sh=true;if(on)show()},quen:function(){sh=null},dark:dark,hook:HK};

var turn3=0,ready3;function start(fly){if(on)return;var turn=++turn3;on=true;nho(gon);sec.classList.add('d3h0');b.setAttribute('aria-pressed','true');b.classList.add('ld');var painted=new Promise(function(ok){if(document.hidden)return ok();requestAnimationFrame(function(){setTimeout(ok,0)})});ready3=Promise.all([load(),painted]).then(function(){if(turn!==turn3)return;b.classList.remove('ld');if(!on)return;if(!api){api=window.dnp3d(map,bin,{dark:pd=dark()});D=api.D;bin=null;BL=D.labels.slice();BL.forEach(xepmuc);KP=dnp3dp({sec:sec,base:B,close:kx,mark:mark});nap(true)}else api.add();nhe();gonlop();flat(true);paint();tilt(true);sec.classList.add('d3');if(window.__bdgPop&&window.__bdgPop.remove)window.__bdgPop.remove();lines();khuat();labels();tell();if(fly){var c=map.getCenter(),best=null,d=9;D.labels.forEach(function(l){var p=ll(l.c),e=Math.hypot(p[0]-c.lng,p[1]-c.lat);if(e<d){d=e;best=l}});go(d<.006&&map.getZoom()>14?best:D.labels[0],1)}else show()}).catch(function(){if(turn!==turn3)return;b.classList.remove('ld');on=false;sec.classList.remove('d3h0');if(bk&&!sel())bk.click();bk=null;b.setAttribute('aria-pressed','false')})}
function off(u){if(!on)return;kx();sec.classList.remove('d3h0');clearInterval(EP);if(bk&&!sel()&&document.contains(bk))bk.click();bk=null;PN=null;on=false;m3=0;GN=[];lay('d3mt',false);tip(0);if(u)ss('0');around();b.setAttribute('aria-pressed','false');sec.classList.remove('d3');if(api)api.remove();TX.forEach(function(i){if(map.getLayer(i))map.setPaintProperty(i,'text-opacity',1)});lk='';lon={};flat(false);tralop();labels();var nh=window.__bdgN3&&window.__bdgN3.bat&&window.__bdgN3.bat();if(nh){if(xo)xo.hidden=true}else tilt(false);cur=null;show();tell();if(!nh)map.easeTo({pitch:0,bearing:0,padding:{top:0,bottom:0,left:0,right:0},duration:600})}
b.onclick=function(){if(on)off(true);else{ss('1');start(true)}};
['pointerenter','touchstart','focus'].forEach(function(e){b.addEventListener(e,function(){load().catch(function(){})},{once:true,passive:true})});
new MutationObserver(paint).observe(sec,{attributes:true,attributeFilter:['class']});
var q=new URLSearchParams(location.search).get('3d');if(q)try{if((performance.getEntriesByType('navigation')[0]||{}).type==='back_forward'&&sessionStorage.getItem('koh_bdg_ve'))q=null}catch(e){}if(q){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);if(!on)open3d()},200);load().catch(function(){})}
function open3d(){start(false);var ticket=turn3;ready3.then(function(){if(!on||ticket!==turn3||!D)return;var l=D.labels.filter(function(k){return k.i===q})[0]||D.labels[0];setTimeout(function(){if(on&&ticket===turn3)go(l)},60)}).catch(function(){})}

var CT=/^.(nha-pho|cho-thue|du-an|duong|mua-ban|bai|bai-viet|uoc-tinh-gia-nha|@[^?]+)([?]|$|.)/,SK='koh_bdg_ve';
function link(a){if(!a||a.origin!==location.origin||a.hasAttribute('data-xpk'))return '';var p=a.pathname;return CT.test(p)&&p!=='/koh-map'?p+a.search:''}
function giu(){try{var c=map.getCenter(),nh=window.__bdgN3&&window.__bdgN3.nha();sessionStorage.setItem(SK,JSON.stringify({t:Date.now(),c:[c.lng,c.lat],z:map.getZoom(),p:map.getPitch(),b:map.getBearing(),q:sec.classList.contains('qhon'),v:!sec.classList.contains('tiqd'),d:on?(cur&&!cur.l?cur.i:'-'):'',k:KP?KP.get():null,n:nh?nh.n:''}))}catch(e){}}
window.addEventListener('pagehide',function(){giu()});window.addEventListener('pageshow',function(e){if(e.persisted)try{sessionStorage.removeItem(SK)}catch(x){}});
function trong(f){f.addEventListener('load',function(){try{f.contentDocument.addEventListener('click',function(e){if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href]'),h=link(a);if(h&&!a.hasAttribute('data-peek')&&a.target!=='_blank'&&!a.hash){a.setAttribute('data-peek',h);a.removeAttribute('target')}},true)}catch(x){}})}
sec.addEventListener('click',function(e){if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href]'),h=link(a);if(!h)return;if(innerWidth<760){a.removeAttribute('target');return}if(!a.hasAttribute('data-peek'))a.setAttribute('data-peek',h);a.removeAttribute('target');
setTimeout(function(){var v=document.querySelector('.pkv'),f=v&&v.querySelector('iframe');if(!f||v.__b)return;v.__b=1;trong(f);try{history.pushState(Object.assign({},history.state||{},{bdct:1}),'')}catch(x){}var mo=new MutationObserver(function(){if(v.isConnected)return;mo.disconnect();window.removeEventListener('popstate',pp);try{if(history.state&&history.state.bdct)history.back()}catch(x){}});mo.observe(document.body,{childList:true});function pp(){if(!(history.state&&history.state.bdct)&&v.isConnected)v.querySelector('.pkx').click()}window.addEventListener('popstate',pp)},0)},true);
(function(){var s=null,nv=(performance.getEntriesByType('navigation')[0]||{}).type;try{s=JSON.parse(sessionStorage.getItem(SK)||'null');sessionStorage.removeItem(SK)}catch(e){}if(!s||nv!=='back_forward'||Date.now()-s.t>18e5)return;var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);
function cam(){map.jumpTo({center:s.c,zoom:s.z,pitch:s.p,bearing:s.b})}if(s.q&&!sec.classList.contains('qhon')&&qc())qc().click();
if(s.n){var k=sec.querySelector('.n3t');if(k){k.click();setTimeout(function(){[].forEach.call(sec.querySelectorAll('.n3l button'),function(b){if(b.querySelector('b').textContent===s.n)b.click()})},60)}return}
if(!s.d){setTimeout(cam,60);return}start(false);var ticket=turn3;ready3.then(function(){if(!on||ticket!==turn3)return;var l=D&&D.labels.filter(function(k){return k.i===s.d})[0];setTimeout(function(){if(!on||ticket!==turn3)return;if(s.q){moqh();if(s.v&&sec.__qhm)sec.__qhm()}if(l){go(l);if(KP)KP.put(s.k)}setTimeout(function(){map.stop();cam()},l?120:0)},60)}).catch(function(){})},200)})();
})();


(function(){
var sec=document.getElementById('bdg'),A=window.__bdg3d;if(!sec||!A||!A.go||sec.__da)return;sec.__da=1;
/* du phong khi chua doc duoc danh sach trong tep mo hinh */
var S0=[['uni','Bcons Uni Valley','152 nhà phố, 1 trệt 2 lầu 1 tum'],['center','Bcons Center City','5 tháp, cao 29 và 36 tầng'],['cpark','Bcons Central Park','5 tháp, 22 tầng, Biên Hòa'],['aria','Bcons Aria','2 block, 37 tầng'],['plaza','Bcons Plaza','2 tháp 4 block, 28 tầng'],['diamond','Bcons Green Diamond','2 block, 28 tầng'],['city','Bcons City','Green Sapphire và các tháp 27 tầng'],['emerald','Bcons Green Emerald','2 tháp, 27 tầng'],['topaz','Bcons Green Topaz','3 block, 29 tầng'],['garden','Bcons Garden','4 block, 27 tầng'],['polygon','Bcons Polygon','2 khu, 29 tầng'],['polaris','Bcons Polaris','2 block, 26 tầng'],['greenview','Bcons Green View','2 block, 25 và 24 tầng'],['bee','Bcons Bee','1 tháp, 24 tầng'],['sala','Bcons Sala','1 tháp, 29 tầng']];
/* ten goi khac cua vai muc */
var KH={ldh:'dai hoc quoc gia|dhqg|khu do thi dai hoc quoc gia',anphu:'nut giao an phu|ga an phu',tanvan:'nut giao tan van|ga ben xe suoi tien',hoe:'happy one tam binh|van xuan',city:'bcons green sapphire|sapphire'};
var L=[],M={},job=null;
function them(l){if(!l||!l.i||!l.n)return;var o=M[l.i];if(!o){o=M[l.i]={i:l.i};L.push(o)}o.n=l.n;o.s=l.s||'';o.k=l.k||KH[l.i]||'';o.tep=l.tep||o.tep;o.t=null}
S0.forEach(function(a){them({i:a[0],n:a[1],s:a[2]})});
var add=A.add;if(add)A.add=function(l){them(l);return add.apply(A,arguments)};
/* tep mo hinh mang san danh sach du an o ngay dau tep: chi doc doan dau roi ngat, khong tai ca tep */
function tai(){if(job||!A.f||!window.DecompressionStream)return;job=fetch(A.f).then(function(r){if(!r.ok)throw 0;var rd=r.body.pipeThrough(new DecompressionStream('gzip')).getReader(),td=new TextDecoder(),s='';
 function doc(){return rd.read().then(function(x){if(x.done)return;s+=td.decode(x.value,{stream:true});var a=s.indexOf('"labels":['),e=-1;if(a>=0){for(var i=a+9,d=0,q=false;i<s.length;i++){var c=s[i];if(c==='"')q=!q;else if(!q){if(c==='[')d++;else if(c===']'&&!--d){e=i+1;break}}}}
  if(e>0){JSON.parse(s.slice(a+9,e)).forEach(them);return rd.cancel()}if(s.length<4e5)return doc();return rd.cancel()})}return doc()}).catch(function(){job=null})}
/* muc nao co tren thanh ma chua biet (them bang duong khac) thi lay theo thanh */
function thanh(){[].forEach.call(sec.querySelectorAll('.d3r [data-i]'),function(b){var i=b.getAttribute('data-i');if(!M[i]){var n=b.querySelector('b'),s=b.querySelector('span');if(n)them({i:i,n:n.textContent,s:s?s.textContent:''})}})}
var CM=new RegExp('['+String.fromCharCode(768)+'-'+String.fromCharCode(879)+']','g');
function bo(s){return String(s||'').normalize('NFD').replace(CM,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase().replace(/[^a-z0-9|]+/g,' ').trim()}
/* chu doc bang giong noi hoac viet theo am */
var AM=[[/^(du an|khu do thi|khu can ho|can ho|chung cu|toa nha|toa|khu) +/,''],[/(^| )(b|bi|be|bee|bai|de|di|ti|vi|pi) ?(cons?|coons?|coin|kon|gon|com|cong)(?= |$)/,'$1bcons'],[/(^| )bcon(?= |$)/,'$1bcons'],[/(^| )(hep|hap|he|ha|hep py|hap py) ?(pi|py|bi)(?= |$)/,'$1happy'],[/(^| )(oan|quan|goan|won|wan)(?= (e|i|elite|$))/,'$1one'],[/(^| )(e|i) ?(lit|lai|lite|lits|lip)(?= |$)/,'$1elite'],[/(^| )(u|iu|du|yu) ?(ni|ny)(?= |$)/,'$1uni'],[/(^| )(va|ve|vo|van) ?(li|ly|lay|le)(?= |$)/,'$1valley'],[/(^| )(xi|si|xit|sit|ci) ?(ti|ty)(?= |$)/,'$1city'],[/(^| )(sen|xen|cen) ?(to|tro|ter|tor)(?= |$)/,'$1center'],[/(^| )(sen|xen) ?(tran|tron|tro)(?= |$)/,'$1central'],[/(^| )(pac|pak|pat|bac)$/,'$1park'],[/(^| )(gorin|gin|grin|go rin|rin)(?= |$)/,'$1green'],[/(^| )(sky|xcai|cai|s cai|kai) ?(lai|lain|lin|line)(?= |$)/,'$1skyline'],[/(^| )(pla|bla|la) ?(da|za|gia|ra)(?= |$)/,'$1plaza'],[/(^| )(gac|ga|gat) ?(den|don)(?= |$)/,'$1garden']];
function am(s){AM.forEach(function(a){s=s.replace(a[0],a[1])});return s.trim()}
function ten(o){if(o.t)return o.t;var a=[bo(o.n)];if(a[0].indexOf('bcons ')===0)a.push(a[0].slice(6));bo(o.k).split('|').forEach(function(x){x=x.trim();if(x)a.push(x)});return o.t=a}
/* so lech it nhat giua chu go va mot doan bat ky cua ten */
function lech(q,n){var p=[],j;for(j=0;j<=n.length;j++)p[j]=0;for(var i=1;i<=q.length;i++){var c=[i];for(j=1;j<=n.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(q[i-1]===n[j-1]?0:1));p=c}return Math.min.apply(null,p)}
function toan(q,k){var a=q.split(' '),b=k.split(' '),j=0;for(var i=0;i<a.length;i++){while(j<b.length&&b[j].indexOf(a[i])!==0)j++;if(j>=b.length)return false;j++}return true}
function diem(q,o){var b=0,z=q.replace(/ /g,''),ng=z.length<4;ten(o).forEach(function(k){var s=0,kz=k.replace(/ /g,'');
 if(z===kz)s=104;else if(kz.indexOf(z)===0)s=ng?70:90;else if(z.indexOf(kz)===0&&kz.length>5&&/ /.test(k))s=86;else if(z.length>2&&toan(q,k))s=ng?60:76;
 else if(z.length>4&&!/^[0-9]/.test(z)){var d=lech(z,kz),m=Math.floor(z.length/(z.length>8?4:5));if(z.length<=kz.length+m&&d<=m)s=64-d*4}
 if(s>b)b=s});
 if(!b&&z.length>4&&!/[0-9]/.test(z)&&(' '+bo(o.s)+' ').indexOf(' '+q+' ')>=0)b=56;return b}
function tim(q){q=bo(q);if(!q||/^[0-9]/.test(q)||/^(duong|hem|so) /.test(q))return [];thanh();var a=am(q),r=[];if(!a)return r;L.forEach(function(o,i){var s=Math.max(diem(q,o),a===q?0:diem(a,o)-1);if(s>0)r.push({da:o,s:s,x:i})});
 r.sort(function(a,b){return b.s-a.s||a.x-b.x});/* da co ten khop ro thi bo cac ten chi gan giong */var t=r[0]?r[0].s:0;return r.filter(function(o){return o.s>=(t>=104?76:t>=76?70:0)})}

var xong={};function san(o){if(!xong.chung){xong.chung=1;var b=sec.querySelector('.d3o');if(b)b.dispatchEvent(new Event('focus'))}(o.tep||[]).forEach(function(f){if(xong[f])return;xong[f]=1;fetch('./assets/3d/'+f).then(function(r){return r.ok?r.arrayBuffer():0}).catch(function(){xong[f]=0})})}
/* tron goi y du an voi goi y duong, muc khop hon nam tren */
function gop(q,R){var P=tim(q);if(!P.length)return R;if(P[0].s>=70&&bo(q).length>2&&(!R.length||P[0].s>R[0].s)&&!(P.length>3&&P[0].s===P[1].s))san(P[0].da);if(!R.length)return P.slice(0,20);P=P.slice(0,4);return P.concat(R.slice(0,Math.max(2,6-P.length))).sort(function(a,b){return b.s-a.s})}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function the(r,i,ch){return '<div role=option class=tim-da id=bdgtimo'+i+' data-i='+i+' aria-selected='+(ch?'true':'false')+'><i><b>'+esc(r.da.n)+'</b><small>'+esc(r.da.s)+'</small></i><span><svg viewBox=0,0,24,24 width=16 height=16 fill=none stroke=currentColor stroke-width=1.8 stroke-linejoin=round aria-hidden=true><path d=M12,3l8,4.5v9L12,21l-8,-4.5v-9zM4,7.5l8,4.5,8,-4.5M12,12v9></path></svg>Xem 3D</span></div>'}
/* mo mo hinh: dong o thong tin dang mo, bao dang mo cho toi khi 3D hien */
var lan=0;function mo(o,say){var my=++lan,t0=Date.now();[].forEach.call(sec.querySelectorAll('.maplibregl-popup-close-button'),function(b){b.click()});say('Đang mở 3D '+o.n+'…');san(o);A.go(o.i);
 var iv=setInterval(function(){if(my!==lan){clearInterval(iv);return}var w=Date.now()-t0;if(A.on()&&A.cur()===o.i){clearInterval(iv);say('')}else if((w>1500&&!A.on())||w>25000){clearInterval(iv);say('Chưa mở được 3D. Kiểm tra mạng rồi chọn lại.')}},150)}
window.__bdgDA={tai:tai,tim:tim,gop:gop,the:the,mo:mo,ngung:function(){lan++},ds:function(){return L}};
var cs=document.createElement('style');cs.textContent='#bdgtk .tim-da i{flex:1;min-width:0;font-style:normal;display:block}#bdgtk .tim-da b{display:block}#bdgtk .tim-da small{display:block;margin-top:2px;font-size:14px;line-height:1.3;color:#65676B;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';document.head.appendChild(cs);
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||sec.__mr)return;sec.__mr=1;
var DS=[
{n:'Đường D11',t:'D11 đang mở rộng 17 m',c:[106.79341,10.89452],w:17,l:[[106.793259,10.893526],[106.79331,10.893774],[106.793377,10.894204],[106.793703,10.896512],[106.79374,10.896689],[106.793967,10.897458],[106.794011,10.897735]],
 s:'Đang làm, khởi công 10/12/2026',p:['Mở từ 7 m lên 17 m, dài khoảng 465 m.','Từ đường Thống Nhất đến đường Lồ Ồ.','Dự kiến xong tháng 12/2027.'],
 u:[['Báo Xây dựng 10/12/2026','https://baoxaydung.vn/tphcm-phuong-sieu-ha-tang-dong-hoa-khoi-cong-3-cong-trinh-gan-374-ty-dong-1922612101240297.htm'],['CafeF 08/12/2026','https://cafef.vn/nang-cap-ha-tang-lang-dai-hoc-quoc-gia-tphcm-tao-dong-luc-phat-trien-188261207193801307.chn']]},
{n:'Đường Đông Tây nối dài',t:'Đông Tây sắp mở 32 m',c:[106.78672,10.89637],w:32,l:[[106.790909,10.894264],[106.790637,10.894448],[106.790104,10.89476],[106.789777,10.894961],[106.789552,10.895161],[106.789302,10.895368],[106.78914,10.895453],[106.789005,10.895509],[106.787481,10.895785],[106.787347,10.895844],[106.787166,10.89597],[106.786673,10.896369],[106.786482,10.896534],[106.786249,10.896709],[106.785878,10.897004],[106.785821,10.897057],[106.785694,10.897128],[106.785564,10.897174],[106.784185,10.897303],[106.783827,10.897412],[106.783582,10.897502]],
 s:'Chuẩn bị làm',p:['Chưa có tin khởi công.','Đường mới rộng 32 m, dài khoảng 897 m.','Nối đường Thống Nhất từ Quốc lộ 1K đến Trần Hưng Đạo.','Kế hoạch làm trong 2026 đến 2028.','Nét vẽ theo bản đồ quy hoạch, chưa phải ranh chính thức.'],
 u:[['Báo Xây dựng 30/10/2026','https://baoxaydung.vn/tphcm-dau-tu-gan-3000-ty-dong-lam-4-tuyen-duong-ket-noi-quoc-lo-1k-192261030094941795.htm']]},
{n:'Đường Quốc lộ 1K vào Dapark',t:'Vào Dapark sắp mở 25 m',c:[106.79208,10.90336],w:25,l:[[106.793519,10.902913],[106.790923,10.903754],[106.790632,10.903865],[106.790459,10.903923],[106.790318,10.903964],[106.790169,10.903997]],
 s:'Đã chọn nhà thầu, chuẩn bị làm',p:['Đường mới rộng 25 m, dài khoảng 355 m.','Nối Quốc lộ 1K với đường số 2, Khu công nghiệp Dapark.','Kế hoạch làm trong 2026 đến 2028.','Nét vẽ theo bản đồ quy hoạch, chưa phải ranh chính thức.'],
 u:[['Báo Đấu thầu 22/12/2026','https://baodauthau.vn/goi-thau-xay-dung-duong-hon-39-ty-dong-tai-phuong-dong-hoa-ve-tay-lien-danh-4-thanh-vien-post216194.html'],['Báo Xây dựng 30/10/2026','https://baoxaydung.vn/tphcm-dau-tu-gan-3000-ty-dong-lam-4-tuyen-duong-ket-noi-quoc-lo-1k-192261030094941795.htm']]},
{n:'Trường Đại học Khoa học Sức khỏe',t:'ĐH Khoa học Sức khỏe',c:[106.7978,10.88886],
 s:'Đang xây thêm 3 tòa nhà',p:['Trường thuộc Đại học Quốc gia TP.HCM.','Ba tòa mới có gần 32.500 m² sàn, khởi công 21/3/2025.','Kế hoạch ban đầu xong tháng 12/2025. Chưa có tin khánh thành.'],
 u:[['Tuổi Trẻ 22/03/2025','https://tuoitre.vn/khoahocphothong/dhqg-hcm-khoi-cong-xay-dung-3-khoi-nha-thuoc-truong-dh-khoa-hoc-suc-khoe-104259208.htm']]},
{n:'Bệnh viện Đại học Quốc gia TP.HCM',t:'Bệnh viện ĐHQG (dự kiến)',g:1,c:[106.7978,10.8903],
 s:'Đang làm hồ sơ, chưa được duyệt vốn',p:['Giai đoạn đầu 300 đến 500 giường.','Mục tiêu mở rộng lên 1.000 giường.','Dự kiến khởi công 2027, hoạt động 2029.','Chưa công bố khu đất. Điểm này chỉ đặt gần trường, không phải vị trí chính thức.'],
 u:[['Tuổi Trẻ 18/12/2026','https://tuoitre.vn/dai-hoc-quoc-gia-tphcm-chuan-bi-xay-benh-vien-huong-den-quy-mo-1000-giuong-100261218114534598.htm'],['Dân Việt 18/12/2026','https://danviet.vn/benh-vien-dhqg-tphcm-quy-mo-toi-1000-giuong-se-duoc-xay-dung-theo-lo-trinh-nao-d1483698.html']]}];
(function(){var z=document.createElement('style');z.textContent='#bdg.d3.mrq .maplibregl-marker.mrw.mrw.mrw.mrw{display:block!important}';document.head.appendChild(z)})();
var W=function(a){return ['interpolate',['linear'],['zoom'],12.5,1.5+a,15,4+a,18,11+a]},pop=null,mk=[];

window.__bdgMR=DS.filter(function(d){return d.l}).map(function(d){return {l:d.l,w:d.w}});
var M=function(f){var k=function(z){return 512*Math.pow(2,z)/39356000};return ['interpolate',['exponential',2],['zoom'],13,['max',1,f(k(13))],22,f(k(22))]};
function lop(){if(map.getSource('mr'))return;
 map.addSource('mr',{type:'geojson',data:{type:'FeatureCollection',features:DS.filter(function(d){return d.l}).map(function(d){return {type:'Feature',properties:{w:d.w},geometry:{type:'LineString',coordinates:d.l}}})}});
 var b=map.getLayer('dnp3d-nha')?'dnp3d-nha':map.getLayer('dnp3d')?'dnp3d':undefined;
 [['mr-vien','#fff',2.5],['mr-nen','#111',0],['mr-gach','#fff',-1.2]].forEach(function(k,i){var p={'line-color':k[1],'line-width':W(k[2])};if(i===2)p['line-dasharray']=[1.6,1.6];map.addLayer({id:k[0],type:'line',source:'mr',minzoom:12.5,layout:{'line-cap':'butt','line-join':'round'},paint:p},b)});
 [['mq-nen',{'line-color':'#454A52','line-width':M(function(k){return ['*',['get','w'],k]})}],['mq-vien',{'line-color':'#fff','line-width':M(function(k){return .7*k}),'line-gap-width':M(function(k){return ['*',['-',['get','w'],1.4],k]})}],['mq-gach',{'line-color':'#fff','line-width':M(function(k){return .6*k}),'line-dasharray':[9,9]}]].forEach(function(k){map.addLayer({id:k[0],type:'line',source:'mr',minzoom:13,layout:{visibility:'none','line-cap':'butt','line-join':'round'},paint:k[1]},b)})}
/* dang nhin thay mau quy hoach: ve duong rong that; ban do thuong: net cu; mo hinh 3D dang hien mat dat that: an ca hai */
function hien(){var c=sec.classList,d=c.contains('d3'),q=c.contains('qhon')&&!(d&&c.contains('tiqd'));[['mr-',!q&&!d,['vien','nen','gach']],['mq-',q,['nen','vien','gach']]].forEach(function(a){a[2].forEach(function(k){var v=a[1]?'visible':'none';if(map.getLayoutProperty(a[0]+k,'visibility')!==v&&(a[1]||map.getLayer(a[0]+k)))map.setLayoutProperty(a[0]+k,'visibility',v)})});if(c.contains('mrq')!==q){c.toggle('mrq',q);if(window.dnpDen&&dnpDen.qh)dnpDen.qh()}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function mo(d){if(pop)pop.remove();var b=el('div','mrb');b.appendChild(el('b','',d.n));b.appendChild(el('strong','',d.s));d.p.forEach(function(x){b.appendChild(el('p','',x))});
 var u=el('div','mru');u.appendChild(el('span','','Nguồn'));d.u.forEach(function(x){var a=el('a','',x[0]);a.href=x[1];a.target='_blank';a.rel='noopener nofollow';u.appendChild(a)});b.appendChild(u);
 pop=new maplibregl.Popup({className:'mrp',maxWidth:'300px',offset:18,focusAfterOpen:false}).setLngLat(d.c).setDOMContent(b).addTo(map)}
function nhan(){DS.forEach(function(d){var e=el('button',(d.g?'mrl mrg':'mrl')+(d.l?' mrw':''));e.type='button';e.appendChild(el('span','',d.t));e.setAttribute('aria-label','Xem '+d.n);e.onclick=function(x){x.stopPropagation();mo(d)};mk.push(e);new maplibregl.Marker({element:e,anchor:'center'}).setLngLat(d.c).addTo(map)});an()}
function an(){var h=map.getZoom()<14.2;mk.forEach(function(e){e.style.visibility=h?'hidden':''});if(h&&pop){pop.remove();pop=null}}
function go(){try{lop();hien()}catch(e){}}
map.on('styledata',go);new MutationObserver(function(){var N=window.__nhip;N&&N.sau?N.sau(go):go()}).observe(sec,{attributes:true,attributeFilter:['class']});map.on('zoom',an);go();nhan();
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||window.__vong)return;
var Q=null,GIAY=window.innerWidth<=700?18:24,DS=[];

function em(t){var a=.06,v=1/(1-a);return t<a?v*t*t/(2*a):t>1-a?1-v*(1-t)*(1-t)/(2*a):v*(t-a/2)}
function ve(){DS.forEach(function(b){var d=!!Q&&Q.o===b.o;b.e.setAttribute('aria-pressed',d?'true':'false');b.c.textContent=d?'Dừng xoay':'Xem toàn diện';b.s.textContent=d&&innerWidth<1101?'Dừng':'360°';b.e.setAttribute('aria-label',d?'Dừng xoay':'Xem toàn diện, quay một vòng');b.e.title=d?'Dừng xoay':'Xem toàn diện, quay một vòng'});if(window.__bdgQuay)window.__bdgQuay(!!Q)}
/* g: dung ca chuyen dong dang chay. Khong g la mot chuyen dong khac da thay vao, de yen cho no chay */
function tat(g){if(!Q)return;var q=Q;Q=null;map.transformCameraUpdate=null;map.off('moveend',q.f);if(g)map.stop();ve();if(q.o.vong)q.o.vong(0);if(q.o.sau)q.o.sau()}

function quay(q,c){var a=map.getCenter(),D=GIAY*1000*Math.min(1.5,Math.max(1,((window.__nhip||{}).cuoi||0)/33));/* dua tam ve giua ngay trong luc quay, khong lam rieng truoc roi dung lai mot nhip */if(c)map.transformCameraUpdate=function(){var u=Math.min(1,(q.t||0)*D/1600);u=u*u*(3-2*u);return {center:new maplibregl.LngLat(a.lng+(c.lng-a.lng)*u,a.lat+(c.lat-a.lat)*u)}};var N=window.__nhip||{};N.vong=1;var nb=map._normalizeBearing;q.dg=1;/* cho quay tron 360 do thay vi tu rut gon ve 0 */map._normalizeBearing=function(b){return b};try{map.easeTo({bearing:map.getBearing()+360,duration:D,easing:function(t){q.t=t;return em(t)},essential:true})}finally{map._normalizeBearing=nb;q.dg=0}}
function bat(o){tat(true);if(o.truoc)o.truoc();var q=Q={o:o};if(o.vong)o.vong(1);
var c=o.tam&&o.tam(),p=c&&map.project(c),g=c&&map.project(map.getCenter());if(c&&Math.hypot(p.x-g.x,p.y-g.y)<2)c=null;
q.f=function(){if(Q!==q||q.dg)return;tat()};if(c)c=maplibregl.LngLat.convert(c);
map.on('moveend',q.f);quay(q,c);ve();san(c)}

function san(c){try{var x=map.getSource('qh');if(!x||!map.getLayer('qh-r')||sec.classList.contains('d3'))return;var T=map.transform,z=map.getZoom()+1,C=maplibregl.MercatorCoordinate.fromLngLat(c||map.getCenter()),S=512*Math.pow(2,map.getZoom()),b=map.getBearing()*Math.PI/180,pi=map.getPitch()*Math.PI/180,D=T.cameraToCenterDistance,f=Math.max(.5,Math.cos((T.fov||36.87)*Math.PI/360)),O=maplibregl.MercatorCoordinate.fromLngLat(map.getCenter()),L=[],K={},R=[],i,j;
for(i=0;i<=10;i++)for(j=0;j<=8;j++){var m=maplibregl.MercatorCoordinate.fromLngLat(map.unproject([T.width*i/10,T.height*j/8])),u=(m.x-O.x)*S,v=(m.y-O.y)*S,X=u*Math.cos(b)+v*Math.sin(b),Y=u*Math.sin(b)-v*Math.cos(b),h=Math.hypot(X,Y+D*Math.sin(pi),D*Math.cos(pi));L.push([X,Y,Math.max(12,Math.min(19,Math.round(Math.min(Math.round(z),z+Math.log2(D/h/f)))))])}
for(i=1;i<24;i++){var a=b+i*Math.PI/12;L.forEach(function(p){var n=Math.pow(2,p[2]),k=p[2]+'/'+Math.floor((C.x+(p[0]*Math.cos(a)+p[1]*Math.sin(a))/S)*n)+'/'+Math.floor((C.y+(p[0]*Math.sin(a)-p[1]*Math.cos(a))/S)*n);if(!K[k]){K[k]=1;R.push(k)}})}
R=R.slice(0,160);var q=Q;function tiep(){var k=R.shift();if(!k||Q!==q)return;fetch(x.tiles[0].replace('{z}/{x}/{y}',k)).then(function(r){return r.blob()}).catch(function(){}).then(tiep)}for(i=0;i<6;i++)tiep()}catch(z){}}
var mc=map.getContainer();['pointerdown','wheel','touchstart'].forEach(function(n){mc.addEventListener(n,function(e){if(Q&&!(e.target.closest&&e.target.closest('.vgn')))tat(true)},{capture:true,passive:true})});
document.addEventListener('keydown',function(e){if(Q&&(e.key==='Escape'||e.key.indexOf('Arrow')===0))tat(true)},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)tat(true)});
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function nut(o){var e=E('button','vgn'),c=E('span','','Xem toàn diện');e.type='button';var s=E('b','','360°');e.appendChild(s);e.appendChild(c);e.onclick=function(x){x.stopPropagation();if(Q&&Q.o===o)tat(true);else if(!(o.cho&&o.cho(function(){bat(o)})))bat(o)};DS.push({o:o,e:e,c:c,s:s});ve();return e}
function mui(o,a){var e=E('button','vgm'),r=0,t0=0,l=0,h=false,q=String.fromCharCode(34);e.type='button';e.title=a[1];e.setAttribute('aria-label',a[1]);
e.innerHTML='<svg viewBox=~0 0 24 24~ width=~20~ height=~20~ fill=~none~ stroke=~currentColor~ stroke-width=~1.9~ stroke-linecap=~round~ stroke-linejoin=~round~ aria-hidden=~true~><path d=~'.split('~').join(q)+a[2]+q+'/></svg>';
function qu(t){if(!r)return;if(t-t0>260){h=true;map.jumpTo({bearing:map.getBearing()+a[0]*Math.min(50,t-l)*.05})}l=t;r=requestAnimationFrame(qu)}
function th(){if(r)cancelAnimationFrame(r);r=0}
e.addEventListener('pointerdown',function(){tat(true);map.stop();if(o.truoc)o.truoc();h=false;t0=l=performance.now();r=requestAnimationFrame(qu)});
['pointerup','pointerleave','pointercancel'].forEach(function(k){e.addEventListener(k,function(){if(r&&o.sau)o.sau();th()})});
e.onclick=function(x){x.stopPropagation();if(h){h=false;return}var c=o.tam&&o.tam(),v={bearing:map.getBearing()+a[0]*30,duration:450,essential:true};if(c)v.center=c;map.easeTo(v)};return e}
function hop(o){var d=E('div','maplibregl-ctrl maplibregl-ctrl-group vgh');d.hidden=true;d.appendChild(mui(o,[1,'Xoay trái','M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5']));d.appendChild(mui(o,[-1,'Xoay phải','M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5']));d.appendChild(nut(o));
(function dat(n){var c=sec.querySelector('.maplibregl-ctrl-bottom-right');if(!c||(!c.querySelector('.bdg-neng')&&n<40)){if(n<140)setTimeout(function(){dat(n+1)},100);return}if(sec.clientWidth<701)c.insertBefore(d,c.firstChild);else c.appendChild(d)})(0);return d}
window.__vong={giay:GIAY,nut:nut,hop:hop,bat:bat,tat:function(){tat(true)},dang:function(){return !!Q}};
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),ch=document.getElementById('bdgch');if(!map||!sec||!ch||sec.__n3)return;sec.__n3=1;
/* moi nha mot dong: i ma, n ten, s mo ta, p tam nha, h do cao dat nhan, b huong nhin, f tep mo hinh, u trang can nha, lg lo gioi (t chu, s phan dat trong lo gioi, v vung dat do, k vach, p cho dat chu, co the khong co), m loi ghi chu, k bo khoi dung chung, z do gan */
/* danh sach nha, ranh thua, so do, lo gioi va mat tien nam het trong MOT bang chung ./assets/3d/nha-ds-*.js (can co khuon theo so thi lay KV bdg:thua), dung hinh bang MOT bo quy tac ./assets/3d/khoi-5-*.js: sua mot lan la doi cho tat ca (Admin 27/12) */
var NH=[],BANG=['khoi-5-5','nha-ds-8'];

var V3=(sec.getAttribute('data-v3')||'').split(' ');function loc(A){return A.filter(function(l){return !V3[0]||V3.indexOf(l.u.slice(-32))>=0})}
var bg=null;function bang(){return bg||(bg=Promise.all([/* khuon chuan theo so (KV bdg:thua): sua o do la nhan so do 3D doi theo */Promise.race([fetch('./assets/data/thua.json').then(function(r){return r.json()}),new Promise(function(z){setTimeout(z,4000)})]).catch(function(){}),tep(BANG[0]).then(function(){return tep(BANG[1])})]).then(function(r){NH=loc(window.dnpds(window.dnpnhads,Array.isArray(r[0])?r[0]:null));pill();if(on){ve();nap()}bao3()}).catch(function(e){bg=null;throw e}))}
var on=false,cur=null,api=null,M={},job={},zx=map.getMaxZoom(),pan=null,lab=null,pv=[],hid=false;
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(t==='button')e.type='button';if(x!==undefined)e.textContent=x;return e}
function qc(){var x=ch.querySelectorAll('button');for(var i=0;i<x.length;i++)if(x[i].textContent.trim()==='Quy hoạch')return x[i]}
function qh(){return sec.classList.contains('qhon')}
function tep(f){return job[f]||(job[f]=new Promise(function(ok,no){var s=document.createElement('script');s.src='./assets/3d/'+f+'.js';s.onload=ok;s.onerror=function(){job[f]=null;no()};document.head.appendChild(s)}))}
function load(l){if(l.d3)return M[l.i]?Promise.resolve(M[l.i]):tep(l.k).then(function(){return M[l.i]||(M[l.i]=window.dnpsinh(l)(map))});return M[l.f]?Promise.resolve(M[l.f]):(l.k?tep(l.k):Promise.resolve()).then(function(){return tep(l.f)}).then(function(){return M[l.f]||(M[l.f]=window.dnp3dn(map))})}

var bay=0,hn={},dn=0,nl={};
function xa(l){var c=map.getCenter();return Math.hypot((l.p[0]-c.lng)*109300,(l.p[1]-c.lat)*110574)}
/* nha trong tam nhin thi tai va ve, ra khoi tam nhin thi go khoi ban do; moi luc tai mot nha cho khoi khung */
function thay(l,k){var b=map.getBounds(),x=(b.getEast()-b.getWest())*k,y=(b.getNorth()-b.getSouth())*k;return l.p[0]>b.getWest()-x&&l.p[0]<b.getEast()+x&&l.p[1]>b.getSouth()-y&&l.p[1]<b.getNorth()+y&&xa(l)<(1+k)*Math.min(1800,900*Math.pow(2,17-map.getZoom())+300)}

function bo(i){var l=NH.filter(function(k){return k.i===i})[0];hn[i].remove();delete hn[i];if(!l)return;if(l.d3){delete M[l.i];return}delete M[l.f];job[l.f]=null;var t=[].filter.call(document.scripts,function(s){return s.src.indexOf('./assets/3d/'+l.f+'.js')>0})[0];if(t)t.remove()}
function nap(){if(!on||dn||window.__vong&&window.__vong.dang())return;var z=map.getZoom();NH.forEach(function(l){if(hn[l.i]&&l!==cur&&(z<15||!thay(l,.5)))bo(l.i)});if(z<15.2)return;var n=NH.filter(function(l){return!hn[l.i]&&!l.hong&&thay(l,.1)}).sort(function(a,b){return xa(a)-xa(b)})[0];if(!n)return;dn=1;load(n).then(function(a){dn=0;if(!on){if(n.d3)delete M[n.i];else{delete M[n.f];job[n.f]=null}return}hn[n.i]=a;a.add();a.dark(false);xep();setTimeout(nap,60)}).catch(function(){dn=0;n.hong=1;setTimeout(nap,60)})}
function chon(x,y){var r=null,d=1e9;NH.forEach(function(l){if(hn[l.i]&&hn[l.i].cham(x,y)){var k=l===cur?-1:xa(l);if(k<d){d=k;r=l}}});return r}
/* thu tu ve: nha chi tiet nam tren mau quy hoach */
function xep(){if(!on)return;var o=map.getLayersOrder().filter(function(i){return i!=='n3kh'}),w=o.filter(function(i){return i.indexOf('dnp3dn')===0});var t=o.slice(o.length-w.length);if(t.join()!==w.join())w.forEach(function(i){map.moveLayer(i)});/* nha xung quanh ve sau cung, khong khoet mat can dang xem */if(map.getLayer('n3kh')&&map.getLayersOrder().pop()!=='n3kh')map.moveLayer('n3kh')}
/* dang o 3D thi cac net khong can cho viec xem quy hoach nghi tu muc 15,5 */
function gon(v){'s-glow s-case building landuse_residential landcover_wood highway_path highway-name-path label_village label_town railway_service railway_service_dashline railway_transit railway_transit_dashline'.split(' ').forEach(function(i){var l=map.getLayer(i);if(!l)return;if(v){if(!nl[i]){nl[i]=[l.minzoom||0,l.maxzoom||24];if(nl[i][0]<15.5)map.setLayerZoomRange(i,nl[i][0],Math.min(15.5,nl[i][1]));else map.setLayerZoomRange(i,24,24)}}else if(nl[i]){map.setLayerZoomRange(i,nl[i][0],nl[i][1]);delete nl[i]}})}

var ng={},nd={},ngT=0;
function dem(i){var s=map.getSource(i),d=s&&s.serialize().data;if(!d||typeof d!=='object')return null;if(nd[i]&&nd[i].d===d)return nd[i].b;var b=[],di=function(c){if(!c||!c.length)return;if(typeof c[0]==='number'){b.push([c[0],c[1],c[0],c[1]]);return}if(typeof c[0][0]==='number'){for(var j=1;j<c.length;j++)b.push([Math.min(c[j-1][0],c[j][0]),Math.min(c[j-1][1],c[j][1]),Math.max(c[j-1][0],c[j][0]),Math.max(c[j-1][1],c[j][1])]);if(c.length===1)di(c[0]);return}c.forEach(di)};(d.features||[d]).forEach(function(f){var g=f.geometry||f;(g.geometries||[g]).forEach(function(q){di(q.coordinates)})});nd[i]={d:d,b:b};return b}


var khu=null,kj=null,kw=0,kg=null;
function khuVong(v){kw=v;sec.classList.toggle('n3vg',!!v);if(!v){if(khu)khu.remove();if(kg)kg.hidden=true;return}if(!cur||D3())return;if(!kj)kj=tep('khu-2').then(function(){khu=window.dnpkhu(map,'./assets/3d/khu1/',function(){return NH.filter(function(l){return hn[l.i]||l===cur})})});kj.then(function(){if(!kw||!on||!cur)return;khu.gan(cur);khu.tranh();khu.add();xep();if(!kg){kg=E('div','n3kg','Nhà quanh đây: Google Open Buildings, ước tính');kg.style.cssText='position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--bdb,52px) + '+(sec.clientWidth<701?112:8)+'px);z-index:5;padding:3px 8px;border-radius:8px;background:rgba(255,255,255,.85);color:#444;font:500 11px Inter,system-ui,sans-serif;white-space:nowrap;pointer-events:none';sec.appendChild(kg)}kg.hidden=false}).catch(function(){kj=null})}
function choVong(ok){if(cur&&gd)return false;var l=cur||gan3();if(!l)return false;go(l);var n=0,h=setInterval(function(){if(!on||++n>60){clearInterval(h);return}if(cur===l&&gd&&!map.isMoving()){clearInterval(h);ok()}},150);return true}
function gan3(){return NH.slice().sort(function(a,b){return xa(a)-xa(b)})[0]}
/* can ma nut tro ly dang nhan: can dang chon, chua chon thi can gan nhat */
function muc3(){if(on&&cur)return cur.i;if(!on||D3())return '';if(window.__bdgN3&&window.__bdgN3.giu&&sec.__n3i)return sec.__n3i;var l=gan3();return l?l.i:''}
function bao3(){var i=muc3();if(sec.__n3i===i)return;sec.__n3i=i;setTimeout(function(){if(muc3()===i)sec.dispatchEvent(new CustomEvent('n3muc',{detail:{i:i}}))},0)}
var xoayO={tam:function(){return cur&&gd?cur.p:null},truoc:nhe,sau:net,vong:khuVong,cho:choVong},xoayH=null;
function xoayN(){if(on&&!xoayH&&window.__vong)xoayH=window.__vong.hop(xoayO);if(xoayH)xoayH.hidden=!on||sec.classList.contains('d3');if(!on&&window.__vong)window.__vong.tat()}
var tenAn={};
function ngu(v){var B=map.getBounds();/* dang quay 360: tinh ca vong tron quanh cho dung, khong bat tat tung net theo huong nhin */if(window.__vong&&window.__vong.dang()){var bc=map.getCenter(),br=Math.max(B.getEast()-bc.lng,bc.lng-B.getWest(),B.getNorth()-bc.lat,bc.lat-B.getSouth());B=new maplibregl.LngLatBounds([bc.lng-br,bc.lat-br],[bc.lng+br,bc.lat+br])}var x=(B.getEast()-B.getWest())*.3,y=(B.getNorth()-B.getSouth())*.3,w=B.getWest()-x,e=B.getEast()+x,s=B.getSouth()-y,n=B.getNorth()+y,g=v&&map.getZoom()>=15.5,an={},L=map.style&&map.style._layers||{};/* ban do nghieng: ten hem va duong nho chi hien khi lai gan (z18), nhe hon khoang 16% moi khung hinh, tat 3D thi tra lai (26/12) */['highway-name-minor','hem-ten'].forEach(function(k){var l=L[k];if(!l)return;if(v&&(l.minzoom||0)<18){tenAn[k]=[l.minzoom||0,l.maxzoom||24];map.setLayerZoomRange(k,18,tenAn[k][1])}else if(!v&&tenAn[k]){map.setLayerZoomRange(k,tenAn[k][0],tenAn[k][1]);delete tenAn[k]}});'mr mt mts mts2 mts2e mts6 mtqs mtq todx'.split(' ').forEach(function(i){var b=g&&dem(i);an[i]=!!b&&!b.some(function(r){return r[0]<e&&r[2]>w&&r[1]<n&&r[3]>s})});Object.keys(L).forEach(function(k){var l=L[k],h=an[l.source];if(h===undefined)return;if(h&&!ng[k]){ng[k]=[l.minzoom||0,l.maxzoom||24];map.setLayerZoomRange(k,24,24)}else if(!h&&ng[k]){map.setLayerZoomRange(k,ng[k][0],ng[k][1]);delete ng[k]}})}
map.on('moveend',function(){if(on&&(cur||!D3()))ngu(1)});map.on('move',function(){if(on&&!ngT&&!D3())ngT=setTimeout(function(){ngT=0;if(on&&!D3())ngu(1)},250)});

var rz=map.resize;map.resize=function(){if(on&&map.isMoving()){var c=map.getContainer(),v=map.getCanvas(),r=map.getPixelRatio();if(Math.abs(c.clientWidth-v.clientWidth)<1&&Math.abs(c.clientHeight-v.clientHeight)<1&&Math.abs(v.width-c.clientWidth*r)<2&&Math.abs(v.height-c.clientHeight*r)<2)return map}return rz.apply(map,arguments)};
/* vao 3D: nghieng ban do. Dang o xa thi bay toi nha 3D gan nhat, dang o gan thi dung nguyen cho */

function D3(){return sec.classList.contains('d3')}
/* Du an 3D an moi nhan tren ban do: chua lai ten can nha va so do quanh nha */
(function(){var c=document.createElement('style');c.textContent='#bdg#bdg.d3:not(.n3o) .maplibregl-marker.n3n,#bdg#bdg.d3.n3g .maplibregl-marker.n3lgm{display:block!important}#bdg#bdg.d3.n3g .maplibregl-marker.n3do{display:flex!important}';document.head.appendChild(c)})();
/* cac du an tu tra muc phong ve 18 khi roi di: con mo nha pho thi khong ha duoi 21, khong thi ban do giat lui */
var smz=map.setMaxZoom;map.setMaxZoom=function(z){return smz.call(map,on&&z<21?21:z)};
function vao(k){if(!NH.length){bang().then(function(){if(on&&NH.length)vao(k)}).catch(function(){});return}tilt(true);map.setMaxZoom(Math.max(zx,21));if(!D3())gon(1);if(k){nap();return}var z=map.getZoom(),n=NH.slice().sort(function(a,b){return xa(a)-xa(b)})[0];if(z>=15.2&&NH.some(function(l){return map.getBounds().contains(l.p)}))map.easeTo({pitch:56,duration:900});else{var c=map.getCenter(),o={center:n.p,zoom:sec.clientWidth<701?16.6:17,pitch:56,bearing:n.b,duration:1600};map[Math.abs(c.lng-n.p[0])+Math.abs(c.lat-n.p[1])>.06?'jumpTo':'easeTo'](o)}setTimeout(nap,1000)}
/* di xa can dang chon thi tha can do ra (cat so do, nhan), ban do van o 3D */
function tha(){if(!cur||window.__bdgN3.giu||map.isMoving()||X||Date.now()<bay&&!(D3()&&xa(cur)>1500))return;if(map.getZoom()>16.8&&xa(cur)<190)return;cur=null;lg(null);if(window.__n3dim)window.__n3dim(null);if(lab){lab.remove();lab=null}var p=window.__bdgPop;if(p&&p.isOpen&&p.isOpen())p.remove();orb();tp();kq();kh();pill();ve();if(D3())ngu(0);else map.easeTo({padding:{top:0,bottom:0,left:0,right:0},duration:0})}
/* ra khoi 3D: go het, tra lai cac lop */
function ra(){Object.keys(hn).forEach(bo);hn={};gon(0);ngu(0)}
/* dien thoai: keo ban do thi danh sach tu thu gon, nhuong cho cho ban do */map.on('dragstart',function(){if(on&&!hid&&pan&&!pan.hidden&&sec.clientWidth<701){hid=true;ve()}});map.on('moveend',function(){if(on){tha();nap();bao3()}});var nt=0;map.on('move',function(){if(on&&!nt)nt=setTimeout(function(){nt=0;nap()},400)});
/* khong doi do net khi ban do dang tu keo: setPixelRatio cat ngang cu keo, con goi redraw trong movestart thi ban do dung han (loi 26/12). Chi doi khi xoay quanh nha, trong pointermove */

function cn(l){if(l.cn)return l.cn;var k=Math.cos(l.p[1]*Math.PI/180)*111320,P=l.r.slice(0,-1).map(function(p){return[(p[0]-l.p[0])*k,(p[1]-l.p[1])*110574]}),ar=0,E=[],R=Math.PI/180,nf=function(v){return String(Math.round(v*100)/100).replace('.',',')+' m'};P.forEach(function(p,i){var q=P[(i+1)%P.length];ar+=p[0]*q[1]-q[0]*p[1]});var o=ar>0?1:-1;P.forEach(function(p,i){var q=P[(i+1)%P.length],x=q[0]-p[0],y=q[1]-p[1];E.push({a:p,c:q,m:Math.hypot(x,y),b:(Math.atan2(y*o,-x*o)/R+360)%360})});var gc=function(a,b){return Math.abs((a-b+540)%360-180)},i=0;
while(i<E.length&&E.length>3){var e=E[i],f=E[(i+1)%E.length];if(gc(e.b,f.b)<11){var x=f.c[0]-e.a[0],y=f.c[1]-e.a[1];e.c=f.c;e.m=Math.hypot(x,y);e.b=(Math.atan2(y*o,-x*o)/R+360)%360;E.splice((i+1)%E.length,1);if(i>=E.length)break}else i++}
var them=[],chu=[];E.forEach(function(e){var m=[(e.a[0]+e.c[0])/2,(e.a[1]+e.c[1])/2],v=l.vs.filter(function(v){var q=[(v[0][0]-l.p[0])*k,(v[0][1]-l.p[1])*110574];return gc(v[1],e.b)<14&&Math.hypot(q[0]-m[0],q[1]-m[1])<Math.max(1.2,e.m*.3)})[0];e.t=v?v[2].replace('Ngang ',''):nf(e.m);if(!v&&e.m>=.5)them.push([[l.p[0]+m[0]/k,l.p[1]+m[1]/110574],e.b,e.t,'',1])});
E.forEach(function(e,i){var g=E[(i+1)%E.length],f=E[(i+2)%E.length];if(E.length>4&&gc(e.b,f.b)<16&&g.m>=.4&&gc(g.b,e.b)>60&&gc(g.b,e.b)<120){var t=l.vs[0]?gc(e.b,l.vs[0][1]):180,p=o>0?[e.t,f.t]:[f.t,e.t];if(t<35){if(g.m<=6)return;if(g.m>6){var tr=l.vs[0][2].replace('Ngang ',''),sau=p[0]===tr?p[1]:p[0];chu.push('Mặt tiền ngang '+tr+'. Phía trong nở thêm một đoạn '+sau+', nằm lùi vào '+g.t+'.')}}else if(t>145)chu.push('Mặt hậu gồm hai đoạn '+p[0]+' và '+p[1]+', lệch nhau '+g.t+', không thẳng hàng.')}});
/* dat ten tung canh: cac phan cua mat tien (ca doan xeo va doan lui vao), mat hau, canh hong */
var N=E.length,f0=-1,bd=1e9,v0=l.vs[0],q0=[(v0[0][0]-l.p[0])*k,(v0[0][1]-l.p[1])*110574];E.forEach(function(e,i){var d=Math.hypot((e.a[0]+e.c[0])/2-q0[0],(e.a[1]+e.c[1])/2-q0[1]);if(gc(e.b,v0[1])<25&&d<bd){bd=d;f0=i}
l.vs.forEach(function(v){var q=[(v[0][0]-l.p[0])*k,(v[0][1]-l.p[1])*110574];if(gc(v[1],e.b)<14&&Math.hypot((e.a[0]+e.c[0])/2-q[0],(e.a[1]+e.c[1])/2-q[1])<Math.max(1.2,e.m*.3)){if(v[3])e.lg=v[3];if(!v[2].indexOf('Ngang'))e.n1=1}})});
if(f0>=0){var F0=E[f0],PH=[F0];F0.ph=1;if(!F0.lg&&v0[3])F0.lg=v0[3];[1,-1].forEach(function(d){for(var s=1;s<N-1;s++){var e=E[(f0+d*s+N*2)%N],g=E[(f0+d*(s+1)+N*2)%N];if(e.ph||e.lui)break;if(e.m<.5)continue;if(gc(e.b,F0.b)<56){e.ph=1;PH.push(e);continue}if(e.m<=6&&!g.ph&&g!==e&&gc(g.b,F0.b)<56&&g.m>=.5){e.lui=1;g.ph=1;PH.push(g);s++;continue}break}});
var rx=Math.sin((F0.b-90)*R),ry=Math.cos((F0.b-90)*R),pos=function(e){return(e.a[0]+e.c[0])*rx+(e.a[1]+e.c[1])*ry};PH.sort(function(a,b){return pos(a)-pos(b)});var M=PH.length;PH.forEach(function(e,i){e.ph=i+1;e.kd=gc(e.b,F0.b)>=12?'xéo ':'ngang ';e.ten=M>1?'Phần '+(i+1)+': '+e.kd+e.t:'Ngang '+e.t});
if(M>1)chu.unshift('Mặt tiền gồm '+M+' phần: '+PH.map(function(e,i){return 'phần '+(i+1)+' '+e.kd+e.t}).join(', ')+(E.some(function(e){return e.lui})?'. Hai phần lệch nhau '+E.filter(function(e){return e.lui}).map(function(e){return e.t}).join(', '):'')+'. Tính từ trái qua khi nhìn từ ngoài đường vào.');
var H=E.filter(function(e){return!e.ph&&!e.lui&&e.m>=.5&&gc(e.b,F0.b+180)<35});H.forEach(function(e,i){e.hau=1});H.sort(function(a,b){return pos(b)-pos(a)}).forEach(function(e,i){e.ten=(H.length>1?'Hậu '+(i+1)+': ':'Hậu ')+e.t})}
E.forEach(function(e){if(!e.ten)e.ten=(e.lui?'Lùi vào ':e.n1?'Ngang ':gc(e.b,v0[1])<35?'Phía trong nở ':'')+e.t});
return l.cn={them:them,chu:chu,E:E}}
/* o tich ben trai, nam ngay tren nut Tang cao */
var tk=E('button','n3t');tk.setAttribute('role','checkbox');tk.setAttribute('aria-checked','false');tk.setAttribute('aria-label','Xem nhà 3D');tk.appendChild(E('i'));tk.appendChild(E('b','','3D'));tk.appendChild(E('span','','Nhà phố 3D'));sec.appendChild(tk);
/* o tich luon nam ngay tren nut Tang cao, bang chu giai dong hay mo deu di theo; man hinh thap het cho thi dung canh nut Tang cao */
var ro=window.ResizeObserver?new ResizeObserver(function(){dat()}):null,rs=[];
/* cot trai chi mo mot khung: mo khung nha 3D thi bang chu giai thu lai, mo bang chu giai thi khung nha 3D an di; bo tich 3D thi bang chu giai mo lai nhu cu */
var lgo=false;function lgb(){return sec.querySelector('.qh-lg:not(.mn) button')}

var giu=null;function dat(){if(pan&&!pan.hidden&&lgb()&&sec.classList.contains('qhon')){hid=true;lgo=false;ve()}var o=sec.querySelector('.op-tg'),t=sec.querySelector('.bdg-tim');if(ro)[sec,o,t,sec.querySelector('.qh-lg')].forEach(function(e){if(e&&rs.indexOf(e)<0){rs.push(e);ro.observe(e)}});if(!o||!o.offsetHeight)return;var b=sec.clientHeight-o.offsetTop-o.offsetHeight,h=t&&t.offsetHeight?t.offsetTop+t.offsetHeight+8:0,c=o.offsetTop-48<h;sec.style.setProperty('--n3b',b+'px');var gy=on&&giu!==null&&sec.clientWidth>700&&h<=giu+8,ps=pan&&pan.style;tk.style.bottom=gy?'auto':'';if(ps){ps.top=gy?giu+48+'px':'';ps.bottom=gy?'auto':'';ps.maxHeight=gy?Math.max(180,o.offsetTop-56-giu)+'px':''}if(gy){tk.classList.remove('n3s');tk.style.left='';tk.style.top=giu+'px';return}tk.classList.toggle('n3s',c);if(c){tk.style.left=o.offsetLeft+o.offsetWidth+8+'px';tk.style.top=o.offsetTop+'px'}else tk.style.left=tk.style.top=''}

var ti=tk.querySelector('i');function tatn(){if(on){ti.setAttribute('role','switch');ti.setAttribute('aria-checked','true');ti.setAttribute('aria-label','Bật tắt nhà phố 3D');ti.tabIndex=0}else{ti.removeAttribute('role');ti.removeAttribute('aria-checked');ti.removeAttribute('aria-label');ti.removeAttribute('tabindex')}}
ti.addEventListener('keydown',function(e){if(on&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();off(true);tk.focus({preventScroll:true})}});
tk.onclick=function(e){if(on&&e.target.tagName==='I'){off(true);return}if(on&&!hid){hid=true;ve()}else{var m=!on;on=true;hid=false;if(m)giuqh();ve();if(m&&!sec.classList.contains('d3'))vao()}};
/* khung mo ben canh */
function ve(){bao3();tk.setAttribute('aria-checked',on?'true':'false');xoayN();pill();if(!pan){pan=E('div','n3p');pan.setAttribute('role','region');pan.setAttribute('aria-label','Danh sách nhà phố 3D');sec.appendChild(pan)}pan.hidden=!on||hid;tk.setAttribute('aria-expanded',String(!pan.hidden));tatn();pan.classList.toggle('co',!!cur);sec.classList.toggle('n3o',!pan.hidden);if(!on)giu=null;else if(giu===null&&sec.clientWidth>700&&tk.offsetHeight&&!tk.classList.contains('n3s'))giu=tk.offsetTop;if(pan.hidden){dat();return}var g=lgb();if(g){lgo=true;g.click()}dat();pan.textContent='';
var h=E('div','n3h');h.appendChild(E('b','','Nhà phố 3D'));var x=E('button');x.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';x.type='button';x.setAttribute('aria-label','Thu gọn danh sách nhà 3D');x.onclick=function(){hid=true;ve();if(tk.offsetWidth)tk.focus({preventScroll:true})};var y0=E('button','n3tat');y0.appendChild(E('i'));y0.type='button';y0.setAttribute('role','switch');y0.setAttribute('aria-checked','true');y0.setAttribute('aria-label','Bật tắt nhà phố 3D');y0.onclick=function(){if(y0.getAttribute('aria-checked')==='false')return;y0.setAttribute('aria-checked','false');setTimeout(function(){off(true)},170)};h.insertBefore(y0,null);h.appendChild(x);pan.appendChild(h);
var d=E('div','n3l');NH.forEach(function(l){var a=E('button','n3item');a.setAttribute('aria-pressed',l===cur?'true':'false');a.appendChild(E('b','',l.n));a.appendChild(E('span','',l.s));a.onclick=function(){go(l)};d.appendChild(a);if(l!==cur)return;var c=E('div','n3c');if(l.lg){c.appendChild(E('p','n3g1',l.lg.t));c.appendChild(E('p','',l.lg.s+'.'))}c.appendChild(E('p','n3m',l.m||'Kéo để xoay. Nhà dựng theo bản vẽ xin phép, một phần mặt tiền là ước lượng.'));cn(l).chu.forEach(function(t){c.appendChild(E('p','n3le',t))});if(l.kq){c.appendChild(E('p','n3kt','Bản đồ quy hoạch của thành phố chưa có màu ở khu dân cư này.'));var y=E('button','n3kb','Xem quy hoạch quanh khu');y.type='button';y.onclick=qk;c.appendChild(y);c.appendChild(E('br'))}var u=E('a','','Xem đầy đủ');u.href=l.u;c.appendChild(u);d.appendChild(c)});pan.appendChild(d);/* can dang xem luon nam trong tam mat */var k=d.querySelector('[aria-pressed=true]');d.scrollTop=k?Math.max(0,k.offsetTop-4):0}
/* nut Xem 3D ngay tren thua dat cua can da co mo hinh: hien khi dang xem quy hoach, hoac khi duoc dua toi dung can do */
var nid=(new URLSearchParams(location.search).get('nha')||'').split('-').join('');

function pill(){var d3=sec.classList.contains('d3'),z=on&&map.getZoom()>=13&&(qh()||d3)&&(!d3||!!cur),B=map.getBounds(),bx=(B.getEast()-B.getWest())*.1,by=(B.getNorth()-B.getSouth())*.1;function tamn(l){return l!==cur&&(cur&&vgan(l)<150||l.p[0]>B.getWest()-bx&&l.p[0]<B.getEast()+bx&&l.p[1]>B.getSouth()-by&&l.p[1]<B.getNorth()+by)}
pv=pv.filter(function(q){if(z&&NH.indexOf(q.l)>=0&&tamn(q.l))return true;q.m.remove();q.l.pv=0;return false});if(z)NH.forEach(function(l){if(l.pv||!tamn(l))return;l.pv=1;var e=E('button','n3v n3an'),s=E('span');s.appendChild(E('b','',l.n));s.appendChild(E('i','','3D'));e.appendChild(s);e.setAttribute('aria-label','Xem 3D '+l.n);e.onclick=function(x){x.stopPropagation();go(l)};pv.push({l:l,e:e,x:0,u:10,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(l.p).addTo(map)})});if(!pv.length)return;var N=window.__nhip;if(N&&N.sau)N.sau(vxep);else vxep()}
var vst=E('style');vst.textContent='#bdg#bdg .n3v{padding:6px 0}#bdg#bdg .n3v.n3an{display:none!important}#bdg#bdg.n3g:not(.n3vg):not(.n3phm) .maplibregl-marker.n3v:not(.n3an){display:block!important}#bdg#bdg:is(.n3vg,.n3phm) .n3v,body.gtnvq #bdg#bdg#bdg .maplibregl-marker.n3v{display:none!important}#bdg#bdg .n3v span{display:flex;align-items:center;gap:7px;height:30px;padding:0 5px 0 12px;background:#fff;color:#111;box-shadow:0 2px 10px rgba(0,0,0,.28)}#bdg#bdg .n3v b{font:inherit}#bdg#bdg .n3v i{height:20px;padding:0 7px;border-radius:999px;background:#111;color:#fff;font:700 12px/20px Inter,system-ui,sans-serif}#bdg#bdg .n3v::after{content:"";position:absolute;z-index:-1;top:calc(100% - 6px);left:calc(50% + var(--vx,0px));width:2px;margin-left:-1px;height:var(--vu,10px);background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.22);pointer-events:none}#bdg#bdg .n3v:focus-visible span{outline:2px solid #111;outline-offset:2px}';document.head.appendChild(vst);

function vgan(l){return Math.hypot((l.p[0]-cur.p[0])*109300,(l.p[1]-cur.p[1])*110574)}
function vnoc(l){var b=map.getBearing()*Math.PI/180,k=Math.cos(l.p[1]*Math.PI/180)*111320,q=map.project(l.p),r=map.project([l.p[0]+Math.cos(b)*5/k,l.p[1]-Math.sin(b)*5/110574]);return[q.x,q.y-l.h*Math.sin(map.getPitch()*Math.PI/180)*Math.hypot(r.x-q.x,r.y-q.y)/5,q.y]}
function vdat(){pv.forEach(function(q){if(!q.k)return;var n=vnoc(q.l);q.m.setOffset([q.x,n[1]-n[2]-q.u+6])})}
function vxep(){if(!pv.length)return;if(map.isMoving())return;if(X&&X.m){setTimeout(vxep,250);return}var cv=map.getCanvas(),c=cv.getBoundingClientRect(),W=cv.clientWidth,H=cv.clientHeight,z=map.getZoom(),n=(sec.clientWidth<701?5:sec.clientWidth>=1280?7:6)-(cur?1:0),G=cur?0:z<14.6?Math.max(150,W*.16):z<16?90:0,K=[],T=[],S=[],o=cur?map.project(cur.p):{x:W/2,y:H/2},R=function(e,g){var r=e.getBoundingClientRect();return r.width&&r.height?[r.left-c.left-g,r.top-c.top-g,r.right-c.left+g,r.bottom-c.top+g]:null};
ne('.n3v');K=vc.map(function(r){return[r[0]-4,r[1]-3,r[2]+4,r[3]+3]});document.querySelectorAll('#bdg .n3n,#bdg.d3 .d3l:not(.d3an),#bdg .gtnvn,#bdg .gtnvh,#bdg .gtnvb,#bdg .d3c,#bdg .bdg-ft>*,#kvp').forEach(function(e){var r=R(e.matches('.n3n,.d3l')&&e.firstElementChild||e,5);if(r)K.push(r)});if(cur){var y=vnoc(cur),m=(y[2]-y[1])*.3;S=[y[0]-Math.max(24,m),y[1],y[0]+Math.max(24,m),y[2]]}
function de(a,b){return a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]}
pv.forEach(function(q){q.n=vnoc(q.l);q.k=0;q.d=cur?vgan(q.l):Math.hypot(q.n[0]-o.x,q.n[2]-o.y);q.h=0;if(cur&&q.d<150){var b=map.getBearing()*Math.PI/180,x=(q.l.p[0]-cur.p[0])*109300,y=(q.l.p[1]-cur.p[1])*110574,u=x*Math.cos(b)-y*Math.sin(b),v=-(x*Math.sin(b)+y*Math.cos(b))*Math.cos(map.getPitch()*Math.PI/180);if((q.n[0]-o.x)*u+(q.n[2]-o.y)*v<0)q.h=1}});pv.slice().sort(function(a,b){return a.d-b.d}).forEach(function(q){var N=q.n,ok=T.length<n&&!q.h&&N[0]>8&&N[0]<W-8&&N[1]>40&&N[2]>40&&N[1]<H-60&&!T.some(function(t){return G&&Math.hypot(t.n[0]-N[0],t.n[1]-N[1])<G}),b=null,bc=1e9;if(ok){q.e.classList.remove('n3an');q.w=q.e.offsetWidth||q.l.n.length*8+60}if(ok){var s=N[0]<o.x?-1:1,h=q.w/2-20;[10,44,78,112,146,180].forEach(function(u){[0,s*h/2,s*h,-s*h/2,-s*h].forEach(function(x,i){var a=[N[0]+x-q.w/2,N[1]-u-30,N[0]+x+q.w/2,N[1]-u],t=u+i*7;if(t>=bc||a[0]<6||a[2]>W-6||a[1]<6)return;for(var j=0;j<K.length;j++)if(de(a,K[j]))return;if(S.length&&de(a,S))t+=70;if(t<bc){bc=t;b=[x,u,a]}})})}
if(b){q.k=1;q.x=b[0];q.u=b[1];T.push(q);K.push([b[2][0]-5,b[2][1]-5,b[2][2]+5,b[2][3]+5]);q.e.style.setProperty('--vx',-b[0]+'px');q.e.style.setProperty('--vu',b[1]+'px');q.e.classList.remove('kd-che')}q.e.classList.toggle('n3an',!b)});vdat();if(sm&&sec.classList.contains('n3g')){ne();sm.I.forEach(function(I){I.z=0});sx(1)}}
/* dung sat can nha: chi ve quy hoach, duong chinh va nha, cac lop khac nghi cho nhe; thu nho lai la hien nhu cu */
var nz=0;function near(){if(nz)return;nz=1;map.getStyle().layers.forEach(function(l){if(!/^(background|water$|qh-|d3|dnp|n3|highway_minor|highway_major_inner)/.test(l.id)&&!(l.maxzoom<18.6))map.setLayerZoomRange(l.id,l.minzoom||0,18.6)})}
/* dung sat can nha: keo chuot trai hoac mot ngon la xoay quanh nha; thu nho hoac di xa thi keo la di chuyen nhu cu */

var pr=0,ht=0;function nhe(){}
function net(){clearTimeout(ht);if(pr)ht=setTimeout(function(){if(X||map.isMoving())return net();var p=pr;pr=0;map.setPixelRatio(p);map.redraw()},220)}
var cv=map.getCanvasContainer(),gd=false,X=null,kt=0;
function orb(){var c=map.getCenter(),v=!!(cur&&map.getZoom()>18.2&&Math.hypot(c.lng-cur.p[0],c.lat-cur.p[1])<.0007);if(v===gd)return;gd=v;X=null;sec.classList.toggle('n3g',v);if(v)sx()}
map.on('moveend',orb);

cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect(),c=e.target.classList&&e.target.classList.contains('maplibregl-canvas');if(X&&!e.isPrimary){X=null;map.dragPan.enable()}X=c&&gd&&e.isPrimary&&!e.button&&!e.ctrlKey&&!e.shiftKey&&api&&api.cham(e.clientX-r.left,e.clientY-r.top)?{i:e.pointerId,x:e.clientX,y:e.clientY,b:map.getBearing(),p:map.getPitch()}:null;if(X)map.dragPan.disable()},true);
window.addEventListener('pointermove',function(e){if(!X||e.pointerId!==X.i)return;var dx=e.clientX-X.x,dy=e.clientY-X.y;if(!X.m&&Math.abs(dx)+Math.abs(dy)<5)return;if(!X.m){X.m=1;nhe()}map.easeTo({bearing:X.b+dx*.35,pitch:Math.max(0,Math.min(60,X.p-dy*.25)),duration:90,easing:function(t){return t},easeId:'n3x'})});
['pointerup','pointercancel'].forEach(function(n){window.addEventListener(n,function(){if(X){if(X.m)kt=Date.now();map.dragPan.enable()}X=null;net()})});
/* vua keo xoay xong thi khong tinh la mot lan cham */
cv.addEventListener('click',function(e){if(Date.now()-kt<400){e.stopImmediatePropagation();e.preventDefault()}},true);
function tilt(v){var h=map.dragRotate,t=map.touchZoomRotate,p=map.touchPitch;if(v){h.enable();t.enableRotation();if(p)p.enable()}else{h.disable();if(p)p.disable()}}
/* cham vao tuong hoac mai nha 3D: dat phia sau nha bi che, nen tinh la cham vao thua cua chinh can nha */
var fi=map.fire;map.fire=function(e){try{if(e&&e.type==='click'&&e.point&&on&&e.originalEvent&&!e.target_n3){var kl=chon(e.point.x,e.point.y);if(kl&&kl!==cur){go(kl);return map}}if(e&&e.type==='click'&&e.point&&e.lngLat&&cur&&api&&api.cham&&api.cham(e.point.x,e.point.y)){e.lngLat=new maplibregl.LngLat(cur.p[0],cur.p[1]);e.point=map.project(cur.p)}}catch(x){}return fi.apply(map,arguments)};
/* cham vao nha 3D thi khung luon mo dung can do, ke ca khi ban do thanh pho chua tach thua hoac chua co ranh thua (z:1 = khong hien so do thua vi do la thua khac) */
var cq=window.__bdgCanQh;if(cq)window.__bdgCanQh=function(box,TH,dot,ll,live){var a=this,l=cur,s=map.getSource('pts'),x=ll&&(ll.lng===undefined?ll[0]:ll.lng);if(dot||!l||!box||!s||!s.getData||Math.abs(x-l.p[0])>1e-9)return cq.call(a,box,TH,dot,ll,live);Promise.resolve(s.getData()).then(function(d){return(d.features||[]).filter(function(f){return(f.properties.u||'').split('/').pop()===l.u.split('/').pop()})[0]}).catch(function(){}).then(function(f){cq.call(a,box,TH,f||dot,ll,live)})};
/* nhan tren noc nha, nang theo do nghieng */
var ty=0;function place(){if(!cur||!lab)return;var mpp=40075016*Math.cos(cur.p[1]*Math.PI/180)/(512*Math.pow(2,map.getZoom()));var o=cur.h*Math.sin(map.getPitch()*Math.PI/180)/mpp+4,y=map.project(cur.p).y;/* khong de thanh tren cung che nhan */lab.setOffset([0,-(y>ty?Math.min(o,Math.max(0,y-ty)):o)])}
var raf=0;map.on('move',function(){if(pv.length)vdat();if(cur)sx();if(cur&&!raf)raf=requestAnimationFrame(function(){raf=0;place()})});
/* phan dat trong lo gioi (do) va vach lo gioi (net dut) */
function lg(l){var g={type:'FeatureCollection',features:[]},f=function(t,c,k){g.features.push({type:'Feature',properties:{k:k},geometry:{type:t,coordinates:c}})},s=map.getSource('n3lg');if(l){f('LineString',l.r,'r');if(l.c)f('Polygon',[l.c],'c');if(l.lg)f('LineString',l.lg.k,'l')}if(s)s.setData(g);else if(l){map.addSource('n3lg',{type:'geojson',data:g});map.addLayer({id:'n3lg-f',type:'fill',source:'n3lg',filter:['==',['get','k'],'c'],minzoom:15,paint:{'fill-color':'#D7263D','fill-opacity':.42}});map.addLayer({id:'n3lg-r',type:'line',source:'n3lg',filter:['==',['get','k'],'r'],minzoom:15,paint:{'line-color':'#D92D20','line-width':2.4}});map.addLayer({id:'n3lg-l',type:'line',source:'n3lg',filter:['==',['get','k'],'l'],minzoom:15,paint:{'line-color':'#D7263D','line-width':3,'line-dasharray':[3,2]}})}
so(l)}


var kqe=null;function qk(){map.easeTo({center:cur?cur.p:map.getCenter(),zoom:sec.clientWidth<701?14.6:15.5,pitch:35,duration:1400})}
function kq(){var v=!!(cur&&cur.kq&&map.getZoom()>17);if(v&&!kqe){kqe=E('div','n3kq');kqe.setAttribute('role','status');kqe.appendChild(E('span','','Thành phố chưa có màu quy hoạch ở khu này'));var b=E('button','','Xem quanh khu');b.type='button';b.onclick=qk;kqe.appendChild(b);sec.appendChild(kqe)}if(kqe)kqe.hidden=!v}
map.on('zoomend',kq);

var sm=null,ov=null,vc=[],NSV='http://www.w3.org/2000/svg';
function so(l){sm=null;if(ov)ov.textContent='';if(!l)return;var z=cn(l),k=Math.cos(l.p[1]*Math.PI/180)*111320;
if(!ov){ov=E('div','n3ov');ov.setAttribute('aria-hidden','true');var cs=map.getCanvas();cs.parentNode.insertBefore(ov,cs.nextSibling)}
var g=document.createElementNS(NSV,'svg');ov.appendChild(g);function P(t){var e=document.createElementNS(NSV,'path');e.setAttribute('class',t);g.appendChild(e);return e}
sm={l:l,k:k,I:[]};
/* lo gioi: vung dat nam trong lo gioi */
if(l.c){var q=l.c.map(function(p){return[(p[0]-l.p[0])*k,(p[1]-l.p[1])*110574]}),A=0,X=0,Y=0,n=q.length-1;for(var i=0;i<n;i++){var c=q[i][0]*q[i+1][1]-q[i+1][0]*q[i][1];A+=c;X+=(q[i][0]+q[i+1][0])*c;Y+=(q[i][1]+q[i+1][1])*c}
if(Math.abs(A)>2)sm.V={q:q,m:[X/(3*A),Y/(3*A)],p:P('v')},A=Math.abs(A)/2}
z.E.forEach(function(e){if(e.m<.5)return;var f=e.ph>0||e.n1,kk=e.ten.indexOf('Phía')?'':' k',I={a:e.a,c:e.c,b:e.b,m:e.m,u:e.ph>0?0:e.lui?1:e.hau?3:e.n1?0:2,h:P('h'+(f?' f':'')),d:P('d'+(f?' f':'')+kk),e:E('div','n3sd'+(f?' f':''))};I.e.appendChild(E('b','',e.ten));if(e.lg)I.s=e.lg;I.v=P('w');ov.appendChild(I.e);sm.I.push(I)});
/* ten duong va lo gioi cua duong: nhan rieng, dat xa hon so do */
sm.I.slice().forEach(function(I){if(!I.s)return;var e=E('div','n3sd s');e.appendChild(E('b','',I.s));ov.appendChild(e);sm.I.push({r:I,b:I.b,u:.5,e:e,v:P('w')})});
if(sm.V){var e=E('div','n3sd s');e.appendChild(E('b','','Đất trong lộ giới '+(A<10?String(Math.round(A*10)/10).replace('.',','):Math.round(A))+' m²'));ov.appendChild(e);sm.I.push({V:1,b:l.vs[0][1],u:.7,e:e,v:P('w')})}
sm.I.sort(function(a,b){return a.u-b.u});ne();sx()}
/* nut va thanh dang che ban do: chu thich phai ne ra */
function ne(){var b=arguments[0],c=map.getCanvas().getBoundingClientRect();vc=[];document.querySelectorAll('#bdg button:not(.n3n)'+(b?':not('+b+')':'')+',#bdg .bdg-tb,#bdg .bdg-dk,#bdg .bdg-tim,#bdg .qh-lg,#bdg .n3p,#bdg .maplibregl-ctrl-group,#bdg .maplibregl-ctrl-scale,.tabbar,.top').forEach(function(e){var r=e.getBoundingClientRect();if(r.width&&r.height&&r.bottom>c.top&&r.top<c.bottom)vc.push([r.left-c.left,r.top-c.top,r.right-c.left,r.bottom-c.top])})}
var hs=0;function sx(y){if(!sm||!cur||!sec.classList.contains('n3g'))return;clearTimeout(hs);if(y!==1)hs=setTimeout(function(){if(!sm)return;ne();sm.I.forEach(function(I){I.z=0});sx(1)},170);var l=sm.l,B=map.getBearing(),T=map.getPitch()<18,R=[],W=map.getCanvas().clientWidth,Hh=map.getCanvas().clientHeight;
function p2(x,y){var q=map.project([l.p[0]+x/sm.k,l.p[1]+y/110574]);return[q.x,q.y]}function s1(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}
function thay2(b){return T||Math.cos((b-B-180)*Math.PI/180)>.12}
if(sm.V)sm.V.p.setAttribute('d',thay2(l.vs[0][1])?'M'+sm.V.q.map(function(q){return s1(p2(q[0],q[1]))}).join('L')+'Z':'');
sm.I.forEach(function(I){var v=thay2(I.b),A,D;I.w=I.w||I.e.offsetWidth;I.hh=I.hh||I.e.offsetHeight;
if(!I.r&&!I.V){if(!v){I.h.setAttribute('d','');I.d.setAttribute('d','')}else{var r=I.b*Math.PI/180,nx=Math.sin(r),ny=Math.cos(r),o=I.u<2?1.1:.8,a0=p2(I.a[0]+nx*.1,I.a[1]+ny*.1),c0=p2(I.c[0]+nx*.1,I.c[1]+ny*.1),a1=p2(I.a[0]+nx*o,I.a[1]+ny*o),c1=p2(I.c[0]+nx*o,I.c[1]+ny*o),a2=p2(I.a[0]+nx*(o+.35),I.a[1]+ny*(o+.35)),c2=p2(I.c[0]+nx*(o+.35),I.c[1]+ny*(o+.35)),d='M'+s1(a0)+'L'+s1(a2)+'M'+s1(c0)+'L'+s1(c2)+'M'+s1(a1)+'L'+s1(c1);I.h.setAttribute('d',d);I.d.setAttribute('d',d);
A=[(a1[0]+c1[0])/2,(a1[1]+c1[1])/2];var x=nx*Math.cos(-B*Math.PI/180)+ny*Math.sin(-B*Math.PI/180),y=-(ny*Math.cos(B*Math.PI/180)+nx*Math.sin(B*Math.PI/180));y=Math.max(y,.25);var m=Math.hypot(x,y)||1;D=[x/m,y/m];I.A=A;I.D=D}}
else if(I.r){A=I.r.A;D=I.r.D;v=v&&!!I.r.ok}
else if(v){A=p2(sm.V.m[0],sm.V.m[1]);D=[0,-1]}
I.A=v?A:0;I.D=D;I.ok=v&&A?1:0});
/* xep chu thich: thu nhieu cho quanh duong do, lay cho gan nhat ma khong de len chu thich khac, khong nam duoi nut, vach noi khong cat ngang chu khac */
sm.I.forEach(function(I){var A=I.A,D=I.D,w=I.w,h=I.hh,b=null,bc=1e9;if(!A){I.e.classList.add('n3x');I.v.setAttribute('d','');return}
var g=I.V?52:Math.abs(D[0])*w/2+Math.abs(D[1])*h/2+(I.r?h+10:6),x0=A[0]+D[0]*g,y0=A[1]+D[1]*g,iv=A[0]>-90&&A[0]<W+90&&A[1]>-60&&A[1]<Hh+120,xa=A[1]>Hh*.78?-266:I.r?-224:-126;
function gia(dx,dy){var cx=x0+dx,cy=y0+dy;if(iv){cx=Math.max(w/2+4,Math.min(W-w/2-4,cx));cy=Math.min(cy,Hh-h/2-4)}var q=[cx-w/2,cy-h/2,cx+w/2,cy+h/2,cx,cy,dx,dy],c=Math.hypot(cx-x0,cy-y0)+Math.max(0,-(dx*D[0]+dy*D[1]))*1.5,i,o;function de(o){return q[0]<o[2]+5&&q[2]>o[0]-5&&q[1]<o[3]+4&&q[3]>o[1]-4}
for(i=0;i<R.length;i++){o=R[i];if(de(o))return null;if(!I.r)for(var t=.2;t<1;t+=.2){var px=A[0]+(cx-A[0])*t,py=A[1]+(cy-A[1])*t;if(px>o[0]&&px<o[2]&&py>o[1]&&py<o[3]){c+=70;break}}}
if(iv)for(i=0;i<vc.length;i++)if(de(vc[i])){c+=400;break}
sm.I.forEach(function(J){if(J!==I&&J.A&&!J.r&&J.A[0]>q[0]-4&&J.A[0]<q[2]+4&&J.A[1]>q[1]-4&&J.A[1]<q[3]+4)c+=45});q.c=c;return q}
if(I.z){b=gia(I.z[0],I.z[1]);if(b&&b.c>I.z[2]+60)b=null}
if(!b){for(var dy=xa;dy<=154;dy+=14)for(var dx=-168;dx<=168;dx+=21){if(Math.hypot(dx,dy)>=bc)continue;var q=gia(dx,dy);if(q&&q.c<bc){bc=q.c;b=q}}if(b)I.z=[b[6],b[7],b.c]}
if(!b){I.e.classList.add('n3x');I.v.setAttribute('d','');return}
R.push(b);I.e.classList.remove('n3x');I.e.style.transform='translate('+Math.round(b[0])+'px,'+Math.round(b[1])+'px)';
/* vach noi: tu nhan ve dung giua duong do */
var ex=Math.max(b[0]+8,Math.min(b[2]-8,A[0])),ey=A[1]<b[1]?b[1]:A[1]>b[3]?b[3]:b[5];if(A[0]<b[0]||A[0]>b[2])ex=ey===b[5]?(A[0]<b[0]?b[0]:b[2]):ex;I.v.setAttribute('d',Math.hypot(ex-A[0],ey-A[1])>7&&!I.r?'M'+s1([ex,ey])+'L'+s1(A)+'M'+(A[0]-2.5).toFixed(1)+' '+A[1].toFixed(1)+'a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0':'')})}
/* nha luon ve sau cung de ranh dat khong de len tuong; so do nam dat cua thua tam an khi dang co so do dung */
function tp(){var v=map.getLayer('tt-t');if(v){var k=cur?'none':'visible';if((map.getLayoutProperty('tt-t','visibility')||'visible')!==k)map.setLayoutProperty('tt-t','visibility',k)}xep()}
map.on('styledata',tp);
/* cham vao cham cua tin ma toa do tin nam lech sang thua ben: lay dung thua cua can */
var bt=window.__bdgThua;if(bt)window.__bdgThua=function(la,lo){var l=NH.filter(function(l){return l.d&&Math.hypot(l.d[0]-lo,l.d[1]-la)<2e-5})[0];return l?bt.call(this,l.p[1],l.p[0]):bt.apply(this,arguments)};
/* dang xem nha 3D: khung nhin nao tu dong doi thi van giu do nghieng */
var fb=map.fitBounds;map.fitBounds=function(b,o,x){return on?fb.call(map,b,Object.assign({},o,{pitch:map.getPitch(),bearing:map.getBearing()}),x):fb.apply(map,arguments)};

function che(e){return e&&!e.hidden&&e.offsetHeight?e.getBoundingClientRect():null}
function vua(l,d){bay=Date.now()+d+900;var m=mc.getBoundingClientRect(),H=m.height,ph=sec.clientWidth<701,p=che(pp()),a=che(pan),t=che(!ph&&D3()&&sec.querySelector('.d3c:not([hidden])')||sec.querySelector('.bdg-tim')),L=0,R=0,T=ty,B=92;if(ph){if(t)T=Math.max(T,t.bottom-m.top+46);if(l.kq)T+=48;var u=p?p.top-m.top:H;B=Math.max(window.__bdgPhan||250,H-u+64);/* khung mo mot phan: header truot len, chi con thanh nut (va o tim neu dang mo) o tren */if(window.__bdgPhan)T=Math.max(96,Math.max(ty,t&&t.width>200?t.bottom-m.top+46:0)-(parseFloat(sec.style.getPropertyValue('--bdth'))||0));if(a&&!p)L=Math.min(m.width*.68,Math.max(0,a.right-m.left))}else{L=a?Math.max(0,a.right-m.left):t?Math.max(0,t.right-m.left):0;R=p?kr():24}
var S=(l.hc||l.h)*.9/(40075016*Math.cos(l.p[1]*Math.PI/180)/512),f=Math.max(120,H-T-B),z=Math.min(ph?l.zp||19.6:l.z||19.7,Math.log2(f/S)),o=S*Math.pow(2,z),g=T+(f-o)/2+o,k=2*g-H+B,c=map.getCenter();map[Math.hypot(l.p[0]-c.lng,l.p[1]-c.lat)>.05?'jumpTo':'easeTo']({center:l.p,zoom:z,pitch:58,bearing:window.__bdgPhan?map.getBearing():l.b,duration:d,padding:{top:Math.max(0,k),bottom:k<0?B-k:B,left:L,right:R}})}
function go(l){if(D3()&&window.__bdg3d&&window.__bdg3d.roi)window.__bdg3d.roi();
/* bo khung cua can truoc */var bq=window.__bdgPop;if(cur!==l&&bq&&bq.isOpen&&bq.isOpen())bq.remove();on=true;hid=true;giuqh();tk.classList.add('ld');load(l).then(function(a){tk.classList.remove('ld');if(!on)return;api=a;cur=l;hn[l.i]=a;tt=false;kh();var tb=sec.querySelector('.bdg-tb');ty=(tb?tb.offsetTop+tb.offsetHeight:58)+46;if(!D3())near();lg(l);a.add();vao(1);a.dark(false);if(lab)lab.remove();var e=E('button','n3n');e.appendChild(E('span','',l.n));e.onclick=function(x){x.stopPropagation();if(window.__bdgMoCan&&window.__bdgMoCan(l.u,{n:l.n,p:l.p}))return;hid=!hid;ve()};lab=new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(l.p).addTo(map);map.setMaxZoom(Math.max(zx,21));tilt(true);pill();ve();place();tp();kq();
vua(l,1300)}).catch(function(){tk.classList.remove('ld');on=false;ve()})}
function off(u){if(!on)return;on=false;if(lgo){lgo=false;var g=sec.querySelector('.qh-lg.mn button');if(g&&qh())g.click()}var c=cur;cur=null;tp();kq();kh();ve();ra();lg(null);if(window.__n3dim)window.__n3dim(null);if(lab){lab.remove();lab=null}orb();pill();if(D3()){map.setMaxZoom(20);return}if(!u){map.setMaxZoom(zx);return}tilt(false);map.easeTo({pitch:0,bearing:0,zoom:Math.min(map.getZoom(),zx),padding:{top:0,bottom:0,left:0,right:0},duration:600});setTimeout(function(){if(!cur)map.setMaxZoom(zx)},700)}
/* tat Quy hoach thi tat luon nha 3D; mo Du an 3D thi nhuong cho Du an 3D */

var lui=null,nx=0;map.on('rotatestart',function(e){if(e.originalEvent)nx=Date.now()});function phang(n,t){setTimeout(function(){if(nx>t||on||sec.classList.contains('d3'))return;var w=window.__bdgPop;if(n<3&&ut<=t&&!qh()&&w&&w.isOpen&&w.isOpen())w.remove();if(!map.isMoving()&&(map.getPitch()>.5||Math.abs(map.getBearing())>.5))map.easeTo({pitch:0,bearing:0,padding:{top:0,bottom:0,left:0,right:0},duration:400});if(n<10)phang(n+1,t)},450)}
/* tat Du an 3D ma nha pho con mo: Du an 3D da mo ho Quy hoach, luc tat thi bat lai Quy hoach cho nha pho, khong tat lay nha pho */
var dx=0;function giuqh(){var k=qc(),z=map.getZoom();if(!qh()&&k){k.click();if(!qh())k.click();if(z<14)map.stop()}if(D3()&&sec.__qhm)sec.__qhm()}
function dongqh(){if(on&&!D3()&&Date.now()-dx<1500){giuqh();if(qh())return}var w=window.__bdgPop,d=sec.classList.contains('d3');lui=on&&!d?cur:null;var g=on||map.getPitch()>.5;if(on)off(true);if(w&&w.isOpen&&w.isOpen())w.remove();if(!d&&g)phang(0,Date.now())}
function molai(){var l=lui;lui=null;dat();if(l&&!on&&qh()&&!sec.classList.contains('d3')&&map.getBounds().contains(l.p))go(l)}
var was=qh(),d3=false;new MutationObserver(function(){var q=qh(),d=sec.classList.contains('d3');if(d3&&!d)dx=Date.now();if(q!==was){was=q;if(q)setTimeout(molai,60);else dongqh();pill()}if(d!==d3){d3=d;kh();if(on&&!d){giuqh();tilt(true);gon(1);if(cur)near();ngu(1);nap()}else if(!d)map.setMaxZoom(zx);else if(on)ngu(0);xoayN();bao3();pill()}}).observe(sec,{attributes:true,attributeFilter:['class']});
window.addEventListener('resize',dat);map.on('moveend',pill);pill();if(was)dat();

var rk=window.matchMedia('(min-width:701px)'),dk=sec.querySelector('.bdg-dk'),mc=map.getContainer(),tt=false,pe=null;
function pp(){return mc.querySelector(':scope>.maplibregl-popup')}
function kr(){return(dk&&dk.offsetWidth>300?dk.offsetWidth:348)+24}
function kh(){var p=pp(),v=rk.matches&&!sec.classList.contains('d3')&&(!!p||!!cur&&!tt);if(v){sec.style.setProperty('--n3w',kr()-24+'px');sec.style.setProperty('--n3t',(dk&&dk.offsetHeight?dk.offsetTop+dk.offsetHeight:58)+7+'px')}if(sec.classList.contains('n3k')!==v)sec.classList.toggle('n3k',v);return p}
/* diem vua chon ma nam duoi khung thi dua ra giua phan ban do con trong */
var ut=0;['pointerdown','wheel'].forEach(function(k){sec.addEventListener(k,function(){ut=Date.now()},{passive:true,capture:true})});function ho(n,t0){var w=window.__bdgPop,e=pp();n=n||0;t0=t0||Date.now();if(ut>t0||!e||!w||!w.isOpen||!w.isOpen()||cur)return;if(map.isMoving()){map.once('moveend',function(){setTimeout(function(){ho(n,t0)},0)});return}var l=w.getLngLat(),m=mc.getBoundingClientRect(),c=e.querySelector('a[data-peek],a[href*="/nha-pho/"]');if(!l)return;/* can dang ban, da ban: dua ra giua phan ban do con trong; duong, thua khac chi doi cho khi bi khung che *//* ban do co the bi dung nua chung khi khung nap them noi dung: xem lai, tru khi nguoi xem da tu keo */if(n<3)setTimeout(function(){ho(n+1,t0)},700);var x=map.project(l);if(!rk.matches){var b=e.getBoundingClientRect().top-m.top;if(c&&b>200)map.easeTo({center:l,offset:[0,(150+b)/2-m.height/2],duration:400});return}var R=kr();if(!c){if(x.x>m.width-R-30)map.easeTo({center:l,offset:[-R/2,0],duration:400});return}var t=[pan,sec.querySelector('.bdg-tim'),sec.querySelector('.qh-lg')].map(che).filter(Boolean),L=t.length?Math.max.apply(0,t.map(function(r){return r.right-m.left})):0;if(L>m.width*.4)L=0;var X0=(L+m.width-R)/2,Y0=(58+m.height)/2;if(Math.abs(x.x-X0)>12||Math.abs(x.y-Y0)>40)map.easeTo({center:l,offset:[X0-m.width/2,Y0-m.height/2],padding:{top:0,bottom:0,left:0,right:0},duration:400})}
new MutationObserver(function(){var p=kh();if(p!==pe){pe=p;if(p){tt=false;setTimeout(ho,60)}}}).observe(mc,{childList:true});
if(dk)dk.addEventListener('click',function(e){var b=e.target.closest('[data-d],.bdg-ddt');if(!b||!sec.classList.contains('n3k'))return;tt=true;var s=b.getAttribute('aria-selected')==='true',x;while((x=pp())){var c=x.querySelector('.maplibregl-popup-close-button');if(c)c.click();if(pp()===x)break}kh();if(s){e.stopPropagation();e.preventDefault()}},true);
rk.addEventListener('change',kh);window.addEventListener('resize',kh);kh();
window.__bdgN3={ds:function(){if(!NH.length)bang().catch(function(){});return NH},giu:false,bat:function(){return on},trung:function(x,y,g){var l=on&&chon(x,y);/* cham san, nen dat trong ranh thua cua can 3D cung la cham can */if(on&&!l&&g)l=NH.filter(function(l){if(!hn[l.i]||!l.r)return false;var c=false;for(var i=0,j=l.r.length-1;i<l.r.length;j=i++){var a=l.r[i],b=l.r[j];if((a[1]>g.lat)!==(b[1]>g.lat)&&g.lng<(b[0]-a[0])*(g.lat-a[1])/(b[1]-a[1])+a[0])c=!c}return c})[0];return l?{n:l.n,u:l.u,p:l.p}:null},phan:function(u,d){var l=on&&NH.filter(function(l){return l.u===u&&hn[l.i]})[0];if(!l)return false;vua(l,d);return true},nha:function(){return on&&cur?{i:cur.i,n:cur.n,u:cur.u,p:cur.p}:null},cur:function(){return on&&cur?cur.i:''},san:function(){return muc3()},go:function(i){if(!NH.length){bang().then(function(){if(NH.length)window.__bdgN3.go(i)}).catch(function(){});return true}var l=NH.filter(function(k){return k.i===i})[0];if(l)go(l);return !!l}};var q=new URLSearchParams(location.search).get('nha3d');if(q)bang().then(function(){var l=NH.filter(function(k){return k.i===q||k.u.slice(-32)===q})[0],t0=Date.now(),iv=l&&setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<8000)){if(w>30000)clearInterval(iv);return}clearInterval(iv);go(l)},200)}).catch(function(){});else setTimeout(function(){bang().catch(function(){setTimeout(function(){bang().catch(function(){})},4000)})},600);
})();


(function(){
var sec=document.getElementById('bdg'),map=window.__bdgMap,A=window.__bdgDA,N=window.__bdgN3;if(!sec||!map||!A||!N||!N.ds||sec.__t3)return;sec.__t3=1;
var CM=new RegExp('['+String.fromCharCode(768)+'-'+String.fromCharCode(879)+']','g');
var Q={'binh thanh':'Bình Thạnh','phu nhuan':'Phú Nhuận','tan binh':'Tân Bình','tan phu':'Tân Phú','go vap':'Gò Vấp','binh tan':'Bình Tân','thu duc':'Thủ Đức','nha be':'Nhà Bè','binh chanh':'Bình Chánh','hoc mon':'Hóc Môn','cu chi':'Củ Chi'};
var DT=[[/^duong +(?!so )/,''],[/^duong +so /,'so '],[/^(cmt8|cach mang thang 8)(?= |$)/,'cach mang thang tam'],[/^(ba thang hai|ba thang 2|3[/]2)(?= |$)/,'3 thang 2']];
function bo(s){return String(s||'').normalize('NFD').replace(CM,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[^a-z0-9/-]+/g,' ').trim()}
function duong(s){DT.forEach(function(a){s=s.replace(a[0],a[1])});return s}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
/* l.n = so nha + ten duong; quan lay o duoi duong dan trang can nha */
var M={};function can(l){var c=M[l.i];if(c&&c.g===l.n)return c;var a=bo(l.n).split(' '),t=a.slice(1).join(' '),u=l.u.split('/').pop().replace(/-[0-9a-f]{32}$/,'').split('-').join(' '),k=u.lastIndexOf(t),q=k<0?'':u.slice(k+t.length).trim();return M[l.i]={i:l.i,n:l.n,g:l.n,p:l.p,u:l.u,so:a[0],d:duong(t),q:q,qn:Q[q]||q.replace(/^quan /,'Quận ')}}
function hopso(q,so){if(q===so)return 2;var a=so.split('-');return a.indexOf(q)>=0?2:so.indexOf(q)===0||a.some(function(x){return x.indexOf(q)===0})?1:0}
/* phan go sau ten duong: quan (viet tat cung duoc); phuong, thanh pho thi bo qua */
function hopq(r,q){r=r.replace(/(^| )(tp ?hcm|tp|hcm|thanh pho.*|ho chi minh|sai gon|viet nam)(?= |$)/g,' ').replace(/(^| )(phuong .*|[pf] ?[0-9].*)$/,'').trim().replace(/^q(uan)? ?(?=[0-9])/,'quan ').replace(/^(quan|q) (?=[a-z])/,'');return !r||q.indexOf(r)===0||r===q.split(' ').map(function(w){return w[0]}).join('')}
/* 3: dung ten duong, 1: moi go mot phan ten duong. K: ten duong ma o tim da doan ra (go sai vai chu, viet tat) */
function hopd(s,c,K){if(!s)return 0;if(s===c.d)return 3;if(s.indexOf(c.d+' ')===0)return hopq(s.slice(c.d.length+1),c.q)?3:0;if(s.length>1&&c.d.indexOf(s)===0)return 1;return K===c.d?2:0}
function nha(q,R){var a=q.split(' '),so=/^[0-9]/.test(a[0])?a[0]:'',s=duong(so?a.slice(1).join(' '):q),K=R[0]&&R[0].e&&R[0].e.k,r=[];
if((a[0]==='so'||a[0]==='sn')&&a.length>1&&/^[0-9]/.test(a[1])){so=a[1];s=duong(a.slice(2).join(' '))}
N.ds().forEach(function(l){var c=can(l),h=so?hopso(so,c.so):0,d=0;if(h&&!s)d=1;else if(h)d=hopd(s,c,K);else if(!so||/^3 /.test(q))d=hopd(duong(q),c,K);if(d)r.push({da:{n:l.n,nha:c},h:h,d:d,s:0})});
return r.sort(function(x,y){return y.h-x.h||y.d-x.d||parseInt(x.da.nha.so,10)-parseInt(y.da.nha.so,10)})}
function gan(r){var c=map.getCenter(),k=function(x){var p=x.da.nha.p;return Math.hypot((p[0]-c.lng)*.983,p[1]-c.lat)};return r.sort(function(x,y){return k(x)-k(y)})}

function khac(R,H){return R.some(function(r){return r.e&&r.ds.some(function(x){return H.every(function(h){return h.da.nha.d===r.e.k&&h.da.nha.qn!==(window.__bdgQn||String)(x[0])})})})}
var gop=A.gop,the=A.the,mo=A.mo;
A.gop=function(q0,R){var q=bo(q0),b=q.replace(/(^| )3 ?d(?= |$)/,' ').replace(/ +/g,' ').trim(),r;
/* co chu 3D: chi tim trong nhung gi da dung 3D */
if(b!==q){b=b.replace(/^(xem|tim|mo) /,'');if(/^du an$/.test(b))return A.ds().map(function(o){return {da:o,s:1}});b=b.replace(/^(cac )?(nha pho|nha|can)( |$)/,'');
if(!b)return gan(N.ds().map(function(l){return {da:{n:l.n,nha:can(l)},s:1}}));r=nha(b,[]);var P=A.tim(b);if(r.length||P.length)return r.concat(P)}
R=gop(q0,R);r=nha(q,R);if(!r.length)return R;
/* dung so nha: can 3D dung dau. Moi go so, chua go duong: chi co can 3D, nhac go them. Go ten duong: dong ten duong truoc, roi cac so nha co 3D */
if(r[0].h===2&&r[0].d>1){r=r.filter(function(x){return x.h===2&&x.d>1});if(khac(R,r))r[r.length-1].quan=1;return r}
if(!R.length&&/^[0-9]\S*$/.test(q)){r=r.slice(0,20);r[r.length-1].nhac=q.toUpperCase();return r}
r=r.slice(0,r[0].d>1?20:5);var k=R[0]&&R[0].e&&R[0].e.k===r[0].da.nha.d?1:Math.min(R.length,3);return R.slice(0,k).concat(r,R.slice(k))};
var KY='<em aria-hidden=true>3D</em>';
A.the=function(r,i,ch){var c=r.da.nha;if(!c)return the(r,i,ch).replace('</b><small>',KY+'</b><small>').replace(/<span>.*<[/]span>/,'');
return '<div role=option class=tim-nh id=bdgtimo'+i+' data-i='+i+' aria-selected='+(ch?'true':'false')+'><b>'+esc(c.n)+'</b><span>'+esc(c.qn)+'</span><button type=button class=tim-3 tabindex=-1 aria-label="Xem 3D '+esc(c.n)+'">'+KY+'</button></div>'};
/* mo: tu bat Nha pho 3D (keo theo Quy hoach) roi bay toi can */
var lan=0,ngung=A.ngung;A.ngung=function(){lan++;ngung()};
A.mo=function(o,say,ba){var c=o.nha;if(!c)return mo(o,say);if(!ba&&window.__bdgMoCan){say('');if(!N.bat())map.jumpTo({center:c.p,zoom:Math.max(map.getZoom(),17)});if(window.__bdgMoCan(c.u,{k:c.u,c:1,t:c.n,s:'Đang bán',ll:c.p,h:'',at:Date.now()}))return}var my=++lan,t0=Date.now();say('Đang mở 3D '+c.n+'…');N.go(c.i);
var iv=setInterval(function(){if(my!==lan){clearInterval(iv);return}var w=Date.now()-t0;if(N.cur()===c.i){clearInterval(iv);say('')}else if(w>25000||w>1500&&!N.bat()){clearInterval(iv);say('Chưa mở được 3D. Kiểm tra mạng rồi chọn lại.')}},150)};
var st=document.createElement('style');st.textContent='#bdgtk em{flex:none;display:inline-block;height:26px;min-width:40px;box-sizing:border-box;padding:0 9px;border-radius:999px;background:#111;color:#fff;font:700 13px/26px Inter,system-ui,sans-serif;text-align:center}#bdgtk .tim-nh{padding-right:0}#bdgtk .tim-nh b{flex:1}#bdgtk .tim-3{flex:none;width:60px;height:44px;padding:0;display:grid;place-items:center}#bdgtk .tim-3:hover em{background:#3A3B3C}#bdgtk .tim-da em{margin-left:8px;height:20px;min-width:0;padding:0 7px;font-size:12px;line-height:20px;vertical-align:1px}';document.head.appendChild(st);
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||sec.__n3d)return;sec.__n3d=1;
var MK=[],SQ=0;
function nf(v){return String(Math.round(v*10)/10).replace('.',',')}
/* pc: khung thua (ring lng/lat, ed, lg); l: nha 3D; o: {w ngang tin, nd: khong ve dai} */
function calc(pc,l,o){o=o||{};if(!pc||!pc.ring||pc.ring.length<4)return null;var O=l.p,KX=111320*Math.cos(O[1]*Math.PI/180),KY=110574;
 function f(q){return [(q[0]-O[0])*KX,(q[1]-O[1])*KY]}function b(q){return [O[0]+q[0]/KX,O[1]+q[1]/KY]}
 function sub(a,c){return [a[0]-c[0],a[1]-c[1]]}function dot(a,c){return a[0]*c[0]+a[1]*c[1]}
 var P=pc.ring.map(f);if(Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])<.01)P.pop();var n=P.length;if(n<3)return null;
 var C=[0,0];P.forEach(function(q){C[0]+=q[0]/n;C[1]+=q[1]/n});
 var ED=(pc.ed||[]).filter(function(e){return e&&e.c}).map(function(e){return {c:f(e.c),m:e.m,t:e.t}});
 var E=[];for(var i=0;i<n;i++){var a=P[i],c=P[(i+1)%n],d=sub(c,a),m=Math.hypot(d[0],d[1]);if(m<.05)continue;var u=[d[0]/m,d[1]/m],nn=[u[1],-u[0]],md=[(a[0]+c[0])/2,(a[1]+c[1])/2];if(dot(nn,sub(md,C))<0)nn=[-nn[0],-nn[1]];
  var mm=m,tt='';ED.forEach(function(e){if(Math.hypot(e.c[0]-md[0],e.c[1]-md[1])<.6&&Math.abs(e.m-m)<.5){mm=e.m;tt=e.t||''}});E.push({a:a,c:c,u:u,n:nn,m:mm,t:tt,md:md})}
 if(E.length<3)return null;
 /* canh thang hang lien ke gop thanh mot mat */
 function span(e){var A=e.a,B=e.c,tx=e.t,ix=E.indexOf(e),u=e.u,N=e.n,k=1,q,r,s;
  function col(q,p){return Math.abs(dot(q.u,u))>.94&&Math.abs(dot(sub(p,A),N))<.9}
  for(s=1;s<E.length-1;s++){q=E[(ix+s)%E.length];if(q===e)break;if(col(q,q.c)){B=q.c;k++;continue}r=E[(ix+s+1)%E.length];if(q.m<1.2&&r!==e&&col(r,r.c)){B=r.c;k+=2;s++;continue}break}
  for(s=1;s<E.length-1;s++){q=E[(ix-s+E.length)%E.length];if(q===e)break;if(col(q,q.a)){A=q.a;k++;continue}r=E[(ix-s-1+2*E.length)%E.length];if(q.m<1.2&&r!==e&&col(r,r.a)){A=r.a;k+=2;s++;continue}break}
  var W=k>1?Math.abs(dot(sub(B,A),u)):e.m;return {A:A,B:B,u:u,n:N,W:W,t:k>1?'':tx,md:[(A[0]+B[0])/2,(A[1]+B[1])/2]}}
 var SP=E.map(span);
 /* duong lo gioi: so do thua, khong co thi vach ghi tay cua can */
 var G=null,lg=pc.lg,dg=0,dt='',H=null;if(lg&&(lg.ln||[]).length){var bl=0;lg.ln.forEach(function(s){if(s.length<2)return;var p0=f(s[0]),p1=f(s[s.length-1]),m=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);if(m>bl){bl=m;G=[p0,p1]}});if(bl<1)G=null;if(lg.dt)dt=String(lg.dt);else if(lg.d>=.3)dg=lg.d;
  if(lg.rings&&lg.rings[0]){var R=lg.rings[0].map(f),hx=0,hy=0;R.forEach(function(q){hx+=q[0]/R.length;hy+=q[1]/R.length});H=[hx,hy]}}
 if(!G&&l.lg&&l.lg.k&&l.lg.k.length>1)G=[f(l.lg.k[0]),f(l.lg.k[l.lg.k.length-1])];
 /* mat co lo gioi: song song vach, vach nam phia trong, gan phan gach cheo nhat */
 var Z=null;if(G){var w=sub(G[1],G[0]),wm=Math.hypot(w[0],w[1]);w=[w[0]/wm,w[1]/wm];
  SP.forEach(function(e){if(e.W<1.5||Math.abs(dot(e.u,w))<.85)return;var r=sub(e.md,G[0]),dl=Math.abs(r[0]*w[1]-r[1]*w[0]);if(dl<.3||dot(sub(G[0],e.md),e.n)>.2)return;var k=H?Math.hypot(H[0]-e.md[0],H[1]-e.md[1]):dl;if(!Z||k<Z.k)Z={e:e,k:k,dl:dl}});
  if(Z&&!dg&&!dt)dg=Z.dl;if(!Z)G=null}
 /* mat tien: khop ngang trong tin, khong thi mat co lo gioi, khong nua thi mat quay ve phia nguoi xem */
 var F=null;if(o.w>0)SP.forEach(function(e){var r=Math.abs(e.W-o.w)/o.w;if(r<=.25&&(!F||r<F.r))F={e:e,r:r}});
 if(!F&&Z)F={e:Z.e};
 if(!F){var bb=(l.b||0)*Math.PI/180,vv=[-Math.sin(bb),-Math.cos(bb)];SP.forEach(function(e){if(e.W<2.5)return;var k=-dot(e.n,vv);if(!F||k<F.k)F={e:e,k:k}})}
 if(!F)return null;
 var L=[],K=[],RR=[];function ln(a,c,k){L.push({type:'Feature',properties:{k:k||'d'},geometry:{type:'LineString',coordinates:[a,c]}})}
 function fr(e){var A=e.A,u=e.u,N=e.n;return {S:function(q){var r=sub(q,A);return [dot(r,u),dot(r,N)]},Q:function(s,t){return b([A[0]+u[0]*s+N[0]*t,A[1]+u[1]*s+N[1]*t])}}}
 function ext(S){var s0=1e9,s1=-1e9,t0=0;P.forEach(function(q){var z=S(q);s0=Math.min(s0,z[0]);s1=Math.max(s1,z[0]);t0=Math.min(t0,z[1])});return [s0,s1,t0]}
 var e=F.e,X=fr(e),Q=X.Q,x=ext(X.S),s0=x[0],s1=x[1],t0=x[2],wb=X.S(e.B)[0],dep=-t0;
 function tk(Q,s,t){ln(Q(s-.3,t-.3),Q(s+.3,t+.3))}
 /* ngang: duong do truoc mat tien */
 var ft=1.8;ln(Q(0,.4),Q(0,ft+.5));ln(Q(wb,.4),Q(wb,ft+.5));ln(Q(-.4,ft),Q(wb+.4,ft));tk(Q,0,ft);tk(Q,wb,ft);K.push({c:Q(wb/2,ft),t:'Ngang '+(e.t||nf(e.W)+' m')});
 /* dai: ngoai tuong hong ben phai */
 if(!o.nd&&dep>=3){var sr=Math.max(wb,s1)+1.6;ln(Q(wb+.4,0),Q(sr+.5,0));ln(Q(sr-1.2,t0),Q(sr+.5,t0));ln(Q(sr,.4),Q(sr,t0-.4));tk(Q,sr,0);tk(Q,sr,t0);K.push({c:Q(sr,t0/2),t:'Dài '+nf(dep)+' m'})}
 /* lo gioi: vach do keo ra hai ben, duong do tu tuong toi vach dat o dau xa mat tien */
 if(G&&Z){var z=Z.e,Y=fr(z),y=ext(Y.S),g0=Y.S(G[0]),g1=Y.S(G[1]),gd=[g1[0]-g0[0],g1[1]-g0[1]];if(Math.abs(gd[0])>.5){var at=function(s){return g0[1]+gd[1]*(s-g0[0])/gd[0]},mid=-at((y[0]+y[1])/2);
  if(mid>=.3||dt){ln(Y.Q(y[0]-3,at(y[0]-3)),Y.Q(y[1]+3,at(y[1]+3)),'g');
   var cA=Y.Q(y[0]-1.6,0),cB=Y.Q(y[1]+1.6,0),fm=Q(wb/2,0),dA=Math.abs(cA[0]-fm[0])+Math.abs(cA[1]-fm[1]),dB=Math.abs(cB[0]-fm[0])+Math.abs(cB[1]-fm[1]),sf=z===e||Math.abs(dot(z.u,e.u))>.94&&Math.abs(dot(sub(z.md,e.A),e.n))<.9,sl=sf?y[0]-1.6:(dA>dB?y[0]-1.6:y[1]+1.6),tl=at(sl),sg=sl<y[0]?-1:1;
   {ln(Y.Q(sg<0?Math.min(0,y[0])-.4:Math.max(Y.S(z.B)[0],y[1])+.4,0),Y.Q(sl+.5*sg,0));ln(Y.Q(sl,.4),Y.Q(sl,tl-.4),'r');tk(Y.Q,sl,0);tk(Y.Q,sl,tl);RR.push({c:Y.Q(sl,tl/2),t:(dt||nf(dg||mid)+' m')+' trong lộ giới'})}}}}
 return {L:L,K:K,R:RR,W:e.W,dep:dep,dg:dg,dt:dt}}
window.__n3dimCalc=calc;
function clr(){MK.forEach(function(m){m.remove()});MK=[];var s=map.getSource('n3d');if(s)s.setData({type:'FeatureCollection',features:[]})}
function lay(fc){var s=map.getSource('n3d');if(s){s.setData(fc);return}var bf=(map.getStyle().layers||[]).filter(function(x){return x.type==='custom'})[0];bf=bf?bf.id:undefined;map.addSource('n3d',{type:'geojson',data:fc});
 map.addLayer({id:'n3d-l',type:'line',source:'n3d',minzoom:16.5,filter:['==',['get','k'],'d'],paint:{'line-color':'#1C1E21','line-width':1.3,'line-opacity':.85}},bf);
 map.addLayer({id:'n3d-r',type:'line',source:'n3d',minzoom:16.5,filter:['==',['get','k'],'r'],paint:{'line-color':'#D92D20','line-width':1.6}},bf);
 map.addLayer({id:'n3d-g',type:'line',source:'n3d',minzoom:16.5,filter:['==',['get','k'],'g'],paint:{'line-color':'#D92D20','line-width':2.6,'line-dasharray':[2.5,1.5]}},bf)}
function vis(){var v=map.getZoom()>=17.2;MK.forEach(function(m){m.getElement().style.display=v?'':'none'})}
map.on('zoom',function(){if(MK.length)vis()});
function chip(c,t,r){var e=document.createElement('div');e.className='n3dm'+(r?' r':'');e.textContent=t;MK.push(new maplibregl.Marker({element:e}).setLngLat(c).addTo(map))}
function ve(D){if(!D)return false;lay({type:'FeatureCollection',features:D.L});D.K.forEach(function(k){chip(k.c,k.t)});D.R.forEach(function(k){chip(k.c,k.t,1)});vis();return true}
/* thong tin tin dang cua can: ten + toa do tu lop diem, roi dien tich, ngang tu /api/ban-do-gia/can */
function tin(l){var s=map.getSource('pts'),id=String(l.u||'').split('-').pop();if(!s||!s.getData||!id)return Promise.resolve(null);return Promise.resolve(s.getData()).then(function(d){var f=(d.features||[]).filter(function(x){return String(x.properties.u||'').split('-').pop()===id})[0];if(!f)return null;var c=f.geometry.coordinates;return fetch('/api/ban-do-gia/can?n='+encodeURIComponent(f.properties.n||'')+'&lat='+c[1]+'&lon='+c[0],{credentials:'same-origin'}).then(function(r){return r.ok?r.json():null})}).catch(function(){return null})}
window.__n3dim=function(l){var my=++SQ;clr();if(!l||l.z1||!window.__thuaCore)return;var num=(String(l.n||'').match(/^[0-9][0-9A-Za-z\/]*(-[0-9][0-9A-Za-z]*)?/)||[''])[0];
 tin(l).then(function(d){if(my!==SQ)return;var land=d&&d.ok&&d.land>0?+d.land:0,w=d&&d.ok&&d.w>0?+d.w:0;
  return window.__thuaCore(l.p[1],l.p[0],land,num,w).catch(function(){return null}).then(function(pc){if(my!==SQ)return;var ok=pc&&pc.ring&&(pc.x||land&&(Math.abs(pc.m2/land-1)<=.15||pc.lg&&pc.lg.m2&&Math.abs((pc.m2-pc.lg.m2)/land-1)<=.12)),D=null;
   try{if(ok)D=calc(pc,l,{w:w});else if(l.lg&&l.lg.v&&l.lg.k)D=calc({ring:l.lg.v},l,{w:w,nd:1})}catch(x){D=null}ve(D)})}).catch(function(){})};
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||sec.__qhp)return;sec.__qhp=1;
var K='koh_bdg_qh_t',S={},tm=0,run=0,Q=[];
function on(){return sec.classList.contains('qhon')}
function mark(){try{localStorage.setItem(K,String(Date.now()))}catch(e){}}
function used(){try{var t=+localStorage.getItem(K)||0;return t>0&&Date.now()-t<12096e5}catch(e){return false}}
try{if(!localStorage.getItem(K)&&localStorage.getItem('koh_bdg_qh')!=null)mark()}catch(e){}if(on())mark();new MutationObserver(function(){if(on())mark()}).observe(sec,{attributes:true,attributeFilter:['class']});
function drainTile(u){run++;S[u]=1;fetch(u,{credentials:'same-origin',priority:'low'}).then(function(r){if(!r.ok)delete S[u];return r.arrayBuffer()}).catch(function(){delete S[u]}).then(function(){run--;nx()})}function nx(){while(run<2&&Q.length&&!on()&&!document.hidden&&!map.isMoving()&&!sec.classList.contains('d3h0'))drainTile(Q.shift())}
function go(){if(on()||!used()||document.hidden)return;var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
 var z=Math.min(19,Math.round(map.getZoom()+1));if(z<13||map.getPitch()>20)return;
 var b=map.getBounds(),w=Math.max(b.getWest(),106.33),e=Math.min(b.getEast(),107.03),s=Math.max(b.getSouth(),10.35),n=Math.min(b.getNorth(),11.17);if(w>=e||s>=n)return;
 var N=Math.pow(2,z);function tx(l){return Math.floor((l+180)/360*N)}function ty(a){var r=a*Math.PI/180;return Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*N)}
 var x0=tx(w),x1=tx(e),y0=ty(n),y1=ty(s);if((x1-x0+1)*(y1-y0+1)>60)return;
 var cx=(x0+x1)/2,cy=(y0+y1)/2,L=[];for(var x=x0;x<=x1;x++)for(var y=y0;y<=y1;y++){var u='/qht/bdg9/'+z+'/'+x+'/'+y;if(!S[u])L.push([u,Math.abs(x-cx)+Math.abs(y-cy)])}
 L.sort(function(p,q){return p[1]-q[1]});Q=L.slice(0,24).map(function(p){return p[0]});nx()}
map.on('idle',function(){clearTimeout(tm);tm=setTimeout(go,1200)});map.on('movestart',function(){clearTimeout(tm);Q=[]});
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__gt)return;sec.__gt=1;
var B='./assets/3d/',V='6',G=[106.7925,10.8935];
/* d diem den: ten, tam (met dong, nam), cao nhan, phong, huong, nghieng; b bien chi huong; t nhanh: ten, di tu dau toi dau, tinh trang, x da chay | s sap mo | c dang xay */
var K=[{i:'anphu',f:'ap',n:'An Phú',s:'Ga metro và nút giao 3 tầng',o:[106.75,10.7945],tt:'Ga và nút giao An Phú',tp:'Ga metro số 1, nút An Phú, nút Cát Lái',v:{c:[230,10],z:14.5,b:-12},
d:[['ga','Ga metro An Phú',[-848,-845],30,17,32,56],['nut','Nút giao An Phú',[215,185],40,16.9,48,57],['cl','Nút giao Cát Lái',[420,-1260],14,16.6,-25,54],['nam','Nhánh đi Cát Lái',[10,800],14,16.8,20,56]],
b:[['Cao tốc Long Thành',[1060,-70]],['Xa lộ Hà Nội, Đồng Nai',[640,-1500]],['Hầm Thủ Thiêm, Quận 1',[-215,890]],['Cảng Cát Lái',[520,1290]],['Lương Định Của',[-330,345]]],
t:[['hc1','Hầm HC1-01','Từ hầm Thủ Thiêm ra cao tốc Long Thành','Đang chạy xe','x'],['hc2','Hầm HC1-02','Từ cao tốc Long Thành về hầm Thủ Thiêm','Chạy xe từ 2/2/2026','x'],['n2','Cầu N2','Từ cao tốc Long Thành ra xa lộ Hà Nội','Chạy xe từ 31/12/2025','x'],['n3','Cầu N3','Từ xa lộ Hà Nội đi cảng Cát Lái','Chạy xe từ 1/5/2026','x'],['n4','Cầu N4','Từ cảng Cát Lái ra xa lộ Hà Nội','Chạy xe từ 21/8/2026','x'],['n11','Cầu N1.1 và N1.3','Từ xa lộ Hà Nội rẽ trái lên cao tốc Long Thành','Đang xây, N1.1 dự kiến chạy xe 3/2/2027','c'],['n12','Cầu N1.2','Từ Lương Định Của lên cao tốc Long Thành','Đang xây, dự kiến xong quý II/2027','c']],
g:'Vị trí cầu, hầm, đường theo OpenStreetMap. Mốc thời gian theo báo chí tới 26/12/2026. Độ cao, cây, xe, đèn đường và mặt ngoài nhà là mô phỏng. Tháp giữa nút vẽ theo thiết kế công bố, vị trí ước lượng. Mô hình xe: Bandit.545, phamgamer36, ndnosleep, Diego G., Daniel Zhabotinsky, PolyLabs, Willy Decarpentrie, businessyuen (CC BY 4.0).'},
{i:'tanvan',f:'tv',n:'Tân Vạn',s:'Nút giao Vành đai 3 và ga cuối metro',o:[106.823,10.889],tt:'Nút giao và ga Tân Vạn',tp:'Vành đai 3, quốc lộ 1, ga Bến xe Suối Tiên',v:{c:[130,60],m:[20,60],z:14.02,b:-20},
d:[['nut','Nút giao Tân Vạn',[690,-1000],30,16.9,30,60],['ga','Ga Bến xe Suối Tiên',[-976,1047],30,17,62,56],['vd','Vành đai 3 trên cao',[1190,-430],24,16.3,-15,58]],
b:[['Cầu Đồng Nai, Biên Hòa',[1290,-1225]],['Bình Dương',[-330,-1190]],['Cầu Nhơn Trạch',[1430,60]],['Suối Tiên, Quận 1',[-640,570]]],
t:[['vd3','Tuyến chính Vành đai 3','Từ Nhơn Trạch đi Bình Dương và ngược lại','Chạy xe từ sáng 28/12/2026','x'],['n11','Nhánh N1.1','Từ cầu Đồng Nai đi Nhơn Trạch','Đang xây','c'],['n51','Nhánh N5.1','Từ cầu Đồng Nai đi Bình Dương','Đang xây','c'],['n31','Nhánh N3.1','Từ Suối Tiên đi Nhơn Trạch','Đang xây','c'],['n12','Nhánh N1.2','Từ Nhơn Trạch về Suối Tiên','Đang xây','c'],['n52','Nhánh N5.2','Từ Nhơn Trạch đi cầu Đồng Nai','Đang xây','c'],['n42','Nhánh N4.2','Từ Bình Dương đi cầu Đồng Nai','Đang xây','c']],
g:'Vị trí cầu, đường theo OpenStreetMap. Hướng đi từng nhánh suy từ hình vẽ tuyến. Mốc thời gian theo báo chí tới 28/12/2026. Độ cao, cây, xe, đèn đường, cần cẩu và mặt ngoài nhà là mô phỏng. Mô hình xe: Bandit.545, phamgamer36, ndnosleep, Diego G., Daniel Zhabotinsky, PolyLabs, Willy Decarpentrie, businessyuen (CC BY 4.0).',mo:1,dau:'nut',tin:[['Quy mô','3 tầng, 5 nhánh cầu vượt, dài khoảng 2,4 km'],['Vốn','Gói thầu chính gần 1.832 tỷ đồng, khởi công năm 2024'],['Đang chạy','17 km đường trên cao từ Tân Vạn tới cao tốc Long Thành, thông xe sáng 28/12/2026. Ô tô tới 16 chỗ, 60 đến 80 km/h'],['Chưa chạy','Các nhánh nối quốc lộ 1 đang xây. Xe máy, xe tải trên 1,5 tấn chưa được lên. Đợt mở thêm dự kiến từ quý III/2027'],['Người ở gần','Từ đường Mỹ Phước Tân Vạn đi thẳng tới cao tốc Long Thành và cầu Nhơn Trạch. 17 km mất khoảng 13 đến 17 phút theo tốc độ cho phép']],ng:[['Tiền Phong','https://tienphong.vn/thong-xe-17km-dau-tien-duong-tren-cao-vanh-dai-3-tphcm-post1906943.tpo'],['VnExpress','https://vnexpress.net/oto-di-the-nao-khi-17-km-vanh-dai-3-tren-cao-thong-xe-5160133.html'],['Nhân Dân','https://nhandan.vn/thanh-pho-ho-chi-minh-to-chuc-giao-thong-chuan-bi-thong-xe-17km-vanh-dai-3-doan-tren-cao-post1013317.html'],['Báo Xây dựng','https://baoxaydung.vn/tphcm-chot-thong-xe-17km-duong-vanh-dai-3-ngay-28-12-192261226101812818.htm'],['Người Đưa Tin','https://www.nguoiduatin.vn/toan-canh-cong-truong-nut-giao-phuc-tap-nhat-vanh-dai-3-tphcm-nhin-tu-tren-cao-204261025201125695.htm']]}];
var on=null,kh=null,cur=null,kieu='n',mk=[],pan=null,mini=false,seq=0,xe=!matchMedia('(prefers-reduced-motion:reduce)').matches,xt=0;
function ll(k,c){return[k.o[0]+c[0]/(111319.49*Math.cos(k.o[1]*Math.PI/180)),k.o[1]-c[1]/110575]}
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(t==='button')e.type='button';if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
var lj=null;function bo(){return window.dnp3dg&&window.dnp3dg.v>=+V?Promise.resolve():lj||(lj=js(B+'lop-ng-'+V+'.js').catch(function(e){lj=null;throw e}))}
function load(k){return k.job||(k.job=Promise.all([fetch(B+'ng-'+k.f+'-'+V+'.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()}),bo()]).then(function(a){return k.api=window.dnp3dg(map,a[0],{dark:A.dark(),shadow:2048,mo:k.mo})}).catch(function(e){k.job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function pads(){return ph()?{top:130,bottom:pan&&!pan.hidden?pan.offsetHeight+20:90,left:0,right:0}:{top:80,bottom:40,left:sec.classList.contains('d3f')?0:sec.classList.contains('tim-on')?354:250,right:pan&&!pan.hidden&&!mini?376:0}}
/* xe chay mot luc roi tu dung cho may nhe; nguoi xem dong vao ban do thi chay tiep */
function lan(){clearTimeout(xt);if(!on||!on.api)return;on.api.xe(xe);if(xe)xt=setTimeout(function(){if(on&&on.api)on.api.xe(false)},ph()?15000:25000)}
['mousedown','touchstart','wheel'].forEach(function(e){map.on(e,function(){if(on)lan()})});
document.addEventListener('visibilitychange',function(){if(!on||!on.api)return;if(document.hidden){clearTimeout(xt);on.api.xe(false)}else lan()});
function net(){if(!on||!on.api)return;on.api.tuyen(!cur?on.t.map(function(t){return[t[0],t[4]==='c'?'c':'x']}):cur.t?[[cur.t[0],cur.t[4]==='c'?'c':'x']]:[])}
/* toi noi that: doi kho hay doi do net giua duong lam MapLibre dung bay. Chua toi ma nguoi xem khong cham gi thi bay tiep, nhieu nhat 2 lan (27/12) */
var dv=0;function den(p){var v=++dv,k=on,n=0,x=0,ev=['pointerdown','wheel','keydown'],c=function(){x=1};
function het(){map.off('moveend',xong);clearTimeout(h);ev.forEach(function(e){sec.removeEventListener(e,c,true)})}
function bo(){return x||v!==dv||on!==k}
function xong(){if(bo())return het();setTimeout(function(){if(bo()||map.isMoving())return het();var g=map.getCenter(),z=Math.min(p.zoom,map.getMaxZoom());if(Math.abs(map.getZoom()-z)<.1&&Math.abs(g.lng-p.center[0])+Math.abs(g.lat-p.center[1])<.0006||++n>2)return het();map.easeTo(Object.assign({},p,{duration:1400}))},80)}
var h=setTimeout(het,(p.duration||1500)+6000);ev.forEach(function(e){sec.addEventListener(e,c,{capture:true,passive:true})});map.easeTo(p);map.on('moveend',xong)}
/* bay toi: toan canh, mot diem den, hoac mot nhanh */
function bay(l,ms){cur=l;var k=on,w=sec.clientWidth,p={duration:ms||1500};
if(!l){p.center=ll(k,ph()&&k.v.m||k.v.c);p.zoom=k.v.z-(ph()?1.35:w<1200?.45:0);p.pitch=ph()?44:50;p.bearing=k.v.b}
else if(l.d){p.center=ll(k,l.d[2]);p.zoom=l.d[4]-(ph()?.9:0);p.pitch=l.d[6];p.bearing=l.d[5]}
else{var q=null;if(k.api)k.api.R.forEach(function(r){if(r.i===l.t[0])q=r});if(!q)return;var x=[1e9,-1e9],z=[1e9,-1e9];for(var i=0;i<q.p.length;i+=3){x[0]=Math.min(x[0],q.p[i]/20);x[1]=Math.max(x[1],q.p[i]/20);z[0]=Math.min(z[0],q.p[i+2]/20);z[1]=Math.max(z[1],q.p[i+2]/20)}var R=Math.max(260,Math.hypot(x[1]-x[0],z[1]-z[0]));p.center=ll(k,[(x[0]+x[1])/2,(z[0]+z[1])/2]);p.zoom=Math.min(17,Math.log2(40075016*.98*Math.min(ph()?520:760,(w-(ph()?0:600))*1.15)/(512*R)));p.pitch=52;p.bearing=k.f==='ap'?20:-25}
if(kieu==='t'){p.pitch=0;p.bearing=0}
ve();p.padding=pads();den(p);net();nhan();lan()}
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on&&!kh)return;var k=on||kh;
function them(n,c,h,cl,f){var e=E(f?'button':'div','d3l gtl'+cl);e.appendChild(E('span','',n));if(f){e.setAttribute('aria-label','Xem '+n);e.onclick=function(x){x.stopPropagation();f()}}mk.push({e:e,h:h,u:cl===' gtb'?1:0,s:cl===' on',m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(k,c)).addTo(map)})}
k.b.forEach(function(b){them(b[0],b[1],16,' gtb')});
k.d.forEach(function(d){if(d[0]!=='nam'&&d[0]!=='vd')them(d[1],d[2],d[3],cur&&cur.d===d?' on':'',on&&function(){bay({d:d})})});
if(k.api&&cur)k.api.R.forEach(function(r){var t=k.t.filter(function(t){return t[0]===r.i})[0];if(!t||cur.t&&cur.t!==t||cur.d&&cur.d[0]==='ga')return;them(t[1],r.c,Math.max(3,r.h+3),cur.t?' on':' gtn'+(t[4]==='c'?' gtc':''),function(){bay({t:t})})});dat()}
/* de len nhau thi giu nhan dang chon, roi nhan gan nguoi xem */
function dat(){if(!on&&!kh)return;var z=map.getZoom(),up=Math.sin(map.getPitch()*Math.PI/180)*512*Math.pow(2,z)/(40075016*Math.cos(G[1]*Math.PI/180)),C=[];mk.map(function(m){return{m:m,p:map.project(m.m.getLngLat())}}).sort(function(a,b){return b.m.s-a.m.s||b.p.y-a.p.y}).forEach(function(q){var m=q.m,y=q.p.y-m.h*up,w=m.w||(m.w=m.e.offsetWidth||110),an=z<12||C.some(function(c){return Math.abs(c[0]-q.p.x)<(c[2]+w)/2+6&&Math.abs(c[1]-y)<32});m.m.setOffset([0,-m.h*up-4]);m.e.style.visibility=an?'hidden':'';if(!an)C.push([q.p.x,y,w])})}
var raf=0;map.on('move',function(){if((on||kh)&&!raf)raf=requestAnimationFrame(function(){raf=0;dat()})});
function nut(x,ch,f){var b=E('button','',x);b.setAttribute('aria-pressed',ch?'true':'false');b.onclick=f;return b}
function ve(){if(!pan){pan=E('section','gtp');sec.appendChild(pan)}pan.hidden=!on;sec.classList.toggle('gto',!!on);sec.classList.toggle('gtm',!!on&&mini);if(!on)return;var k=on,y=pan.querySelector('.gtd'),sy=y&&pan.__k===k?y.scrollTop:0,nr=pan.querySelector('.gtr'),sx=nr&&pan.__k===k?nr.scrollLeft:0;pan.__k=k;pan.textContent='';pan.setAttribute('aria-label',k.tt);
var h=E('div','gth'),d=E('div');d.appendChild(E('b','',k.tt));d.appendChild(E('span','',k.tp));h.appendChild(d);var x=E('button','',mini?'+':'–');x.setAttribute('aria-label',mini?'Mở khung':'Thu gọn khung');x.onclick=function(){mini=!mini;ve();map.easeTo({padding:pads(),duration:400})};h.appendChild(x);var q=E('button','gtx','×');q.setAttribute('aria-label','Tắt 3D');q.onclick=function(){A.off()};h.appendChild(q);pan.appendChild(h);if(mini)return;
var s=E('div','gtv');s.appendChild(nut('Nhìn nghiêng',kieu==='n',function(){kieu='n';bay(cur)}));s.appendChild(nut('Từ trên xuống',kieu==='t',function(){kieu='t';bay(cur)}));s.appendChild(nut('Xe chạy',xe,function(e){xe=!xe;e.currentTarget.setAttribute('aria-pressed',xe?'true':'false');lan()}));pan.appendChild(s);
var b=E('div','gtd'),r=E('div','gtr');r.appendChild(nut('Toàn cảnh',!cur,function(){bay(null)}));k.d.forEach(function(d){r.appendChild(nut(d[1],cur&&cur.d===d,function(){bay({d:d})}))});b.appendChild(r);
if(k.tin){var tb=E('dl','gti');k.tin.forEach(function(q){tb.appendChild(E('dt','',q[0]));tb.appendChild(E('dd','',q[1]))});b.appendChild(tb);var pn=E('p','gtng','Nguồn: ');k.ng.forEach(function(q,i){if(i)pn.appendChild(document.createTextNode(', '));var l=E('a','',q[0]);l.href=q[1];l.target='_blank';l.rel='noopener nofollow';pn.appendChild(l)});b.appendChild(pn)}
b.appendChild(E('h3','',k.f==='ap'?'Cầu và hầm, đi từ đâu tới đâu':'Các nhánh, đi từ đâu tới đâu'));var u=E('div','gtt');k.t.forEach(function(t){var a=nut('',cur&&cur.t===t,function(){bay({t:t})});a.appendChild(E('i','gt'+t[4]));var c=E('div');c.appendChild(E('b','',t[1]));c.appendChild(E('span','',t[2]));c.appendChild(E('em','',t[3]));a.appendChild(c);u.appendChild(a)});b.appendChild(u);b.appendChild(E('p','',k.g+' © OpenStreetMap, Overture Maps'));pan.appendChild(b);b.scrollTop=sy;var pr=r.querySelector('[aria-pressed=true]');if(ph())r.scrollLeft=pr?Math.max(0,pr.offsetLeft-60):sx;var tr=u.querySelector('[aria-pressed=true]');if(tr&&(tr.offsetTop<b.scrollTop||tr.offsetTop+tr.offsetHeight>b.scrollTop+b.clientHeight))b.scrollTop=tr.offsetTop-70}
/* lop cua minh nam tren cung; mo hinh Bcons tam an cho may nhe va khong ve trung cau metro */
function lop(){if(!on&&!kh||!map.getLayer('dnp3dg'))return;var o=map.getLayersOrder();if(o[o.length-1]!=='dnp3dg')map.moveLayer('dnp3dg');bc(false)}
function bc(v){if(map.getLayer('dnp3d')&&(map.getLayoutProperty('dnp3d','visibility')!=='none')!==v)map.setLayoutProperty('dnp3d','visibility',v?'visible':'none')}
map.on('styledata',lop);
function bat(k){if(on===k){bay(null);return}an();if(on)tat();on=k;mini=false;cur=null;kieu='n';var n=++seq,d=sec.querySelector('.bdg-dk button[aria-selected=true]');if(d)d.click();ve();pan.classList.add('ld');bay(null);load(k).then(function(a){if(on!==k||n!==seq)return;pan.classList.remove('ld');a.dark(A.dark());a.add();lop();net();nhan();lan();if(k.dau&&!cur){var cd=0,dc=function(){cd=1},ev=['mousedown','touchstart','wheel'];ev.forEach(function(e){map.on(e,dc)});setTimeout(function(){ev.forEach(function(e){map.off(e,dc)});if(!cd&&on===k&&n===seq&&!cur)bay({d:k.d.filter(function(d){return d[0]===k.dau})[0]},3200)},900)}}).catch(function(){if(on!==k||n!==seq)return;pan.classList.remove('ld');var s=pan.querySelector('.gth span');if(s)s.textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
function tat(){if(!on)return;var k=on;on=null;seq++;cur=null;clearTimeout(xt);if(k.api)k.api.remove();bc(true);pan.classList.remove('ld');ve();nhan()}
new MutationObserver(function(){if(on&&!ph()&&!mini&&sec.querySelector('.bdg-dk button[aria-selected=true]')){mini=true;ve()}}).observe(sec,{attributes:true,attributeFilter:['data-dk']});
/* cho tro ly goi: hien nut giao ngay tren du an dang xem, khong mo bang, xong thi an di. __nut3d.tai('tanvan') tai truoc; .hien('tanvan','nut',2600) bay toi; .an() tra lai */
function an(){if(!kh)return;var k=kh;kh=null;if(k.api){k.api.xe(false);k.api.remove()}bc(true);nhan()}
window.__nut3d={ds:function(){return K.map(function(k){return{i:k.i,n:k.n,d:k.d.map(function(d){return{ma:d[0],ten:d[1],toa:ll(k,d[2]),phong:d[4],huong:d[5],nghieng:d[6]}})}})},tai:function(i){var k=K.filter(function(k){return k.i===i})[0];return k?load(k):Promise.reject()},
hien:function(i,ma,ms){var k=K.filter(function(k){return k.i===i})[0];if(!k)return Promise.reject();var d=k.d.filter(function(d){return d[0]===(ma||'nut')})[0]||k.d[0];if(on===k){bay({d:d},ms);return Promise.resolve()}if(on)return Promise.reject();if(kh&&kh!==k)an();kh=k;return load(k).then(function(a){if(kh!==k)return;a.dark(A.dark());a.add();lop();a.tuyen([]);a.xe(xe);nhan();map.easeTo({center:ll(k,d[2]),zoom:d[4]-(ph()?.9:0),pitch:d[6],bearing:d[5],duration:ms||2600})},function(){if(kh===k)kh=null;throw 0})},an:an};
var toi=A.dark();new MutationObserver(function(){var d=A.dark(),k=on||kh;if(d===toi)return;toi=d;if(k&&k.api)k.api.dark(d)}).observe(sec,{attributes:true,attributeFilter:['class']});
sec.addEventListener('d3muc',function(e){if(on&&(!e.detail||e.detail.i!==on.i))tat()});A.hook.push(function(o){if(!o){an();tat()}else if((on||kh)&&(on||kh).api)(on||kh).api.dark(A.dark())});
sec.addEventListener('click',function(){if(on)setTimeout(function(){if(on&&(!A.on()||A.cur()!==on.i))tat()},0)});
/* c cua thanh Du an 3D tinh tu goc cua mo hinh Bcons */
K.forEach(function(k){A.add({tep:['ng-'+k.f+'-'+V+'.bin','lop-ng-'+V+'.js'],i:k.i,n:k.n,s:k.s,c:[(k.o[0]-G[0])*111319.49*Math.cos(G[1]*Math.PI/180),(G[1]-k.o[1])*110575],h:60,go:function(){bat(k)}})});
function dau(){var r=sec.querySelector('.d3r');if(!r)return;K.slice().reverse().forEach(function(k){var c=r.querySelector('[data-i='+k.i+']');if(c&&c!==r.firstChild)r.insertBefore(c,r.firstChild)})}
A.hook.push(function(o){if(o){setTimeout(dau,30);setTimeout(dau,350)}});
var q3=new URLSearchParams(location.search).get('3d');if(K.some(function(k){return k.i===q3})){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go(q3)},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__hoe)return;sec.__hoe=1;
var B='./assets/3d/',V='6',C=[106.7405035,10.8582242],F0=[106.7925,10.8935],api=null,D=null,job=null,on=false,seq=0,pan=null,mk=[];
var H={u:'Tây Bắc',r:'Đông Bắc',d:'Đông Nam',l:'Tây Nam'},HG={u:322,r:52,d:142,l:232},K={'1BR':[1,'1 phòng ngủ','1 WC'],'1BR+':[1,'1 phòng ngủ, 1 phòng làm việc','1 WC'],'2BR':[2,'2 phòng ngủ','2 WC'],'2BR+':[3,'2 phòng ngủ, 1 phòng làm việc','2 WC']};
/* tang: ma trong mo hinh (13 la tang 12A), 7 den 21 cung mot mat bang, cac tang con lai xem ban ve */
var TG=[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],AN=[['pc-hoanghon','Phối cảnh phía vườn'],['pc-hero','Phối cảnh mặt trước'],['pc-dem','Phối cảnh ban đêm'],['f1','Tầng 1 và cảnh quan'],['f12a','Vườn treo tầng 12A'],['f26','Tầng thượng 26'],['f6','Tầng 6'],['f22','Tầng 22'],['f23','Tầng 23'],['f24','Tầng 24'],['f25','Tầng 25'],['mau-j','Căn có sân vườn']];
var TT=[['Địa chỉ','218 Tam Bình, P. Tam Bình'],['Chủ đầu tư','Vạn Xuân Group'],['Quy mô','2 tháp, 25 tầng, 2 hầm'],['Khu đất','8.760,7 m²'],['Mật độ xây dựng','39,87%'],['Chiều cao','99,15 m'],['Sản phẩm','784 căn, gồm 556 căn hộ'],['Thang máy','10 thang'],['Thiết kế','Ong & Ong, cảnh quan Belt Collins'],['Vận hành','Savills'],['Bàn giao dự kiến','cuối năm 2029']];
var CN=[['Toàn dự án',[0,0],48,-22,62,330],['Hồ bơi tầng 26',[4,4],92,-38,48,105],['Vườn treo 12A',[4,8],44,-38,66,95],['Sảnh đón khách',[-20,-24],12,132,62,120]];
var c={t:0,f:10,u:'',pn:'',h:'',g:0};
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function get(u,b){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return b?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():r.json()})}
function load(){return job||(job=Promise.all([get('hoe-'+V+'t.bin',1),get('hoe-'+V+'.json'),window.dnpHoe?1:js(B+'lop-hoe-'+V+'.js')]).then(function(a){D=a[1];api=window.dnpHoe(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function so(n){return String(n).replace('.',',')}
function tn(f){return f===13?'12A':String(f)}
function im(n){return B+'hoe-'+n+'-'+D.v+'.webp'}
function ll(p){return[C[0]+p[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-p[1]/110575]}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.52)+30:90,left:0,right:0}:{top:70,bottom:40,left:sec.classList.contains('d3f')?0:236,right:o?(sec.clientWidth<1101?380:440):0}}
/* nhin thang vao mot diem o cao do h: tam ban do la noi tia nhin cham dat phia sau */
function xem(p,h,br,pt,d,t){var P=pt*Math.PI/180,b=br*Math.PI/180,s=h*Math.tan(P),q=pads(),vh=map.getCanvas().clientHeight,ds=(d+h/Math.cos(P))*(ph()?1.25:1),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(C[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:ll([p[0]+Math.sin(b)*s,p[1]-Math.cos(b)*s]),zoom:z,pitch:pt,bearing:br,duration:t===undefined?1500:t,padding:q})}
function canh(i,t){var v=CN[i];xem(v[1],v[2],v[3],v[4],v[5]*(i||sec.clientWidth>1300?1:ph()?1.4:1.12),t)}
function T(){return D.t[c.t===2?'B':'A']}
/* can co o tang nay khong: tang 12A khoi giua la vuon treo */
function co(u){return c.f>=7&&c.f<=21&&!(c.f===13&&(u[4]==='u'&&u[0]!=='01'||u[4]==='d'))}
function hop(u){return co(u)&&(!c.pn||K[u[1]][0]==c.pn)&&(!c.h||u[4]===c.h)}
function la(u){return u[0]===c.u}
function sang(){if(!api)return;var u=on&&c.t?T().u.filter(la)[0]:null;if(!u||!co(u)){api.chon(null);return}var y=api.H.Y;api.chon(u[6],y[c.f]+.1,y[c.f+1]-.1)}
function bayCan(){var u=T().u.filter(la)[0];if(!u||!co(u))return;var p=[0,0];u[6].forEach(function(q){p[0]+=q[0]/u[6].length;p[1]+=q[1]/u[6].length});var y=api.H.Y,h=(y[c.f]+y[c.f+1])/2,b=HG[u[4]]+180+(u[4]==='l'||u[4]==='d'?18:-18);xem(p,h,((b+180)%360+360)%360-180,62,ph()?95:80)}
function bayThap(t){xem(t===2?[38,-26]:[-26,24],46,t===2?-62:22,62,ph()?270:190)}
function opt(v,s,l){return'<option value="'+v+'"'+(String(v)===String(s)?' selected':'')+'>'+l+'</option>'}
function mid(q){var x=q.map(function(p){return p[0]}),y=q.map(function(p){return p[1]});return[(Math.min.apply(0,x)+Math.max.apply(0,x))/2,(Math.min.apply(0,y)+Math.max.apply(0,y))/2]}
function ve(){if(!pan){pan=E('section','hoe');pan.setAttribute('aria-label','Dự án Happy One Elite');sec.appendChild(pan);pan.addEventListener('click',bam);pan.addEventListener('change',doi);pan.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('g[data-u]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();chon(g.getAttribute('data-u'))}})}
pan.hidden=!on;sec.classList.toggle('hoeo',on);if(!on)return;var y=pan.querySelector('.hoe-b'),sy=y?y.scrollTop:0,gx=(pan.querySelector('.hoe-g')||{}).scrollLeft||0,s='<div class="hoe-h"><div><b>Happy One Elite</b><span>'+(D?'218 Tam Bình, P. Tam Bình':'Đang tải mô hình')+'</span></div><button type="button" data-x="dong" aria-label="Đóng khung dự án">×</button></div>';
if(D)s+='<div class="hoe-b"><div class="hoe-s" role="group" aria-label="Chọn khối">'+['Tổng thể','Tháp A','Tháp B'].map(function(n,i){return'<button type="button" data-t="'+i+'" aria-pressed="'+(i===c.t)+'">'+n+'</button>'}).join('')+'</div>'+(c.t?vThap():vTong())+'</div>';
pan.innerHTML=s;y=pan.querySelector('.hoe-b');if(y)y.scrollTop=sy;y=pan.querySelector('.hoe-g');if(y)y.scrollLeft=gx}
function vTong(){var g=AN[c.g],z=D.i[g[0]];return'<div class="hoe-w">'+CN.map(function(v,i){return'<button type="button" data-n="'+i+'">'+v[0]+'</button>'}).join('')+'</div><div class="hoe-n"><span>'+g[1]+'</span><button type="button" data-z="'+g[0]+'|'+g[1]+'">Phóng to</button></div><button type="button" class="hoe-p" data-z="'+g[0]+'|'+g[1]+'" aria-label="Phóng to '+g[1]+'"><img src="'+im(g[0])+'" width="'+z[0]+'" height="'+z[1]+'" alt="'+g[1]+'"></button><div class="hoe-g" style="margin-top:8px">'+AN.map(function(a,i){return'<button type="button" data-g="'+i+'" aria-pressed="'+(i===c.g)+'"><img src="'+im(a[0]+'-n')+'" alt="" loading="lazy">'+a[1]+'</button>'}).join('')+'</div><div class="hoe-c"><dl>'+TT.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div><p class="hoe-q">Nguồn: happy-one.vn, đối chiếu ngày 23/12/2026. Mô hình dựng theo mặt bằng từng tầng. Vị trí khớp ảnh vệ tinh, có thể lệch vài mét. Màu, cây và chiều cao từng tầng là gần đúng. Nhà xung quanh theo © OpenStreetMap, Overture Maps.</p>'}
function vThap(){var t=T(),n=c.t===2?'B':'A',i=TG.indexOf(c.f),z=t.w/392,s='<div class="hoe-f"><div class="hoe-t"><button type="button" data-x="xuong" aria-label="Xuống một tầng"'+(i?'':' disabled')+'>−</button><select data-s="f" aria-label="Tầng">'+TG.map(function(f){return opt(f,c.f,'Tầng '+tn(f))}).join('')+'</select><button type="button" data-x="len" aria-label="Lên một tầng"'+(i<TG.length-1?'':' disabled')+'>+</button></div>';
if(c.f<7||c.f>21){var k='f'+c.f,w=D.i[k],a='Mặt bằng tầng '+c.f;return s+'</div><div class="hoe-n"><span>'+a+'</span><button type="button" data-z="'+k+'|'+a+'">Phóng to</button></div><button type="button" class="hoe-p" data-z="'+k+'|'+a+'" aria-label="Phóng to '+a+'"><img src="'+im(k)+'" width="'+w[0]+'" height="'+w[1]+'" alt="'+a+'"></button><p class="hoe-q">'+(c.f<7?'Tầng 4 đến 6 là officetel.':'Tầng này có vài căn khác với tầng 7 đến 21, trong đó có căn kèm sân vườn.')+' Chạm vào bản vẽ để xem số căn và diện tích.</p>'}
var ok=t.u.filter(hop),su=t.u.filter(la)[0],pl=t.u.filter(co).length;if(su&&!co(su))su=null;
s+='<select data-s="pn" aria-label="Số phòng">'+opt('',c.pn,'Số phòng')+opt(1,c.pn,'1 phòng ngủ')+opt(2,c.pn,'2 phòng ngủ')+opt(3,c.pn,'2 ngủ, 1 làm việc')+'</select><select data-s="h" aria-label="Hướng">'+opt('',c.h,'Hướng')+['u','r','d','l'].filter(function(h){return t.u.some(function(u){return u[4]===h})}).map(function(h){return opt(h,c.h,H[h])}).join('')+'</select></div><div class="hoe-n"><span>'+(ok.length===pl?pl+' căn ở tầng '+tn(c.f):ok.length?ok.length+' căn phù hợp':'Không có căn phù hợp')+'</span>'+(c.pn||c.h?'<button type="button" data-x="boloc">Bỏ lọc</button>':'<button type="button" data-z="tang-'+n+'|Tháp '+n+'">Phóng to</button>')+'</div>';
s+='<div class="hoe-m"><svg viewBox="0 0 '+t.w+' '+t.h+'" role="group" aria-label="Mặt bằng tháp '+n+'"><image href="'+im('tang-'+n)+'" width="'+t.w+'" height="'+t.h+'"/>'+t.u.slice().sort(function(a,b){return(a===su)-(b===su)}).map(function(u){var m=mid(u[5]),y=hop(u),o=u===su,q=co(u);return'<g'+(q?' data-u="'+u[0]+'" tabindex="0" role="button" aria-label="Căn '+u[0]+', '+K[u[1]][1]+'"':'')+'><path d="M'+u[5].join('L')+'Z" fill="'+(o?'#D6332A':'#fff')+'" fill-opacity="'+(o?.16:y?.001:.8)+'" stroke="'+(o?'#D6332A':'none')+'" stroke-width="'+z*3+'"/>'+(q?'<circle cx="'+m[0]+'" cy="'+m[1]+'" r="'+z*(u[0]==='12A'?13:11.5)+'" fill="'+(o?'#D6332A':y?'#111':'#B9BCC2')+'"/><text x="'+m[0]+'" y="'+(m[1]+z*4.3)+'" text-anchor="middle" font-size="'+z*12+'" font-weight="700" fill="#fff" font-family="Inter,sans-serif">'+u[0]+'</text>':'')+'</g>'}).join('')+'</svg></div>';
if(su){var kx=K[su[1]],mz=D.i['mau-'+su[7]],l='Căn '+n+su[0];s+='<div class="hoe-c" data-card="1"><h4>Tháp '+n+', tầng '+tn(c.f)+', căn '+su[0]+'</h4><button type="button" class="hoe-z" data-z="mau-'+su[7]+'|'+l+'" aria-label="Phóng to thiết kế căn '+n+su[0]+'"><span>Phía này nhìn ra hướng '+H[su[4]]+'</span><img src="'+im('mau-'+su[7])+'" width="'+mz[0]+'" height="'+mz[1]+'" alt="Thiết kế căn '+n+su[0]+'"></button><p>Thiết kế mẫu của loại căn này. Chạm để phóng to.</p><dl><dt>Phòng</dt><dd>'+kx[1]+'</dd><dt>Nhà vệ sinh</dt><dd>'+kx[2]+'</dd><dt>Tim tường</dt><dd>'+so(su[2].toFixed(2))+' m²</dd>'+(su[3]?'<dt>Thông thủy</dt><dd>'+so(su[3].toFixed(2))+' m²</dd>':'')+'<dt>Hướng</dt><dd>'+H[su[4]]+'</dd></dl></div>'}
s+='<div class="hoe-l">'+ok.map(function(u){return'<button type="button" data-u="'+u[0]+'" aria-pressed="'+(u===su)+'"><b>Căn '+u[0]+'</b><span>'+K[u[1]][1]+', '+so(u[2].toFixed(2))+' m²</span><span>'+H[u[4]]+'</span></button>'}).join('')+'</div>';
return s+'<p class="hoe-q">Theo mặt bằng tầng điển hình đã công bố trên happy-one.vn. Diện tích ghi theo tim tường. Hướng tính theo vị trí tòa nhà trên bản đồ. Chưa có giá và tình trạng bán của từng căn.</p>'}
function chon(u){c.u=c.u===u?'':u;ve();sang();if(c.u){bayCan();var k=pan.querySelector('[data-card]'),b=pan.querySelector('.hoe-b');if(k)b.scrollTo({top:k.offsetTop-b.offsetTop-8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function tang(f){c.f=f;var u=c.t&&T().u.filter(la)[0];if(u&&!co(u))c.u='';ve();sang();if(c.u)bayCan()}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-t],[data-u],[data-g],[data-n],[data-z]');if(!b)return;var x=b.getAttribute('data-x'),v;if(x==='dong'){tat();map.easeTo({padding:pads(),duration:400});return}
if(x==='xuong')tang(TG[Math.max(0,TG.indexOf(c.f)-1)]);else if(x==='len')tang(TG[Math.min(TG.length-1,TG.indexOf(c.f)+1)]);else if(x==='boloc'){c.pn=c.h='';ve()}
else if((v=b.getAttribute('data-t'))!==null){if(+v===c.t)return;c.t=+v;c.u='';ve();pan.querySelector('.hoe-b').scrollTop=0;sang();if(c.t)bayThap(c.t);else canh(0)}
else if((v=b.getAttribute('data-u'))!==null)chon(v);else if((v=b.getAttribute('data-g'))!==null){c.g=+v;ve()}else if((v=b.getAttribute('data-n'))!==null)canh(+v);else if((v=b.getAttribute('data-z'))!==null)to(v.split('|'))}
function doi(e){var s=e.target.getAttribute('data-s');if(!s)return;if(s==='f'){tang(+e.target.value);return}c[s]=e.target.value;var u=T().u.filter(la)[0];if(u&&!hop(u)){c.u='';sang()}ve()}
/* xem anh lon: khung chung window.__xemanh, vuot qua lai het anh cua du an */
function mdt(o){var a=Math.min.apply(0,o),b=Math.max.apply(0,o);return so(a.toFixed(1))+(b-a>.05?' đến '+so(b.toFixed(1)):'')+' m²'}
function dsa(){var m={},o=[],l=AN.concat([['tang-A','Tháp A, tầng 7 đến 21'],['tang-B','Tháp B, tầng 7 đến 21']]);['A','B'].forEach(function(t){D.t[t].u.forEach(function(u){var k=String(u[7]).replace(/2$/,'');if(!m[k]){m[k]={n:K[u[1]][1],d:[],k:'mau-'+u[7]};o.push(k)}m[k].d.push(u[2])})});return l.concat(o.map(function(k){return[m[k].k,'Căn '+m[k].n+', '+mdt(m[k].d),1]}))}
function to(a){var l=dsa(),g=function(k){return k.replace(/2$/,'')},i=-1;l.forEach(function(x,j){if(x[0]===a[0])i=j});if(i<0&&/^mau-/.test(a[0]))l.forEach(function(x,j){if(/^mau-/.test(x[0])&&x[2]&&g(x[0])===g(a[0]))i=j});if(i<0){l.unshift(a);i=0}else if(l[i][2])l[i]=[a[0],a[1]];window.__xemanh(l.map(function(x){return{s:im(x[0]),t:im(x[0]+'-n'),n:x[1],w:D.i[x[0]][0],h:D.i[x[0]][1]}}),i,{ten:'Happy One Elite'})}
/* nhan hai thap */
var NT=[['Tháp A',[-34,20],104,1],['Tháp B',[42,-22],104,2]];
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on||!api)return;mk=NT.map(function(l){var e=E('button','d3l');e.type='button';e.appendChild(E('span','',l[0]));e.setAttribute('aria-label','Xem '+l[0]);e.onclick=function(x){x.stopPropagation();c.t=l[3];c.u='';ve();pan.querySelector('.hoe-b').scrollTop=0;sang();bayThap(l[3])};return{e:e,l:l,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l[1])).addTo(map)}});dat2()}
function dat2(){var z=map.getZoom(),up=Math.sin(map.getPitch()*Math.PI/180)*512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180));mk.forEach(function(m){m.m.setOffset([0,-m.l[2]*up-2]);m.e.style.visibility=z<16.4||c.u?'hidden':'';m.e.classList.toggle('on',c.t===m.l[3])})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat2()})});
/* ban do goc chi phong toi 18: xem can ho can gan hon */
var mz=0;function gan(){if(!mz&&map.getMaxZoom()<20){mz=map.getMaxZoom();map.setMaxZoom(20)}}
function bat(){gan();if(on&&D){c.t=0;c.u='';ve();sang();canh(0);return}on=true;c.t=0;c.u='';var n=++seq;ve();pan.classList.toggle('ld',!D);var m=map.getCenter(),xa=Math.hypot(m.lng-C[0],m.lat-C[1])>.03;canh(0,xa?0:1500);
load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.add();ve();sang();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.hoe-h span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
/* dong khung van giu mo hinh de xem; tat 3D hoac sang du an xa moi go */
function tat(){if(!on)return;on=false;seq++;c.u='';sang();ve();nhan()}
function go(){if(api){api.remove();if(A.nho())api=job=null}if(mz){map.setMaxZoom(mz);mz=0}}
/* du an moi nam ngay sau Lang Dai hoc, khoi phai cuon tim */
function dau(){var x=sec.querySelector('.d3r [data-i=hoe]'),p=x&&x.parentNode,l=p&&p.querySelector('[data-i=ldh]'),q=l?l.nextSibling:p&&p.firstChild;if(x&&q!==x)p.insertBefore(x,q)}
A.hook.push(function(o){if(o)[0,300,900].forEach(function(t){setTimeout(dau,t)});if(!o){tat();go()}else if(api)api.dark(A.dark())});
sec.addEventListener('click',function(e){if(on&&!(pan&&pan.contains(e.target)))setTimeout(function(){if(on&&(!A.on()||A.cur()!=='hoe')){tat();if(A.on()&&A.cur()!=='hoe')go()}},0)});
map.on('moveend',function(){if(!A.on())return;if(on&&A.cur()!=='hoe')tat();if(api&&!on&&A.cur()!=='hoe'){var m=map.getCenter();if(Math.hypot(m.lng-C[0],m.lat-C[1])>A.xa(.03,.013))go()}});
A.add({tep:['hoe-'+V+'t.bin','hoe-'+V+'.json','lop-hoe-'+V+'.js'],i:'hoe',n:'Happy One Elite',s:'2 tháp 25 tầng, 218 Tam Bình',c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180),(F0[1]-C[1])*110575],h:118,go:bat});
if(new URLSearchParams(location.search).get('3d')==='hoe'){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go('hoe')},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||sec.__ld)return;sec.__ld=1;
/* ban Du an 3D cu chua co ham them muc: tu chen nut vao thanh; ban moi co san thi khong dung doan nay */
if(!A.add)(function(){var c=null,l=null;function nut(){var r=sec.querySelector('.d3r');if(!r||!l||r.querySelector('[data-i='+l.i+']'))return;var b=document.createElement('button'),n=document.createElement('b'),d=document.createElement('span');b.type='button';b.setAttribute('data-i',l.i);b.setAttribute('aria-pressed','false');n.textContent=l.n;d.textContent=l.s;b.appendChild(n);b.appendChild(d);r.insertBefore(b,r.firstChild);
b.onclick=function(){var k=sec.querySelector('.d3k:not([hidden]) .d3k-h button');if(k)k.click();[].forEach.call(r.querySelectorAll('[data-i]'),function(e){e.setAttribute('aria-pressed',e===b?'true':'false')});c=l.i;l.go(l)}}
sec.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.d3r [data-i]');if(t&&t.getAttribute('data-i')!==l.i)c=null},true);
A.add=function(x){l=x;nut()};A.cur=function(){return c};A.go=function(i){A.start();var n=0,v=setInterval(function(){nut();var b=sec.querySelector('.d3r [data-i='+i+']');if(b&&map.getLayer('dnp3d')){clearInterval(v);b.click()}else if(n++>150)clearInterval(v)},100)};
A.hook.push(function(o){if(!o)c=null;else{setTimeout(nut,0);setTimeout(nut,300)}})})();
var B='./assets/3d/',V='27',O=[106.7925,10.8935],api=null,job=null,on=false,cur=null,mk=[],pan=null,mini=false,seq=0;
/* i ma, n ten, c tam (met dong, nam tinh tu goc), h do cao dat nhan, z muc phong, b huong nhin */
/* ten gon khi nhin xa hoac tren dien thoai */
var NG={sk:'Khoa học Sức khỏe',bk:'Bách khoa',iu:'Quốc tế',ktxa:'KTX khu A',ktxb:'KTX khu B',tn:'Khoa học Tự nhiên',cntt:'Công nghệ Thông tin',tv:'Thư viện',nv:'Xã hội và Nhân văn',uel:'Kinh tế - Luật',nl:'Nông Lâm',tt:'Thể dục Thể thao',an:'An ninh Nhân dân',nk:'Năng khiếu',vh:'Nhà Văn hóa SV',qp:'Quốc phòng - An ninh',st:'Suối Tiên',cong:'Cổng chính',hq:'Điều hành ĐHQG'},NN={sk:'KH Sức khỏe',tn:'KHTN',cntt:'CNTT',nv:'KHXH&NV',tt:'TDTT',an:'An ninh',uel:'Kinh tế Luật',ktxa:'KTX A',ktxb:'KTX B'},muon=null;
var L=[['cong','Cổng trục chính',[648,190],14,17,175],['sk','ĐH Khoa học Sức khỏe',[580,520],26,17.4,-20],['hoda','Hồ Đá',[250,1000],6,15.9,-15],['bk','ĐH Bách khoa',[1443,1469],34,17,-25],['iu','ĐH Quốc tế',[985,1752],34,17.4,-30],['ktxa','Ký túc xá khu A',[1700,1660],32,16.7,-40],['ktxb','Ký túc xá khu B',[-1246,1050],52,16.5,30],['tn','ĐH Khoa học Tự nhiên',[610,1960],26,16.9,-10],['cntt','ĐH Công nghệ Thông tin',[1195,2600],26,17.1,-30],['tv','Thư viện Trung tâm',[405,2610],28,17.2,10],['nv','ĐH Khoa học Xã hội và Nhân văn',[830,2600],28,17.2,-20],['hq','Nhà điều hành ĐHQG',[407,2712],34,17.2,-15],['uel','ĐH Kinh tế - Luật',[-1537,2520],40,17,25],['nl','ĐH Nông Lâm',[-40,2430],22,16.4,-10],['tt','ĐH Thể dục Thể thao',[400,2360],22,17.1,-10],['an','ĐH An ninh Nhân dân',[1400,2280],24,17,-25],['nk','Phổ thông Năng khiếu',[740,1700],22,17.4,-20],['vh','Nhà Văn hóa Sinh viên',[898,2029],24,17.2,-20],['qp','Trung tâm Quốc phòng - An ninh',[1060,330],18,17,-10]].map(function(a){return{i:a[0],n:a[1],c:a[2],h:a[3],z:a[4],b:a[5],t:NG[a[0]]||'',k:NN[a[0]]||'',v:/^(cong|hoda|tv|hq|nk|vh|qp|st|ktx)/.test(a[0])?1:0}});
function ll(c){return[O[0]+c[0]/(111319.49*Math.cos(O[1]*Math.PI/180)),O[1]-c[1]/110575]}
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(t==='button')e.type='button';if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function load(){return job||(job=Promise.all([fetch(B+'ldh-'+V+'t.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()}).then(function(D){D.B=D.B.filter(function(q){return!(q[2]===600&&Math.abs(q[3][0]-18000)<2000&&Math.abs(q[3][1]-18800)<2000)});return D}),window.dnp3dl?1:js(B+'lop-ldh-'+V+'.js')]).then(function(a){api=window.dnp3dl(map,a[0],{dark:A.dark(),shadow:sec.clientWidth<701?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function pads(){return ph()?{top:130,bottom:pan&&!pan.hidden?pan.offsetHeight+30:90,left:0,right:0}:{top:80,bottom:40,left:sec.classList.contains('d3f')?0:sec.classList.contains('tim-on')?354:250,right:pan&&!pan.hidden?mini?0:360:0}}
/* bay toi: khong chon truong nao thi nhin toan khu */
function bay(l){cur=l;var w=sec.clientWidth;map.easeTo(l?{center:ll(l.c),zoom:l.z-(ph()?.8:0),pitch:60,bearing:l.b,duration:1500,padding:pads()}:{center:ll([146,1700]),zoom:ph()?12.5:w<1100?13.4:13.82,pitch:ph()?48:54,bearing:ph()?-12:0,duration:1500,padding:pads()});ve();nhan()}
/* cho dat ten: [tang len xuong, lech ngang theo be rong], uu tien gan nhat */
var PB=20,VT=[];(function(){for(var b=-3;b<6;b+=.5)if(b!==-.5)[0,-.25,.25,-.44,.44].forEach(function(x){VT.push([b,x])});var g=function(p){return(p[0]<0?38-p[0]*31:p[0]*31)+Math.abs(p[1])*55};VT.sort(function(p,q){return g(p)-g(q)})})();
function hien(){return on||!!(A.on()&&map.getLayer('dnp3dl'))}
function nhan(){if(!hien()){mk.forEach(function(m){m.m.remove()});mk=[];return}if(!mk.length)mk=L.map(function(l){var e=E('button','d3l ldl'+(l.v?' ldv':'')),t=E('span','',l.n);e.appendChild(t);e.setAttribute('aria-label','Xem '+l.n);e.onclick=function(x){x.stopPropagation();if(on)bay(l);else{muon=l;A.go('ldh')}};return{e:e,t:t,l:l,b:0,w:{},m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l.c)).addTo(map)}}).sort(function(a,b){return a.l.v-b.l.v});dat()}
/* moi ten dung tren noc nha cua truong, co que noi xuong; dung cho nhau thi nang len tang tren chu khong giau ten truong.
   Vi tri nhan Bcons doc tu transform de khong bat trinh duyet do lai trang */
function dat(){if(!hien()||!mk.length)return;var z=map.getZoom(),pt=map.getPitch()*Math.PI/180,br=map.getBearing()*Math.PI/180,mp=40075016*Math.cos(O[1]*Math.PI/180)/(512*Math.pow(2,z)),up=Math.sin(pt)/mp,W=sec.clientWidth,H=sec.clientHeight,far=.5*H/Math.tan(.3217)*mp,c=map.getCenter(),cx=(c.lng-O[0])*111319.49*Math.cos(O[1]*Math.PI/180),cz=(O[1]-c.lat)*110575,gon=W<701||z<14.3,K=[],ST=W<701&&z<14.3?24:31;
if(!map.isMoving())PB=on&&W<701&&pan&&!pan.hidden?pan.offsetHeight+70:20;
[].forEach.call(sec.querySelectorAll(on?'.d3m':'.d3l:not(.ldl)'),function(e){if(e.style.visibility==='hidden'||e.style.display==='none')return;var q=/translate\((-?[\d.]+)px, ?(-?[\d.]+)px\)/.exec(e.style.transform);if(q)K.push([+q[1],+q[2],e.__w||(e.__w=e.offsetWidth),ST>24?30:26])});
var ds=[];mk.forEach(function(m){var l=m.l,g=gon&&l!==cur?W<701&&z<14.3?2:1:0;if(m.g!==g){m.g=g;m.t.textContent=g>1&&l.k||g&&l.t||l.n;m.e.classList.toggle('ldn',g>1)}var w=m.w[g]||(m.w[g]=m.e.offsetWidth||110),f=(l.c[0]-cx)*Math.sin(br)-(l.c[1]-cz)*Math.cos(br),d=far+Math.sin(pt)*f,q,y,hide=z<12||d<far*.12||!on&&d>7000||g>1&&l.v&&!l.k;
if(!hide){q=map.project(m.m.getLngLat());y=q.y-l.h*up*far/d;hide=q.x<-w||q.x>W+w||y<-20||y>H+160}
ds.push({m:m,l:l,w:w,q:q,y:y,d:d,hide:hide,n:0})});
/* ten dung rieng mot cho thi dat truoc, ten chen chuc dat sau vao cho trong gan nhat */
ds.forEach(function(p){if(!p.hide)ds.forEach(function(r){if(r!==p&&!r.hide&&Math.abs(r.q.x-p.q.x)<(r.w+p.w)/2&&Math.abs(r.y-p.y)<ST-1)p.n++})});ds.sort(function(p,r){return(r.l===cur)-(p.l===cur)||p.l.v-r.l.v||p.n-r.n});
ds.forEach(function(p){var m=p.m,l=p.l,w=p.w,q=p.q,y=p.y,d=p.d,hide=p.hide,b=0;
if(!hide){var ok=function(i){var v=VT[i],X=q.x+v[1]*w,Y=y-v[0]*ST+(v[0]<0?14:0);if(v[0]*ST>-ST&&v[0]<0)return false;return Y>(W<701?95:20)&&Y<H-PB&&!K.some(function(k){return Math.abs(k[0]-X)<(k[2]+w)/2+4&&Math.abs(k[1]-Y)<(k[3]||ST-1)})},T=l.v?12:VT.length;b=m.b;if(b>=T||!ok(b)||b&&(!map.isMoving()||ok(0))){for(b=0;b<T&&!ok(b);b++);if(b===T)hide=true}}
if(hide){m.b=0;if(m.h!==1){m.h=1;m.e.style.visibility='hidden'}return}
m.b=b;if(m.h!==0){m.h=0;m.e.style.visibility=''}var v=VT[b],lx=Math.round(v[1]*w),dn=v[0]<0?14:0,oy=-Math.round(l.h*up*far/d)-v[0]*ST-6+dn;if(m.o!==lx+'_'+oy){m.o=lx+'_'+oy;m.m.setOffset([lx,oy])};if(m.s!==b+'_'+w){m.s=b+'_'+w;m.e.classList.toggle('ldd',!!dn);m.e.style.setProperty('--s',(dn?-v[0]*ST-20:v[0]*ST+8)+'px');m.e.style.setProperty('--x',-lx+'px');m.e.style.zIndex=Math.max(1,5-Math.ceil(Math.abs(v[0])))}m.e.classList.toggle('on',l===cur);K.push([q.x+lx,y-v[0]*ST+dn,w])})}
map.on('moveend',dat);
/* dang keo thi chi xep lai ten 6 lan moi giay cho nhe may, dung tay thi xep lai cho dep */
var raf=0,luc=0;map.on('move',function(){if(!raf&&mk.length&&performance.now()-luc>160)raf=requestAnimationFrame(function(){raf=0;dat();luc=performance.now()})});
/* khung ben phai: chu giai va danh sach truong */
function ve(){if(!pan){pan=E('section','ldp');pan.setAttribute('aria-label','Quy hoạch Làng Đại học');sec.appendChild(pan)}pan.hidden=!on;sec.classList.toggle('ldo',on);sec.classList.toggle('ldm',on&&mini);if(!on)return;var y=pan.querySelector('.ldb'),sy=y?y.scrollTop:0;pan.textContent='';
var h=E('div','ldh');var d=E('div');d.appendChild(E('b','','Làng Đại học'));d.appendChild(E('span','','Quy hoạch Đại học Quốc gia, 643,7 ha'));h.appendChild(d);var x=E('button','',mini?'+':'–');x.setAttribute('aria-label',mini?'Mở khung':'Thu gọn khung');x.onclick=function(){mini=!mini;ve();map.easeTo({padding:pads(),duration:400})};h.appendChild(x);var q=E('button','ldx','×');q.setAttribute('aria-label','Đóng bảng');q.onclick=function(){tat();map.easeTo({padding:pads(),duration:400})};h.appendChild(q);pan.appendChild(h);if(mini)return;
var b=E('div','ldb'),g=E('ul','ldg');[['#587a3a','Rừng cây'],['#a29c6a','Đất trống, cỏ khô'],['#3c7f92','Mặt nước'],['#6f7376','Đường đang có'],['#d99a5b','Trục quy hoạch, chưa có đường'],['#ece4d2','Nhà đang có']].forEach(function(a){var i=E('li'),s=E('i');s.style.background=a[0];i.appendChild(s);i.appendChild(document.createTextNode(a[1]));g.appendChild(i)});
var r=E('div','ldr'),t=E('button','','Toàn khu');t.setAttribute('aria-pressed',cur?'false':'true');t.onclick=function(){bay(null)};r.appendChild(t);L.forEach(function(l){var a=E('button','',l.n);a.setAttribute('aria-pressed',l===cur?'true':'false');a.onclick=function(){bay(l)};r.appendChild(a)});var sl=E('div','ldsl');[["Quy mô","643,7 ha, 7 trường đại học thành viên. Sát bên còn có Đại học Nông Lâm."],["Sinh viên","Các trường ở Làng Đại học có hơn 110.000 sinh viên. Riêng Đại học Quốc gia có 107.132 sinh viên chính quy, năm 2026 tuyển mới 26.887 bạn."],["Chỗ ở","Ký túc xá đang có khoảng 33.000 bạn ở. Phần lớn các bạn còn lại thuê ngoài, ở với gia đình hoặc đi về trong ngày."],["Đi lại","11 tuyến xe buýt chở khoảng 43.000 lượt khách mỗi ngày. Có Metro số 1 ở phía Xa lộ Hà Nội."],["Mang lại gì cho người ở đây","Nhiều quán ăn, cửa hàng, việc làm quanh năm. Có hồ, cây xanh, đường rộng và Nhà Văn hóa Sinh viên hơn 3 ha."],["Mang lại gì cho nhà quanh đó","Mỗi năm học đều có lớp người thuê mới. Phòng trọ phổ biến từ 3,5 đến 4,8 triệu đồng một tháng. Căn 2 phòng ngủ ở Bcons City khoảng 7 đến 7,5 triệu, bốn bạn ở chung thì mỗi người dưới 2 triệu."]].forEach(function(x){var w=E('p');w.appendChild(E('b','',x[0]));w.appendChild(document.createTextNode(x[1]));sl.appendChild(w)});if(!document.getElementById('ldsl')){var zs=document.createElement('style');zs.id='ldsl';zs.textContent='#bdg .ldsl{margin:0 8px 12px;padding:0 0 12px;border-bottom:1px solid rgba(128,128,128,.2)}#bdg .ldsl p{margin:0 0 9px;font-size:14px;line-height:1.45;opacity:1}#bdg .ldsl b{display:block;font-weight:600}@media(max-width:700px){#bdg .ldsl{margin:10px 16px 12px}}';document.head.appendChild(zs)}if(ph()){b.appendChild(r);b.appendChild(sl);b.appendChild(g)}else{b.appendChild(sl);b.appendChild(r);b.appendChild(g)}
b.appendChild(E('p','','Số liệu lấy từ báo và trang trường, năm 2024 đến 2026. Đường đỏ là ranh Đại học Quốc gia theo Quyết định 790/QĐ-TTg năm 2023. Trường, ký túc xá, đường và hồ vẽ theo hiện trạng, không thêm nhà chưa xây. Nhà dân trong ranh không vẽ, vì khu này đang giải phóng mặt bằng. Đoạn cam đứt nét là trục quy hoạch chưa có đường. Số tầng nhà ngoài ranh, màu mái và vị trí từng cây là ước lượng. © OpenStreetMap, Overture Maps'));pan.appendChild(b);b.scrollTop=sy;var c=r.querySelector('[aria-pressed=true]');if(c&&ph())r.scrollLeft=c.offsetLeft-60}
/* lop cua minh luon nam tren lop 3D Bcons de mat dat khong che nha */
map.on('styledata',function(){if(!map.getLayer('dnp3dl'))return;var o=map.getLayersOrder();if(o.indexOf('dnp3dl')<o.indexOf('dnp3d'))map.moveLayer('dnp3dl')});
var bk=null,hn=0,tb=0;
/* mo du an Bcons thi Lang Dai hoc hien lam nen, khong nhan, khong khung, cay thua cho nhe; o xa nhu Bien Hoa thi khong tai */
function gan(){var c=map.getCenter();return Math.hypot((c.lng-O[0])*109300-146,(O[1]-c.lat)*110575-1650)<A.xa(6500,2200)}
function nen(){if(on||!A.on())return;if(!api&&!gan())return;load().then(function(a){if(on||!A.on())return;a.dark(A.dark());a.nen(true);a.add();nhan()}).catch(function(){})}
map.on('moveend',function(){if(on&&A.cur()!=='ldh')tat();if(A.nho()&&!on&&api&&map.getLayer('dnp3dl')&&!gan()){api.remove();api=job=null;nhan();return}if(!on&&A.on()&&!map.getLayer('dnp3dl')){clearTimeout(hn);hn=setTimeout(nen,500)}});
function bat(){var m0=muon;muon=null;if(on){bay(m0);return}on=true;mini=false;cur=null;var n=++seq,d=sec.querySelector('.bdg-dk button[aria-selected=true]');bk=null;if(d){bk=d;d.click()}ve();pan.classList.add('ld');bay(m0);load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.nen(false);a.add()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.ldh span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
function tat(){if(!on)return;on=false;seq++;cur=null;ve();nhan();if(A.on())nen();else if(api)api.remove();if(bk&&!ph()&&A.on()&&A.cur&&!A.cur()&&document.contains(bk)&&!sec.querySelector('.bdg-dk button[aria-selected=true]'))bk.click();bk=null}
/* nguoi xem mo tab khac ben phai thi khung thu gon, nhuong cho */
/* tab ben phai do may tu mo lai (khung Bcons vua dong) thi dong; nguoi xem tu bam moi nhuong cho */
sec.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('.bdg-dk'))tb=Date.now()},true);
new MutationObserver(function(){var d=on&&Date.now()-tb>800&&sec.querySelector('.bdg-dk button[aria-selected=true]');if(d){bk=d;d.click();return}if(on&&!ph()&&!mini&&sec.querySelector('.bdg-dk button[aria-selected=true]')){mini=true;bk=null;ve()}}).observe(sec,{attributes:true,attributeFilter:['data-dk']});
/* dat len dau thanh cho de thay */
function dau(){var c=sec.querySelector('.d3r [data-i=ldh]');if(c&&c.previousSibling)c.parentNode.insertBefore(c,c.parentNode.firstChild)}
A.hook.push(function(o){if(o)setTimeout(dau,0);if(!o){clearTimeout(hn);tat();if(api)api.remove();nhan()}else{if(api)api.dark(A.dark());if(!on){clearTimeout(hn);hn=setTimeout(nen,1200)}}});
/* chon du an khac trong thanh thi cat Lang Dai hoc di */
sec.addEventListener('click',function(){if(on)setTimeout(function(){if(on&&(!A.on()||A.cur()!=='ldh'))tat()},0)});
A.add({tep:['ldh-'+V+'t.bin','lop-ldh-'+V+'.js'],i:'ldh',n:'Làng Đại học',s:'Quy hoạch 643,7 ha',c:[146,1500],h:60,go:bat});
if(new URLSearchParams(location.search).get('3d')==='ldh'){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go('ldh')},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__gsl)return;sec.__gsl=1;
var B='./assets/3d/',V='6',C=[106.77502,10.88848],F0=[106.7925,10.8935],api=null,D=null,job=null,on=false,seq=0,pan=null,mk=[];
var H={45:'Đông Bắc',90:'Đông',135:'Đông Nam',225:'Tây Nam',270:'Tây',315:'Tây Bắc'};
/* loai can: ma loc, phong, nha ve sinh (doc tu ban thiet ke) */
var K={S:['s','Studio','1 WC'],'1A':['1','1 phòng ngủ, 1 phòng nhỏ','1 WC'],'1B':['1','1 phòng ngủ, 1 phòng nhỏ','1 WC'],'1C':['1','1 phòng ngủ, 1 phòng nhỏ','1 WC'],'2A':['2','2 phòng ngủ','1 WC'],'2B':['2','2 phòng ngủ','2 WC'],'2C':['2','2 phòng ngủ','1 WC'],'2D':['2','2 phòng ngủ','2 WC'],'2E':['2','2 phòng ngủ','2 WC'],'2F':['2','2 phòng ngủ','2 WC'],'2G':['2','2 phòng ngủ','2 WC'],'2P':['2p','2 phòng ngủ, 1 phòng nhỏ','2 WC'],'3A':['3','3 phòng ngủ','2 WC'],'3B':['3','3 phòng ngủ','2 WC']},LP=[['s','Studio'],['1','1 ngủ, 1 nhỏ'],['2','2 phòng ngủ'],['2p','2 ngủ, 1 nhỏ'],['3','3 phòng ngủ']];
/* thap: ma, tang tren cung, tam, huong nhin, ghi chu */
var TH=[0,['1',28,[40,13],-42,96.95],['2',28,[-11,50],-60,96.95],['3A',40,[-42,-6],-150,137.15],['3B',40,[-7,-42],150,137.15]];
var AN=[['that','Ảnh chụp tháng 9/2026'],['that-ho','Hồ bơi, ảnh chụp thực tế'],['pc','Phối cảnh toàn dự án'],['vuon','Tầng 3: vườn và hồ bơi'],['tret','Tầng trệt và đường nội bộ'],['f20','Tầng 20: vườn và cầu nối'],['pc-ho','Phối cảnh hồ bơi'],['pc-cong','Phối cảnh cổng chính'],['pc-vien','Phối cảnh phố thương mại']];
var TT=[['Vị trí','góc Quốc lộ 1K và GS1, P. Đông Hòa'],['Chủ đầu tư','TBS Land'],['Quy mô','2 tháp 28 tầng, 2 tháp 40 tầng'],['Tầng hầm','2 hầm'],['Khu đất','khoảng 1,32 ha'],['Sản phẩm','1.296 căn'],['Tiện ích','68 tiện ích'],['Giấy phép xây dựng','số 1713, ngày 09/05/2023'],['Bàn giao','bắt đầu từ 31/10/2026']];
var CN=[['Toàn dự án',[0,0],56,-48,66,330],['Hồ bơi tầng 3',[6,4],14,-135,38,105],['Cầu nối tầng 20',[-24,-24],66,135,66,85],['Góc Quốc lộ 1K',[34,34],14,-38,70,150]];
var c={t:0,f:12,u:'',pn:'',h:'',g:0};
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function get(u,b){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return b?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():r.json()})}
function load(){return job||(job=Promise.all([get('gsl-'+V+'t.bin',1),get('gsl-'+V+'.json'),window.dnpGsl?1:js(B+'lop-gsl-'+V+'-shared.js')]).then(function(a){D=a[1];api=window.dnpGsl(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function so(n){return String(n).replace('.',',')}
function tn(f){return f===4?'4 (3A)':String(f)}
function kt(n){return n[0]===n[1]?so(n[0].toFixed(2)):so(n[0].toFixed(2))+' đến '+so(n[1].toFixed(2))}
function bn(){return c.f<9?0:1}
function dt(u,i){var a=u[7][c.f===4?0:c.f<9?1:2];return kt(a.slice(i,i+2))+' m²'}
function lo(u){return K[u[1+bn()].slice(0,2)]||K.S}
/* tang co ban ve rieng */
function bve(){var k=TH[c.t][0];return c.f===3?'f3-'+k:c.f===TH[c.t][1]?'f'+c.f+'-'+k:c.f===20&&c.t>2?'f20':''}
function tgs(){for(var a=[],i=3;i<=TH[c.t][1];i++)a.push(i);return a}
function im(n){return B+'gsl-'+n+'-'+D.v+'.webp'}
function ll(p){return[C[0]+p[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-p[1]/110575]}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.52)+30:90,left:0,right:0}:{top:70,bottom:40,left:sec.classList.contains('d3f')?0:236,right:o?(sec.clientWidth<1101?380:440):0}}
/* nhin thang vao mot diem o cao do h: tam ban do la noi tia nhin cham dat phia sau */
function xem(p,h,br,pt,d,t){var P=pt*Math.PI/180,b=br*Math.PI/180,s=h*Math.tan(P),q=pads(),vh=map.getCanvas().clientHeight,ds=(d+h/Math.cos(P))*(ph()?1.25:1),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(C[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:ll([p[0]+Math.sin(b)*s,p[1]-Math.cos(b)*s]),zoom:z,pitch:pt,bearing:br,duration:t===undefined?1500:t,padding:q})}
function canh(i,t){var v=CN[i];xem(v[1],v[2],v[3],v[4],v[5]*(i?1:ph()?1.95:sec.clientWidth>1300?1.05:1.15),t)}
function T(){return D.t[TH[c.t][0]]}
function co(){return !bve()}
function hop(u){return co()&&(!c.pn||lo(u)[0]===c.pn)&&(!c.h||u[4]==c.h)}
function la(u){return u[0]===c.u}
function sang(){if(!api)return;var u=on&&c.t?T().u.filter(la)[0]:null;if(!u||!co()){api.chon(null);return}var y=api.H.Y;api.chon(u[6],y[c.f]+.1,y[c.f+1]-.1)}
function bayCan(){var u=T().u.filter(la)[0];if(!u||!co())return;var p=[0,0];u[6].forEach(function(q){p[0]+=q[0]/u[6].length;p[1]+=q[1]/u[6].length});var y=api.H.Y,h=(y[c.f]+y[c.f+1])/2,m=TH[c.t][2],a=u[4]*Math.PI/180,vao=Math.sin(a)*m[0]-Math.cos(a)*m[1]<0,b=u[4]+180+(c.t===2?-16:16);xem(p,h,((b+180)%360+360)%360-180,vao?52:62,vao?48:ph()?95:80)}
function bayThap(t){var h=TH[t];xem(h[2],h[4]*.5,h[3],64,(ph()?2.3:1.75)*h[4])}
function opt(v,s,l){return'<option value="'+v+'"'+(String(v)===String(s)?' selected':'')+'>'+l+'</option>'}
function mid(q){var x=q.map(function(p){return p[0]}),y=q.map(function(p){return p[1]});return[(Math.min.apply(0,x)+Math.max.apply(0,x))/2,(Math.min.apply(0,y)+Math.max.apply(0,y))/2]}
function ve(){if(!pan){pan=E('section','gsl');pan.setAttribute('aria-label','Dự án Green Skyline');sec.appendChild(pan);pan.addEventListener('click',bam);pan.addEventListener('change',doi);pan.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('g[data-u]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();chon(g.getAttribute('data-u'))}})}
pan.hidden=!on;sec.classList.toggle('gslo',on);if(!on)return;var y=pan.querySelector('.gsl-b'),sy=y?y.scrollTop:0,gx=(pan.querySelector('.gsl-g')||{}).scrollLeft||0,mx=pan.getAttribute('data-t')==c.t&&(pan.querySelector('.gsl-m')||{}).scrollLeft||0,s='<div class="gsl-h"><div><b>Green Skyline</b><span>'+(D?'Quốc lộ 1K, P. Đông Hòa (Dĩ An)':'Đang tải mô hình')+'</span></div><button type="button" data-x="dong" aria-label="Đóng khung dự án">×</button></div>';
if(D)s+='<div class="gsl-b"><div class="gsl-s" role="group" aria-label="Chọn khối">'+['Tổng thể','T1','T2','T3A','T3B'].map(function(n,i){return'<button type="button" data-t="'+i+'" aria-pressed="'+(i===c.t)+'">'+n+'</button>'}).join('')+'</div>'+(c.t?vThap():vTong())+'</div>';
pan.innerHTML=s;y=pan.querySelector('.gsl-b');if(y)y.scrollTop=sy;y=pan.querySelector('.gsl-g');if(y)y.scrollLeft=gx;y=pan.querySelector('.gsl-m');if(y)y.scrollLeft=mx;pan.setAttribute('data-t',c.t)}
function vTong(){var g=AN[c.g],z=D.i[g[0]];return'<div class="gsl-w">'+CN.map(function(v,i){return'<button type="button" data-n="'+i+'">'+v[0]+'</button>'}).join('')+'</div><div class="gsl-n"><span>'+g[1]+'</span><button type="button" data-z="'+g[0]+'|'+g[1]+'">Phóng to</button></div><button type="button" class="gsl-p" data-z="'+g[0]+'|'+g[1]+'" aria-label="Phóng to '+g[1]+'"><img src="'+im(g[0])+'" width="'+z[0]+'" height="'+z[1]+'" alt="'+g[1]+'"></button><div class="gsl-g" style="margin-top:8px">'+AN.map(function(a,i){return'<button type="button" data-g="'+i+'" aria-pressed="'+(i===c.g)+'"><img src="'+im(a[0]+'-n')+'" alt="" loading="lazy">'+a[1]+'</button>'}).join('')+'</div><div class="gsl-c"><dl>'+TT.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div><p class="gsl-q">Mặt bằng, thiết kế căn và ảnh do chủ đầu tư TBS Land phát hành. Thông tin đối chiếu trên trang dự án ngày 23/12/2026. Vị trí khớp ảnh vệ tinh, có thể lệch vài mét. Màu, cây và chiều cao từng tầng là gần đúng. Nhà xung quanh theo © OpenStreetMap, Overture Maps.</p>'}
function vThap(){var t=T(),n='T'+TH[c.t][0],q=tgs(),i=q.indexOf(c.f),dai=t.w>2000,z=t.w/(dai?700:392),bv=bve(),s='<div class="gsl-f"><div class="gsl-t"><button type="button" data-x="xuong" aria-label="Xuống một tầng"'+(i?'':' disabled')+'>−</button><select data-s="f" aria-label="Tầng">'+q.map(function(f){return opt(f,c.f,'Tầng '+tn(f))}).join('')+'</select><button type="button" data-x="len" aria-label="Lên một tầng"'+(i<q.length-1?'':' disabled')+'>+</button></div>';
if(bv){var w=D.i[bv],a='Tháp '+n+', tầng '+c.f;return s+'</div><div class="gsl-n"><span>'+a+'</span><button type="button" data-z="'+bv+'|'+a+'">Phóng to</button></div><button type="button" class="gsl-p gsl-pl" data-z="'+bv+'|'+a+'" aria-label="Phóng to '+a+'"><img src="'+im(bv)+'" width="'+w[0]+'" height="'+w[1]+'" alt="Mặt bằng '+a+'"></button><p class="gsl-q">'+(c.f===3?(c.t===2?'Tầng 3 có 7 căn và khu tiện ích chung.':'Các căn tầng 3 có sân vườn riêng.'):c.f===20?'Tầng 20 không có căn hộ. Đây là vườn, sân tập và cầu nối hai tháp T3A, T3B.':c.t===1?'Tầng trên cùng có 5 căn penthouse.':'Tầng trên cùng là các căn Deluxe diện tích lớn.')+(c.f===20?'':' Trên bản vẽ: GFA là diện tích tim tường, NFA là diện tích thông thủy'+(c.f===3?', GA là sân vườn':'')+'.')+' Chạm vào bản vẽ để phóng to.</p>'}
var ok=t.u.filter(hop),su=t.u.filter(la)[0],k='tang-'+TH[c.t][0]+'-'+bn();
s+='<select data-s="pn" aria-label="Loại căn">'+opt('',c.pn,'Loại căn')+LP.filter(function(p){return t.u.some(function(u){return lo(u)[0]===p[0]})}).map(function(p){return opt(p[0],c.pn,p[1])}).join('')+'</select><select data-s="h" aria-label="Hướng">'+opt('',c.h,'Hướng')+[270,315,45,90,135,225].filter(function(h){return t.u.some(function(u){return u[4]===h})}).map(function(h){return opt(h,c.h,H[h])}).join('')+'</select></div><div class="gsl-n"><span>'+(ok.length===t.u.length?ok.length+' căn ở tầng '+tn(c.f):ok.length?ok.length+' căn phù hợp':'Không có căn phù hợp')+'</span>'+(c.pn||c.h?'<button type="button" data-x="boloc">Bỏ lọc</button>':'<button type="button" data-z="'+k+'|Tháp '+n+', tầng '+(bn()?'9 trở lên':'4 đến 8')+'">Phóng to</button>')+'</div>';
s+='<div class="gsl-m'+(dai?' dai':'')+'"><svg viewBox="0 0 '+t.w+' '+t.h+'" role="group" aria-label="Mặt bằng tháp '+n+'"><image href="'+im(k)+'" width="'+t.w+'" height="'+t.h+'"/>'+t.u.slice().sort(function(a,b){return(a===su)-(b===su)}).map(function(u){var m=mid(u[5]),y=hop(u),o=u===su;return'<g data-u="'+u[0]+'" tabindex="0" role="button" aria-label="Căn '+u[0]+', '+lo(u)[1]+'"><path d="M'+u[5].join('L')+'Z" fill="'+(o?'#D6332A':'#fff')+'" fill-opacity="'+(o?.14:y?.001:.8)+'" stroke="'+(o?'#D6332A':'none')+'" stroke-width="'+z*3+'"/><circle cx="'+m[0]+'" cy="'+m[1]+'" r="'+z*13+'" fill="'+(o?'#D6332A':y?'#111':'#B9BCC2')+'"/><text x="'+m[0]+'" y="'+(m[1]+z*5)+'" text-anchor="middle" font-size="'+z*14+'" font-weight="700" fill="#fff" font-family="Inter,sans-serif">'+u[0]+'</text></g>'}).join('')+'</svg></div>';
if(su){var kx=lo(su),mk0='mau-'+su[1+bn()]+su[3],mz=D.i[mk0],l='Căn '+n+'.'+su[0];s+='<div class="gsl-c" data-card="1"><h4>Tháp '+n+', tầng '+tn(c.f)+', căn '+su[0]+'</h4><button type="button" class="gsl-z" data-z="'+mk0+'|'+l+'" aria-label="Phóng to thiết kế '+l+'"><span>Phía này nhìn ra hướng '+H[su[4]]+'</span><img src="'+im(mk0)+'" width="'+mz[0]+'" height="'+mz[1]+'" alt="Thiết kế '+l+'"></button><p>Thiết kế mẫu của loại căn này. Chạm để phóng to.</p><dl><dt>Phòng</dt><dd>'+kx[1]+'</dd><dt>Nhà vệ sinh</dt><dd>'+kx[2]+'</dd><dt>Tim tường</dt><dd>'+dt(su,0)+'</dd><dt>Thông thủy</dt><dd>'+dt(su,2)+'</dd><dt>Hướng</dt><dd>'+H[su[4]]+'</dd></dl></div>'}
s+='<div class="gsl-l">'+ok.map(function(u){return'<button type="button" data-u="'+u[0]+'" aria-pressed="'+(u===su)+'"><b>Căn '+u[0]+'</b><span>'+lo(u)[1]+'<br>'+dt(u,0)+'</span><span>'+H[u[4]]+'</span></button>'}).join('')+'</div>';
return s+'<p class="gsl-q">Mặt bằng ghép từ thiết kế từng loại căn do TBS Land phát hành, đặt theo bản vẽ tầng. Danh sách ghi diện tích tim tường. Căn ghi khoảng diện tích là do chủ đầu tư chỉ công bố khoảng. Hướng tính theo vị trí tòa nhà trên bản đồ. Chưa có giá và tình trạng bán của từng căn.</p>'}
function chon(u){c.u=c.u===u?'':u;ve();sang();if(c.u){bayCan();var mm=pan.querySelector('.gsl-m.dai'),uu=T().u.filter(la)[0];if(mm)mm.scrollLeft=mid(uu[5])[0]/T().w*mm.scrollWidth-mm.clientWidth/2;var k=pan.querySelector('[data-card]'),b=pan.querySelector('.gsl-b');if(k)b.scrollTo({top:k.offsetTop-b.offsetTop-8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function cho(){if(c.t){c.f=Math.min(c.f,TH[c.t][1]-(c.f>TH[c.t][1]?1:0));if(!T().u.some(function(u){return u[4]==c.h}))c.h='';if(!T().u.some(function(u){return lo(u)[0]===c.pn}))c.pn=''}}
function tang(f){c.f=f;var u=c.t&&T().u.filter(la)[0];if(u&&!co())c.u='';ve();sang();if(c.u)bayCan()}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-t],[data-u],[data-g],[data-n],[data-z]');if(!b)return;var x=b.getAttribute('data-x'),v;if(x==='dong'){tat();map.easeTo({padding:pads(),duration:400});return}
if(x==='xuong')tang(Math.max(3,c.f-1));else if(x==='len')tang(Math.min(TH[c.t][1],c.f+1));else if(x==='boloc'){c.pn=c.h='';ve()}
else if((v=b.getAttribute('data-t'))!==null){if(+v===c.t)return;c.t=+v;c.u='';cho();ve();pan.querySelector('.gsl-b').scrollTop=0;sang();if(c.t)bayThap(c.t);else canh(0)}
else if((v=b.getAttribute('data-u'))!==null)chon(v);else if((v=b.getAttribute('data-g'))!==null){c.g=+v;ve()}else if((v=b.getAttribute('data-n'))!==null)canh(+v);else if((v=b.getAttribute('data-z'))!==null)to(v.split('|'))}
function doi(e){var s=e.target.getAttribute('data-s');if(!s)return;if(s==='f'){tang(+e.target.value);return}c[s]=e.target.value;var u=T().u.filter(la)[0];if(u&&!hop(u)){c.u='';sang()}ve()}
/* xem anh lon: khung chung window.__xemanh, vuot qua lai het anh cua du an */
function mdt(o){var a=Math.min.apply(0,o),b=Math.max.apply(0,o);return so(a.toFixed(1))+(b-a>.05?' đến '+so(b.toFixed(1)):'')+' m²'}
function dsa(){var m={},o=[],l=AN.slice(),q={};TH.slice(1).forEach(function(h){var n=h[0];[['f3-'+n,'Tháp T'+n+', tầng 3'],['tang-'+n+'-0','Tháp T'+n+', tầng 4 đến 8'],['tang-'+n+'-1','Tháp T'+n+', tầng 9 trở lên'],['f'+h[1]+'-'+n,'Tháp T'+n+', tầng '+h[1]]].forEach(function(x){if(D.i[x[0]])l.push(x)});D.t[n].u.forEach(function(u){[1,2].forEach(function(j){var e=u[j],p=K[e.slice(0,2)]||K.S;if(!D.i['mau-'+e+u[3]])return;if(!m[e]){m[e]={n:p[1],d:[],k:'mau-'+e+u[3]};o.push(e)}u[7][j].slice(0,2).forEach(function(z){if(z)m[e].d.push(z)})})})});return l.concat(o.sort().map(function(k){return[m[k].k,(m[k].n==='Studio'?'Studio':'Căn '+m[k].n)+(m[k].d.length?', '+mdt(m[k].d):''),1]}))}
function to(a){var l=dsa(),g=function(k){return k.replace(/l$/,'')},i=-1;l.forEach(function(x,j){if(x[0]===a[0])i=j});if(i<0&&/^mau-/.test(a[0]))l.forEach(function(x,j){if(/^mau-/.test(x[0])&&x[2]&&g(x[0])===g(a[0]))i=j});if(i<0){l.unshift(a);i=0}else if(l[i][2])l[i]=[a[0],a[1]];window.__xemanh(l.map(function(x){return{s:im(x[0]),t:im(x[0]+'-n'),n:x[1],w:D.i[x[0]][0],h:D.i[x[0]][1]}}),i,{ten:'Green Skyline'})}
/* nhan bon thap */
var NT=[1,2,3,4].map(function(i){return['Tháp T'+TH[i][0],TH[i][2],TH[i][4]+7,i]});
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on||!api)return;mk=NT.map(function(l){var e=E('button','d3l');e.type='button';e.appendChild(E('span','',l[0]));e.setAttribute('aria-label','Xem '+l[0]);e.onclick=function(x){x.stopPropagation();c.t=l[3];c.u='';cho();ve();pan.querySelector('.gsl-b').scrollTop=0;sang();bayThap(l[3])};return{e:e,l:l,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l[1])).addTo(map)}});dat2()}
function dat2(){var z=map.getZoom(),P=map.getPitch()*Math.PI/180,k=512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180)),cao=.5*map.getCanvas().clientHeight/Math.tan(.3217);mk.forEach(function(m){var h=m.l[2]*k,xa=cao-h*Math.cos(P);m.m.setOffset([0,xa>cao*.15?-h*Math.sin(P)*cao/xa-2:-9999]);m.e.style.visibility=z<16||c.u||(c.t&&c.t!==m.l[3])?'hidden':'';m.e.classList.toggle('on',c.t===m.l[3])})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat2()})});
/* ban do goc chi phong toi 18: xem can ho can gan hon */
var mz=0;function gan(){if(map.getMaxZoom()<20){if(!mz)mz=map.getMaxZoom();map.setMaxZoom(20)}}
function bat(){gan();setTimeout(function(){if(on)gan()},60);if(on&&D&&map.getLayer('dnpgsl')){c.t=0;c.u='';ve();sang();canh(0);return}on=true;c.t=0;c.u='';var n=++seq;ve();pan.classList.toggle('ld',!D);var m=map.getCenter(),xa=Math.hypot(m.lng-C[0],m.lat-C[1])>.03;canh(0,xa?0:1500);
load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.add();ve();sang();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.gsl-h span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
/* dong khung van giu mo hinh de xem; tat 3D hoac sang du an xa moi go */
function tat(){if(!on)return;on=false;seq++;c.u='';sang();ve();nhan()}
function go(){if(api){api.remove();if(A.nho())api=job=null}map.triggerRepaint();tra()}
/* Happy One Elite cung can phong toi 20: dang xem du an do thi de nguyen */
function tra(){if(mz&&!on&&!(A.on()&&A.cur()==='hoe')){map.setMaxZoom(mz);mz=0}}
/* du an moi nam ngay sau Lang Dai hoc, khoi phai cuon tim */
function dau(){var x=sec.querySelector('.d3r [data-i=gsl]'),p=x&&x.parentNode,l=p&&p.querySelector('[data-i=ldh]'),q=l?l.nextSibling:p&&p.firstChild;if(x&&q!==x)p.insertBefore(x,q)}
var pending=false,retryAt=0,lastCheck=0;
function distanceGsl(){var m=map.getCenter();return Math.hypot((m.lng-C[0])*109300,(m.lat-C[1])*110575)}
function nearGsl(){return map.getZoom()>=12&&distanceGsl()<A.xa(6500,1300)}
function syncGsl(){
 if(!A.on()){tra();return}
 if(on&&A.cur()!=='gsl')tat();
 if(on){gan();return}
 tra();
 if(map.getLayer('dnpgsl')){if(map.getZoom()<11.5||distanceGsl()>A.xa(7800,1700))go();return}
 if(pending||Date.now()<retryAt||!nearGsl())return;
 pending=true;
 load().then(function(a){
  pending=false;
  if(A.on()&&!on&&nearGsl()&&!map.getLayer('dnpgsl')){a.dark(A.dark());a.add();map.triggerRepaint()}
 }).catch(function(){pending=false;retryAt=Date.now()+5000});
}
A.hook.push(function(o){if(!o){tat();go();return}
 [0,300,900].forEach(function(t){setTimeout(dau,t)});
 if(api)api.dark(A.dark());syncGsl()
});
sec.addEventListener('d3muc',function(e){if(!e.detail||e.detail.i!=='gsl'){tat();syncGsl()}});
map.on('move',function(){if(!on&&A.on()&&!pending&&Date.now()-lastCheck>180){lastCheck=Date.now();if(!map.getLayer('dnpgsl'))syncGsl()}});
map.on('moveend',syncGsl);
map.on('style.load',syncGsl);
A.add({i:'gsl',n:'Green Skyline',s:'4 tháp 28 và 40 tầng, Quốc lộ 1K, Dĩ An',c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180),(F0[1]-C[1])*110575],h:152,tep:['gsl-'+V+'t.bin','lop-gsl-'+V+'-shared.js'],go:bat});
if(new URLSearchParams(location.search).get('3d')==='gsl'){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go('gsl')},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__tt)return;sec.__tt=1;
var B='./assets/3d/',V='6',C=[106.7235,10.776],F0=[106.7925,10.8935],api=null,D=null,job=null,on=false,seq=0,pan=null,mk=[],c={p:'',b:-1};
var TS=['','Đã xây','Đang xây','Chưa xây'];
/* du an: i ma, n ten, s dong phu, k khoa trong mo hinh, x goc nhin [dong,nam,cao,huong,nghieng,xa], b toa [ten,mo ta,trang thai,ten khoi], d so lieu, g ghi chu */
var P=[
{i:'empire',n:'Empire City',s:'14,5 ha, nhiều khu đã bàn giao',a:'Khu 2b, P. An Khánh',k:['emp'],x:[-930,800,70,-28,62,860],r:430,h:380,
b:[['Linden','2 tháp 34 tầng, 510 căn, bàn giao 2020',1,['Linden','Linden, khối thấp']],['Tilia','2 tháp 30 tầng, bàn giao 2021',1,['Tilia']],['Cove','16 tầng, 136 căn, đã bàn giao',1,['Cove']],['Narra','2 tháp 29 tầng, 278 căn, dự kiến xong 2028',2,['Narra','Narra, khối đế','Narra, khối nối']],['Khu nhà ở kế bên Narra','Theo quy hoạch',3,['Khu nhà ở quy hoạch']],['Empire 88 Tower','88 tầng, cao 333 m',3,['Empire 88 Tower']],['Khối thương mại','Hai tháp và phần đế theo quy hoạch',3,['Tháp thương mại quy hoạch','Khối đế thương mại']]],
d:[['Khu đất','khoảng 14,5 ha, 11 lô'],['Chủ đầu tư','Liên doanh Thành phố Đế Vương'],['Thành viên','Keppel, Tiến Phước, Gaw Capital, Trần Thái']],
g:'Nguồn: empirecityland.com, empirecityvn.com, theconnect.vn. Vị trí và hình dáng các khối chưa xây dựa theo phối cảnh. Chiều cao hai tháp thương mại là ước lượng.'},
{i:'metropole',n:'The Metropole',s:'7,6 ha, sát cầu Ba Son',a:'Khu 1, P. An Khánh',k:['met'],x:[-1096,-235,45,-32,62,540],r:300,h:210,
b:[['Galleria','3 tháp 12 tầng, 456 căn, đã bàn giao',1,['Galleria']],['Crest','Nhà ở 24 tầng, đã bàn giao',1,['Crest, khối nhà ở']],['The Mett','Văn phòng 24 tầng',1,['Crest, văn phòng The Mett']],['The Hallmark','Văn phòng 30 tầng',1,['Crest, văn phòng The Hallmark']],['Opera','2 tháp 24 tầng, đã bàn giao',1,['Opera']],['The OpusK','Tháp nhà ở 36 tầng, cao 144 m, 192 căn',2,['The OpusK, khối đế','The OpusK, tháp nhà ở','The OpusK, tháp thứ hai']]],
d:[['Khu đất','khoảng 7,6 ha'],['Chủ đầu tư','SonKim Land'],['The OpusK','dự kiến hoạt động 2027 đến 2028']],
g:'Nguồn: inforealty.vn, cityproperty.vn, theconnect.vn. Vị trí hai tháp The OpusK trong lô là gần đúng.'},
{i:'theriver',n:'The River Thủ Thiêm',s:'3 tháp, 525 căn, đã bàn giao',a:'Lô 3-15, P. An Khánh',k:['riv'],x:[-440,-715,25,24,62,340],r:230,h:110,
b:[['Theme và Hubson','2 tháp 18 tầng',1,['Theme và Hubson']],['Seine','12 tầng',1,['Seine']]],
d:[['Khu đất','khoảng 15.300 m²'],['Chủ đầu tư','City Garden Thủ Thiêm'],['Quy mô','525 căn hộ, thêm penthouse, biệt thự hồ bơi và nhà phố thương mại'],['Bàn giao','năm 2023']],
g:'Nguồn: thuthiemurban.com.'},
{i:'zeit',n:'Zeit River',s:'2 tháp 25 và 32 tầng',a:'Lô 3-11, P. An Khánh',k:['zei'],x:[-350,-560,45,-24,62,330],r:230,h:165,
b:[['Tháp T1','25 tầng, hướng Trần Bạch Đằng',1,['Tháp T1']],['Tháp T2','32 tầng, hướng Nguyễn Cơ Thạch',1,['Tháp T2']],['Khối thấp tầng','4 tầng, có dãy thương mại',1,['Dãy thấp tầng','Dãy thương mại']]],
d:[['Khu đất','9.125,8 m²'],['Chủ đầu tư','GS E&C, Hàn Quốc'],['Quy mô','khoảng 300 căn hộ'],['Vào ở','từ nửa cuối năm 2024']],
g:'Nguồn: thuthiemzeitriver.com.vn, happylandrealty.com.'},
{i:'lotte',n:'Lotte Eco Smart City',s:'6 lô, khởi công 10/2026',a:'Khu 2a, P. An Khánh',k:['lot'],x:[-938,350,70,-30,60,620],r:330,h:300,
b:[['Lô 2-5','Văn phòng 60 tầng, đế thương mại 4 tầng',3,['Lô 2-5, văn phòng']],['Lô 2-3','Văn phòng 44 và 24 tầng',3,['Lô 2-3, văn phòng']],['Lô 2-1','Khách sạn 24 và 12 tầng',3,['Lô 2-1, khách sạn']],['Lô 2-6','Căn hộ 48 và 32 tầng',3,['Lô 2-6, căn hộ']],['Lô 2-4','Căn hộ 18 và 24 tầng',3,['Lô 2-4, căn hộ']],['Lô 2-2','Căn hộ 12 và 18 tầng, sát hồ trung tâm',3,['Lô 2-2, căn hộ']]],
d:[['Khu đất','74.513,4 m², 6 lô'],['Phát triển','Lotte và Phát Đạt'],['Tổng vốn','khoảng 60.000 tỷ'],['Khởi công','23/10/2026'],['Thời gian xây','khoảng 36 tháng']],
g:'Nguồn: phatdat.com.vn, sơ đồ tổng mặt bằng đăng trên acbhomes.vn. Nhà chưa xây, số tầng theo sơ đồ và có thể thay đổi.'},
{i:'r1r5',n:'5 lô R1 đến R5',s:'3.790 căn, vừa đấu giá xong',a:'Khu 38,4 ha Bình Khánh, P. An Khánh',k:['r1','r2','r3','r4','r5'],x:[1290,-1000,25,32,57,720],r:360,h:130,
b:[['Lô R1','1.438 căn, 8 khối, 31.461,7 m²',1,['Lô R1']],['Lô R2','416 căn, 3 khối, 8.167 m²',1,['Lô R2']],['Lô R3','366 căn, 3 khối, 7.342,7 m²',1,['Lô R3']],['Lô R4','975 căn, 5 khối, 19.616,2 m²',1,['Lô R4']],['Lô R5','595 căn, 6 khối, 12.235,1 m²',1,['Lô R5']]],
d:[['Tổng đất','78.822,7 m²'],['Hiện trạng','xây xong năm 2015, đang bỏ trống'],['Đấu giá','11/12/2026'],['Giá trúng','hơn 18.313 tỷ'],['Đơn vị trúng','CTCP Đầu tư và Phát triển BĐS Solistia']],
g:'Nguồn: tienphong.vn, cafef.vn, vtv.vn. Vị trí từng lô suy từ mã lô, diện tích và số khối, chưa có bản đồ chính thức. Báo chưa nêu số tầng, chiều cao ước từ ảnh vệ tinh.'}];
var CA={x:[60,-60,40,-14,56,4300],r:1700};
function toan(){return ph()?[-420,20,40,66,58,2150]:CA.x}
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function get(u,b){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return b?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():r.json()})}
function load(){return job||(job=Promise.all([get('tt-'+V+'u.bin',1),get('tt-'+V+'.json'),window.dnpTt?1:js(B+'lop-tt-'+V+'.js')]).then(function(a){D=a[1];api=window.dnpTt(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function duan(){return P.filter(function(p){return p.i===c.p})[0]}
function cua(i){return P.some(function(p){return p.i===i})}
function khoi(p,r){var o=[];p.k.forEach(function(k){D.L[k].forEach(function(t){if(r[3].indexOf(t[0])>=0)o.push(t)})});return o}
function ll(p){return[C[0]+p[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-p[1]/110575]}
function trai(){var k=sec.querySelector('.d3c');return k&&!k.hidden&&k.offsetWidth?Math.round(k.getBoundingClientRect().right-sec.getBoundingClientRect().left):0}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.52)+30:90,left:0,right:0}:{top:70,bottom:40,left:trai(),right:o?(sec.clientWidth<1101?380:440):0}}
/* nhin thang vao mot diem o cao do h: tam ban do la noi tia nhin cham dat phia sau */
function xem(v,t){var q=pads(),pt=v[4]*Math.PI/180,b=v[3]*Math.PI/180,s=v[2]*Math.tan(pt),W=sec.clientWidth-q.left-q.right,vh=map.getCanvas().clientHeight,ds=(v[5]*Math.max(1,950/W*vh/712)+v[2]/Math.cos(pt)),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(C[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:ll([v[0]+Math.sin(b)*s,v[1]-Math.cos(b)*s]),zoom:Math.min(z,19.5),pitch:v[4],bearing:v[3],duration:t===undefined?1600:t,padding:q})}
function tam(){if(!api)return;var p=duan(),v=p?p.x:CA.x;api.tam(v[0],v[1],p?p.r:CA.r)}
function sang(){if(!api)return;var p=duan();api.chon(on&&p&&c.b>=0?khoi(p,p.b[c.b]).map(function(t){return[t[1],t[2],t[3]+3]}):null)}
function bayToa(){var p=duan(),o=khoi(p,p.b[c.b]),x=[1e9,-1e9],z=[1e9,-1e9],h=0;o.forEach(function(t){h=Math.max(h,t[3]);t[1].forEach(function(q){x=[Math.min(x[0],q[0]),Math.max(x[1],q[0])];z=[Math.min(z[0],q[1]),Math.max(z[1],q[1])]})});var r=Math.max(x[1]-x[0],z[1]-z[0]);xem([(x[0]+x[1])/2,(z[0]+z[1])/2,h*.45,p.x[3],60,Math.max(170,r*1.9,h*2.1)])}
function hang(l){return l.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')}
function ve(top){if(!pan){pan=E('section','tt3');pan.setAttribute('aria-label','Dự án Thủ Thiêm');sec.appendChild(pan);pan.addEventListener('click',bam)}
pan.hidden=!on;sec.classList.toggle('tt3o',on);if(!on)return;var y=pan.querySelector('.tt3-b'),g=pan.querySelector('.tt3-s'),sy=y&&!top?y.scrollTop:0,sx=g?g.scrollLeft:0,p=duan();
pan.innerHTML='<div class="tt3-h"><div><b>'+(p?p.n:'Khu đô thị Thủ Thiêm')+'</b><span>'+(D?p?p.a:'6 cụm dự án trên một bản đồ':'Đang tải mô hình')+'</span></div><button type="button" data-x="dong" aria-label="Đóng khung dự án">×</button></div><div class="tt3-s" role="group" aria-label="Chọn dự án">'+[['','Cả khu']].concat(P.map(function(q){return[q.i,q.n.replace(' Thủ Thiêm','').replace(' Eco Smart City','').replace('5 lô R1 đến R5','R1 đến R5')]})).map(function(q){return'<button type="button" data-p="'+q[0]+'" aria-pressed="'+(q[0]===c.p)+'">'+q[1]+'</button>'}).join('')+'</div><div class="tt3-b">'+(p?vDu(p):vCa())+'</div>';
y=pan.querySelector('.tt3-b');y.scrollTop=sy;g=pan.querySelector('.tt3-s');g.scrollLeft=sx;if(top){var k=g.querySelector('[aria-pressed=true]');if(k)g.scrollLeft=Math.max(0,k.offsetLeft-g.offsetLeft-60)}}
function cham(s){return'<i class="tt3-c'+s+'">'+TS[s]+'</i>'}
function vCa(){return'<div class="tt3-l">'+P.map(function(p){var s=[1,2,3].filter(function(k){return p.b.some(function(b){return b[2]===k})});return'<button type="button" data-p="'+p.i+'"><span><b>'+p.n+'</b>'+p.s+'</span><em>'+s.map(cham).join('')+'</em></button>'}).join('')+'</div>'+chu()+'<p class="tt3-q">Vị trí khớp ảnh vệ tinh, có thể lệch vài mét. Màu, cây xanh và chi tiết mặt nhà là gần đúng. Nhà xung quanh theo © OpenStreetMap, Overture Maps.</p>'}
function chu(){return'<p class="tt3-k">Nhà có cửa sổ là đã xây. Khối màu cát là đang xây. Khối trắng xanh là chưa xây.</p>'}
function vDu(p){return'<div class="tt3-l">'+p.b.map(function(b,i){return'<button type="button" data-b="'+i+'" aria-pressed="'+(i===c.b)+'"><span><b>'+b[0]+'</b>'+b[1]+'</span><em>'+cham(b[2])+'</em></button>'}).join('')+'</div>'+(p.b.some(function(b){return b[2]>1})?chu():'')+'<dl class="tt3-d">'+hang(p.d)+'</dl><p class="tt3-q">'+p.g+' Đối chiếu ngày 23/12/2026. Vị trí khớp ảnh vệ tinh, màu mặt nhà và cây là gần đúng.</p>'}
function doi(i){if(i===c.p&&c.b<0){xem(i?duan().x:toan());return}if(i&&i!==A.cur()){A.go(i);return}c.p=i;c.b=-1;ve(1);tam();sang();nhan();xem(i?duan().x:toan())}
function chon(i){c.b=c.b===i?-1:i;ve();var k=pan.querySelector('[data-b][aria-pressed=true]');if(k)k.scrollIntoView({block:'nearest'});sang();nhan();if(c.b>=0)bayToa();else xem(duan().x)}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-p],[data-b]');if(!b||!D&&!b.hasAttribute('data-x'))return;if(b.hasAttribute('data-x')){tat();map.easeTo({padding:pads(),duration:400})}else if(b.hasAttribute('data-p'))doi(b.getAttribute('data-p'));else chon(+b.getAttribute('data-b'))}
/* nhan ten toa khi xem mot du an */
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];var p=duan();if(!on||!api||!p)return;p.b.forEach(function(b,i){var o=khoi(p,b),t=o.reduce(function(x,y){return y[3]>x[3]?y:x}),q=[0,0];t[1].forEach(function(v){q[0]+=v[0]/t[1].length;q[1]+=v[1]/t[1].length});var e=E('button','d3l');e.type='button';e.appendChild(E('span','',b[0]));e.setAttribute('aria-label','Xem '+b[0]);e.onclick=function(x){x.stopPropagation();chon(i)};mk.push({e:e,h:t[3]+6,i:i,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(q)).addTo(map)})});dat()}
function dat(){var z=map.getZoom(),up=Math.sin(map.getPitch()*Math.PI/180)*512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180));mk.forEach(function(m){m.m.setOffset([0,-m.h*up-2]);m.e.style.visibility=z<14.6||ph()&&c.b>=0&&c.b!==m.i?'hidden':'';m.e.classList.toggle('on',c.b===m.i)});tranh()}
/* hai nhan de len nhau thi giu nhan gan nguoi nhin */
function tranh(){var g=[];mk.map(function(m){var q=map.project(m.m.getLngLat());return{m:m,x:q.x,g:q.y,y:q.y+m.m.getOffset().y,w:m.w||(m.w=m.e.offsetWidth)}}).sort(function(a,b){return(b.m.i===c.b)-(a.m.i===c.b)||b.g-a.g}).forEach(function(a){if(a.m.e.style.visibility)return;if(g.some(function(b){return Math.abs(a.x-b.x)<(a.w+b.w)/2+4&&Math.abs(a.y-b.y)<32}))a.m.e.style.visibility='hidden';else g.push(a)})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat()})});
var mz=0;function gan(){if(!mz&&map.getMaxZoom()<20){mz=map.getMaxZoom();map.setMaxZoom(20)}}
function bat(l){gan();c.p=l.i;c.b=-1;if(on&&D){ve(1);tam();sang();nhan();xem(duan().x);return}on=true;var n=++seq;ve(1);pan.classList.toggle('ld',!D);var m=map.getCenter();xem(duan().x,Math.hypot(m.lng-C[0],m.lat-C[1])>.05?0:1600);
load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.add();ve(1);tam();sang();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.tt3-h span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
/* dong khung van giu mo hinh de xem; tat 3D hoac sang du an xa moi go */
function tat(){if(!on)return;on=false;seq++;c.b=-1;sang();ve();nhan()}
function go(){if(api){api.remove();if(A.nho())api=job=null}if(mz&&!A.on()){map.setMaxZoom(mz);mz=0}}
/* 6 muc nam lien nhau, ngay sau cac du an moi them */
function dau(){var r=sec.querySelector('.d3r');if(!r)return;var t=null;['ldh','hoe'].forEach(function(i){var x=r.querySelector('[data-i='+i+']');if(x)t=x});P.forEach(function(p){var x=r.querySelector('[data-i='+p.i+']');if(!x)return;var n=t?t.nextSibling:r.firstChild;if(n!==x)r.insertBefore(x,n);t=x})}
A.hook.push(function(o){if(o)[0,300,900].forEach(function(t){setTimeout(dau,t)});if(!o){tat();go()}else if(api)api.dark(A.dark())});
sec.addEventListener('click',function(e){if(on&&!(pan&&pan.contains(e.target)))setTimeout(function(){if(on&&(!A.on()||!cua(A.cur()))){tat();if(A.on()&&!cua(A.cur()))go()}},0)});
map.on('moveend',function(){if(!A.on())return;if(on&&!cua(A.cur()))tat();if(api&&!on&&!cua(A.cur())){var m=map.getCenter();if(Math.hypot(m.lng-C[0],m.lat-C[1])>A.xa(.05,.013))go()}});
P.forEach(function(p){A.add({i:p.i,n:p.n,s:p.s,c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180)+p.x[0],(F0[1]-C[1])*110575+p.x[1]],h:p.h,tep:['tt-'+V+'u.bin','lop-tt-'+V+'.js'],go:bat})});
var t3=new URLSearchParams(location.search).get('3d');if(cua(t3)){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go(t3)},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__cpd)return;sec.__cpd=1;
var B='./assets/3d/',V='4',F0=[106.7925,10.8935],LO=null,job={},api={},NE={},cur='',seq=0,pan=null,mk=[],c={b:'',l:'',f:''},KX=111319.49*Math.cos(F0[1]*Math.PI/180);
var NG='Vị trí khớp theo ảnh vệ tinh, có thể lệch vài mét. Màu sơn, cây và chi tiết mặt tiền là gần đúng. Nhà xung quanh theo © OpenStreetMap, Overture Maps.';
var K={
champaca:{n:'Champaca Garden',s:'173 nhà phố, sát Bcons Uni Valley',o:[-170,303],h:14,a:'Khu phố Tân Hòa, Đông Hòa, gần Quốc lộ 1K',xa:'khoảng 150 m',v:[['Toàn khu',[0,-5],-20,56,330],['Công viên trung tâm',[42,-2],-25,60,120],['Cổng đường Vành đai',[112,58],-20,62,150],['Đường D14',[-85,20],75,60,190]],
 t:[['Chủ đầu tư','Đức Huy'],['Quy mô','173 nhà phố'],['Khu đất','26.024,5 m²'],['Đất ở','13.153,5 m²'],['Lô đất','60 đến 118,6 m²'],['Kiểu nhà','1 trệt, 1 hoặc 2 lầu'],['Tình trạng','đã xây xong']],
 b:{A:'Lô A',B:'Lô B',C:'Lô C',D:'Lô D',E:'Lô E',G:'Lô G',H:'Lô H'},g:'Số căn và diện tích đọc từ mặt bằng phân lô của dự án. Số tầng từng căn là gần đúng. Nguồn: phuchunggroup.vn, hunterland.vn.'},
eden:{n:'Bcons Eden Park',s:'40 nhà phố, đường Bình Thung',o:[839,-1552],h:15,a:'Đường Bình Thung, Đông Hòa',xa:'khoảng 2 km',v:[['Toàn khu',[2,0],-28,56,230],['Đầu đường Bình Thung',[0,-62],172,62,110],['Dọc đường nội khu',[2,20],4,64,95],['Dãy A',[-12,10],-82,58,150]],
 t:[['Đơn vị','Bcons, Hoàng Hùng'],['Quy mô','40 nhà phố'],['Khu đất','5.800,6 m²'],['Lô đất','65,5 đến 144,4 m²'],['Kiểu nhà','trệt, 2 lầu, sân thượng'],['Đường nội khu','13 m'],['Pháp lý công bố','sổ hồng riêng']],
 b:{A:'Dãy A',B:'Dãy B'},g:'Số căn và diện tích theo mặt bằng tổng thể của dự án. Nguồn: thuviennhadat.vn.'},
stellars:{n:'The 9 Stellars',s:'79 biệt thự và tháp 21 tầng, Long Bình',o:[2829,2157],h:80,a:'Đường Hoàng Hữu Nam, Long Bình',xa:'khoảng 3,5 km',v:[['Toàn khu',[10,0],-25,58,420],['Hồ và dãy cạnh hồ',[45,30],-62,60,210],['Hồ bơi, công viên',[-45,-20],62,58,170],['Tháp Alta Height',[45,-105],25,62,260]],
 t:[['Chủ đầu tư','SonKim Land'],['Toàn dự án','16 ha, 2 giai đoạn'],['Alta Villa','79 biệt thự, khu 4,5 ha'],['Kiểu nhà','trệt, lửng, 2 lầu'],['Mật độ xây dựng','28%'],['Alta Height','21 tầng, 215 căn hộ']],
 b:{A:'Dãy công viên',B:'Dãy giữa',C:'Dãy cạnh hồ'},g:'Dựng giai đoạn 1 theo nhà thấy trên ảnh vệ tinh, đủ 79 căn. Số thứ tự đếm từ phía Bắc, không phải mã căn của chủ đầu tư. Tháp Alta Height đang xây, hình tháp là gần đúng. Chưa dựng giai đoạn 2. Nguồn: thuviennhadat.vn.'},
golfpark:{n:'Novaland Golf Park',s:'90 nhà phố và 5 biệt thự, Hoàng Hữu Nam',f:'golf',o:[2458,3022],h:15,a:'Đường Hoàng Hữu Nam, Long Thạnh Mỹ',xa:'khoảng 3,8 km',v:[['Toàn khu',[-5,0],-22,57,300],['Hồ bơi trung tâm',[-10,0],30,60,120],['Cổng vào',[-35,45],10,62,120],['Dãy biệt thự',[22,10],100,58,120]],
 t:[['Chủ đầu tư','Novaland'],['Quy mô','90 nhà phố, 5 biệt thự'],['Khu đất','25.239 m²'],['Mật độ xây dựng','31,2%'],['Kiểu nhà','trệt, 2 lầu'],['Tiện ích','hồ bơi, công viên, sân bóng rổ'],['Bàn giao','tháng 2/2018']],
 b:{A:'Lô A',B:'Lô B',C:'Lô C',D:'Biệt thự D',E:'Lô E',F:'Lô F',G:'Lô G'},g:'Số căn theo mặt bằng của dự án. Nguồn: thuviennhadat.vn. Chưa có diện tích từng căn.'},
thaonguyen:{n:'Thảo Nguyên Sài Gòn',s:'Biệt thự vườn 7,8 ha, cạnh Golf Park',o:[2690,3050],h:12,a:'Long Thạnh Mỹ, gần sân golf Thủ Đức',xa:'khoảng 4 km',v:[['Toàn khu',[-15,0],-22,57,380],['Công viên lớn',[25,-95],-15,60,170],['Hồ bơi',[95,85],-60,60,130],['Dãy nhà liên kế',[-15,35],10,60,140]],
 t:[['Chủ đầu tư','Nam Long'],['Khu đất','7,8 ha'],['Kiểu nhà','biệt thự 2 tầng mái ngói'],['Tiện ích','hồ bơi, sân tennis, công viên'],['Tình trạng','đã bàn giao']],
 b:{},g:'Dựng theo những căn đã có trên bản đồ, chưa có số nhà và diện tích từng căn. Các nguồn ghi số căn khác nhau nên chưa đưa vào đây. Nguồn: thuviennhadat.vn.'}};
var MA=['champaca','eden','stellars','golfpark','thaonguyen'];
function tep(i){return K[i].f||i}
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
var lop=null;function boVe(){return window.dnpCpd?Promise.resolve():lop||(lop=js(B+'lop-cpd-'+V+'.js').catch(function(e){lop=null;throw e}))}
var lj=null;function danh(){return LO?Promise.resolve():lj||(lj=fetch(B+'cpd-'+V+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){LO=j}).catch(function(e){lj=null;throw e}))}
function load(i){return job[i]||(job[i]=Promise.all([fetch(B+'cpd-'+tep(i)+'-'+V+(/^(champaca)$/.test(tep(i))?'':'t')+'.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}),boVe(),danh()]).then(function(a){return api[i]=window.dnpCpd(map,a[0],{id:i,dark:A.dark(),shadow:ph()?2048:4096})}).catch(function(e){delete job[i];throw e}))}
function ph(){return sec.clientWidth<701}
function so(n){return String(n).replace('.',',')}
function lls(i,p){return[F0[0]+(K[i].o[0]+p[0])/KX,F0[1]-(K[i].o[1]+p[1])/110575]}
function xaTam(i){var m=map.getCenter(),o=lls(i,[0,0]);return Math.hypot((m.lng-o[0])*KX,(m.lat-o[1])*110575)}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.5)+24:90,left:0,right:0}:{top:70,bottom:40,left:sec.classList.contains('d3f')?0:236,right:o?(sec.clientWidth<1101?380:420):0}}
function xem(p,h,br,pt,d,t){var P=pt*Math.PI/180,b=br*Math.PI/180,s=h*Math.tan(P),q=pads(),vh=map.getCanvas().clientHeight,ds=(d+h/Math.cos(P))*(ph()?1.3:1),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(F0[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:lls(cur,[p[0]+Math.sin(b)*s,p[1]-Math.cos(b)*s]),zoom:z,pitch:pt,bearing:br,duration:t===undefined?1400:t,padding:q})}
function canh(j,t){var v=K[cur].v[j];xem(v[1],j?4:0,v[2],v[3],v[4],t)}
function lo(){return LO[tep(cur)]}
function tim(t){return lo().filter(function(l){return l.t===t})[0]}
function giua(p){var x=p.map(function(q){return q[0]}),y=p.map(function(q){return q[1]});return[(Math.min.apply(0,x)+Math.max.apply(0,x))/2,(Math.min.apply(0,y)+Math.max.apply(0,y))/2]}
function ten(l){return l.t==='Alta Height'?'Tháp Alta Height':cur==='stellars'?K.stellars.b[l.n]+', căn thứ '+l.t.slice(1):cur==='thaonguyen'?(l.n==='L'?'Nhà liên kế':'Biệt thự vườn'):l.k?'Biệt thự '+l.t:'Căn '+l.t}
var HN=['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'];
function huong(m){return HN[Math.round((Math.atan2(m[0],-m[1])*180/Math.PI+360)/45)%8]}
function sang(){var a=api[cur],l=cur&&LO&&c.l&&tim(c.l);if(a)a.chon(l?l.p:null,.1,l?l.h+.4:0)}
function bay(l){var b=Math.atan2(-l.m[0],l.m[1])*180/Math.PI;xem(giua(l.p),l.h>30?38:5,b+(l.h>30?20:16),l.h>30?62:56,l.h>30?230:ph()?78:62)}
function ve(){if(!pan){pan=E('section','cpd');pan.setAttribute('aria-label','Khu compound');sec.appendChild(pan);pan.addEventListener('click',bam);pan.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('g[data-l]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();chon(g.getAttribute('data-l'))}})}
pan.hidden=!cur;sec.classList.toggle('cpdo',!!cur);if(!cur)return;var k=K[cur],y=pan.querySelector('.cpd-b'),sy=y?y.scrollTop:0,gx=(pan.querySelector('.cpd-k')||{}).scrollLeft||0,s='<div class="cpd-h"><div><b>'+k.n+'</b><span>'+(api[cur]?k.a:'Đang tải mô hình')+'</span></div><button type="button" data-x="dong" aria-label="Đóng khung dự án">×</button></div><div class="cpd-k" role="group" aria-label="Các khu quanh Uni Valley"><button type="button" data-k="uni">Uni Valley</button>'+MA.map(function(i){return'<button type="button" data-k="'+i+'" aria-pressed="'+(i===cur)+'">'+K[i].n.replace('Bcons ','').replace('Novaland ','').replace(' Garden','').replace(' Sài Gòn','')+'</button>'}).join('')+'</div>';
if(LO)s+='<div class="cpd-b">'+vThe()+'<div class="cpd-w">'+k.v.map(function(v,i){return'<button type="button" data-v="'+i+'">'+v[0]+'</button>'}).join('')+'</div>'+vLo()+'<div class="cpd-c"><h4>Thông tin dự án</h4><dl>'+k.t.concat([['Cách Uni Valley',k.xa]]).map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div><p class="cpd-q">'+k.g+' '+NG+'</p></div>';
pan.innerHTML=s;y=pan.querySelector('.cpd-b');if(y)y.scrollTop=sy;y=pan.querySelector('.cpd-k');if(y){y.scrollLeft=gx;if(vk!==cur){vk=cur;var q=y.querySelector('[aria-pressed=true]');if(q)y.scrollLeft=Math.max(0,q.offsetLeft-y.offsetLeft-(y.clientWidth-q.offsetWidth)/2)}}}
var vk='';
function vThe(){var l=c.l&&tim(c.l);if(!l)return'';var r=[];if(l.a)r.push(['Diện tích đất',so(l.a)+' m²']);r.push(['Quy mô',l.t==='Alta Height'?'21 tầng, 215 căn hộ':cur==='eden'?'trệt, 2 lầu, sân thượng':cur==='stellars'?'trệt, lửng, 2 lầu':l.f===2&&cur==='thaonguyen'?'2 tầng':'1 trệt, '+(l.f-1)+' lầu'+(cur==='champaca'?' (gần đúng)':'')]);if((cur==='champaca'||cur==='eden'||cur==='stellars')&&l.f<9)r.push(['Mặt tiền nhìn về',huong(l.m)]);return'<div class="cpd-c cpd-s"><button type="button" data-x="bo" aria-label="Bỏ chọn">×</button><h4>'+ten(l)+'</h4><dl>'+r.map(function(x){return'<dt>'+x[0]+'</dt><dd>'+x[1]+'</dd>'}).join('')+'</dl></div>'}
function vLo(){var k=K[cur],L=lo(),bs=Object.keys(k.b),lc=L.filter(function(l){return!c.b||l.n===c.b}),x=[],y=[];lc.forEach(function(l){l.p.forEach(function(p){x.push(p[0]);y.push(p[1])})});var x0=Math.min.apply(0,x)-4,y0=Math.min.apply(0,y)-4,w=Math.max.apply(0,x)+4-x0,h=Math.max.apply(0,y)+4-y0,u=Math.max(w/390,h/300),so_=bs.length&&(c.b&&u<.42);
return'<div class="cpd-n"><span>'+(bs.length?'Mặt bằng '+(c.b?k.b[c.b].charAt(0).toLowerCase()+k.b[c.b].slice(1)+', '+lc.length+' căn':'toàn khu'):'Chạm vào một căn để xem trên mô hình')+'</span></div>'+(bs.length?'<div class="cpd-f" role="group" aria-label="Chọn dãy"><button type="button" data-b="" aria-pressed="'+!c.b+'">Tất cả</button>'+bs.map(function(b){return'<button type="button" data-b="'+b+'" aria-pressed="'+(b===c.b)+'">'+k.b[b]+'</button>'}).join('')+'</div>':'')+
'<div class="cpd-m"><svg viewBox="'+[x0,y0,w,h].map(function(v){return v.toFixed(1)}).join(' ')+'" role="group" aria-label="Mặt bằng '+k.n+'">'+L.map(function(l){var o=l.t===c.l,m=giua(l.p),ok=!c.b||l.n===c.b;return ok?'<g data-l="'+l.t+'" tabindex="0" role="button" aria-label="'+ten(l)+(l.a?', '+so(l.a)+' m²':'')+'"><path d="M'+l.p.join('L')+'Z" fill="'+(o?'#D6332A':'#F1E9D8')+'" stroke="'+(o?'#D6332A':'#8C8476')+'" stroke-width="'+u*.8+'"/>'+(so_?'<text x="'+m[0].toFixed(1)+'" y="'+(m[1]+u*4).toFixed(1)+'" text-anchor="middle" font-size="'+(u*11.5).toFixed(2)+'" font-weight="600" fill="'+(o?'#fff':'#222')+'">'+l.t.slice(1)+'</text>':'')+'</g>':'<path d="M'+l.p.join('L')+'Z" fill="#ECECEC"/>'}).join('')+'</svg></div>'+(c.b&&lc[0].a?'<div class="cpd-l">'+lc.slice().sort(function(a,b){return a.t.slice(1)-b.t.slice(1)}).map(function(l){return'<button type="button" data-l="'+l.t+'" aria-pressed="'+(l.t===c.l)+'"><b>'+l.t+'</b><span>'+so(l.a)+' m²</span></button>'}).join('')+'</div>':'')}
function chon(t,im){c.l=c.l===t&&!im?'':t;ve();sang();if(c.l){bay(tim(c.l));pan.querySelector('.cpd-b').scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-k],[data-v],[data-b],[data-l]');if(!b)return;var v;
if((v=b.getAttribute('data-x'))){if(v==='dong'){tat();map.easeTo({padding:pads(),duration:400})}else{c.l='';ve();sang()}}
else if((v=b.getAttribute('data-k'))){if(v!==cur)A.go(v)}else if((v=b.getAttribute('data-v'))!==null){if(c.l){c.l='';ve();sang()}canh(+v)}
else if((v=b.getAttribute('data-b'))!==null){c.b=v;ve()}else if((v=b.getAttribute('data-l')))chon(v)}
/* cham thang vao can nha tren mo hinh: do tia nhin tu cao xuong thap */
function trong(p,q){var o=false;for(var i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>q[1])!==(p[j][1]>q[1])&&q[0]<(p[j][0]-p[i][0])*(q[1]-p[i][1])/(p[j][1]-p[i][1])+p[i][0])o=!o;return o}
function cham(e){if(!cur||!LO||!api[cur]||e.target!==map.getCanvas()||Math.hypot(e.clientX-px[0],e.clientY-px[1])>5)return;var bx=e.target.getBoundingClientRect(),P=map.getPitch()*Math.PI/180,g=map.unproject([e.clientX-bx.left,e.clientY-bx.top]),o=K[cur].o,q=[(g.lng-F0[0])*KX-o[0],(F0[1]-g.lat)*110575-o[1]],br=map.getBearing()*Math.PI/180,z=map.getZoom(),H=.5*map.getCanvas().clientHeight/Math.tan(.3217)*40075016*Math.cos(F0[1]*Math.PI/180)/(512*Math.pow(2,z)),m=map.getCenter(),p=map.getPadding?map.getPadding():{},cc=[(m.lng-F0[0])*KX-o[0]-Math.sin(br)*Math.sin(P)*H,(F0[1]-m.lat)*110575-o[1]+Math.cos(br)*Math.sin(P)*H],h=Math.cos(P)*H,L=lo();
for(var y=80;y>=0;y-=.5){var t=y/h,x=[q[0]+(cc[0]-q[0])*t,q[1]+(cc[1]-q[1])*t],l=L.filter(function(l){return l.h>=y&&trong(l.p,x)})[0];if(l){e.stopPropagation();chon(l.t,1);return}}}
/* bat truoc ban do de khong mo kem o tra so nha */
var px=[0,0];map.getContainer().addEventListener('pointerdown',function(e){px=[e.clientX,e.clientY]},true);map.getContainer().addEventListener('click',cham,true);
/* nhan ten khu tren noc */
function bat(i){return function(){gan();if(cur===i&&api[i]){c.b=c.l='';ve();sang();canh(0);return}if(cur){c.l='';sang()}var tr=cur;cur=i;c.b=c.l='';var n=++seq;ve();pan.classList.toggle('ld',!api[i]);if(tr&&api[tr])api[tr].remove();canh(0,xaTam(i)>1500?0:1500);
load(i).then(function(a){pan.classList.remove('ld');if(cur!==i||n!==seq)return;a.nen(false);a.dark(A.dark());a.add();ve();sang();ban()}).catch(function(){pan.classList.remove('ld');if(cur===i&&n===seq)pan.querySelector('.cpd-h span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}}
function tat(){if(!cur)return;c.l='';sang();if(api[cur])api[cur].nen(!0);cur='';seq++;ve()}
function don(){for(var i in api)api[i].remove();if(mz){map.setMaxZoom(mz);mz=0}}
/* khu ben canh ve lam nen, khong ve nha xung quanh; khu da xa thi go */
var hen=0;function ban(){clearTimeout(hen);if(!A.on())return;hen=setTimeout(function(){if(!A.on())return;MA.forEach(function(i){if(i===cur)return;var d=xaTam(i);if(d<700&&map.getZoom()>14.5)load(i).then(function(a){if(A.on()&&cur!==i&&xaTam(i)<900){a.nen(true);a.dark(A.dark());a.chon(null);a.add()}}).catch(function(){});else if(api[i]&&d>1200){api[i].remove();if(A.nho()){delete api[i];delete job[i]}}})},1600)}
var mz=0;function gan(){if(!mz&&map.getMaxZoom()<20){mz=map.getMaxZoom();map.setMaxZoom(20)}}
function xep(){var u=sec.querySelector('.d3r [data-i=uni]'),p=u&&u.parentNode,q=u;if(!p)return;MA.forEach(function(i){var x=p.querySelector('[data-i='+i+']');if(x&&q.nextSibling!==x)p.insertBefore(x,q.nextSibling);if(x)q=x})}
A.hook.push(function(o){if(o){[0,300,900].forEach(function(t){setTimeout(xep,t)});ban()}else{clearTimeout(hen);tat();don()}for(var i in api)api[i].dark(A.dark())});
sec.addEventListener('click',function(e){if(cur&&!(pan&&pan.contains(e.target)))setTimeout(function(){if(cur&&(!A.on()||A.cur()!==cur))tat()},0)});
map.on('moveend',function(){if(!A.on())return;if(cur&&A.cur()!==cur)tat();ban()});
MA.forEach(function(i){var k=K[i];A.add({i:i,n:k.n,s:k.s,c:k.o,h:k.h,go:bat(i),tep:['cpd-'+tep(i)+'-'+V+(/^(champaca)$/.test(tep(i))?'':'t')+'.bin','lop-cpd-'+V+'.js']})});if(A.on())xep();
var d3=new URLSearchParams(location.search).get('3d');if(K[d3]){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go(d3)},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__qc)return;sec.__qc=1;
var B='./assets/3d/',V='3',C=[106.6923,10.7168],F0=[106.7925,10.8935],api=null,job=null,on=false,seq=0,pan=null,mk=[],nay=false,cur=null,mini=false,W1='Đang tải mô hình';
/* ma, ten nhan, tam (met tu goc), cao dat nhan, muc phong, huong nhin, ten gon tren dien thoai, 1 = chi hien khi lai gan */
var L=[['ben','Bến du thuyền',[-1,-836],8,16.4,-15,'',0],['cvb','Công viên phía bắc',[-17,-691],14,16.6,-10,'Công viên bắc',1],['bac','Nhà thấp tầng ven sông',[-219,-520],16,16,40,'Thấp tầng ven sông',0],['ccb','Chung cư phía bắc',[34,-587],72,16.5,-20,'Chung cư bắc',1],['mg','Trường mẫu giáo',[-63,-364],14,17,-15,'Mẫu giáo',1],['cc','Cụm chung cư trung tâm',[30,-140],78,15.9,-20,'Chung cư',0],['dong','Nhà thấp tầng phía đông',[227,-250],16,16.2,-35,'Thấp tầng phía đông',0],['ho','Hồ trung tâm',[97,101],4,16.5,-15,'',0],['thcs','Trường trung học',[314,14],20,16.8,-30,'Trung học',0],['tay','Nhà thấp tầng phía tây',[-263,229],16,16.1,30,'Thấp tầng phía tây',0],['ccn','Chung cư cổng vào',[163,342],70,16.5,-15,'Chung cư cổng',0],['th','Trường tiểu học',[21,414],16,16.9,10,'Tiểu học',0],['nam','Nhà thấp tầng phía nam',[364,280],16,16.1,-35,'Thấp tầng phía nam',0]].map(function(a){return{i:a[0],n:a[1],c:a[2],h:a[3],z:a[4],b:a[5],t:a[6]||a[1],v:a[7]}});
var TT=[['Thuộc khu','Nam Sài Gòn giai đoạn 3'],['Chủ đầu tư','Quốc Cường Gia Lai'],['Vị trí','Xã Nhà Bè, TP.HCM'],['Diện tích','90,65 ha'],['Nhà thấp tầng','28,5 ha'],['Chung cư','16 ha, cao nhất 20 tầng'],['Cây xanh','9,9 ha'],['Dân số dự kiến','13.870 người']];
var CG=[['#c4694c','Nhà thấp tầng'],['#e4e1d8','Chung cư'],['#d6cb92','Trường học'],['#c98a7a','Công trình công cộng'],['#7fa562','Cây xanh'],['#3c7f92','Mặt nước']];
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(t==='button')e.type='button';if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function ph(){return sec.clientWidth<701}
function load(){return job||(job=Promise.all([fetch(B+'qcnb-'+V+'t.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()}),window.dnpqc?1:js(B+'lop-qcnb-'+V+'.js')]).then(function(a){api=window.dnpqc(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function ll(c){return[C[0]+c[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-c[1]/110575]}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:60,bottom:o?pan.offsetHeight+20:90,left:0,right:0}:{top:80,bottom:40,left:sec.classList.contains('d3f')?0:236,right:o&&!mini?360:0}}
function bay(l,t){cur=l;var w=sec.clientWidth;ve();map.easeTo(l?{center:ll(l.c),zoom:l.z-(ph()?.7:0),pitch:62,bearing:l.b,duration:t===undefined?1500:t,padding:pads()}:{center:ll([20,-120]),zoom:ph()?14.25:w<1100?14.5:15.1,pitch:ph()?48:54,bearing:-12,duration:t===undefined?1500:t,padding:pads()});dat()}
/* khung ben phai */
function ve(){if(!pan){pan=E('section','qcp');pan.setAttribute('aria-label','Khu dân cư Bắc Phước Kiển');sec.appendChild(pan)}pan.hidden=!on;sec.classList.toggle('qco',on);sec.classList.toggle('qcm',on&&mini);if(!on)return;var y=pan.querySelector('.qcb'),sy=y?y.scrollTop:0,rx=(pan.querySelector('.qcr')||{}).scrollLeft||0;pan.textContent='';
var h=E('div','qch'),d=E('div');d.appendChild(E('b','','Bắc Phước Kiển'));d.appendChild(E('span','',W1||'Quốc Cường Gia Lai, Nhà Bè'));h.appendChild(d);var x=E('button','',mini?'+':'–');x.setAttribute('aria-label',mini?'Mở khung':'Thu gọn khung');x.onclick=function(){mini=!mini;ve();map.easeTo({padding:pads(),duration:400})};h.appendChild(x);var q=E('button','','×');q.setAttribute('aria-label','Đóng khung dự án');q.onclick=function(){tat();map.easeTo({padding:pads(),duration:400})};h.appendChild(q);pan.appendChild(h);if(mini)return;
var b=E('div','qcb'),t=E('div','qct');t.setAttribute('role','group');t.setAttribute('aria-label','Chọn cảnh');[['Theo quy hoạch',false],['Hiện nay',true]].forEach(function(a){var e=E('button','',a[0]);e.setAttribute('aria-pressed',String(nay===a[1]));e.onclick=function(){if(nay===a[1])return;nay=a[1];if(api)api.nay(nay);ve();dat()};t.appendChild(e)});b.appendChild(t);
b.appendChild(E('p','qcw',nay?'Phần lớn khu đất còn trống. Trong ranh vẫn có nhà dân đang ở.':'Toàn bộ khu này chưa xây. Hình dựng theo bản vẽ quy hoạch.'));
if(!nay){var r=E('div','qcr'),e0=E('button','','Toàn khu');e0.setAttribute('aria-pressed',String(!cur));e0.onclick=function(){bay(null)};r.appendChild(e0);L.forEach(function(l){var e=E('button','',l.t);e.setAttribute('aria-pressed',String(l===cur));e.onclick=function(){bay(l)};r.appendChild(e)});b.appendChild(r)}
var dl=E('dl','qcd');TT.forEach(function(a){dl.appendChild(E('dt','',a[0]));dl.appendChild(E('dd','',a[1]))});b.appendChild(dl);
b.appendChild(E('h3','','Tình trạng đến tháng 10/2026'));
b.appendChild(E('p','','Bản vẽ quy hoạch được duyệt từ năm 2017. Tháng 4/2026, TP.HCM chưa đưa dự án vào danh sách thí điểm nhà ở thương mại và yêu cầu rà soát lại.'));
b.appendChild(E('p','','Nhiều giấy tờ đất đang bị kê biên. Công ty đang trả dần 2.882,8 tỷ đồng theo bản án để nhận lại hồ sơ, dự kiến xong nửa đầu năm 2027.'));
if(!nay){var g=E('ul','qcg');CG.forEach(function(a){var i=E('li'),s=E('i');s.style.background=a[0];i.appendChild(s);i.appendChild(document.createTextNode(a[1]));g.appendChild(i)});b.appendChild(g)}
b.appendChild(E('p','qcs','Ranh, đường, lô đất và chân đế chung cư vẽ lại từ bản đồ quy hoạch 1/500 đăng trên báo Người Lao Động. Vị trí khớp theo bờ sông, có thể lệch khoảng 10 m. Kiểu nhà, số tầng từng tòa và cây là minh họa. Bản đồ quy hoạch của thành phố hiện chia ô khác bản vẽ này. Số liệu: Kiến Thức, Znews, Vietstock. Nhà hiện có: © OpenStreetMap, Overture Maps.'));
pan.appendChild(b);b.scrollTop=sy;y=b.querySelector('.qcr');if(y)y.scrollLeft=rx}
/* ten phan khu tren mo hinh */
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on||!api)return;mk=L.map(function(l){var e=E('button','d3l qcl'+(l.v?' qcy':'')),s=E('span','',l.n);e.appendChild(s);e.setAttribute('aria-label','Xem '+l.n);e.onclick=function(x){x.stopPropagation();bay(l)};return{e:e,s:s,l:l,w:{},m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l.c)).addTo(map)}});dat()}
/* ten chen nhau thi nhich len, het cho moi an */
function dat(){if(!mk.length)return;var z=map.getZoom(),up=Math.sin(map.getPitch()*Math.PI/180)*512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180)),gon=ph()||z<15.2,K=[];
mk.map(function(m){var q=map.project(m.m.getLngLat());return{m:m,x:q.x,y:q.y-m.l.h*up-4}}).sort(function(a,b){return(b.m.l===cur)-(a.m.l===cur)||a.m.l.v-b.m.l.v||b.y-a.y}).forEach(function(p){var m=p.m,g=gon?1:0,k=0,an=nay||z<13||m.l.v&&z<15.6&&m.l!==cur;if(m.g!==g){m.g=g;m.s.textContent=g?m.l.t:m.l.n}var mx=m.l.v?1:gon?2:3,w=m.w[g]||(m.w[g]=m.e.offsetWidth||120);
if(!an){for(;k<mx;k++)if(!K.some(function(o){return Math.abs(o[0]-p.x)<(o[2]+w)/2+4&&Math.abs(o[1]-(p.y-k*32))<31}))break;if(k===mx)an=true}m.e.style.visibility=an?'hidden':'';if(an)return;K.push([p.x,p.y-k*32,w]);m.m.setOffset([0,-m.l.h*up-4-k*32]);m.e.classList.toggle('on',m.l===cur)})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat()})});
function bat(){if(on&&api){nay=false;api.nay(false);bay(null);return}on=true;nay=false;mini=false;cur=null;var n=++seq,m=map.getCenter(),xa=Math.hypot(m.lng-C[0],m.lat-C[1])>.05;W1=api?'':'Đang tải mô hình';ve();pan.classList.toggle('ld',!api);bay(null,xa?0:1500);
load().then(function(a){W1='';pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.nay(nay);a.add();ve();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq){W1='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.';ve()}})}
/* dong khung van giu mo hinh; tat 3D hoac sang du an khac o xa moi go */
function tat(){if(!on)return;on=false;seq++;cur=null;ve();nhan()}
function go(){if(api){api.remove();if(A.nho())api=job=null}}
/* dat gan dau thanh, sau Lang Dai hoc va Happy One Elite */
function dau(){var x=sec.querySelector('.d3r [data-i=qcnb]'),p=x&&x.parentNode,l=p&&(p.querySelector('[data-i=hoe]')||p.querySelector('[data-i=ldh]')),q=l?l.nextSibling:p&&p.firstChild;if(x&&q!==x)p.insertBefore(x,q)}
A.hook.push(function(o){if(o)[0,300,900].forEach(function(t){setTimeout(dau,t)});if(!o){tat();go()}else if(api)api.dark(A.dark())});
sec.addEventListener('click',function(e){if(on&&!(pan&&pan.contains(e.target)))setTimeout(function(){if(on&&(!A.on()||A.cur()!=='qcnb')){tat();go()}},0)});
map.on('moveend',function(){if(!A.on())return;if(on&&A.cur()!=='qcnb')tat();if(api&&!on&&A.cur()!=='qcnb'){var m=map.getCenter();if(Math.hypot(m.lng-C[0],m.lat-C[1])>A.xa(.05,.013))go()}dat()});
A.add({i:'qcnb',n:'Bắc Phước Kiển',s:'Quốc Cường Gia Lai, 90,65 ha, chưa xây',c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180),(F0[1]-C[1])*110575],h:80,k:'quoc cuong gia lai|quoc cuong nha be|phuoc kien nha be|nam sai gon giai doan 3',tep:['qcnb-'+V+'t.bin','lop-qcnb-'+V+'.js'],go:bat});
if(new URLSearchParams(location.search).get('3d')==='qcnb'){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<8000)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go('qcnb')},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__vcg)return;sec.__vcg=1;
var B='./assets/3d/',V='3',O=[106.931,10.3815],api=null,job=null,on=false,cur=null,mk=[],pan=null,mini=false,seq=0,ht=false,bk=null,tb=0,raf=0,luc=0;
var KG=[[106.876294,10.417576],[106.993903,10.416864],[106.993496,10.352688],[106.875911,10.353395]];
/* ma, ten, ten gon, tam (met dong, nam), cao dat nhan, muc phong, huong nhin, 1 phan khu 0 cong trinh, tinh trang, thong tin */
var L=[
['a','Vịnh Tiên','Vịnh Tiên',[-2500,560],30,14.1,-15,1,'Nhiều dãy nhà phố đã xong mặt ngoài.','The Haven Bay, 771,1 ha. Cửa ngõ của dự án, có công viên giải trí, sân golf và nhà hát.'],
['b','Vịnh Ngọc','Vịnh Ngọc',[3300,-1650],30,14.2,15,1,'Dãy nhà ven kênh phía đông đã lên hình.','The Green Bay, 586,9 ha. Phân khu mở bán đầu tiên, nhiều biệt thự quanh mặt nước.'],
['c','Mũi Danh Vọng','Mũi Danh Vọng',[4250,560],30,14,-35,1,'Đã đổ nền cát, chưa xây nhà.','The Paradise, 303,5 ha. Nơi đặt tháp 108 tầng và cảng tàu.'],
['d','Đảo Mặt Trời','Đảo Mặt Trời',[700,1450],30,14.2,-20,1,'Đang chia lô trên nền cát, chưa xây nhà.','The Grand Island, 449,8 ha. Đảo nghỉ dưỡng giữa biển hồ và biển.'],
['thap','Tháp 108 tầng','Tháp 108 tầng',[6513,1627],455,14.7,-50,0,'Đã có nền đất, chưa khởi công (tháng 11/2026).','Chủ đầu tư chưa công bố chiều cao. Dáng tháp trong mô hình là minh họa.'],
['cang','Cảng Landmark Harbour','Cảng tàu',[6929,1931],26,15.4,-50,0,'Chưa xây.','Cảng tàu khách ở đầu mũi.'],
['nhahat','Nhà hát Sóng Xanh','Nhà hát',[431,46],52,16,-35,0,'Đang dựng trụ (tháng 12/2026). Dự kiến mở 1/11/2027.','Khu đất 7 ha, 5.000 chỗ.'],
['vin','VinWonders','VinWonders',[-4392,881],64,15.2,-25,0,'Đang làm móng (tháng 9/2026). Dự kiến mở 1/7/2027.','Quần thể vui chơi 122 ha.'],
['golf','Sân golf','Sân golf',[-1250,250],8,15,-20,0,'Đang tạo hình sân (tháng 12/2026). Dự kiến mở 1/7/2027.','Hai sân 18 lỗ, tổng 155 ha.'],
['vinmec','Bệnh viện Vinmec','Vinmec',[1191,-944],44,16,20,0,'Đang ép cọc (tháng 12/2026). Dự kiến mở tháng 12/2027.','Khu đất 7,4 ha, 500 giường.'],
['thidau','Nhà thi đấu đa năng','Nhà thi đấu',[634,-486],42,16,-20,0,'Đang dựng cột (tháng 12/2026).','Nằm cạnh trục đường chính của Vịnh Ngọc.'],
['outlet','Trung tâm outlet','Outlet',[-3931,1488],24,15.8,-20,0,'Chưa thấy thông tin tiến độ.','Khu mua sắm 20 ha.'],
['ks25','Khách sạn 25 tầng','Khách sạn',[32,154],106,16,-30,0,'Chưa thấy thông tin tiến độ.','Hai tòa cạnh nhà hát.'],
['chao','Công viên chào đón','Công viên',[-214,-627],14,16.2,0,0,'Đã thành hình trên ảnh vệ tinh.','Welcome Park, ngay cổng vào từ đường Rừng Sác.'],
['leho','Quảng trường lễ hội biển','Quảng trường',[1034,2101],30,15.8,-10,0,'Chưa xây.','Quảng trường sát biển trên Đảo Mặt Trời.'],
['vincom','Vincom Center','Vincom',[4074,85],48,16,-20,0,'Chưa xây.','Trung tâm thương mại 2 ha.'],
['vinmec2','Vinmec Mũi Danh Vọng','Vinmec 7 tầng',[3962,240],38,16,-20,0,'Chưa xây.','Bệnh viện 7 tầng theo mặt bằng phân khu.'],
['ga','Ga metro Bến Thành - Cần Giờ','Ga metro',[-555,-898],28,16,10,0,'Tuyến khởi công tháng 12/2025.','Vị trí ga theo mặt bằng của dự án.'],
['ho','Biển hồ Paradise Lagoon','Biển hồ',[1182,352],4,13.9,-10,0,'Phần chính đã có nước.','Hồ nước mặn giữa dự án.']
].map(function(a){return{i:a[0],n:a[1],t:a[2],c:a[3],h:a[4],z:a[5],b:a[6],k:a[7],s:a[8],m:a[9]}});
var RO=111319.49*Math.cos(O[1]*Math.PI/180);
function ll(c){return[O[0]+c[0]/RO,O[1]-c[1]/110575]}
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(t==='button')e.type='button';if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function ph(){return sec.clientWidth<701}
function load(){return job||(job=Promise.all([fetch(B+'cg-'+V+'.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()}),window.dnpcg?1:js(B+'lop-cg-'+V+'.js')]).then(function(a){api=window.dnpcg(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function pads(){return ph()?{top:130,bottom:pan&&!pan.hidden?pan.offsetHeight+30:90,left:0,right:0}:{top:80,bottom:40,left:sec.classList.contains('d3f')?0:345,right:pan&&!pan.hidden?mini?0:370:0}}
function vua(){var p=pads();return Math.min(13.2,Math.log((sec.clientWidth-p.left-p.right-30)*40075016*Math.cos(O[1]*Math.PI/180)/(512*14300))/Math.LN2)}
function bay(l){cur=l;var w=sec.clientWidth;map.easeTo(l?{center:ll(l.i==='thap'?[6350,1500]:l.c),zoom:l.z-(ph()?1:w<1300?.3:0),pitch:60,bearing:l.b,duration:1800,padding:pads()}:{center:ll([780,-150]),zoom:vua(),pitch:ph()?38:46,bearing:0,duration:1800,padding:pads()});ve();nhan()}
/* ten dung tren noc, co que noi xuong; phan khu dat truoc, cho chat thi nang ten len hoac an bot ten cong trinh */
var VT=[0,1,2,3,4,5,6];
function nhan(){if(!on){mk.forEach(function(m){m.m.remove()});mk=[];return}if(!mk.length)mk=L.map(function(l){var e=E('button','d3l vcgl'+(l.k?' vcgz':'')),t=E('span','',l.n);e.appendChild(t);e.setAttribute('aria-label','Xem '+l.n);e.onclick=function(x){x.stopPropagation();bay(l)};return{e:e,t:t,l:l,w:{},m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l.c)).addTo(map)}});dat()}
function dat(){if(!on||!mk.length)return;var z=map.getZoom(),pt=map.getPitch()*Math.PI/180,br=map.getBearing()*Math.PI/180,mp=40075016*Math.cos(O[1]*Math.PI/180)/(512*Math.pow(2,z)),up=ht?0:Math.sin(pt)/mp,W=sec.clientWidth,H=sec.clientHeight,far=.5*H/Math.tan(.3217)*mp,c=map.getCenter(),cx=(c.lng-O[0])*RO,cz=(O[1]-c.lat)*110575,g=z<14.2||W<701?1:0,K=[],ST=31,PB=W<701&&pan&&!pan.hidden?pan.offsetHeight+60:20;
mk.map(function(m){var l=m.l,u=l===cur?0:g;if(m.g!==u){m.g=u;m.t.textContent=u?l.t:l.n}var f=(l.c[0]-cx)*Math.sin(br)-(l.c[1]-cz)*Math.cos(br),d=far+Math.sin(pt)*f,q,y,a=z<10.4||d<far*.12||!l.k&&l!==cur&&z<13.1&&!/^(thap|nhahat|vin|golf)$/.test(l.i);if(!a){q=map.project(m.m.getLngLat());y=q.y-l.h*up*far/d;a=q.x<-60||q.x>W+60||y<-20||y>H+160}return{m:m,l:l,q:q,y:y,d:d,a:a,w:m.w[u]||(m.w[u]=m.e.offsetWidth||110)}}).sort(function(p,r){return(r.l===cur)-(p.l===cur)||r.l.k-p.l.k||p.d-r.d}).forEach(function(p){var m=p.m,b=-1;if(!p.a)VT.some(function(i){var Y=p.y-i*ST;if(Y>(W<701?95:20)&&Y<H-PB&&!K.some(function(k){return Math.abs(k[0]-p.q.x)<(k[2]+p.w)/2+4&&Math.abs(k[1]-Y)<ST-1})){b=i;return true}return i>=(p.l.k?6:3)});
if(b<0){if(m.h!==1){m.h=1;m.e.style.visibility='hidden'}return}if(m.h!==0){m.h=0;m.e.style.visibility=''}var o=-Math.round(p.l.h*up*far/p.d)-b*ST-6;if(m.o!==o){m.o=o;m.m.setOffset([0,o])}if(m.s!==b){m.s=b;m.e.style.setProperty('--s',b*ST+8+'px')}m.e.style.zIndex=p.l===cur?6:p.l.k?5:4;m.e.classList.toggle('on',p.l===cur);K.push([p.q.x,p.y-b*ST,p.w])})}
map.on('moveend',dat);map.on('move',function(){if(!raf&&mk.length&&performance.now()-luc>160)raf=requestAnimationFrame(function(){raf=0;dat();luc=performance.now()})});
/* hien trang: anh ve tinh trai len ban do, chi giu khoi nha da len hinh */
function nen(){var c=on&&ht;if(c&&!map.getLayer('cg-vt')){if(!map.getSource('cg-vt'))map.addSource('cg-vt',{type:'image',url:B+'cg-ve-tinh-'+V+'.webp',coordinates:KG});map.addLayer({id:'cg-vt',type:'raster',source:'cg-vt',paint:{'raster-fade-duration':0}},map.getLayer('dnpcg')?'dnpcg':undefined)}if(!c&&map.getLayer('cg-vt'))map.removeLayer('cg-vt');if(api)api.ht(ht)}
/* tai san anh ve tinh de luc bam doi la thay ngay */
var av=null;function anh(){if(!av){av=new Image();av.src=B+'cg-ve-tinh-'+V+'.webp'}return av.decode()}
function nut(n,f,p,c){var b=E('button',c||'',n);b.setAttribute('aria-pressed',p?'true':'false');b.onclick=f;return b}
function ve(){if(!pan){pan=E('section','vcgp');pan.setAttribute('aria-label','Vinhomes Cần Giờ');sec.appendChild(pan)}pan.hidden=!on;sec.classList.toggle('vcgo',on);sec.classList.toggle('vcgm',on&&mini);if(!on)return;var y=pan.querySelector('.vcgb'),sy=y?y.scrollTop:0;pan.textContent='';
var h=E('div','vcgh'),d=E('div');d.appendChild(E('b','','Vinhomes Cần Giờ'));d.appendChild(E('span','','Green Paradise, 2.870 ha'));h.appendChild(d);var x=E('button','',mini?'+':'–');x.setAttribute('aria-label',mini?'Mở khung':'Thu gọn khung');x.onclick=function(){mini=!mini;ve();map.easeTo({padding:pads(),duration:400})};h.appendChild(x);var q=E('button','vcgx','×');q.setAttribute('aria-label','Tắt 3D');q.onclick=function(){A.off()};h.appendChild(q);pan.appendChild(h);if(mini)return;
var b=E('div','vcgb'),s=E('div','vcgs');s.setAttribute('role','group');s.setAttribute('aria-label','Chọn cách xem');function doi(v){return function(){if(ht===v)return;ht=v;ve();var f=function(){if(ht===v){nen();dat()}};if(v)anh().then(f,f);else f()}}s.appendChild(nut('Theo quy hoạch',doi(false),!ht));s.appendChild(nut('Hiện trạng',doi(true),ht));b.appendChild(s);
var g=E('ul','vcgg');(ht?[['#fbfbf8','Nhà phố đã lên hình',1],['#cdbb97','Nền cát, đất đang san'],['#6f7f80','Mặt nước']]:[['#fbfbf8','Nhà phố đã lên hình',1],['#d6ccbb','Nhà theo quy hoạch, chưa xây'],['#587f42','Công viên, sân golf'],['#2f8fae','Biển hồ, kênh nước']]).forEach(function(a){var i=E('li'),e=E('i',a[2]?'vcgn':'');e.style.backgroundColor=a[0];i.appendChild(e);i.appendChild(document.createTextNode(a[1]));g.appendChild(i)});b.appendChild(g);
if(ht)b.appendChild(E('p','vcgd','Ảnh vệ tinh chụp ngày 12/12/2026.'));
if(cur){var t=E('div','vcgc');t.appendChild(E('b','',cur.n));t.appendChild(E('span','',cur.m));t.appendChild(E('span','vcgt',cur.s));b.appendChild(t)}
var r=E('div','vcgr');r.appendChild(nut('Toàn khu',function(){bay(null)},!cur));L.forEach(function(l,i){if(i===4)r.appendChild(E('h4','','Công trình chính'));r.appendChild(nut(l.n,function(){bay(l)},l===cur,l.k?'vcgk':''))});b.appendChild(r);
b.appendChild(E('p','','Hình dựng theo mặt bằng bốn phân khu do đơn vị phân phối đăng, khớp vào ảnh vệ tinh. Quy hoạch 1/500 duyệt tại Quyết định 340/QĐ-UBND ngày 24/1/2025. Kiểu dáng và chiều cao nhà là minh họa. Vị trí có thể lệch vài chục mét. Tiến độ và ngày mở cửa lấy từ các trang tin dự án, có thể thay đổi. Ảnh vệ tinh: Copernicus Sentinel-2.'));pan.appendChild(b);b.scrollTop=sy;var c=r.querySelector('[aria-pressed=true]');if(c&&ph())r.scrollLeft=c.offsetLeft-60}
map.on('styledata',function(){if(!map.getLayer('dnpcg'))return;var o=map.getLayersOrder();if(o.indexOf('dnpcg')<o.indexOf('dnp3d'))map.moveLayer('dnpcg')});
map.on('moveend',function(){if(on&&A.cur()!=='cg')tat()});
function bat(){if(on){bay(null);return}on=true;mini=false;cur=null;ht=false;var n=++seq,d=sec.querySelector('.bdg-dk button[aria-selected=true]');bk=null;if(d){bk=d;d.click()}ve();pan.classList.add('ld');bay(null);load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.add();nen();setTimeout(function(){if(on)anh().catch(function(){av=null})},2500)}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.vcgh span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
function tat(){if(!on)return;on=false;seq++;cur=null;ve();nhan();nen();if(api)api.remove();if(bk&&!ph()&&A.on()&&!A.cur()&&document.contains(bk)&&!sec.querySelector('.bdg-dk button[aria-selected=true]'))bk.click();bk=null}
sec.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('.bdg-dk'))tb=Date.now()},true);
new MutationObserver(function(){var d=on&&Date.now()-tb>800&&sec.querySelector('.bdg-dk button[aria-selected=true]');if(d){bk=d;d.click();return}if(on&&!ph()&&!mini&&sec.querySelector('.bdg-dk button[aria-selected=true]')){mini=true;bk=null;ve()}}).observe(sec,{attributes:true,attributeFilter:['data-dk']});
/* dat ngay sau Lang Dai hoc de de thay */
function dau(){var c=sec.querySelector('.d3r [data-i=cg]'),p=c&&c.parentNode,l=p&&p.querySelector('[data-i=ldh]'),t=l?l.nextSibling:p&&p.firstChild;if(c&&t!==c)p.insertBefore(c,t)}
A.hook.push(function(o){if(o){setTimeout(dau,60);setTimeout(dau,900)}if(!o)tat();else if(api)api.dark(A.dark())});
sec.addEventListener('click',function(){if(on)setTimeout(function(){if(on&&(!A.on()||A.cur()!=='cg'))tat()},0)});
A.add({i:'cg',n:'Vinhomes Cần Giờ',s:'Green Paradise, 2.870 ha',k:'vinhomes green paradise|green paradise|lan bien can gio|vinpearl can gio|vinh tien|vinh ngoc|mui danh vong|dao mat troi',tep:['cg-'+V+'.bin','lop-cg-'+V+'.js'],c:[700,-150],h:60,go:bat});
if(new URLSearchParams(location.search).get('3d')==='cg'){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<8000)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go('cg')},700)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__kh)return;sec.__kh=1;
var B='./assets/3d/',V='3',I='vkh',C=[106.6725,10.7748],F0=[106.7925,10.8935],api=null,D=null,job=null,on=false,seq=0,pan=null,mk=[],nay=false,c=-1,loi=0;
/* khu: ten tren mo hinh, ten trong khung, mo ta, khoa khoi, vi tri khoi, cao dat nhan, 1 = chi hien nhan khi lai gan, mau tren mat bang, khoa o dat */
var K=[1,2,3,4,5,6,7].map(function(n){return['Tháp '+n,'Tháp '+n,'Nhà ở, cao tối đa 45 tầng','t',[n-1],0,0]}).concat([
['Khối đế thương mại','Khối đế thương mại','Dọc Lê Hồng Phong, có vườn trên mái','de',[0,1],0,1],
['Công viên','Công viên trung tâm','15.182,4 m², nằm giữa các tháp','cx',[0],12,0],
['Trường liên cấp','Trường tiểu học và THCS','6.239,2 m², tối đa 5 tầng, 1.200 học sinh','lc',[0],0,0],
['Mầm non','Trường mầm non','3.154,3 m², tối đa 3 tầng, 500 trẻ','mn',[0],0,1],
['Thể thao','Khu thể dục thể thao','5.904,3 m², sân tập và nhà tập','tt',[0],0,1],
['Văn hóa','Công trình văn hóa','2.519,3 m², tối đa 4 tầng','vh',[0],0,0],
['Y tế','Công trình y tế','252,9 m², tối đa 4 tầng','yt',[0],0,1]]);
var DAT=[['ct','Nhà ở và khối đế','42.176,3 m²','#E9BE62'],['cx','Công viên','15.182,4 m²','#8DBB6E'],['gd','Trường học','9.393,5 m²','#D98C86'],['tt','Thể thao','5.904,3 m²','#5E9E78'],['r','Đường','5.799,6 m²','#C9CCD1'],['vh','Văn hóa, y tế','2.772,2 m²','#C77BA6'],['ht','Hạ tầng kỹ thuật','1.450,5 m²','#8C7BB8']];
var SO=[['Khu đất','82.678,8 m²'],['Dân số dự kiến','khoảng 10.000 người'],['Chiều cao','tối đa 45 tầng'],['Tầng hầm','tối đa 3 tầng, có thương mại và bãi xe'],['Đơn vị đề xuất','Tập đoàn Vingroup'],['Đường bao quanh','Cao Thắng, Lê Hồng Phong, Hoàng Dư Khương, 3 Tháng 2'],['Đường mới','rộng 20 m, phía đông'],['Lấy ý kiến','từ 01/10/2026 tại P. Hòa Hưng']];
var X={all:[96,120,55,-12,61,640],nay:[96,140,10,-12,56,600]},XD=[92,110,60,-8,58,520];
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function get(u,b){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return b?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():r.json()})}
function load(){return job||(job=Promise.all([get('kh-'+V+'t.bin',1),get('kh-'+V+'.json'),window.dnpKh?1:js(B+'lop-kh-'+V+'.js')]).then(function(a){D=a[1];api=window.dnpKh(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});api.tam(80,140,340);return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function ll(p){return[C[0]+p[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-p[1]/110575]}
function khoi(k){return D?k[4].map(function(i){return D.K[k[3]][i]}):[]}
function trai(){var k=sec.querySelector('.d3c');return k&&!k.hidden&&k.offsetWidth?Math.round(k.getBoundingClientRect().right-sec.getBoundingClientRect().left):0}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.52)+20:90,left:0,right:0}:{top:70,bottom:40,left:trai(),right:o?(sec.clientWidth<1101?380:440):0}}
/* nhin thang vao mot diem o cao do h: tam ban do la noi tia nhin cham dat phia sau */
function xem(v,t){var q=pads(),pt=v[4]*Math.PI/180,b=v[3]*Math.PI/180,s=v[2]*Math.tan(pt),W=sec.clientWidth-q.left-q.right,vh=map.getCanvas().clientHeight,ds=(v[5]*Math.max(1,950/W*vh/712)+v[2]/Math.cos(pt)),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(C[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:ll([v[0]+Math.sin(b)*s,v[1]-Math.cos(b)*s]),zoom:Math.min(z,19.5),pitch:v[4],bearing:v[3],duration:t===undefined?1600:t,padding:q})}
function toan(t){xem(nay?ph()?[96,140,10,-8,54,440]:X.nay:ph()?XD:X.all,t)}
function sang(){if(!api)return;var o=on&&!nay&&c>=0?khoi(K[c]).filter(function(t){return t[2]}):[];api.chon(o.length?o.map(function(t){return[t[0],t[1],t[2]+3]}):null)}
function bay(){var o=khoi(K[c]),x=[1e9,-1e9],z=[1e9,-1e9],h=0;o.forEach(function(t){h=Math.max(h,t[2]);(t[2]?t[0]:[t[0]]).forEach(function(q){x=[Math.min(x[0],q[0]),Math.max(x[1],q[0])];z=[Math.min(z[0],q[1]),Math.max(z[1],q[1])]})});var r=Math.max(x[1]-x[0],z[1]-z[0]),k=K[c][3];xem([(x[0]+x[1])/2,(z[0]+z[1])/2,h*.45,k==='t'?-14:k==='de'?52:-12,k==='cx'?52:60,k==='cx'?230:Math.max(150,r*1.9,h*2.3)])}
function svg(){if(!D||!D.L)return'';var L=D.L,x=[1e9,-1e9],y=[1e9,-1e9];L.r.forEach(function(p){x=[Math.min(x[0],p[0]),Math.max(x[1],p[0])];y=[Math.min(y[0],p[1]),Math.max(y[1],p[1])]});var P=function(q,f,o){return'<polygon points="'+q.map(function(p){return p.join()}).join(' ')+'" fill="'+f+'"'+(o||'')+'/>'},s=function(p,t){var a=[0,0];p.forEach(function(q){a[0]+=q[0]/p.length;a[1]+=q[1]/p.length});return'<text x="'+a[0].toFixed(1)+'" y="'+(a[1]+5).toFixed(1)+'">'+t+'</text>'};
return'<svg class="kh3-m" viewBox="'+[x[0]-20,y[0]-22,x[1]-x[0]+34,y[1]-y[0]+44].join(' ')+'" role="img" aria-label="Mặt bằng sử dụng đất, phía trên là hướng bắc">'+P(L.r,'#C9CCD1')+['ct','cx','gd','tt','vh','ht'].map(function(k){return P(L[k],DAT.filter(function(d){return d[0]===k})[0][3],' stroke="#fff" stroke-width="1.2"')}).join('')+'<polyline points="'+L.d.map(function(p){return p.join()}).join(' ')+'" stroke="#fff" stroke-width="1.2" fill="none"/>'+D.K.t.map(function(t,i){return'<g data-k="'+i+'" class="'+(i===c?'on':'')+'">'+P(t[0],'#1F3247')+s(t[0],i+1)+'</g>'}).join('')+'<text class="d" x="86" y="'+(y[0]-9)+'">Cao Thắng</text><text class="d" transform="translate(-53,190) rotate(65.5)">Lê Hồng Phong</text></svg>'}
function hang(l){return l.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')}
function ve(top){if(!pan){pan=E('section','kh3');pan.setAttribute('aria-label','Vinhomes Kỳ Hòa');sec.appendChild(pan);pan.addEventListener('click',bam)}
pan.hidden=!on;sec.classList.toggle('kh3o',on);if(!on)return;var y=pan.querySelector('.kh3-b'),sy=y&&!top?y.scrollTop:0;
pan.innerHTML='<div class="kh3-h"><div><b>Vinhomes Kỳ Hòa</b><span>'+(loi?'Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.':D?'238 đường 3 Tháng 2, P. Hòa Hưng (Quận 10 cũ)':'Đang tải mô hình')+'</span></div><button type="button" data-x aria-label="Đóng khung dự án">×</button></div><div class="kh3-s" role="group" aria-label="Chọn cách xem">'+['Theo đồ án','Hiện nay'].map(function(t,i){return'<button type="button" data-n="'+i+'" aria-pressed="'+(+nay===i)+'">'+t+'</button>'}).join('')+'</div><div class="kh3-b"><p class="kh3-t">'+(nay?'Khu đất hiện có khách sạn Kỳ Hòa, quán cà phê, bãi xe và nhiều cây. Dự án chưa xây.':'Đồ án 1/500 đang lấy ý kiến, chưa được duyệt. Dự án chưa xây, chưa mở bán.')+'</p>'+(nay?'':'<div class="kh3-o" role="group" aria-label="Chọn tháp">'+K.slice(0,7).map(function(k,i){return'<button type="button" data-k="'+i+'" aria-pressed="'+(i===c)+'" aria-label="'+k[1]+'">'+(i+1)+'</button>'}).join('')+'</div><p class="kh3-g">7 tháp nhà ở, mỗi tháp tối đa 45 tầng. Số thứ tự do Koh Map đặt để dễ gọi.</p><div class="kh3-l">'+K.slice(7).map(function(k,i){return'<button type="button" data-k="'+(i+7)+'" aria-pressed="'+(i+7===c)+'"><b>'+k[1]+'</b>'+k[2]+'</button>'}).join('')+'</div><h3>Mặt bằng sử dụng đất</h3>'+svg()+'<ul class="kh3-c">'+DAT.map(function(d){return'<li><i style="background:'+d[3]+'"></i>'+d[1]+'<b>'+d[2]+'</b></li>'}).join('')+'</ul>')+'<dl class="kh3-d">'+hang(SO)+'</dl><p class="kh3-q">Vinhomes Kỳ Hòa là tên thị trường đang gọi. Đồ án ghi là Khu đô thị Kỳ Hòa. Trước đây khu đất là dự án Trung tâm Tài chính Việt Nam Berjaya.</p><p class="kh3-q">Vị trí 7 tháp vẽ lại từ sơ đồ trong đồ án, có thể lệch vài mét. Chiều cao đo từ phối cảnh, khoảng 155 m. Mặt nhà, cây và nhà xung quanh là minh họa.</p><p class="kh3-q">Nguồn: hồ sơ đồ án niêm yết tháng 10/2026, đăng trên duanvinhomes.vn, fili.vn, vietnambiz.vn. Nền © OpenStreetMap, Overture Maps. Đối chiếu ngày 24/12/2026.</p></div>';
pan.querySelector('.kh3-b').scrollTop=sy}
function chon(i){c=c===i?-1:i;ve();sang();nhan();if(c>=0)bay();else toan()}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-n],[data-k]');if(!b)return;if(b.hasAttribute('data-x')){tat();map.easeTo({padding:pads(),duration:400});return}if(!api)return;if(b.hasAttribute('data-n')){nay=b.getAttribute('data-n')==='1';c=-1;api.nay(nay);ve(1);sang();nhan();toan()}else chon(+b.getAttribute('data-k'))}
/* nhan ten tren mo hinh */
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on||!api||nay)return;K.forEach(function(k,i){var o=khoi(k)[0],q=[0,0];if(o[2])o[0].forEach(function(v){q[0]+=v[0]/o[0].length;q[1]+=v[1]/o[0].length});else q=o[0];var e=E('button','d3l');e.type='button';e.appendChild(E('span','',k[0]));e.setAttribute('aria-label','Xem '+k[1]);e.onclick=function(x){x.stopPropagation();chon(i)};mk.push({e:e,h:k[5]||o[2]+5,i:i,g:k[6],m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(q)).addTo(map)})});dat()}
function dat(){var z=map.getZoom(),up=Math.sin(map.getPitch()*Math.PI/180)*512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180));mk.forEach(function(m){m.m.setOffset([0,-m.h*up-2]);m.e.style.visibility=z<14.6||m.g&&z<(ph()?17.4:17)&&c!==m.i||ph()&&c>=0&&c!==m.i?'hidden':'';m.e.classList.toggle('on',c===m.i)});tranh()}
/* hai nhan de len nhau thi giu nhan dang chon, roi nhan gan nguoi nhin */
function tranh(){var g=[];mk.map(function(m){var q=map.project(m.m.getLngLat());return{m:m,x:q.x,g:q.y,y:q.y+m.m.getOffset().y,w:m.w||(m.w=m.e.offsetWidth)}}).sort(function(a,b){return(b.m.i===c)-(a.m.i===c)||b.g-a.g}).forEach(function(a){if(a.m.e.style.visibility)return;if(g.some(function(b){return Math.abs(a.x-b.x)<(a.w+b.w)/2+3&&Math.abs(a.y-b.y)<31}))a.m.e.style.visibility='hidden';else g.push(a)})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat()})});
var mz=0;function gan(){if(!mz&&map.getMaxZoom()<20){mz=map.getMaxZoom();map.setMaxZoom(20)}}
function bat(){gan();c=-1;loi=0;if(on&&api){ve(1);sang();nhan();toan();return}on=true;var n=++seq;ve(1);pan.classList.toggle('ld',!D);var m=map.getCenter();toan(Math.hypot(m.lng-C[0],m.lat-C[1])>.05?0:1600);
load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.nay(nay);a.add();ve(1);sang();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq){loi=1;ve(1)}})}
/* dong khung van giu mo hinh de xem; tat 3D hoac sang du an xa moi go */
function tat(){if(!on)return;on=false;seq++;c=-1;sang();ve();nhan()}
function go(){if(api){api.remove();if(A.nho())api=job=null}if(mz&&!A.on()){map.setMaxZoom(mz);mz=0}}
A.hook.push(function(o){if(!o){tat();go()}else if(api)api.dark(A.dark())});
sec.addEventListener('click',function(e){if(on&&!(pan&&pan.contains(e.target)))setTimeout(function(){if(on&&(!A.on()||A.cur()!==I)){tat();if(A.on())go()}},0)});
map.on('moveend',function(){if(!A.on())return;if(on&&A.cur()!==I)tat();if(api&&!on&&A.cur()!==I){var m=map.getCenter();if(Math.hypot(m.lng-C[0],m.lat-C[1])>A.xa(.03,.013))go()}});
A.add({i:I,n:'Vinhomes Kỳ Hòa',s:'8,27 ha, 7 tháp, đang lấy ý kiến',c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180)+96,(F0[1]-C[1])*110575+120],h:212,tep:['kh-'+V+'t.bin','lop-kh-'+V+'.js'],k:'ky hoa|khu do thi ky hoa|vin ky hoa|vinhome ky hoa|vinh han ky hoa|vinhomes quan 10|berjaya',go:bat});
if(new URLSearchParams(location.search).get('3d')===I){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go(I)},300)},200)}
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__ngx)return;sec.__ngx=1;
var B='./assets/3d/',V='5',C=[106.79594,10.89092],F0=[106.7925,10.8935],api=null,D=null,job=null,on=false,seq=0,pan=null,mk=[];
var H={u:'Đông',r:'Nam',d:'Tây',l:'Bắc'},HG={u:100,r:190,d:280,l:10},P=['1 phòng ngủ','2 phòng ngủ','3 phòng ngủ'];
/* TH: thu tu nut; phia tren va phia duoi cua ban ve mat bang; TR: phia nhin vao san trong */
var TH=['F','L','T','S','K','C'],TN={F:'Funny',L:'Lovely',T:'Trendy',S:'Sporty',K:'Kindly',C:'Creative'},PH={F:['Phía Bắc, đường Thống Nhất','Phía Nam, sân trong'],L:['Phía Đông','Phía Tây, sân trong'],T:['Phía Đông','Phía Tây, hồ bơi'],S:['Phía Đông','Phía Tây'],K:['Phía Đông, sân trong','Phía Tây'],C:['Phía Đông, hồ bơi','Phía Tây']},TR={F:'r',L:'d',T:'d',K:'u',C:'u'};
/* tang 10: mot can 2 phong doi thanh can 1 phong 56,78 m2; ban ve chi co cho Trendy, Sporty, Creative */
var M10={T:'15',S:'19',C:'19'};
var TG=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],AN=[['pc','Toàn cảnh từ hướng Tây Bắc'],['pc2','Phối cảnh hoàng hôn'],['cq','Bản vẽ cảnh quan'],['ho','Hồ bơi trung tâm'],['cay','Quảng trường cây tri thức'],['choi','Sân chơi trẻ em'],['san','Sân thể thao'],['pho','Dãy shop chân tháp'],['f1','Mặt bằng tầng 1'],['f2','Mặt bằng tầng 2'],['f3','Mặt bằng tầng 3']];
var TT=[['Vị trí','mặt tiền Thống Nhất, P. Đông Hòa'],['Đơn vị phát triển','Hưng Thịnh'],['Quy mô','6 tháp, 19 tầng, 1 hầm'],['Khu đất','29.308,6 m²'],['Căn hộ','1 đến 3 phòng ngủ'],['Diện tích','50,17 đến 84,04 m²'],['Tầng 1 và 2','shop, siêu thị, phòng gym'],['Tiện ích','hồ bơi khoảng 600 m², sân thể thao, sân chơi, trường mầm non']];
var CN=[['Toàn dự án',[-2,-15],20,48,60,400],['Hồ bơi',[-3,8],0,-170,46,92],['Cây tri thức',[10,-41],2,10,54,60],['Trường mầm non',[-31,97],4,-22,60,120],['Mặt đường Thống Nhất',[14,-140],18,160,68,150],['Sân thể thao',[12,-90],0,10,48,72]];
var nen=0,c={t:0,f:12,u:'',pn:'',h:'',g:0};
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function get(u,b){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return b?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():r.json()})}
function load(){return job||(job=Promise.all([get('ngx-5c.bin',1),get('ngx-'+V+'.json'),window.dnpNgx?1:js(B+'lop-ngx-'+V+'.js')]).then(function(a){D=a[1];api=window.dnpNgx(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function so(n){return String(n).replace('.',',')}

function im(n){return B+'ngx-'+n+'-'+V+'.webp'}
function ll(p){return[C[0]+p[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-p[1]/110575]}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.52)+30:90,left:0,right:0}:{top:70,bottom:40,left:sec.classList.contains('d3f')?0:236,right:o?(sec.clientWidth<1101?380:440):0}}
/* nhin thang vao mot diem o cao do h: tam ban do la noi tia nhin cham dat phia sau */
function xem(p,h,br,pt,d,t){var P=pt*Math.PI/180,b=br*Math.PI/180,s=h*Math.tan(P),q=pads(),vh=map.getCanvas().clientHeight,ds=(d+h/Math.cos(P))*(ph()?1.25:1),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(C[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:ll([p[0]+Math.sin(b)*s,p[1]-Math.cos(b)*s]),zoom:z,pitch:pt,bearing:br,duration:t===undefined?1500:t,padding:q})}
function canh(i,t){var v=CN[i];xem(v[1],v[2],v[3],v[4],v[5]*(i||sec.clientWidth>1300?1:ph()?1.4:1.12),t)}
function N(){return TH[c.t-1]}
function T(){return D.t[N()]}
/* tang 3 cua Sporty va Creative la cho de xe */
function co(){return c.f>3||(c.f===3&&N()!=='S'&&N()!=='C')}
/* loai can o tang dang xem: [so phong, dien tich, ban ve] */
function lo(u){return c.f===10&&M10[N()]===u[0]?[1,56.78,'n'+(u[6].charAt(1)||'')]:[u[1],u[2],u[6]]}
function hop(u){return co(u)&&(!c.pn||lo(u)[0]==c.pn)&&(!c.h||u[3]===c.h)}
function la(u){return u[0]===c.u}
function sang(){if(!api)return;var u=on&&c.t?T().u.filter(la)[0]:null;if(!u||!co(u)){api.chon(null);return}var y=api.H.Y;api.chon(u[5],y[c.f]+.1,y[c.f+1]-.1)}
function bayCan(){var u=T().u.filter(la)[0];if(!u||!co(u))return;var p=[0,0],tr=TR[N()]===u[3];u[5].forEach(function(q){p[0]+=q[0]/u[5].length;p[1]+=q[1]/u[5].length});var y=api.H.Y,h=(y[c.f]+y[c.f+1])/2,b=HG[u[3]]+180+(tr?10:18);xem(p,h,((b+180)%360+360)%360-180,tr?50:62,(tr?46:78)*(ph()?1.15:1))}
/* goc nhin tung thap: tu phia ngoai du an nhin vao, khong bi thap khac che */
var GT={F:165,L:-60,T:-100,S:-110,K:65,C:60};
function bayThap(t){var n=TH[t-1];xem(api?api.H.tam[n]:[0,0],30,GT[n],62,ph()?230:175)}
function opt(v,s,l){return'<option value="'+v+'"'+(String(v)===String(s)?' selected':'')+'>'+l+'</option>'}
/* so can dat o giua phan rong nhat cua can */
function tam(q){return mid(q)}
function mid(q){var x=q.map(function(p){return p[0]}),y=q.map(function(p){return p[1]});return[(Math.min.apply(0,x)+Math.max.apply(0,x))/2,(Math.min.apply(0,y)+Math.max.apply(0,y))/2]}
function ve(){if(!pan){pan=E('section','ngx');pan.setAttribute('aria-label','Dự án New Galaxy');sec.appendChild(pan);pan.addEventListener('click',bam);pan.addEventListener('change',doi);pan.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('g[data-u]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();chon(g.getAttribute('data-u'))}})}
pan.hidden=!on;sec.classList.toggle('ngxo',on);if(!on)return;var y=pan.querySelector('.ngx-b'),sy=y?y.scrollTop:0,gx=(pan.querySelector('.ngx-g')||{}).scrollLeft||0,s='<div class="ngx-h"><div><b>New Galaxy</b><span>'+(D?'6 tháp, đường Thống Nhất, Dĩ An':'Đang tải mô hình')+'</span></div><button type="button" data-x="dong" aria-label="Đóng khung dự án">×</button></div>';
if(D)s+='<div class="ngx-b"><div class="ngx-s" role="group" aria-label="Chọn khối">'+['Tổng thể'].concat(TH.map(function(k){return TN[k]})).map(function(n,i){return'<button type="button" data-t="'+i+'" aria-pressed="'+(i===c.t)+'">'+n+'</button>'}).join('')+'</div>'+(c.t?vThap():vTong())+'</div>';
pan.innerHTML=s;y=pan.querySelector('.ngx-b');if(y)y.scrollTop=sy;y=pan.querySelector('.ngx-g');if(y)y.scrollLeft=gx}
function vTong(){var g=AN[c.g],z=D.i[g[0]];return'<div class="ngx-w">'+CN.map(function(v,i){return'<button type="button" data-n="'+i+'">'+v[0]+'</button>'}).join('')+'</div><div class="ngx-n"><span>'+g[1]+'</span><button type="button" data-z="'+g[0]+'|'+g[1]+'">Phóng to</button></div><button type="button" class="ngx-p" data-z="'+g[0]+'|'+g[1]+'" aria-label="Phóng to '+g[1]+'"><img src="'+im(g[0])+'" width="'+z[0]+'" height="'+z[1]+'" alt="'+g[1]+'"></button><div class="ngx-g" style="margin-top:8px">'+AN.map(function(a,i){return'<button type="button" data-g="'+i+'" aria-pressed="'+(i===c.g)+'"><img src="'+im('nho-'+a[0])+'" alt="" loading="lazy">'+a[1]+'</button>'}).join('')+'</div><div class="ngx-c"><dl>'+TT.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div><a class="ngx-a" href="https://bconaria.vn/view-360/" target="_blank" rel="noopener">Xem cảnh 360° thực tế</a><p class="ngx-q">Cảnh 360° do Bcons Aria công bố, chụp ngay bên cạnh. Trong cảnh đó đã thấy đủ sáu tháp, còn quây lưới xanh thi công. Mô hình ở đây dựng theo thiết kế khi hoàn thiện.</p><p class="ngx-q">Mặt bằng và phối cảnh theo tài liệu dự án do các đơn vị phân phối công bố, đối chiếu ngày 23/12/2026. Vị trí khớp ảnh vệ tinh, có thể lệch vài mét. Màu, cây và chiều cao từng tầng là gần đúng. Nhà xung quanh theo © OpenStreetMap, Overture Maps.</p>'}
function vThap(){var n=N(),t=T(),i=TG.indexOf(c.f),z=t.w/392,s='<div class="ngx-f"><div class="ngx-t"><button type="button" data-x="xuong" aria-label="Xuống một tầng"'+(i?'':' disabled')+'>−</button><select data-s="f" aria-label="Tầng">'+TG.map(function(f){return opt(f,c.f,'Tầng '+f)}).join('')+'</select><button type="button" data-x="len" aria-label="Lên một tầng"'+(i<TG.length-1?'':' disabled')+'>+</button></div>';
if(!co()){var k='f'+c.f,w=D.i[k],a='Mặt bằng tầng '+c.f;return s+'</div><div class="ngx-n"><span>'+a+'</span><button type="button" data-z="'+k+'|'+a+'">Phóng to</button></div><button type="button" class="ngx-p" data-z="'+k+'|'+a+'" aria-label="Phóng to '+a+'"><img src="'+im(k)+'" width="'+w[0]+'" height="'+w[1]+'" alt="'+a+'"></button><p class="ngx-q">'+(c.f<3?'Tầng 1 và 2 là khu thương mại, bản vẽ gồm cả sáu tháp.':'Tầng 3 của Sporty và Creative là chỗ để xe. Căn hộ bắt đầu từ tầng 4.')+' Chạm vào bản vẽ để phóng to.</p>'}
var ok=t.u.filter(hop),su=t.u.filter(la)[0],pl=t.u.filter(co).length;if(su&&!co(su))su=null;
s+='<select data-s="pn" aria-label="Số phòng">'+opt('',c.pn,'Số phòng')+P.map(function(p,i){return t.u.some(function(u){return lo(u)[0]===i+1})?opt(i+1,c.pn,p):''}).join('')+'</select><select data-s="h" aria-label="Hướng">'+opt('',c.h,'Hướng')+['u','r','d','l'].filter(function(h){return t.u.some(function(u){return u[3]===h})}).map(function(h){return opt(h,c.h,H[h])}).join('')+'</select></div><div class="ngx-n"><span>'+(ok.length===pl?pl+' căn ở tầng '+c.f:ok.length?ok.length+' căn phù hợp':'Không có căn phù hợp')+'</span>'+(c.pn||c.h?'<button type="button" data-x="boloc">Bỏ lọc</button>':'<button type="button" data-z="tang-'+n+'|Tháp '+TN[n]+'">Phóng to</button>')+'</div>';
s+='<div class="ngx-m"><p class="ngx-d">'+PH[n][0]+'</p><svg viewBox="0 0 '+t.w+' '+t.h+'" role="group" aria-label="Mặt bằng tháp '+TN[n]+'"><image href="'+im('tang-'+n)+'" width="'+t.w+'" height="'+t.h+'"/>'+t.u.slice().sort(function(a,b){return(a===su)-(b===su)}).map(function(u){var m=tam(u[4]),y=hop(u),o=u===su,q=co(u);return'<g'+(q?' data-u="'+u[0]+'" tabindex="0" role="button" aria-label="Căn '+u[0]+', '+P[lo(u)[0]-1]+'"':'')+'><path d="M'+u[4].join('L')+'Z" fill="'+(o?'#D6332A':'#fff')+'" fill-opacity="'+(o?.16:y?.001:.8)+'" stroke="'+(o?'#D6332A':'none')+'" stroke-width="'+z*3+'"/>'+(q?'<circle cx="'+m[0]+'" cy="'+m[1]+'" r="'+z*10.5+'" fill="'+(o?'#D6332A':y?'#111':'#B9BCC2')+'"/><text x="'+m[0]+'" y="'+(m[1]+z*4.3)+'" text-anchor="middle" font-size="'+z*11.5+'" font-weight="700" fill="#fff" font-family="Inter,sans-serif">'+u[0]+'</text>':'')+'</g>'}).join('')+'</svg><p class="ngx-d">'+PH[n][1]+'</p></div>';
if(su){var q=lo(su),mz=D.i['mau-'+q[2]],l='Căn '+n+'.'+su[0],lb=q[2].charAt(0);s+='<div class="ngx-c" data-card="1"><h4>'+TN[n]+', tầng '+c.f+', căn '+su[0]+'</h4><button type="button" class="ngx-z" data-z="mau-'+q[2]+'|'+l+'" aria-label="Phóng to thiết kế căn '+su[0]+'"><span>Phía này nhìn ra hướng '+H[su[3]]+'</span><img src="'+im('mau-'+q[2])+'" width="'+mz[0]+'" height="'+mz[1]+'" alt="Thiết kế căn '+su[0]+'"></button><p>Thiết kế mẫu của loại căn này. Chạm để phóng to.</p><dl><dt>Phòng</dt><dd>'+P[q[0]-1]+'</dd><dt>Nhà vệ sinh</dt><dd>'+(lb==='c'||lb==='h'?2:1)+'</dd><dt>Diện tích</dt><dd>'+so(q[1].toFixed(2))+' m²</dd><dt>Hướng ban công</dt><dd>'+H[su[3]]+(TR[n]===su[3]?', nhìn vào sân trong':'')+'</dd></dl></div>'}
s+='<div class="ngx-l">'+ok.map(function(u){return'<button type="button" data-u="'+u[0]+'" aria-pressed="'+(u===su)+'"><b>Căn '+u[0]+'</b><span>'+P[lo(u)[0]-1]+', '+so(lo(u)[1].toFixed(2))+' m²</span><span>'+H[u[3]]+'</span></button>'}).join('')+'</div>';
return s+'<p class="ngx-q">'+(c.f===10&&!M10[n]?'Tầng 10 của tháp này có thể khác vài căn, chưa tìm thấy bản vẽ riêng. ':'')+'Theo mặt bằng đã công bố cho tầng 3 đến 18. Hướng tính theo vị trí tòa nhà trên bản đồ. Chưa có giá và tình trạng bán của từng căn.</p>'}
function chon(u){c.u=c.u===u?'':u;ve();sang();if(c.u){bayCan();var k=pan.querySelector('[data-card]'),b=pan.querySelector('.ngx-b');if(k)b.scrollTo({top:k.offsetTop-b.offsetTop-8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function tang(f){c.f=f;var u=c.t&&T().u.filter(la)[0];if(u&&!co(u))c.u='';ve();sang();if(c.u)bayCan()}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-t],[data-u],[data-g],[data-n],[data-z]');if(!b)return;var x=b.getAttribute('data-x'),v;if(x==='dong'){tat();map.easeTo({padding:pads(),duration:400});return}
if(x==='xuong')tang(TG[Math.max(0,TG.indexOf(c.f)-1)]);else if(x==='len')tang(TG[Math.min(TG.length-1,TG.indexOf(c.f)+1)]);else if(x==='boloc'){c.pn=c.h='';ve()}
else if((v=b.getAttribute('data-t'))!==null){if(+v===c.t)return;c.t=+v;c.u='';ve();pan.querySelector('.ngx-b').scrollTop=0;sang();if(c.t)bayThap(c.t);else canh(0)}
else if((v=b.getAttribute('data-u'))!==null)chon(v);else if((v=b.getAttribute('data-g'))!==null){c.g=+v;ve()}else if((v=b.getAttribute('data-n'))!==null)canh(+v);else if((v=b.getAttribute('data-z'))!==null)to(v.split('|'))}
function doi(e){var s=e.target.getAttribute('data-s');if(!s)return;if(s==='f'){tang(+e.target.value);return}c[s]=e.target.value;var u=T().u.filter(la)[0];if(u&&!hop(u)){c.u='';sang()}ve()}
/* xem ban ve lon: keo, chum hai ngon, lan chuot, cham hai lan */
/* khung xem anh chung cua Du an 3D (window.__xemanh, xem.js): keo sang anh ke; chua co thi dung khung rieng ben duoi */
var MC=[['e','50,17',1],['g','50,91',1],['n','56,78',1],['o','62,30',2],['b','62,77',2],['p','63,93',2],['h','65,75',2],['c','84,04',3]];
function to(a){if(!window.__xemanh)return to1(a);var l=AN.concat(TH.map(function(k){return['tang-'+k,'Mặt bằng tháp '+TN[k]]}),MC.map(function(m){return['mau-'+m[0],'Mẫu căn '+m[1]+' m², '+P[m[2]-1]]})),v=-1;
l.forEach(function(x,i){if(x[0].slice(0,5)===a[0].slice(0,5)&&(x[0]===a[0]||(a[0].slice(0,4)==='mau-'&&a[0]===x[0]+'2'))){v=i;l[i]=a}});if(v<0)return to1(a);
window.__xemanh(l.map(function(x){var z=D.i[x[0]];return{s:im(x[0]),n:x[1],w:z[0],h:z[1],t:im('nho-'+x[0].replace(/^(mau-.)2$/,'$1'))}}),v,{ten:'New Galaxy'})}
function to1(a){var G=D.i[a[0]],v=E('div','ngxv'),i=new Image(),W=document.documentElement.clientWidth,Hh=innerHeight,m=Math.min(W/G[0],(Hh-84)/G[1]),k=m,x=0,y=0,ps={},l=0,bk=document.activeElement;v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label',a[1]);i.src=im(a[0]);i.alt=a[1];i.width=G[0];i.draggable=false;v.appendChild(i);v.appendChild(E('p','','New Galaxy, '+a[1]));var q=E('button','','×');q.type='button';q.setAttribute('aria-label','Đóng');v.appendChild(q);
function dat(){var w=G[0]*k,h=G[1]*k;x=w<W?(W-w)/2:Math.min(40,Math.max(W-w-40,x));y=h<Hh-84?72+(Hh-84-h)/2:Math.min(80,Math.max(Hh-h-40,y));i.style.transform='translate('+x+'px,'+y+'px) scale('+k+')'}
function zo(f,p,r){var n=Math.max(m,Math.min(m*8,k*f));x=p-(p-x)*n/k;y=r-(r-y)*n/k;k=n;dat()}
function xong(){removeEventListener('keydown',ph2,true);v.remove();if(bk&&bk.isConnected)bk.focus({preventScroll:true})}function ph2(e){if(e.key==='Escape'){e.stopPropagation();xong()}else if(e.key==='Tab'){e.preventDefault();q.focus()}}
v.addEventListener('wheel',function(e){e.preventDefault();zo(Math.exp(-e.deltaY*.0016),e.clientX,e.clientY)},{passive:false});
v.addEventListener('pointerdown',function(e){if(e.target===q)return;v.setPointerCapture(e.pointerId);ps[e.pointerId]=[e.clientX,e.clientY];if(e.isPrimary){if(e.timeStamp-l<300){zo(k>m*1.4?m/k:3,e.clientX,e.clientY);l=0}else l=e.timeStamp}});
v.addEventListener('pointermove',function(e){var p=ps[e.pointerId];if(!p)return;var o=Object.keys(ps),n=[e.clientX,e.clientY];if(o.length===1){x+=n[0]-p[0];y+=n[1]-p[1];dat();if(Math.hypot(n[0]-p[0],n[1]-p[1])>6)l=0}else{var r=ps[o[0]==e.pointerId?o[1]:o[0]];l=0;zo(Math.hypot(n[0]-r[0],n[1]-r[1])/Math.max(1,Math.hypot(p[0]-r[0],p[1]-r[1])),(n[0]+r[0])/2,(n[1]+r[1])/2)}ps[e.pointerId]=n});
['pointerup','pointercancel'].forEach(function(t){v.addEventListener(t,function(e){delete ps[e.pointerId]})});q.onclick=xong;addEventListener('keydown',ph2,true);document.body.appendChild(v);dat();q.focus({preventScroll:true})}
/* nhan hai thap */
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on||!api)return;mk=TH.map(function(k,i){var l=[TN[k],api.H.tam[k],70,i+1],e=E('button','d3l');e.type='button';e.appendChild(E('span','',l[0]));e.setAttribute('aria-label','Xem '+l[0]);e.onclick=function(x){x.stopPropagation();c.t=l[3];c.u='';ve();pan.querySelector('.ngx-b').scrollTop=0;sang();bayThap(l[3])};return{e:e,l:l,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l[1])).addTo(map)}});dat2()}
function dat2(){var z=map.getZoom(),up=Math.sin(map.getPitch()*Math.PI/180)*512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180));mk.forEach(function(m){m.m.setOffset([0,-m.l[2]*up-2]);m.e.style.visibility=z<15.8||c.u?'hidden':'';m.e.classList.toggle('on',c.t===m.l[3])})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat2()})});
/* ban do goc chi phong toi 18: xem can ho can gan hon */
var mz=0;function gan(){if(!mz&&map.getMaxZoom()<20){mz=map.getMaxZoom();map.setMaxZoom(20)}}
function bat(){gan();if(on&&D){c.t=0;c.u='';ve();sang();canh(0);return}on=true;c.t=0;c.u='';var n=++seq;ve();pan.classList.toggle('ld',!D);var m=map.getCenter(),xa=Math.hypot(m.lng-C[0],m.lat-C[1])>.03;nen=0;canh(0,xa?0:1500);
load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.add();ve();sang();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.ngx-h span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
/* dong khung van giu mo hinh de xem; tat 3D hoac sang du an xa moi go */
function tat(){if(!on)return;on=false;seq++;c.u='';sang();ve();nhan()}
function ve0(){if(mz){map.setMaxZoom(mz);mz=0}}
/* lam nen: mo mot du an Bcons hay Lang Dai hoc gan day thi sau thap tu hien, khong khung khong nhan thap; di xa thi go */
function xa(){var m=map.getCenter();return Math.hypot(m.lng-C[0],m.lat-C[1])}
function lamNen(){if(on||!A.on())return;if(xa()>A.xa(.05,.013)){if(api&&nen){api.remove();nen=0;if(A.nho())api=job=null}return}if(nen||map.getZoom()<13)return;nen=1;load().then(function(a){if(on)return;if(!A.on()||xa()>A.xa(.05,.013)){nen=0;return}a.dark(A.dark());a.add()}).catch(function(){nen=0})}
/* nut nam ngay truoc Lang Dai hoc, gan cac du an Bcons cung khu */
function dau(){var x=sec.querySelector('.d3r [data-i=ngx]'),p=x&&x.parentNode,l=p&&p.querySelector('[data-i=ldh]');if(l&&x.nextSibling!==l)p.insertBefore(x,l)}
var hn=0;A.hook.push(function(o){clearTimeout(hn);if(o){[0,300,900].forEach(function(t){setTimeout(dau,t)});hn=setTimeout(lamNen,1500)}if(!o){tat();ve0();nen=0;if(api){api.remove();if(A.nho())api=job=null}}else if(api)api.dark(A.dark())});
sec.addEventListener('click',function(e){if(on&&!(pan&&pan.contains(e.target)))setTimeout(function(){if(on&&(!A.on()||A.cur()!=='ngx')){tat();ve0();nen=A.on()?1:0}},0)});
map.on('moveend',function(){if(!A.on())return;if(on&&A.cur()!=='ngx'){tat();ve0();nen=1}if(!on){clearTimeout(hn);hn=setTimeout(lamNen,500)}});
A.add({i:'ngx',n:'New Galaxy',s:'6 tháp 19 tầng, đường Thống Nhất',c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180),(F0[1]-C[1])*110575],h:72,go:bat,tep:['ngx-5c.bin','lop-ngx-'+V+'.js']});
if(new URLSearchParams(location.search).get('3d')==='ngx'){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<8000)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go('ngx')},700)},200)}
})();


(function(){
var sec=document.getElementById('bdg');if(!sec||sec.__cot)return;sec.__cot=1;
var sl=document.getElementById('bdgsl'),fd=sec.querySelector('.bdg-fd');if(sl&&fd)fd.appendChild(sl);
var mq=matchMedia('(min-width:701px)'),nen=document.createElement('div'),ds=[],hen=0,cu='';nen.className='cotn';nen.setAttribute('aria-hidden','true');nen.hidden=true;sec.appendChild(nen);
function hien(e){return !!e&&!e.hidden&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'}
function dat(e,k,v){if(e.style.getPropertyValue(k)!==v)e.style.setProperty(k,v)}
var ro=window.ResizeObserver?new ResizeObserver(goi):null;
function xep(){hen=0;var t=sec.querySelector('.bdg-tim');
 
 /* goi y trong o tim cua bang Khu vuc luon dung voi tab dang chon */
 var kq=document.querySelector('#kvp .kvp-q'),kb=document.querySelector('#kvp .kvp-sw button[aria-pressed=true]'),kt=kb&&{q:'Tìm quận',p:'Tìm phường',m:'Tìm tuyến Metro'}[kb.getAttribute('data-m')];if(kq&&kt&&kq.placeholder!==kt){kq.placeholder=kt;kq.setAttribute('aria-label',kt)}
 bt('.n3t','nhà 3D','<path d="M3 11l9-7 9 7"/><path d="M5 9.500V20h14V9.500"/><path d="M12 11l3.500 2v3.500L12 18.500l-3.500-2V13z"/><path d="M8.500 13l3.500 2 3.500-2M12 15v3.500"/>');bt('.qh-lg','chú giải quy hoạch sử dụng đất','<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>');
 var R=['.d3c','.d3p','.n3t','.n3p','.op-tg','.qh-lg'].map(function(q){return sec.querySelector(q)});
 function hi(e){return !!e&&!e.hidden&&(hien(e)||e.classList.contains('cotk')&&e.getClientRects().length>0)}[t,sec].concat(R).forEach(function(e){if(e&&ro&&ds.indexOf(e)<0){ds.push(e);ro.observe(e)}});
 /* man hinh hep: khung thong tin diem nam ben trai thi cac hang cot trai nhuong cho */
 var pp=mq.matches&&sec.querySelector('.maplibregl-popup'),pr=pp&&pp.getBoundingClientRect(),che=!!pr&&pr.width>0&&pr.left-sec.getBoundingClientRect().left<288;if(sec.classList.contains('cotp')!==che)sec.classList.toggle('cotp',che);
 var L=mq.matches&&hien(t)&&!che?R.filter(hi):[],co=L.length>0;if(sec.classList.contains('cot')!==co)sec.classList.toggle('cot',co);if(nen.hidden===co)nen.hidden=!co;if(!co){R.forEach(function(e){if(e)e.classList.remove('cotk')});rut(false);return}if(sec.classList.contains('d3')&&!(innerHeight<=500&&matchMedia('(pointer:coarse)').matches))L.sort(function(x,y){return(x===R[0]||x===R[1])-(y===R[0]||y===R[1])});
 var thu=t.classList.contains('mn'),hep=thu&&!hien(R[0]);if(thu&&!hep&&innerHeight>500){var om=t.querySelector('.tim-o');if(om){om.click();goi();return}}rut(hep);if(hep)L=L.filter(function(e){return e!==R[3]});
 var ngg=innerHeight<=500&&matchMedia('(pointer:coarse)').matches,y0=t.offsetTop,y=y0,ft=sec.querySelector('.bdg-ft'),d3=sec.classList.contains('d3'),day=sec.clientHeight-(d3||!ft?34:ft.offsetHeight+24),mo=null,cuoi=hep||ngg?0:40;
 
 if(ngg)day=sec.clientHeight-8;L.forEach(function(e){if(mo){e.classList.add('cotk');return}e.classList.remove('cotk');dat(e,'--ct',y+'px');dat(e,'--cm',Math.max(ngg?90:160,day-y-cuoi)+'px');y+=e.offsetHeight;if(e.matches('.d3c,.n3p,.qh-lg:not(.mn)'))mo=e});L.forEach(function(e,k){e.classList.toggle('cotd',e===mo||!mo&&k===L.length-1)});
 var a=y0;dat(t,'--ch',y-y0+'px');dat(nen,'top',a+'px');dat(nen,'height',y-a+cuoi+'px')}

var S0='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',HN='.n3t,.op-tg,.qh-lg';
function bt(q,ten,ve){var e=sec.querySelector(q);if(!e)return;if(!e.querySelector('.coti')){var i=document.createElement('span');i.className='coti';if(q==='.qh-lg'){i.setAttribute('role','button');i.setAttribute('aria-label','Mở '+ten)}i.innerHTML=S0+ve+'</svg>';(e.querySelector('.qh-lh')||e).insertBefore(i,(e.querySelector('.qh-lh')||e).firstChild)}}
function rut(co){if(sec.classList.contains('cotr')!==co)sec.classList.toggle('cotr',co);[['.n3t','Nhà đã dựng 3D'],['.op-tg','Tầng cao, hệ số, mật độ'],['.qh-lg','Quy hoạch sử dụng đất'],['.d3p','Dự án 3D']].forEach(function(a){var e=sec.querySelector(a[0]);if(!e)return;if(co){if(!e.hasAttribute('data-ct')){e.setAttribute('data-ct',e.getAttribute('title')||'');e.title=a[1]}}else if(e.hasAttribute('data-ct')){var c=e.getAttribute('data-ct');if(c)e.title=c;else e.removeAttribute('title');e.removeAttribute('data-ct')}});var b=sec.querySelector('.qh-lg .coti');if(b){b.tabIndex=co?0:-1;if(co)b.removeAttribute('aria-hidden');else b.setAttribute('aria-hidden','true')}}
document.addEventListener('click',function(e){if(!sec.classList.contains('cotr')||!e.target.closest)return;var h=e.target.closest(HN);if(!h||!sec.contains(h))return;e.preventDefault();e.stopImmediatePropagation();var o=sec.querySelector('.bdg-tim .tim-o'),q=document.getElementById('bdgtimq');if(o)o.click();if(q)q.blur();xep();var f=h.classList.contains('qh-lg')?h.querySelector('.qh-lx'):h;if(f&&!sec.classList.contains('cotr')&&h.classList.contains('qh-lg')&&h.classList.contains('mn'))f.click();if(h.classList.contains('n3t')&&!sec.classList.contains('cotr')&&!(h.getAttribute('aria-checked')==='true'&&h.getAttribute('aria-expanded')==='true'))h.click();if(f&&e.detail===0)f.focus()},true);
/* o .coti cua chu giai la span de cac doan khac tim nut trong chu giai van gap nut thu gon */
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('coti')){e.preventDefault();e.target.click()}},true);
function goi(){if(!hen)hen=requestAnimationFrame(xep)}
new MutationObserver(goi).observe(sec,{attributes:true,attributeFilter:['class'],childList:true});
sec.addEventListener('click',goi);window.addEventListener('resize',goi);setInterval(function(){if(!document.hidden)xep()},700);xep();
})();

/* nhan tren ban do cham vao thanh nut hoac bang thi an ca nhan, khong de lo nua chu (ra soat 24/12) */
(function(){var sec=document.getElementById('bdg'),map=window.__bdgMap,h=0,t0=0;if(!sec||!map||sec.__kdc)return;sec.__kdc=1;

var K=[],cv=map.getCanvas();
function khung(){K=[];var W=innerWidth,H=innerHeight,f=function(e,nv){var r=e.getBoundingClientRect();if(r.width>15&&r.height>10&&r.width*r.height<W*H*.62&&getComputedStyle(e).visibility!=='hidden')K.push({l:r.left,r:r.right,t:r.top,b:r.bottom,nv:nv})};
[].forEach.call(sec.children,function(e){var c=e.classList;if(e.contains(cv)||c.contains('bdg-vh')||c.contains('n3v')||c.contains('d3l'))return;if(c.contains('bdg-ft')){if(W<701)f(e);return}if(c.contains('gtnvn')){f(e);return}if(/gtnv/.test(e.className))return;f(e)});
[].forEach.call(sec.querySelectorAll('#kvp,.maplibregl-ctrl-bottom-right'+(W<701?',#bdgch,.gtnvb,.gtnvh':'')),function(e){f(e,/gtnv/.test(e.className))});
[].forEach.call(document.querySelectorAll('header.top,.tabbar'),function(e){f(e)})}
function bac(c){return c.contains('on')?0:c.contains('gtnvl')?1:c.contains('n3v')?2:c.contains('tql')?5:c.contains('ldl')||c.contains('d3m')?4:3}
function soi(){h=0;t0=Date.now();var N=sec.querySelectorAll('.n3v,.d3l,.tql'),L=[],D=[];if(!N.length)return;if(!map.isMoving()||!K.length)khung();
[].forEach.call(N,function(e,i){if(e.style.visibility==='hidden'||e.style.display==='none')return;var r=e.getBoundingClientRect();if(!r.width||r.right<0||r.bottom<0||r.left>innerWidth||r.top>innerHeight)return;L.push({e:e,r:r,n:bac(e.classList),i:i})});
L.sort(function(a,b){return a.n-b.n||a.i-b.i}).forEach(function(x){var r=x.r,g=x.e.classList,q=(g.contains('n3v')?x.e:x.e.querySelector('span')||x.e).getBoundingClientRect(),c=K.some(function(k){return!(k.nv&&g.contains('gtnvl'))&&r.left<k.r-2&&r.right>k.l+2&&r.top<k.b-2&&r.bottom>k.t+2});
if(!c&&!g.contains('n3v')){c=D.some(function(k){return q.left<k.right-5&&q.right>k.left+5&&q.top<k.bottom-4&&q.bottom>k.top+4});if(!c)D.push(q)}x.c=c});
L.forEach(function(x){/* nhan nha pho luc dung yen da duoc xep tranh nut san */if(x.c&&x.e.classList.contains('n3v')&&!map.isMoving())x.c=false;if(x.e.classList.contains('kd-che')!==x.c)x.e.classList.toggle('kd-che',x.c)})}
function goi(){if(!h)h=setTimeout(soi,Math.max(60,300-(Date.now()-t0)))}
map.on('move',goi);map.on('idle',goi);sec.addEventListener('click',function(){setTimeout(goi,350)})})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.hook||sec.__tiq)return;sec.__tiq=1;
var B='./assets/3d/',V='16',KZ=110575,O,KX,R0,P;
/* moi khu: o goc toa do, c tam (met), r tam xa bat dau tai, m du an lam moc khi khong mo du an nao, P cac du an trong khu */

var K={uni:{v:'21',o:[106.7925,10.8935],c:[0,20],r:5000,m:['Bcons Uni Valley',-97,183],P:{center:['Bcons Center City',222,-218],aria:['Bcons Aria',319,3],plaza:['Bcons Plaza',-75,36],diamond:['Bcons Green Diamond',44,75],city:['Bcons City',101,123],emerald:['Bcons Green Emerald',168,206],topaz:['Bcons Green Topaz',139,321],bee:['Bcons Bee',191,-662],champaca:['Champaca Garden',-170,303],greenview:['Bcons Green View',-1381,587],gsl:['Green Skyline',-1911,555]}},
tt:{v:'17',o:[106.7235,10.776],c:[-700,-350],r:3600,m:['The Metropole',-1096,-235],P:{empire:['Empire City',-930,800],metropole:['The Metropole',-1096,-235],theriver:['The River',-440,-715],zeit:['Zeit River',-350,-560],lotte:['Lotte Eco Smart City',-938,350],r1r5:['Khu R1 đến R5',1290,-1000]}},
hoe:{v:'17',o:[106.7405035,10.8582242],c:[-100,-150],r:3200,m:['Happy One Elite',0,0],P:{hoe:['Happy One Elite',0,0]}},
da:{v:'19',o:[106.758,10.91],c:[250,0],r:2600,m:['Bcons Garden',-444,384],P:{garden:['Bcons Garden',-444,384],sala:['Bcons Sala',656,-511]}},
ab:{v:'19',o:[106.7545,10.8737],c:[80,150],r:2750,m:['Bcons Polygon',-487,57],P:{polygon:['Bcons Polygon',-487,57],polaris:['Bcons Polaris',485,-8]}},
cp:{v:'3',o:[106.84475,10.9602],c:[0,0],r:2600,m:['Bcons Central Park',0,0],P:{cpark:['Bcons Central Park',0,0]}},
gio:{v:'1',o:[106.8304,10.9031],c:[0,0],r:1500,m:['The Gió Riverside',0,0],P:{gio:['The Gió Riverside',0,0]}},
ed:{v:'1',o:[106.80018,10.90754],c:[0,0],r:1200,m:['Bcons Eden Park',0,0],P:{eden:['Bcons Eden Park',0,0]}},
lt:{v:'1',o:[106.8128,10.8705],c:[-50,200],r:1550,m:['The 9 Stellars',610,-386],P:{stellars:['The 9 Stellars',610,-386],golfpark:['Novaland Golf Park',239,479],thaonguyen:['Thảo Nguyên Sài Gòn',471,507],bst:['Bcons Suối Tiên',-394,-663],bmd:['Bcons Miền Đông',-394,-663],suoitien:['Khu du lịch Suối Tiên',-883,1187]}},
kh:{v:'1',o:[106.6734,10.7734],c:[90,140],r:2500,m:['Vinhomes Kỳ Hòa',90,140],P:{vkh:['Vinhomes Kỳ Hòa',90,140]}},
qc:{v:'1',o:[106.6923,10.7168],c:[70,-150],r:3000,m:['Bắc Phước Kiển',0,0],P:{qcnb:['Bắc Phước Kiển',0,0]}}};
function doi(k){k=K[k];O=k.o;KX=111319.49*Math.cos(O[1]*Math.PI/180);P=k.P;R0={n:k.m[0],c:[k.m[1],k.m[2]]}}doi('uni');
var SO={"vincombh":[["Diện tích sàn","hơn 25.000 m², 5 tầng nổi và 1 tầng hầm"],["Quy mô","lúc mở cửa năm 2015 có siêu thị, rạp Lotte, sân băng gần 1.000 m² và nhiều nhà hàng"],["Giá trị","Cư dân đi bộ khoảng 5 phút là tới chỗ mua sắm, ăn tối, xem phim."]],"mall":[["Diện tích sàn","hơn 10.000 m², 3 tầng"],["Quy mô","hơn 20 thương hiệu. Tầng 1 có Highlands, Phúc Long, KFC, GoGi, Dookki. Tầng 2 siêu thị Co.opmart. Tầng 3 khu trò chơi"],["Khách mỗi ngày","khoảng 3.000 lượt, là ước tính theo mức trung bình của Vincom"],["Giá trị","Cư dân hơn 5.000 căn Bcons City đi bộ là tới. Sát Làng Đại học nên hợp nhà cho sinh viên thuê. Phía trên có khách sạn 174 phòng."]],"go":[["Diện tích sàn","khoảng 16.000 m², 3 tầng. Tính cả hầm xe gần 23.500 m²"],["Quy mô","hơn 100 gian hàng, riêng siêu thị khoảng 5.000 m²"],["Khách mỗi ngày","khoảng 5.000 lượt, là ước tính theo mức trung bình của Vincom"],["Giá trị","Nơi mua sắm lớn cho cả gia đình trên Quốc lộ 1K, mở từ 2013 nên khách đã quen."]],"vincomdian":[["Diện tích sàn","hơn 16.000 m², 6 tầng"],["Quy mô","gần 50 gian hàng lúc mở cửa. WinMart gần 1.600 m², rạp Lotte khoảng 1.500 m²"],["Khách mỗi ngày","khoảng 5.000 lượt, là ước tính theo mức trung bình của Vincom"],["Giá trị","Đi chợ, ăn tối, xem phim ở một chỗ. Nằm ngay ngã tư 550, tiện cho người thuê làm ở các khu công nghiệp gần đó."]],"joy":[["Diện tích sàn","8.653 m², 3 tầng"],["Quy mô","5 phòng chiếu Lotte Cinema, khu vui chơi, Highlands, Lotteria"],["Khách mỗi ngày","gần 3.000 lượt, là ước tính theo mức trung bình của Vincom"],["Giá trị","Phục vụ hơn 45.000 lao động khu chế xuất Linh Trung 1. Đây là nguồn khách thuê phòng, thuê căn hộ quanh đó."]],"coopxtra":[["Diện tích kinh doanh","khoảng 15.000 m²"],["Quy mô","khoảng 50.000 mặt hàng, có rạp Galaxy ở tầng trệt"],["Khách mỗi ngày","gần 5.000 lượt, là ước tính theo mức trung bình của Vincom"],["Giá trị","Đại siêu thị trên Quốc lộ 1, mở từ 2013, đủ hàng cho nhu cầu mỗi tuần của gia đình."]]};Object.keys(SO).forEach(function(k){SO[k]=SO[k].map(function(x){return'<u><s>'+x[0]+'</s>'+x[1]+'</u>'}).join('')});(function(){var z=document.createElement('style');z.textContent='#bdg .tqi em u{display:block;text-decoration:none;margin-top:7px;line-height:1.4}#bdg .tqi em:has(u){margin-right:-52px}@media(max-width:700px){#bdg .tqi em:has(u){margin-left:-30px}}#bdg .tqi em s{display:block;text-decoration:none;font-weight:600}';document.head.appendChild(z)})();var N={nk:'Trong dự án',tm:'Trung tâm thương mại',cau:'Cầu',cv:'Công viên',vh:'Văn hóa',truong:'Trường học',cho:'Chợ, siêu thị',yte:'Bệnh viện',chua:'Chùa, đình, nhà thờ',hc:'Hành chính',toa:'Tòa nhà lớn'},TT=['nk','tm','cau','cv','toa','vh','truong','cho','yte','chua','hc'],
IC={nk:'M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6',tm:'M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-5h6v5',cau:'M2 17h20M5 17V9M19 17V9M5 9c3 5 11 5 14 0M2 12l3-3M22 12l-3-3M12 13v4',cv:'M12 3a5 5 0 0 0-4 8 4 4 0 0 0 4 6 4 4 0 0 0 4-6 5 5 0 0 0-4-8zM12 10v11M8 21h8',vh:'M3 9l9-5 9 5zM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18',truong:'M12 4 2 9l10 5 10-5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6',cho:'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',yte:'M12 5v14M5 12h14',chua:'M3 10c4 0 7-2 9-6 2 4 5 6 9 6M6 10v9M18 10v9M4 19h16M10 19v-5h4v5',hc:'M6 21V4M6 4h11l-2 4 2 4H6',toa:'M6 21V4h12v17M4 21h16M10 8h1M14 8h1M10 12h1M14 12h1M10 16h1M14 16h1'};
var api={},job={},khu='',D=null,mk=[],nut=null,pan=null,mo=false,chon=null,loai='',dat=true,hn=0,seq=0,TOP=0;
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(t==='button')e.type='button';if(x!==undefined)e.textContent=x;return e}
function icon(k,s){return'<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+IC[k]+'"/></svg>'}
function ph(){return sec.clientWidth<701}
function ll(c){return[O[0]+c[0]/KX,O[1]-c[1]/KZ]}
function tam(){var c=map.getCenter();return[(c.lng-O[0])*KX,(O[1]-c.lat)*KZ]}
function goc(){var i=A.cur&&A.cur(),p=i&&P[i];return p?{i:i,n:p[0],c:[p[1],p[2]]}:R0}
function xa(l){var g=goc();return Math.hypot(l.c[0]-g.c[0],l.c[1]-g.c[1])}
function km(d){return d<950?Math.round(d/50)*50+' m':(Math.round(d/100)/10).toString().replace('.',',')+' km'}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
var lj=null;function boVe(){return window.dnpTiq?Promise.resolve():lj||(lj=js(B+'lop-tiq-24.js').catch(function(e){lj=null;throw e}))}
function load(k){return job[k]||(job[k]=Promise.all([fetch(B+'tiq-'+k+'-'+(K[k].v||V)+'.bin').then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}),boVe()]).then(function(a){return api[k]=window.dnpTiq(map,a[0],{dark:A.dark(),dat:dat,duong:window.__bdgMR,shadow:4096})}).catch(function(e){delete job[k];throw e}))}
/* lop nay nam duoi moi lop du an de mat dat cua du an ve de len */
function duoi(){var o=map.getLayersOrder(),i;for(i=0;i<o.length;i++)if(/^dnp(3d|3dl|ngx|cpd-.*|hoe|tt|gio|gsl|bst|kh|qc|-suoitien-park)$/.test(o[i]))return o[i]}

var bat=true,SK='koh_tiq_tat';try{bat=localStorage.getItem(SK)!=='1'}catch(e){}
/* cac khu gan nhau co the chong len nhau: lay khu co tam gan nhat */
function vung(){var g=map.getCenter(),k='',m=1e9,i,q,d;for(i in K){q=K[i];d=Math.hypot((g.lng-q.o[0])*111319.49*Math.cos(q.o[1]*Math.PI/180)-q.c[0],(q.o[1]-g.lat)*KZ-q.c[1]);if(d<q.r&&d<m){m=d;k=i}}return k}
function bt(v){if(v===bat)return;bat=v;try{v?localStorage.removeItem(SK):localStorage.setItem(SK,'1')}catch(e){}if(!v){mo=false;chon=null;bay=0;var g=goc(),c=tam();/* dang dung o mot tien ich xa: bay ve du an, khong de man hinh trong */if(D&&Math.hypot(c[0]-g.c[0],c[1]-g.c[1])>380)map.easeTo({center:ll(g.c),zoom:ph()?16:16.8,pitch:56,duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:1200,padding:pads()})}gan();ve()}
var co0='';
function gan(){clearTimeout(hn);if(!A.on())return;var k=vung(),cu=co0;co0=k;if(!bat)k='';if(k===khu){if(cu!==co0)ve();return}if(khu){if(api[khu]){api[khu].remove();if(A.nho()){delete api[khu];delete job[khu]}}khu='';D=null;don()}if(!k)return;khu=k;ve();loai='';doi(k);var n=++seq;load(k).then(function(a){if(!A.on()||khu!==k||n!==seq)return;a.dark(A.dark());a.dat(dat);a.add(duoi());D=a.H;D.L.forEach(function(l){if(l.i==='go'||l.i==='thiso')l.l='tm'});if(k==='uni'&&!D.L.some(function(l){return l.i==='mall'}))D.L.push({i:'mall',n:'Bcons City Mall',l:'tm',c:[125,72],h:16,t:'Tầng 1: Phúc Long, Highlands Coffee, KFC, GoGi House, Kichi-Kichi, Dookki, Galbi House, Hankki Deli, Yutang, Zanna. Tầng 2: siêu thị Co.opmart. Tầng 3: Mì cay Sasin, Joseon Tteokbokki, Joopii, khu trò chơi. Tầng 4: nhà hàng Mee Thái.',v:[236,62,62]});nhan();if(/^(uni|da|ab)$/.test(k)&&!D.L.some(function(l){return l.i==='langdh'}))D.L.push({i:'langdh',n:'Làng Đại học Quốc gia',l:'truong',c:[(106.7938-O[0])*KX,(O[1]-10.8786)*110575],h:20,t:''});ve()}).catch(function(){if(khu===k&&n===seq){khu='';ve()}})}
function cho(t){clearTimeout(hn);hn=setTimeout(gan,t)}
var hep=0;window.addEventListener('resize',function(){var p=ph()?1:2;if(pan&&hep&&p!==hep)ve();hep=p});
function don(){mk.forEach(function(m){m.e.remove()});mk=[];mo=false;chon=null;ve()}
/* ten tren mo hinh: tu dat vi tri, moi hinh chi tinh nhung ten dang hien (nhe hon Marker) */
var tk=null;
function nhan(){mk.forEach(function(m){m.e.remove()});if(!tk){tk=E('div','tqk');map.getCanvasContainer().appendChild(tk)}mk=D.L.filter(function(l){return l.i!=='langdh'}).map(function(l){var e=E('button','tql');e.innerHTML='<span>'+icon(l.l,16)+'<b></b></span>';e.querySelector('b').textContent=l.n;e.setAttribute('aria-label','Xem '+l.n);e.style.visibility='hidden';e.onclick=function(x){x.stopPropagation();di(l)};tk.appendChild(e);return{e:e,l:l,p:ll(l.c),h:true,t:0}});xep()}
function may(){var pt=map.getPitch()*Math.PI/180,br=map.getBearing()*Math.PI/180,mp=40075016*Math.cos(O[1]*Math.PI/180)/(512*Math.pow(2,map.getZoom())),H=map.transform.height;return{s:Math.sin(pt),x:Math.sin(br),y:Math.cos(br),up:Math.sin(pt)/mp,far:.5*H/Math.tan(.3217)*mp,c:tam()}}
function sau(l,k){return k.far+k.s*((l.c[0]-k.c[0])*k.x-(l.c[1]-k.c[1])*k.y)}
function cao(l,k,d){return Math.round(l.h*k.up*k.far/d)+6}

var CK=[],ck=0;function vche(){var b=sec.getBoundingClientRect(),h=document.querySelector('header.top'),r=[],f=function(e){var q=e.getBoundingClientRect();if(q.width>30&&q.height>20&&q.width*q.height<b.width*b.height*.6&&q.bottom>b.top&&q.top<b.bottom)r.push([q.left-b.left,q.top-b.top,q.right-b.left,q.bottom-b.top])};[].forEach.call(sec.children,function(e){if(!e.contains(map.getCanvas())&&getComputedStyle(e).visibility!=='hidden')f(e)});if(h)f(h);CK=r}
function bich(x,y,w,W){var a=x-w/2-2,b=x+w/2+2,c=y-34,d=y-4;if(a<0||c<0||b>W)return true;for(var i=0;i<CK.length;i++){var r=CK[i];if(b>r[0]&&a<r[2]&&d>r[1]&&c<r[3])return true}return false}
function dolai(){clearTimeout(ck);ck=setTimeout(function(){if(A.on()&&thieu())ve();if(mk.length&&A.on()&&!map.isMoving()){vche();xep()}},250)}
/* canh tai xong truoc khi cot Du an 3D hoac Quy hoach kip hien: ve lai de cong tac, tab va mau nut khong bi thieu */
function thieu(){var h=sec.querySelector('.d3c .d3h'),b=qhb();return!!(co0&&h&&!h.querySelector('.tqc')||D&&h&&!sec.querySelector('.d3c .tiqt')||b&&b.classList.contains('tiqx')!==!!(D&&dat&&qon()))}
new MutationObserver(dolai).observe(sec,{childList:true,attributes:true,attributeFilter:['class']});sec.addEventListener('click',dolai);addEventListener('resize',dolai);
function dat1(m,k,W,q){var d=sau(m.l,k);q=q||map.project(m.p);var y=q.y-cao(m.l,k,d)-m.t*30;if(d<k.far*.1||bich(q.x,y,m.w||120,W)){m.e.style.transform='translate(-999px,0)';return}m.e.style.transform='translate('+Math.round(q.x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)'}
function xep(){if(!mk.length||!A.on())return;var k=may(),z=map.getZoom(),W=sec.clientWidth,H=map.transform.height,Q=[],an=z<13.6||A.cur&&A.cur()==='ldh';
[].forEach.call(sec.querySelectorAll('.d3l'),function(e){if(e.style.visibility==='hidden'||e.style.display==='none')return;var q=/translate[(](-?[0-9.]+)px, ?(-?[0-9.]+)px[)]/.exec(e.style.transform);if(q)Q.push([+q[1],+q[2],e.__w||(e.__w=e.offsetWidth)])});
mk.forEach(function(m){m.d=sau(m.l,k);if(!m.w)m.w=m.e.offsetWidth||120});mk.slice().sort(function(a,b){return(b.l===chon)-(a.l===chon)||a.d*(a.l.l==='tm'?.5:1)-b.d*(b.l.l==='tm'?.5:1)}).forEach(function(m){var l=m.l,t=0,hide=an||m.d<k.far*.12||m.d>(W<701?2600:4200)||loai&&l.l!==loai&&l!==chon,q,y,w=m.w;if(!hide){q=map.project(m.p);y=q.y-cao(l,k,m.d);hide=q.x<w*.35||q.x>W-w*.35||y<(W<701?125:20)||y>H+20;if(!hide){for(t=0;t<3;t++)if(!bich(q.x,y-t*30,w,W)&&!Q.some(function(k){return Math.abs(k[0]-q.x)<(k[2]+w)/2+4&&Math.abs(k[1]-(y-t*30))<30}))break;if(t===3)hide=true;else Q.push([q.x,y-t*30,w])}}
if(!hide&&m.t!==t){m.t=t;m.e.style.setProperty('--s',t*30+6+'px')}if(!hide)dat1(m,k,W,q);if(m.h!==hide){m.h=hide;m.e.style.visibility=hide?'hidden':''}if(m.on!==(l===chon)){m.on=l===chon;m.e.classList.toggle('on',m.on)}})}
/* moi hinh: doi cho ten dang hien; xep lai de khoi de nhau thi thua hon, luc bay cang thua */
var luc=0,bay=0,ft=30,tr=0;map.on('move',function(){if(!mk.length||!A.on())return;var n=performance.now();if(n-luc>(bay?450:150)){xep();luc=performance.now();return}var k=may(),W=sec.clientWidth;mk.forEach(function(m){if(!m.h)dat1(m,k,W)})});
map.on('render',function(){var n=performance.now(),d=n-tr;tr=n;if(d<900&&map.isMoving())ft+=(Math.min(d,400)-ft)*.15});
map.on('moveend',function(){setTimeout(function(){if(!map.isMoving()){vche();xep()}},60);if(A.on())cho(500)});
map.on('styledata',function(){if(!map.getLayer('dnptiq'))return;var o=map.getLayersOrder(),d=duoi();if(d&&o.indexOf('dnptiq')>o.indexOf(d))map.moveLayer('dnptiq',d)});
/* bay toi mot tien ich */
function pads(){var W=sec.clientWidth,p=ph(),r=0;if(!p)[].forEach.call(sec.children,function(e){if(e!==pan&&e.offsetHeight>260&&e.offsetWidth<W*.5&&e.offsetLeft>W*.5)r=Math.max(r,W-e.offsetLeft)});return p?{top:110,bottom:sec.classList.contains('d3ko')?Math.round(sec.clientHeight*.52)+20:90,left:0,right:0}:{top:80,bottom:40,left:sec.classList.contains('d3f')?0:290,right:r}}
/* may tinh: danh sach la tab Tien ich ngay trong cot Du an 3D, cot va cong tac dung yen. Dien thoai: nut bieu tuong mo khung duoi */
var nt=null;function cot(co){var c=sec.querySelector('.d3c'),t=c&&c.querySelector('.d3tt'),v=co&&mo;if(t){if(!nt){nt=E('button','tiqt','Tiện ích');nt.setAttribute('role','tab');nt.onclick=function(e){e.stopPropagation();if(!mo){mo=true;ve();xep()}}}if(nt.parentNode!==t)t.appendChild(nt);nt.hidden=!co;var T=[].slice.call(t.querySelectorAll('[data-x]'));if(v&&!c.classList.contains('tiqv'))T.forEach(function(b){if(b.getAttribute('aria-selected')==='true')cot.b=b});if(v)T.forEach(function(b){b.setAttribute('aria-selected','false')});else if(c.classList.contains('tiqv')&&cot.b&&!T.some(function(b){return b.getAttribute('aria-selected')==='true'}))cot.b.setAttribute('aria-selected','true');nt.setAttribute('aria-selected',v?'true':'false');c.classList.toggle('tiqv',v)}var o=t?c:sec;if(pan.parentNode!==o){if(o===c)c.insertBefore(pan,t.nextSibling);else sec.appendChild(pan)}}
/* bay deu tay: dong ho rieng, may cham thi bay lau hon chu khong nhay coc; xoay toi da 45 do (cau 100 do) de khoi quay vong */
function di(l){if(ph())gonk();var v=l.v||[-25,58,Math.max(130,l.h*3.4+60)],b0=map.getBearing(),x=((v[0]-b0)%360+540)%360-180,mx=l.l==='cau'?100:45,bd=b0+Math.max(-mx,Math.min(mx,x)),b=bd*Math.PI/180,T=v[1]*Math.PI/180,hh=l.h*.45,s=hh*Math.tan(T),ds=(v[2]+hh/Math.cos(T))*(ph()?1.5:1.1),z=Math.log(.5*map.transform.height/Math.tan(.3217)*40075016*Math.cos(O[1]*Math.PI/180)/(512*ds))/Math.LN2,c=[l.c[0]+Math.sin(b)*s,l.c[1]-Math.cos(b)*s],g=tam(),moi=!mo,lo=loai;
chon=l;mo=true;if(loai&&loai!==l.l)loai='';if(moi||lo!==loai)ve();else danh();
var n=++bay0,gm=matchMedia('(prefers-reduced-motion:reduce)').matches,du=1000+Math.min(900,Math.hypot(c[0]-g[0],c[1]-g[1])*.45)+Math.abs(bd-b0)*5,buoc=ft>70?.09:.13,t=0,u=0;bay=n;
map.easeTo({center:ll(c),zoom:Math.min(z,map.getMaxZoom()),pitch:Math.min(v[1],map.getMaxPitch()),bearing:bd,duration:gm?0:20000,padding:pads(),easing:function(k){if(k>=1)return 1;var w=performance.now();if(t)u=Math.min(1,u+Math.min((w-t)/du,buoc));t=w;if(u>=1&&bay===n)setTimeout(function(){if(bay===n)map.stop()},0);return u*u*(3-2*u)}});if(gm)bay=0}
var bay0=0;map.on('movestart',function(e){if(e.originalEvent)bay=0});map.on('moveend',function(){bay=0});
/* nut va khung danh sach */

function gonk(){if(A.thu)A.thu();sec.classList.remove('d3cm')}
sec.addEventListener('click',function(e){if(!ph()||!e.target.closest)return;if(e.target.closest('.d3p'))sec.classList.add('d3cm');else if(e.target.closest('.d3c [data-x=an]'))sec.classList.remove('d3cm')},true);
var nc=null;

function veBat(){var d=sec.querySelector('.d3c .d3h>b');if(!nc){nc=E('button','tqc');nc.setAttribute('role','switch');nc.innerHTML='<i></i>Tiện ích';nc.onclick=function(e){e.stopPropagation();bt(!bat)}}if(d&&nc.previousSibling!==d)d.parentNode.insertBefore(nc,d.nextSibling);nc.hidden=!A.on()||!co0;nc.setAttribute('aria-checked',bat?'true':'false');nc.title=bat?'Tắt cảnh và tiện ích xung quanh cho nhẹ máy':'Bật cảnh và tiện ích xung quanh'}
function ve(){veBat();qs();if(!pan){pan=E('section','tqp');pan.setAttribute('aria-label','Tiện ích quanh dự án');sec.appendChild(pan);pan.addEventListener('click',bam)}
var co=!!D&&A.on();cot(co);hep=ph()?1:2;pan.hidden=!co||!mo;if(pan.hidden)return;
var y=pan.querySelector('.tqs'),sy=y?y.scrollTop:0,f=(pan.querySelector('.tqf')||{}).scrollLeft||0,g=goc(),L=D.L.filter(function(l){return!loai||l.l===loai}).sort(function(a,b){return xa(a)-xa(b)}),co2=TT.filter(function(t){return D.L.some(function(l){return l.l===t})}),h='<div class="tqh"><div><b>Tiện ích quanh đây</b><span>Tính từ '+g.n+', đường thẳng</span></div><button type="button" data-x="dong" aria-label="Đóng danh sách tiện ích">×</button></div>';
h+='<div class="tqf" role="group" aria-label="Loại tiện ích"><button type="button" data-t="" aria-pressed="'+!loai+'">Tất cả</button>'+co2.map(function(t){return'<button type="button" data-t="'+t+'" aria-pressed="'+(t===loai)+'">'+N[t]+'</button>'}).join('')+'</div><div class="tqs">';
h+=L.map(function(l){var o=l===chon;return'<button type="button" class="tqi" data-ti="'+l.i+'" aria-pressed="'+o+'">'+icon(l.l,18)+'<span><b>'+l.n+'</b>'+'<em>'+(SO[l.i]||l.t)+'</em>'+'</span><i>'+(l.l==='nk'?'Trong khu':km(xa(l)))+'</i></button>'}).join('');
h+='<p>Vị trí và khuôn nhà lấy từ bản đồ mở. Số tầng nhà dân, màu sơn, cây và xe là gần đúng. © OpenStreetMap, Overture Maps</p></div><div class="tqn" role="group" aria-label="Mặt đất"><button type="button" data-n="1" aria-pressed="'+dat+'">Mặt đất thật</button><button type="button" data-n="0" aria-pressed="'+!dat+'">Màu quy hoạch</button></div>';
pan.innerHTML=h;pan.querySelector('.tqs').scrollTop=sy;pan.querySelector('.tqf').scrollLeft=f;cuon()}
function cuon(){var p=pan.querySelector('.tqi[aria-pressed=true]');if(p){var s=pan.querySelector('.tqs'),t=p.offsetTop-s.offsetTop;if(t<s.scrollTop||t+p.offsetHeight>s.scrollTop+s.clientHeight)s.scrollTop=Math.max(0,t-12)}}
/* chi doi dong dang chon, khong dung lai ca danh sach */
function danh(){[].forEach.call(pan.querySelectorAll('.tqi'),function(e){var o=!!chon&&e.getAttribute('data-ti')===chon.i;if((e.getAttribute('aria-pressed')==='true')!==o)e.setAttribute('aria-pressed',o)});cuon();luc=0}
function nen(v){dat=v;if(api[khu])api[khu].dat(v);ve()}/* tat Quy hoach thi ve lai mat dat that */(function(){var q=qon();new MutationObserver(function(){var n=qon();if(n===q)return;q=n;if(!n&&!dat){if(D&&A.on())nen(true);else dat=true}}).observe(sec,{attributes:true,attributeFilter:['class']})})(); sec.__qhm=function(){if(!dat)return;if(D&&A.on())nen(false);else dat=false};
function bam(e){e.stopPropagation();var b=e.target.closest&&e.target.closest('button');if(!b)return;var v;if(b.getAttribute('data-x')){mo=false;chon=null;ve();xep();}else if((v=b.getAttribute('data-t'))!==null){loai=v;chon=null;ve();xep()}else if((v=b.getAttribute('data-n'))!==null){if(v!=='1'&&A.moqh)A.moqh();nen(v==='1')}else if((v=b.getAttribute('data-ti'))==='langdh')A.go('ldh');else if(v)di(D.L.filter(function(l){return l.i===v})[0])}
/* nut Quy hoach chi sang khi mau quy hoach that su nhin thay: dang hien mat dat that thi nut tat, bam vao thi doi sang mau quy hoach, bam lai thi ve mat dat that */
var qb=null;function qhb(){if(!qb||!qb.isConnected){qb=null;var o=sec.querySelector('.d3o');if(o)[].forEach.call(o.parentNode.children,function(b){if(b.textContent.trim()==='Quy hoạch')qb=b});}return qb}
function qon(){return sec.classList.contains('qhon')}
function qs(){var b=qhb(),v=!!(D&&A.on()&&dat);sec.classList.toggle('tiqd',v);if(b)b.classList.toggle('tiqx',v&&qon())}
sec.addEventListener('click',function(e){if(!e.isTrusted||!D||!A.on()||!e.target.closest)return;var b=e.target.closest('button');if(!b||b!==qhb())return;if(qon()){if(dat){e.stopPropagation();e.preventDefault();nen(false)}}else setTimeout(function(){nen(false)},60)},true);
/* bam tab khac trong cot, hoac chon du an khac: roi danh sach tien ich */
function roi(){if(mo){mo=false;chon=null;ve();xep()}}
sec.addEventListener('click',function(e){if(mo&&e.target.closest&&e.target.closest('.d3tt [data-x]'))roi()},true);
sec.addEventListener('d3muc',function(){sec.classList.remove('d3cm');roi()});
A.hook.push(function(o){if(o){if(api[khu])api[khu].dark(A.dark());cho(1000)}else{clearTimeout(hn);if(api[khu])api[khu].remove();khu='';co0='';D=null;don()}});if(A.on())cho(300)
})();

;(function(){
const map=window.__bdgMap,A=window.__bdg3d,sec=document.getElementById('bdg'),id='suoitien',center=[106.8047299,10.8597677];
if(!map||!sec||!A||!A.add||sec.__stPark)return;sec.__stPark=true;
const stLayer='dnp-suoitien-park';let pane=null,cleanup=null,bar=null;
const ring=[[106.8006948,10.8625992],[106.800735,10.8628968],[106.8014831,10.862989],[106.801478,10.8630101],[106.8015423,10.8630234],[106.8012875,10.864127],[106.8012421,10.8642739],[106.8012366,10.864256],[106.8009067,10.8651701],[106.8009308,10.8652386],[106.8012232,10.865423],[106.8025106,10.8661895],[106.8031329,10.8665793],[106.8037364,10.8669955],[106.8038276,10.867064],[106.8038893,10.8670535],[106.8039054,10.8670245],[106.8041468,10.8664002],[106.8042165,10.8662422],[106.8043077,10.866092],[106.804474,10.8658576],[106.8045786,10.8656837],[106.8044552,10.865523],[106.8043694,10.8654519],[106.8040127,10.8652438],[106.8038893,10.865178],[106.8035782,10.8650489],[106.8035433,10.8650068],[106.8035191,10.8649409],[106.8036559,10.8644088],[106.8038008,10.8636792],[106.8039483,10.8628652],[106.8037391,10.8626992],[106.8037069,10.8622857],[106.8036801,10.8622304],[106.8036801,10.862046],[106.8035647,10.8620379],[106.8035648,10.8616009],[106.8040448,10.8615824],[106.8041121,10.8610292],[106.805917,10.8612373],[106.8090069,10.8616034],[106.8091249,10.8616245],[106.809082,10.8615718],[106.809082,10.8598623],[106.8090981,10.8591642],[106.8093985,10.8572466],[106.8094656,10.8572123],[106.8093824,10.8571701],[106.8087709,10.8568013],[106.8044847,10.8543173],[106.8044123,10.8543252],[106.8038329,10.8548547],[106.8037713,10.8549416],[106.8037552,10.8549548],[106.8035567,10.8552024],[106.8034762,10.8553183],[106.8031973,10.8556633],[106.803157,10.8556449],[106.8029773,10.855853],[106.802996,10.8558716],[106.8028861,10.8560005],[106.8028941,10.8560138],[106.8027628,10.8561269],[106.8027413,10.8561217],[106.8021646,10.8567592],[106.8021646,10.8568119],[106.8021566,10.8568461],[106.802119,10.8569278],[106.8016416,10.8575047],[106.8017006,10.8575837],[106.8018293,10.857776],[106.8020519,10.8581368],[106.8016711,10.8583081],[106.8016604,10.8583134],[106.8016496,10.8583318],[106.8021726,10.8586296],[106.8017194,10.8594276],[106.8017487,10.8595013],[106.8016979,10.8595014],[106.8013868,10.8595514],[106.8013734,10.8597911],[106.8013224,10.8603101],[106.801309,10.8603891],[106.8012071,10.8607657],[106.8011266,10.8607631],[106.8011132,10.8611293],[106.8012285,10.8611267],[106.8012607,10.86134],[106.8015021,10.8612821],[106.8015103,10.8612426],[106.801679,10.8612531],[106.8016497,10.8613952],[106.8016282,10.8613927],[106.801478,10.8618299],[106.8014324,10.8618194],[106.8012446,10.8623304],[106.801199,10.8623357],[106.8011266,10.8625832],[106.8009952,10.8625386],[106.8009629,10.8626465],[106.8006948,10.8625992]],source='st-ncd-qpk',layers=[source+'-area',source+'-halo',source+'-line'];
function closeView(){if(cleanup)cleanup();cleanup=null;if(pane)pane.remove();pane=null;if(bar)bar.hidden=false}
function hide(){closeView();if(bar)bar.remove();bar=null;for(let key of layers.slice().reverse())if(map.getLayer(key))map.removeLayer(key);if(map.getSource(source))map.removeSource(source)}
function openView(){
 if(pane)return;
 pane=document.createElement('aside');pane.className='stModel2';pane.setAttribute('aria-label','Sa bàn minh họa Suối Tiên');sec.append(pane);
 if(bar)bar.hidden=true;cleanup=makeViewer(pane,closeView)
}
function start(){
 hide();
 const small=sec.clientWidth<=700,fold=sec.querySelector('.d3c:not([hidden]) [data-x=an]');if(fold&&small)fold.click();
 map.addSource(source,{type:'geojson',data:{type:'Feature',properties:{code:'NCD'},geometry:{type:'Polygon',coordinates:[ring]}}});
 map.addLayer({id:layers[0],type:'fill',source,paint:{'fill-color':'#54b2c7','fill-opacity':.04}});
 for(let i=1;i<=2;i++)map.addLayer({id:layers[i],type:'line',source,layout:{'line-join':'round'},paint:{'line-color':i===1?'#fff':'#066073','line-width':i===1?4.5:2.5}});
 const hh=sec.clientHeight,head=document.querySelector('header.top'),foot=document.querySelector('.tabbar');
 const pad=small?{left:54,right:62,top:Math.min(hh*.25,(head?.offsetHeight||94)+16),bottom:Math.min(hh*.34,(foot?.offsetHeight||52)+120)}:{left:Math.min(310,sec.clientWidth*.35),right:78,top:86,bottom:110};
 placePark(true);
 const cam=(x,y,z,b,p)=>map.easeTo({center:parkAt(x,y),zoom:z,pitch:p,bearing:b,duration:950,padding:pad,retainPadding:false});
 cam(-20,190,small?15.2:15.9,-3,56);
 bar=document.createElement('button');bar.type='button';bar.className='stNcd';bar.title='Viền xanh theo lớp quy hoạch phân khu NCD, không phải ranh địa chính';const views=[['Biển Tiên Đồng',-290,455,17.7,-90,60],['Cổng chính',-196,692,18,152,60],['Tháp Hồ Lô vàng',-335,208,17.9,-62,60],['Vòng quay',95,-15,17.7,-28,60],['Hồ cá sấu',95,-335,17.7,14,60],['Toàn cảnh',-20,190,small?15.2:15.9,-3,56],['sa bàn riêng']];
 let ix=0;bar.textContent='Xem '+views[0][0];bar.onclick=()=>{const v=views[ix];if(v.length===1)openView();else{placePark(true);cam(...v.slice(1))}ix=(ix+1)%views.length;bar.textContent='Xem '+views[ix][0]};sec.append(bar)
}
sec.addEventListener('d3muc',e=>{if(!e.detail||e.detail.i!==id)hide()});
A.hook.push(on=>{if(!on){hide();if(ngLop)ngLop.bo();if(map.getLayer(stLayer))map.removeLayer(stLayer)}else{placePark(false);map.triggerRepaint()}});
A.add({i:id,n:'Khu du lịch Suối Tiên',s:'Mô hình 3D minh họa · Ranh phân khu NCD',nh:'da',kv:'Thủ Đức',k:'suoi tien|bien tien dong|lac long quan|thien tien mon',c:[(center[0]-106.7925)*109320,(10.8935-center[1])*110575],h:20,go:start});
if(new URLSearchParams(location.search).get('3d')===id){let t=Date.now(),iv=setInterval(()=>{if(Date.now()-t>40000){clearInterval(iv);return}if(map.getLayer('s-lbl')&&(map.loaded()||Date.now()-t>8000)){clearInterval(iv);A.go(id)}},300)}

// mô hình dùng mét quanh tâm: x đông, y bắc
function parkAt(x,y){return [center[0]+x/109320,center[1]+y/110575]}
function parkMatrix(m){
 const o=maplibregl.MercatorCoordinate.fromLngLat(center),u=o.meterInMercatorCoordinateUnits(),out=new Float32Array(16);
 for(let i=0;i<4;i++){out[i]=m[i]*u;out[4+i]=-m[4+i]*u;out[8+i]=m[8+i]*u;out[12+i]=m[i]*o.x+m[4+i]*o.y+m[12+i]+.55*out[8+i]}
 return out
}
function parkRange(){let q=map.getCenter();return Math.hypot((q.lng-center[0])*109320,(q.lat-center[1])*110575)}
function placePark(force){
 if(!A.on())return;
 if(map.getLayer(stLayer)){if(!force&&(parkRange()>3800||map.getZoom()<12))map.removeLayer(stLayer);return}
 if(force||(parkRange()<2400&&map.getZoom()>=13.3))map.addLayer(model(stLayer))
}
map.on('moveend',()=>placePark(false));
map.on('style.load',()=>placePark(false));
const TEP='./assets/3d/st-1.bin';
// Mô hình thật (26/12): tệp st-<bản>.bin, đơn vị 2,5 cm quanh tâm công viên, x đông, y bắc, z cao
let duLieu=null;
function nap(){return duLieu||(duLieu=fetch(TEP).then(r=>{if(!r.ok)throw Error(r.status);return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}).then(b=>{
 const v=new DataView(b),n=v.getUint32(0,true),m=v.getUint32(4,true),t=n/3,B=new Uint8Array(b,8),P=new ArrayBuffer(n*12),I=new Int16Array(P),U=new Uint8Array(P);
 for(let e=0;e<3;e++){const o=e*2*n;for(let i=0;i<t;i++)for(let j=0;j<3;j++){const w=B[o+j*t+i]|B[o+n+j*t+i]<<8,d=(w>>>1)^-(w&1),k=(i*3+j)*6+e;I[k]=(j?I[k-j*6]:i?I[k-18]:0)+d;U[(i*3+j)*12+8+e]=B[6*n+e*t+i]}}
 const g=b.slice(8+6*n+3*t);
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<n;i++){const x=I[6*i]/40,y=I[6*i+1]/40,z=I[6*i+2]/40;x0=Math.min(x0,x);x1=Math.max(x1,x+z*.56);y0=Math.min(y0,y);y1=Math.max(y1,y+z*.46)}x0-=2;y0-=2;
 const W=1024,k=W/(x1-x0+2),H=Math.min(2048,Math.ceil((y1-y0+2)*k/4)*4),D=new Uint8Array(W*H),X=[0,0,0],Y=[0,0,0],Z=[0,0,0];
 for(let i=0;i<n;i+=3){for(let j=0;j<3;j++){const q=6*(i+j);Z[j]=I[q+2]/40;X[j]=(I[q]/40+Z[j]*.56-x0)*k;Y[j]=(I[q+1]/40+Z[j]*.46-y0)*k}
  if(Z[0]<1.5&&Z[1]<1.5&&Z[2]<1.5)continue;const u=X[1]-X[0],a=Y[1]-Y[0],c=X[2]-X[0],o=Y[2]-Y[0],E=u*o-a*c;if(Math.abs(E)<1e-4)continue;
  const R=Math.min(W-1,Math.floor(Math.max(X[0],X[1],X[2]))),T=Math.min(H-1,Math.floor(Math.max(Y[0],Y[1],Y[2]))),L=Math.ceil(Math.min(X[0],X[1],X[2]));
  for(let s=Math.ceil(Math.min(Y[0],Y[1],Y[2]));s<=T;s++)for(let r=L;r<=R;r++){const p=((r-X[0])*o-(s-Y[0])*c)/E,q=((s-Y[0])*u-(r-X[0])*a)/E;if(p>=0&&q>=0&&p+q<=1){const h=(Z[0]*(1-p-q)+p*Z[1]+q*Z[2])*5,w=s*W+r;if(h>D[w])D[w]=h>255?255:h}}}
 return {n,m,P,D,W,H,o:[x0,y0,k/W,k/H],N:new Int16Array(g)}}).catch(e=>{duLieu=null;throw e}))}
function model(layer){
let ct=null,mat,dem,troi,ong,luoi,bong,so=0,huy=false,xong=()=>{};
const VS=`#version 300 es
layout(location=0) in vec3 dinh;layout(location=1) in vec3 mau;uniform mat4 m;out vec3 c;out vec3 p;void main(){p=dinh*.025;c=mau;gl_Position=m*vec4(p,1.);}`,FS=`#version 300 es
precision highp float;in vec3 c;in vec3 p;uniform sampler2D bong;uniform vec4 khung;uniform float toi;out vec4 ra;
void main(){vec2 u=(p.xy+p.z*vec2(.56,.46)-khung.xy)*khung.zw;float s=smoothstep(1.1,3.2,texture(bong,u).r*51.-p.z);ra=vec4(mix(c,c*vec3(.60,.67,.77),s)*mix(vec3(1.),vec3(.40,.47,.62),toi),1.);}`;
return {id:layer,type:'custom',renderingMode:'3d',khi:null,
onAdd(m,g){const me=this;nap().then(d=>{if(huy||g.isContextLost())return;
 const pr=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(pr,h);g.deleteShader(h)}g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
 mat=g.getUniformLocation(pr,'m');troi=g.getUniformLocation(pr,'toi');g.useProgram(pr);g.uniform4fv(g.getUniformLocation(pr,'khung'),d.o);g.uniform1i(g.getUniformLocation(pr,'bong'),0);
 ong=g.createVertexArray();g.bindVertexArray(ong);luoi=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,luoi);g.bufferData(g.ARRAY_BUFFER,d.P,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.SHORT,false,12,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.UNSIGNED_BYTE,true,12,8);g.bindVertexArray(null);g.bindBuffer(g.ARRAY_BUFFER,null);
 bong=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,bong);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);for(const e of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,e,g.LINEAR);for(const e of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,e,g.CLAMP_TO_EDGE);g.texImage2D(g.TEXTURE_2D,0,g.R8,d.W,d.H,0,g.RED,g.UNSIGNED_BYTE,d.D);g.pixelStorei(g.UNPACK_ALIGNMENT,4);g.bindTexture(g.TEXTURE_2D,null);
 so=d.n;ct=pr;duLieu=null;if(m)m.triggerRepaint();if(me.khi)me.khi()}).catch(e=>console.warn('Suối Tiên 3D',e.message))},
render(g,arg){const live=layer===stLayer;if(!ct||live&&(map.getZoom()<12.8||parkRange()>3600))return;
 const b=live?parkMatrix(arg.defaultProjectionData?arg.defaultProjectionData.mainMatrix:arg):new Float32Array(arg);
 if(live){g.disable(g.STENCIL_TEST);g.disable(g.BLEND);g.colorMask(true,true,true,true)}
 g.useProgram(ct);g.uniform1f(troi,live&&A.dark()?1:0);g.uniformMatrix4fv(mat,false,b);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,bong);g.bindVertexArray(ong);g.enable(g.DEPTH_TEST);g.depthMask(true);g.depthFunc(g.LEQUAL);g.disable(g.CULL_FACE);g.drawArrays(g.TRIANGLES,0,so);g.bindVertexArray(null);g.bindTexture(g.TEXTURE_2D,null)},
onRemove(m,g){huy=true;if(ct){g.deleteTexture(bong);g.deleteVertexArray(ong);g.deleteBuffer(luoi);g.deleteProgram(ct);ct=null}}}}

// Người đi lại: tải sau khi mô hình hiện, chỉ khi nhìn gần
let ngLop=null,ngXin=false;
function ngDat(){
 if(!A.on()||map.getZoom()<15.2||window.__nhip&&window.__nhip.nhe)return;const c=map.getCenter(),d=Math.hypot((c.lng-106.7925)*109320,(c.lat-10.8935)*110575);
 if(!(map.getLayer(stLayer)&&parkRange()<1500)&&!(map.getLayer('dnp3dl')&&d<4200)&&!(map.getLayer('dnptiq')&&Math.hypot((c.lng-106.84475)*109290,(c.lat-10.9602)*110575)<1500))return;
 if(ngLop){ngLop.them();return}if(ngXin)return;ngXin=true;
 const chay=()=>{const e=document.createElement('script');e.src='./assets/3d/khach-3.js';e.onload=()=>{ngLop=window.__nguoi3d(map,{khi:k=>!!map.getLayer(k==='st'?stLayer:k==='cp'?'dnptiq':'dnp3dl'),dem:()=>A.dark()});ngDat()};e.onerror=()=>{e.remove();setTimeout(()=>{ngXin=false},20000)};document.head.appendChild(e)};
 window.__nhip&&window.__nhip.sau?window.__nhip.sau(chay):setTimeout(chay,300)
}
map.on('idle',ngDat);
function makeViewer(host,collapse){
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>*{box-sizing:border-box}section{background:#e3f0f0;color:#163835;font:14px system-ui;height:100%;display:flex;flex-direction:column;border-radius:inherit;overflow:hidden}header,nav{flex:none;background:#fff;padding:10px 14px}header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #dde9e6}strong{font-size:17px}small{font-size:11px;display:block;color:#516763}canvas{flex:1;display:block;min-height:0;width:100%;height:0;cursor:grab;touch-action:none}button{font:600 13px system-ui;cursor:pointer;color:#173e39;border:0;border-radius:8px;padding:9px 11px;background:#f1f5f4;white-space:nowrap}button:hover{background:#dceeea}button[aria-pressed=true]{background:#126859;color:white}nav div{display:flex;gap:4px;overflow:auto;scrollbar-width:thin}nav small{margin:6px 2px 0}header button{margin-left:8px}nav{border-top:1px solid #dae5e3}@media(max-width:700px){header,nav{padding:6px 8px}strong{font-size:14px}button{padding:7px 9px;font-size:12px}nav small{font-size:10px}}</style><section><header><div><strong>Suối Tiên · Sa bàn 3D</strong><small>Theo ảnh vệ tinh và ảnh thật · Không dùng để xác định ranh đất</small></div></header><canvas aria-label="Mô hình Suối Tiên, kéo để xoay"></canvas><nav><div></div><small>Kéo để xoay · Dùng + / − để phóng to, thu nhỏ</small></nav></section>`;
if(collapse){let back=document.createElement('button');back.textContent='Thu gọn';back.onclick=collapse;root.querySelector('header').append(back)}
const canvas=root.querySelector('canvas'),g=canvas.getContext('webgl2',{antialias:true,alpha:false}),layer='st2';
if(!g){root.querySelector('nav small').textContent='Cần bật WebGL 2 để xem sa bàn.';return ()=>{}}
let scene=model(layer),cx,cy,cz,ang,tilt,span;
const presets=[['Mặt bằng',-20,215,4,0,1.38,1500],['Toàn cảnh',-20,215,8,.21,.82,1300],['Cổng',-196,695,8,-2.65,.48,150],['Biển Tiên Đồng',-300,465,10,1.57,.5,210],['Tháp Hồ Lô',-355,205,8,1.1,.5,150],['Vòng quay',85,-20,8,.45,.6,300],['Hồ cá sấu',80,-335,5,-.2,.7,340],['Vườn trái cây',-130,-290,5,.26,.8,360]];
function draw(){
let w=canvas.width,h=canvas.height,s=Math.sin(ang),c=Math.cos(ang),t=Math.sin(tilt),u=Math.cos(tilt),z=2*Math.min(w,h*1.48)/span;
let m=new Float64Array(16),a=[c*z/w,-s*t*z/h,-s*u/2500],b=[s*z/w,c*t*z/h,c*u/2500],d=[0,u*z/h,-t/2500];
for(let i=0;i<3;i++){m[i]=a[i];m[i+4]=b[i];m[i+8]=d[i];m[i+12]=-cx*a[i]-cy*b[i]-cz*d[i]}m[15]=1;
g.viewport(0,0,w,h);g.clearColor(.89,.94,.94,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);scene.render(g,m)}
function resize(){let r=Math.min(2,devicePixelRatio);canvas.width=Math.max(1,canvas.clientWidth*r);canvas.height=Math.max(1,canvas.clientHeight*r);draw()}
function zoom(f){span=Math.max(65,Math.min(1900,span*f));draw()}
function btn(n,fn){let b=document.createElement('button');b.textContent=n;b.type='button';b.onclick=fn;root.querySelector('nav div').append(b);return b}
btn('−',()=>zoom(1.24));btn('+',()=>zoom(.8));
let tabs=presets.map(([n,...q],i)=>btn(n,()=>{[cx,cy,cz,ang,tilt,span]=q;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));draw()}));
let last=null;canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY]};canvas.onpointermove=e=>{if(last&&canvas.hasPointerCapture(e.pointerId)){ang-=(e.clientX-last[0])*.008;tilt=Math.min(1.56,Math.max(.09,tilt+(e.clientY-last[1])*.006));last=[e.clientX,e.clientY];draw()}};
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))};
scene.khi=()=>draw();scene.onAdd(null,g);tabs[0].click();resize();
let ro=new ResizeObserver(resize);ro.observe(canvas);
return ()=>{ro.disconnect();scene.onRemove(null,g);g.getExtension('WEBGL_lose_context')?.loseContext()}
}
})();

/* di xem trong can mau cho cac du an ngoai Bcons */

(function(){
var sec=document.getElementById('bdg'),A=window.__bdg3d;if(!sec||!A||sec.__cm7)return;sec.__cm7=1;
var B='./assets/3d/',V='-v19h',NS=null,nb=0,cx={},P={
hoe:[['h1','1 phòng ngủ','37 m²'],['h2','1 phòng ngủ cộng 1','61 m²'],['h3','2 phòng ngủ','71 m²']],
gsl:[['g1','Studio','40 đến 45 m²'],['g2','1 phòng ngủ cộng 1','từ 50,5 m²'],['g3','2 phòng ngủ','67 m²']],
gio:[['i1','Studio','41 m²'],['i2','2 phòng ngủ','65 m²'],['i3','2 phòng ngủ lớn','76 m²']],ngx:[['n1','1 phòng ngủ','50 m²'],['n2','2 phòng ngủ','63 m²']],
empire:[['e1','1 phòng ngủ, Linden','64 m²'],['e2','2 phòng ngủ, Linden','93 m²']],
metropole:[['m1','1 phòng ngủ, Opera','55 m²'],['m2','2 phòng ngủ, Opera','78 m²']],
theriver:[['r1','1 phòng ngủ','57 m²'],['r2','2 phòng ngủ','từ 76,5 m²']],
zeit:[['z1','1 phòng ngủ, tháp T2','61 m²'],['z2','2 phòng ngủ, tháp T1','91 m²']]},
K={hoe:'hoe',gio:'gio',gsl:'gsl',ngx:'ngx',tt3:''};
function hang(k,o){var d=document.createElement('div');d.className='cm7';d.innerHTML='<h4>Đi xem căn mẫu</h4><div>'+P[k].map(function(m){return'<button type="button" data-cm="'+m[0]+'|'+k+'"><img src="'+B+'nha-y'+m[0]+'-anh'+V+'.webp" alt="" width="296" height="188"><span>'+m[1]+'</span><small>'+m[2]+'</small></button>'}).join('')+'</div>';
var r=d.lastChild;r.addEventListener('scroll',function(){cx[k]=r.scrollLeft},{passive:true});d.addEventListener('click',function(e){var b=e.target.closest('[data-cm]');if(b)vao(b)});return d}
/* khung ve lai thi them lai hang; dang xem ca du an thi nam tren cung, dang xem mot thap thi nam cuoi */
function them(p,c){var b=p.querySelector('.'+c+'-b');if(p.hidden||!b||b.querySelector('.cm7'))return;var k=K[c]||(A.cur&&A.cur())||'';if(!P[k])return;
if(!K[c]){var o=p.querySelector('.'+c+'-s [aria-pressed=true]');if(!o||o.getAttribute('data-p')!==k)return}
var h=hang(k),y=b.scrollTop,s=b.querySelector('.'+c+'-s'),q=b.querySelectorAll('.'+c+'-q'),t=s&&s.querySelector('[data-t="0"]');
if(!s)b.insertBefore(h,b.firstChild);else if(t&&t.getAttribute('aria-pressed')==='true')s.after(h);else if(q.length)q[q.length-1].before(h);else b.appendChild(h);
b.scrollTop=y;if(cx[k])h.lastChild.scrollLeft=cx[k]}
function vao(e){if(nb)return;nb=1;var s=e.querySelector('span'),t=s.textContent,a=e.getAttribute('data-cm').split('|');s.textContent='Đang mở căn hộ';
NS=NS||(window.dnpNha?Promise.resolve():new Promise(function(ok,no){var j=document.createElement('script');j.src=B+'nha-v19l.js';j.onload=ok;j.onerror=function(){NS=null;j.remove();no()};document.head.appendChild(j)}));
var mb=B+'nha-y'+a[0]+'-mb'+V+'.webp',ng=B+'nha-y'+a[1]+'-ngoai-v19b.webp';[mb,ng].forEach(function(u){(new Image()).src=u});
Promise.all([fetch(B+'nha-y'+a[0]+V+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}),NS]).then(function(r){nb=0;s.textContent=t;window.dnpNha({b64:r[0].b64,sang:r[0].sang,mb:mb,ngoai:ng})}).catch(function(){nb=0;s.textContent='Chưa mở được, bấm để thử lại';setTimeout(function(){s.textContent=t},4000)})}
function theo(p){Object.keys(K).forEach(function(c){if(p.nodeType!==1||p.tagName!=='SECTION'||!p.classList.contains(c)||p.__cm)return;p.__cm=1;new MutationObserver(function(){them(p,c)}).observe(p,{childList:true,attributes:true,attributeFilter:['hidden']});them(p,c)})}
[].forEach.call(sec.children,theo);new MutationObserver(function(l){l.forEach(function(m){[].forEach.call(m.addedNodes,theo)})}).observe(sec,{childList:true});
})();


(function(){
var sec=document.getElementById('bdg'),B=document.body;if(!sec||sec.__cao)return;sec.__cao=1;
var hen=0;function q(s){return document.querySelector(s)}
var lai=false;function dat(k,v){if(sec.style.getPropertyValue(k)===v)return;if(lai){sec.classList.add('truot');setTimeout(function(){sec.classList.remove('truot')},380)}sec.style.setProperty(k,v,'important')}
function tinh(do_){
if(sec.clientWidth>700){if(sec.style.getPropertyValue('--bdt')){sec.style.removeProperty('--bdt');sec.style.removeProperty('--bdb')}return}
var h=q('header.top'),t=q('.tabbar'),noi=B.classList.contains('gtnvq'),an=B.classList.contains('hdh'),em=B.classList.contains('kohQuiet'),H=h?h.offsetHeight:0,T=t?t.offsetHeight:0,hh,tt;
if(do_===true){hh=!H||h.getBoundingClientRect().bottom<3;tt=!T||t.getBoundingClientRect().top>sec.getBoundingClientRect().bottom-3}
else{hh=an||em&&!(h&&h.matches(':focus-within'));tt=noi||an||em&&!(t&&t.matches(':focus-within'))}
if(noi)hh=false;
dat('--bdt',hh||!H?'env(safe-area-inset-top,0px)':'max('+H+'px,env(safe-area-inset-top,0px))');dat('--bdb',tt||!T?'env(safe-area-inset-bottom,0px)':'max('+T+'px,env(safe-area-inset-bottom,0px))')}
function goi(){tinh();clearTimeout(hen);hen=setTimeout(function(){lai=true;tinh(true);lai=false},480)}
new MutationObserver(goi).observe(B,{attributes:true,attributeFilter:['class']});
['resize','orientationchange','pageshow','focusin','focusout','load'].forEach(function(n){window.addEventListener(n,goi)});document.addEventListener('visibilitychange',goi);if(window.visualViewport)visualViewport.addEventListener('resize',goi);
if(window.ResizeObserver){var ro=new ResizeObserver(goi);[q('header.top'),q('.tabbar')].forEach(function(e){if(e)ro.observe(e)})}
/* mo mot khung la do lai mot lan, phong khi vua lo mot nhip */
sec.addEventListener('click',goi);
var st=document.createElement('style');st.textContent='@media(max-width:700px){#bdg#bdg#bdg#bdg#bdg#bdg#bdg .bdg-top.op:not([hidden]){max-height:calc(100% - var(--bdt) - var(--bdb) - 140px)!important}#bdg#bdg#bdg#bdg#bdg#bdg.bdg:is(.qhon,.d3).n3o:not(.d3x0,.d3tb,.ddo):not(:has(.maplibregl-popup)){--house-height:max(92px,calc(100% - var(--rail) - 96px - var(--bdb) - 122px))}#bdg#bdg .bdg-top.op .bdg-tpb{max-height:max(120px,calc(100dvh - var(--bdt) - var(--bdb) - 176px))}}';document.head.appendChild(st);goi()})();


(function(){
var sec=document.getElementById('bdg'),A=window.__bdg3d;if(!sec||sec.__motk)return;sec.__motk=1;
function ph(){return sec.clientWidth<701}
function hien(q){var e=sec.querySelector(q);return e&&e.getClientRects().length?e:null}
/* ten khung: [bieu tuong mo, dau hieu dang mo, cach dong] */
var K={
tim:['.tim-o',function(){return sec.classList.contains('tim-on')&&hien('.bdg-tim')},function(){var b=hien('.bdg-tim .tim-h');if(b)b.click()}],
da:['.d3p',function(){return hien('.d3c')},function(){if(A&&A.thu)A.thu();sec.classList.remove('d3cm')}],
nha:['.n3t',function(){return hien('.n3p')},function(){var b=hien('.n3p .n3h button:not(.n3tat)');if(b)b.click()}],
cg:['.qh-lg.mn',function(){return hien('.qh-lg:not(.mn)')},function(){var b=hien('.qh-lg:not(.mn) .qh-lx');if(b)b.click()}],
tc:['.op-tg'],cs:['.xsht']};
function dong(tru){for(var k in K)if(k!==tru&&K[k][1]&&K[k][1]())K[k][2]()}
sec.addEventListener('click',function(e){if(!e.isTrusted||!ph()||!e.target.closest)return;for(var k in K)if(e.target.closest(K[k][0])){dong(k);break}},true);
document.addEventListener('focusin',function(e){if(ph()&&e.target.id==='bdgtimq')dong('tim')});
var BG=['d3ko','gslo','gioo','bsto','hoeo','tt3o','cpdo','kh3o','ngxo','gto','ldo','qco','vcgo'],co=false;
function xem(){/* dau d3tb con sot khi khong con bang nao dang chon thi ca danh sach lan bieu tuong Du an 3D bi giau: go di */if(sec.classList.contains('d3tb')&&!sec.querySelector('.bdg-dk button[aria-selected=true]'))sec.classList.remove('d3tb');var b=BG.some(function(c){return sec.classList.contains(c)});if(co!==b&&ph()&&A&&A.on()&&A.thu)K.da[2]();co=b;var m=false;if(ph())for(var k in K)if(k!=='tim'&&K[k][1]&&K[k][1]())m=true;if(sec.classList.contains('motk')!==m)sec.classList.toggle('motk',m)}
new MutationObserver(xem).observe(sec,{attributes:true,attributeFilter:['class']});sec.addEventListener('click',function(){setTimeout(xem,0)});
sec.addEventListener('click',function(e){if(ph()&&e.target.closest&&e.target.closest('.d3c [data-i]'))setTimeout(K.da[2],0)},true);
if(A&&A.hook)A.hook.push(function(o){if(!o&&A.quen)A.quen()});
})();


(function(){if(!/[?&]dolag=1/.test(location.search))return;var s=document.createElement('script');s.src='./assets/3d/do-lag-2.js';document.head.appendChild(s)})();


(function(){var A=window.__bdg3d,b=document.getElementById('bdg'),N=window.__bdgN3,d=0;if(!A||!A.hook||!b)return;function t(o){if(!o||d)return;d=1;var s=document.createElement('script');s.src='./assets/3d/gt-31.js';s.onerror=function(){d=0;s.remove()};document.head.appendChild(s)}A.hook.push(t);b.addEventListener('n3muc',function(e){t(e.detail.i)});if(A.on&&A.on()||N&&N.cur())t(1)})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),ch=document.getElementById('bdgch');if(!map||!sec||!ch||sec.__xem)return;sec.__xem=1;
var A=window.__bdg3d,N=window.__bdgN3,pop=window.__bdgPop,VH=null,VK='',VS=null;
var IC='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5l6 6-6 6M20 11H9a5 5 0 0 0-5 5v3"/></svg>';
var st=document.createElement('style');st.textContent='#bdg .xshb{display:grid;place-items:center;width:40px;height:40px;padding:0;color:#111;cursor:pointer;-webkit-tap-highlight-color:transparent}#bdg .xshb:focus-visible,.xshp:focus-visible,.xshn:focus-visible,.xsht:focus-visible{outline:2px solid #1673E6;outline-offset:-3px}.xshp{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:40px;margin:10px 0 0;padding:0 14px;box-sizing:border-box;border:1px solid rgba(128,128,128,.4);border-radius:999px;background:none;color:inherit;font:600 14px/1 Inter,system-ui,sans-serif;cursor:pointer}.xshn{position:absolute;right:76px;top:16px;width:48px;height:48px;display:grid;place-items:center;border:0;border-radius:50%;background:#fff;color:#111;box-shadow:0 2px 14px rgba(0,0,0,.16)}.nh:has(.xshn) .nh-t{max-width:calc(100% - 160px)}body:has(.nh) .shpo{z-index:99999}body:has(.nh) .shp,body:has(.nh) .shrt{z-index:100000}#bdg .xsht{display:none}@media(min-width:701px){#bdg.d3 .d3x.d3x{right:332px}}@media(max-width:700px){#bdg#bdg#bdg#bdg#bdg#bdg#bdg .xsht{position:absolute;z-index:6;left:0;top:var(--rail);width:44px;height:44px;padding:0;margin:0;border:0;border-radius:0 13px 13px 0;display:grid;place-items:center;background:var(--tool-bg);color:var(--tool-fg);cursor:pointer;box-shadow:0 1px 4px #0002}#bdg#bdg#bdg#bdg#bdg#bdg#bdg .xsht svg{width:20px;height:20px}#bdg#bdg#bdg#bdg#bdg#bdg#bdg .n3t{top:calc(var(--rail) + 48px)!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg .op-tg{top:calc(var(--rail) + 96px)!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg .qh-lg.mn{top:calc(var(--rail) + 144px)!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg:is(.qhon,.d3).n3o:not(.d3x0,.d3tb,.ddo):not(:has(.maplibregl-popup)){--house-top:calc(var(--rail) + 48px)}#bdg#bdg#bdg#bdg#bdg#bdg#bdg:is(.qhon,.d3).n3o:not(.d3x0,.d3tb,.ddo):not(:has(.maplibregl-popup)) .op-tg{top:calc(var(--house-top) + var(--house-height) + 4px)!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg:is(.qhon,.d3).n3o:not(.d3x0,.d3tb,.ddo):not(:has(.maplibregl-popup)) .qh-lg.mn{top:calc(var(--house-top) + var(--house-height) + 52px)!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg.d3 .xsht{top:calc(var(--bdt,104px) + 10px)}#bdg#bdg#bdg#bdg#bdg#bdg#bdg.d3 :is(.d3p,.d3c){top:calc(var(--bdt,104px) + 58px)!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg.d3 .d3c{max-height:calc(100% - var(--bdt,104px) - var(--bdb,52px) - 132px)!important}#bdg#bdg#bdg#bdg#bdg#bdg#bdg.d3:is(.d3ko,.gslo,.gioo,.bsto,.hoeo,.tt3o,.cpdo,.kh3o,.ngxo,.gto:not(.gtm),.ldo:not(.ldm),.qco:not(.qcm),.vcgo:not(.vcgm)):not(.d3tb,.ddo):not(.d3cm) .d3p{display:flex}#bdg#bdg#bdg#bdg#bdg#bdg#bdg.d3:is(.d3ko,.gslo,.gioo,.bsto,.hoeo,.tt3o,.cpdo,.kh3o,.ngxo,.gto:not(.gtm),.ldo:not(.ldm),.qco:not(.qcm),.vcgo:not(.vcgm)):not(.d3tb,.ddo):not(.d3cm) .d3c{display:none}#bdg#bdg#bdg#bdg#bdg#bdg#bdg.d3.d3cm:is(.d3ko,.gslo,.gioo,.bsto,.hoeo,.tt3o,.cpdo,.kh3o,.ngxo,.gto:not(.gtm),.ldo:not(.ldm),.qco:not(.qcm),.vcgo:not(.vcgm)):not(.d3tb,.ddo) .d3c:not([hidden]){display:flex;z-index:10;background:var(--tool-bg)}#bdg .d3c .d3tt button{padding-inline:4px}#bdg .bdg-bacg .xshb{display:none}.xshp{min-height:44px}}@media(max-width:700px) and (min-height:611px){#bdg#bdg{--land-top:calc(var(--rail) + 144px)}}';document.head.appendChild(st);
function ph(){return sec.clientWidth<701}
function nut(k){if(k==='dk')return sec.querySelector('.bdg-nenx');if(k==='sale'||k==='sold')return sec.querySelector('.bdg-c[data-k='+k+']');if(k==='ga')return ch.querySelector('.kgo');var t=k==='qh'?'Quy hoạch':'Giá đất',b=ch.querySelectorAll('button');for(var i=0;i<b.length;i++)if(b[i].textContent.trim()===t)return b[i]}
function bat(k){if(k==='qh')return sec.classList.contains('qhon');if(k==='dk')return sec.classList.contains('dk');var n=nut(k);return !!n&&n.getAttribute('aria-pressed')==='true'}
/* khoang ban do con trong (tru khung hai ben): de may nho va may lon cung thay chung mot vung dat */
function trong(){var p=map.getPadding(),w=sec.clientWidth-(p.left||0)-(p.right||0),h=sec.clientHeight-(p.top||0)-(p.bottom||0);return Math.max(.75*Math.min(sec.clientWidth,sec.clientHeight),Math.min(w,h))}
function r(v,n){return String(+(+v).toFixed(n))}
/* chi nhan so, dung sai, chu ngan khong co ky hieu dac biet: lien ket do nguoi la sua cung khong chen duoc ma */
function sach(v){return typeof v==='number'&&isFinite(v)||typeof v==='boolean'||typeof v==='string'&&v.length<25&&!/[<>&"'`\\=]/.test(v)}
function loc(o,ks){var a={};ks.forEach(function(k){if(o&&Object.prototype.hasOwnProperty.call(o,k)&&sach(o[k]))a[k]=o[k]});return a}
var KC=['t','f','u','pn','m','h','g'],KN=['k','m','a','b','g','l'];
function goi(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/[+]/g,'-').replace(/[/]/g,'.').replace(/=+$/,'')}
function mo_(s){try{return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/[.]/g,'/')))))}catch(e){return null}}
function link(id){
var c=map.getCenter(),F='f',L,m=A&&A.on()&&A.cur()||'',n=!m&&N&&N.cur()||'',o={},k,p=null,ga=window.__bdgGA;
[['g','gia'],['q','qh'],['s','sale'],['b','sold'],['d','dk']].forEach(function(a){if(bat(a[1]))F+=a[0]});if(m&&bat('qh')&&!sec.classList.contains('tiqd'))F+='v';
if(bat('ga')&&ga&&ga.pt){F+='m';p=ga.pt}else if(!n&&pop&&pop.isOpen()){var l=pop.getLngLat();if(l)p=[l.lng,l.lat]}
L=[r(c.lat,6),r(c.lng,6),r(map.getZoom(),2),r(map.getBearing(),1),r(map.getPitch(),1),Math.round(trong()),F];
if(m)L.push('m-'+m);if(n)L.push('n-'+n);if(p)L.push('c-'+Math.round(p[1]*1e6)+'-'+Math.round(p[0]*1e6));
if(m&&((k=A.kp&&A.kp())||VH&&VK)){k=k||{};o.c=loc(k.c,KC);o.n=loc(k.n,KN);KC.forEach(function(x){if(o.c[x]==='')delete o.c[x]});KN.forEach(function(x){if(o.n[x]===''||o.n[x]===false)delete o.n[x]});
if(VH&&VK){var S=VH.S;o.v=[VK.split('|').slice(0,2).join('|'),+S.x.toFixed(2),+S.y.toFixed(2),+S.yaw.toFixed(2),+S.pi.toFixed(2),S.top?1:0,+S.oy.toFixed(2),+S.op.toFixed(2)]}L.push('k-'+goi(o))}
if(id)L.push('i-'+id);L.push('x');var u=location.origin+'/koh-map?xem='+L.join('_');
/* vung dang loc (quan, phuong) di cung lien ket */
try{var U=new URLSearchParams(location.search);['quan','phuong'].forEach(function(q){var v=U.get(q);if(v)u+='&'+q+'='+encodeURIComponent(v)})}catch(e){}return u}
map.__xem=function(){return link()};
function ten(){var m=A&&A.on()&&A.muc&&A.muc(),e;if(m)return m.n+' trên Koh Map';if(N&&N.cur()&&(e=sec.querySelector('.n3l button[aria-pressed=true] b')))return e.textContent+' trên Koh Map';e=pop&&pop.isOpen()&&pop.getElement()&&pop.getElement().querySelector('.qh-ad,.pp-t');e=e?e.textContent.trim():'';return (bat('qh')?'Quy hoạch':'Giá đất')+(e&&e.length<70?' '+e:'')+' trên Koh Map'}

var AW=1200,AH=630,MA={};
function cat(cv,cw,cx,cy,W,H){var k=cv.width/W,h=cw*AH/AW,c=document.createElement('canvas'),g=c.getContext('2d');if(h>H){h=H;cw=h*AW/AH}var x=Math.max(0,Math.min(W-cw,cx-cw/2)),y=Math.max(0,Math.min(H-h,cy-h/2));c.width=AW;c.height=AH;g.imageSmoothingQuality='high';g.drawImage(cv,x*k,y*k,cw*k,h*k,0,0,AW,AH);return {c:c,g:g,x:x,y:y,s:AW/cw}}
/* dien thoai xem mot can nha 3D: nha cao hon be ngang anh bia nen lay khung cao, hai ben la chinh canh do lam mo */
function cao(cv,cx,cy,W,H){var o=cat(cv,W,cx,cy,W,H),k=cv.width/W,h=Math.min(H,W*1.02),y=Math.max(0,Math.min(H-h,cy-h/2)),w=W*AH/h,t=document.createElement('canvas');t.width=20;t.height=11;t.getContext('2d').drawImage(o.c,0,0,20,11);o.g.drawImage(t,0,0,AW,AH);o.g.fillStyle='rgba(0,0,0,.25)';o.g.fillRect(0,0,AW,AH);o.g.drawImage(cv,0,y*k,W*k,h*k,(AW-w)/2,0,w,AH);return o}
function nhan(o,t){var g=o.g,f='Inter,system-ui,sans-serif',w;g.textBaseline='middle';g.font='600 30px '+f;while(t.length>4&&g.measureText(t).width>820)t=t.slice(0,-2).trim()+'…';w=g.measureText(t).width+48;g.fillStyle='#111';g.beginPath();if(g.roundRect)g.roundRect(28,AH-88,w,60,30);else g.rect(28,AH-88,w,60);g.fill();g.fillStyle='#fff';g.fillText(t,52,AH-57)}
function ghim(o,p){var g=o.g,x=(p.x-o.x)*o.s,y=(p.y-o.y)*o.s;if(x<0||y<0||x>AW||y>AH)return;var r=Math.max(15,Math.min(30,9*o.s));g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#B3261E';g.beginPath();g.arc(x,y,r*.7,0,7);g.fill()}
function gui(o,id){(function nen(q){o.c.toBlob(function(b){if(!b)return;if(b.size>290000&&q>.5)return nen(q-.14);fetch('/api/ban-do-gia/anh-xem?i='+id,{method:'POST',credentials:'same-origin',headers:{'content-type':'image/jpeg'},body:b}).catch(function(){})},'image/jpeg',q)})(.86)}
function chup(id){try{
if(VH&&VK){var cv=document.querySelector('.nh canvas');if(!cv||!cv.width)return;VH.wake();requestAnimationFrame(function(){try{var W=cv.clientWidth,H=cv.clientHeight,o=ph()?cao(cv,W/2,H/2,W,H):cat(cv,W,W/2,H/2,W,H);nhan(o,'Trong căn hộ mẫu · Koh Map');gui(o,id)}catch(e){}});return}
var xong=0,m=A&&A.on()&&A.muc&&A.muc(),n=!m&&N&&N.cur(),e=n&&sec.querySelector('.n3l button[aria-pressed=true] b'),t=m?m.n+' · Koh Map':n?(e?e.textContent+' · ':'')+'Koh Map':(bat('qh')?'Quy hoạch':'Giá đất')+' · Koh Map',ga=window.__bdgGA,d=bat('ga')&&ga&&ga.pt||!m&&!n&&pop&&pop.isOpen()&&pop.getLngLat();
map.once('render',function(){if(xong++)return;try{var cv=map.getCanvas(),W=cv.clientWidth,H=cv.clientHeight,p=map.getPadding(),w=W-(p.left||0)-(p.right||0),h=H-(p.top||0)-(p.bottom||0),c=map.project(d||map.getCenter()),cw=Math.min(W,Math.max(Math.min(w,h*AW/AH),Math.min(W,ph()?W:640)));
/* da chon mot diem thi lay gan quanh diem do; nhin nghieng thi nha cao vuon len tren tam nen lay lech len */
if(d)cw=Math.min(cw,ph()?W:760);var o=cat(cv,cw,c.x,c.y-(map.getPitch()>35?cw*AH/AW*.16:0),W,H);if(n&&ph())o=cao(cv,c.x,c.y-W*.2,W,H);if(d)ghim(o,map.project(d));nhan(o,t);
var g=o.g;g.font='500 17px Inter,system-ui,sans-serif';g.textAlign='right';g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.85)';g.fillStyle='#333';g.strokeText('© OpenStreetMap',AW-20,AH-22);g.fillText('© OpenStreetMap',AW-20,AH-22);gui(o,id)}catch(x){}});map.triggerRepaint()}catch(e){}}
function ma(){var a=new Uint8Array(12),s='';crypto.getRandomValues(a);for(var i=0;i<12;i++)s+='0123456789abcdefghijklmnopqrstuv'[a[i]&31];return s}
/* cung mot goc thi dung lai anh da gui */
function chiase(b){if(!window.dnpShr)return;var u=link(),id=MA[u],moi=!id;if(moi)id=MA[u]=ma();window.dnpShr(link(id),ten(),null,b);if(moi)chup(id)}
window.__bdgGoc={link:link};
function lam(c,t,h){var b=document.createElement('button');b.type='button';b.className=c;b.title=t;b.setAttribute('aria-label',t);b.innerHTML=h;b.onclick=function(e){e.stopPropagation();chiase(b)};return b}
/* nut nam chung khung voi la ban: phang, nha 3D, du an 3D, may tinh, dien thoai deu thay */
(function dat(n){var g=sec.querySelector('.bdg-bacg');if(!g){if(n<50)setTimeout(function(){dat(n+1)},200);return}g.appendChild(lam('xshb','Chia sẻ góc đang xem',IC))})(0);
if(pop&&pop.on)pop.on('open',function(){setTimeout(function(){var e=pop.getElement(),c=e&&e.querySelector('.maplibregl-popup-content');if(!c||c.querySelector('.xshp'))return;c.appendChild(lam('xshp','Chia sẻ vị trí này',IC+'<span>Chia sẻ vị trí này</span>'))},0)});

sec.appendChild(lam('xsht','Chia sẻ góc đang xem',IC));
/* trong can ho mau: them nut chia se, nho cho dang dung */
sec.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.d3k-v[data-v],[data-cm]');if(b)VK=b.hasAttribute('data-cm')?'cm-'+b.getAttribute('data-cm'):b.getAttribute('data-v')},true);
var NV=window.dnpNha,boc=null;function goiNha(f){return function(o){var x=o.xong,d=o.dong,h;o.xong=function(){if(x)x();if(VS&&h.S){var v=VS;VS=null;h.S.x=v[1];h.S.y=v[2];h.S.yaw=v[3];h.S.pi=v[4];h.S.oy=v[6];h.S.op=v[7];h.S.top=v[5];if(h.wake)h.wake()}};var W=window.__nhip,M=window.__bdgMap,pr=0;/* dien thoai: vao trong can thi ban do ben duoi ngung ve va tra bo nho khung hinh, dong can thi ve lai nhu cu */if(W&&!W.can&&M&&M.setPixelRatio&&Math.min(screen.width,screen.height)<=700){pr=M.getPixelRatio();M.stop();W.can=1;try{M.setPixelRatio(.2)}catch(e){}}o.dong=function(){VH=null;if(pr){W.can=0;try{M.setPixelRatio(pr)}catch(e){}pr=0;M.triggerRepaint()}if(d)d()};h=f.apply(this,arguments);if(h&&h.S){VH=h;var E=document.querySelector('.nh');if(E)E.appendChild(lam('xshn','Chia sẻ góc đang xem',IC))}return h}}
if(NV)window.dnpNha=goiNha(NV);else try{Object.defineProperty(window,'dnpNha',{configurable:true,get:function(){return boc},set:function(f){boc=f&&goiNha(f)}})}catch(e){}

/* ---- mo lien ket ---- */
var T=null,giu=false,tay=false;
function doc(s){var a=String(s||'').split('_'),v=a.slice(0,6).map(Number),i,q,o;if(a.length<8||a[a.length-1]!=='x'||v.some(function(x){return !isFinite(x)})||!/^f[a-z]*$/.test(a[6]))return null;
if(v[0]<8||v[0]>24||v[1]<102||v[1]>110)return null;
o={c:[v[1],v[0]],z:Math.max(7,Math.min(22,v[2])),b:v[3],p:Math.max(0,Math.min(85,v[4])),s:Math.max(160,Math.min(3000,v[5])),f:a[6].slice(1)};
for(i=7;i<a.length-1;i++){q=a[i].slice(2);if(/^m-[\w-]{1,40}$/.test(a[i]))o.m=q;else if(/^n-[\w-]{1,40}$/.test(a[i]))o.n=q;else if(/^c-[0-9]+-[0-9]+$/.test(a[i])){q=q.split('-');o.t=[q[1]/1e6,q[0]/1e6]}else if(/^k-/.test(a[i])&&(q=mo_(q))){o.k={c:loc(q.c,KC),n:loc(q.n,KN)};q=q.v;if(Array.isArray(q)&&q.length===8&&/^[\w-]{1,20}[|][\w-]{1,20}$/.test(q[0])&&q.slice(1).every(function(x){return typeof x==='number'&&Math.abs(x)<100}))o.v=q}}
return o}
var raw='';try{raw=new URLSearchParams(location.search).get('xem')||''}catch(e){}T=doc(raw);
/* bam quay lai tu trang chi tiet: khoi Du an 3D da tu dua ve dung cho dang xem thi khong keo ve goc cua lien ket nua */
var SK='koh_bdg_xv',cu='';try{cu=sessionStorage.getItem(SK)||'';sessionStorage.removeItem(SK)}catch(e){}
if(T)window.addEventListener('pagehide',function(){try{if(A&&A.on()||sec.classList.contains('qhon'))sessionStorage.setItem(SK,'1')}catch(e){}});
if(!T||cu&&(performance.getEntriesByType('navigation')[0]||{}).type==='back_forward')return;
var J=map.jumpTo,EA=map.easeTo,FL=map.flyTo,t0=Date.now(),het=0,cuoi=t0;giu=true;
function ve(pd){if(pd!==undefined&&pd!==null)J.call(map,{padding:pd});J.call(map,{center:T.c,zoom:Math.min(map.getMaxZoom(),T.z+Math.log(trong()/T.s)/Math.LN2),bearing:T.b,pitch:T.p});return map}
/* luc dang dung lai goc: moi lenh bay cua cac lop khac doi thanh dung yen o goc duoc chia se, chi lay khoang trong cho khung ben canh */
function chan(f){return function(o){if(!giu||!o)return f.apply(map,arguments);cuoi=Date.now();ve(o.padding);if(o.offset&&ph()&&!T.m&&!T.n)EA.call(map,{center:T.t||T.c,offset:o.offset,duration:0});return map}}
map.jumpTo=chan(J);map.easeTo=chan(EA);map.flyTo=chan(FL);
function tha(){if(!giu)return;giu=false;clearInterval(het)}
['pointerdown','wheel','touchstart','keydown'].forEach(function(k){sec.addEventListener(k,function(e){if(e.isTrusted){tay=true;tha()}},{capture:true,passive:true})});
/* bat tat lop ma khong ghi de lua chon da luu cua nguoi nhan */
function nho(f){var a={},i,k,b;try{for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(k.indexOf('koh_')===0)a[k]=localStorage.getItem(k)}}catch(e){}f();try{b=Object.keys(localStorage).filter(function(k){return k.indexOf('koh_')===0});b.forEach(function(k){if(!(k in a))localStorage.removeItem(k)});for(k in a)if(localStorage.getItem(k)!==a[k])localStorage.setItem(k,a[k])}catch(e){}}
function lop(k,v){var n=nut(k);if(!n||bat(k)===v)return !!n;if((k==='sale'||k==='sold')&&!n.onclick)return false;nho(function(){n.click()});return true}
function co(x){return T.f.indexOf(x)>=0}
function doi(f,toi,xong){var t=Date.now(),iv=setInterval(function(){if(f()){clearInterval(iv);xong&&xong()}else if(Date.now()-t>toi)clearInterval(iv)},150)}
function cham(p){var l=new maplibregl.LngLat(p[0],p[1]),o=pop&&pop.options;if(o){o.focusAfterOpen=false;setTimeout(function(){o.focusAfterOpen=true},1500)}map.fire({type:'click',target:map,point:map.project(l),lngLat:l,originalEvent:new MouseEvent('click'),preventDefault:function(){}})}
function tai(){return !map.getSource('seg')||map.areTilesLoaded()}
ve();
doi(function(){var w=Date.now()-t0;return map.getLayer('s-lbl')&&(map.loaded()||w>1500)},30000,function(){
if(!giu)return;ve();
if(T.n&&N){setTimeout(function(){lop('qh',true);nho(function(){N.go(T.n)})},60);if(co('d')!==bat('dk'))lop('dk',co('d'))}
else if(T.m&&A){var lan=0,luc=0;doi(function(){if(A.cur()===T.m)return true;if(!luc||Date.now()-luc>1500&&A.on()&&++lan<12){luc=Date.now();A.go(T.m)}return false},25000,function(){if(A.giu){A.giu('qh');setTimeout(function(){lop('qh',co('q'));if(co('v')&&sec.__qhm)sec.__qhm()},500)}
if(T.k&&T.v&&T.v[0].indexOf('cm-')===0)/* can mau cua du an ngoai Bcons */doi(function(){var b=sec.querySelector('[data-cm="'+T.v[0].slice(3)+'"]');if(!b)return false;VS=T.v;VK=T.v[0];b.click();return true},20000);
else if(T.k&&A.kp){A.kp(T.k);doi(function(){return sec.querySelector('.d3k:not([hidden]) .d3k-b')},9000,function(){A.kp(T.k);if(!T.v)return;var q=T.v[0]+'|';doi(function(){var b=[].filter.call(sec.querySelectorAll('.d3k-v[data-v]'),function(b){return b.getAttribute('data-v').indexOf(q)===0})[0];if(!b)return false;VS=T.v;VK=b.getAttribute('data-v');b.click();return true},8000)})}
if(T.t)diem()})}
else{[['qh','q'],['gia','g'],['dk','d']].forEach(function(a){lop(a[0],co(a[1]))});var d1=0;doi(function(){return lop('sale',co('s'))&lop('sold',co('b'))},7000);if(T.t)diem()}
/* tha khi moi lop da mo xong va khong con lenh bay nao (may cham, mang cham thi giu lau hon); khach cham vao la tha ngay */
var t1=Date.now(),lau=T.m||T.n?15000:9000;het=setInterval(function(){var w=Date.now();if(w-t1>9e4||w-t1>lau&&w-cuoi>8000&&(!T.m||A&&A.cur()===T.m)&&(!T.n||N&&N.cur()===T.n)&&tai()){ve();tha()}},500)});
function diem(){var t=Date.now();setTimeout(function(){doi(function(){return Date.now()-t>5000||tai()&&!map.isMoving()},9000,function(){if(tay)return;if(co('m')){nho(function(){var g=nut('ga');if(g&&!bat('ga'))g.click()});setTimeout(function(){nho(function(){cham(T.t)});/* dang Do toi ga thi chi do, khong mo o gia */var k=0,iv=setInterval(function(){if(tay||++k>15)clearInterval(iv);else if(bat('ga')&&pop&&pop.isOpen())pop.remove()},100)},150)}else{/* may cham: lop chua san sang thi cham lai, toi da 6 lan */var n=0;(function lai(){if(tay||n++>5||pop&&pop.isOpen())return;cham(T.t);setTimeout(lai,2000)})()}})},500)}
})();

;(function(){var s=document.getElementById('bdg');if(!s||s.__tbr)return;s.__tbr=1;/* thanh lop dung yen khi bat Du an 3D 25/12: giu mep phai cua thanh, nut khong truot khoi con tro */
var m=matchMedia('(max-width:700px)');
s.addEventListener('click',function(e){var t=s.querySelector('.bdg-tb');if(!t||m.matches||!e.target.closest||!e.target.closest('.bdg-tb')||s.matches('.d3,.d3h0'))return;var a=s.getBoundingClientRect(),b=t.getBoundingClientRect();if(b.width)s.style.setProperty('--tbr',Math.round(a.right-b.right)+'px')},true);
var rong=innerWidth;addEventListener('resize',function(){if(innerWidth!==rong){rong=innerWidth;s.style.removeProperty('--tbr')}})})();
;(function(){try{if(window.__d3nhan)return;window.__d3nhan=1;var st=document.createElement('style');st.textContent='#bdg .d3ls{-webkit-mask-image:linear-gradient(#000 calc(100% - 18px),transparent);mask-image:linear-gradient(#000 calc(100% - 18px),transparent);padding-bottom:18px}#bdg .maplibregl-marker.d3an{visibility:hidden!important;pointer-events:none!important}#bdg .maplibregl-marker.d3l,#bdg .tql{transition:opacity .25s ease .1s}html[data-chay] #bdg .maplibregl-marker.d3l:not(.gtnvl):not(.on),html[data-chay] #bdg .tql:not(.on){transition:opacity .3s ease .6s}#bdg .maplibregl-marker.d3l[style*=hidden],#bdg .maplibregl-marker.d3l.d3an,#bdg .maplibregl-marker.d3l.kd-che,html[data-chay] #bdg .maplibregl-marker.d3l[style*=hidden]:not(.gtnvl):not(.on),html[data-chay] #bdg .maplibregl-marker.d3l.d3an:not(.gtnvl):not(.on),html[data-chay] #bdg .maplibregl-marker.d3l.kd-che:not(.gtnvl):not(.on){opacity:0!important;transition:opacity .2s ease .1s,visibility 0s linear .3s}#bdg .tql[style*=hidden],#bdg .tql.kd-che,html[data-chay] #bdg .tql[style*=hidden]:not(.on),html[data-chay] #bdg .tql.kd-che:not(.on){opacity:0!important;transition:opacity .12s ease,visibility 0s linear .12s}@media(prefers-reduced-motion:reduce){#bdg .maplibregl-marker.d3l,#bdg .tql{transition:none!important}}';document.head.appendChild(st);var T=0,run=function(){T=0;var sec=document.getElementById('bdg'),map=window.__bdgMap;if(!sec||!map)return;var L=sec.querySelectorAll('.maplibregl-marker.d3l'),i,e;if(!sec.classList.contains('d3')){for(i=0;i<L.length;i++)if(L[i].classList.contains('d3an'))L[i].classList.remove('d3an');return}if(map.isMoving()){hen();return}var W=sec.clientWidth,H=sec.clientHeight,R=sec.getBoundingClientRect(),N=W<=700?5:W>=1280?7:6,z=map.getZoom(),G=z<14.6?Math.max(150,W*.16):z<16?90:56,C=[];for(i=0;i<L.length;i++){e=L[i];var s=getComputedStyle(e),c=e.classList;if(s.display==='none'||+(e.style.opacity||1)<.05||(!c.contains('d3an')&&s.visibility==='hidden')||e.style.visibility==='hidden')continue;var r=e.getBoundingClientRect(),x=r.left+r.width/2-R.left,y=r.top+r.height/2-R.top;if(r.width<2||x<0||y<0||x>W||y>H)continue;var p=c.contains('on')?0:c.contains('gtnvl')?1:c.contains('ldl')?(c.contains('ldv')?4:3):2;C.push([p*1e5+Math.hypot(x-W/2,y-H/2),e,x,y])}C.sort(function(a,b){return a[0]-b[0]});var K=[];C.forEach(function(q){var ok=K.length<N;if(ok&&q[0]>=1e5)for(var j=0;j<K.length;j++)if(Math.hypot(K[j][2]-q[2],K[j][3]-q[3])<G){ok=false;break}if(ok)K.push(q);if(q[1].classList.contains('d3an')===ok)q[1].classList.toggle('d3an',!ok)});window.__d3nhan=K.length},hen=function(){if(T)return;T=setTimeout(function(){var n=window.__nhip;if(n&&n.sau)n.sau(run);else run()},260)},cho=setInterval(function(){var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec)return;clearInterval(cho);map.on('moveend',hen);var o=new MutationObserver(hen);o.observe(map.getCanvasContainer(),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});o.observe(sec,{attributes:true,attributeFilter:['class']});hen()},500)}catch(e){}})();;(function(){try{if(window.__d3ngu)return;window.__d3ngu=1;var XE=' Mô hình xe: Bandit.545, phamgamer36, ndnosleep, Diego G., Daniel Zhabotinsky, PolyLabs, Willy Decarpentrie, businessyuen (CC BY 4.0).',L=/^(hoe|gsl|tt3|cpd|kh3|ngx|gio|bst)-q$/,KG=/^(Nguồn|Theo mặt bằng|Theo Nghị quyết|Số liệu theo|Chạm vào chữ cái|Đường chim bay|Giá đất =|Kéo để xoay|Thiết kế mẫu|Phối cảnh mẫu|Bản vẽ của căn này|Nhà có cửa sổ là đã xây)/,DS='p,small,.d3k-o',st=document.createElement('style');st.textContent='#bdg .d3ngu{margin:4px 0 0;padding:0;font-size:14px;line-height:1.45}#bdg .d3ngu>summary{list-style:none;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;margin-left:-10px;cursor:pointer;color:inherit;opacity:.6;border-radius:50%;-webkit-tap-highlight-color:transparent}#bdg .d3ngu>summary::-webkit-details-marker{display:none}#bdg .d3ngu>summary:hover,#bdg .d3ngu[open]>summary{opacity:1}#bdg .d3ngu>summary:focus-visible{outline:2px solid currentColor;outline-offset:-6px}#bdg :is(.bdg-tps,.qh-lt,.kvp-n){display:none!important}#bdg .d3ngu>:is(p,small,.d3k-o){display:block!important;overflow:visible;margin:0 0 8px!important;padding:0!important;font-size:14px;line-height:1.45;opacity:.8}#bdg#bdg.cot .d3c.cotd{max-height:var(--cm,60vh)!important}#bdg .d3c>.d3ngu{flex:none;margin:0 16px 4px;max-height:40vh;overflow:auto}';document.head.appendChild(st); function goi(p,ko){var c=p.parentNode;if(!c||c.className==='d3ngu')return;var d=document.createElement('details'),s=document.createElement('summary'),tr=p.previousSibling;d.className='d3ngu';s.setAttribute('aria-label','Nguồn và ghi chú');s.title='Nguồn và ghi chú';s.innerHTML='<svg viewBox=~0 0 20 20~ width=~20~ height=~20~ aria-hidden=~true~><circle cx=~10~ cy=~10~ r=~7.5~ fill=~none~ stroke=~currentColor~ stroke-width=~1.4~/><path d=~M10 9v5~ stroke=~currentColor~ stroke-width=~1.6~ stroke-linecap=~round~/><circle cx=~10~ cy=~6.4~ r=~1~ fill=~currentColor~/></svg>'.replace(/~/g,String.fromCharCode(34));if(tr&&tr.className==='d3ngu'){tr.appendChild(p);return}c.insertBefore(d,p);d.appendChild(s);d.appendChild(p);d.addEventListener('toggle',function(){if(d.open)d.scrollIntoView({block:'nearest'})});if(!ko&&!d.closest('[class*=gtp],.gt')&&p.textContent.indexOf('Mô hình xe')<0)p.appendChild(document.createTextNode(XE))} function soat(){[].forEach.call(document.querySelectorAll('#bdg :is('+DS+')'),function(p){if(p.parentNode.className==='d3ngu'||p.closest('.bdg-ft'))return;if(L.test(p.className)||p.className==='d3nq'||p.tagName==='P'&&p.textContent.indexOf('© OpenStreetMap')>=0)goi(p);else if((p.className==='n3m'||KG.test(p.textContent.trim()))&&!p.querySelector('a,button,img'))goi(p,1)})} var h=document.getElementById('bdg');if(!h)return;var fx=document.getElementById('bdgfx');if(fx){var f=document.createElement('span');f.className='bdg-fm';f.textContent='Dự án 3D:'+XE;fx.appendChild(f)}new MutationObserver(function(m){for(var i=0;i<m.length;i++)for(var a=m[i].addedNodes,j=0;j<a.length;j++)if(a[j].nodeType===1&&(a[j].matches(DS)||a[j].querySelector(DS))){soat();return}}).observe(h,{childList:true,subtree:true});soat()}catch(e){}})();;(function(){try{if(window.__d3cd)return;window.__d3cd=1;var B='./assets/3d/',tai=0,chay=function(){var sec=document.getElementById('bdg');if(!sec)return;var on=sec.classList.contains('d3');if(on&&!tai){tai=1;var s=document.createElement('script');s.src=B+'den-5.js';s.onload=chay;s.onerror=function(){tai=0};document.head.appendChild(s)}if(window.dnpDen){if(on)window.dnpDen.bat();else window.dnpDen.tat()}},cu=null,cho=setInterval(function(){var sec=document.getElementById('bdg');if(!sec||!window.__bdgMap)return;clearInterval(cho);new MutationObserver(function(){var on=sec.classList.contains('d3');if(on!==cu){cu=on;chay()}}).observe(sec,{attributes:true,attributeFilter:['class']});cu=sec.classList.contains('d3');chay()},600)}catch(e){}})();(function(){try{var n=window.WebGL2RenderingContext&&WebGL2RenderingContext.prototype;if(!n||n.__dem)return;n.__dem=1;var t=n.shaderSource,r="c*(a+s*d)+g*uN";n.shaderSource=function(c,e){try{window.__demtat||(e=e.replace('g=c*.10;}}','g=c*.10+vec3(1.,.74,.44)*mix(.16,.07+.6*ln,far);}}').replace('mix(vec3(1.),vec3(.40,.47,.62),toi)','mix(vec3(1.),vec3(.50,.55,.66)+vec3(1.05,.74,.36)*(.24+.35*smoothstep(2.,5.,p.z)*(1.-smoothstep(12.,40.,p.z))),toi)'));e.indexOf(r)>0&&e.indexOf(".0012));return k;")<0&&!window.__demtat&&(e=e.replace(r,"c*(a+s*d)+(g*1.55+c*(vec3(.46,.33,.17)*max(n.y,0.)*(1.-smoothstep(1.5,4.,vP.y))+vec3(.55,.39,.21)*(1.-abs(n.y))*(.25+.75*exp(-max(vP.y,0.)*.11))))*uN"),e=e.replace(/step\(([.][4-7][0-9]?|k==5[?][.]72:[.]5),hs\(/g,"step(($1)-.2*uN,hs("))}catch{}return t.call(this,c,e)}}catch{}})();;(function(){try{if(window.__d3ng)return;window.__d3ng=1;var B='./assets/3d/',DL=null,tai=0,dang=0,chay=function(){var sec=document.getElementById('bdg');if(!sec)return;if(window.__nhip&&window.__nhip.nhe)return;var on=sec.classList.contains('d3'),k;if(on&&!tai){tai=1;var s=document.createElement('script');s.src=B+'nguoi-4.js';s.onload=function(){fetch(B+'nguoi-da-3.json').then(function(r){return r.json()}).then(function(d){DL=d;chay()}).catch(function(){})};document.head.appendChild(s)}if(!DL||!window.dnpNguoi)return;if(on&&!dang){dang=1;for(k in DL)window.dnpNguoi.dat(k,DL[k])}else if(!on&&dang){dang=0;for(k in DL)window.dnpNguoi.bo(k)}},cho=setInterval(function(){var sec=document.getElementById('bdg');if(!sec||!window.__bdgMap)return;clearInterval(cho);new MutationObserver(chay).observe(sec,{attributes:true,attributeFilter:['class']});chay()},600)}catch(e){}})();

(function(){var sec=document.getElementById('bdg');if(!sec||sec.__cua)return;sec.__cua=1;var A=window.__bdg3d,P=new URLSearchParams(location.search),ma=P.get('cua')||'',CO=["uni", "center", "cpark", "aria", "plaza", "diamond", "city", "emerald", "topaz", "garden", "polygon", "polaris", "bee", "sala", "hoe", "gsl", "empire", "metropole", "theriver", "zeit", "ngx", "champaca", "eden", "stellars", "golfpark", "thaonguyen"];
var st=document.createElement('style');st.textContent=".cual{display:flex;align-items:center;justify-content:center;grid-column:1/-1;min-height:44px;margin-top:6px;padding:0 12px;border-top:1px solid rgba(128,128,128,.25);font:600 15px Inter,sans-serif;color:inherit;text-decoration:underline;text-underline-offset:3px}.cuab{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:95;display:flex;align-items:center;gap:10px;width:372px;height:64px;box-sizing:border-box;padding:0 12px;border-radius:16px;background:#fff;color:#111;box-shadow:0 4px 20px rgba(0,0,0,.28);font-family:Inter,sans-serif}.cuaa{flex:none;width:42px;height:42px;border-radius:50%;object-fit:cover;background:#111;color:#fff;display:grid;place-items:center;font:700 16px Inter,sans-serif}.cuat{flex:1;min-width:0}.cuat b{display:block;font-size:16px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cuat span{font-size:14px;color:#65676B}.cuab a{flex:none;display:grid;place-items:center;height:42px;padding:0 16px;border-radius:21px;font-weight:600;font-size:15px;text-decoration:none;background:#111;color:#fff}.cuab a.cuaz{background:#F0F2F5;color:#111}.cuab a:focus-visible{outline:2px solid #111;outline-offset:2px}@media(max-width:700px){.cuab{left:0;right:0;width:auto;transform:none;border-radius:0;box-shadow:none;border-top:1px solid #E4E6EB;bottom:calc(46px + max(calc(env(safe-area-inset-bottom) - 14px),4px));transition:bottom .28s ease}body.hdh .cuab,body.kohQuiet .cuab,body.pk .cuab{bottom:env(safe-area-inset-bottom,0px)}#bdg#bdg#bdg.cua3{bottom:64px}}";document.head.appendChild(st);
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
/* nguoi khong mo bang link cua sale: trong khung chia se co them dong lay link mang ten minh */
function boc(){var S=window.dnpShr;if(!S||S.cua)return;window.dnpShr=function(u){var r=S.apply(this,arguments),i=A&&A.on()&&A.cur()||'',p=document.querySelector('[role=dialog][aria-label="Chia sẻ"]');if(p&&CO.indexOf(i)>=0&&!p.querySelector('.cual')){var a=E('a','cual','Lấy link kèm tên và số của bạn');a.href='/sale-du-an?da='+i;p.appendChild(a);var q=p.getBoundingClientRect(),v=q.bottom-innerHeight+8;if(v>0&&p.style.top)p.style.top=Math.max(8,q.top-v)+'px'}return r};window.dnpShr.cua=1}boc();document.addEventListener('DOMContentLoaded',boc);window.addEventListener('load',boc);
if(!/^[a-z0-9]{6}$/.test(ma))return;var da=P.get('3d')||((P.get('xem')||'').match(/_m-([a-z0-9]+)/)||[])[1]||'',k='koh_cua_'+ma+da,dem=1;try{if(sessionStorage.getItem(k))dem=0;sessionStorage.setItem(k,'1')}catch(e){}
fetch('/api/sale-3d/the',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({ma:ma,da:da,dem:dem})}).then(function(r){return r.json()}).then(function(j){if(!j.ok)return;
var b=E('div','cuab'),a,w=E('div','cuat');b.setAttribute('role','region');b.setAttribute('aria-label','Liên hệ người gửi');if(j.av){a=E('img','cuaa');a.src=j.av;a.alt=''}else a=E('i','cuaa',j.ten.trim().charAt(0).toUpperCase());b.appendChild(a);w.appendChild(E('b','',j.ten));w.appendChild(E('span','','Người gửi cho bạn'));b.appendChild(w);
var z=E('a','cuaz','Zalo');z.href='https://zalo.me/'+j.ph;z.target='_blank';z.rel='noopener';b.appendChild(z);var g=E('a','cuag','Gọi');g.href='tel:'+j.ph;b.appendChild(g);document.body.appendChild(b);sec.classList.add('cua3');window.dispatchEvent(new Event('resize'))}).catch(function(){})})();


(function(){var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d,L=null,cho=0,zc=0;if(!map||!sec||!A||!A.hook||sec.__bh)return;sec.__bh=1;
function gan(){var c=map.getCenter(),x=(c.lng-106.7925)*109318-115,z=(10.8935-c.lat)*110575-95,co=A.on()&&map.getZoom()>15.8&&Math.hypot(x,z)<700;if(!co){if(L)L.remove();if(zc&&map.getZoom()<=zc){if(map.getMaxZoom()===19.8)map.setMaxZoom(zc);zc=0}return}if(L){if(map.getLayer('dnp3d')){L.dark(A.dark());L.add();/* cho phong gan hon de doc duoc bien hieu */if(!zc&&map.getMaxZoom()<19.8){zc=map.getMaxZoom();map.setMaxZoom(19.8)}}return}if(cho)return;cho=1;var s=document.createElement('script');s.src='./assets/3d/bang-hieu-1.js';s.onload=function(){L=window.dnpBh(map,{dark:A.dark(),nho:sec.clientWidth<701});gan()};s.onerror=function(){cho=0};document.head.appendChild(s)}
map.on('moveend',function(){if(A.on())setTimeout(gan,300)});map.on('idle',function(){if(A.on()&&(!L||!map.getLayer('dnpbh')))gan()});A.hook.push(function(){setTimeout(gan,600)})})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__gio)return;sec.__gio=1;
var B='./assets/3d/',V='1',C=[106.8304,10.9031],F0=[106.7925,10.8935],api=null,D=null,job=null,on=false,seq=0,pan=null,mk=[];
var H={45:'Đông Bắc',90:'Đông',135:'Đông Nam',225:'Tây Nam',270:'Tây',315:'Tây Bắc'};
/* loai can: ten, nha ve sinh, tim tuong, thong thuy */
var K={S:['Studio','1 WC','41,30','36,72'],'2':['2 phòng ngủ','2 WC','65,10','59,91'],'2P':['2 phòng ngủ lớn','2 WC','75,50','69,16']},LP=['S','2','2P'];
/* thap: ma, ten, tam, huong nhin */
var TH=[0,['N','Gió Nam',[-24,-35],35,140],['D','Gió Đông',[94,-58],-125,140]];
var AN=[['pc2','Phối cảnh nhìn từ sông'],['pc','Phối cảnh hoàng hôn'],['td','Công trường năm 2026'],['td2','Thi công khối đế 2026'],['tret','Tầng trệt và cảnh quan'],['ho','Hồ bơi tầng 40'],['ho2','Hồ bơi vô cực, tháp Gió Nam'],['nuoc','Khu vui chơi nước trẻ em'],['f20','Tầng 20: vườn trên cao'],['vuon','Phối cảnh vườn trên cao'],['f3','Tầng 3: tiện ích trong nhà'],['f40','Tầng 40: tiện ích sân thượng'],['sanh','Sảnh đón'],['golf','Phòng tập golf'],['truong','Trường học trong dự án'],['nm1','Nhà mẫu, phòng khách'],['nm2','Nhà mẫu, bếp và bàn ăn'],['nm3','Nhà mẫu, phòng ngủ']];
var TT=[['Vị trí','935 đường ĐT 743A, P. Đông Hòa (P. Bình Thắng cũ, Dĩ An)'],['Chủ đầu tư','An Gia'],['Quy mô','2 tháp 40 tầng'],['Tầng hầm','3 hầm'],['Khu đất','29.257 m²'],['Căn hộ','2.905 căn'],['Tiện ích','68 tiện ích'],['Trường học','5 tầng, trong dự án'],['Nhà thầu','Ricons'],['Giấy phép xây dựng','số 5226, ngày 05/12/2022'],['Tiến độ','đang xây'],['Bàn giao dự kiến','Gió Nam quý 4/2027, Gió Đông quý 1/2028']];
var CN=[['Toàn dự án',[25,-20],58,30,64,400],['Hồ bơi tầng 40',[-8,-38],142,-20,46,130],['Vườn giữa hai tháp',[12,-22],0,-28,50,130],['Sân chơi trẻ em',[74,-77],0,165,35,122]];
var c={t:0,f:12,u:'',pn:'',h:'',g:0};
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function get(u,b){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return b?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():r.json()})}
function load(){return job||(job=Promise.all([get('gio-'+V+'t.bin',1),get('gio-'+V+'.json'),window.dnpGio?1:js(B+'lop-gio-'+V+'.js')]).then(function(a){D=a[1];api=window.dnpGio(map,a[0],{dark:A.dark(),shadow:ph()?2048:4096});return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function so(n){return String(n).replace('.',',')}
function dt(u,i){return K[u[1]][2+i]+' m²'}
/* tang co ban ve rieng; tang 3, 20, 40 la tien ich chung cua hai thap */
function bve(){var f=c.f,k=TH[c.t][0];return f===1||f===2||f===4?'f'+f+'-'+k:f===3||f===20||f===40?'f'+f:''}
var GC={1:'Tầng 1 là cửa hàng và sảnh đón cư dân.',2:'Tầng 2 là cửa hàng thông tầng.',3:'Tầng 3 có trường mầm non, phòng sinh hoạt chung, phòng tập golf, khu vui chơi trong nhà.',4:'Tầng 4 là các căn có sân vườn riêng, nằm trên mái khối đế.',20:'Tầng 20 không có căn hộ. Đây là vườn trên cao, khu nướng BBQ và gian lánh nạn.',40:'Tầng 40 là sân thượng: hồ bơi, phòng tập, sân ngắm cảnh.'};
function tgs(){for(var a=[],i=1;i<=40;i++)a.push(i);return a}
function im(n){return B+'gio-'+n+'-'+D.v+'.webp'}
function ll(p){return[C[0]+p[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-p[1]/110575]}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.52)+30:90,left:0,right:0}:{top:70,bottom:40,left:sec.classList.contains('d3f')?0:236,right:o?(sec.clientWidth<1101?380:440):0}}
/* nhin thang vao mot diem o cao do h: tam ban do la noi tia nhin cham dat phia sau */
function xem(p,h,br,pt,d,t){var P=pt*Math.PI/180,b=br*Math.PI/180,s=h*Math.tan(P),q=pads(),vh=map.getCanvas().clientHeight,ds=(d+h/Math.cos(P))*(ph()?1.25:1),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(C[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:ll([p[0]+Math.sin(b)*s,p[1]-Math.cos(b)*s]),zoom:z,pitch:pt,bearing:br,duration:t===undefined?1500:t,padding:q})}
function canh(i,t){var v=CN[i];xem(v[1],v[2],v[3],v[4],v[5]*(i?1:ph()?1.95:sec.clientWidth>1300?1.05:1.15),t)}
function T(){return D.t[TH[c.t][0]]}
function co(){return !bve()}
function hop(u){return co()&&(!c.pn||u[1]===c.pn)&&(!c.h||u[3]==c.h)}
function la(u){return u[0]===c.u}
function sang(){if(!api)return;var u=on&&c.t?T().u.filter(la)[0]:null;if(!u||!co()){api.chon(null);return}var y=api.H.Y;api.chon(u[5],y[c.f]+.1,y[c.f+1]-.1)}
function bayCan(){var u=T().u.filter(la)[0];if(!u||!co())return;var p=[0,0];u[5].forEach(function(q){p[0]+=q[0]/u[5].length;p[1]+=q[1]/u[5].length});var y=api.H.Y,h=(y[c.f]+y[c.f+1])/2,b=u[3]+180+16;xem(p,h,((b+180)%360+360)%360-180,60,ph()?95:80)}
function bayThap(t){var h=TH[t];xem(h[2],h[4]*.5,h[3],64,(ph()?2.7:2.1)*h[4])}
function opt(v,s,l){return'<option value="'+v+'"'+(String(v)===String(s)?' selected':'')+'>'+l+'</option>'}
function mid(q){var x=q.map(function(p){return p[0]}),y=q.map(function(p){return p[1]});return[(Math.min.apply(0,x)+Math.max.apply(0,x))/2,(Math.min.apply(0,y)+Math.max.apply(0,y))/2]}
function ve(){if(!pan){pan=E('section','gio');pan.setAttribute('aria-label','Dự án The Gió Riverside');sec.appendChild(pan);pan.addEventListener('click',bam);pan.addEventListener('change',doi);pan.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('g[data-u]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();chon(g.getAttribute('data-u'))}})}
pan.hidden=!on;sec.classList.toggle('gioo',on);if(!on)return;var y=pan.querySelector('.gio-b'),sy=y?y.scrollTop:0,gx=(pan.querySelector('.gio-g')||{}).scrollLeft||0,mx=pan.getAttribute('data-t')==c.t&&(pan.querySelector('.gio-m')||{}).scrollLeft||0,s='<div class="gio-h"><div><b>The Gió Riverside</b><span>'+(D?'Đường ĐT 743A, P. Đông Hòa (Dĩ An)':'Đang tải mô hình')+'</span></div><button type="button" data-x="dong" aria-label="Đóng khung dự án">×</button></div>';
if(D)s+='<div class="gio-b"><div class="gio-s" role="group" aria-label="Chọn khối">'+['Tổng thể','Gió Nam','Gió Đông'].map(function(n,i){return'<button type="button" data-t="'+i+'" aria-pressed="'+(i===c.t)+'">'+n+'</button>'}).join('')+'</div>'+(c.t?vThap():vTong())+'</div>';
pan.innerHTML=s;y=pan.querySelector('.gio-b');if(y)y.scrollTop=sy;y=pan.querySelector('.gio-g');if(y)y.scrollLeft=gx;y=pan.querySelector('.gio-m');if(y){var ky=c.t+c.pn+c.h;if(pan.getAttribute('data-k')===ky)y.scrollLeft=mx;else{var o1=c.t&&T().u.filter(hop);y.scrollLeft=o1&&o1.length<T().u.length&&o1.length?mid(o1[0][4])[0]/T().w*y.scrollWidth-y.clientWidth/2:c.t===2?9999:0}pan.setAttribute('data-k',ky)}pan.setAttribute('data-t',c.t)}
function vTong(){var g=AN[c.g],z=D.i[g[0]];return'<div class="gio-w">'+CN.map(function(v,i){return'<button type="button" data-n="'+i+'">'+v[0]+'</button>'}).join('')+'</div><div class="gio-n"><span>'+g[1]+'</span><button type="button" data-z="'+g[0]+'|'+g[1]+'">Phóng to</button></div><button type="button" class="gio-p" data-z="'+g[0]+'|'+g[1]+'" aria-label="Phóng to '+g[1]+'"><img src="'+im(g[0])+'" width="'+z[0]+'" height="'+z[1]+'" alt="'+g[1]+'"></button><div class="gio-g" style="margin-top:8px">'+AN.map(function(a,i){return'<button type="button" data-g="'+i+'" aria-pressed="'+(i===c.g)+'"><img src="'+im(a[0]+'-n')+'" alt="" loading="lazy">'+a[1]+'</button>'}).join('')+'</div><div class="gio-c"><dl>'+TT.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div><p class="gio-q">Mặt bằng, thiết kế căn và phối cảnh do chủ đầu tư An Gia phát hành. Thông tin đối chiếu trên các trang giới thiệu dự án ngày 26/12/2026. Hình 3D dựng theo bản vẽ, lúc hoàn thiện có thể khác. Vị trí khớp ảnh vệ tinh, có thể lệch vài mét. Màu, cây và chiều cao từng tầng là gần đúng. Nhà xung quanh theo © OpenStreetMap, Overture Maps.</p>'}
function vThap(){var t=T(),n=TH[c.t][1],q=tgs(),i=q.indexOf(c.f),dai=t.w>1500,z=t.w/(dai?980:392),bv=bve(),s='<div class="gio-f"><div class="gio-t"><button type="button" data-x="xuong" aria-label="Xuống một tầng"'+(i?'':' disabled')+'>−</button><select data-s="f" aria-label="Tầng">'+q.map(function(f){return opt(f,c.f,'Tầng '+f)}).join('')+'</select><button type="button" data-x="len" aria-label="Lên một tầng"'+(i<q.length-1?'':' disabled')+'>+</button></div>';
if(bv){var w=D.i[bv],a='Tháp '+n+', tầng '+c.f;return s+'</div><div class="gio-n"><span>'+a+'</span><button type="button" data-z="'+bv+'|'+a+'">Phóng to</button></div><button type="button" class="gio-p gio-pl" data-z="'+bv+'|'+a+'" aria-label="Phóng to '+a+'"><img src="'+im(bv)+'" width="'+w[0]+'" height="'+w[1]+'" alt="Mặt bằng '+a+'"></button><p class="gio-q">'+GC[c.f]+' Chạm vào bản vẽ để phóng to.</p>'}
var ok=t.u.filter(hop),su=t.u.filter(la)[0],k='tang-'+TH[c.t][0],y0=0,y1=t.h;if(ok.length&&ok.length<t.u.length){var yy=[];ok.forEach(function(u){u[4].forEach(function(p){yy.push(p[1])})});y0=Math.max(0,Math.min.apply(0,yy)-120);y1=Math.min(t.h,Math.max.apply(0,yy)+60)}
s+='<select data-s="pn" aria-label="Loại căn">'+opt('',c.pn,'Loại căn')+LP.map(function(p){return opt(p,c.pn,K[p][0])}).join('')+'</select><select data-s="h" aria-label="Hướng">'+opt('',c.h,'Hướng')+[270,315,45,90,135,225].filter(function(h){return t.u.some(function(u){return u[3]===h})}).map(function(h){return opt(h,c.h,H[h])}).join('')+'</select></div><div class="gio-n"><span>'+(ok.length===t.u.length?ok.length+' căn ở tầng '+c.f:ok.length?ok.length+' căn phù hợp':'Không có căn phù hợp')+'</span>'+(c.pn||c.h?'<button type="button" data-x="boloc">Bỏ lọc</button>':'<button type="button" data-z="'+k+'|Tháp '+n+', tầng 5 đến 39'+'">Phóng to</button>')+'</div>';
s+='<div class="gio-m'+(dai?' dai':'')+'"><svg viewBox="0 '+y0+' '+t.w+' '+(y1-y0)+'" role="group" aria-label="Mặt bằng tháp '+n+'"><image href="'+im(k)+'" width="'+t.w+'" height="'+t.h+'"/>'+t.u.slice().sort(function(a,b){return(a===su)-(b===su)}).map(function(u){var m=mid(u[4]),y=hop(u),o=u===su;return'<g data-u="'+u[0]+'" tabindex="0" role="button" aria-label="Căn '+u[0]+', '+K[u[1]][0]+'"><path d="M'+u[4].join('L')+'Z" fill="'+(o?'#D6332A':'#fff')+'" fill-opacity="'+(o?.14:y?.001:.8)+'" stroke="'+(o?'#D6332A':'none')+'" stroke-width="'+z*3+'"/><circle cx="'+m[0]+'" cy="'+m[1]+'" r="'+z*13+'" fill="'+(o?'#D6332A':y?'#111':'#B9BCC2')+'"/><text x="'+m[0]+'" y="'+(m[1]+z*5)+'" text-anchor="middle" font-size="'+z*14+'" font-weight="700" fill="#fff" font-family="Inter,sans-serif">'+u[0]+'</text></g>'}).join('')+'</svg></div>';
if(su){var kx=K[su[1]],mk0='mau-'+su[1]+su[2],mz=D.i[mk0],l='Căn '+su[0]+', tháp '+n;s+='<div class="gio-c" data-card="1"><h4>Tháp '+n+', tầng '+c.f+', căn '+su[0]+'</h4><button type="button" class="gio-z" data-z="'+mk0+'|'+l+'" aria-label="Phóng to thiết kế '+l+'"><span>Phía này nhìn ra hướng '+H[su[3]]+'</span><img src="'+im(mk0)+'" width="'+mz[0]+'" height="'+mz[1]+'" alt="Thiết kế '+l+'"></button><p>Thiết kế mẫu của loại căn này. Chạm để phóng to.</p><dl><dt>Phòng</dt><dd>'+kx[0]+'</dd><dt>Nhà vệ sinh</dt><dd>'+kx[1]+'</dd><dt>Tim tường</dt><dd>'+dt(su,0)+'</dd><dt>Thông thủy</dt><dd>'+dt(su,1)+'</dd><dt>Hướng</dt><dd>'+H[su[3]]+'</dd></dl></div>'}
s+='<div class="gio-l">'+ok.map(function(u){return'<button type="button" data-u="'+u[0]+'" aria-pressed="'+(u===su)+'"><b>Căn '+u[0]+'</b><span>'+K[u[1]][0]+'<br>'+dt(u,0)+'</span><span>'+H[u[3]]+'</span></button>'}).join('')+'</div>';
return s+'<p class="gio-q">Mặt bằng ghép từ thiết kế từng loại căn do An Gia phát hành, đặt theo bản vẽ tầng 5 đến 39. Danh sách ghi diện tích tim tường. Hướng tính theo vị trí tòa nhà trên bản đồ. Chưa có giá và tình trạng bán của từng căn.</p>'}
function chon(u){c.u=c.u===u?'':u;ve();sang();if(c.u){bayCan();var mm=pan.querySelector('.gio-m.dai'),uu=T().u.filter(la)[0];if(mm)mm.scrollLeft=mid(uu[4])[0]/T().w*mm.scrollWidth-mm.clientWidth/2;var k=pan.querySelector('[data-card]'),b=pan.querySelector('.gio-b');if(k)b.scrollTo({top:k.offsetTop-b.offsetTop-8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function cho(){if(c.t&&!T().u.some(function(u){return u[3]==c.h}))c.h=''}
function tang(f){c.f=f;var u=c.t&&T().u.filter(la)[0];if(u&&!co())c.u='';ve();sang();if(c.u)bayCan();else if(f===20||f===40){var h=TH[c.t];xem(h[2],f===20?60:140,h[3],f===20?62:50,f===20?ph()?300:250:ph()?170:130)}else if(f<5){var q=TH[c.t];xem(q[2],10,q[3],60,ph()?230:180)}}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-t],[data-u],[data-g],[data-n],[data-z]');if(!b)return;var x=b.getAttribute('data-x'),v;if(x==='dong'){tat();map.easeTo({padding:pads(),duration:400});return}
if(x==='xuong')tang(Math.max(1,c.f-1));else if(x==='len')tang(Math.min(40,c.f+1));else if(x==='boloc'){c.pn=c.h='';ve()}
else if((v=b.getAttribute('data-t'))!==null){if(+v===c.t)return;c.t=+v;c.u='';cho();ve();pan.querySelector('.gio-b').scrollTop=0;sang();if(c.t)bayThap(c.t);else canh(0)}
else if((v=b.getAttribute('data-u'))!==null)chon(v);else if((v=b.getAttribute('data-g'))!==null){c.g=+v;ve()}else if((v=b.getAttribute('data-n'))!==null)canh(+v);else if((v=b.getAttribute('data-z'))!==null)to(v.split('|'))}
function doi(e){var s=e.target.getAttribute('data-s');if(!s)return;if(s==='f'){tang(+e.target.value);return}c[s]=e.target.value;var u=T().u.filter(la)[0];if(u&&!hop(u)){c.u='';sang()}ve()}
/* xem anh lon: khung chung window.__xemanh, vuot qua lai het anh cua du an */
function dsa(){var l=AN.slice();TH.slice(1).forEach(function(h){[1,2,4].forEach(function(f){l.push(['f'+f+'-'+h[0],'Tháp '+h[1]+', tầng '+f])});l.push(['tang-'+h[0],'Tháp '+h[1]+', tầng 5 đến 39'])});return l.concat(LP.map(function(p){return['mau-'+p,(p==='S'?'Studio':'Căn '+K[p][0])+', '+K[p][2]+' m²',1]}))}
function to(a){var l=dsa(),g=function(k){return k.replace(/l$/,'')},i=-1;l.forEach(function(x,j){if(x[0]===a[0])i=j});if(i<0&&/^mau-/.test(a[0]))l.forEach(function(x,j){if(/^mau-/.test(x[0])&&x[2]&&g(x[0])===g(a[0]))i=j});if(i<0){l.unshift(a);i=0}else if(l[i][2])l[i]=[a[0],a[1]];window.__xemanh(l.map(function(x){return{s:im(x[0]),t:im(x[0]+'-n'),n:x[1],w:D.i[x[0]][0],h:D.i[x[0]][1]}}),i,{ten:'The Gió Riverside'})}
/* nhan hai thap */
var NT=[1,2].map(function(i){return['Tháp '+TH[i][1],TH[i][2],TH[i][4]+7,i]});
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on||!api)return;mk=NT.map(function(l){var e=E('button','d3l');e.type='button';e.appendChild(E('span','',l[0]));e.setAttribute('aria-label','Xem '+l[0]);e.onclick=function(x){x.stopPropagation();c.t=l[3];c.u='';cho();ve();pan.querySelector('.gio-b').scrollTop=0;sang();bayThap(l[3])};return{e:e,l:l,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l[1])).addTo(map)}});dat2()}
function dat2(){var z=map.getZoom(),P=map.getPitch()*Math.PI/180,k=512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180)),cao=.5*map.getCanvas().clientHeight/Math.tan(.3217);mk.forEach(function(m){var h=m.l[2]*k,xa=cao-h*Math.cos(P);m.m.setOffset([0,xa>cao*.15?-h*Math.sin(P)*cao/xa-2:-9999]);m.e.style.visibility=z<16||c.u||(c.t&&c.t!==m.l[3])?'hidden':'';m.e.classList.toggle('on',c.t===m.l[3])})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat2()})});
/* ban do goc chi phong toi 18: xem can ho can gan hon */
var mz=0;function gan(){if(map.getMaxZoom()<20){if(!mz)mz=map.getMaxZoom();map.setMaxZoom(20)}}
function bat(){gan();setTimeout(function(){if(on)gan()},60);if(on&&D&&map.getLayer('dnpgio')){c.t=0;c.u='';ve();sang();canh(0);return}on=true;c.t=0;c.u='';var n=++seq;ve();pan.classList.toggle('ld',!D);var m=map.getCenter(),xa=Math.hypot(m.lng-C[0],m.lat-C[1])>.03;canh(0,xa?0:1500);
load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.add();ve();sang();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.gio-h span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
/* dong khung van giu mo hinh de xem; tat 3D hoac sang du an xa moi go */
function tat(){if(!on)return;on=false;seq++;c.u='';sang();ve();nhan()}
function go(){if(api){api.remove();if(A.nho())api=job=null}map.triggerRepaint();tra()}
/* du an khac cung can phong toi 20: dang xem du an do thi de nguyen */
function tra(){if(mz&&!on&&!(A.on()&&/^(hoe|gio)$/.test(A.cur()))){map.setMaxZoom(mz);mz=0}}
var pending=false,retryAt=0,lastCheck=0;
function xaGio(){var m=map.getCenter();return Math.hypot((m.lng-C[0])*109300,(m.lat-C[1])*110575)}
function ganGio(){return map.getZoom()>=13&&xaGio()<A.xa(3000,1300)}
function dongbo(){
 if(!A.on()){tra();return}
 if(on&&A.cur()!=='gio')tat();
 if(on){gan();return}
 tra();
 if(map.getLayer('dnpgio')){if(map.getZoom()<12.5||xaGio()>A.xa(4200,1700))go();return}
 if(pending||Date.now()<retryAt||!ganGio())return;
 pending=true;
 load().then(function(a){
  pending=false;
  if(A.on()&&!on&&ganGio()&&!map.getLayer('dnpgio')){a.dark(A.dark());a.add();map.triggerRepaint()}
 }).catch(function(){pending=false;retryAt=Date.now()+5000});
}
A.hook.push(function(o){if(!o){tat();go();return}
 if(api)api.dark(A.dark());dongbo()
});
sec.addEventListener('d3muc',function(e){if(!e.detail||e.detail.i!=='gio'){tat();dongbo()}});
map.on('move',function(){if(!on&&A.on()&&!pending&&Date.now()-lastCheck>180){lastCheck=Date.now();if(!map.getLayer('dnpgio'))dongbo()}});
map.on('moveend',dongbo);
map.on('style.load',dongbo);
A.add({i:'gio',n:'The Gió Riverside',s:'2 tháp 40 tầng, đường ĐT 743A, Dĩ An',kv:'Dĩ An · Đông Hòa',c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180),(F0[1]-C[1])*110575],h:152,tep:['gio-'+V+'t.bin','lop-gio-'+V+'.js'],go:bat});
if(new URLSearchParams(location.search).get('3d')==='gio'){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go('gio')},700)},200)}
})();

(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||sec.__mc)return;sec.__mc=1;
var LA=/^\/(nha-pho|cho-thue)\/./,SK='koh_bdg_lop';
function dat(p,c){return {k:p.u,c:1,t:p.n,s:(p.s==='b'?'Đã bán'+(p.y?' năm '+p.y:''):'Đang bán')+(p.v>0?' · '+String(p.v).replace('.',',')+' triệu / m² đất':''),ll:c,h:'',at:Date.now()}}
window.__bdgMoCan=function(u,o){if(!LA.test(u||''))return false;if(document.querySelector('.pkv'))return true;try{if(o&&o.p)o=dat({u:u,n:o.n,s:'c'},o.p);if(o&&window.__bdgXem&&window.__bdgXem.them)window.__bdgXem.them(o)}catch(x){}if(window.__bdgPhanMo&&window.__bdgPhanMo(u,o&&o.t))return true;var a=document.createElement('a');a.href=u;a.style.display='none';sec.appendChild(a);a.click();setTimeout(function(){a.remove()},1000);return true};
function trung(e){var N=window.__bdgN3,l=N&&N.trung&&N.trung(e.point.x,e.point.y,e.lngLat);if(l)return {u:l.u,o:dat({u:l.u,n:l.n,s:'c'},l.p)};
if(sec.classList.contains('d3')&&map.getPitch()>20)return null;
var L=['p-sale','p-sold','re-pt'].filter(function(i){return map.getLayer(i)}),f=L.length?map.queryRenderedFeatures(e.point,{layers:L})[0]:null;return f&&f.properties.u?{u:f.properties.u,o:dat(f.properties,f.geometry.coordinates.slice(0,2))}:null}
var fi=map.fire;map.fire=function(e){try{if(e&&e.type==='click'&&e.point&&e.originalEvent&&!document.querySelector('#bdgch .kgo[aria-pressed=true]')){/* may tu cham lai (link chia se): trung can 3D thi khong mo hop nua */if(!e.originalEvent.isTrusted){var N=window.__bdgN3;if(N&&N.trung&&N.trung(e.point.x,e.point.y,e.lngLat))return map;return fi.apply(map,arguments)}var t=trung(e);if(t){/* dien thoai: khung danh sach dang mo thi dong lai, nhu khi cham ban do */if(sec.clientWidth<701){var k=sec.querySelector('.bdg-dk [data-d][aria-selected=true]');if(k)k.click()}if(window.__bdgMoCan(t.u,t.o))return map}else if(window.__bdgPhanDong&&window.__bdgPhanDong())return map}}catch(x){}return fi.apply(map,arguments)};
/* dien thoai quay lai: bat lai lop can dang bat luc roi di */
var S={sale:'#bdgly [data-k=sale]',sold:'#bdgly [data-k=sold]',re:'.bdg-ron button'};
function bat(k){var b=sec.querySelector(S[k])||document.querySelector(S[k]);return b?(b.getAttribute('aria-pressed')||b.getAttribute('aria-checked'))==='true':null}
window.addEventListener('pagehide',function(){try{sessionStorage.setItem(SK,JSON.stringify({t:Date.now(),l:Object.keys(S).filter(bat)}))}catch(x){}});
window.addEventListener('pageshow',function(e){if(e.persisted)try{sessionStorage.removeItem(SK)}catch(x){}});
var s=null,nv=(performance.getEntriesByType('navigation')[0]||{}).type;try{s=JSON.parse(sessionStorage.getItem(SK)||'null');sessionStorage.removeItem(SK)}catch(x){}
if(s&&nv==='back_forward'&&Date.now()-s.t<18e5&&s.l.length){var n=0,iv=setInterval(function(){if(n++>100){clearInterval(iv);return}if(bat('sale')===null||!map.getLayer('p-sale'))return;clearInterval(iv);['re','sale','sold'].forEach(function(k){if(s.l.indexOf(k)>=0&&bat(k)===false)(sec.querySelector(S[k])||document.querySelector(S[k])).click()})},200)}
var st=document.createElement('style');st.textContent='@media(max-width:700px){#bdg .maplibregl-popup:not(.ppx) .maplibregl-popup-content:has(a[data-peek^="/nha-pho/"])::after{content:"Chạm để xem căn nhà"}}';document.head.appendChild(st);
})();


(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg'),A=window.__bdg3d;if(!map||!sec||!A||!A.add||sec.__bst)return;sec.__bst=1;
var B='./assets/3d/',V='1',C=[106.8092,10.8765],F0=[106.7925,10.8935],api=null,D=null,job=null,on=false,seq=0,pan=null,mk=[];
var H={45:'Đông Bắc',135:'Đông Nam',225:'Tây Nam',315:'Tây Bắc'};
/* loai can: ten, nha ve sinh, anh thiet ke mau, dung loai can nay hay chi la loai gan nhat */
var DA={
bst:{n:'Bcons Suối Tiên',p:'S',dc:'45 đường Tân Lập, P. Đông Hòa (Dĩ An)',s:'2 khối 20 tầng, đường Tân Lập, Dĩ An',t:[-40,31],h:78,cao:20,dau:3,cuoi:20,
K:{'1':['1 phòng ngủ','1 WC','1',1],'2':['2 phòng ngủ','2 WC','2',1],'3':['2 phòng ngủ, 55 m²','2 WC','2',0],'4':['2 phòng ngủ, căn góc','2 WC','4',1],'5':['2 phòng ngủ, 58 m²','2 WC','2',0]},
TH:[0,['SA','Khối A',[-19,52],20,68],['SB','Khối B',[-61,9],20,68]],
AN:[['hai','Ảnh chụp thật: Bcons Suối Tiên bên trái'],['s-pc','Phối cảnh nhìn từ trên cao'],['s-dem','Phối cảnh ban đêm'],['s-ho','Phối cảnh hồ bơi tầng 1'],['s-de','Khối đế và lối vườn'],['f1-S','Mặt bằng tầng 1'],['f2-S','Mặt bằng tầng 2']],
TT:[['Vị trí','45 đường Tân Lập, P. Đông Hòa, Dĩ An'],['Chủ đầu tư','Bcons'],['Quy mô','2 khối A, B cao 20 tầng'],['Tầng hầm','2 hầm'],['Khu đất','5.875 m²'],['Mật độ xây dựng','35%'],['Căn hộ','khoảng 653 căn'],['Cửa hàng tầng 1','11 căn'],['Mỗi tầng, mỗi khối','17 căn, 3 thang máy, 2 thang bộ'],['Tiện ích tầng 1','hồ bơi, nhà trẻ, phòng sinh hoạt chung'],['Bàn giao','năm 2020'],['Pháp lý','đã có sổ hồng']],
CN:[['Toàn dự án',[-40,28],24,-74,62,190],['Hồ bơi',[-24,30],3,-150,58,62],['Mặt đường Tân Lập',[14,72],20,-46,64,100],['Vườn khối B',[-72,24],3,40,40,95]],
GC:{1:['Tầng 1 có cửa hàng, nhà trẻ, phòng sinh hoạt chung và hồ bơi.','f1-S'],2:['Tầng 2 có căn hộ và phòng sinh hoạt cộng đồng ở giữa hai khối.','f2-S']},
NG:'Mặt bằng và phối cảnh do Bcons phát hành. Thông tin đối chiếu trên các trang giới thiệu dự án ngày 26/12/2026; số căn có nơi ghi 655.',NT:'theo bản vẽ tầng 3 đến 20'},
bmd:{n:'Bcons Miền Đông',p:'M',dc:'69 đường Tân Lập, P. Đông Hòa (Dĩ An)',s:'2 khối 25 tầng, đường Tân Lập, Dĩ An',t:[36,-47],h:98,cao:25,dau:3,cuoi:25,
K:{'1':['1 phòng ngủ','1 WC','1',1],'2':['2 phòng ngủ','2 WC','2',1],'3':['2 phòng ngủ, 51 m²','2 WC','2',0],'6':['3 phòng ngủ','2 WC','6',1]},
TH:[0,['MA','Khối A',[56,-37],-140,84],['MB','Khối B',[19,-62],-140,84]],
AN:[['m-tren','Ảnh chụp thật từ trên cao'],['m-ho2','Ảnh chụp thật: hồ bơi và hai khối'],['hai','Ảnh chụp thật: Bcons Miền Đông bên phải'],['m-xa','Ảnh chụp thật nhìn từ xa'],['m-ho','Hồ bơi tầng trệt'],['m-pc','Phối cảnh tổng thể'],['m-ti','Phối cảnh hồ bơi'],['m1a','Căn 1 phòng ngủ: phòng khách'],['m1b','Căn 1 phòng ngủ: phòng ngủ'],['m2a','Căn 2 phòng ngủ: phòng khách, bếp'],['m2b','Căn 2 phòng ngủ: phòng ngủ'],['m3a','Căn 3 phòng ngủ: phòng khách'],['m3b','Căn 3 phòng ngủ: phòng ngủ']],
TT:[['Vị trí','69 đường Tân Lập, P. Đông Hòa, Dĩ An'],['Chủ đầu tư','Bcons'],['Quy mô','2 khối A, B cao 25 tầng'],['Tầng hầm','2 hầm'],['Khu đất','6.438 m²'],['Mật độ xây dựng','khoảng 35,5%'],['Căn hộ','768 căn'],['Mỗi tầng, mỗi khối','16 căn, 4 thang máy, 2 thang bộ'],['Tiện ích','hồ bơi tầng trệt, cửa hàng khối đế'],['Cất nóc','18/06/2020'],['Bàn giao','quý 1/2021'],['Pháp lý','đã có sổ hồng']],
CN:[['Toàn dự án',[36,-47],34,-142,62,200],['Hồ bơi',[45,-60],4,-150,60,78],['Mặt đường Tân Lập',[72,-15],36,-52,66,120],['Mái nhà và bảng hiệu',[36,-47],80,-100,52,85]],
GC:{1:['Tầng 1 có sảnh, cửa hàng và hồ bơi ngoài trời. Chưa có mặt bằng tầng này được công bố.'],2:['Tầng 2 thuộc khối đế. Chưa có mặt bằng tầng này được công bố.']},
NG:'Mặt bằng, thiết kế căn và phối cảnh do Bcons phát hành. Thông tin đối chiếu trên các trang giới thiệu dự án ngày 26/12/2026; diện tích đất có nơi ghi 8.853 m².',NT:'theo bản vẽ tầng 3 đến 25, các tầng từ 10 trở xuống lệch 0,3 đến 0,7 m²'}},
ma='bst',P=DA.bst,K,TH,AN,TT,CN,GC,LP;
function nap(i){ma=i;P=DA[i];K=P.K;TH=P.TH;AN=P.AN;TT=P.TT;CN=P.CN;GC=P.GC;LP=Object.keys(K)}nap('bst');
var c={t:0,f:12,u:'',pn:'',h:'',g:0};
function E(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e}
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function get(u,b){return fetch(B+u).then(function(r){if(!r.ok)throw 0;return b?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():r.json()})}
function load(){return job||(job=Promise.all([get('bst-'+V+'t.bin',1),get('bst-'+V+'.json'),window.dnpBst?1:js(B+'lop-bst-'+V+'.js')]).then(function(a){D=a[1];api=window.dnpBst(map,a[0],{dark:A.dark(),shadow:2048});return api}).catch(function(e){job=null;throw e}))}
function ph(){return sec.clientWidth<701}
function so(n){return String(n).replace('.',',')}
function dt(u,i){return u[2+i]+' m²'}
/* tang 1, 2 la khoi de: xem ban ve neu co cong bo */
function bve(){return c.f<P.dau?c.f:0}
function tgs(){for(var a=[],i=1;i<=P.cao;i++)a.push(i);return a}
function im(n){return B+'bst-'+n+'-'+D.v+'.webp'}
function ll(p){return[C[0]+p[0]/(111319.49*Math.cos(C[1]*Math.PI/180)),C[1]-p[1]/110575]}
function pads(){var o=pan&&!pan.hidden;return ph()?{top:44,bottom:o?Math.round(sec.clientHeight*.52)+30:90,left:0,right:0}:{top:70,bottom:40,left:sec.classList.contains('d3f')?0:236,right:o?(sec.clientWidth<1101?380:440):0}}
/* nhin thang vao mot diem o cao do h: tam ban do la noi tia nhin cham dat phia sau */
function xem(p,h,br,pt,d,t){var P=pt*Math.PI/180,b=br*Math.PI/180,s=h*Math.tan(P),q=pads(),vh=map.getCanvas().clientHeight,ds=(d+h/Math.cos(P))*(ph()?1.25:1),z=Math.log(.5*vh/Math.tan(.3217)*40075016*Math.cos(C[1]*Math.PI/180)/(512*ds))/Math.LN2;map.easeTo({center:ll([p[0]+Math.sin(b)*s,p[1]-Math.cos(b)*s]),zoom:z,pitch:pt,bearing:br,duration:t===undefined?1500:t,padding:q})}
function canh(i,t){var v=CN[i];c.v=i;if(api)api.an(ma==='bst'&&(c.t>0||i===3));xem(v[1],v[2],v[3],v[4],v[5]*(i?1:ph()?1.95:sec.clientWidth>1300?1.05:1.15),t)}
function T(){return D.t[TH[c.t][0]]}
function co(){return !bve()}
function hop(u){return co()&&(!c.pn||u[1]===c.pn)&&(!c.h||u[4]==c.h)}
function la(u){return u[0]===c.u}
function sang(){if(!api)return;api.an(on&&ma==='bst'&&(c.t>0||c.v===3));var u=on&&c.t?T().u.filter(la)[0]:null;if(!u||!co()){api.chon(null);return}var y=api.H.Y[P.p];api.chon(u[6],y[c.f]+.1,y[c.f+1]-.1)}
function bayCan(){var u=T().u.filter(la)[0];if(!u||!co())return;var p=[0,0];u[6].forEach(function(q){p[0]+=q[0]/u[6].length;p[1]+=q[1]/u[6].length});var y=api.H.Y[P.p],h=(y[c.f]+y[c.f+1])/2,b=u[4]+180+16;xem(p,h,((b+180)%360+360)%360-180,60,ph()?95:80)}
function bayThap(t){var h=TH[t];xem(h[2],h[4]*.5,h[3],64,(ph()?2.7:2.1)*h[4])}
function opt(v,s,l){return'<option value="'+v+'"'+(String(v)===String(s)?' selected':'')+'>'+l+'</option>'}
function mid(q){var x=q.map(function(p){return p[0]}),y=q.map(function(p){return p[1]});return[(Math.min.apply(0,x)+Math.max.apply(0,x))/2,(Math.min.apply(0,y)+Math.max.apply(0,y))/2]}
function ve(){if(!pan){pan=E('section','bst');pan.setAttribute('aria-label','Dự án '+P.n);sec.appendChild(pan);pan.addEventListener('click',bam);pan.addEventListener('change',doi);pan.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('g[data-u]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();chon(g.getAttribute('data-u'))}})}
pan.setAttribute('aria-label','Dự án '+P.n);pan.hidden=!on;sec.classList.toggle('bsto',on);if(!on)return;var y=pan.querySelector('.bst-b'),sy=y?y.scrollTop:0,gx=(pan.querySelector('.bst-g')||{}).scrollLeft||0,mx=pan.getAttribute('data-t')==c.t&&(pan.querySelector('.bst-m')||{}).scrollLeft||0,s='<div class="bst-h"><div><b>'+P.n+'</b><span>'+(D?P.dc:'Đang tải mô hình')+'</span></div><button type="button" data-x="dong" aria-label="Đóng khung dự án">×</button></div>';
if(D)s+='<div class="bst-b"><div class="bst-s" role="group" aria-label="Chọn khối">'+['Tổng thể','Khối A','Khối B'].map(function(n,i){return'<button type="button" data-t="'+i+'" aria-pressed="'+(i===c.t)+'">'+n+'</button>'}).join('')+'</div>'+(c.t?vThap():vTong())+'</div>';
pan.innerHTML=s;y=pan.querySelector('.bst-b');if(y)y.scrollTop=sy;y=pan.querySelector('.bst-g');if(y)y.scrollLeft=gx;y=pan.querySelector('.bst-m');if(y){var ky=ma+c.t+c.pn+c.h;if(pan.getAttribute('data-k')===ky)y.scrollLeft=mx;else{var o1=c.t&&T().u.filter(hop);y.scrollLeft=o1&&o1.length<T().u.length&&o1.length?mid(o1[0][5])[0]/T().w*y.scrollWidth-y.clientWidth/2:0}pan.setAttribute('data-k',ky)}pan.setAttribute('data-t',c.t)}
function vTong(){var g=AN[c.g],z=D.i[g[0]];return'<div class="bst-w">'+CN.map(function(v,i){return'<button type="button" data-n="'+i+'">'+v[0]+'</button>'}).join('')+'</div><div class="bst-n"><span>'+g[1]+'</span><button type="button" data-z="'+g[0]+'|'+g[1]+'">Phóng to</button></div><button type="button" class="bst-p" data-z="'+g[0]+'|'+g[1]+'" aria-label="Phóng to '+g[1]+'"><img src="'+im(g[0])+'" width="'+z[0]+'" height="'+z[1]+'" alt="'+g[1]+'"></button><div class="bst-g" style="margin-top:8px">'+AN.map(function(a,i){return'<button type="button" data-g="'+i+'" aria-pressed="'+(i===c.g)+'"><img src="'+im(a[0]+'-n')+'" alt="" loading="lazy">'+a[1]+'</button>'}).join('')+'</div><div class="bst-c"><dl>'+TT.map(function(r){return'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div><p class="bst-q">'+P.NG+' Hình 3D dựng theo bản vẽ mặt bằng và ảnh chụp thật. Vị trí khớp ảnh vệ tinh, có thể lệch vài mét. Chiều cao từng tầng, màu, cây và phần sân là gần đúng. '+(ma==='bst'?'Tòa The East Gate bên cạnh tạm ẩn khi xem từng khối. ':'')+'Nhà xung quanh theo © OpenStreetMap, Overture Maps.</p>'}
function vThap(){var t=T(),n=TH[c.t][1],q=tgs(),i=q.indexOf(c.f),dai=false,z=t.w/(dai?980:392),bv=bve(),s='<div class="bst-f"><div class="bst-t"><button type="button" data-x="xuong" aria-label="Xuống một tầng"'+(i?'':' disabled')+'>−</button><select data-s="f" aria-label="Tầng">'+q.map(function(f){return opt(f,c.f,'Tầng '+f)}).join('')+'</select><button type="button" data-x="len" aria-label="Lên một tầng"'+(i<q.length-1?'':' disabled')+'>+</button></div>';
if(bv){var q2=GC[bv],w=q2[1]&&D.i[q2[1]],a=P.n+', tầng '+c.f;return s+'</div>'+(w?'<div class="bst-n"><span>Mặt bằng tầng '+c.f+'</span><button type="button" data-z="'+q2[1]+'|'+a+'">Phóng to</button></div><button type="button" class="bst-p bst-pl" data-z="'+q2[1]+'|'+a+'" aria-label="Phóng to '+a+'"><img src="'+im(q2[1])+'" width="'+w[0]+'" height="'+w[1]+'" alt="Mặt bằng '+a+'"></button>':'')+'<p class="bst-q">'+q2[0]+(w?' Chạm vào bản vẽ để phóng to.':'')+' Chọn tầng '+P.dau+' trở lên để xem từng căn.</p>'}
var ok=t.u.filter(hop),su=t.u.filter(la)[0],k='tang-'+TH[c.t][0],y0=0,y1=t.h;if(ok.length&&ok.length<t.u.length){var yy=[];ok.forEach(function(u){u[5].forEach(function(p){yy.push(p[1])})});y0=Math.max(0,Math.min.apply(0,yy)-120);y1=Math.min(t.h,Math.max.apply(0,yy)+60)}
s+='<select data-s="pn" aria-label="Loại căn">'+opt('',c.pn,'Loại căn')+LP.map(function(p){return opt(p,c.pn,K[p][0])}).join('')+'</select><select data-s="h" aria-label="Hướng">'+opt('',c.h,'Hướng')+[315,45,135,225].filter(function(h){return t.u.some(function(u){return u[4]===h})}).map(function(h){return opt(h,c.h,H[h])}).join('')+'</select></div><div class="bst-n"><span>'+(ok.length===t.u.length?ok.length+' căn ở tầng '+c.f:ok.length?ok.length+' căn phù hợp':'Không có căn phù hợp')+'</span>'+(c.pn||c.h?'<button type="button" data-x="boloc">Bỏ lọc</button>':'<button type="button" data-z="'+k+'|'+n+', tầng '+P.dau+' đến '+P.cuoi+'">Phóng to</button>')+'</div>';
s+='<div class="bst-m'+(dai?' dai':'')+'"><svg viewBox="0 '+y0+' '+t.w+' '+(y1-y0)+'" role="group" aria-label="Mặt bằng '+n+'"><image href="'+im(k)+'" width="'+t.w+'" height="'+t.h+'"/>'+t.u.slice().sort(function(a,b){return(a===su)-(b===su)}).map(function(u){var m=mid(u[5]),y=hop(u),o=u===su;return'<g data-u="'+u[0]+'" tabindex="0" role="button" aria-label="Căn '+u[0]+', '+K[u[1]][0]+'"><path d="M'+u[5].join('L')+'Z" fill="'+(o?'#D6332A':'#fff')+'" fill-opacity="'+(o?.14:y?.001:.8)+'" stroke="'+(o?'#D6332A':'none')+'" stroke-width="'+z*3+'"/><circle cx="'+m[0]+'" cy="'+m[1]+'" r="'+z*13+'" fill="'+(o?'#D6332A':y?'#111':'#B9BCC2')+'"/><text x="'+m[0]+'" y="'+(m[1]+z*5)+'" text-anchor="middle" font-size="'+z*14+'" font-weight="700" fill="#fff" font-family="Inter,sans-serif">'+u[0]+'</text></g>'}).join('')+'</svg></div>';
if(su){var kx=K[su[1]],mk0='mau-'+P.p+kx[2],mz=D.i[mk0],l='Căn '+su[0]+', '+n;s+='<div class="bst-c" data-card="1"><h4>'+n+', tầng '+c.f+', căn '+su[0]+'</h4><button type="button" class="bst-z" data-z="'+mk0+'|'+l+'" aria-label="Phóng to thiết kế '+l+'"><img src="'+im(mk0)+'" width="'+mz[0]+'" height="'+mz[1]+'" alt="Thiết kế '+l+'"></button><p>'+(kx[3]?'Thiết kế mẫu của loại căn này.':'Thiết kế mẫu của loại căn 2 phòng ngủ gần giống nhất. Bcons chưa công bố bản riêng.')+' Căn thật có thể đối xứng. Chạm để phóng to.</p><dl><dt>Phòng</dt><dd>'+kx[0].split(',')[0]+'</dd><dt>Nhà vệ sinh</dt><dd>'+kx[1]+'</dd><dt>Tim tường</dt><dd>'+dt(su,0)+'</dd><dt>Thông thủy</dt><dd>'+dt(su,1)+'</dd><dt>Hướng</dt><dd>'+H[su[4]]+'</dd></dl></div>'}
s+='<div class="bst-l">'+ok.map(function(u){return'<button type="button" data-u="'+u[0]+'" aria-pressed="'+(u===su)+'"><b>Căn '+u[0]+'</b><span>'+K[u[1]][0]+'<br>'+dt(u,0)+'</span><span>'+H[u[4]]+'</span></button>'}).join('')+'</div>';
return s+'<p class="bst-q">Mặt bằng và diện tích '+P.NT+'. Danh sách ghi diện tích tim tường. Hướng tính theo vị trí tòa nhà trên bản đồ. Chưa có giá và tình trạng bán của từng căn.</p>'}
function chon(u){c.u=c.u===u?'':u;ve();sang();if(c.u){bayCan();var mm=pan.querySelector('.bst-m.dai'),uu=T().u.filter(la)[0];if(mm)mm.scrollLeft=mid(uu[5])[0]/T().w*mm.scrollWidth-mm.clientWidth/2;var k=pan.querySelector('[data-card]'),b=pan.querySelector('.bst-b');if(k)b.scrollTo({top:k.offsetTop-b.offsetTop-8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function cho(){if(c.t&&!T().u.some(function(u){return u[4]==c.h}))c.h=''}
function tang(f){c.f=f;var u=c.t&&T().u.filter(la)[0];if(u&&!co())c.u='';ve();sang();if(c.u)bayCan();else if(f<P.dau){var q=TH[c.t];xem(q[2],10,q[3],60,ph()?230:170)}}
function bam(e){var b=e.target.closest&&e.target.closest('[data-x],[data-t],[data-u],[data-g],[data-n],[data-z]');if(!b)return;var x=b.getAttribute('data-x'),v;if(x==='dong'){tat();map.easeTo({padding:pads(),duration:400});return}
if(x==='xuong')tang(Math.max(1,c.f-1));else if(x==='len')tang(Math.min(P.cao,c.f+1));else if(x==='boloc'){c.pn=c.h='';ve()}
else if((v=b.getAttribute('data-t'))!==null){if(+v===c.t)return;c.t=+v;c.u='';cho();ve();pan.querySelector('.bst-b').scrollTop=0;sang();if(c.t)bayThap(c.t);else canh(0)}
else if((v=b.getAttribute('data-u'))!==null)chon(v);else if((v=b.getAttribute('data-g'))!==null){c.g=+v;ve()}else if((v=b.getAttribute('data-n'))!==null)canh(+v);else if((v=b.getAttribute('data-z'))!==null)to(v.split('|'))}
function doi(e){var s=e.target.getAttribute('data-s');if(!s)return;if(s==='f'){tang(+e.target.value);return}c[s]=e.target.value;var u=T().u.filter(la)[0];if(u&&!hop(u)){c.u='';sang()}ve()}
/* xem anh lon: khung chung window.__xemanh, vuot qua lai het anh cua du an */
function dsa(){return AN.concat(TH.slice(1).map(function(h){return['tang-'+h[0],h[1]+', tầng '+P.dau+' đến '+P.cuoi]}),LP.filter(function(p){return K[p][3]}).map(function(p){return['mau-'+P.p+K[p][2],'Thiết kế mẫu: '+K[p][0],1]}))}
function to(a){var l=dsa(),i=-1;l.forEach(function(x,j){if(x[0]===a[0])i=j});if(i<0){l.unshift(a);i=0}else if(l[i][2])l[i]=[a[0],a[1]];window.__xemanh(l.map(function(x){return{s:im(x[0]),t:im(x[0]+'-n'),n:x[1],w:D.i[x[0]][0],h:D.i[x[0]][1]}}),i,{ten:P.n})}
/* nhan hai thap */
function nhan(){mk.forEach(function(m){m.m.remove()});mk=[];if(!on||!api)return;mk=[1,2].map(function(i){return[TH[i][1],TH[i][2],TH[i][4]+5,i]}).map(function(l){var e=E('button','d3l');e.type='button';e.appendChild(E('span','',l[0]));e.setAttribute('aria-label','Xem '+l[0]);e.onclick=function(x){x.stopPropagation();c.t=l[3];c.u='';cho();ve();pan.querySelector('.bst-b').scrollTop=0;sang();bayThap(l[3])};return{e:e,l:l,m:new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat(ll(l[1])).addTo(map)}});dat2()}
function dat2(){var z=map.getZoom(),P=map.getPitch()*Math.PI/180,k=512*Math.pow(2,z)/(40075016*Math.cos(C[1]*Math.PI/180)),cao=.5*map.getCanvas().clientHeight/Math.tan(.3217);mk.forEach(function(m){var h=m.l[2]*k,xa=cao-h*Math.cos(P);m.m.setOffset([0,xa>cao*.15?-h*Math.sin(P)*cao/xa-2:-9999]);m.e.style.visibility=z<16||c.u||(c.t&&c.t!==m.l[3])?'hidden':'';m.e.classList.toggle('on',c.t===m.l[3])})}
var raf=0;map.on('move',function(){if(on&&mk.length&&!raf)raf=requestAnimationFrame(function(){raf=0;dat2()})});
/* ban do goc chi phong toi 18: xem can ho can gan hon */
var mz=0;function gan(){if(map.getMaxZoom()<20){if(!mz)mz=map.getMaxZoom();map.setMaxZoom(20)}}
function bat(o){var i=o&&o.i==='bmd'?'bmd':'bst';if(i!==ma){nap(i);c={t:0,f:12,u:'',pn:'',h:'',g:0};if(on)nhan()}gan();setTimeout(function(){if(on)gan()},60);if(on&&D&&map.getLayer('dnpbst')){c.t=0;c.u='';ve();sang();canh(0);return}on=true;c.t=0;c.u='';var n=++seq;ve();pan.classList.toggle('ld',!D);var m=map.getCenter(),xa=Math.hypot(m.lng-C[0],m.lat-C[1])>.03;canh(0,xa?0:1500);
load().then(function(a){pan.classList.remove('ld');if(!on||n!==seq)return;a.dark(A.dark());a.add();ve();sang();nhan()}).catch(function(){pan.classList.remove('ld');if(on&&n===seq)pan.querySelector('.bst-h span').textContent='Chưa tải được mô hình. Kiểm tra mạng rồi chọn lại.'})}
/* dong khung van giu mo hinh de xem; tat 3D hoac sang du an xa moi go */
function tat(){if(!on)return;on=false;seq++;c.u='';sang();ve();nhan()}
function go(){if(api){api.remove();if(A.nho())api=job=null}map.triggerRepaint();tra()}
/* du an khac cung can phong toi 20: dang xem du an do thi de nguyen */
function tra(){if(mz&&!on&&!(A.on()&&/^(hoe|gio|bst|bmd)$/.test(A.cur()))){map.setMaxZoom(mz);mz=0}}
var pending=false,retryAt=0,lastCheck=0;
function xaBst(){var m=map.getCenter();return Math.hypot((m.lng-C[0])*109300,(m.lat-C[1])*110575)}
function ganBst(){return map.getZoom()>=13&&xaBst()<A.xa(3600,1300)}
function dongbo(){
 if(!A.on()){tra();return}
 if(on&&A.cur()!==ma)tat();
 if(on){gan();return}
 tra();
 if(map.getLayer('dnpbst')){if(map.getZoom()<12.5||xaBst()>A.xa(4200,1700))go();return}
 if(pending||Date.now()<retryAt||!ganBst())return;
 pending=true;
 load().then(function(a){
  pending=false;
  if(A.on()&&!on&&ganBst()&&!map.getLayer('dnpbst')){a.dark(A.dark());a.add();map.triggerRepaint()}
 }).catch(function(){pending=false;retryAt=Date.now()+5000});
}
A.hook.push(function(o){if(!o){tat();go();return}
 if(api)api.dark(A.dark());dongbo()
});
sec.addEventListener('d3muc',function(e){if(!e.detail||!DA[e.detail.i]){tat();dongbo()}});
map.on('move',function(){if(!on&&A.on()&&!pending&&Date.now()-lastCheck>180){lastCheck=Date.now();if(!map.getLayer('dnpbst'))dongbo()}});
map.on('moveend',dongbo);
map.on('style.load',dongbo);
['bst','bmd'].forEach(function(i){var d=DA[i];A.add({i:i,n:d.n,s:d.s,kv:'Dĩ An · Đông Hòa',c:[(C[0]-F0[0])*111319.49*Math.cos(F0[1]*Math.PI/180)+d.t[0],(F0[1]-C[1])*110575+d.t[1]],h:d.h,tep:['bst-'+V+'t.bin','lop-bst-'+V+'.js'],go:bat})});
var q3=new URLSearchParams(location.search).get('3d');
if(DA[q3]){var t0=Date.now(),iv=setInterval(function(){var w=Date.now()-t0;if(!map.getLayer('s-lbl')||(!map.loaded()&&w<1500)){if(w>30000)clearInterval(iv);return}clearInterval(iv);setTimeout(function(){A.go(q3)},700)},200)}
})();

(function(){
var map=window.__bdgMap,sec=document.getElementById('bdg');if(!map||!sec||window.__bdgPhanMo)return;
var TL=.56,K=null,cam=null,tay=false,pr=0,his=0,css=0,CT=/^\/(nha-pho|cho-thue|du-an|duong|mua-ban|bai|bai-viet|uoc-tinh-gia-nha|@[^\/]+)(\/|$)/;
var it=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)');
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function cao(){return window.innerHeight}
function net(v){var W=window.__nhip;if(!W)return;try{if(v&&!pr&&!W.can){pr=map.getPixelRatio();W.can=1;map.setPixelRatio(.2)}else if(!v&&pr){var p=pr;pr=0;W.can=0;map.setPixelRatio(p);map.triggerRepaint()}}catch(x){}}
function kieu(){if(css)return;css=1;var s=E('style');s.textContent='.n3ph{position:fixed;left:0;right:0;bottom:0;z-index:2147482000;display:flex;flex-direction:column;background:#fff;color:#111;border-radius:18px 18px 0 0;box-shadow:0 -6px 28px rgba(0,0,0,.2);overflow:hidden;transition:transform .3s cubic-bezier(.2,.8,.2,1);will-change:transform;font-family:Inter,system-ui,sans-serif}.n3ph-h{position:relative;flex:none;display:flex;align-items:center;height:56px;padding:6px 6px 0 0;touch-action:none;box-sizing:border-box;border-bottom:1px solid #E4E6EB}.n3ph-t{flex:1;min-width:0;height:50px;padding:0 0 0 18px;border:0;background:none;color:inherit;font:600 16px/22px Inter,system-ui,sans-serif;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;touch-action:none}.n3ph-t::before{content:"";position:absolute;top:7px;left:50%;width:38px;height:4px;margin-left:-19px;border-radius:2px;background:#C9CCD1}.n3ph-x{flex:none;width:44px;height:44px;border:0;background:none;color:inherit;display:grid;place-items:center}.n3ph :is(button):focus-visible{outline:2px solid #111;outline-offset:-4px;border-radius:12px}.n3ph-b{position:relative;flex:1;min-height:0;display:flex}.n3ph-b p{position:absolute;left:0;right:0;top:28px;margin:0;text-align:center;font-size:14px;color:#65676B}.n3ph iframe{position:relative;flex:1;width:100%;border:0}@media(prefers-reduced-motion:reduce){.n3ph{transition:none}}';document.head.appendChild(s)}
/* m: 0 mot phan, 1 xem het. Chieu cao khung chi doi mot lan truoc hoac sau khi truot */
function dat(m){if(!K)return;var H=cao(),T=Math.round(H*.94),P=Math.round(H*TL),e=K.e,cu=K.m;K.m=m;K.n.setAttribute('aria-expanded',m?'true':'false');clearTimeout(K.t);if(m||cu===1){if(e.offsetHeight!==T){e.style.transition='none';e.style.height=T+'px';e.style.transform='translateY('+(T-P)+'px)';e.offsetHeight;e.style.transition=''}}
if(m){e.style.transform='none';K.t=setTimeout(function(){net(1)},420)}else{net(0);if(cu===1){e.style.transform='translateY('+(T-P)+'px)';K.t=setTimeout(function(){if(!K||K.m)return;e.style.transition='none';e.style.height=P+'px';e.style.transform='none';e.offsetHeight;e.style.transition=''},340)}else e.style.transform='none'}}
function dong(lui){if(!K)return;var k=K,c=cam;K=null;cam=null;clearTimeout(k.t);net(0);window.__bdgPhan=0;sec.classList.remove('n3phm');if(window.__bdgQuay)window.__bdgQuay(false);k.e.style.transform='translateY(105%)';setTimeout(function(){k.f.src='about:blank';k.e.remove()},320);if(c&&!tay)map.easeTo(Object.assign({duration:it&&it.matches?0:450},c));if(!lui&&his){his=0;history.back()}his=0;try{map.getCanvas().focus({preventScroll:true})}catch(x){}}
function keo(k){var y0=null,dy=0,g=0,h=k.h;
h.addEventListener('touchstart',function(e){if(e.touches.length>1||e.target.closest('.n3ph-x'))return;var H=cao(),T=Math.round(H*.94),P=Math.round(H*TL);clearTimeout(k.t);net(0);y0=e.touches[0].clientY;dy=0;g=k.m?0:T-P;k.e.style.transition='none';k.e.style.height=T+'px';k.e.style.transform='translateY('+g+'px)'},{passive:true});
h.addEventListener('touchmove',function(e){if(y0===null)return;dy=e.touches[0].clientY-y0;k.e.style.transform='translateY('+Math.max(0,g+dy)+'px)'},{passive:true});
function tha(e){if(y0===null)return;y0=null;var a=k.m;k.e.style.transition='';if(e.type==='touchcancel')dy=0;if(Math.abs(dy)>8)k.boqua=Date.now();if(!a&&dy>70||a&&dy>cao()*.5){dong();return}if(!a&&dy<-40)dat(1);else if(a&&dy>70)dat(0);else if(a)dat(1);else{k.m=1;dat(0)}}
h.addEventListener('touchend',tha);h.addEventListener('touchcancel',tha)}
function trang(k){k.f.addEventListener('load',function(){if(K!==k)return;k.p.remove();var w,d;try{w=k.f.contentWindow;d=k.f.contentDocument}catch(x){return}if(!d||w.location.href==='about:blank')return;
w.addEventListener('scroll',function(){if(K===k&&!k.m&&w.scrollY>8)dat(1)},{passive:true});
var y=null;d.addEventListener('touchstart',function(e){y=k.m&&w.scrollY<=0&&e.touches.length===1&&!e.target.closest('iframe,[role=dialog]')?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});d.addEventListener('touchend',function(e){if(!y||K!==k)return;var t=e.changedTouches[0],a=t.clientY-y[1],b=Math.abs(t.clientX-y[0]);y=null;if(k.m&&w.scrollY<=0&&a>110&&a>b*2)dat(0)},{passive:true});
d.addEventListener('click',function(e){if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.target==='_blank')return;if(a.classList.contains('dttm')){e.preventDefault();e.stopPropagation();dong();return}if(a.hasAttribute('data-peek')||(a.getAttribute('href')||'').charAt(0)==='#')return;if(CT.test(a.pathname)){if(!a.hash)a.setAttribute('data-peek',a.pathname+a.search);a.removeAttribute('target')}else a.target='_top'},true)})}
window.__bdgPhanMo=function(u,ten){var N=window.__bdgN3;if(window.innerWidth>=760||!N||!N.bat())return false;if(K){if(K.u===u)return true;K.u=u;K.n.textContent=ten||'Căn nhà';K.f.src=u+(u.indexOf('?')<0?'?':'&')+'peek=1';if(K.m)dat(0);return true}
kieu();try{map.stop()}catch(x){}var e=E('div','n3ph'),h=E('div','n3ph-h'),n=E('button','n3ph-t',ten||'Căn nhà'),x=E('button','n3ph-x'),b=E('div','n3ph-b'),p=E('p','','Đang mở…'),f=E('iframe');e.setAttribute('role','dialog');e.setAttribute('aria-label',ten||'Căn nhà');n.type=x.type='button';n.setAttribute('aria-expanded','false');n.setAttribute('title','Xem hết hoặc thu lại');x.setAttribute('aria-label','Đóng');x.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';f.title=ten||'Căn nhà';f.src=u+(u.indexOf('?')<0?'?':'&')+'peek=1';h.appendChild(n);h.appendChild(x);b.appendChild(p);b.appendChild(f);e.appendChild(h);e.appendChild(b);
var P=Math.round(cao()*TL);e.style.height=P+'px';e.style.transform='translateY(105%)';document.body.appendChild(e);var k=K={e:e,h:h,n:n,f:f,p:p,u:u,m:0,t:0,boqua:0};tay=false;keo(k);trang(k);n.onclick=function(){if(Date.now()-k.boqua>400)dat(k.m?0:1)};x.onclick=function(){dong()};e.offsetHeight;e.style.transform='none';
var c=map.getCenter(),m=map.getContainer().getBoundingClientRect();cam={center:[c.lng,c.lat],zoom:map.getZoom(),pitch:map.getPitch(),bearing:map.getBearing(),padding:map.getPadding()};/* header va thanh nut tu an nhu luc xoay 360 do, nhuong cho cho can nha */if(window.__bdgQuay)window.__bdgQuay(true);sec.classList.add('n3phm');window.__bdgPhan=Math.round(m.bottom-(cao()-P)+58);if(!N.phan||!N.phan(u,it&&it.matches?0:450))cam=null;
try{history.pushState(Object.assign({},history.state||{},{n3ph:1}),'');his=1}catch(z){}return true};
window.__bdgPhanDong=function(){if(!K)return false;dong();return true};
window.addEventListener('popstate',function(){if(K)dong(true)});document.addEventListener('keydown',function(e){if(e.key==='Escape')dong()});
window.addEventListener('resize',function(){if(!K)return;if(window.innerWidth>=760){dong();return}var H=cao();K.e.style.height=Math.round(H*(K.m?.94:TL))+'px';K.e.style.transform='none'});
['dragstart','rotatestart','zoomstart','pitchstart'].forEach(function(n){map.on(n,function(e){if(K&&e&&e.originalEvent)tay=true})});
/* Xem day du trong danh sach Nha pho 3D: cung mo mot phan, danh sach dong lai */
sec.addEventListener('click',function(e){if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||window.innerWidth>=760)return;var a=e.target.closest&&e.target.closest('.n3l a[href]'),N=window.__bdgN3;if(!a||!N||!N.nha())return;e.preventDefault();e.stopImmediatePropagation();var t=sec.querySelector('.n3p button[aria-label^="Thu gọn"]');if(t)t.click();window.__bdgMoCan(a.getAttribute('href'),N.nha())},true);
})();


(function(){
var sec=document.getElementById('bdg');if(!sec||sec.__cum)return;sec.__cum=1;
var Q=['.xsht','.d3p','.n3t','.op-tg','.qh-lg.mn','button.tqb'],S='<svg class="CL" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',b=document.createElement('button'),hen=0,mo=false;
b.type='button';b.className='cumt';b.hidden=true;b.innerHTML=S.replace('CL','cl')+'<path d="M12 4 3 9l9 5 9-5z"/><path d="m3 14.500 9 5 9-5"/></svg>'+S.replace('CL','cx')+'<path d="M6 6l12 12M18 6 6 18"/></svg>';sec.appendChild(b);
function ph(){return sec.clientWidth<701}
function lop(c,v){if(sec.classList.contains(c)!==v)sec.classList.toggle(c,v)}
function xep(){hen=0;var n=0;if(!ph()){mo=false;lop('cumm',false);lop('cum1',false);if(!b.hidden)b.hidden=true;return}
var L=Q.map(function(q){return sec.querySelector(q)}).filter(function(e){return e&&!e.hidden&&e.getClientRects().length});n=L.length;
L.forEach(function(e,i){var k=String(n===1?0:i+1);if(e.style.getPropertyValue('--k')!==k)e.style.setProperty('--k',k)});
if(n<2||/(^| )(motk|gtnvs)( |$)/.test(sec.className))mo=false;if(b.hidden!==(n<2))b.hidden=n<2;lop('cum1',n===1);lop('cumm',mo);
var t=mo?'Thu các nút bản đồ':'Mở các nút bản đồ';if(b.getAttribute('aria-label')!==t){b.setAttribute('aria-label',t);b.title=t}b.setAttribute('aria-expanded',String(mo))}
function goi(){if(!hen)hen=requestAnimationFrame(xep)}
b.addEventListener('click',function(){mo=!mo;xep()});
/* cham ra ngoai thi thu lai; bam Tang cao thi de nguyen cho thay dang bat hay tat */
document.addEventListener('pointerdown',function(e){if(mo&&e.target.closest&&!e.target.closest('.cumt,'+Q.join(',')))goi(mo=false)},true);
sec.addEventListener('click',function(e){if(mo&&e.target.closest&&e.target.closest('.xsht,.d3p,.n3t,.qh-lg,button.tqb'))mo=false;goi();setTimeout(goi,120)});
document.addEventListener('keydown',function(e){if(mo&&e.key==='Escape'){mo=false;xep();b.focus()}});
new MutationObserver(goi).observe(sec,{attributes:true,attributeFilter:['class','style'],childList:true});window.addEventListener('resize',goi);setInterval(function(){if(!document.hidden)xep()},900);xep();
})();
