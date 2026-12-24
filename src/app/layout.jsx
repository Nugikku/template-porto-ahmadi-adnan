import { Inter, Figtree, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-figtree',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Ahmadi Adnan | Portofolio Web & Antarmuka JSX',
  description:
    'Portofolio statis Ahmadi Adnan dibangun dengan Next.js dan JSX. Menampilkan proyek, dokumentasi, riwayat pendidikan, profil, dan kontak.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#f6f4f0] text-[#171412] antialiased selection:bg-[#ff4829] selection:text-[#f6f4f0]">
        {children}
      </body>
    </html>
  );
}
