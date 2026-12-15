// All site copy lives here. Source: brief "Agile Sales Professional Program 301126.pptx" (Coach Daru, 30 Nov 2026).

export const site = {
  name: "Agile Sales Professional",
  academy: "Agile Sales Academy",
  group: "Hijrah Coach Group",
  tagline: "Agile Sales Academy by Hijrah Coach Group",
  url: "https://agilesales.belajaragile.com",
  description:
    "Agile Sales Academy: program pelatihan dan pembinaan agile sales professional dari Hijrah Coach Group. Webinar gratis, Agile Sales Workshop 2 hari, lalu bergabung sebagai affiliate sales dengan tunjangan, bonus, dan jalur sertifikasi ICAgile.",
  email: "salam@hijrahcoach.co.id",
  phoneDisplay: "+62 811 1881 877",
  whatsapp: "628111881877",
  hijrahUrl: "https://hijrahcoach.belajaragile.com",
  hadeUrl: "https://hade.belajaragile.com",
  coaUrl: "https://coa.belajaragile.com",
  mybrainUrl: "https://darudewayanto.github.io/mybrain-profile/",
  masterCoachUrl: "https://coachdaru.belajaragile.com",
};

const waMessages = {
  general: "Assalamu'alaikum, saya ingin tahu lebih lanjut tentang program Agile Sales Professional (Agile Sales Academy).",
  webinar: "Assalamu'alaikum, saya ingin ikut webinar gratis Agile Sales Academy. Mohon info jadwal dan tema berikutnya.",
  workshop: "Assalamu'alaikum, saya tertarik ikut Agile Sales Workshop (2 hari). Mohon info jadwal, investasi, dan syarat diskon/beasiswa.",
  affiliate: "Assalamu'alaikum, saya ingin bergabung sebagai HCG Agile Sales Professional (affiliate sales Hijrah Coach Group). Mohon info langkah selanjutnya.",
  community: "Assalamu'alaikum, saya ingin bergabung di komunitas Agile Sales Academy.",
  bootcamp: "Assalamu'alaikum, saya tertarik ikut Agile Sales Professional Bootcamp (1 bulan). Mohon info jadwal dan syaratnya.",
  certification: "Assalamu'alaikum, saya tertarik ikut Agile Sales Coaching Certification (3 bulan). Mohon info jadwal dan syaratnya.",
} as const;
export type WaTopic = keyof typeof waMessages;
export const wa = (topic: WaTopic = "general") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMessages[topic])}`;

export const nav = [
  { href: "/", label: "Beranda" },
  { href: "/program", label: "Program" },
  { href: "/benefit", label: "Benefit" },
  { href: "/produk", label: "Produk HCG" },
  { href: "/daftar", label: "Daftar" },
];

// ---------- WHY (slide 2) ----------
export const why = [
  {
    no: "01",
    title: "Mencetak agile sales professional yang mumpuni",
    text: "Sales yang lincah membaca kebutuhan klien, belajar cepat dari setiap percakapan, dan konsisten membangun pipeline. Bukan sekadar menjual, tapi menjadi mitra yang dipercaya.",
  },
  {
    no: "02",
    title: "Membangun agile sales community",
    text: "Ruang tumbuh bersama untuk para sales profesional: berbagi praktik, saling menguatkan, dan terus belajar lewat webinar, workshop, dan bootcamp.",
  },
  {
    no: "03",
    title: "Menemukan talenta affiliate sales",
    text: "Kami mencari sales profesional yang ingin bergabung sebagai affiliate sales produk-produk Hijrah Coach Group: sertifikasi, associate coach, HADE, MyBrain Indonesia, COA, dan AHC.",
  },
];

// ---------- HOW: Agile Sales Academy Program (new flow, 15 Des 2026) ----------
// Workshop 2 hari → Professional Bootcamp 1 bulan → Coaching Certification 3 bulan.
export const academy = [
  {
    no: "01",
    key: "workshop",
    dur: "2 Hari",
    title: "Agile Sales Workshop",
    icon: "users",
    short: "Dua hari active learning: praktik langsung pola pikir dan teknik agile sales.",
    points: [
      "2 hari active learning workshop",
      "Pola pikir dan teknik dasar agile sales, langsung dipraktikkan",
      "Investasi sekitar Rp1–2 juta, dengan peluang diskon 50% atau beasiswa (syarat tertentu)",
      "Setelah workshop, peserta dapat lanjut ke Agile Sales Professional Bootcamp",
    ],
    facts: [["Durasi", "2 hari"], ["Format", "Active learning"], ["Investasi", "± Rp1–2 juta"], ["Keringanan", "Diskon 50% / beasiswa*"]],
    cta: "workshop" as WaTopic,
    ctaLabel: "Tanya jadwal workshop",
  },
  {
    no: "02",
    key: "bootcamp",
    dur: "1 Bulan",
    title: "Agile Sales Professional Bootcamp",
    icon: "target",
    short: "Satu bulan pembinaan intensif untuk membangun kompetensi sales profesional.",
    points: [
      "Pembinaan intensif selama 1 bulan",
      "Menerapkan agile sales pada pekerjaan nyata, dengan pendampingan",
      "Membangun kebiasaan sales profesional: prospecting, presentasi, dan pipeline",
      "Lulusan bootcamp dapat lanjut ke Agile Sales Coaching Certification",
    ],
    facts: [["Durasi", "1 bulan"], ["Format", "Pembinaan intensif"], ["Tahap sebelumnya", "Agile Sales Workshop"]],
    cta: "bootcamp" as WaTopic,
    ctaLabel: "Tanya jadwal bootcamp",
  },
  {
    no: "03",
    key: "certification",
    dur: "3 Bulan",
    title: "Agile Sales Coaching Certification",
    icon: "award",
    short: "Tiga bulan menuju sertifikasi sebagai coach yang membina tim sales.",
    points: [
      "Program sertifikasi selama 3 bulan",
      "Kemampuan coaching untuk membina dan mengembangkan tim sales",
      "Praktik coaching dengan pendampingan dan umpan balik",
      "Lulus dengan sertifikat Agile Sales Coaching Certification",
    ],
    facts: [["Durasi", "3 bulan"], ["Format", "Sertifikasi"], ["Tahap sebelumnya", "Professional Bootcamp"]],
    cta: "certification" as WaTopic,
    ctaLabel: "Tanya program sertifikasi",
  },
] as const;

// ---------- HOW: the earlier journey (slides 5–6), no longer shown ----------
export const journey = [
  {
    no: "01",
    key: "webinar",
    kicker: "Gratis",
    title: "Webinar Agile Sales",
    short: "Belajar gratis seputar cara menjadi sales profesional yang kompeten dan sukses.",
    points: [
      "Free webinar dengan tema berganti-ganti seputar how to be a competent & successful sales professional",
      "Terbuka untuk sales pemula maupun berpengalaman",
      "Di akhir webinar, peserta mendapat undangan ke Agile Sales Workshop 2 hari",
    ],
    cta: "webinar" as WaTopic,
    ctaLabel: "Ikut webinar gratis",
  },
  {
    no: "02",
    key: "workshop",
    kicker: "2 hari",
    title: "The Agile Sales Workshop",
    short: "Dua hari active learning: praktik langsung, bukan sekadar teori.",
    points: [
      "2 hari active learning workshop",
      "Investasi sekitar Rp1–2 juta, dengan peluang diskon 50% atau beasiswa (syarat tertentu)",
      "Di akhir workshop, peserta ditawari bergabung sebagai HCG Agile Sales Professional dengan berbagai benefit",
      "Yang belum ingin menjadi affiliator tetap bisa bergabung di komunitas Agile Sales Academy",
    ],
    cta: "workshop" as WaTopic,
    ctaLabel: "Tanya jadwal workshop",
  },
  {
    no: "03",
    key: "induction",
    kicker: "Affiliator",
    title: "Induction Workshop",
    short: "Pembekalan resmi bagi yang bergabung sebagai HCG Agile Sales Professional.",
    points: [
      "Program lanjutan khusus affiliator / HCG Agile Sales Professional",
      "Pengenalan produk Hijrah Coach Group dan skema benefit",
      "Akses web portal untuk mempercepat kerja harian:",
    ],
    cta: "affiliate" as WaTopic,
    ctaLabel: "Gabung jadi affiliator",
  },
  {
    no: "04",
    key: "cpd",
    kicker: "Berkelanjutan",
    title: "Continuous Professional Development",
    short: "Jalur belajar sampai sertifikasi agile coaching terakreditasi ICAgile.",
    points: [
      "Advanced Agile Sales Bootcamp",
      "Agile Hijrah Coaching Fundamental",
      "Agile Hijrah Coaching Certification",
      "Agile Certified Hijrah Coach (ACHC), accredited by ICAgile",
    ],
    cta: "affiliate" as WaTopic,
    ctaLabel: "Tanya jalur CPD",
  },
];

export const webinarThemes = [
  "How to be a competent sales professional",
  "Membangun pipeline yang sehat",
  "Presentasi penjualan yang meyakinkan",
  "Prospecting di era media sosial",
  "Mindset agile untuk sales",
  "Closing dengan empati",
];

// ---------- Portal tools (slide 6) ----------
export const portal = [
  {
    icon: "sparkle",
    title: "AI Social Media Content Generator",
    text: "Buat konten promosi yang rapi dan konsisten untuk media sosial Anda dalam hitungan menit.",
  },
  {
    icon: "target",
    title: "AI Lead Generator",
    text: "Temukan dan kumpulkan calon prospek yang relevan agar waktu Anda habis untuk presentasi, bukan mencari.",
  },
  {
    icon: "crm",
    title: "CRM",
    text: "Kelola prospek dari Bronze sampai Gold, catat setiap presentasi, dan pantau progres closing Anda.",
  },
];

// ---------- Benefits (slides 3–4) ----------
export const benefits = {
  allowance: {
    label: "Tunjangan",
    range: "Rp0 – Rp250 rb",
    unit: "per minggu",
    note: "Tergantung pengalaman, database, dan hasil interview.",
  },
  performance: {
    label: "Performance Bonus",
    range: "Rp250 rb – Rp1 jt",
    unit: "per minggu",
    note: "Saat mencapai target 5–10 sales presentation per minggu.",
  },
  closing: {
    label: "Closing Bonus",
    range: "1% – 10%",
    unit: "dari nilai closing",
    note: "Tiga tier, dengan persentase lebih besar saat periode promo.",
  },
  cpd: {
    label: "Continuous Professional Development",
    range: "s.d. ACHC",
    unit: "accredited by ICAgile",
    note: "Bootcamp lanjutan sampai sertifikasi agile coaching internasional.",
  },
};

export const closingTiers = [
  { tier: "Tier 1", base: "1%", promo: "2,5%" },
  { tier: "Tier 2", base: "2,5%", promo: "5%" },
  { tier: "Tier 3", base: "5%", promo: "10%" },
];

export const prospectLevels = [
  { name: "Bronze", tone: "bronze" },
  { name: "Silver", tone: "silver" },
  { name: "Gold", tone: "gold" },
];

export const cpdPath = [
  { step: "01", title: "Advanced Agile Sales Bootcamp", text: "Pendalaman teknik agile selling untuk affiliator yang sudah aktif." },
  { step: "02", title: "Agile Hijrah Coaching Fundamental", text: "Dasar-dasar coaching agar percakapan penjualan lebih bermakna." },
  { step: "03", title: "Agile Hijrah Coaching Certification", text: "Program sertifikasi agile coaching Hijrah Coach." },
  { step: "04", title: "Agile Certified Hijrah Coach (ACHC)", text: "Kredensial ICP-ACC, accredited by ICAgile (International Consortium for Agile)." },
];

// ---------- Products you represent (slide 2) ----------
export const products = [
  {
    key: "cert",
    name: "Sertifikasi Hijrah Coach",
    role: "5 sertifikasi coaching internasional: ACHC, CBHC, CHMP, PBHC & CBHF",
    href: `${site.hijrahUrl}/sertifikasi`,
    logo: "mark-gold",
    dark: true,
    audience: "Profesional, coach, dan pemimpin",
  },
  {
    key: "abc",
    name: "Associate Business Coach",
    role: "Program menjadi associate coach Hijrah Coach dengan bundling sertifikasi",
    href: `${site.hijrahUrl}/associate-business-coach`,
    logo: "abcp",
    audience: "Calon business coach",
  },
  {
    key: "hade",
    name: "HADE",
    role: "Corporate solution: in-house training, agile transformation, sertifikasi korporat",
    href: site.hadeUrl,
    logo: "hade-navy",
    audience: "Perusahaan & instansi",
  },
  {
    key: "mybrain",
    name: "MyBrain Indonesia",
    role: "Applied-neuroscience profiling untuk individu, pemimpin, dan tim",
    href: site.mybrainUrl,
    logo: "mybrain",
    audience: "Individu, HR & organisasi",
  },
  {
    key: "coa",
    name: "COA Movement",
    role: "Center of Agility: program agile untuk mahasiswa dan generasi muda",
    href: site.coaUrl,
    logo: "coa-blue",
    audience: "Kampus & mahasiswa",
  },
  {
    key: "ahc",
    name: "AHC Movement",
    role: "Agile Hijrah Coaching: gerakan beasiswa agile coaching untuk lembaga",
    href: `${site.hijrahUrl}/beasiswa-ahc`,
    logo: "ahc",
    dark: true,
    audience: "Pesantren, sekolah & lembaga",
  },
];

export const faqs = [
  {
    q: "Apakah saya harus berpengalaman di bidang sales?",
    a: "Tidak harus. Webinar terbuka untuk semua. Besaran tunjangan untuk affiliator ditentukan dari pengalaman, database, dan hasil interview.",
  },
  {
    q: "Berapa investasi Agile Sales Workshop?",
    a: "Sekitar Rp1–2 juta untuk 2 hari active learning. Tersedia peluang diskon 50% atau beasiswa dengan syarat tertentu. Hubungi kami untuk info batch terdekat.",
  },
  {
    q: "Apakah wajib menjadi affiliator setelah workshop?",
    a: "Tidak. Di akhir workshop Anda ditawari bergabung sebagai HCG Agile Sales Professional. Jika belum berkenan, Anda tetap bisa bergabung di komunitas Agile Sales Academy.",
  },
  {
    q: "Bagaimana cara mendapatkan performance bonus?",
    a: "Performance bonus Rp250 ribu – Rp1 juta per minggu diberikan saat Anda mencapai target 5–10 sales presentation per minggu. Prospek dikategorikan Bronze, Silver, dan Gold.",
  },
  {
    q: "Produk apa saja yang akan saya tawarkan?",
    a: "Produk-produk Hijrah Coach Group: sertifikasi coaching, program associate coach, HADE, MyBrain Indonesia, COA movement, dan AHC movement.",
  },
  {
    q: "Berapa lama seluruh program Agile Sales Academy?",
    a: "Tiga tahap: Agile Sales Workshop 2 hari, Agile Sales Professional Bootcamp 1 bulan, lalu Agile Sales Coaching Certification 3 bulan. Anda bisa mulai dari workshop dan melanjutkan tahap demi tahap.",
  },
];
