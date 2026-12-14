import type { Metadata } from 'next';

const title = 'FIT File Workout Analyzer | Socratop';
const description = 'Upload a FIT workout file and explore your training data with charts for heart rate, pace, power, and more. Review your session in Socratop.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/workout-analyzer/' },
  openGraph: { type: 'website', title, description, url: '/workout-analyzer/', siteName: 'Socratop' },
  twitter: { card: 'summary', title, description },
};

export default function WorkoutAnalyzerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
