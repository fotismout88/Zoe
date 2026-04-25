import type {Metadata} from 'next';
import { Montserrat, Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-heading',
});

const inter = Inter({
  subsets: ['latin', 'greek'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Αλεξανδροπούλου Ζωή – Αρχιτεκτονικό Γραφείο Αγρίνιο',
  description: 'Σύγχρονο αρχιτεκτονικό γραφείο στο Αγρίνιο με premium αισθητική. Εξειδίκευση σε κατοικίες, ανακαινίσεις και επαγγελματικούς χώρους.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="el" className={`${montserrat.variable} ${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-brand-text bg-brand-bg selection:bg-brand-accent selection:text-brand-bg transition-colors duration-300 flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
