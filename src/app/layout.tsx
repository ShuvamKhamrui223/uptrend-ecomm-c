import type { Metadata } from 'next';
import {
  Instrument_Sans,
  Spline_Sans_Mono,
  Wix_Madefor_Display,
} from 'next/font/google';
import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import { ReservationProvider } from '@/context/ReservationContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BagDrawer } from '@/components/BagDrawer';
import { Toast } from '@/components/Toast';

const wixMadeforDisplay = Wix_Madefor_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-wix-madefor-display',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'northward — Local Apparel & Footwear',
    template: '%s — northward',
  },
  description:
    'Editorial streetwear and footwear storefront built for browsing, 10-item cart reservation, and pay-in-store pickup at 418 Mercer Street.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${wixMadeforDisplay.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-sans antialiased">
        <ClerkProvider><ReservationProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <BagDrawer />
          <Toast />
        </ReservationProvider></ClerkProvider>
      </body>
    </html>
  );
}
