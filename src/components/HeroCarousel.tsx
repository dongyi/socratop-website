'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

import type { Language } from '@/contexts/LanguageContext';
import { cadenceStoreUrl } from '@/lib/cadence-localization';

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
  'pt-BR': [
    { eyebrow: 'CORRA LEVE', title: 'Sua corrida,\nsem relógio.', description: 'Corra com o iPhone e os AirPods Pro 3. Acompanhe pace, cadência e frequência cardíaca durante o treino.', detail: 'Frequência cardíaca com AirPods Pro 3 e iOS 26 ou posterior.' },
    { eyebrow: 'CORRA SEM DISTRAÇÕES', title: 'Sua corrida\nnos ouvidos.', description: 'Ouça seu pace, sua frequência cardíaca e sua cadência sem olhar para a tela.', detail: 'Avisos por voz ao longo do treino.' },
    { eyebrow: 'ACHE SEU RITMO', title: 'Cada passo\ntem seu ritmo.', description: 'Defina sua meta de cadência, siga as batidas e encontre seu ritmo.', detail: 'Metrônomo ajustável para corrida.' },
  ],
};

const labels = {
  en: { highlights: 'Cadence180 highlights', download: 'Download on the App Store', explore: 'Explore features', choose: 'Choose slide', slide: 'Slide ', pause: 'Pause carousel', play: 'Play carousel' },
  zh: { highlights: 'Cadence180 产品特色', download: '在 App Store 下载', explore: '探索更多', choose: '选择画面', slide: '第', pause: '暂停轮播', play: '播放轮播' },
  'pt-BR': { highlights: 'Destaques do Cadence180', download: 'Baixar na App Store', explore: 'Conheça os recursos', choose: 'Escolher slide', slide: 'Slide ', pause: 'Pausar carrossel', play: 'Reproduzir carrossel' },
};

const DWELL_MS = 6000;
const SLIDE_MS = 1000;

export default function HeroCarousel({ language }: { language: Language }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [moving, setMoving] = useState(true);
  const [visible, setVisible] = useState(true);
  const [progressKey, setProgressKey] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const activePosition = useRef(1);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animation = useRef<number | null>(null);
  const remaining = useRef(DWELL_MS);
  const content = slides[language];
  const copy = labels[language];
  const loopedSlides = [content[2], ...content, content[0]];

  const centerOf = (container: HTMLDivElement, position: number) => {
    const card = container.children[position] as HTMLElement | undefined;
    return card ? card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2 : null;
  };

  const stopAnimation = () => {
    if (animation.current !== null) cancelAnimationFrame(animation.current);
    animation.current = null;
    if (track.current) track.current.style.scrollSnapType = '';
  };

  const goTo = (position: number, instant = false) => {
    const container = track.current;
    if (!container) return;
    const target = centerOf(container, position);
    if (target === null) return;
    stopAnimation();
    if (instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      container.scrollLeft = target;
      return;
    }
    setMoving(true);
    container.style.scrollSnapType = 'none';
    const start = container.scrollLeft;
    let startTime: number | null = null;
    const frame = (time: number) => {
      if (startTime === null) startTime = time;
      const progress = Math.min((time - startTime) / SLIDE_MS, 1);
      const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      container.scrollLeft = start + (target - start) * eased;
      if (progress < 1) animation.current = requestAnimationFrame(frame);
      else { animation.current = null; container.style.scrollSnapType = ''; }
    };
    animation.current = requestAnimationFrame(frame);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    goTo(1, true);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (settleTimer.current) clearTimeout(settleTimer.current);
      stopAnimation();
    };
  }, []);

  useEffect(() => {
    if (moving || !playing || !visible) return;
    const started = performance.now();
    const timer = window.setTimeout(() => {
      remaining.current = DWELL_MS;
      goTo(activePosition.current + 1);
    }, remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - started));
    };
  }, [moving, playing, visible, progressKey]);

  const handleScroll = () => {
    const container = track.current;
    if (!container) return;
    setMoving(true);
    const center = container.scrollLeft + container.clientWidth / 2;
    const cards = Array.from(container.children) as HTMLElement[];
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    let closest = 0;
    cards.forEach((card, index) => {
      const offset = (card.offsetLeft + card.offsetWidth / 2 - center) / step;
      const caption = card.querySelector<HTMLElement>('.hero-slide-content');
      if (caption) {
        caption.style.transform = `translateX(${Math.max(-160, Math.min(160, offset * 160))}px)`;
        caption.style.opacity = String(Math.max(0, 1 - Math.abs(offset) * 2));
      }
      if (Math.abs(offset) < Math.abs((cards[closest].offsetLeft + cards[closest].offsetWidth / 2 - center) / step)) closest = index;
    });
    activePosition.current = closest;
    setCurrent((closest + 2) % 3);
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      if (animation.current !== null) return;
      if (closest === 0 || closest === 4) {
        const destination = closest === 0 ? 3 : 1;
        activePosition.current = destination;
        goTo(destination, true);
      }
      remaining.current = DWELL_MS;
      setProgressKey((key) => key + 1);
      setMoving(false);
    }, 180);
  };

  const interrupt = () => { if (animation.current !== null) stopAnimation(); };
  const isProgressRunning = playing && visible && !moving;

  return (
    <section className="hero-carousel" aria-roledescription="carousel" aria-label={copy.highlights} onKeyDown={(event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); goTo(activePosition.current + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(activePosition.current - 1); }
    }}>
      <div className="hero-stage">
        <div className="hero-carousel-track" ref={track} onScroll={handleScroll} onTouchStart={interrupt} onPointerDown={interrupt} onWheel={(event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) interrupt(); }}>
          {loopedSlides.map((slide, position) => {
            const index = (position + 2) % 3;
            const active = current === index && (position === activePosition.current);
            return (
              <article className={`hero-slide hero-slide-${index + 1}${active ? ' is-active' : ''}`} key={position} aria-hidden={!active}>
                <div className="hero-slide-image" />
                <div className="hero-slide-shade" />
                <div className="hero-slide-content" style={position === 1 ? undefined : { opacity: 0 }}>
                  <p className="hero-eyebrow">CADENCE180 <span> / </span> {slide.eyebrow}</p>
                  <h1>{slide.title}</h1>
                  <p className="hero-description">{slide.description}</p>
                  <div className="hero-actions">
                    <a href={cadenceStoreUrl(language)} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1}>{copy.download}</a>
                    <a href="#cadence-features" tabIndex={active ? 0 : -1}>{copy.explore}</a>
                  </div>
                  <p className="hero-detail">{slide.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="hero-controls">
        <div className="hero-pagination" aria-label={copy.choose}>
          {content.map((slide, index) => (
            <button key={index} className={`hero-dot${index === current ? ' active' : ''}`} onClick={() => goTo(index + 1)} aria-label={`${copy.slide}${index + 1}${language === 'zh' ? '张' : ''}: ${slide.eyebrow}`} aria-current={index === current ? 'true' : undefined}>
              <span className="hero-dot-track">{index === current && <span key={progressKey} className="hero-dot-progress" style={{ animationPlayState: isProgressRunning ? 'running' : 'paused' }} />}</span>
            </button>
          ))}
        </div>
        <button className="hero-play" onClick={() => setPlaying((value) => !value)} aria-label={playing ? copy.pause : copy.play}>
          {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </button>
      </div>
    </section>
  );
}
