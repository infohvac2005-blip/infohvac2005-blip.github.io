// Horizon website + mini marketplace store (original Horizon design — not a copy of any marketplace brand).
// Products: assets/products.js (1000 items, 65 fields). Paste Abd-generated AliExpress Portals
// links into each product "link" field; order buttons activate automatically.
// Prices/ratings/sales are never invented here — price, shipping and exact variant are
// confirmed on the AliExpress product page. Affiliate disclosure stays on every card.
const WA = '966535579502';
const track = (n, d) => { if (window.HZTrack) HZTrack.event(n, d || {}); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- services + design rooms ---------- */
const services = [
  ["تكييف HVAC", "صيانة وتركيب تكييف مركزي ودكت وتشيلر وVRF وحساب أحمال حرارية."],
  ["كهروميكانيك MEP", "كهرباء ولوحات وBMS وسباكة وتيار خفيف للمباني والمصانع."],
  ["مقاولات وإنشاءات", "حفر وقواعد وأعمدة وBOQ وتشطيب حسب المخططات المعتمدة."],
  ["تصميم وتشطيب", "داخلي وخارجي: مجالس ومطابخ وغرف نوم وواجهات وحدائق."],
  ["مكافحة حريق", "مضخات ورشاشات وإنذار وFM200 — توريد وتركيب عند الطلب."],
  ["DALI إضاءة ذكية", "تحكم إضاءة للفنادق والقاعات والفلل، عند الطلب وحسب الاعتماد."],
  ["مشروعات صناعية", "غرف تبريد وتجميد وإيبوكسي وصيانة وقائية PPM/AMC."],
  ["استشارات وحسابات", "استشارة MEP وحساب كميات BOQ وباقات تصميم."]];
document.getElementById('serviceGrid').innerHTML = services.map(s =>
  `<article><h3>${s[0]}</h3><p>${s[1]}</p><a data-wa-service="${esc(s[0])}" href="https://wa.me/${WA}?text=${encodeURIComponent('مرحبًا هورايزون، أطلب عرض سعر: ' + s[0])}">اطلب واتساب ←</a></article>`).join('');
const rooms = [["مجلس فاخر", "#243b2e", "#0f1a13"], ["مطبخ رخام", "#4a3a22", "#171208"], ["غرفة نوم", "#26324d", "#0d1220"], ["حمام سبا", "#173f3a", "#081713"], ["واجهة فيلا", "#3d2b3f", "#140d16"], ["حديقة ونافورة", "#274435", "#0b1710"]];
document.querySelector('.rooms').innerHTML = rooms.map(r => `<div class="room" style="--c1:${r[1]};--c2:${r[2]}">${r[0]}</div>`).join('');
document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault(); const f = new FormData(e.target);
  const ref = window.HZTrack ? HZTrack.ref() : '';
  track('quote_submit', { ref, service: f.get('service'), city: f.get('city') });
  const msg = `مرحبًا هورايزون، أطلب عرض سعر\nالمرجع: ${ref}\nالاسم: ${f.get('name')}\nالمدينة: ${f.get('city')}\nالخدمة: ${f.get('service')}\nالوصف: ${f.get('desc') || ''}\nالمصدر: ${window.HZTrack ? HZTrack.source() : ''}`;
  location.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
});

/* ---------- store state ---------- */
const P = window.ALI_PRODUCTS || [];
const cats = ['الكل', ...new Set(P.map(p => p.cat))];
let activeCat = 'الكل', sortMode = 'featured', showN = 24, wishOnly = false, linkOnly = false;
const sel = {}; // id -> {color,size,bundle,qty}
const PALETTES=[
 [['أبيض','White','#f2efe8'],['أسود','Black','#232323'],['ذهبي','Gold','#c9a227'],['رمادي','Grey','#7d838a']],
 [['أزرق','Blue','#2e5fa3'],['أخضر زمردي','Emerald','#147a5a'],['بيج','Beige','#d8c3a5'],['أسود','Black','#232323']],
 [['وردي','Pink','#d98cb3'],['بنفسجي','Purple','#7656a8'],['أبيض','White','#f2efe8'],['فضي','Silver','#b9bec7']],
 [['أحمر','Red','#b33a3a'],['برتقالي','Orange','#d97a2b'],['أسود','Black','#232323'],['أزرق سماوي','Sky Blue','#62a8c9']],
 [['زيتوني','Olive','#75804f'],['بني','Brown','#7a5230'],['كريمي','Cream','#efe3c8'],['فحمي','Charcoal','#343a40']],
 [['فيروزي','Teal','#178a8a'],['كحلي','Navy','#24365e'],['ذهبي وردي','Rose Gold','#c98a7d'],['أبيض','White','#f2efe8']]];
