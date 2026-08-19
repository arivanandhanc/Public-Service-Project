import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { AppShell } from '@/components/AppShell';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: 'JanSeva — Citizen grievance assistance for India',
    template: '%s · JanSeva',
  },
  description:
    'JanSeva is an independent citizen assistance platform that helps you understand and prepare a grievance for submission through the appropriate official government channel, including CPGRAMS. Not the official CPGRAMS website.',
  applicationName: 'JanSeva',
  manifest: '/manifest.webmanifest',
  keywords: [
    'government complaint India',
    'CPGRAMS help',
    'public grievance assistance',
    'how to file government grievance',
    'CPGRAMS Tamil',
    'CPGRAMS Kannada',
    'grievance redressal India',
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'JanSeva — Citizen grievance assistance',
    description:
      'Tell us your problem in your own language. We help you understand where and how to raise your grievance.',
    type: 'website',
    url: APP_URL,
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/icon.svg' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#2b3fc4',
  width: 'device-width',
  initialScale: 1,
  // Do NOT block user scaling — accessibility requirement.
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
