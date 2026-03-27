import type { Metadata } from 'next';
import { Inter, Playfair_Display, DM_Serif_Display } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import ChatWidget from '@/components/ChatWidget';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400', variable: '--font-dm-serif' });

export const metadata: Metadata = {
  metadataBase: new URL('https://soakplanet.com'),
  title: {
    default: 'SoakPlanet — Every Hot Spring in America',
    template: '%s | SoakPlanet',
  },
  description:
    'The definitive directory of hot springs and thermal baths in the United States. Find, compare, and plan your next soak with SoakPlanet.',
  keywords: [
    'hot springs', 'thermal baths', 'natural hot springs', 'mineral springs',
    'hot springs directory', 'hot springs map', 'hot springs USA',
    'soaking pools', 'geothermal springs', 'hot springs near me',
    'clothing optional hot springs', 'free hot springs', 'primitive hot springs',
    'hot spring temperatures', 'hot spring minerals',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SoakPlanet — Every Hot Spring in America',
    description:
      'Discover every hot spring in the US. Mapped, reviewed, and ready for you.',
    siteName: 'SoakPlanet',
    type: 'website',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SoakPlanet — Every Hot Spring in America',
    description:
      'The definitive directory of hot springs and thermal baths in the United States.',
  },
};

function Navbar() {
  return (
    <header className="absolute top-0 z-50 w-full">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
          <span className="text-2xl">♨️</span>
          <span className="font-dm-serif">SoakPlanet</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-white transition hover:text-white/80">
            Home
          </Link>
          <Link href="/springs" className="text-sm font-medium text-white transition hover:text-white/80">
            Explore
          </Link>
          <Link href="/states/CO" className="text-sm font-medium text-white transition hover:text-white/80">
            States
          </Link>
          <Link href="/blog" className="text-sm font-medium text-white transition hover:text-white/80">
            Blog
          </Link>
          <Link href="/about" className="text-sm font-medium text-white transition hover:text-white/80">
            About
          </Link>
        </div>
        <Link
          href="/springs"
          className="rounded-xl bg-[#1a6b5a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#145a4b]"
        >
          Plan Your Soak
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
              <span className="text-2xl">♨️</span>
              <span className="font-dm-serif">SoakPlanet</span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-slate-300">
              Discover America's finest hot springs. Real photos. Real reviews. Real relaxation.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="h-8 w-8 rounded bg-slate-700/50"></div>
              <div className="h-8 w-8 rounded bg-slate-700/50"></div>
              <div className="h-8 w-8 rounded bg-slate-700/50"></div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white">Explore</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/springs" className="hover:text-white transition">All Springs</Link></li>
              <li><Link href="/states/CO" className="hover:text-white transition">States</Link></li>
              <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/about" className="hover:text-white transition">About</Link></li>
              <li><Link href="/springs" className="hover:text-white transition">Directory</Link></li>
              <li><span className="hover:text-white transition cursor-pointer">Contact</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          © 2026 SoakPlanet. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${dmSerif.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