const vCache={};
const vOf = p => p.variants || vCache[p.id] || (vCache[p.id]={colors:PALETTES[p.pal||0],sizes:[['صغير','Small'],['متوسط','Medium'],['كبير','Large']],bundles:[['قطعة واحدة','Single'],['قطعة + ملحقات','With accessories'],['طقم متكامل','Complete set']],uses:p.uses||['منزل','عمل','سفر','هدية'],show:[`أي لون تختار؟ ${p.ar} بخيارات ألوان ومقاسات وباقات`,`Which variant? ${p.en} in colors, sizes & bundles`]});
P.forEach(p=>{p._q=(p.id+' '+p.cat+' '+p.catEn+' '+p.ar+' '+p.en+' '+p.kw+' '+p.kwAr+' '+(p.uses||[]).join(' ')).toLowerCase();});
const selOf = p => sel[p.id] || (sel[p.id] = { color: 0, size: 0, bundle: 0, qty: 1 });
const variantText = p => { const v = vOf(p), s = selOf(p);
  return [v.colors[s.color], v.sizes[s.size], v.bundles[s.bundle]].filter(Boolean).map(x => x[0] + ' / ' + x[1]).join(' · '); };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let wishlist = store.get('hz_wishlist_v1', []);
let basket = store.get('hz_enquiry_v1', []); // {id,color,size,bundle,qty}

/* ---------- category rail + toolbar ---------- */
const rail = document.getElementById('catRail');
function renderCats() {
  rail.innerHTML = cats.map(c => {
    const n = c === 'الكل' ? P.length : P.filter(p => p.cat === c).length;
    return `<button class="catbtn${c === activeCat ? ' on' : ''}" data-cat="${esc(c)}"><span>${esc(c)}</span><b>${n}</b></button>`;
  }).join('');
  rail.querySelectorAll('button').forEach(b => b.onclick = () => {
    activeCat = b.dataset.cat; showN = 24; track('filter_category', { category: activeCat }); renderCats(); renderProducts();
  });
}
document.getElementById('productSearch').addEventListener('input', e => { showN = 24; renderProducts(); });
document.getElementById('productSearch').addEventListener('change', e => track('search', { q: e.target.value.slice(0, 60) }));
document.getElementById('sortMode').addEventListener('change', e => { sortMode = e.target.value; renderProducts(); });
document.getElementById('wishOnly').addEventListener('change', e => { wishOnly = e.target.checked; renderProducts(); });
document.getElementById('linkOnly').addEventListener('change', e => { linkOnly = e.target.checked; renderProducts(); });

/* ---------- product cards (marketplace-style, Horizon original) ---------- */
function tileStyle(p) { const v = vOf(p), s = selOf(p), c = (v.colors[s.color] || [])[2] || '#333';
  return `background:radial-gradient(420px 260px at 20% 0%,${c}cc,transparent),linear-gradient(155deg,${c},#141821 88%)`; }
