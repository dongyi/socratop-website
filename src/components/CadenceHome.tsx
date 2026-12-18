'use client';

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import { cadencePortugueseDescription, cadencePortugueseFaq, cadenceStoreUrl } from "@/lib/cadence-localization";

export default function Home() {
  const { t, language } = useLanguage();
  const isBrazilianPortuguese = language === 'pt-BR';
  const appStoreUrl = cadenceStoreUrl(language);
  const faqItems = isBrazilianPortuguese ? cadencePortugueseFaq : language === 'zh' ? [
    { question: 'Cadence180 是什么？', answer: 'Cadence180 是一款跑步应用，提供节拍器、GPS 追踪和语音指导，帮助跑者掌握节奏。' },
    { question: '可以使用 AirPods Pro 3 监测心率吗？', answer: '可以。使用 iOS 26 或更高版本的 iPhone，连接 AirPods Pro 3 并开启心率监测。' },
    { question: '如何分析 FIT 文件？', answer: '使用运动分析工具上传 FIT 文件，即可查看心率、配速、功率和训练记录等数据。' },
    { question: '可以连接 Strava 吗？', answer: '可以。通过个人中心连接 Strava，即可使用相关运动数据功能。' },
  ] : [
    { question: 'What is Cadence180?', answer: 'Cadence180 is a running app with a metronome, GPS tracking and voice coaching to help you find your rhythm.' },
    { question: 'Can I monitor heart rate with AirPods Pro 3?', answer: 'Yes. Connect AirPods Pro 3 to an iPhone running iOS 26 or later and enable heart rate monitoring.' },
    { question: 'How can I analyze a FIT file?', answer: 'Upload a FIT file in the workout analyzer to explore metrics such as heart rate, pace, power and session data.' },
    { question: 'Can I connect Strava?', answer: 'Yes. Connect Strava in your personal profile to use the associated activity data features.' },
  ];
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Cadence180',
    description: isBrazilianPortuguese ? cadencePortugueseDescription : 'An iPhone running app with spoken pace, heart rate, and cadence updates. AirPods Pro 3 can provide workout heart rate without a running watch.',
    url: isBrazilianPortuguese ? 'https://runner.socratop.com/pt-br/' : 'https://runner.socratop.com',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    downloadUrl: appStoreUrl,
    screenshot: [
      'https://runner.socratop.com/images/cadence-home.png',
      'https://runner.socratop.com/images/cadence-coach.png',
      'https://runner.socratop.com/images/cadence-settings.png'
    ],
    featureList: isBrazilianPortuguese ? [t('smart_metronome_new'), t('gps_tracking_new'), t('music_integration_new'), t('background_support')] : [
      'Smart Metronome with adjustable BPM (160-200)',
      'Precise GPS tracking with intelligent filtering',
      'Apple Music and podcast integration',
      'Background audio support',
      'Pace and distance tracking',
      'AirPods Pro 3 workout heart rate on iOS 26 or later',
      'Spoken pace, heart rate, and cadence updates'
    ],
    author: {
      '@type': 'Organization',
      name: 'Cadence Team',
      email: 'juvenpp@gmail.com'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />

      <div className="min-h-screen bg-[#fff6ef] text-[#2e1b20] overflow-x-hidden">

        <HeroCarousel language={language} />

        {/* ── DIVIDER ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent mx-8" />

        {/* ── FEATURES: Cadence App ── */}
        <section id="cadence-features" className="py-16 lg:py-24 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <h2 id="airpods-setup" className="scroll-mt-28 text-4xl md:text-5xl font-black leading-tight tracking-tight mb-5">
                  {t('cadence_setup_title')}
                </h2>
                <ol className="mb-8 max-w-lg list-decimal space-y-3 pl-6 text-base leading-relaxed text-[#624943] marker:font-semibold marker:text-[#a54530]">
                  <li>{t('cadence_setup_pair')}</li>
                  <li>{t('cadence_setup_permissions')}</li>
                  <li>{t('cadence_setup_start')}</li>
                </ol>
                <p className="mb-6 max-w-lg text-sm leading-relaxed text-[#70524b]">
                  {t('cadence_metric_sources')}
                </p>
                <a
                  href={appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-400 active:scale-95 text-black font-bold px-7 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-orange-500/20"
                >
                  <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.29-2.17 3.85.03 3.05 2.67 4.06 2.7 4.07-.03.07-.42 1.44-1.38 2.66M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  {t('cadence_app_store_cta')}
                </a>
              </div>

              {/* Feature cards grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                      </svg>
                    ),
                    num: '01',
                    title: t('smart_metronome_new'),
                    desc: t('smart_metronome_desc_new'),
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    ),
                    num: '02',
                    title: t('gps_tracking_new'),
                    desc: t('gps_tracking_desc_new'),
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M6.343 6.343a9 9 0 000 12.728m2.829-9.9a5 5 0 000 7.072M12 12h.01" />
                      </svg>
                    ),
                    num: '03',
                    title: t('music_integration_new'),
                    desc: t('music_integration_desc_new'),
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    ),
                    num: '04',
                    title: t('background_support'),
                    desc: t('background_support_desc'),
                  },
                ].map((f) => (
                  <div
                    key={f.num}
                    className="group relative bg-[#fae4d9] hover:bg-[#f6d4c6] rounded-2xl p-5 transition-all duration-300"
                  >
                    <div className="text-[#a54530] mb-4">{f.icon}</div>
                    <div className="text-[10px] text-[#a54530] font-bold tracking-widest mb-1">{f.num}</div>
                    <h4 className="text-sm font-bold text-[#2e1b20] mb-2">{f.title}</h4>
                    <p className="text-[#70524b] text-xs leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── DIVIDER ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#d69b87]/40 to-transparent mx-8" />

        {/* ── APP SCREENSHOTS ── */}
        <section className="py-24 px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#f8ded1]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,#ffe9cc_0%,transparent_45%),radial-gradient(ellipse_at_85%_85%,#f9bcae_0%,transparent_45%)]" />

          <div className="relative max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#9c3c28]/10 rounded-full px-4 py-1.5 mb-6">
                <span className="text-[#8d3424] text-xs font-bold tracking-[0.15em] uppercase">{isBrazilianPortuguese ? 'O app em uso' : 'See it in action'}</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black tracking-tight text-[#2e1b20]">
                {t('see_in_action')}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[
                { src: '/images/cadence-home.png', title: t('screenshot_home_title'), desc: t('screenshot_home_desc') },
                { src: '/images/cadence-coach.png', title: t('screenshot_coach_title'), desc: t('screenshot_coach_desc') },
                { src: '/images/cadence-settings.png', title: t('screenshot_settings_title'), desc: t('screenshot_settings_desc') },
              ].map((item, i) => (
                <div key={i} className="group text-center">
                  <div className="relative mx-auto mb-6 w-fit">
                    {i === 1 && (
                      <div className="absolute inset-[-10px] rounded-[44px] bg-orange-500/15 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    )}
                    <div className={`relative w-[180px] h-[390px] rounded-[36px] border overflow-hidden shadow-2xl mx-auto ${
                      i === 1
                        ? 'border-orange-500/30 shadow-orange-500/15'
                        : 'border-white/10'
                    }`}>
                      <Image
                        src={item.src}
                        alt={item.title}
                        width={180}
                        height={390}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="text-base font-bold mb-2 text-[#2e1b20]">{item.title}</h3>
                  <p className="text-[#684b4d] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DIVIDER ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-orange-500/25 to-transparent mx-8" />

        {/* ── DATA PLATFORM ── */}
        <section id="platform-features" className="py-24 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-[#d69b87]/40" />
              <span className="text-[#a54530] text-xs font-bold tracking-[0.2em] uppercase">{isBrazilianPortuguese ? 'Plataforma de dados' : 'Data Platform'}</span>
              <div className="h-px flex-1 bg-[#d69b87]/40" />
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
              <div>
                <h2 className="text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6">
                  {t('data_platform_title')}
                </h2>
                <p className="text-[#70524b] text-lg leading-relaxed mb-8 max-w-lg">
                  {t('data_platform_subtitle')}
                </p>
                <p className="text-[#79574f] text-sm leading-relaxed max-w-sm">
                  {t('data_platform_subtitle')}
                </p>
              </div>

              {/* Platform feature list */}
              <div className="space-y-3">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    ),
                    title: t('strava_integration'),
                    desc: t('strava_integration_desc'),
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    ),
                    title: t('data_visualization'),
                    desc: t('data_visualization_desc'),
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    ),
                    title: t('equipment_management'),
                    desc: t('equipment_management_desc'),
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    ),
                    title: t('personal_profile'),
                    desc: t('personal_profile_desc'),
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group flex items-start gap-4 bg-[#fae4d9] hover:bg-[#f6d4c6] rounded-2xl px-5 py-4 transition-all duration-300"
                  >
                    <div className="text-[#a54530] mt-0.5 shrink-0">{item.icon}</div>
                    <div>
                      <div className="text-[#2e1b20] font-semibold text-sm mb-1">{item.title}</div>
                      <div className="text-[#70524b] text-xs leading-relaxed">{item.desc}</div>
                    </div>
                    <svg className="w-4 h-4 text-[#88645c] group-hover:text-[#a54530] ml-auto mt-0.5 shrink-0 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-24 px-6 lg:px-8 bg-[#fff6ef]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-center mb-12">
              {isBrazilianPortuguese ? 'Perguntas frequentes' : language === 'zh' ? '常见问题' : 'Frequently asked questions'}
            </h2>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <article key={item.question} className="rounded-2xl bg-[#fae4d9] p-6 md:p-7">
                  <h3 className="text-lg font-bold text-[#2e1b20]">{item.question}</h3>
                  <p className="mt-3 text-[#70524b] leading-relaxed">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-24 px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#f8ddd2]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d69b87]/40 to-transparent" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-orange-600/6 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/60 rounded-full px-4 py-1.5 mb-8">
              <span className="text-[#70524b] text-xs font-bold tracking-[0.15em] uppercase">{isBrazilianPortuguese ? 'Contato' : 'Contact'}</span>
            </div>

            <h2 className="text-6xl md:text-7xl font-black tracking-tight mb-6 leading-none">
              {t('contact_title')}
            </h2>
            <p className="text-[#70524b] text-lg mb-12 max-w-lg mx-auto">
              {t('contact_description')}
            </p>

            <a
              href="mailto:juvenpp@gmail.com?subject=Cadence App Inquiry"
              className="group inline-flex items-center gap-4 bg-white/60 hover:bg-white/80 rounded-2xl px-8 py-5 transition-all duration-300"
            >
              <div className="w-10 h-10 bg-orange-500/15 rounded-full flex items-center justify-center group-hover:bg-orange-500/25 transition-colors">
                <svg className="w-5 h-5 text-[#a54530]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="text-[#2e1b20] font-bold">{t('email_us')}</div>
                <div className="text-[#a54530] text-sm">juvenpp@gmail.com</div>
              </div>
              <svg className="w-5 h-5 text-[#79574f] group-hover:text-[#a54530] ml-4 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="py-8 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[#2e1b20] font-black tracking-tight">Cadence180</span>
            </div>
            <a href="/privacy_policy/" className="text-[#79574f] hover:text-[#a54530] text-sm underline underline-offset-4">{isBrazilianPortuguese ? 'Política de privacidade' : language === 'zh' ? '隐私政策' : 'Privacy Policy'}</a>
            <p className="text-[#79574f] text-sm">{t('footer_copyright')}</p>
            {language === 'zh' && (
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#79574f] hover:text-[#70524b] text-xs transition-colors"
              >
                {t('icp_filing')}
              </a>
            )}
          </div>
        </footer>

      </div>
    </>
  );
}
