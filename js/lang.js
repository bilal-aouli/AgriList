/* AgriLink — langue partagée FR / AR / EN pour index.html, about.html, contact.html.
   La langue choisie est mémorisée (localStorage 'agrilink-language') et partagée avec produits.js et coop.js:
   on la choisit une fois, elle s'applique sur toutes les pages. Pour traduire un nouveau texte: ajouter une ligne
   dans D (clé = texte français exact de la page → [arabe, anglais]). */
const AgriLang = (() => {
  const KEY = 'agrilink-language', OK = ['fr', 'ar', 'en'], IDX = { ar: 0, en: 1 };
  const D = {
    'Explorer les coopératives': ['استكشف التعاونيات', 'Explore the cooperatives'],
    'Les coopératives à découvrir': ['تعاونيات للاكتشاف', 'Cooperatives to discover'],
    'Des acteurs locaux engagés pour une agriculture solidaire.': ['فاعلون محليون ملتزمون بفلاحة تضامنية.', 'Local players committed to solidarity-based agriculture.'],
    'Voir toutes les coopératives': ['عرض كل التعاونيات', 'See all cooperatives'],
    'Coopérative': ['تعاونية', 'Cooperative'],
    'Nos produits locaux': ['منتجاتنا المحلية', 'Our local products'],
    'Une richesse de produits du terroir, directement des coopératives.': ['ثروة من منتجات الأرض، مباشرة من التعاونيات.', 'A wealth of local products, straight from the cooperatives.'],
    'Voir tous les produits': ['عرض كل المنتجات', 'See all products'],
    'Une plateforme qui rapproche les producteurs et les consommateurs.': ['منصة تقرّب بين المنتجين والمستهلكين.', 'A platform that brings producers and consumers closer.'],
    'AgriLink est une initiative solidaire qui soutient les coopératives et les petits producteurs de la région Souss-Massa, en leur offrant une vitrine digitale pour valoriser leurs produits.': ['AgriLink مبادرة تضامنية تدعم التعاونيات وصغار المنتجين بجهة سوس ماسة، وتمنحهم واجهة رقمية لتثمين منتجاتهم.', 'AgriLink is a solidarity initiative supporting cooperatives and small producers in the Souss-Massa region, giving them a digital showcase for their products.'],
    'En savoir plus': ['اعرف المزيد', 'Learn more'],
    'Vous êtes une coopérative ou vous avez une question ?': ['هل أنت تعاونية أو لديك سؤال؟', 'Are you a cooperative or do you have a question?'],
    'Inscrire ma coopérative': ['سجّل تعاونيتي', 'Register my cooperative'],
    'Nous contacter': ['تواصل معنا', 'Contact us'],
    'Agadir, Souss-Massa': ['أكادير، سوس ماسة', 'Agadir, Souss-Massa'],
    "À propos d'AgriLink": ['عن AgriLink', 'About AgriLink'],
    'Connecter les coopératives, valoriser les communautés locales': ['ربط التعاونيات وتمكين المجتمعات المحلية', 'Connecting cooperatives, empowering local communities'],
    'Notre mission': ['مهمتنا', 'Our Mission'],
    'Chez AgriLink, nous croyons au pouvoir de la coopération locale. Notre mission est de connecter les coopératives et les producteurs locaux de Souss-Massa avec les clients, grâce à une plateforme simple, fiable et moderne.': ['في AgriLink نؤمن بقوة التعاون المحلي. مهمتنا ربط التعاونيات والمنتجين المحليين في سوس ماسة بالزبناء عبر منصة بسيطة وموثوقة وعصرية.', 'At AgriLink, we believe in the power of local cooperation. Our mission is to connect cooperatives and local producers in Souss-Massa with customers, through a simple, trustworthy and modern platform.'],
    'Notre vision': ['رؤيتنا', 'Our Vision'],
    'Construire un écosystème connecté et prospère pour Souss-Massa, où les produits locaux atteignent chaque foyer et où les coopératives grandissent ensemble.': ['بناء منظومة مترابطة ومزدهرة لسوس ماسة، تصل فيها المنتجات المحلية إلى كل بيت وتنمو فيها التعاونيات معا.', 'To build a connected and prosperous ecosystem for Souss-Massa, where local products reach every home and cooperatives grow stronger together.'],
    'Nos valeurs': ['قيمنا', 'Our Values'],
    'Confiance': ['الثقة', 'Trust'],
    '& transparence': ['والشفافية', '& Transparency'],
    'Coopération': ['التعاون', 'Cooperation'],
    '& solidarité': ['والتضامن', '& Solidarity'],
    'Développement local': ['التنمية المحلية', 'Local Development'],
    '& durabilité': ['والاستدامة', '& Sustainability'],
    'Qualité': ['الجودة', 'Quality'],
    '& excellence': ['والتميز', '& Excellence'],
    'Notre engagement': ['التزامنا', 'Our Commitment'],
    'Nous nous engageons à soutenir les coopératives locales, promouvoir les produits régionaux et contribuer au développement durable de Souss-Massa et du Maroc.': ['نلتزم بدعم التعاونيات المحلية والترويج للمنتجات الجهوية والمساهمة في التنمية المستدامة لسوس ماسة والمغرب.', 'We are committed to supporting local cooperatives, promoting regional products, and contributing to the sustainable development of Souss-Massa and Morocco.'],
    'Nous sommes là pour vous aider ! Contactez-nous pour toute question ou assistance.': ['نحن هنا لمساعدتكم! تواصلوا معنا لأي سؤال أو مساعدة.', "We're here to help! Get in touch with us for any question or support."],
    'Remplissez le formulaire ci-dessous, nous vous répondrons dans les plus brefs délais.': ['املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن.', "Fill out the form below, and we'll get back to you as soon as possible."],
    'Votre nom': ['اسمك', 'Your Name'],
    'Votre email': ['بريدك الإلكتروني', 'Your Email'],
    'Votre téléphone (optionnel)': ['هاتفك (اختياري)', 'Your Phone (Optional)'],
    'Sujet': ['الموضوع', 'Subject'],
    'Question générale': ['سؤال عام', 'General question'],
    'Commande ou produit': ['طلب أو منتج', 'Order or product'],
    'Autre': ['آخر', 'Other'],
    'Votre message...': ['رسالتك...', 'Your Message...'],
    'Notre localisation': ['موقعنا', 'Our Location'],
    'Appelez-nous': ['اتصل بنا', 'Call Us'],
    'Du lundi au vendredi, 9h - 18h': ['من الاثنين إلى الجمعة، 9h - 18h', 'Mon - Fri, 9am - 6pm'],
    'WhatsApp': ['واتساب', 'WhatsApp'],
    'Discutez directement avec nous': ['تحدث معنا مباشرة', 'Chat with us directly'],
    'Écrivez-nous': ['راسلنا', 'Email Us'],
    'Grandissons ensemble': ['لننمو معا', "Let's Grow Together"],
    'Votre soutien aide les coopératives locales à prospérer et fait découvrir le meilleur de Souss-Massa à tous.': ['دعمكم يساعد التعاونيات المحلية على الازدهار ويعرّف الجميع بأفضل ما في سوس ماسة.', 'Your support helps local cooperatives thrive and brings the best of Souss-Massa to everyone.'],
    'Découvrir les coopératives': ['اكتشف التعاونيات', 'Explore Our Cooperatives'],
    'Ensemble pour une économie locale plus forte': ['معا لاقتصاد محلي أقوى', 'Together for a stronger local economy'],
    '© 2026 AgriLink. Tous droits réservés.': ['© 2026 AgriLink. جميع الحقوق محفوظة.', '© 2026 AgriLink. All rights reserved.'],
    /* navigation / commun */
    'Accueil': ['الرئيسية', 'Home'], 'Coopératives': ['التعاونيات', 'Cooperatives'], 'Produits': ['المنتوجات', 'Products'], 'À propos': ['من نحن', 'About'],
    'Contact': ['اتصل بنا', 'Contact'], 'Contactez-nous': ['اتصل بنا', 'Contact us'], 'Nous rejoindre': ['انضم إلينا', 'Join us'], 'Menu': ['القائمة', 'Menu'],
    'Souss-Massa': ['سوس ماسة', 'Souss-Massa'], '📍 Souss-Massa, Maroc': ['📍 سوس ماسة، المغرب', '📍 Souss-Massa, Morocco'],
    'AgriLink — Accueil | Produits des coopératives de Souss-Massa': ['AgriLink — الرئيسية | منتوجات تعاونيات سوس ماسة', 'AgriLink — Home | Souss-Massa cooperatives’ products'],
    /* index */
    'Souss-Massa • Maroc': ['سوس ماسة • المغرب', 'Souss-Massa • Morocco'], 'Bienvenue chez': ['مرحبا بكم في', 'Welcome to'],
    'Découvrez les coopératives et les produits locaux de la région Souss-Massa.': ['اكتشف تعاونيات ومنتوجات جهة سوس ماسة المحلية.', 'Discover the cooperatives and local products of the Souss-Massa region.'],
    'Découvrir les produits': ['اكتشف المنتوجات', 'Discover products'], 'Rejoindre en tant que coopérative': ['انضم كتعاونية', 'Join as a cooperative'],
    '+12k Clients satisfaits': ['+12 ألف زبون راض', '+12k satisfied customers'], '100% Produits locaux': ['100% منتوجات محلية', '100% local products'],
    'Directement des coopératives': ['مباشرة من التعاونيات', 'Straight from the cooperatives'], 'Terroir authentique de Souss-Massa': ['أرض سوس ماسة الأصيلة', 'Authentic terroir of Souss-Massa'],
    'Commande directe via WhatsApp': ['طلب مباشر عبر واتساب', 'Order directly via WhatsApp'], 'Producteurs vérifiés': ['منتجون موثوقون', 'Verified producers'],
    'Nos catégories': ['فئاتنا', 'Our categories'], 'Explorez notre richesse locale': ['اكتشف خيراتنا المحلية', 'Explore our local richness'],
    'Des produits authentiques, issus de notre terroir et du savoir-faire de nos coopératives.': ['منتوجات أصيلة من أرضنا ومن خبرة تعاونياتنا.', 'Authentic products from our land and our cooperatives’ know-how.'],
    '🍯 Miel': ['🍯 العسل', '🍯 Honey'], '🥜 Amlou': ['🥜 أملو', '🥜 Amlou'], '🫒 Huile d\'argan': ['🫒 زيت أركان', '🫒 Argan oil'], '🥬 Légumes': ['🥬 الخضر', '🥬 Vegetables'], '🍊 Agrumes': ['🍊 الحوامض', '🍊 Citrus'],
    'Miel': ['العسل', 'Honey'], 'Huile d\'argan': ['زيت أركان', 'Argan oil'], 'Légumes': ['الخضر', 'Vegetables'], 'Agrumes': ['الحوامض', 'Citrus'],
    'Voir tous les produits →': ['عرض كل المنتوجات ←', 'View all products →'], 'Nos coopératives,': ['تعاونياتنا،', 'Our cooperatives,'], 'notre force': ['قوتنا', 'our strength'],
    'Nos coopératives': ['تعاونياتنا', 'Our cooperatives'], 'Des acteurs engagés pour un terroir durable': ['فاعلون ملتزمون من أجل أرض مستدامة', 'Committed players for a sustainable terroir'],
    'Découvrez les coopératives de Souss-Massa et leur histoire, entre tradition et innovation.': ['اكتشف تعاونيات سوس ماسة وتاريخها بين الأصالة والابتكار.', 'Discover the Souss-Massa cooperatives and their story, between tradition and innovation.'],
    'Produits locaux': ['منتوجات محلية', 'Local products'], 'Région': ['الجهة', 'Region'], 'Découvrir nos coopératives →': ['اكتشف تعاونياتنا ←', 'Discover our cooperatives →'],
    'Nos produits phares': ['منتوجاتنا المميزة', 'Our featured products'], 'Le meilleur de notre terroir': ['أفضل ما في أرضنا', 'The best of our terroir'],
    'Goûtez l\'authenticité des produits locaux de Souss-Massa.': ['تذوق أصالة منتوجات سوس ماسة المحلية.', 'Taste the authenticity of Souss-Massa’s local products.'],
    'Voir plus de produits →': ['عرض المزيد من المنتوجات ←', 'See more products →'], 'Comment ça marche ?': ['كيف يعمل؟', 'How does it work?'],
    'Une plateforme simple et utile pour tous': ['منصة بسيطة ومفيدة للجميع', 'A simple and useful platform for everyone'], 'Explorez': ['استكشف', 'Explore'],
    'les coopératives et les produits': ['التعاونيات والمنتوجات', 'the cooperatives and products'], 'Contactez': ['تواصل', 'Contact'], 'directement via WhatsApp': ['مباشرة عبر واتساب', 'directly via WhatsApp'],
    'Soutenez': ['ادعم', 'Support'], 'le terroir de Souss-Massa': ['أرض سوس ماسة', 'the terroir of Souss-Massa'], 'Rejoignez la communauté AgriLink': ['انضم إلى مجتمع AgriLink', 'Join the AgriLink community'],
    'Ensemble, valorisons notre terroir et soutenons nos coopératives.': ['معا نثمّن أرضنا وندعم تعاونياتنا.', 'Together, let’s promote our terroir and support our cooperatives.'],
    'Inscrire ma coopérative →': ['سجّل تعاونيتي ←', 'Register my cooperative →'], 'AgriLink — Le lien entre nos coopératives et notre terroir.': ['AgriLink — حلقة الوصل بين تعاونياتنا وأرضنا.', 'AgriLink — The link between our cooperatives and our terroir.'],
    'Liens rapides': ['روابط سريعة', 'Quick links'], 'Suivez-nous': ['تابعنا', 'Follow us'], '© 2025 AgriLink. Tous droits réservés.': ['© 2025 AgriLink. جميع الحقوق محفوظة.', '© 2025 AgriLink. All rights reserved.'],
    'Agriculteur de Souss-Massa avec panier de légumes frais': ['فلاح من سوس ماسة بسلة خضر طرية', 'Souss-Massa farmer with a basket of fresh vegetables'], 'Paysage de Souss-Massa': ['مشهد من سوس ماسة', 'Souss-Massa landscape'],
    '🥬 Produits agricoles': ['🥬 منتجات فلاحية', '🥬 Farm products'], '🐓 Volaille': ['🐓 الدواجن', '🐓 Poultry'], '🐑 Élevage': ['🐑 تربية الماشية', '🐑 Livestock'], '🧼 Savon': ['🧼 الصابون', '🧼 Soap'],
    'Produits agricoles': ['منتجات فلاحية', 'Farm products'], 'Volaille': ['الدواجن', 'Poultry'], 'Savon': ['الصابون', 'Soap'],
    'Jeune agriculteur de Souss-Massa avec une caisse de produits locaux (miel, amlou, huile d\'argan)': ['شاب فلاح من سوس ماسة بصندوق منتوجات محلية (عسل، أملو، زيت أركان)', 'Young Souss-Massa farmer with a crate of local products (honey, amlou, argan oil)'],
    /* rendu dynamique (script.js) */
    'Sur demande': ['عند الطلب', 'On request'], 'DH': ['درهم', 'MAD'], 'produit': ['منتوج', 'product'], 'produits': ['منتوجات', 'products'],
    'Aucune coopérative inscrite pour le moment': ['لا توجد تعاونية مسجلة حاليا', 'No cooperative registered yet'],
    'Les coopératives de Souss-Massa apparaîtront ici dès qu\'elles seront ajoutées.': ['ستظهر تعاونيات سوس ماسة هنا بمجرد إضافتها.', 'Souss-Massa cooperatives will appear here as soon as they are added.'],
    'Aucun produit pour le moment': ['لا توجد منتوجات حاليا', 'No products yet'], 'Les produits des coopératives apparaîtront ici dès qu\'ils seront ajoutés.': ['ستظهر منتوجات التعاونيات هنا بمجرد إضافتها.', 'Cooperative products will appear here as soon as they are added.'],
    /* about */
    'À propos - AgriLink': ['من نحن - AgriLink', 'About - AgriLink'], 'Région Souss-Massa, Maroc': ['جهة سوس ماسة، المغرب', 'Souss-Massa region, Morocco'],
    '« Ensemble pour une agriculture durable au Souss-Massa »': ['« معا من أجل فلاحة مستدامة بسوس ماسة »', '« Together for sustainable agriculture in Souss-Massa »'], 'À propos de AgriLink': ['عن AgriLink', 'About AgriLink'],
    'Une plateforme au service de': ['منصة في خدمة', 'A platform serving'], 'l\'agriculture locale': ['الفلاحة المحلية', 'local agriculture'],
    'est une plateforme web qui rassemble les coopératives et les producteurs locaux de la région': ['منصة إلكترونية تجمع التعاونيات والمنتجين المحليين بجهة', 'is a web platform that brings together cooperatives and local producers of the'],
    'Souss-Massa au Maroc': ['سوس ماسة بالمغرب', 'Souss-Massa region in Morocco'], ', et leur permet de présenter leurs coopératives et leurs produits :': ['، وتتيح لهم عرض تعاونياتهم ومنتوجاتهم :', ', and lets them showcase their cooperatives and products:'],
    'Amlou': ['أملو', 'Amlou'], '& Miel': ['& العسل', '& Honey'], 'du terroir': ['المحلية', 'local'], 'agricoles': ['الفلاحية', 'agricultural'], 'Volailles': ['الدواجن', 'Poultry'], 'Élevage': ['تربية الماشية', 'Livestock'], 'Chevaux': ['الخيول', 'Horses'],
    'Et bien': ['وأكثر', 'And much'], 'plus encore': ['من ذلك بكثير', 'more'], 'Notre objectif': ['هدفنا', 'Our goal'],
    'Faciliter la mise en relation entre les coopératives et les clients, et permettre aux consommateurs de trouver des produits locaux de qualité et de contacter directement les coopératives via WhatsApp.': ['تسهيل التواصل بين التعاونيات والزبناء، ومساعدة المستهلكين على إيجاد منتوجات محلية ذات جودة والتواصل مباشرة مع التعاونيات عبر واتساب.', 'Make it easier to connect cooperatives and customers, help consumers find quality local products and contact cooperatives directly via WhatsApp.'],
    'Agriculteur coopérative Souss-Massa': ['فلاح تعاونية بسوس ماسة', 'Souss-Massa cooperative farmer'],
    '© 2026 AgriLink — Connecter • Valoriser • Développer | Souss-Massa, Maroc': ['© 2026 AgriLink — ربط • تثمين • تطوير | سوس ماسة، المغرب', '© 2026 AgriLink — Connect • Promote • Develop | Souss-Massa, Morocco'],
    /* contact */
    'Contactez-nous - AgriLink': ['اتصل بنا - AgriLink', 'Contact us - AgriLink'], 'Une question ? Une demande ?': ['سؤال؟ طلب؟', 'A question? A request?'], 'Notre équipe est à votre écoute !': ['فريقنا رهن إشارتكم!', 'Our team is here to listen!'],
    'Du lundi au vendredi • 9h - 18h': ['من الإثنين إلى الجمعة • 9س - 18س', 'Monday to Friday • 9am - 6pm'], 'Réponse sous 24h': ['الرد خلال 24 ساعة', 'Reply within 24h'], 'Souss-Massa, Maroc': ['سوس ماسة، المغرب', 'Souss-Massa, Morocco'],
    'Région Agadir': ['منطقة أكادير', 'Agadir area'], 'Envoyez-nous un message': ['أرسل لنا رسالة', 'Send us a message'], 'Envoyer le message': ['إرسال الرسالة', 'Send message'],
    'Merci ! Votre message a bien été envoyé à l\'équipe AgriLink.': ['شكرا! تم إرسال رسالتك إلى فريق AgriLink.', 'Thank you! Your message has been sent to the AgriLink team.'],
    '« AgriLink... Plus proche de vous ! Cultivons ensemble un avenir durable »': ['« AgriLink... أقرب إليكم! لنزرع معا مستقبلا مستداما »', '« AgriLink... Closer to you! Let’s grow a sustainable future together »'],
    'Votre nom *': ['اسمك *', 'Your name *'], 'Votre email *': ['بريدك الإلكتروني *', 'Your email *'], 'Objet *': ['الموضوع *', 'Subject *'], 'Votre message *': ['رسالتك *', 'Your message *']
  };
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const get = () => { try { const v = localStorage.getItem(KEY); return OK.includes(v) ? v : 'fr'; } catch (e) { return 'fr'; } };
  const tr = (fr, l = get()) => { const e = D[norm(fr)]; return e && l !== 'fr' ? e[IDX[l]] : fr; };
  const ATTRS = ['placeholder', 'alt', 'title', 'aria-label']; let title0 = null;
  function apply(root = document.body) {
    const l = get();
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (title0 === null) title0 = document.title; document.title = tr(title0, l);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n; while ((n = w.nextNode())) {
      if (n.__fr === undefined) n.__fr = n.nodeValue;
      const k = norm(n.__fr), e = D[k]; if (!k || !e) continue;
      const m = n.__fr.match(/^(\s*)[\s\S]*?(\s*)$/);
      n.nodeValue = l === 'fr' ? n.__fr : m[1] + e[IDX[l]] + m[2];
    }
    root.querySelectorAll('[placeholder],[alt],[title],[aria-label]').forEach(el => ATTRS.forEach(a => {
      if (!el.hasAttribute(a)) return; const ds = 'fr' + a.replace('-', '');
      if (el.dataset[ds] === undefined) el.dataset[ds] = el.getAttribute(a);
      el.setAttribute(a, tr(el.dataset[ds], l));
    }));
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
  }
  function set(l) {
    if (!OK.includes(l)) return; try { localStorage.setItem(KEY, l); } catch (e) { }
    apply(); window.dispatchEvent(new CustomEvent('agrilang', { detail: l }));
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) set(b.dataset.lang); });
  document.addEventListener('DOMContentLoaded', () => apply());
  return { get, set, tr, apply, keys: () => Object.keys(D) };
})();
