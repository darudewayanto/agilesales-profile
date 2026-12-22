// All site copy lives here. Source: brief "Agile Sales Professional Program 301126.pptx" (Coach Daru, 30 Nov 2026).

export const site = {
  name: "Agile Sales Professional",
  academy: "Agile Sales Academy",
  group: "Hijrah Coach Group",
  tagline: "Agile Sales Academy by Hijrah Coach Group",
  url: "https://agilesales.belajaragile.com",
  description:
    "Agile Sales Academy: program pelatihan dan pembinaan agile sales professional dari Hijrah Coach Group. Agile Sales Workshop 2 hari, Professional Bootcamp 1 bulan, dan Agile Sales Coaching Certification 3 bulan, plus peluang bergabung sebagai Associate dengan beasiswa, allowance, dan bonus.",
  email: "salam@hijrahcoach.co.id",
  phoneDisplay: "+62 811 1881 877",
  whatsapp: "628111881877",
  instagram: "@agilesalesacademy",
  instagramUrl: "https://www.instagram.com/agilesalesacademy/",
  hijrahUrl: "https://hijrahcoach.belajaragile.com",
  hadeUrl: "https://hade.belajaragile.com",
  coaUrl: "https://coa.belajaragile.com",
  mybrainUrl: "https://darudewayanto.github.io/mybrain-profile/",
  masterCoachUrl: "https://coachdaru.belajaragile.com",
  // Agile Sales community on the belajaragile.com platform. The short link opens that
  // community's sign-in page, which also carries the sign-up link for newcomers — so one
  // address serves both and no separate Log in button is needed (leaving communityLoginUrl
  // empty keeps "Lihat isi platform" beside it in the hero).
  communityUrl: "https://belajaragile.com/salesacademy",
  communityLoginUrl: "",
};