function initials(p) { return p.en.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase(); }
function filtered() {
  const q = (document.getElementById('productSearch').value || '').trim().toLowerCase();
  let list = P.filter(p => (activeCat === 'الكل' || p.cat === activeCat)
    && (!wishOnly || wishlist.includes(p.id)) && (!linkOnly || p.link)
    && (!q || p._q.includes(q)));
  if (sortMode === 'name') list = [...list].sort((a, b) => a.ar.localeCompare(b.ar, 'ar'));
  if (sortMode === 'category') list = [...list].sort((a, b) => a.cat.localeCompare(b.cat, 'ar') || a.id - b.id);
  if (sortMode === 'ready') list = [...list].sort((a, b) => (b.link ? 1 : 0) - (a.link ? 1 : 0) || a.id - b.id);
  return list;
}
function card(p) {
  const v = vOf(p), s = selOf(p), wished = wishlist.includes(p.id);
  return `<article class="pcard" data-card="${p.id}">
    <div class="ptile" style="${tileStyle(p)}" data-open="${p.id}" role="button" tabindex="0" aria-label="${esc(p.ar)}">
      <span class="pbadge">#${p.id} · ${esc(p.catEn)}</span>
      <span class="pmono">${initials(p)}</span>
      <span class="ptile-name">${esc(p.en)}</span>
    </div>
    <button class="wish${wished ? ' on' : ''}" data-wish="${p.id}" aria-label="المفضلة">${wished ? '♥' : '♡'}</button>
    <div class="pbody">
      <h3 data-open="${p.id}">${esc(p.ar)}</h3>
      <p class="pen">${esc(p.en)}</p>
      <p class="pnote">${esc(p.note)}</p>
      <div class="vrow swatches">${v.colors.map((c, i) =>
        `<button class="swatch${s.color === i ? ' on' : ''}" title="${esc(c[0])} ${esc(c[1])}" aria-label="${esc(c[1])}" data-id="${p.id}" data-kind="color" data-i="${i}" style="background:${c[2]}"></button>`).join('')}
        <span class="small">${esc((v.colors[s.color] || [])[0] || '')}</span></div>
      <div class="vrow">${v.sizes.map((z, i) =>
        `<button class="vchip${s.size === i ? ' on' : ''}" data-id="${p.id}" data-kind="size" data-i="${i}">${esc(z[0])}</button>`).join('')}</div>
      <p class="pprice">السعر والشحن في AliExpress <span>· رابط تسويقي | Affiliate</span></p>
      <div class="pactions">
        ${p.link
          ? `<a class="btn order" data-order="${p.id}" href="${esc(p.link)}" target="_blank" rel="nofollow sponsored noopener">اطلب الآن</a>`
          : `<span class="btn ghost order" aria-disabled="true">الرابط قريباً</span>`}
        <button class="btn ghost" data-add="${p.id}">+ استفسار</button>
        <button class="btn ghost icon" data-open="${p.id}" aria-label="التفاصيل">ⓘ</button>
      </div>
    </div></article>`;
}
function renderProducts() {
  const list = filtered();
  document.getElementById('productCount').textContent =
    `${list.length} منتج · ${cats.length - 1} مجال · يعرض ${Math.min(showN, list.length)} — اختر اللون والمقاس ثم اطلب أو أضف للاستفسار`;
  document.getElementById('productGrid').innerHTML = list.slice(0, showN).map(card).join('') || '<p>لا نتائج / No results — جرّب كلمة أخرى</p>';
  const more = document.getElementById('loadMore');
  more.style.display = list.length > showN ? '' : 'none';
  bindCards();
}
document.getElementById('loadMore').onclick = () => { showN += 24; renderProducts(); };
function bindCards() {
  const g = document.getElementById('productGrid');
  g.querySelectorAll('[data-kind]').forEach(b => b.onclick = () => {
    const p = P.find(x => x.id == b.dataset.id); selOf(p)[b.dataset.kind] = +b.dataset.i;
    track('variant_select', { id: p.id, name: p.ar, variant: variantText(p) }); renderProducts();
  });
  g.querySelectorAll('[data-open]').forEach(el => {
    el.onclick = () => openQuick(+el.dataset.open);
    el.onkeydown = e => { if (e.key === 'Enter') openQuick(+el.dataset.open); };
  });
  g.querySelectorAll('[data-wish]').forEach(b => b.onclick = () => toggleWish(+b.dataset.wish));
  g.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addToBasket(+b.dataset.add));
  g.querySelectorAll('[data-order]').forEach(a => a.onclick = () => {
    const p = P.find(x => x.id == a.dataset.order);
    track('order_click', { id: p.id, name: p.ar, variant: variantText(p) });
  });
}
function toggleWish(id) {
  const p = P.find(x => x.id === id);
  wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
  store.set('hz_wishlist_v1', wishlist); track('wishlist', { id, name: p.ar, on: wishlist.includes(id) }); renderProducts();
}

