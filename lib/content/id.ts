import type { Dictionary } from "./en";

export const id = {
  meta: {
    title: "Wahyu Adi Pratama — Business Systems Engineer",
    description:
      "Business Systems Engineer dengan fokus pada platform ERP, LMS, dan LIMS. Membangun workflow yang scalable, sistem backend, dan tools operasional.",
  },

  navigation: {
    name: "Wahyu Adi Pratama",
    role: "Business Systems Engineer",
    company: "PT Metafora Indonesia Teknologi",
    menuOpen: "Buka menu",
    menuClose: "Tutup menu",
    links: [
      { label: "Principles", href: "#principles" },

      { label: "Work", href: "#work" },
      { label: "Impact", href: "#impact" },
      { label: "Contact", href: "#contact" },
    ],
  },

  hero: {
    eyebrow: "Business Systems Engineer",
    headline: ["Merancang sistem yang andal", "untuk operasi berskala besar."],
    subheadline:
      "Business Systems Engineer dengan fokus pada platform ERP, LMS, dan LIMS — membangun workflow yang scalable, sistem backend, dan tools operasional di PT Metafora Indonesia Teknologi.",
    cta: { label: "Lihat pekerjaan", href: "#work" },
  },

  signalBar: [
    { label: "Currently", value: "PT Metafora Indonesia Teknologi" },
    { label: "Focus", value: "ERP / LMS / LIMS" },
    { label: "Based in", value: "Indonesia" },
    { label: "Open to", value: "Impactful engineering opportunities" },
  ],

  principles: {
    index: "01",
    eyebrow: "Principles",
    heading: "Bagaimana saya memahami sistem produksi.",
    description:
      "Sekumpulan prinsip yang terbukti bertahan dalam tekanan operasional nyata. Bukan aturan — melainkan perspektif yang dibentuk oleh pekerjaan nyata.",
    items: [
      {
        title: "Tentang sistem lama.",
        body: "Refactor harus menjaga setiap butir logika bisnis yang terbentuk dari bertahun-tahun penggunaan nyata. Kecepatan itu murah. Ketepatan itu mahal.",
      },
      {
        title: "Tentang performa.",
        body: "Sistem tidak menjadi lebih cepat karena kodenya lebih rapi. Sistem menjadi lebih cepat karena satu query tertentu, di tabel tertentu, di bawah beban tertentu, mengembalikan hasil lebih cepat.",
      },
      {
        title: "Tentang otomatisasi.",
        body: "Tujuannya bukan menghilangkan manusia dari proses. Tujuannya adalah menghilangkan pekerjaan yang sejak awal tidak pantas menguras waktu mereka.",
      },
      {
        title: "Tentang kesiapan produksi.",
        body: "Sistem production-ready tetap berperilaku sesuai ekspektasi pada hari-hari yang tidak diawasi siapa pun.",
      },
      {
        title: "Tentang kode lama.",
        body: "Kode lama bukan persoalan teknis. Itu adalah akumulasi konteks yang menumpuk sepanjang waktu.",
      },
      {
        title: "Tentang keandalan.",
        body: "Keandalan bukan soal uptime. Ia adalah ketenangan saat tim operasional berhenti memikirkan sistem karena sistemnya berhenti membuat mereka terkejut.",
      },
    ],
  },

  selectedWork: {
    index: "02",
    eyebrow: "Selected Work",
    heading: "Sekumpulan sistem yang telah berjalan di lingkungan produksi.",
    viewAll: "Lihat semua pekerjaan",
    items: [
      {
        slug: "erp-optimization",
        meta: "ERP · Enterprise · 2024",
        headline:
          "Memangkas waktu impor ERP enterprise dari 3 menit menjadi di bawah 10 detik.",
        summary:
          "Merombak pipeline impor di lingkungan produksi yang memproses jutaan baris transaksional, sambil menjaga logika bisnis lama dan memulihkan throughput untuk 150+ pengguna operasional.",
        metric: "3min → <10s",
      },
      {
        slug: "lims-automation",
        meta: "LIMS · Laboratorium · 2023–2024",
        headline:
          "Mengotomatisasi pelaporan laboratorium untuk 150+ template parameter.",
        summary:
          "Mengubah perhitungan laboratorium berbasis spreadsheet menjadi logika sistem yang scalable, dengan pelaporan otomatis dan alur kerja berbasis parameter",
        metric: "150+",
      },
      {
        slug: "lms-platform",
        meta: "LMS · Produksi · Berjalan",
        headline:
          "LMS produksi dengan alur ujian, pembayaran, dan interaksi mentor.",
        summary:
          "Membangun ujian berbatas waktu yang persisten, alur pembayaran, diskusi mentor, dan provisioning akses otomatis untuk alur pembelajaran di lingkungan produksi.",
        metric: "Pembayaran · Ujian",
      },
      {
        slug: "environesia",
        meta: "CMS · SEO · Berjalan",
        headline: "Merancang platform perusahaan yang membangun trafik organiknya sendiri.",
        summary:
          "Membangun CMS khusus dan platform perusahaan berorientasi SEO yang menghasilkan leads terukur melalui visibilitas organik di mesin pencari.",
        metric: "Halaman 1",
      },
    ],
  },

  impact: {
    index: "03",
    eyebrow: "Impact",
    heading: "Diukur dalam throughput, keandalan, dan jangkauan.",
    items: [
      {
        value: "3min → <10s",
        label: "Waktu pemrosesan impor ERP",
        context: "Enterprise · 150+ Pengguna",
      },
      {
        value: "150+",
        label: "Template laporan di lingkungan produksi",
        context: "LIMS · Parameter Khusus",
      },
      {
        value: "Halaman 1",
        label: "Peringkat organik untuk kata kunci target",
        context: "SEO · Pipeline Inbound",
      },
      {
        value: "10M+",
        label: "Data transaksional yang diproses",
        context: "ERP · Skala Produksi",
      },
    ],
  },

  currently: {
    index: "04",
    eyebrow: "Currently",
    date: "Mei 2026",
    lastUpdated: "Diperbarui",
    body: "Per Mei 2026, saya sedang mengerjakan platform ERP, LMS, dan LIMS skala enterprise di PT Metafora Indonesia Teknologi — fokus pada optimasi backend dan otomasi workflow untuk tim operasional yang menjalankan sistem-sistem ini setiap hari.",
  },

  contact: {
    index: "05",
    eyebrow: "Contact",
    heading: "Terbuka untuk diskusi seputar sistem operasional kompleks.",
    links: [
      {
        label: "Email",
        href: "mailto:wahyuadipratamax@gmail.com",
        value: "wahyuadipratamax@gmail.com",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/wahyuadipratamax",
        value: "in/wahyuadipratamax",
      },
      {
        label: "GitHub",
        href: "https://github.com/wahyuadipratamax",
        value: "@wahyuadipratamax",
      },
      {
        label: "WhatsApp",
        href: "https://wa.me/6282241850256",
        value: "+62 822 4185 0256",
      }
    ],
  },

  footer: {
    name: "Wahyu Adi Pratama",
    role: "Business Systems Engineer",
    stack: "Next.js · TypeScript · Tailwind CSS",
    typeface: "Geist Sans & Geist Mono",
    lastUpdated: "Mei 2026",
    builtWith: "Dibangun dengan",
    typesetIn: "Typeface",
    lastUpdatedLabel: "Diperbarui",
    backToTop: "Kembali ke atas",
  },

  locale: {
    switchTo: "Ganti bahasa",
    english: "Inggris",
    indonesian: "Indonesia",
  },
} satisfies Dictionary;;