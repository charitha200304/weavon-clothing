import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { site } from '@/lib/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ThreadProgress from '@/components/ThreadProgress';
import ChristmasEffect from '@/components/ChristmasEffect';
import Preloader from '@/components/Preloader';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Weavon | Custom dresses and evening wear in Sri Lanka',
  description: 'Made-to-measure, bespoke and custom couture dresses from Colombo. Online consultations and delivery islandwide.',
  openGraph: { title: 'Weavon', description: site.tagline, images: ['/images/logo.jpg'], type: 'website' },
  icons: { icon: '/images/favicon-circle.png' },
};
export const viewport: Viewport = { themeColor: '#141F19', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="relative" suppressHydrationWarning>
      <body className="relative" suppressHydrationWarning>
        <Script id="force-hero-top" strategy="beforeInteractive">
          {`try{if('scrollRestoration' in history)history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);var h=document.documentElement;var p=h.style.scrollBehavior;h.style.scrollBehavior='auto';window.scrollTo(0,0);requestAnimationFrame(function(){h.style.scrollBehavior=p})}catch(e){}`}
        </Script>
        <Preloader />
        <ThreadProgress />
        <ChristmasEffect />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
