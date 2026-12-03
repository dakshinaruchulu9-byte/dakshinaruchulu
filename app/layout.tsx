import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  title: 'Dakshina Ruchulu | Authentic South Indian Foods & FOCO Franchise with Land Security',
  description:
    'Experience traditional South Indian snacks, pickles, podis, and millets. Partner with Dakshina Ruchulu through our ₹6 Lakhs FOCO Franchise with 10% sales commission and Company-Provided Land Security.',
  keywords: [
    'Dakshina Ruchulu',
    'FOCO Franchise Hyderabad',
    'Food Franchise with Land Security',
    'Andhra Pickles Online',
    'Traditional South Indian Snacks',
    'Passive Income Business Telugu',
    'District Stock Point Franchise',
    'Mee Investment Mee Franchise Maa Management'
  ],
  authors: [{ name: 'Dakshina Ruchulu' }],
  openGraph: {
    title: 'Dakshina Ruchulu – Traditional Taste. Modern Business Opportunity.',
    description:
      '₹6 Lakhs FOCO Franchise with 10% sales commission, 100% company-operated, and Land Security. Plus authentic South Indian pantry favorites.',
    url: 'https://dakshinaruchulu.com',
    siteName: 'Dakshina Ruchulu',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Montserrat:wght@600;700;800&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Noto+Serif+Telugu:wght@600;700&family=Playfair+Display:wght@600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased bg-ivory-100 text-espresso-900 selection:bg-burgundy-700 selection:text-gold-300">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
