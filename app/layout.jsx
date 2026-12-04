import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import { getSiteUrl } from '@/lib/seo/metadata';

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'AceMyLevels — O Level & IGCSE Physics Notes, Formulas & Past Papers',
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
    <html lang="en">
      <body>
        <ThemeProvider>
          <Navbar />
          <main style={{ minHeight: '72vh' }}>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
