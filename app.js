(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var EM={'عيد ميلاد':'🎂','ذكرى':'💍','حب':'💌','شكر':'🌸','نجاح':'🎓','عيد':'🌙'};
var TH={rose:['#e8557a','#ff9a8b'],violet:['#7c5cff','#c084fc'],teal:['#0f9d8f','#5fd4c4'],gold:['#c98a12','#f2c25b']};
var D={occ:'عيد ميلاد',to:'',from:'',title:'',msg:'',st:'',sm:'',reasons:[''],coupons:[''],photos:[],theme:'rose',mode:'auto',fs:16,anim:true};
var S=JSON.parse(JSON.stringify(D));
try{var raw=localStorage.getItem('gd1');if(raw){var o=JSON.parse(raw);for(var k in o)S[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gd1',JSON.stringify(S))}catch(e){toast('مساحة الحفظ ممتلئة، قلّل الصور')}}
function toast(t){var el=$('#toast');el.textContent=t;el.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(function(){el.style.display='none'},2200)}
function enc(o){var s=btoa(unescape(encodeURIComponent(JSON.stringify(o))));return s.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function dec(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(decodeURIComponent(escape(atob(s))))}
function pub(){var o=JSON.parse(JSON.stringify(S));o.photos=[];return o}
function link(){return location.href.split('#')[0]+'#g'+enc(pub())}
function theme(){var h=document.documentElement;h.setAttribute('data-t',S.theme);if(S.mode==='auto')h.removeAttribute('data-theme');else h.setAttribute('data-theme',S.mode);document.body.style.fontSize=S.fs+'px'}
function gift(g){
var h='<div class="gift"><div class="hero"><div class="e">'+(EM[g.occ]||'🎁')+'</div><h1>'+esc(g.title||g.occ)+'</h1>'+(g.to?'<p>إلى '+esc(g.to)+'</p>':'')+'</div>';
if(g.msg)h+='<div class="sec"><div class="msg">'+esc(g.msg)+'</div></div>';
if(g.photos&&g.photos.length)h+='<div class="sec"><div class="ph">'+g.photos.map(function(p){return'<img src="'+p+'" alt="">'}).join('')+'</div></div>';
var r=(g.reasons||[]).filter(Boolean);
if(r.length)h+='<div class="sec"><h3>أسباب</h3><ol>'+r.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ol></div>';
var c=(g.coupons||[]).filter(Boolean);
if(c.length)h+='<div class="sec"><h3>قسائمك</h3>'+c.map(function(x){return'<div class="cp" data-cp>🎟️ '+esc(x)+'<small>اضغط للاستخدام</small></div>'}).join('')+'</div>';
if(g.st)h+='<div class="sec"><h3>مفاجأة</h3><div class="sur" data-sur data-t="'+esc(g.st)+'" data-m="'+esc(g.sm)+'">🎁 اضغط لفتح المفاجأة</div></div>';
if(g.from)h+='<div class="from">بحب، '+esc(g.from)+' ♥</div>';
return h+'</div>'}
function boom(){if(!S.anim)return;var a=['🎉','✨','💖','🎁','⭐'];for(var i=0;i<18;i++){var s=document.createElement('span');s.className='f';s.textContent=a[i%5];s.style.left=Math.random()*95+'%';s.style.animationDelay=Math.random()*.8+'s';document.body.appendChild(s);setTimeout(function(x){x.remove()}.bind(null,s),3800)}}
document.addEventListener('click',function(e){
var c=e.target.closest('[data-cp]');if(c){c.classList.toggle('used');var sm=c.querySelector('small');sm.textContent=c.classList.contains('used')?'تم الاستخدام':'اضغط للاستخدام';return}
var s=e.target.closest('[data-sur]');if(s&&!s.classList.contains('open')){s.classList.add('open');s.innerHTML='<h4>'+esc(s.dataset.t)+'</h4>'+esc(s.dataset.m);boom()}});
function lists(){
function mk(id,key,ph){var el=$(id);el.innerHTML='';S[key].forEach(function(v,i){var r=document.createElement('div');r.className='row';var inp=document.createElement('input');inp.value=v;inp.placeholder=ph;inp.oninput=function(){S[key][i]=inp.value;save()};var x=document.createElement('button');x.className='x';x.textContent='×';x.setAttribute('aria-label','حذف');x.onclick=function(){S[key].splice(i,1);if(!S[key].length)S[key]=[''];save();lists()};r.appendChild(inp);r.appendChild(x);el.appendChild(r)})}
mk('#rl','reasons','سبب…');mk('#cl','coupons','قسيمة…')}
function thumbs(){var el=$('#th');el.innerHTML='';S.photos.forEach(function(p,i){var d=document.createElement('div');d.className='th';d.innerHTML='<img src="'+p+'" alt="">';var x=document.createElement('button');x.className='x';x.textContent='×';x.onclick=function(){S.photos.splice(i,1);save();thumbs()};d.appendChild(x);el.appendChild(d)})}
$('#addR').onclick=function(){S.reasons.push('');lists()};
$('#addC').onclick=function(){S.coupons.push('');lists()};
$('#file').onchange=function(e){
var fs=Array.prototype.slice.call(e.target.files);
fs.forEach(function(f){if(S.photos.length>=4){toast('الحد الأقصى 4 صور');return}
var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
var w=Math.min(720,im.width),h=Math.round(im.height*w/im.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
if(S.photos.length<4){S.photos.push(c.toDataURL('image/jpeg',.72));save();thumbs()}};im.src=r.result};r.readAsDataURL(f)});
e.target.value=''};
$$('[data-k]').forEach(function(el){el.value=S[el.dataset.k]||'';el.oninput=el.onchange=function(){S[el.dataset.k]=el.value;save()}});
function go(t){$$('.panel').forEach(function(p){p.classList.remove('on')});$('#p-'+t).classList.add('on');$$('nav button').forEach(function(b){b.classList.toggle('on',b.dataset.go===t)});
if(t==='prev')$('#pv').innerHTML=gift(S);if(t==='share')shareUI();scrollTo(0,0)}
$$('[data-go]').forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
function text(){return'🎁 '+(S.title||S.occ)+(S.to?'\nإلى '+S.to:'')+'\n\n'+S.msg+'\n\n'+link()+(S.from?'\n— '+S.from:'')}
function shareUI(){$('#wa').href='https://wa.me/?text='+encodeURIComponent(text());$('#ns').style.display=navigator.share?'':'none'}
function copy(t,m){function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast(m)}catch(e){toast('تعذّر النسخ')}a.remove()}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast(m)},fb);else fb()}
$('#cl1').onclick=function(){copy(link(),'تم نسخ الرابط')};
$('#cc').onclick=function(){copy(enc(S),'تم نسخ الكود')};
$('#ns').onclick=function(){try{navigator.share({title:S.title||'هدية',text:text()})}catch(e){}};
var blob=null;
$('#mk').onclick=function(){
var T=TH[S.theme],c=document.createElement('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d');
var g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,T[0]);g.addColorStop(1,T[1]);x.fillStyle=g;x.fillRect(0,0,1080,1350);
x.fillStyle='rgba(255,255,255,.16)';x.fillRect(60,60,960,1230);
x.direction='rtl';x.textAlign='center';x.fillStyle='#fff';
x.font='120px sans-serif';x.fillText(EM[S.occ]||'🎁',540,260);
x.font='700 64px Tahoma,Arial,sans-serif';x.fillText(S.title||S.occ,540,380);
x.font='42px Tahoma,Arial,sans-serif';if(S.to)x.fillText('إلى '+S.to,540,450);
var words=(S.msg||'').replace(/\n/g,' \n ').split(/ +/),line='',y=540,n=0;
x.font='40px Tahoma,Arial,sans-serif';
for(var i=0;i<words.length;i++){var w=words[i];if(w==='\n'){x.fillText(line,540,y);line='';y+=62;n++;continue}
var t=line?line+' '+w:w;if(x.measureText(t).width>820&&line){x.fillText(line,540,y);line=w;y+=62;n++}else line=t;if(n>=11){line=line+'…';break}}
if(line)x.fillText(line,540,y);
x.font='700 46px Tahoma,Arial,sans-serif';if(S.from)x.fillText('بحب، '+S.from+' ♥',540,1220);
c.toBlob(function(b){blob=b;var im=$('#cardimg');im.src=URL.createObjectURL(b);im.style.display='block';$('#shimg').style.display=(navigator.canShare?'':'none');toast('البطاقة جاهزة، اضغط مطوّلًا لحفظها')},'image/png')};
$('#shimg').onclick=function(){if(!blob)return;var f=new File([blob],'gift.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:S.title||'هدية'})}catch(e){}};
var sw=$('#sw');Object.keys(TH).forEach(function(k){var b=document.createElement('div');b.className='sw'+(S.theme===k?' on':'');b.style.background='linear-gradient(135deg,'+TH[k][0]+','+TH[k][1]+')';b.onclick=function(){S.theme=k;save();theme();$$('.sw').forEach(function(s){s.classList.remove('on')});b.classList.add('on')};sw.appendChild(b)});
$('#mode').value=S.mode;$('#mode').onchange=function(){S.mode=this.value;save();theme()};
$('#fs').value=S.fs;$('#fs').oninput=function(){S.fs=+this.value;save();theme()};
$('#an').checked=S.anim;$('#an').onchange=function(){S.anim=this.checked;save()};
$('#impb').onclick=function(){try{var o=dec($('#imp').value.trim());for(var k in D)S[k]=o[k]!=null?o[k]:D[k];save();location.reload()}catch(e){toast('الكود مش صحيح')}};
$('#rst').onclick=function(){if(this.dataset.s){try{localStorage.removeItem('gd1')}catch(e){}location.reload()}else{this.dataset.s=1;this.textContent='اضغط تاني للتأكيد'}};
$('#mine').onclick=function(){location.hash='';route()};
function route(){var h=location.hash;if(h.indexOf('#g')===0&&h.length>3){try{var g=dec(h.slice(2));document.body.classList.add('view');$('#vw').innerHTML=gift(g);setTimeout(boom,400);return}catch(e){}}
document.body.classList.remove('view')}
window.addEventListener('hashchange',route);
theme();lists();thumbs();route();
})();

/* ===== PWA: splash, install, offline ===== */
(function(){
var $=function(s){return document.querySelector(s)};
setTimeout(function(){var s=$('#splash');if(!s)return;s.classList.add('out');setTimeout(function(){s.remove()},400)},750);
var dp=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;$('#inst').style.display='';$('#inst2').style.display=''});
function inst(){if(!dp)return;dp.prompt();dp.userChoice.then(function(){dp=null;$('#inst').style.display='none';$('#inst2').style.display='none'})}
$('#inst').onclick=inst;$('#inst2').onclick=inst;
window.addEventListener('appinstalled',function(){$('#inst').style.display='none';$('#inst2').style.display='none'});
if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone)$('#ios').textContent='على الآيفون: اضغط مشاركة ثم "إضافة إلى الشاشة الرئيسية".';
$('#mk').addEventListener('click',function(){setTimeout(function(){var i=$('#cardimg'),d=$('#dl');if(i&&i.src){d.href=i.src;d.style.display=''}},500)});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(function(){});
})();
