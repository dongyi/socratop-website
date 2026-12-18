import type { Metadata } from 'next';
import CadenceHome from '@/components/CadenceHome';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { cadencePortugueseDescription, cadencePortugueseTitle } from '@/lib/cadence-localization';

export const metadata: Metadata = {
  title: cadencePortugueseTitle,
  description: cadencePortugueseDescription,
  keywords: ['metrônomo para corrida', 'cadência de corrida', 'pace', 'treino de corrida', 'AirPods Pro 3'],
  alternates: {
    canonical: '/pt-br/',
    languages: { en: '/', 'pt-BR': '/pt-br/' },
  },
  openGraph: {
    type: 'website',
    siteName: 'Cadence180',
    locale: 'pt_BR',
    url: '/pt-br/',
    title: cadencePortugueseTitle,
    description: cadencePortugueseDescription,
  },
  twitter: {
    card: 'summary',
    title: cadencePortugueseTitle,
    description: cadencePortugueseDescription,
  },
};

export default function BrazilianPortugueseHome() {
  return (
    <LanguageProvider initialLanguage="pt-BR">
      <div lang="pt-BR">
        <CadenceHome />
      </div>
    </LanguageProvider>
  );
}
