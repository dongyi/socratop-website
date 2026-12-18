'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

interface LanguageToggleProps {
  className?: string;
  light?: boolean;
}

export default function LanguageToggle({ className = '', light = false }: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();
  const optionClass = (active: boolean) =>
    `px-2 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
      active
        ? light ? 'bg-white text-[#2e1b20]' : 'bg-white text-black'
        : light ? 'text-[#70524b] hover:text-[#2e1b20]' : 'text-gray-300 hover:text-white'
    }`;

  return (
    <div className={`flex items-center ${light ? 'bg-[#f3ded3] border-[#e3c0af]' : 'bg-gray-900/80 border-gray-600'} backdrop-blur-sm border rounded-full p-0.5 ${className}`}>
      {language === 'pt-BR' ? (
        <>
          <Link href="/" lang="en" className={optionClass(false)}>EN</Link>
          <Link href="/?lang=zh" lang="zh" className={optionClass(false)}>中文</Link>
        </>
      ) : (
        <>
          <button type="button" lang="en" onClick={() => setLanguage('en')} aria-pressed={language === 'en'} className={optionClass(language === 'en')}>EN</button>
          <button type="button" lang="zh" onClick={() => setLanguage('zh')} aria-pressed={language === 'zh'} className={optionClass(language === 'zh')}>中文</button>
        </>
      )}
      {light && (
        <Link href="/pt-br/" hrefLang="pt-BR" lang="pt-BR" aria-label="Português do Brasil" aria-current={language === 'pt-BR' ? 'page' : undefined} className={optionClass(language === 'pt-BR')}>PT-BR</Link>
      )}
    </div>
  );
}
