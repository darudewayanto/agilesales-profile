# Agile Sales Professional — website

Website program **Agile Sales Academy** (Hijrah Coach Group): Sales Academy + Associate Program.
Astro statis, Bahasa Indonesia. Konten bersumber dari brief `Agile Sales Professional Program 301126.pptx`.

- Semua copy & angka: `src/data/site.ts`
- Look & feel: "studio" (latar krem `#f3f0eb`, huruf hitam tebal, foto kelas monokrom, aksen oranye `#ff5a1f` + garis cahaya `Trails.astro`); font Hanken Grotesk. Jangan pakai foto pribadi Coach, pakai foto kelas/peserta.
- Halaman: Beranda, Sales Academy (/program), Become Associate (/benefit, termasuk daftar produk HCG), Daftar
- Konversi: WhatsApp +62 811 1881 877 dengan pesan terisi per topik (workshop, bootcamp, certification, affiliate, komunitas); alur program: Workshop 2 hari → Professional Bootcamp 1 bulan → Coaching Certification 3 bulan

## Jalankan
```
npm install
npm run dev        # http://localhost:4321 (preview Claude: port 4326)
npm run build
```

## Deploy (aktif sejak 15 Des 2026)
- GitHub: repo publik `darudewayanto/agilesales-profile`; push ke `main` = auto deploy GitHub Pages (noindex) → https://darudewayanto.github.io/agilesales-profile/
- Firebase: `npm run deploy:firebase` (manual, TIDAK otomatis dari push) → situs `agilesales-belajaragile` di project `hade-community` → https://agilesales-belajaragile.web.app
- Domain `agilesales.belajaragile.com`: belum aktif — tambahkan custom domain di Firebase Console (Hosting → agilesales-belajaragile) lalu pasang CNAME/record di DNS belajaragile.com

## Checklist sebelum go-live
- [ ] Konfirmasi angka benefit boleh tampil publik (tunjangan, bonus, tier closing)
- [ ] Logo vektor Agile Sales Academy (sekarang wordmark teks)
- [ ] Detail Bootcamp & Coaching Certification dari Coach (poin di halaman Program masih draf)
- [x] Foto: Coach Daru (kiriman 14 Des 2026) + `Dropbox/Logo & Design/*Certification & Corp`
- [ ] Domain/subdomain final + Search Console
