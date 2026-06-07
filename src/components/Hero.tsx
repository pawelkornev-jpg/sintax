'use client';

import { useState, useEffect } from 'react';
import { HERO_STORIES } from '@/lib/data';
import { ArrowRight } from './Icons';

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % HERO_STORIES.length), 4500);
    return () => clearInterval(t);
  }, []);

  const s = HERO_STORIES[idx];
  const headline = 'STREETWEAR\n& HIGH ФЭШН';
  const parts = headline.split('\n');

  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-meta">
            <span><span className="dot"></span>DROP 03 / ВСКОРЕ · SS26</span>
            <span>EST. 2026 · MSK · SPB</span>
          </div>
          <h1 className="hero-title">
            {parts[0]}<br />
            <em>{parts[1]}</em>
          </h1>
          <div className="hero-sub">
            <h3>Коллекция, собранная вручную из архивов Tokyo, London, LA. Каждая вещь — отдельная грамматика.</h3>
            <div className="mono">№ 026 / 04 / 2026</div>
            <a href="#shop" className="hero-cta">
              Смотреть коллекцию <ArrowRight />
            </a>
          </div>
        </div>

        <div className="hero-right">
          {HERO_STORIES.map((st, i) => (
            <img
              key={i}
              src={st.img}
              alt={st.title}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: i === idx ? 1 : 0,
                transform: i === idx ? 'scale(1.04)' : 'scale(1)',
                transition: 'opacity 0.8s ease, transform 1.2s ease',
              }}
            />
          ))}
          <div className="hero-dots">
            {HERO_STORIES.map((_, i) => (
              <button
                key={i}
                className={`hero-dot ${i === idx ? 'active' : ''}`}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
          <div className="hero-right-meta">
            <div>
              <div>LOOK</div>
              <div className="look-no">{s.look}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div>{s.title}</div>
              <div style={{ opacity: 0.7 }}>{s.loc} — 35.6762°N</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-strip">
        {[
          ['ДОСТАВКА', 'БЕСПЛАТНО ОТ €180'],
          ['ВОЗВРАТ', '30 ДНЕЙ · БЕЗ ВОПРОСОВ'],
          ['КУРАТОРЫ', 'MSK · SPB · LON · TYO'],
          ['ИНДЕКС', '048 ПОЗИЦИЙ В АРХИВЕ'],
        ].map(([label, val]) => (
          <div key={label} className="hero-strip-cell">
            <span>{label}</span>
            <b>{val}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
