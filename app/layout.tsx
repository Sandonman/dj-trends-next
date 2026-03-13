import type { Metadata } from 'next';
import './globals.css';
import { siteData } from '@/data/site';

export const metadata: Metadata = {
  title: siteData.seo.title,
  description: siteData.seo.description
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
