import type {Metadata} from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css'; // Global styles
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const lato = Lato({
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-lato',
});

export const metadata: Metadata = {
  title: 'Hantaran Mutiara | Jasa Hias Seserahan Sukodono Sidoarjo',
  description: 'Sewa box dan jasa hias hantaran pernikahan premium di Sukodono, Sidoarjo. Rating 5.0 Google, layanan antar-jemput, desain estetik.',
  openGraph: {
    title: 'Hantaran Mutiara | Jasa Hias Seserahan Sukodono Sidoarjo',
    description: 'Sewa box dan jasa hias hantaran pernikahan premium di Sukodono, Sidoarjo.',
    url: 'https://hantaranmutiara.com',
    siteName: 'Hantaran Mutiara',
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="id" className={`${playfair.variable} ${lato.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-offwhite text-sage-900" suppressHydrationWarning>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
