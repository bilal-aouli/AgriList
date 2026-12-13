/* ==========================================================================
   AgriLink: DONNÉES. C'est le SEUL fichier à modifier pour le contenu.
   ==========================================================================

   AJOUTER UNE COOPÉRATIVE (avec ses produits): copiez un bloc complet ci-dessous,
   changez la clé (ex: "nouvelle") puis remplissez ses champs. Ses produits
   apparaissent AUTOMATIQUEMENT: catalogue, filtres, recherche, pages détail,
   liste des coopératives et liens WhatsApp du pied de page.

   Champs coopérative:
     n (nom) · loc (texte affiché) · site · tel · wa (n° WhatsApp sans +)
     place: { prov, commune }  → "prov" = id dans places.js (ex: "chtouka"), "commune" = nom exact
     dl (livraison) · d (description) : objets { fr, ar, en }
     logo (optionnel): "images/coops/nom.png"
     img (photo de la carte sur l'accueil): "images/coops/nom.jpg"

   Champs produit (dans "products"):
     id (UNIQUE, sans espaces) · cat (clé de CATS plus bas) · fr / ar / en (noms) · price (null = sur demande)
     size (format) · oldPrice (ancien prix) · desc { fr, en }
     featured: true → le produit est affiché sur la page d'accueil (sinon: les 4 derniers ajoutés)
     variants: [["250 g", 140], ["500 g", 260]] + defaultVariant (index de départ)

   IMAGES: deux façons.
     1) Sans rien modifier ici: déposez le fichier dans images/products/ avec le NOM DE L'ID
        → images/products/bio-oil.jpg  (et bio-oil-2.jpg, bio-oil-3.jpg pour la galerie).
     2) Ou ajoutez à un produit:  images: ["chemin/photo1.jpg", "chemin/photo2.jpg"]
     Sans image, l'emoji de la catégorie s'affiche.
   ========================================================================== */

/* Photo d'en-tête (optionnel), ex: 'images/hero.jpg' */
const HERO_IMG = '';/* mets ici le nom de ta photo, ex: 'photo.jpg' */

/* Catégories: clé: [emoji, FR, AR, EN]. Ajoutez-en une ici pour l'utiliser dans les produits. */
const CATS = { honey: ['🍯', 'Miel', 'العسل', 'Honey'], amlou: ['🥜', 'Amlou', 'أملو', 'Amlou'], oil: ['🫒', 'Huiles naturelles', 'الزيوت الطبيعية', 'Natural oils'], butter: ['🧈', 'Beurres naturels', 'الزبدات الطبيعية', 'Natural butters'], food: ['🍪', 'Produits alimentaires traditionnels', 'منتجات غذائية تقليدية', 'Traditional foods'], soap: ['🧼', 'Savons et cosmétiques naturels', 'الصابون ومستحضرات التجميل', 'Natural soaps & cosmetics'], farm: ['🐓', 'Produits agricoles et élevage', 'منتجات فلاحية وتربية', 'Farm products & livestock'], plant: ['🌱', 'Plantes et matériel agricole', 'نباتات ومعدات فلاحية', 'Plants & farm equipment'] };

