/**
 * AgriLink — script.js
 * Page d'accueil Front-office
 * Lit les données depuis data.js (COOPS), partagées avec produits.html
 * Affiche un Empty State si aucune donnée n'est présente
 */

/* ============================================
   INITIALISATION
   ============================================ */
document.addEventListener("DOMContentLoaded", initPage);

/**
 * Point d'entrée principal
 * Lance le rendu des sections dynamiques
 */
function initPage() {
  setCounts();
  renderCooperatives();
  renderProducts();
  setupCardLinks();
  setupMobileMenu();
  setupSmoothScroll();
  AgriLang.apply();
}

/* Changement de langue: on re-génère les blocs dynamiques */
window.addEventListener("agrilang", () => { setCounts(); renderCooperatives(); renderProducts(); AgriLang.apply(); });

/* ============================================
   DONNÉES (data.js : COOPS)
   Une nouvelle coopérative ou un nouveau produit ajouté
   dans data.js apparaît ici automatiquement.
   ============================================ */
const curLang = () => AgriLang.get();
const tr = (t) => AgriLang.tr(t);
const pname = (p) => p[curLang()] || p.fr;
const DATA = typeof COOPS !== "undefined" ? COOPS : {};
const FALLBACK_COOP = "images/coop-default.jpg";
const FALLBACK_PRODUCT = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80";

/** Tous les produits de toutes les coopératives */
function allProducts() {
  return Object.entries(DATA).flatMap(([key, c]) =>
    (c.products || []).map((p) => ({ ...p, coopKey: key, coopName: c.n, loc: c.loc }))
  );
}

/** Produits phares: ceux marqués featured:true, sinon les 4 derniers ajoutés */
function featuredProducts() {
  const all = allProducts();
  const flagged = all.filter((p) => p.featured);
  return (flagged.length ? flagged : all.slice(-4).reverse()).slice(0, 8);
}

/** Compteurs réels (coopératives / produits) */
function setCounts() {
  const n = { coops: Object.keys(DATA).length, products: allProducts().length };
  document.querySelectorAll("[data-count]").forEach((el) => {
    el.textContent = n[el.dataset.count];
  });
}

/** Un clic sur un élément [data-href] ouvre la page produits correspondante */
function setupCardLinks() {
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-href]");
    if (t) location.href = t.dataset.href;
  });
}

/* ============================================
   RENDER COOPÉRATIVES
   ============================================ */
function renderCooperatives() {
  const container = document.getElementById("coopsContainer");
  if (!container) return;

  const entries = Object.entries(DATA);
  if (entries.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🏡</div>
        <h3>${tr("Aucune coopérative inscrite pour le moment")}</h3>
        <p>${tr("Les coopératives de Souss-Massa apparaîtront ici dès qu'elles seront ajoutées.")}</p>
      </div>`;
    return;
  }

  container.innerHTML = entries
    .slice(0, 4)
    .map(([key, c]) => {
      const count = (c.products || []).length;
      const desc = (c.d && (c.d[curLang()] || c.d.fr)) || "";
      return `
      <article class="coop-card" data-href="produits.html#c-${escapeHtml(key)}" style="cursor:pointer">
        <div class="coop-card-img">
          <img src="${escapeHtml(c.img || c.logo || FALLBACK_COOP)}" alt="${escapeHtml(c.n)}" loading="lazy"
               onerror="this.onerror=null;this.src='${FALLBACK_COOP}'" />
          <span class="coop-badge">${tr("Coopérative")}</span>
        </div>
        <div class="coop-card-body">
          <h3>${escapeHtml(c.n)}</h3>
          <div class="coop-card-region"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(c.loc || "Souss-Massa")}</div>
          ${desc ? `<p class="coop-card-desc">${escapeHtml(desc)}</p>` : ""}
        </div>
      </article>`;
    })
    .join("");
}

/* ============================================
   RENDER PRODUITS PHARES
   ============================================ */
function renderProducts() {
  const container = document.getElementById("productsContainer");
  if (!container) return;

  const products = featuredProducts();
  if (products.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h3>${tr("Aucun produit pour le moment")}</h3>
        <p>${tr("Les produits des coopératives apparaîtront ici dès qu'ils seront ajoutés.")}</p>
      </div>`;
    return;
  }

  container.innerHTML = products
    .map((p) => {
      const href = `produits.html#p-${encodeURIComponent(p.id)}`;
      const src = (p.images && p.images[0]) || `images/products/${p.id}.jpg`;
      return `
      <article class="product-card" data-href="${href}" style="cursor:pointer">
        <div class="product-img"${DATA[p.coopKey] && (DATA[p.coopKey].ratio || DATA[p.coopKey].bg) ? ` style="${DATA[p.coopKey].ratio ? `aspect-ratio:${DATA[p.coopKey].ratio};` : ""}${DATA[p.coopKey].bg ? `background:${DATA[p.coopKey].bg}` : ""}"` : ""}>
          <img src="${escapeHtml(src)}" alt="${escapeHtml(pname(p))}" loading="lazy"
               onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT}'" />
          <span class="product-region">📍 ${escapeHtml(p.loc || "Souss-Massa")}</span>
        </div>
        <div class="product-body">
          <h3>${escapeHtml(pname(p))}</h3>
          <div class="product-price">${formatPrice(p.price)}</div>
          <div class="product-footer">
            <span style="font-size:13px;color:var(--text-light)">${escapeHtml(p.coopName)}</span>
            <button class="btn-voir" data-href="${href}" aria-label="Voir ${escapeHtml(pname(p))}" title="Voir">→</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

/* ============================================
   HELPERS
   ============================================ */

/**
 * Échappe les caractères HTML pour éviter XSS
 */
function escapeHtml(str) {
  if (typeof str !== "string") return "";
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Formate le prix (ajoute MAD si nombre)
 */
function formatPrice(price) {
  if (price === null || price === undefined || price === "") {
    return tr("Sur demande");
  }
  if (typeof price === "number") {
    return `${price} ${tr("DH")}`;
  }
  return String(price);
}

/* ============================================
   MENU MOBILE
   ============================================ */
function setupMobileMenu() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (!burger || !nav) return;
  burger.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll(".nav-link").forEach((l) => l.addEventListener("click", () => nav.classList.remove("open")));
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}