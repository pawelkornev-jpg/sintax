'use client';

import { useRef, useEffect } from 'react';
import { ArrowRight, Arrow } from './Icons';
import { CATEGORIES, LOOKBOOK_IMAGES } from '@/lib/data';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Band() {
  const words = ['SINTAX', 'STREETWEAR', 'HIGH FASHION', 'ARCHIVE', 'NO COPYCATS', 'MADE FOR THE STREETS'];
  const line: React.ReactNode[] = [];
  for (let i = 0; i < 14; i++) {
    const w = words[i % words.length];
    line.push(<span key={i}>{w}</span>, <span key={`${i}a`} className="slash">/</span>);
  }
  return (
    <div className="band">
      <div className="band-track">{line}{line}</div>
    </div>
  );
}

export function Editorial() {
  const ref = useReveal();
  return (
    <section className="editorial">
      <div className="edit-left">
        <img src="/images/p30.jpg" alt="Editorial" />
      </div>
      <div className="edit-right reveal" ref={ref}>
        <div>
          <div className="eyebrow">[ 03 ] · EDITORIAL · SS26</div>
          <h2>Это не<br />одежда —<br /><em>это синтаксис.</em></h2>
          <p style={{ marginTop: 24 }}>
            SINTAX собирает уличную униформу как язык: архив 90-х, спорт-мемы, эстетика восточной Европы, тяжёлый крой и лёгкий трикотаж. Каждый дроп — предложение. Иногда — вопрос.
          </p>
        </div>
        <div className="edit-list">
          {[
            ['01', 'ОРИГИНАЛЬНЫЙ КРОЙ', 'ВСЕ МОДЕЛИ'],
            ['02', 'ТКАНИ — TURKEY / JAPAN', '330 GSM+'],
            ['03', 'ОГРАНИЧЕННЫЙ ТИРАЖ', '≤ 200 ЕД / SKU'],
            ['04', 'ПРОИЗВЕДЕНО В МОСКВЕ', 'MSK · RU'],
          ].map(([num, name, meta]) => (
            <div key={num} className="edit-list-row">
              <span className="num">{num}</span>
              <span className="name">{name}</span>
              <span className="meta">{meta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Lookbook({ onImage }: { onImage: (src: string) => void }) {
  return (
    <section className="lookbook">
      <div className="section-head">
        <div className="eyebrow">[ 04 ]<br />LOOKBOOK</div>
        <h2>Поле /<br />Лукбук SS26</h2>
        <a href="#" className="chip" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
          ВСЕ 48 ОБРАЗОВ <Arrow />
        </a>
      </div>
      <div className="mosaic">
        <div className="look-text-cell">
          <div className="mono">ОБЪЕКТ / 07</div>
          <h4>Без<br />фильтра.<br />Без<br />извинений.</h4>
          <div className="mono">→ LOOK 04·05·06</div>
        </div>
        {LOOKBOOK_IMAGES.map((l, i) => (
          <div key={i} className={`mosaic-cell ${l.cls}`} onClick={() => onImage(l.src)}>
            <img src={l.src} alt={l.cap} />
            <div className="cap">
              <b>{l.cap}</b>
              <span>SS26 · ВЫХОД 05.26</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="cats">
      {CATEGORIES.map(c => (
        <div key={c.id} className="cat">
          <img src={c.img} alt={c.name} />
          <div className="cat-overlay" />
          <span className="cat-count mono">{c.count} ПОЗИЦИЙ</span>
          <div className="cat-label">
            <h3>{c.name}</h3>
            <span className="arrow"><ArrowRight size={18} /></span>
          </div>
        </div>
      ))}
    </section>
  );
}
