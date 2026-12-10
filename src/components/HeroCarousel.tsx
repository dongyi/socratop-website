'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Language = 'en' | 'zh';

const slides = {
  en: [
    { eyebrow: 'RUN LIGHT', title: 'Everything you need.\nNothing on your wrist.', description: 'Run with your iPhone and AirPods Pro 3. Get your pace, cadence and heart rate as you go.', detail: 'Heart rate with AirPods Pro 3 on iOS 26 or later.' },
    { eyebrow: 'STAY IN THE MOMENT', title: 'Your run,\nin your ear.', description: 'Hear your pace, heart rate and cadence without breaking your stride or looking at a screen.', detail: 'Spoken updates, right when you need them.' },
    { eyebrow: 'FIND YOUR RHYTHM', title: 'Every step\nhas a rhythm.', description: 'Set your cadence, follow the beat and find a rhythm that feels like yours.', detail: 'Adjustable running metronome · 160–200 BPM' },
  ],
  zh: [
    { eyebrow: '轻装出发', title: '跑步所需，\n不必戴在手上。', description: '带上 iPhone 和 AirPods Pro 3，跑步时掌握配速、步频和心率。', detail: 'AirPods Pro 3 心率功能需要 iOS 26 或更高版本。' },
    { eyebrow: '专注此刻', title: '你的跑步数据，\n说给你听。', description: '配速、心率、步频实时语音播报，不用低头，也不用打断节奏。', detail: '在需要的时候，听见自己的状态。' },
    { eyebrow: '找到节奏', title: '每一步，\n都有自己的节奏。', description: '设定目标步频，跟随节拍，跑出适合自己的韵律。', detail: '可调节跑步节拍器 · 160–200 BPM' },
  ],
};

export default function HeroCarousel({ language }: { language: Language }) {
  const [current, setCurrent] = useState(0);
  const [activePosition, setActivePosition] = useState(1);
  const track = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const content = slides[language];
  const loopedSlides = [content[2], ...content, content[0]];

  const scrollToPosition = (position: number, behavior: ScrollBehavior = 'smooth') => {
    const container = track.current;
    const card = container?.children[position] as HTMLElement | undefined;
    if (!container || !card) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : behavior;
    container.scrollTo({ left: card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2, behavior: motion as ScrollBehavior });
  };

  useEffect(() => {
    scrollToPosition(1, 'instant' as ScrollBehavior);
    return () => { if (settleTimer.current) clearTimeout(settleTimer.current); };
  }, []);

  const handleScroll = () => {
    const container = track.current;
    if (!container) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    const cards = Array.from(container.children) as HTMLElement[];
    const position = cards.reduce((closest, card, index) =>
      Math.abs(card.offsetLeft + card.offsetWidth / 2 - center) <
      Math.abs(cards[closest].offsetLeft + cards[closest].offsetWidth / 2 - center) ? index : closest, 0);
    setActivePosition(position);
    setCurrent((position + 2) % 3);
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      if (position === 0 || position === 4) {
        const destination = position === 0 ? 3 : 1;
        scrollToPosition(destination, 'instant' as ScrollBehavior);
        setActivePosition(destination);
      }
    }, 180);
  };

  return (
    <section className="hero-carousel" aria-roledescription="carousel" aria-label={language === 'zh' ? 'Cadence180 产品特色' : 'Cadence180 highlights'} onKeyDown={(event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); scrollToPosition(activePosition + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); scrollToPosition(activePosition - 1); }
    }}>
      <div className="hero-stage">
        <div className="hero-carousel-track" ref={track} onScroll={handleScroll}>
          {loopedSlides.map((_, position) => {
            const index = (position + 2) % 3;
            return (
              <div className={`hero-slide hero-slide-${index + 1}${activePosition === position ? ' is-active' : ''}`} key={position} aria-hidden="true">
                <div className="hero-slide-image" />
                <div className="hero-slide-shade" />
              </div>
            );
          })}
        </div>
        <div className="hero-copy-layer" aria-live="polite" aria-atomic="true">
          {content.map((slide, index) => {
            const active = current === index;
            return (
              <div className={`hero-copy${active ? ' is-visible' : ''}`} key={index} aria-hidden={!active}>
                <div className="hero-slide-content">
                  <p className="hero-eyebrow">CADENCE180 <span> / </span> {slide.eyebrow}</p>
                  <h1>{slide.title}</h1>
                  <p className="hero-description">{slide.description}</p>
                  <div className="hero-actions">
                    <a href="https://apps.apple.com/app/cadence180/id6746228613" target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1}>{language === 'zh' ? '在 App Store 下载' : 'Download on the App Store'}</a>
                    <a href="#cadence-features" tabIndex={active ? 0 : -1}>{language === 'zh' ? '探索更多' : 'Explore features'}</a>
                  </div>
                  <p className="hero-detail">{slide.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="hero-controls">
        <div className="hero-pagination" aria-label={language === 'zh' ? '选择画面' : 'Choose slide'}>
          {content.map((slide, index) => <button key={slide.eyebrow} className={index === current ? 'active' : ''} onClick={() => scrollToPosition(index + 1)} aria-label={`${language === 'zh' ? '第' : 'Slide '}${index + 1}${language === 'zh' ? '张' : ''}: ${slide.eyebrow}`} aria-current={index === current ? 'true' : undefined} />)}
        </div>
        <div className="hero-arrows">
          <button onClick={() => scrollToPosition(activePosition - 1)} aria-label={language === 'zh' ? '上一张' : 'Previous slide'}><ChevronLeft size={19} /></button>
          <button onClick={() => scrollToPosition(activePosition + 1)} aria-label={language === 'zh' ? '下一张' : 'Next slide'}><ChevronRight size={19} /></button>
        </div>
      </div>
    </section>
  );
}