/* ---------- quick view (product detail) ---------- */
const dlg = document.getElementById('quickView');
let quickId = null;
function openQuick(id) {
  quickId = id; const p = P.find(x => x.id === id), v = vOf(p), s = selOf(p);
  track('product_view', { id: p.id, name: p.ar, category: p.cat });
  dlg.innerHTML = `<button class="qclose" onclick="document.getElementById('quickView').close()">✕</button>
  <div class="qgrid">
    <div class="ptile qtile" style="${tileStyle(p)}"><span class="pbadge">#${p.id} · ${esc(p.cat)}</span><span class="pmono">${initials(p)}</span><span class="ptile-name">${esc(p.en)}</span></div>
    <div>
      <p class="eyebrow">${esc(p.cat)} / ${esc(p.catEn)}</p>
      <h3 class="qtitle">${esc(p.ar)}</h3><p class="pen">${esc(p.en)}</p><p>${esc(p.note)}</p>
      <p class="small">${esc(v.show[0])}<br>${esc(v.show[1])}</p>
      <p><b>اللون / Color</b></p><div class="vrow">${v.colors.map((c, i) =>
        `<button class="vchip${s.color === i ? ' on' : ''}" data-qkind="color" data-i="${i}"><span class="dot" style="background:${c[2]}"></span>${esc(c[0])} · ${esc(c[1])}</button>`).join('')}</div>
      <p><b>المقاس / Size</b></p><div class="vrow">${v.sizes.map((z, i) =>
        `<button class="vchip${s.size === i ? ' on' : ''}" data-qkind="size" data-i="${i}">${esc(z[0])} · ${esc(z[1])}</button>`).join('')}</div>
      <p><b>الباقة / Bundle</b></p><div class="vrow">${v.bundles.map((z, i) =>
        `<button class="vchip${s.bundle === i ? ' on' : ''}" data-qkind="bundle" data-i="${i}">${esc(z[0])} · ${esc(z[1])}</button>`).join('')}</div>
      <div class="vrow">${v.uses.map(u => `<span class="tag">${esc(u)}</span>`).join('')}</div>
      <label class="qty">الكمية <input id="qQty" type="number" min="1" max="99" value="${s.qty}"></label>
      <p class="small">رابط تسويقي | Affiliate link — الطلب والدفع والشحن في AliExpress. الخيارات المعروضة شائعة؛ تحقق من اللون/المقاس/الباقة والسعر والشحن والجهد 220–240V في صفحة المنتج قبل الطلب. الشحن من الخارج قد يستغرق أسابيع وقد تطبق رسوم جمركية/ضريبة.</p>
      <div class="pactions">
        ${p.link ? `<a class="btn order" id="qOrder" href="${esc(p.link)}" target="_blank" rel="nofollow sponsored noopener">اطلب من AliExpress ←</a>`
                 : `<span class="btn ghost order" aria-disabled="true">رابط الطلب قريباً</span>`}
        <button class="btn" id="qAdd">أضف لقائمة الاستفسار</button>
        <button class="btn ghost" id="qWa">اسأل واتساب</button>
      </div>
    </div></div>`;
  dlg.querySelectorAll('[data-qkind]').forEach(b => b.onclick = () => {
    selOf(p)[b.dataset.qkind] = +b.dataset.i;
    track('variant_select', { id: p.id, name: p.ar, variant: variantText(p) }); openQuick(id); renderProducts();
  });
  const qty = () => Math.max(1, Math.min(99, +document.getElementById('qQty').value || 1));
  const qo = document.getElementById('qOrder');
  if (qo) qo.onclick = () => track('order_click', { id: p.id, name: p.ar, variant: variantText(p), qty: qty() });
  document.getElementById('qAdd').onclick = () => { selOf(p).qty = qty(); addToBasket(p.id); dlg.close(); openDrawer(); };
  document.getElementById('qWa').onclick = () => { selOf(p).qty = qty(); sendWhatsApp([{ id: p.id, ...selOf(p) }]); };
  if (!dlg.open) dlg.showModal();
}

