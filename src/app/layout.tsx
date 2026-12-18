import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Cadence180 | Run with AirPods Pro 3, No Watch Needed";
const description =
  "Run with your iPhone and AirPods Pro 3. Cadence180 announces your pace, heart rate, and cadence, and helps you find your rhythm without a running watch.";

export const metadata: Metadata = {
  metadataBase: new URL('https://runner.socratop.com'),
  title,
  description,
  keywords: ["AirPods Pro 3 running app", "running without a watch", "running cadence", "outdoor running", "FIT file analysis", "Strava"],
  authors: [{ name: "Socratop Team" }],
  creator: "Socratop Team",
  publisher: "Socratop",
  applicationName: "Cadence180",
  category: "Fitness",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title,
    description,
    siteName: 'Cadence180',
  },
  twitter: {
    card: 'summary',
    title,
    description,
  },
  alternates: { canonical: '/', languages: { en: '/', 'pt-BR': '/pt-br/' } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
