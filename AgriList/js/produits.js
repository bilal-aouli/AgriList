/* AgriLink: page Produits. Moteur (rendu, filtres, routeur). Le contenu est dans data.js et places.js */
const $ = s => document.querySelector(s);
const T = {
    fr: { home: 'Accueil', prod: 'Produits', coops: 'Coopératives', hero: 'Découvrez les richesses de notre terroir', heroP: 'AgriLink réunit les produits des coopératives de Souss-Massa : miel, amlou, huiles, beurres, soins naturels et savoir-faire local.', slogan: 'Les richesses de notre terroir', cats: 'Catégories', q: 'Rechercher un produit…', sb: 'Rechercher', fc: 'Catégorie', fk: 'Coopérative', fp: 'Prix', all: 'Tous', p1: 'Moins de 50 DH', p2: '50 – 100 DH', p3: 'Plus de 100 DH', pr: 'Sur demande', sa: 'Prix croissant', sd: 'Prix décroissant', sn: 'Nom', sw: 'Nouveautés', res: 'résultat(s)', rs: 'Réinitialiser', vd: 'Voir détails', back: 'Retour aux produits', fmt: 'Format', desc: 'Description', loc: 'Localisation', site: 'Site web', tel: 'Téléphone', disc: 'Découvrir la coopérative', wa: 'Commander sur WhatsApp', map: 'Ouvrir dans Google Maps', same: 'Autres produits de la coopérative', sim: 'Produits similaires', pv: 'Précédent', nx: 'Suivant', sh: 'Partager', cp: 'Copier le lien', cd: 'Lien copié !', dl: 'Livraison', none: 'Aucun produit trouvé.', ct: 'Nos coopératives', ft: 'Valorisation des produits des coopératives de Souss-Massa.', nav: 'Navigation', cn: 'Contact', upd: 'Dernière mise à jour' },
    ar: { home: 'الرئيسية', prod: 'المنتوجات', coops: 'التعاونيات', hero: 'اكتشف خيرات أرضنا', heroP: 'تجمع AgriLink منتوجات تعاونيات سوس ماسة: العسل، أملو، الزيوت، الزبدات، العناية الطبيعية والمهارات المحلية.', slogan: 'خيرات أرضنا', cats: 'الفئات', q: 'ابحث عن منتوج…', sb: 'بحث', fc: 'الفئة', fk: 'التعاونية', fp: 'السعر', all: 'الكل', p1: 'أقل من 50 درهم', p2: '50 – 100 درهم', p3: 'أكثر من 100 درهم', pr: 'عند الطلب', sa: 'السعر تصاعدي', sd: 'السعر تنازلي', sn: 'الاسم', sw: 'الأحدث', res: 'نتيجة', rs: 'إعادة تعيين', vd: 'عرض التفاصيل', back: 'العودة إلى المنتوجات', fmt: 'الحجم', desc: 'الوصف', loc: 'الموقع', site: 'الموقع الإلكتروني', tel: 'الهاتف', disc: 'اكتشف التعاونية', wa: 'اطلب عبر واتساب', map: 'فتح في خرائط Google', same: 'منتوجات أخرى من نفس التعاونية', sim: 'منتوجات مشابهة', pv: 'السابق', nx: 'التالي', sh: 'مشاركة', cp: 'نسخ الرابط', cd: 'تم نسخ الرابط!', dl: 'التوصيل', none: 'لا توجد منتوجات.', ct: 'تعاونياتنا', ft: 'تثمين منتوجات تعاونيات سوس ماسة.', nav: 'التنقل', cn: 'التواصل', upd: 'آخر تحديث' },
    en: { home: 'Home', prod: 'Products', coops: 'Cooperatives', hero: 'Discover the riches of our land', heroP: 'AgriLink gathers products from Souss-Massa cooperatives: honey, amlou, oils, butters, natural care and local know-how.', slogan: 'The riches of our land', cats: 'Categories', q: 'Search a product…', sb: 'Search', fc: 'Category', fk: 'Cooperative', fp: 'Price', all: 'All', p1: 'Under 50 DH', p2: '50 – 100 DH', p3: 'Over 100 DH', pr: 'On request', sa: 'Price: low to high', sd: 'Price: high to low', sn: 'Name', sw: 'Newest', res: 'result(s)', rs: 'Reset', vd: 'View details', back: 'Back to products', fmt: 'Size', desc: 'Description', loc: 'Location', site: 'Website', tel: 'Phone', disc: 'Discover the cooperative', wa: 'Order on WhatsApp', map: 'Open in Google Maps', same: 'More from this cooperative', sim: 'Similar products', pv: 'Previous', nx: 'Next', sh: 'Share', cp: 'Copy link', cd: 'Link copied!', dl: 'Delivery', none: 'No product found.', ct: 'Our cooperatives', ft: 'Promoting the products of Souss-Massa cooperatives.', nav: 'Navigation', cn: 'Contact', upd: 'Last updated' }
};
const LI = { fr: 0, ar: 1, en: 2 };
/* Catalogue = tous les produits de toutes les coopératives (voir data.js) */
const P = [];
Object.entries(COOPS).forEach(([k, c]) => (c.products || []).forEach(p => P.push({
    id: p.id, coop: k, cat: p.cat, n: [p.fr, p.ar, p.en], price: p.price ?? null,
    fmt: p.size || '', v: p.variants, di: p.defaultVariant, old: p.oldPrice, d: p.desc, img: p.images, fit: c.fit, ratio: c.ratio, bg: c.bg
})));
Object.assign(T.fr, { eb: 'Coopératives de Souss-Massa', cta: 'Explorer les produits', pt: 'Nos produits', ctc: 'Contact', srt: 'Trier par' });
Object.assign(T.ar, { eb: 'تعاونيات سوس ماسة', cta: 'استكشف المنتوجات', pt: 'منتوجاتنا', ctc: 'اتصل بنا', srt: 'ترتيب حسب' });
Object.assign(T.en, { eb: 'Souss-Massa cooperatives', cta: 'Explore products', pt: 'Our products', ctc: 'Contact', srt: 'Sort by' });
Object.assign(T.fr, { about: 'À propos' }); Object.assign(T.ar, { about: 'من نحن' }); Object.assign(T.en, { about: 'About' });
const LOGO = 'images/agrilink-logo.png';
const provN = p => lang === 'ar' ? p.ar : p.fr;
const PLACES = () => { const L = []; PROVS.forEach(p => { L.push({ v: 'p:' + p.id, l: provN(p) + ' (' + (lang === 'ar' ? 'إقليم' : 'province') + ')' }); p.c.forEach(c => L.push({ v: 'c:' + c, l: c })) }); return L.sort((x, y) => x.l.localeCompare(y.l, 'fr', { sensitivity: 'base' })) };
const placeLabel = v => { const x = PLACES().find(p => p.v === v); return x ? x.l : '' };
const inPlace = c => { if (!S.place) return true; const pl = COOPS[c].place || {}, id = S.place.slice(2); return S.place[0] === 'p' ? pl.prov === id : pl.commune === id };
Object.assign(T.fr, { fplh: 'Choisir une ville, commune ou province…' }); Object.assign(T.ar, { fplh: 'اختر مدينة أو جماعة أو إقليما…' }); Object.assign(T.en, { fplh: 'Choose a city, commune or province…' });
Object.assign(T.fr, { fv: 'Lieu', fprov: 'Province / préfecture', fdou: 'Douar / village', nocity: 'Aucune coopérative enregistrée à cet endroit pour le moment.' }); Object.assign(T.ar, { fv: 'المكان', fprov: 'الإقليم / العمالة', fdou: 'الدوار / القرية', nocity: 'لا توجد تعاونية مسجلة في هذا المكان حاليا.' }); Object.assign(T.en, { fv: 'Place', fprov: 'Province / prefecture', fdou: 'Douar / village', nocity: 'No cooperative registered at this place yet.' });
let lang = (['fr', 'ar', 'en'].includes(localStorage.getItem('agrilink-language')) && localStorage.getItem('agrilink-language')) || 'fr', S = { q: '', cat: '', coop: '', pr: '', sort: '', page: 1, place: '' }, scrollY0 = 0, gal = 0, cur = null, fi = 0, curP = null;
const t = k => T[lang][k], nm = p => p.n[lang === 'fr' ? 0 : lang === 'ar' ? 1 : 2], catN = c => CATS[c][LI[lang] + 1], price = v => v == null ? t('pr') : v + ' DH', arr = () => lang === 'ar' ? '←' : '→';
function toast(m) { const e = document.createElement('div'); e.className = 'toast'; e.textContent = m; document.body.appendChild(e); setTimeout(() => e.remove(), 2200) }
/* Liens WhatsApp du pied de page: générés depuis les coopératives */
const waLinks = () => Object.values(COOPS).filter(c => c.wa).map(c => `<a href="https://wa.me/${c.wa}" target="_blank" rel="noopener">WhatsApp ${c.n}</a>`).join('');
/* ---------- LAYOUT ---------- */
const SH = {
    fr: { badge: 'Coopérative', join: 'Nous rejoindre', quick: 'Liens rapides', follow: 'Suivez-nous', line: 'AgriLink — Le lien entre nos coopératives et notre terroir.', tag: 'Ensemble pour une économie locale plus forte', rights: 'Tous droits réservés.', place: 'Souss-Massa, Maroc' },
    ar: { badge: 'تعاونية', join: 'انضم إلينا', quick: 'روابط سريعة', follow: 'تابعنا', line: 'AgriLink — حلقة الوصل بين تعاونياتنا وأرضنا.', tag: 'معا لاقتصاد محلي أقوى', rights: 'جميع الحقوق محفوظة.', place: 'سوس ماسة، المغرب' },
    en: { badge: 'Cooperative', join: 'Join us', quick: 'Quick links', follow: 'Follow us', line: 'AgriLink — The link between our cooperatives and our terroir.', tag: 'Together for a stronger local economy', rights: 'All rights reserved.', place: 'Souss-Massa, Morocco' }
};
function chrome() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const s = SH[lang];
    /* En-tete et pied de page identiques a ceux de index.html / about.html / contact.html */
    $('#nav').innerHTML = `<a href="index.html" class="logo-box"><img src="images/logo-agrilink.png" alt="AgriLink"></a><nav><a href="index.html">${t('home')}</a><a href="about.html">${t('about')}</a><a href="index.html#cooperatives">${t('coops')}</a><a href="produits.html" class="active" data-a="menux">${t('prod')}</a><a href="contact.html">${t('cn')}</a></nav><div class="head-actions"><span class="lang-switch">${['ar', 'fr', 'en'].map(l => `<button class="lang-btn ${l == lang ? 'active' : ''}" data-a="lang" data-v="${l}">${l.toUpperCase()}</button>`).join('')}</span><a href="coop/espace.html" class="btn-join"><i class="fa-solid fa-user-group"></i> ${s.join}</a></div>`;
    $('#side').innerHTML = '';
    $('#foot').innerHTML = `<div class="foot-grid"><div class="foot-brand"><a href="index.html" class="foot-logo"><img src="images/logo-agrilink.png" alt="AgriLink"></a><p>${s.line}</p><p class="foot-tag">${s.tag}</p></div><div class="foot-col"><h4>${s.quick}</h4><a href="index.html">${t('home')}</a><a href="about.html">${t('about')}</a><a href="index.html#cooperatives">${t('coops')}</a><a href="produits.html" data-a="menux">${t('prod')}</a><a href="contact.html">${t('cn')}</a></div><div class="foot-col"><h4>${s.follow}</h4><div class="foot-social"><a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="#" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a><a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a></div></div><div class="foot-col"><h4>${t('cn')}</h4><a href="mailto:agrilink@gmail.com"><i class="fa-solid fa-envelope"></i> agrilink@gmail.com</a><a href="contact.html"><i class="fa-solid fa-phone"></i> +212 6 12 34 56 78</a><span><i class="fa-solid fa-location-dot"></i> ${s.place}</span></div></div><div class="foot-bottom"><span>© ${new Date().getFullYear()} AgriLink. ${s.rights}</span><span>${s.place}</span></div>`
}
/* ---------- CARTE ---------- */
/* Images: p.images si fourni, sinon images/products/<id>.jpg (-2, -3 pour la galerie). Repli: emoji. */
const imgs = p => p.img && p.img.length ? p.img : [0, 1, 2].map(n => 'images/products/' + p.id + (n ? '-' + (n + 1) : '') + '.jpg');
const pic = (p, k) => { const s = imgs(p)[k]; return s ? '<img ' + (p.fit === 'cover' ? 'class="cv" ' : '') + 'loading="lazy" src="' + s + '" data-e="' + CATS[p.cat][0] + '" alt="">' : '<span>' + CATS[p.cat][0] + '</span>' };
const gn = p => p.img && p.img.length ? Math.min(p.img.length, 5) : 3; /* nb de miniatures */
const phs = p => (p.ratio || p.bg) ? ' style="' + (p.ratio ? 'aspect-ratio:' + p.ratio + ';' : '') + (p.bg ? 'background:' + p.bg : '') + '"' : '';
function ph(p) { return '<div class="ph"' + phs(p) + '>' + pic(p, 0) + '</div>' }
function card(p, i = 0) { const f = p.fmt || (p.v ? p.v[p.di || 0][0] : ''); return `<article class="card" style="animation-delay:${i * 45}ms">${ph(p)}<div class="b"><span class="tag">${catN(p.cat)}</span><span class="sm">${COOPS[p.coop].n}</span><h3>${nm(p)}</h3><p>${p.d ? p.d[lang === 'en' ? 'en' : 'fr'] : COOPS[p.coop].d[lang]}</p><div><span class="pr">${price(p.price)}</span> ${p.old ? `<s class="fmt">${p.old} DH</s>` : ''} ${f ? `<span class="fmt">· ${f}</span>` : ''}</div><a class="lk" href="#p-${p.id}">${t('vd')} <span>${arr()}</span></a></div></article>` }
/* ---------- CATALOGUE ---------- */
function filtered() {
    let r = P.map((p, i) => ({ ...p, i })); const q = S.q.toLowerCase();
    r = r.filter(p => (!S.cat || p.cat === S.cat) && (!S.coop || p.coop === S.coop) && inPlace(p.coop) && (!q || (p.n.join(' ') + ' ' + CATS[p.cat].slice(1).join(' ')).toLowerCase().includes(q)) && (!S.pr || (p.price != null && (S.pr === '1' ? p.price < 50 : S.pr === '2' ? p.price >= 50 && p.price <= 100 : p.price > 100))));
    const inf = x => x == null ? 1e9 : x;
    if (S.sort === 'sa') r.sort((a, b) => inf(a.price) - inf(b.price)); if (S.sort === 'sd') r.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (S.sort === 'sn') r.sort((a, b) => nm(a).localeCompare(nm(b), lang)); if (S.sort === 'sw') r.reverse(); return r
}
function showcase() { const mc = e => `<div class="mc"><b>${e}</b><u></u><u></u></div>`; return `<div class="show" aria-hidden="true"><div class="desk"><div class="tb"><i></i><i></i><i></i></div><div class="mg">${['🍯', '🫒', '🥜', '🧈', '🧼', '🍪'].map(mc).join('')}</div></div><div class="phone">${mc('🍯')}${mc('🫒')}</div></div>` }
function catalog() {
    const r = filtered(), pages = Math.max(1, Math.ceil(r.length / 12)); S.page = Math.min(S.page, pages); const sl = r.slice((S.page - 1) * 12, S.page * 12);
    const opt = (o, v) => o.map(([k, l]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${l}</option>`).join('');
    const chips = []; if (S.q) chips.push(['q', '“' + S.q + '”']); if (S.cat) chips.push(['cat', catN(S.cat)]); if (S.place) chips.push(['place', placeLabel(S.place)]); if (S.coop) chips.push(['coop', COOPS[S.coop].n]); if (S.pr) chips.push(['pr', t('p' + S.pr)]);
    let pg = ''; if (pages > 1) { pg = `<button data-a="page" data-v="${S.page - 1}" ${S.page < 2 ? 'disabled' : ''} aria-label="prev">${lang === 'ar' ? '›' : '‹'}</button>`; for (let i = 1; i <= pages; i++)pg += `<button class="${i == S.page ? 'on' : ''}" data-a="page" data-v="${i}">${i}</button>`; pg += `<button data-a="page" data-v="${S.page + 1}" ${S.page >= pages ? 'disabled' : ''} aria-label="next">${lang === 'ar' ? '‹' : '›'}</button>` }
    const hasF = document.activeElement && document.activeElement.id === 'q';
    $('#app').innerHTML = `<div class="wrap fade"><section class="hero"${HERO_IMG ? ` style="background-image:linear-gradient(to top,rgba(5,38,10,.8),rgba(5,38,10,0) 70%),url('${HERO_IMG}')"` : ''}><div class="ht"><div class="eb">${t('eb')}</div><h1>${t('hero')}</h1><p>${t('heroP')}</p><button class="cta ghost" data-a="list">${t('cta')} <span>${arr()}</span></button></div></section>
<section class="sec" id="list"><div class="sh"><h2>${t('pt')}</h2><span class="cnt">${r.length} ${t('res')}</span></div>
<div class="bar"><input id="q" value="${S.q.replace(/"/g, '&quot;')}" placeholder="${t('q')}" aria-label="${t('sb')}"><button class="btn" data-a="q">${t('sb')}</button>
<input class="plc" list="plist" data-f="place" value="${placeLabel(S.place).replace(/"/g, '&quot;')}" placeholder="${t('fplh')}" aria-label="${t('fv')}"><datalist id="plist">${PLACES().map(p => `<option value="${p.l.replace(/"/g, '&quot;')}"></option>`).join('')}</datalist><select data-f="coop" aria-label="${t('fk')}"><option value="">${t('fk')} : ${t('all')}</option>${opt(Object.keys(COOPS).filter(c => inPlace(c)).map(c => [c, COOPS[c].n]), S.coop)}</select>
</div>
<div class="chips">${chips.map(c => `<button class="chip" data-a="rm" data-v="${c[0]}">${c[1]} ×</button>`).join('')}</div>
${sl.length ? `<div class="grid">${sl.map((p, i) => card(p, i)).join('')}</div>` : `<div class="box">${S.place && !Object.keys(COOPS).some(inPlace) ? t('nocity') : t('none')}</div>`}<div class="pg">${pg}</div></section>
<section class="sec" id="coops"><div class="sh"><h2>${t('ct')}</h2></div><div class="cg coops-grid">${Object.keys(COOPS).map(k => { const c = COOPS[k], img = c.img || c.logo || 'images/coop-default.jpg'; return `<article class="coop-card"><div class="coop-card-img"><img src="${img}" alt="${c.n}" loading="lazy" onerror="this.onerror=null;this.src='images/coop-default.jpg'"><span class="coop-badge">${SH[lang].badge}</span></div><div class="coop-card-body"><h3>${c.n}</h3><div class="coop-card-region"><i class="fa-solid fa-location-dot"></i> ${c.loc}</div><p class="coop-card-desc">${c.d[lang]}</p><div class="row">${c.site ? `<a class="pill" href="${c.site}" target="_blank" rel="noopener">${t('site')}</a>` : ''}<button class="btn" data-a="coopf" data-v="${k}">${t('prod')}</button></div></div></article>` }).join('')}</div></section></div>`
}
/* ---------- DÉTAILS ---------- */
function detail(p) {
    const c = COOPS[p.coop], i = P.indexOf(p); fi = p.di || 0; curP = p;
    const url = location.href, sh = encodeURIComponent(nm(p) + ' — AgriLink ' + url); const [fl, fp] = p.v ? p.v[fi] : [p.fmt, p.price];
    const slots = Array.from({ length: gn(p) }, (_, k) => k).map(k => `<div class="ph ${k == gal ? 'on' : ''}" data-a="gal" data-v="${k}">${pic(p, k)}</div>`).join('');
    const same = P.filter(x => x.coop === p.coop && x !== p).slice(0, 4), sim = P.filter(x => x.cat === p.cat && x.coop !== p.coop).slice(0, 4);
    const nb = P[(i + P.length - 1) % P.length], nx = P[(i + 1) % P.length];
    $('#app').innerHTML = `<div class="wrap fade"><div class="crumb"><a href="index.html">${t('home')}</a> / <a href="#">${t('prod')}</a> / <a href="#" data-a="cat" data-v="${p.cat}">${catN(p.cat)}</a> / <b>${nm(p)}</b></div><a class="pill" href="#">${arr() === '→' ? '←' : '→'} ${t('back')}</a>
<div class="det"><div><div class="main" data-a="lb" id="mainPh">${ph(p)}</div><div class="th">${slots}</div></div>
<div><div class="eb">${c.n} · ${catN(p.cat)}</div><h1 style="font-size:clamp(28px,4vw,40px);margin:14px 0 8px">${nm(p)}</h1><div class="big"><span id="pp">${price(fp)}</span>${p.old ? ` <s class="sm" style="font-size:18px">${p.old} DH</s>` : ''}</div>
${p.v ? `<div class="sm">${t('fmt')} : <b id="fl">${fl}</b></div><div class="fm">${p.v.map((v, k) => `<button class="${k == fi ? 'on' : ''}" data-a="pickf" data-v="${k}">${v[0]}</button>`).join('')}</div>` : fl ? `<span class="tag">${fl}</span>` : ''}
<div class="row">${c.wa ? `<a class="btn a" target="_blank" rel="noopener" href="https://wa.me/${c.wa}?text=${encodeURIComponent(nm(p))}">💬 ${t('wa')}</a>` : ''}${c.site ? `<a class="pill" href="${c.site}" target="_blank" rel="noopener">${t('disc')}</a>` : ''}</div>
<div class="row"><span class="sm">${t('sh')}</span><a class="pill" target="_blank" rel="noopener" href="https://wa.me/?text=${sh}">WhatsApp</a><a class="pill" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">Facebook</a><button class="pill" data-a="cpy">Instagram</button><button class="pill" data-a="cpy">${t('cp')}</button></div></div></div>
${p.d ? `<div class="box"><h2>${t('desc')}</h2><p>${p.d[lang === 'en' ? 'en' : 'fr']}</p></div>` : ''}
${c.dl ? `<div class="box"><h2>${t('dl')}</h2><p>${c.dl[lang]}</p></div>` : ''}
<div class="box"><h2>${c.n}</h2><p>${c.d[lang]}</p><p>📍 ${c.loc}</p>${c.site ? `<p>🌐 <a href="${c.site}" target="_blank" rel="noopener"><u>${c.site.replace('http://', '')}</u></a></p>` : ''}${c.tel ? `<p>📞 ${c.tel}</p>` : ''}<a class="pill" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(c.loc)}">📍 ${t('map')}</a></div>
<div class="row" style="justify-content:space-between"><a class="pill" href="#p-${nb.id}">${lang === 'ar' ? '→' : '←'} ${t('pv')}</a><a class="pill" href="#">${t('back')}</a><a class="pill" href="#p-${nx.id}">${t('nx')} ${lang === 'ar' ? '←' : '→'}</a></div>
${same.length ? `<div class="sec"><div class="sh"><h2>${t('same')}</h2></div><div class="grid">${same.map(card).join('')}</div></div>` : ''}
${sim.length ? `<div class="sec"><div class="sh"><h2>${t('sim')}</h2></div><div class="grid">${sim.map(card).join('')}</div></div>` : ''}</div>`
}
function setGal(k) { gal = k; document.querySelectorAll('.th .ph').forEach((e, i) => e.classList.toggle('on', i == k)); $('#mainPh').innerHTML = '<div class="ph"' + phs(curP) + '>' + pic(curP, k) + '</div>' }
function lbHtml() { $('#lbp').innerHTML = pic(curP, gal) }
function cpy() { const u = location.href, d = () => toast(t('cd')); navigator.clipboard ? navigator.clipboard.writeText(u).then(d, d) : d() }
/* ---------- ÉVÉNEMENTS (sans onclick inline) ---------- */
const goto_ = id => { const e = document.getElementById(id); e && e.scrollIntoView({ behavior: 'smooth' }) };
document.addEventListener('click', e => {
    const l = e.target.closest('a[href^="#p-"]'); if (l && !cur) scrollY0 = scrollY;
    const el = e.target.closest('[data-a]'); if (!el) return; const a = el.dataset.a, v = el.dataset.v;
    if (el.tagName === 'A' && !['cat', 'menux'].includes(a)) e.preventDefault();
    const R = () => { S.page = 1; catalog() };
    ({
        lang: () => { lang = v; try { localStorage.setItem('agrilink-language', v) } catch (e) { } route(true) }, menu: () => $('#side').classList.toggle('open'), menux: () => $('#side').classList.remove('open'),
        coops: () => { $('#side').classList.remove('open'); if (cur) { location.hash = ''; setTimeout(() => goto_('coops'), 80) } else goto_('coops') },
        foot: () => { $('#side').classList.remove('open'); $('#foot').scrollIntoView({ behavior: 'smooth' }) },
        list: () => goto_('list'), q: () => { S.q = $('#q').value.trim(); R() }, rm: () => { S[v] = ''; R() },
        reset: () => { S = { q: '', cat: '', coop: '', pr: '', sort: '', page: 1, place: '' }; catalog() },
        page: () => { S.page = +v; catalog(); goto_('list') }, cat: () => { S.cat = v; S.page = 1 }, coopf: () => { S.coop = v; R(); goto_('list') },
        pickf: () => { fi = +v; document.querySelectorAll('.fm button').forEach((x, i) => x.classList.toggle('on', i == fi)); $('#pp').textContent = price(curP.v[fi][1]); $('#fl').textContent = curP.v[fi][0] },
        gal: () => setGal(+v), lb: () => { lbHtml(); $('#lb').classList.add('open') }, lbx: () => $('#lb').classList.remove('open'),
        lbgo: () => { const n = gn(curP); gal = (gal + +v + n) % n; setGal(gal); lbHtml() }, cpy: cpy
    }[a] || (() => { }))()
});
document.addEventListener('change', e => { const f = e.target.dataset && e.target.dataset.f; if (f && f !== 'place') { S[f] = e.target.value; if (S.coop && !inPlace(S.coop)) S.coop = ''; S.page = 1; catalog() } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'q') { S.q = e.target.value.trim(); S.page = 1; catalog() } if (e.key === 'Escape') $('#lb').classList.remove('open') });
document.addEventListener('input', e => { const el = e.target; if (el.dataset && el.dataset.f === 'place') { const m = PLACES().find(p => p.l === el.value); if (m || el.value === '') { S.place = m ? m.v : ''; if (S.coop && !inPlace(S.coop)) S.coop = ''; S.page = 1; catalog() } } });
/* ---------- ROUTEUR ---------- */
function route(keep) {
    const h = location.hash.slice(1), p = h.startsWith('p-') && P.find(x => 'p-' + x.id === h);
            if (!keep && h.startsWith('c-') && COOPS[h.slice(2)]) { S.coop = h.slice(2); S.page = 1 }
    if (!keep && h.startsWith('k-') && CATS[h.slice(2)]) { S.cat = h.slice(2); S.page = 1 } /* lien catégorie depuis l'accueil */ /* lien depuis l'accueil */
    if (p) { const first = cur !== p.id; cur = p.id; chrome(); if (first) gal = 0; detail(p); if (first) scrollTo(0, 0) }
    else { const was = cur; cur = null; chrome(); catalog(); if (was && !keep) requestAnimationFrame(() => scrollTo(0, scrollY0)); if (!keep && (h.startsWith('c-') || h.startsWith('k-'))) goto_('list'); if (!keep && h === 'coops') requestAnimationFrame(() => goto_('coops')) }
}
/* Image introuvable → on affiche l'emoji de la catégorie */
document.addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && i.dataset.e) { const s = document.createElement('span'); s.textContent = i.dataset.e; i.replaceWith(s) } }, true);
addEventListener('hashchange', () => route()); route();
    
