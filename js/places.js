/* AgriLink: lieux (province → communes). Utilisé par le filtre « ville / province » de produits.html.
   data.js référence: place: { prov: "<id>", commune: "<nom exact>" }. Complétez les listes au besoin. */
const PROVS = [
  { id: 'agadir', fr: 'Agadir-Ida Ou Tanane', ar: 'أكادير إداوتنان', c: ['Agadir', 'Tamraght', 'Aourir', 'Drargua'] },
  { id: 'inezgane', fr: 'Inezgane-Aït Melloul', ar: 'إنزكان أيت ملول', c: ['Inezgane', 'Aït Melloul', 'Dcheira El Jihadia', 'Lqliaa'] },
  { id: 'chtouka', fr: 'Chtouka-Aït Baha', ar: 'اشتوكة أيت باها', c: ['Aït Baha', 'Biougra', 'Belfaa', 'Aït Amira', 'Sidi Bibi', 'Massa'] },
  { id: 'taroudant', fr: 'Taroudant', ar: 'تارودانت', c: ['Taroudant', 'Oulad Teima', 'Talgjount', 'Aoulouz', 'Taliouine'] },
  { id: 'tiznit', fr: 'Tiznit', ar: 'تيزنيت', c: ['Tiznit', 'Tafraout', 'Mirleft'] },
  { id: 'tata', fr: 'Tata', ar: 'طاطا', c: ['Tata', 'Akka', 'Foum Zguid'] }
];
