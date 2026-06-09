import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '600', '700'],
});

const lato = Lato({
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
  weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Aurum Legal Solutions | Trusted Australian Law Firm',
  description:
    'Aurum Legal Solutions is a client-focused law firm in Australia delivering practical, strategic and cost-effective legal advice.',
  keywords:
    'law firm Australia, conveyancing, family law, wills estates, commercial law',
  openGraph: {
    title: 'Aurum Legal Solutions | Trusted Australian Law Firm',
    description:
      'Aurum Legal Solutions is a client-focused law firm in Australia delivering practical, strategic and cost-effective legal advice.',
    type: 'website',
    locale: 'en_AU',
    siteName: 'Aurum Legal Solutions',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
