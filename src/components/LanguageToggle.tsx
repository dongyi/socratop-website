'use client';

import { useLanguage } from '@/contexts/LanguageContext';

interface LanguageToggleProps {
  className?: string;
  light?: boolean;
}

export default function LanguageToggle({ className = '', light = false }: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`flex items-center ${light ? "bg-[#f3ded3] border-[#e3c0af]" : "bg-gray-900/80 border-gray-600"} backdrop-blur-sm border rounded-full p-0.5 ${className}`}>
      <button
        onClick={() => setLanguage('en')}
        className={`px-2 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
          language === 'en'
            ? light ? 'bg-white text-[#2e1b20]' : 'bg-white text-black'
            : light ? 'text-[#70524b] hover:text-[#2e1b20]' : 'text-gray-300 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('zh')}
        className={`px-2 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
          language === 'zh'
            ? light ? 'bg-white text-[#2e1b20]' : 'bg-white text-black'
            : light ? 'text-[#70524b] hover:text-[#2e1b20]' : 'text-gray-300 hover:text-white'
        }`}
      >
        中文
      </button>
    </div>
  );
}