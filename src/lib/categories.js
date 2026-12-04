export const SUB_CATEGORIES = [
  // Iklim & Sumber Daya
  {
    key: "energi-terbarukan",
    label: "Energi Terbarukan",
    pillar: "iklim",
    pillarLabel: "Iklim & Sumber Daya",
  },
  {
    key: "air-sanitasi",
    label: "Air & Sanitasi",
    pillar: "iklim",
    pillarLabel: "Iklim & Sumber Daya",
  },
  {
    key: "pertanian-pangan",
    label: "Pertanian & Pangan",
    pillar: "iklim",
    pillarLabel: "Iklim & Sumber Daya",
  },
  {
    key: "mitigasi-bencana",
    label: "Mitigasi Bencana",
    pillar: "iklim",
    pillarLabel: "Iklim & Sumber Daya",
  },

  // Ekonomi Inklusif
  {
    key: "umkm-koperasi",
    label: "UMKM & Koperasi",
    pillar: "ekonomi",
    pillarLabel: "Ekonomi Inklusif",
  },
  {
    key: "pesisir-perikanan",
    label: "Pesisir & Perikanan",
    pillar: "ekonomi",
    pillarLabel: "Ekonomi Inklusif",
  },
  {
    key: "kriya-wastra",
    label: "Kriya & Wastra Lokal",
    pillar: "ekonomi",
    pillarLabel: "Ekonomi Inklusif",
  },
  {
    key: "pendidikan-vokasi",
    label: "Pendidikan & Vokasi",
    pillar: "ekonomi",
    pillarLabel: "Ekonomi Inklusif",
  },

  // Digital Aman
  {
    key: "keamanan-siber",
    label: "Keamanan Siber Warga",
    pillar: "digital",
    pillarLabel: "Digital Aman",
  },
  {
    key: "anti-penipuan",
    label: "Anti-Penipuan & Verifikasi",
    pillar: "digital",
    pillarLabel: "Digital Aman",
  },
  {
    key: "teknologi-iot",
    label: "Teknologi Sosial & IoT",
    pillar: "digital",
    pillarLabel: "Digital Aman",
  },
  {
    key: "akses-digital",
    label: "Akses Digital Inklusif",
    pillar: "digital",
    pillarLabel: "Digital Aman",
  },
];

export function getSubCategoryByKey(key) {
  return SUB_CATEGORIES.find((item) => item.key === key) || SUB_CATEGORIES[0];
}

const KEYWORD_RULES = [
  { key: "pesisir-perikanan", pattern: /nelayan|ikan|pesisir|laut|cold\s*storage|tambak|rumput\s*laut/i },
  { key: "energi-terbarukan", pattern: /surya|solar|listrik|biogas|mikrohidro|turbin|energi|angin/i },
  { key: "air-sanitasi", pattern: /air|filter|biosand|sanitasi|sumur|irigasi|minum|bersih/i },
  { key: "pertanian-pangan", pattern: /padi|tani|petani|benih|pangan|pupuk|kebun|panen|kering|lumbung/i },
  { key: "mitigasi-bencana", pattern: /banjir|gempa|longsor|bencana|siaga|peringatan\s*dini|evakuasi/i },
  { key: "kriya-wastra", pattern: /tenun|batik|kriya|wastra|kerajinan|pengrajin|budaya|seni/i },
  { key: "pendidikan-vokasi", pattern: /sekolah|belajar|siswa|guru|vokasi|pelatihan|buku|literasi|edukasi/i },
  { key: "anti-penipuan", pattern: /penipuan|verifikasi|lencana|palsu|phishing|scam|tautan|apk/i },
  { key: "keamanan-siber", pattern: /siber|cyber|backup|enkripsi|keamanan\s*data|privasi|ransomware/i },
  { key: "teknologi-iot", pattern: /iot|sensor|aplikasi|otomatis|pintar|smart|drone|robot/i },
  { key: "akses-digital", pattern: /internet|sinyal|desa\s*digital|jaringan|koneksi|wifi/i },
  { key: "umkm-koperasi", pattern: /umkm|pasar|koperasi|warung|dagang|pedagang|kas|kuliner|kemasan/i },
];

export function suggestCategoryFromTitle(title) {
  const text = String(title || "").trim();
  if (text.length < 3) return null;

  for (const rule of KEYWORD_RULES) {
    if (rule.pattern.test(text)) {
      return getSubCategoryByKey(rule.key);
    }
  }
  return null;
}