const waMessages = {
  general: "Assalamu'alaikum, saya ingin tahu lebih lanjut tentang program Agile Sales Professional (Agile Sales Academy).",
  workshop: "Assalamu'alaikum, saya tertarik ikut Agile Sales Workshop (2 hari). Mohon info jadwal, investasi, dan syarat diskon/beasiswa.",
  affiliate: "Assalamu'alaikum, saya ingin bergabung sebagai Associate Agile Sales Academy (Hijrah Coach Group). Mohon info langkah selanjutnya.",
  community: "Assalamu'alaikum, saya ingin bergabung di komunitas Agile Sales Academy.",
  bootcamp: "Assalamu'alaikum, saya tertarik ikut Agile Sales Professional Bootcamp (1 bulan). Mohon info jadwal dan syaratnya.",
  certification: "Assalamu'alaikum, saya tertarik ikut Agile Sales Coaching Certification (3 bulan). Mohon info jadwal dan syaratnya.",
  portal: "Assalamu'alaikum, saya tertarik dengan Lead Portal Lidku AI dan promo gratis langganan serta kredit AI untuk Associate. Mohon info langkah selanjutnya.",
} as const;
export type WaTopic = keyof typeof waMessages;
export const wa = (topic: WaTopic = "general") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMessages[topic])}`;

export const nav = [
  { href: "/", label: "Beranda" },
  { href: "/program", label: "Sales Academy" },
  { href: "/benefit", label: "Become Associate" },
  { href: "/lead-portal", label: "Lead Portal" },
  { href: "/community", label: "Community" },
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
    text: "Ruang tumbuh bersama untuk para sales profesional: berbagi praktik, saling menguatkan, dan terus belajar lewat workshop, bootcamp, dan sertifikasi.",
  },
  {
    no: "03",
    title: "Memberikan impact kepada masyarakat",
    text: "Tujuan akhir dari program ini adalah memberikan solusi dalam meningkatkan ikhtiar memperbaiki ekonomi keluarga.",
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
// Associate package & benefit (Coach's chart, 15 Des 2026). Home cards and the Become Associate page share this.
export const associatePackage = [
  { key: "scholarship", label: "Academy Scholarship", value: "Beasiswa", unit: "Bootcamp & Coaching Certification" },
  { key: "allowance", label: "Weekly Allowance", value: "Up to Rp250 rb", unit: "per pekan · untuk transport, internet, dll" },
  { key: "performance", label: "Weekly Performance", value: "Up to Rp1 jt", unit: "per pekan · tercapai jumlah prospek" },
  { key: "closing", label: "Closing Bonus", value: "Up to 50%", unit: "sharing · tercapai closing" },
  { key: "portal", label: "Lead Portal", value: "Gratis", unit: "Lidku AI · langganan + kredit AI" },
  { key: "community", label: "Community & Learning Platform", value: "Gratis", unit: "kelas, event & diskusi di belajaragile.com" },
] as const;

export const prospectLevels = [
  { name: "Bronze", tone: "bronze" },
  { name: "Silver", tone: "silver" },
  { name: "Gold", tone: "gold" },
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
    items: [
      { name: "ACHC (Agile Certified Hijrah Coach)", price: "Rp15.500.000", bonus: "20%" },
      { name: "CBHC (Certified Business Hijrah Coach)", price: "Rp17.500.000", bonus: "25%" },
      { name: "MyBrain Certified Practitioner / CHMP (Certified Hijrah Mind Practitioner)", price: "Rp10.000.000", bonus: "25%" },
      { name: "PBHC (Professional Business Hijrah Coach)", price: "Rp17.500.000", bonus: "25%" },
      { name: "CBHF (Certified Business Hijrah Framework)", price: "Rp10.000.000", bonus: "25%" },
      { name: "Digital Product: Agile & Agile Mindset", price: "Rp25.000 – 150.000", bonus: "50%" },
      { name: "Digital Product: Agile Coaching Certification", price: "Rp150.000 – 500.000", bonus: "50%" },
      { name: "Digital Product: Advanced Coaching Certification", price: "Rp150.000 – 500.000", bonus: "50%" },
    ],
  },
  {
    key: "abc",
    name: "Associate Business Coach",
    role: "Program menjadi associate coach Hijrah Coach dengan bundling sertifikasi",
    href: `${site.hijrahUrl}/associate-business-coach`,
    logo: "abcp",
    audience: "Calon business coach",
    items: [
      { name: "Associate Business Coach Program (Package & Benefits)", price: "Rp45.000.000", bonus: "20%" },
      { name: "Hijrah Coach Firm Owner", price: "Rp125.000.000 – 150.000.000", bonus: "20%" },
    ],
  },
  {
    key: "hade",
    name: "HADE",
    role: "Corporate solution: in-house training, agile transformation, sertifikasi korporat",
    href: site.hadeUrl,
    logo: "hade-navy",
    audience: "Perusahaan & instansi",
    items: [
      { name: "Corporate In-House Agile Leadership Development & Alignment", price: "Rp90.000.000 – 150.000.000 / batch", bonus: "10\u201315%" },
      { name: "Corporate In-House Agile Coaching Certification (Full 2–3 Day)", price: "Rp150.000.000 – 250.000.000 / batch", bonus: "10\u201315%" },
      { name: "Corporate In-House Agile Coaching Certification (Half Day)", price: "Rp25.000.000 – 35.000.000 / batch", bonus: "10\u201315%" },
      { name: "Digital Product: Agile & Agile Mindset", price: "Rp25.000 – 150.000", bonus: "50%" },
      { name: "Digital Product: Agile Coaching Certification", price: "Rp150.000 – 500.000", bonus: "50%" },
      { name: "Digital Product: Advanced Coaching Certification", price: "Rp150.000 – 500.000", bonus: "50%" },
    ],
  },
  {
    key: "mybrain",
    name: "MyBrain Indonesia",
    role: "Applied-neuroscience profiling untuk individu, pemimpin, dan tim",
    href: site.mybrainUrl,
    logo: "mybrain",
    audience: "Individu, HR & organisasi",
    items: [
      { name: "MyBrain Individual Profile", price: "Rp400.000 – 1.000.000", bonus: "10%" },
      { name: "MyBrain 1on1 Interpret", price: "Rp400.000 – 1.000.000", bonus: "10%" },
      { name: "Corporate In-House MyBrain Leadership Development & Alignment", price: "Rp60.000.000 – 150.000.000 / batch", bonus: "10\u201315%" },
      { name: "MyBrain Certified Practitioner / CHMP (Certified Hijrah Mind Practitioner)", price: "Rp10.000.000", bonus: "25%" },
    ],
  },
  {
    key: "coa",
    name: "COA Movement",
    role: "Center of Agility: program agile untuk mahasiswa dan generasi muda",
    href: site.coaUrl,
    logo: "coa-blue",
    audience: "Kampus & mahasiswa",
    items: [
      { name: "CSR & Sponsorship Program", price: "Rp25.000.000 – 250.000.000", bonus: "10\u201325%" },
    ],
  },
  {
    key: "ahc",
    name: "AHC Movement",
    role: "Agile Hijrah Coaching: gerakan beasiswa agile coaching untuk lembaga",
    href: `${site.hijrahUrl}/beasiswa-ahc`,
    logo: "ahc",
    dark: true,
    audience: "Pesantren, sekolah & lembaga",
    items: [
      { name: "CSR & Sponsorship Program", price: "Rp25.000.000 – 250.000.000", bonus: "10\u201325%" },
    ],
  },
];

export const faqs = [
  {
    q: "Apakah saya harus berpengalaman di bidang sales?",
    a: "Tidak harus. Agile Sales Workshop terbuka untuk semua. Besaran allowance untuk Associate ditentukan dari pengalaman, database, dan hasil interview.",
  },
  {
    q: "Berapa investasi Agile Sales Workshop?",
    a: "Sekitar Rp1–2 juta untuk 2 hari active learning. Tersedia peluang diskon 50% atau beasiswa dengan syarat tertentu. Hubungi kami untuk info batch terdekat.",
  },
  {
    q: "Apakah wajib menjadi Associate setelah workshop?",
    a: "Tidak. Di akhir workshop Anda ditawari bergabung sebagai Associate. Jika belum berkenan, Anda tetap bisa bergabung di komunitas Agile Sales Academy.",
  },
  {
    q: "Bagaimana cara mendapatkan weekly performance?",
    a: "Weekly performance hingga Rp1 juta per pekan diberikan saat Anda mencapai target 5–10 sales presentation per pekan. Prospek dikategorikan Bronze, Silver, dan Gold. Di luar itu, Associate juga mendapat weekly allowance hingga Rp250 ribu per pekan.",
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

// ---------- CLIENTS (Hijrah Coach Group corporate & government clients; logos shared with the HADE site) ----------
export const clientLogos = [
  "telkom", "pertamina", "shell", "samsung", "henkel", "xl-axiata", "indosat", "pln",
  "bulog", "bpjs-kesehatan", "kemnaker", "kemenkeu", "kemenkes", "kemenkop-ukm",
  "kemendikbud", "lemhannas", "skk-migas", "pii", "herbalife", "ottobock", "telin",
  "servier", "bukaka", "intiland", "lintasarta", "jalin", "admedika", "infomedia",
  "amoeba", "ptc", "badak-lng",
];
