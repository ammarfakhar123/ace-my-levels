import './globals.css';
import { Montserrat } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import { getSiteUrl } from '@/lib/seo/metadata';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'AceMyLevels — O Level & IGCSE Physics Notes, Formulas & Practice',
    template: '%s',
  },
  description:
    'Master O Level and IGCSE Physics with structured revision notes, KaTeX equations, worked examples, practical guides, flashcards, and topic quizzes.',
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: '/logo/acemylevels-icon.jpg',
    apple: '/logo/acemylevels-icon.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <ThemeProvider>
          <Navbar />
          <main style={{ minHeight: '70vh' }}>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