/* ---------- enquiry basket + WhatsApp with reference ---------- */
function basketCount() { return basket.reduce((n, i) => n + i.qty, 0); }
function renderBasketBtn() { document.getElementById('enquiryCount').textContent = basketCount(); }
function addToBasket(id) {
  const p = P.find(x => x.id === id), s = selOf(p);
  const hit = basket.find(i => i.id === id && i.color === s.color && i.size === s.size && i.bundle === s.bundle);
  if (hit) hit.qty += s.qty; else basket.push({ id, color: s.color, size: s.size, bundle: s.bundle, qty: s.qty });
  store.set('hz_enquiry_v1', basket); renderBasketBtn();
  track('add_enquiry', { id: p.id, name: p.ar, variant: variantText(p), qty: s.qty });
}
function itemLine(i) {
  const p = P.find(x => x.id === i.id), v = vOf(p);
  const vt = [v.colors[i.color], v.sizes[i.size], v.bundles[i.bundle]].filter(Boolean).map(x => x[0]).join(' · ');
  return { p, text: `#${p.id} ${p.ar} (${p.en}) — ${vt} × ${i.qty}` };
}
function sendWhatsApp(items) {
  const ref = window.HZTrack ? HZTrack.ref() : 'HZ';
  const lines = items.map(i => '• ' + itemLine(i).text);
  items.forEach(i => track('enquiry_whatsapp', { id: i.id, name: itemLine(i).p.ar, variant: itemLine(i).text, ref }));
  const msg = `مرحبًا هورايزون، أستفسر عن منتجات المتجر\nالمرجع: ${ref}\n${lines.join('\n')}\nالمصدر: ${window.HZTrack ? HZTrack.source() : ''}\nهل هي متوافقة/مناسبة؟ وما تكلفة التركيب إن احتجته؟`;
  window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank');
}
const drawer = document.getElementById('enquiryDrawer');
function openDrawer() {
  drawer.innerHTML = `<div class="drawer-head"><h3>قائمة الاستفسار <span>Enquiry list (${basketCount()})</span></h3>
    <button class="qclose" id="drawerClose">✕</button></div>
    ${basket.length ? basket.map((i, ix) => `<div class="brow"><div>${esc(itemLine(i).text)}</div>
      <div class="bqty"><button data-dec="${ix}">−</button><b>${i.qty}</b><button data-inc="${ix}">+</button>
      <button data-del="${ix}" aria-label="حذف">✕</button></div></div>`).join('')
      : '<p>القائمة فارغة — أضف منتجات بزر «+ استفسار».</p>'}
    <p class="small">الطلب والدفع والشحن للمنتجات يتم في AliExpress برابط تسويقي. هذه القائمة للاستفسار عن التوافق والتركيب وخدمات هورايزون عبر واتساب، وسيصلنا معها رقم مرجع ومصدر زيارتك لمتابعة طلبك.</p>
    <div class="pactions"><button class="btn" id="drawerSend" ${basket.length ? '' : 'disabled'}>إرسال الاستفسار واتساب</button>
    <button class="btn ghost" id="drawerClear">مسح القائمة</button></div>`;
  drawer.classList.add('open');
  document.getElementById('drawerClose').onclick = () => drawer.classList.remove('open');
  drawer.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => { basket[+b.dataset.inc].qty++; saveBasket(); });
  drawer.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => { const i = basket[+b.dataset.dec]; i.qty = Math.max(1, i.qty - 1); saveBasket(); });
  drawer.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { basket.splice(+b.dataset.del, 1); saveBasket(); });
  document.getElementById('drawerClear').onclick = () => { basket = []; saveBasket(); };
  const send = document.getElementById('drawerSend');
  if (send) send.onclick = () => sendWhatsApp(basket);
  function saveBasket() { store.set('hz_enquiry_v1', basket); renderBasketBtn(); openDrawer(); }
}
document.getElementById('enquiryBtn').onclick = openDrawer;

/* ---------- smart showcase (rotating featured) ---------- */
let featI = 0; const feat = [...new Map(P.map(p=>[p.catEn,p])).values()]; // one featured per field (65), rotating showcase
function renderFeat() {
  const el = document.getElementById('smartShowcase'); if (!el || !feat.length) return;
  const p = feat[featI % feat.length], v = vOf(p);
  el.style.background = `linear-gradient(135deg,${(v.colors[0] || [])[2] || '#241c0e'}55,#141821 65%)`;
  el.innerHTML = `<p class="eyebrow">عرض مميز · Featured — ${esc(p.cat)} / ${esc(p.catEn)}</p>
    <h3>${esc(p.ar)}</h3><p>${esc(p.en)} — ${esc(v.show[0])}</p>
    <div class="vrow">${v.colors.map(c => `<span class="swatch" title="${esc(c[0])} ${esc(c[1])}" style="background:${c[2]};display:inline-block"></span>`).join('')}
    <span>${v.sizes.map(s => esc(s[0])).join(' · ')} | ${v.bundles.map(s => esc(s[0])).join(' · ')}</span></div>
    <p class="small">رابط تسويقي | Affiliate link · تحقق من الخيار والسعر في صفحة المنتج</p>
    <div class="pactions"><button class="btn" id="featOpen">عرض المنتج</button><button class="btn ghost" id="featNext">التالي ←</button></div>`;
  document.getElementById('featNext').onclick = () => { featI++; renderFeat(); };
  document.getElementById('featOpen').onclick = () => openQuick(p.id);
}

