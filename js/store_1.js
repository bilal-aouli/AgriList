/* ==========================================================================
   AgriLink: stockage partagé entre jaw.html (espace coopérative), index.html et produits.html.
   Sans backend: tout est dans le localStorage du NAVIGATEUR. Les coopératives et produits
   créés dans jaw.html sont fusionnés dans COOPS (data.js) et s'affichent automatiquement
   sur l'accueil et sur la page produits (dans ce navigateur).
   Pour que TOUS les visiteurs les voient, il faudra un vrai backend (Supabase, Firebase...).
   ========================================================================== */
const AgriStore = (() => {
  const K = { coops: 'agrilink-coops-v1', products: 'agrilink-products-v1', session: 'agrilink-session-v2' };
  const read = k => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  /* Empreinte simple (cyrb53). Démo locale uniquement: ce n'est PAS une sécurité réelle. */
  const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0, c; i < s.length; i++) { c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  const phone = p => { const d = String(p || '').replace(/\D/g, ''); const n = d.startsWith('0') ? '212' + d.slice(1) : d; return n.length >= 11 ? n : ''; };
  const coops = () => read(K.coops);
  const find = id => coops().find(c => c.id === id) || null;
  return {
    coops, phone, products: () => read(K.products),
    register({ name, region, email, password, phone: ph, website }) {
      email = String(email || '').trim().toLowerCase();
      if (String(password || '').length < 6) return { error: 'short' };
      if (coops().some(c => c.email === email)) return { error: 'exists' };
      const coop = { id: Date.now().toString(36), name: name.trim(), region: region.trim(), email, wa: phone(ph), site: String(website || '').trim(), pw: hash(email + '|' + password) };
      localStorage.setItem(K.coops, JSON.stringify([...coops(), coop]));
      return { coop };
    },
    checkLogin(email, password) { email = String(email || '').trim().toLowerCase(); return coops().find(c => c.email === email && c.pw === hash(email + '|' + password)) || null; },
    login: id => sessionStorage.setItem(K.session, id),
    logout: () => sessionStorage.removeItem(K.session),
    currentCoop: () => find(sessionStorage.getItem(K.session)),
    /* Met à jour le profil d'une coopérative (nom, région, présentation, photo, WhatsApp, site web) */
    update(id, patch) {
      const all = coops(); const i = all.findIndex(c => c.id === id); if (i < 0) return null;
      all[i] = { ...all[i], ...patch };
      try { localStorage.setItem(K.coops, JSON.stringify(all)); } catch (e) { return null; }
      return all[i];
    },
    /* Ajoute les coopératives locales (et leurs produits) à l'objet COOPS de data.js */
    mergeInto(target) {
      const prods = read(K.products);
      coops().forEach(c => {
        target['u-' + c.id] = { n: c.name, loc: c.region, wa: c.wa || undefined, site: c.site || undefined, img: c.image || undefined, d: { fr: c.story || '', ar: c.story || '', en: c.story || '' }, dynamic: true,
          products: prods.filter(p => p.coopId === c.id).map(p => ({ id: 'u' + c.id + '-' + p.id, cat: p.categorie, fr: p.nom, ar: p.nom, en: p.nom,
            price: p.prix, size: p.unite || '', desc: { fr: p.details || '', en: p.details || '' }, images: p.image ? [p.image] : [], dynamic: true })) };
      });
    }
  };
})();
if (typeof COOPS !== 'undefined') AgriStore.mergeInto(COOPS);
