import type { Metadata } from 'next';

const title = 'Sports Equipment and Reviews | Socratop';
const description = 'Browse sports equipment by brand and category, compare product details and ratings, and read reviews from the Socratop community.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/equipment-browser/' },
  openGraph: { type: 'website', title, description, url: '/equipment-browser/', siteName: 'Socratop' },
  twitter: { card: 'summary', title, description },
};

export default function EquipmentBrowserLayout({ children }: { children: React.ReactNode }) {
  return children;
}
