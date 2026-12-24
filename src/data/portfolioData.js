export const SITE_CONFIG = {
  brandName: 'Ahmadi Adnan',
  roleTitle: 'Web Developer & UI Builder',
  email: 'ahmadi.adnan@example.com',
  location: 'Indonesia',
  statusLabel: 'Status',
  statusDetail: 'Tersedia untuk proyek baru',
};

export const NAV_ITEMS = [
  { label: 'Projek', href: '#projek' },
  { label: 'Dokumentasi', href: '#dokumentasi' },
  { label: 'Pendidikan', href: '#pendidikan' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kontak', href: '#kontak' },
];

export const HERO_DATA = {
  name: {
    first: 'AHMADI',
    last: 'ADNAN',
  },
  intro: {
    roles: ['Web Developer', 'Frontend JSX', 'Static Architecture'],
    headline: ['Membangun web', 'yang cepat dan rapi'],
    description:
      'Portofolio pribadi Ahmadi Adnan. Fokus pada pengembangan antarmuka Next.js berbasis JSX, arsitektur statis yang ringan, dan pengalaman baca yang jelas.',
  },
  portrait: {
    src: '/images/hero.jpg',
    alt: 'Potret Ahmadi Adnan',
    width: 600,
    height: 800,
  },
  books: [
    {
      label: 'Catatan Pilihan',
      title: 'Arsitektur Statis',
      coverLines: ['ARSITEKTUR', 'WEB', 'STATIS'],
      topics: ['Next.js', 'JSX', 'Vercel'],
      art: 'sunrise',
      colors: { cover: '#f8dccb', type: '#171412', spine: '#ff4829' },
      chapter: 'Bagian 01',
      chapterTitle: 'Tanpa Database',
      text: 'Situs statis memuat halaman lebih cepat, hemat biaya hosting, dan mudah dipelihara untuk jangka panjang.',
    },
    {
      label: 'Catatan Pilihan',
      title: 'Antarmuka Editorial',
      coverLines: ['ANTARMUKA', 'EDITORIAL', 'RAPI'],
      topics: ['Tipografi', 'Kontras', 'Layout'],
      art: 'lamp',
      colors: { cover: '#d3e3d2', type: '#171412', spine: '#171412' },
      chapter: 'Bagian 02',
      chapterTitle: 'Fokus Konten',
      text: 'Setiap elemen visual hadir untuk membantu pembaca memahami karya, bukan sekadar memenuhi layar.',
    },
    {
      label: 'Catatan Pilihan',
      title: 'Kode Terstruktur',
      coverLines: ['KODE', 'JSX', 'TERSTRUKTUR'],
      topics: ['Komponen', 'Modular', 'Statis'],
      art: 'days',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#ff4829' },
      chapter: 'Bagian 03',
      chapterTitle: 'Mudah Dikembangkan',
      text: 'Pemisahan data, komponen UI, dan halaman membuat pembaruan portofolio tetap sederhana.',
    },
  ],
  bookCard: {
    href: '#dokumentasi',
    open: 'Buka catatan',
    close: 'Tutup dan lihat catatan berikutnya',
    folio: '01',
  },
  letter: {
    eyebrow: 'Catatan Kerja',
    greeting: 'Halo pengunjung,',
    stamp: 'TERKIRIM',
    postmark: 'ADNAN',
    seal: 'AA',
    sealing: 'Menyimpan catatan...',
    counter: 'Catatan',
    messages: [
      'Website ini dibangun dengan Next.js dan JSX murni tanpa ketergantungan database.',
      'Setiap bagian disusun agar mudah dibaca di layar ponsel maupun desktop.',
      'Seluruh proyek dan dokumentasi dapat diperbarui langsung dari satu berkas data.',
    ],
  },
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/adnannn77' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmadi-adnan/' },
    { label: 'Email', href: 'mailto:ahmadi.adnan@example.com' },
  ],
};

// Placeholder proyek yang jelas ditandai agar mudah diganti dengan proyek asli Ahmadi Adnan
export const PROJECTS_DATA = [
  {
    name: '[CONTOH PROJEK 01] Sistem Katalog Statis',
    summary: 'Contoh template halaman katalog produk berbasis Next.js static export dengan pencarian sisi klien.',
    url: 'https://example.com/katalog-statis',
    display: 'contoh-katalog.vercel.app',
    accent: '#ff4829',
    tag: 'Next.js JSX',
    year: '2026',
    palette: { bg: '#efe9df', ink: '#171412', secondary: '#ff4829' },
  },
  {
    name: '[CONTOH PROJEK 02] Portal Dokumentasi Markdown',
    summary: 'Contoh situs dokumentasi teknis statis dengan navigasi cepat dan mode baca kontras tinggi.',
    url: 'https://example.com/portal-docs',
    display: 'contoh-docs.vercel.app',
    accent: '#1F57C3',
    tag: 'Static Site',
    year: '2026',
    palette: { bg: '#e8eef5', ink: '#111318', secondary: '#1F57C3' },
  },
  {
    name: '[CONTOH PROJEK 03] Halaman Profil Organisasi',
    summary: 'Contoh website profil organisasi responsif yang dioptimalkan untuk skor aksesibilitas dan kecepatan muat.',
    url: 'https://example.com/profil-org',
    display: 'contoh-profil.vercel.app',
    accent: '#1D6B45',
    tag: 'UI & Layout',
    year: '2025',
    palette: { bg: '#e5efe9', ink: '#131d17', secondary: '#1D6B45' },
  },
];