const COOPS = {
  bio: {
    n: "BIONTMAZIRT",
    fit: "cover",
    ratio: "4/5",
    bg: "#fff",
    img: "images/coops/biontmazirt.jpg",
    loc: "Souss-Massa",
    site: "http://biontmazirt.com",
    d: {"fr":"Coopérative féminine créée en 2015.","ar":"تعاونية نسائية تأسست سنة 2015.","en":"Women’s cooperative founded in 2015."},
    products: [
      { id: "bio-h-euph", images: ["images/products/bio-miel-euphorbe.png"], cat: "honey", fr: "Miel d’euphorbe", ar: "عسل الدغموس", en: "Euphorbia honey", price: 299, variants: [["250 g",null],["500 g",null],["1 kg",299]], defaultVariant: 2, desc: {"fr":"ça pique un peu !","en":"a little spicy!"} },
      { id: "bio-h-orig", images: ["images/products/bio-miel-origan.png"], cat: "honey", fr: "Miel d’origan", ar: "عسل البردقوش", en: "Oregano honey", price: 349, variants: [["250 g",null],["500 g",null],["1 kg",349]], defaultVariant: 2, desc: {"fr":"très aromatique","en":"very aromatic"} },
      { id: "bio-h-chard", images: ["images/products/bio-miel-chardon.png"], cat: "honey", fr: "Miel de chardon", ar: "عسل الشوك", en: "Thistle honey", price: 249, variants: [["250 g",null],["500 g",null],["1 kg",249]], defaultVariant: 2, desc: {"fr":"doux, pour tous les jours","en":"mild, for every day"} },
      { id: "bio-h-oran", images: ["images/products/bio-miel-orange.png"], cat: "honey", fr: "Miel d’orange", ar: "عسل البرتقال", en: "Orange honey", price: 80, variants: [["250 g",null],["500 g",null],["1 kg",80]], defaultVariant: 2, desc: {"fr":"le plus doux","en":"the sweetest"} },
      { id: "bio-h-arg", images: ["images/products/bio-miel-argan.png"], cat: "honey", fr: "Miel d’argan", ar: "عسل أركان", en: "Argan honey", price: 250, variants: [["250 g",null],["500 g",null],["1 kg",250]], defaultVariant: 2, desc: {"fr":"ambré & tout rond","en":"amber & well-rounded"} },
      { id: "bio-h-herb", images: ["images/products/bio-miel-herbes.png"], cat: "honey", fr: "Miel d’herbes", ar: "عسل الأعشاب", en: "Herb honey", price: 120, variants: [["250 g",null],["500 g",null],["1 kg",120]], defaultVariant: 2, desc: {"fr":"les fleurs du printemps","en":"spring flowers"} },
      { id: "bio-h-multi", images: ["images/products/bio-miel-multifleurs.png"], cat: "honey", fr: "Miel multi-fleurs", ar: "عسل متعدد الأزهار", en: "Multi-flower honey", price: 120, variants: [["250 g",null],["500 g",null],["1 kg",120]], defaultVariant: 2, desc: {"fr":"le miel à tout faire","en":"the all-purpose honey"} },
      { id: "bio-h-euca", images: ["images/products/bio-miel-eucalyptus.png"], cat: "honey", fr: "Miel d’eucalyptus", ar: "عسل الأوكالبتوس", en: "Eucalyptus honey", price: 120, variants: [["250 g",null],["500 g",null],["1 kg",120]], defaultVariant: 2, desc: {"fr":"boisé, tout en fraîcheur","en":"woody and fresh"} },
      { id: "bio-h-carb", images: ["images/products/bio-miel-caroubier.png"], cat: "honey", fr: "Miel caroubier", ar: "عسل الخروب", en: "Carob honey", price: 150, variants: [["250 g",null],["500 g",null],["1 kg",150]], defaultVariant: 2, desc: {"fr":"corsé, cacao & caramel","en":"robust, cocoa & caramel"} },
      { id: "bio-h-thym", images: ["images/products/bio-miel-thym.png"], cat: "honey", fr: "Miel de thym", ar: "عسل الزعتر", en: "Thyme honey", price: 399, variants: [["250 g",null],["500 g",null],["1 kg",399]], defaultVariant: 2, desc: {"fr":"chaleureux & parfumé","en":"warm & fragrant"}, featured: true },
      { id: "bio-h-foug", images: ["images/products/bio-miel-fougere.png"], cat: "honey", fr: "Miel de fougère", ar: "عسل السرخس", en: "Fern honey", price: 249, variants: [["250 g",null],["500 g",null],["1 kg",249]], defaultVariant: 2, desc: {"fr":"sombre & boisé","en":"dark & woody"} },
      { id: "bio-h-zak", images: ["images/products/bio-miel-zakoum.png"], cat: "honey", fr: "Miel d’euphorbe Zakoum", ar: "عسل الدغموس زاكوم", en: "Zakoum euphorbia honey", price: 300, variants: [["500 g",null],["1 kg",300]], defaultVariant: 1, desc: {"fr":"du caractère","en":"with character"} },
      { id: "bio-h-jujb", images: ["images/products/bio-miel-jujubier.png"], cat: "honey", fr: "Miel de jujubier", ar: "عسل السدر", en: "Jujube honey", price: 199, variants: [["250 g",null],["500 g",null],["1 kg",199]], defaultVariant: 2, desc: {"fr":"riche, notes de caramel","en":"rich, caramel notes"} },
      { id: "bio-h-rayon", images: ["images/products/bio-miel-rayon.png"], cat: "honey", fr: "Miel de rayon", ar: "عسل بقرص الشمع", en: "Honeycomb honey", price: 150, variants: [["250 g",null],["500 g",null],["1 kg",150]], defaultVariant: 2, desc: {"fr":"avec sa cire, à mâcher","en":"with its wax, for chewing"} },
      { id: "bio-h-fs", images: ["images/products/bio-miel-fruits-secs.png"], cat: "honey", fr: "Miel aux fruits secs", ar: "عسل بالفواكه الجافة", en: "Honey with dried fruits", price: 230, variants: [["1 kg",230]], defaultVariant: 0, desc: {"fr":"des fruits secs dans le miel","en":"dried fruits in honey"} },
      { id: "bio-am-amand", images: ["images/products/bio-amlou-amandes-500g.png"], cat: "amlou", fr: "Amlou d’amandes", ar: "أملو باللوز", en: "Almond amlou", price: null, size: "500 g", desc: {"fr":"","en":""} },
      { id: "bio-am-cacah", images: ["images/products/bio-amlou-cacahuete-500g.png"], cat: "amlou", fr: "Amlou de cacahuète", ar: "أملو بالفول السوداني", en: "Peanut amlou", price: null, size: "500 g", desc: {"fr":"","en":""} },
      { id: "bio-am-light", images: ["images/products/bio-amlou-amandes-light.png"], cat: "amlou", fr: "Amlou d’amandes Light", ar: "أملو اللوز لايت", en: "Almond amlou Light", price: null, size: "500 g", desc: {"fr":"","en":""} },
      { id: "bio-b-kids", images: ["images/products/bio-beurre-chocolat-kids.png"], cat: "butter", fr: "Beurre de chocolat Kids", ar: "زبدة الشوكولاتة للأطفال", en: "Kids chocolate butter", price: 170, variants: [["250 g",null],["500 g",170],["1 kg",null]], defaultVariant: 1, desc: {"fr":"pour le goûter","en":"for snack time"} },
      { id: "bio-b-amand", images: ["images/products/bio-beurre-amandes.png"], cat: "butter", fr: "Beurre d’amandes", ar: "زبدة اللوز", en: "Almond butter", price: 150, variants: [["250 g",null],["500 g",150],["1 kg",null]], defaultVariant: 1, desc: {"fr":"soyeux, tout doux","en":"silky and soft"} },
      { id: "bio-b-cacah", images: ["images/products/bio-beurre-cacahuete.png"], cat: "butter", fr: "Beurre de cacahuète", ar: "زبدة الكاوكاو", en: "Peanut butter", price: 90, variants: [["250 g",null],["500 g",90],["1 kg",null]], defaultVariant: 1, desc: {"fr":"crémeux, bien grillé","en":"creamy, well roasted"} },
      { id: "bio-b-choco", images: ["images/products/bio-beurre-chocolat.png"], cat: "butter", fr: "Beurre de chocolat", ar: "زبدة الشوكولاتة", en: "Chocolate butter", price: 160, variants: [["250 g",null],["500 g",160],["1 kg",null]], defaultVariant: 1, desc: {"fr":"pour les fans de cacao","en":"for cocoa fans"} },
      { id: "bio-b-courge", images: ["images/products/bio-beurre-courge.png"], cat: "butter", fr: "Beurre de graines de courge", ar: "زبدة بذور القرع", en: "Pumpkin seed butter", price: 170, variants: [["250 g",null],["500 g",170],["1 kg",null]], defaultVariant: 1, desc: {"fr":"vert profond, toasté","en":"deep green, toasted"} },
      { id: "bio-b-noiset", images: ["images/products/bio-beurre-noisette.png"], cat: "butter", fr: "Beurre de noisette", ar: "زبدة البندق", en: "Hazelnut butter", price: 180, variants: [["250 g",null],["500 g",180],["1 kg",null]], defaultVariant: 1, desc: {"fr":"noisette grillée","en":"roasted hazelnut"} },
      { id: "bio-b-cajou", images: ["images/products/bio-beurre-cajou.png"], cat: "butter", fr: "Beurre de noix de cajou", ar: "زبدة الكاجو", en: "Cashew butter", price: 160, variants: [["250 g",null],["500 g",160],["1 kg",null]], defaultVariant: 1, desc: {"fr":"doux & crémeux","en":"soft & creamy"} },
      { id: "bio-b-pist", images: ["images/products/bio-beurre-pistache.png"], cat: "butter", fr: "Beurre de pistache", ar: "زبدة الفستق", en: "Pistachio butter", price: 300, variants: [["250 g",null],["500 g",300],["1 kg",null]], defaultVariant: 1, desc: {"fr":"lisse, vert tendre","en":"smooth, tender green"} },
      { id: "bio-oil", images: ["images/products/bio-huile-argan-alimentaire.png"], cat: "oil", fr: "Huile d’argan alimentaire", ar: "زيت أركان غذائي", en: "Culinary argan oil", price: 550, variants: [["250 ml",140],["500 ml",260],["1 L",550]], defaultVariant: 2, desc: {"fr":"torréfiée, à verser à cru","en":"roasted, to pour raw"}, featured: true },
      { id: "bio-saf", images: ["images/products/bio-safran-1g.png"], cat: "food", fr: "Véritable safran", ar: "الزعفران الحر", en: "Genuine saffron", price: 30, variants: [["1 g",30]], defaultVariant: 0, desc: {"fr":"rouge profond, intense","en":"deep red, intense"} },
    ]
  },
  ala: {
    n: "Alakhawate",
    img: "images/coops/alakhawate.jpg",
    place: {"prov":"chtouka","commune":"Aït Baha"},
    loc: "Aït Baha, Chtouka",
    site: "http://amalou.shop",
    tel: "+212 650-057796",
    wa: "212650057796",
    dl: {"fr":"Livraison 24 à 48 h · gratuite dès 500 DH","ar":"التوصيل خلال 24 إلى 48 ساعة · مجاني للطلبات فوق 500 درهم","en":"Delivery in 24–48 h · free over 500 DH"},
    d: {"fr":"Coopérative basée à Aït Baha, Chtouka.","ar":"تعاونية بآيت باها، اشتوكة.","en":"Cooperative based in Aït Baha, Chtouka."},
    products: [
      { id: "ala-am1", images: ["images/products/ala-am1.jpg"], cat: "amlou", fr: "Amlou Amandes – L’Authentique", ar: "أملو اللوز", en: "Almond amlou – The Authentic", price: 85, size: "314 g", oldPrice: 105, featured: true },
      { id: "ala-am2", images: ["images/products/ala-am2.jpg"], cat: "amlou", fr: "Amlou Amandes – L’Authentique", ar: "أملو اللوز", en: "Almond amlou – The Authentic", price: 135, size: "580 g", oldPrice: 155 },
      { id: "ala-am3", images: ["images/products/ala-am3.jpg"], cat: "amlou", fr: "Amlou Pistaches – L’Exotique", ar: "أملو الفستق", en: "Pistachio amlou – The Exotic", price: 150, size: "218 g", oldPrice: 165 },
      { id: "ala-am4", images: ["images/products/ala-amlou-dattes.jpeg"], cat: "amlou", fr: "Amlou Dattes", ar: "أملو التمر", en: "Date amlou", price: null },
      { id: "ala-am5", images: ["images/products/ala-am5.jpg"], cat: "amlou", fr: "Amlou Kids", ar: "أملو كيدز", en: "Amlou Kids", price: null },
      { id: "ala-am6", images: ["images/products/ala-am6.jpg"], cat: "amlou", fr: "Amlou Cajou", ar: "أملو الكاجو", en: "Cashew amlou", price: null },
      { id: "ala-am7", images: ["images/products/ala-am7.jpg"], cat: "amlou", fr: "Amlou Noisettes – L’Onctueux", ar: "أملو البندق", en: "Hazelnut amlou – The Creamy", price: 85, size: "218 g", oldPrice: 100 },
      { id: "ala-am8", images: ["images/products/ala-am8.jpg"], cat: "amlou", fr: "Amlou Citrouille – Le Savoureux", ar: "أملو القرع", en: "Pumpkin amlou – The Flavourful", price: 85, size: "314 g", oldPrice: 105 },
      { id: "ala-am9", images: ["images/products/ala-am9.jpg"], cat: "amlou", fr: "Amlou Amandes au goût de Sellou – L’Ancestral", ar: "أملو اللوز بطعم السلو", en: "Sellou-style almond amlou – The Ancestral", price: 95, size: "314 g", oldPrice: 125 },
      { id: "ala-am10", images: ["images/products/ala-am10.jpg"], cat: "amlou", fr: "Amlou Sésame – Le Savoureux", ar: "أملو السمسم", en: "Sesame amlou – The Flavourful", price: 55, size: "218 g", oldPrice: 70 },
      { id: "ala-am11", images: ["images/products/ala-am11.jpg"], cat: "amlou", fr: "Amlou Cacahuètes – Le Délice Gourmand", ar: "أملو الكاوكاو", en: "Peanut amlou – The Gourmet Delight", price: 65, size: "580 g", oldPrice: 85 },
      { id: "ala-pt1", images: ["images/products/ala-pt1.jpg"], cat: "food", fr: "Pâte à tartiner Pistaches – L’Exquise", ar: "معجون للدهن بالفستق", en: "Pistachio spread – The Exquisite", price: 130, size: "200 g", oldPrice: 145 },
      { id: "ala-pt2", images: ["images/products/ala-pate-cajou.jpeg"], cat: "food", fr: "Pâte à tartiner Cajou – L’Onctueuse", ar: "معجون للدهن بالكاجو", en: "Cashew spread – The Creamy", price: 75, size: "200 g", oldPrice: 95 },
      { id: "ala-pt3", images: ["images/products/ala-pt3.jpg"], cat: "food", fr: "Pâte à tartiner Sésame – L’Authentique", ar: "معجون للدهن بالسمسم", en: "Sesame spread – The Authentic", price: 50, size: "200 g", oldPrice: 65 },
      { id: "ala-pt4", images: ["images/products/ala-pt4.jpg"], cat: "food", fr: "Pâte à tartiner Citrouille – Le Savoureux", ar: "معجون للدهن بالقرع", en: "Pumpkin spread – The Flavourful", price: 55, size: "200 g", oldPrice: 70 },
      { id: "ala-pt5", images: ["images/products/ala-pate-noisettes.jpeg"], cat: "food", fr: "Pâte à tartiner Noisettes – La Classique", ar: "معجون للدهن بالبندق", en: "Hazelnut spread – The Classic", price: 80, size: "200 g", oldPrice: 95 },
      { id: "ala-pt6", images: ["images/products/ala-pt6.jpg"], cat: "food", fr: "Pâte à tartiner Amandes – L’Authentique", ar: "معجون للدهن باللوز", en: "Almond spread – The Authentic", price: 65, size: "200 g", oldPrice: 85 },
      { id: "ala-pt7", images: ["images/products/ala-pt7.jpg"], cat: "food", fr: "Pâte à tartiner Noisettes au chocolat noir – L’Intense", ar: "معجون للدهن بالبندق والشوكولاتة الداكنة", en: "Hazelnut & dark chocolate spread – The Intense", price: 85, size: "200 g", oldPrice: 105 },
      { id: "ala-pt8", images: ["images/products/ala-pt8.jpg"], cat: "food", fr: "Pâte à tartiner Cacahuètes – La Gourmande", ar: "معجون للدهن بالكاوكاو", en: "Peanut spread – The Gourmet", price: 55, size: "200 g", oldPrice: 65 },
      { id: "ala-pt9", images: ["images/products/ala-pate-amandes-choco.jpeg"], cat: "food", fr: "Pâte à tartiner Amandes au chocolat noir & caroubier – La Gourmande", ar: "معجون للدهن باللوز والشوكولاتة الداكنة والخروب", en: "Almond, dark chocolate & carob spread – The Gourmet", price: 65, size: "200 g", oldPrice: 85 },
      { id: "ala-pt10", images: ["images/products/ala-pt10.jpg"], cat: "food", fr: "Pâte à tartiner Cajou au coco – L’Onctueuse", ar: "معجون للدهن بالكاجو وجوز الهند", en: "Cashew & coconut spread – The Creamy", price: 85, size: "200 g", oldPrice: 105 },
      { id: "ala-se1", images: ["images/products/ala-se1.jpg"], cat: "food", fr: "Sellou Authentique – Amandes & Argan", ar: "سلو أصيل باللوز والأركان", en: "Authentic sellou – Almonds & Argan", price: 205, size: "1 kg", oldPrice: 295 },
      { id: "ala-se2", images: ["images/products/ala-sellou-330g.jpeg"], cat: "food", fr: "Sellou Authentique – Amandes & Argan", ar: "سلو أصيل باللوز والأركان", en: "Authentic sellou – Almonds & Argan", price: 65, size: "330 g", oldPrice: 100 },
      { id: "ala-se3", images: ["images/products/ala-sellou-700g.jpeg"], cat: "food", fr: "Sellou Authentique – Amandes & Argan", ar: "سلو أصيل باللوز والأركان", en: "Authentic sellou – Almonds & Argan", price: 175, size: "700 g", oldPrice: 195 },
    ]
  },
  tif: {
    n: "TIFAOUT",
    img: "images/coops/tifaout.jpg",
    place: {"prov":"taroudant","commune":"Talgjount"},
    loc: "Talgjount, Taroudant",
    site: "http://argtifaout.com",
    d: {"fr":"Coopérative active depuis 2004.","ar":"تعاونية نشيطة منذ 2004.","en":"Cooperative active since 2004."},
    products: [
      { id: "tif-o1", images: ["images/products/tif-o1.jpg"], cat: "oil", fr: "Huile d’argan torréfiée", ar: "زيت أركان محمص", en: "Roasted argan oil", price: 90, oldPrice: 100 },
      { id: "tif-o2", images: ["images/products/tif-o2.jpg"], cat: "oil", fr: "Huile d’argan torréfiée", ar: "زيت أركان محمص", en: "Roasted argan oil", price: 180, oldPrice: 195, featured: true },
      { id: "tif-o3", images: ["images/products/tif-o3.jpg"], cat: "oil", fr: "Huile d’argan torréfiée", ar: "زيت أركان محمص", en: "Roasted argan oil", price: 300, oldPrice: 320 },
      { id: "tif-aml", images: ["images/products/tif-aml.jpg", "images/products/tif-aml-2.jpg", "images/products/tif-aml-3.jpg"], cat: "amlou", fr: "Amlou", ar: "أملو", en: "Amlou", price: 75, variants: [["250 g",75],["550 g",120],["700 g",220]], defaultVariant: 0 },
      { id: "tif-ar", images: ["images/products/tif-ar.jpg"], cat: "soap", fr: "Arganilla Cheveux", ar: "أركانيلا للشعر", en: "Arganilla hair care", price: 130, oldPrice: 150 },
      { id: "tif-kh", images: ["images/products/tif-kh.jpg"], cat: "soap", fr: "K-Houl Beldi", ar: "كحل بلدي", en: "Beldi kohl", price: 30, size: "20 g", oldPrice: 35 },
      { id: "tif-s1", images: ["images/products/tif-s1.jpg"], cat: "soap", fr: "Savon à l’huile", ar: "صابون بزيت", en: "Oil soap", price: 40, oldPrice: 45 },
      { id: "tif-am", images: ["images/products/tif-am.jpg"], cat: "soap", fr: "Huile d’amande douce", ar: "زيت اللوز الحلو", en: "Sweet almond oil", price: 40, oldPrice: 45 },
      { id: "tif-n1", images: ["images/products/tif-n1.jpg"], cat: "soap", fr: "Huile d’argan non torréfiée", ar: "زيت أركان غير محمص", en: "Unroasted argan oil", price: 140, oldPrice: 150 },
      { id: "tif-n2", images: ["images/products/tif-n2.jpg"], cat: "soap", fr: "Huile d’argan non torréfiée", ar: "زيت أركان غير محمص", en: "Unroasted argan oil", price: 75, oldPrice: 85 },
      { id: "tif-n3", images: ["images/products/tif-n3.jpg"], cat: "soap", fr: "Huile d’argan non torréfiée", ar: "زيت أركان غير محمص", en: "Unroasted argan oil", price: 90, oldPrice: 100 },
      { id: "tif-sf", images: ["images/products/tif-sf.jpg"], cat: "soap", fr: "Savon beldi au safran", ar: "صابون بلدي بالزعفران", en: "Beldi saffron soap", price: 45, oldPrice: 55 },
      { id: "tif-se", images: ["images/products/tif-se.jpg"], cat: "soap", fr: "Savon beldi à l’huile d’argan & eucalyptus", ar: "صابون بلدي بزيت الأركان والأوكالبتوس", en: "Beldi soap with argan oil & eucalyptus", price: 40, oldPrice: 45 },
      { id: "tif-hr", images: ["images/products/tif-hr.jpg"], cat: "soap", fr: "Huile capillaire", ar: "زيت الشعر", en: "Hair oil", price: 90, oldPrice: 100 },
      { id: "tif-aa", images: ["images/products/tif-aa.jpg"], cat: "soap", fr: "Huile anti-âge visage", ar: "زيت الوجه المضاد للتجاعيد", en: "Anti-aging face oil", price: 75, oldPrice: 85 },
      { id: "tif-s2", images: ["images/products/tif-s2.jpg"], cat: "soap", fr: "Savon à l’huile", ar: "صابون بزيت", en: "Oil soap", price: 3, oldPrice: 5 },
    ]
  },
  war: {
    n: "Ahl Warara — أهل وارارا",
    fit: "cover",
    img: "images/coops/ahl-warara.jpg",
    place: {"prov":"chtouka","commune":"Belfaa"},
    loc: "Belfaa, Chtouka",
    site: "http://hassanouarara.github.io",
    tel: "0618053646",
    wa: "212618053646",
    d: {"fr":"Production et soins avec des méthodes naturelles. Commande via WhatsApp.","ar":"إنتاج وعناية بطرق طبيعية. الطلب عبر واتساب.","en":"Production and care using natural methods. Order via WhatsApp."},
    products: [
      { id: "war-01", images: ["images/products/war-01.jpg"], cat: "farm", fr: "Mélange de races – volailles", ar: "خليط السلالات - الدواجن", en: "Mixed poultry breeds", price: null, desc: {"fr":"Mélange de races de volailles destiné aux éleveurs et aux projets ruraux. Élevage soigné avec des pratiques naturelles.","en":"Mixed poultry breeds for breeders and rural projects, raised with natural practices."} },
      { id: "war-02", images: ["images/products/war-02.jpg"], cat: "farm", fr: "Races de lapins Meteor", ar: "سلالات الأرانب الميتيرو", en: "Meteor rabbit breeds", price: null, desc: {"fr":"Races de lapins pour développer un élevage ou un projet. Besoins essentiels : alimentation adaptée, eau, hygiène et logement approprié.","en":"Rabbit breeds to start a farm or project. Essentials: suitable feed, water, hygiene and proper housing."} },
      { id: "war-03", images: ["images/products/war-03.jpg"], cat: "plant", fr: "Azolla", ar: "الأزولا", en: "Azolla", price: null, desc: {"fr":"Plante aquatique à croissance rapide cultivée à la surface de l’eau. Peut servir d’ingrédient végétal dans l’alimentation de certains animaux.","en":"Fast-growing aquatic plant grown on water. Can be a plant ingredient in some animal feed."} },
      { id: "war-04", images: ["images/products/war-04.jpg"], cat: "plant", fr: "Néolithica & plantes aquatiques", ar: "النيوليتيكا والنباتات المائية", en: "Neolithica & aquatic plants", price: null, desc: {"fr":"Plantes aquatiques telles que la lentille d’eau (Lemna) et la laitue d’eau, avec leur multiplication et leur culture en milieu aquatique.","en":"Aquatic plants such as duckweed (Lemna) and water lettuce, with their propagation and aquatic cultivation."} },
      { id: "war-05", images: ["images/products/war-05.jpg"], cat: "plant", fr: "Incubateurs", ar: "الفقاسات", en: "Incubators", price: null, desc: {"fr":"Équipements pour accompagner l’incubation des œufs : réglage de la température, de l’humidité et retournement des œufs.","en":"Equipment to support egg incubation: temperature, humidity and egg turning control."} },
      { id: "war-06", images: ["images/products/war-06.jpg"], cat: "plant", fr: "Pépinière & plants", ar: "المشتل والشتلات", en: "Nursery & seedlings", price: null, desc: {"fr":"Production de plants de pitaya (dragon fruit), papaye et différents arbres fruitiers. Plants prêts à être plantés selon la saison.","en":"Pitaya (dragon fruit), papaya and fruit tree seedlings, ready to plant according to the season."} },
    ]
  },
};
