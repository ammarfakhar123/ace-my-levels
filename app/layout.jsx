import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import PhysicsCursor from '@/components/layout/PhysicsCursor';
import { getSiteUrl } from '@/lib/seo/metadata';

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
    icon: [
      { url: '/icon.jpg', type: 'image/jpeg' },
      { url: '/logo/acemylevels-icon.jpg', type: 'image/jpeg' },
    ],
    shortcut: '/icon.jpg',
    apple: '/apple-icon.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <ThemeProvider>
          <PhysicsCursor />
          <Navbar />
          <main style={{ minHeight: '70vh' }}>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