export const DOCUMENTATION_DATA = [
  {
    id: 'doc-01',
    index: '01',
    category: 'Arsitektur',
    date: '2026',
    title: 'Struktur Proyek Next.js Static Export (JSX)',
    summary: 'Panduan singkat susunan folder src/app, components, dan data agar proyek mudah dipelihara tanpa database.',
    content: [
      'Website ini menggunakan Next.js App Router dengan konfigurasi output: "export" pada next.config.mjs. Seluruh halaman dikompilasi menjadi berkas HTML, CSS, dan JavaScript statis saat proses build.',
      'Semua konten portofolio dipisahkan ke dalam berkas src/data/portfolioData.js sehingga pembaruan teks, daftar proyek, atau riwayat pendidikan tidak perlu mengubah kode komponen UI.',
      'Asset gambar disimpan di folder public/images/ agar dapat diakses langsung dengan jalur statis tanpa server gambar eksternal.',
    ],
  },
  {
    id: 'doc-02',
    index: '02',
    category: 'Desain',
    date: '2026',
    title: 'Konsistensi Tema Kertas Hangat & Tinta',
    summary: 'Aturan penggunaan warna #f6f4f0 (kertas), #171412 (tinta), dan aksen #ff4829 di seluruh bagian halaman.',
    content: [
      'Seluruh halaman mempertahankan satu sistem warna utama dari bagian Hero: latar kertas hangat #f6f4f0, permukaan sekunder #efe9df, tinta gelap #171412, dan satu warna aksen vermilion #ff4829.',
      'Kontras teks kecil pada latar terang dijaga dengan warna #595450 agar tetap nyaman dibaca di berbagai kondisi pencahayaan layar.',
    ],
  },
  {
    id: 'doc-03',
    index: '03',
    category: 'Deployment',
    date: '2026',
    title: 'Panduan Deploy Gratis ke Vercel',
    summary: 'Langkah ringkas menghubungkan repositori Git ke Vercel untuk hosting statis otomatis.',
    content: [
      'Hubungkan repositori proyek ini ke dashboard Vercel. Vercel akan otomatis mendeteksi Next.js dan menjalankan perintah npm run build.',
      'Karena output bersifat statis (folder out/), tidak diperlukan pengaturan environment variable database atau server backend tambahan.',
    ],
  },
];

export const EDUCATION_DATA = [
  {
    period: '[TAHUN MASUK - LULUS]',
    institution: '[DATA PENDIDIKAN 01] Universitas / Perguruan Tinggi',
    program: 'Program Studi / Jurusan',
    location: 'Kota, Indonesia',
    notes: 'Ganti entri ini di src/data/portfolioData.js dengan riwayat pendidikan formal Anda.',
  },
  {
    period: '[TAHUN MASUK - LULUS]',
    institution: '[DATA PENDIDIKAN 02] SMA / SMK Sederajat',
    program: 'Jurusan / Peminatan',
    location: 'Kota, Indonesia',
    notes: 'Catatan kegiatan akademik, organisasi, atau proyek akhir yang relevan.',
  },
  {
    period: '[TAHUN]',
    institution: '[DATA SERTIFIKASI] Pelatihan & Sertifikasi Web',
    program: 'Pengembangan Frontend & Next.js',
    location: 'Daring',
    notes: 'Tambahkan sertifikat atau bootcamp resmi yang pernah diikuti.',
  },
];

export const ABOUT_DATA = {
  headline: 'Membangun antarmuka web yang jelas, ringan, dan fungsional.',
  paragraphs: [
    'Saya Ahmadi Adnan, pengembang web yang berfokus pada pembuatan situs portofolio, halaman profil, dan antarmuka berbasis React serta Next.js dengan JSX.',
    'Dalam setiap pengerjaan, saya mengutamakan struktur kode yang rapi, tata letak responsif dari layar ponsel hingga desktop, serta arsitektur statis yang mudah di-hosting secara gratis di Vercel.',
    '[CATATAN BIO]: Anda dapat menyesuaikan paragraf profil ini langsung melalui berkas src/data/portfolioData.js.',
  ],
  capabilities: [
    { label: 'Fokus Utama', value: 'Next.js (App Router) & React JSX' },
    { label: 'Styling & Layout', value: 'Tailwind CSS, Tipografi Editorial, Responsif' },
    { label: 'Arsitektur', value: 'Static Site Generation (SSG), Tanpa Database' },
    { label: 'Hosting', value: 'Vercel Static Deployment' },
  ],
};
