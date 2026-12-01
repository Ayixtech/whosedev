
import './globals.css';
import Reveal from '../components/Reveal';
import Header from '../components/Header';
import Footer from '../components/sections/Footer';
import type { Metadata, Viewport } from 'next';
export const viewport: Viewport = { width: 1100 };

import { Inter_Tight, JetBrains_Mono } from 'next/font/google';

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'WhoseDev | Privacy-First AI Code Editor & Local AI Agent',
  description: 'WhoseDev is a privacy-first AI code editor with a local-first AI agent. Plan, build, and debug with local code masking, multi-model routing, and BYO keys.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Reveal />
        <Header />
        <div className="page-main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

//shsdksayu