/* ---------- owner tracking panel (?owner=1) ---------- */
function renderOwner() {
  const el = document.getElementById('ownerTracking');
  if (!el || !new URLSearchParams(location.search).has('owner')) return;
  el.hidden = false;
  const st = HZTrack.stats();
  const top = st.products.slice(0, 10).map(p => `<tr><td>#${p.id}</td><td>${esc(p.name)}</td><td>${p.views}</td><td>${p.orderClicks}</td><td>${p.enquiries}</td></tr>`).join('');
  const base = location.origin + location.pathname;
  const utmLinks = [['facebook', 'reel'], ['instagram', 'reel'], ['threads', 'post'], ['youtube', 'short'], ['tiktok', 'video'], ['pinterest', 'pin'], ['snapchat', 'spotlight'], ['linkedin', 'post'], ['whatsapp', 'channel']]
    .map(([s, m]) => `<li><code>${base}?utm_source=${s}&utm_medium=${m}&utm_campaign=store</code></li>`).join('');
  el.innerHTML = `<h2>تتبع العملاء <span>Owner Tracking (this browser)</span></h2>
    <p class="small">هذه الأرقام من هذا المتصفح فقط حتى يُربط الموقع بـ GA4 أو خادم تجميع (assets/tracking.js). طلبات AliExpress وعمولتها تُتابع في AliExpress Portals. استفسارات واتساب تصل برقم مرجع HZ-… سجّله في جدول المتابعة.</p>
    <div class="grid">
      <article><h3>${st.total}</h3><p>حدث مسجل / events</p></article>
      <article><h3>${st.by.product_view || 0}</h3><p>مشاهدة منتج / product views</p></article>
      <article><h3>${st.by.order_click || 0}</h3><p>نقرة طلب / order clicks</p></article>
      <article><h3>${(st.by.enquiry_whatsapp || 0) + (st.by.quote_submit || 0)}</h3><p>استفسار واتساب / enquiries</p></article>
    </div>
    <h3>أهم المنتجات</h3><table class="ttable"><tr><th>#</th><th>المنتج</th><th>مشاهدات</th><th>طلب</th><th>استفسار</th></tr>${top || '<tr><td colspan="5">لا بيانات بعد</td></tr>'}</table>
    <h3>روابط تتبع جاهزة لكل منصة</h3><ul class="utmlist">${utmLinks}</ul>
    <div class="pactions"><button class="btn" id="expCsv">تصدير CSV</button><button class="btn ghost" id="expJson">تصدير JSON</button><button class="btn ghost" id="expClear">مسح أحداث هذا المتصفح</button></div>`;
  document.getElementById('expCsv').onclick = () => HZTrack.exportCSV();
  document.getElementById('expJson').onclick = () => HZTrack.exportJSON();
  document.getElementById('expClear').onclick = () => { HZTrack.clear(); renderOwner(); };
}

renderCats(); renderProducts(); renderFeat(); renderBasketBtn(); renderOwner();
setInterval(() => { featI++; renderFeat(); }, 7000);
document.querySelectorAll('[data-wa-service]').forEach(a => a.onclick = () => track('service_whatsapp', { service: a.dataset.waService }));

// field tabs + customer registration (WhatsApp + local browser save only, no server database)
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
 document.querySelectorAll('.tab').forEach(x=>x.classList.remove('on'));t.classList.add('on');
 document.querySelectorAll('.tabpanel').forEach(p=>p.classList.remove('on'));
 const p=document.getElementById('tab-'+t.dataset.tab); if(p)p.classList.add('on');
}));
const rf=document.getElementById('registerForm');
if(rf) rf.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(rf);
 const rec={name:f.get('name'),phone:f.get('phone'),city:f.get('city'),field:f.get('field'),need:f.get('need'),at:new Date().toISOString()};
 try{const k='horizon_customers';const a=JSON.parse(localStorage.getItem(k)||'[]');a.push(rec);localStorage.setItem(k,JSON.stringify(a));}catch(err){}
 const msg=`تسجيل عميل جديد — هورايزون\nالاسم: ${rec.name}\nالجوال: ${rec.phone}\nالمدينة: ${rec.city}\nالمجال: ${rec.field}\nالطلب: ${rec.need||'-'}`;
 document.getElementById('registerStatus').textContent='تم الحفظ في جهازك، جارٍ فتح واتساب للإرسال...';
 track('customer_register',{field:rec.field,city:rec.city});
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
});
