/* Horizon side panel: all topics */
(function(){
var G=[["🏠 أقسام الموقع الهندسي", [["الرئيسية", "index.html"], ["كل المجالات الهندسية", "#fields"], ["🆕 أحدث المقالات الهندسية", "#latest"], ["سجّل كعميل", "#register"], ["خدماتنا", "#services"], ["المتجر", "#store"], ["اطلب عرض سعر", "#quote"], ["المقالات الهندسية", "blog/index.html"], ["⭐ مقال هندسي اليوم", "blog/index.html#daily"], ["من نحن", "about.html"], ["اتصل بنا", "contact.html"], ["هورايزون الحياة — موقع المقالات المنفصل", "life/"]]], ["❄️ تكييف وكهرباء", [["لماذا المكيف لا يبرد؟", "blog/ac-not-cooling-dammam.html"], ["اختيار مقاس المكيف", "blog/choose-ac-size-saudi.html"], ["حساب حمل التكييف HVAC", "blog/hvac-load-calculation-basics.html"], ["صيانة المكيف قبل الصيف", "blog/ac-summer-tips-saudi.html"], ["خفض فاتورة الكهرباء", "blog/save-electricity-bill-saudi.html"], ["صيانة البيت بأمان", "blog/start-from-zero-home-repair.html"]]], ["🏠 تصميم وتشطيب وبيت ذكي", [["تشطيب فيلا: قائمة كاملة", "blog/villa-finishing-checklist.html"], ["إضاءة DALI الذكية", "blog/dali-smart-lighting.html"], ["البيت الذكي في السعودية", "blog/smart-home-guide-saudi.html"]]], ["🛡️ أمن وحريق وطبي", [["كاميرات المراقبة والتحكم في الدخول", "blog/cctv-access-control-guide.html"], ["أنظمة مكافحة الحريق", "blog/firefighting-system-guide.html"], ["غرفة مضخات الحريق: قائمة فحص", "blog/fire-pump-room-checklist.html"], ["حساسات BMS", "blog/bms-sensors-guide.html"], ["الغازات الطبية MGPS", "blog/medical-gas-mgps.html"]]], ["☀️ طاقة وصناعة وخامات", [["الطاقة الشمسية للمنزل", "blog/solar-home-saudi.html"], ["طلبات المصانع والتوريد", "blog/factory-orders-sourcing.html"], ["المواد الخام من الصين", "blog/raw-materials-china-sourcing.html"]]]],BASE=window.HORIZON_BASE||'';
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
var btn=el('<button class="hz-panel-btn" aria-label="فتح لوحة كل المواضيع">☰ كل المواضيع</button>');
var ov=el('<div class="hz-overlay"></div>');
var groups=G.map(function(g,gi){
 var items=g[1].map(function(it,i){
   var href=/^(https?:|#|life\/)/.test(it[1])?it[1]:(BASE+it[1]);
   if(it[1].indexOf('#')>0&&it[1].indexOf('.html')>0)href=BASE+it[1];
   return '<li data-t="'+it[0]+'"><a href="'+href+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+it[0]+'</span></a></li>'}).join('');
 return '<details class="hz-group"'+(gi<2?' open':'')+'><summary>'+g[0]+'<i>'+g[1].length+'</i></summary><ul>'+items+'</ul></details>'}).join('');
var panel=el('<aside class="hz-panel" aria-label="لوحة كل المواضيع"><div class="hz-banner"><button class="hz-close" aria-label="إغلاق">✕</button><div class="hz-logo"><div class="hz-mark">H</div><h2>هورايزون | Horizon<span>مقاولات · كهروميكانيك · تكييف · تصميم</span></h2></div><p>كل المواضيع الهندسية والخدمات في لوحة واحدة — موقع مهندس ومقاولات فقط — اختر مجالك وابدأ. خدمة جميع مدن المملكة.</p><p class="hz-dua">﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾ [البقرة: 201]</p><div class="hz-stats"><div><b>17</b>مقالًا هندسيًا</div><div><b>6</b>مجالات هندسية</div><div><b>⭐</b>مقال هندسي كل يوم</div></div></div><div class="hz-search"><input type="search" placeholder="🔎 ابحث في كل المواضيع..." aria-label="بحث في المواضيع"></div><nav class="hz-nav">'+groups+'</nav><div class="hz-foot"><a class="wa" href="https://wa.me/966535579502">واتساب — اطلب عرض سعر</a><a href="/life/">هورايزون الحياة</a><br>هورايزون | Horizon — كل ما يفيدك في مكان واحد</div></aside>');
document.body.append(btn,ov,panel);
function open(){panel.classList.add('on');ov.classList.add('on');document.body.style.overflow='hidden'}
function close(){panel.classList.remove('on');ov.classList.remove('on');document.body.style.overflow=''}
btn.onclick=open;ov.onclick=close;panel.querySelector('.hz-close').onclick=close;
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
document.querySelectorAll('[data-open-panel]').forEach(function(b){b.onclick=open});
var q=panel.querySelector('input');
q.oninput=function(){var v=q.value.trim();panel.querySelectorAll('.hz-group').forEach(function(g){var any=false;g.querySelectorAll('li').forEach(function(li){var s=!v||li.dataset.t.includes(v);li.style.display=s?'':'none';if(s)any=true});g.style.display=any?'':'none';if(v&&any)g.open=true})};
})();
