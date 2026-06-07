'use client';

import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Arrow } from './Icons';
import { JOURNAL } from '@/lib/data';

export function DropCountdown({ enabled = true }: { enabled?: boolean }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const target = useMemo(() => Date.now() + (9 * 24 + 7) * 3600 * 1000 + 42 * 60 * 1000, []);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (24 * 3600 * 1000));
  const hours = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000));
  const mins = Math.floor((diff % (3600 * 1000)) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  if (!enabled) return null;
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <section className="drop">
      <div className="eyebrow">УПУСТИТЬ НЕЛЬЗЯ / DROP 03</div>
      <h2>
        GRAMMA<em>t</em>RIK<br />
        <em>S</em>S26 <em>⁄</em> DROP 03
      </h2>
      <div className="countdown">
        {[['ДНЕЙ', pad(days)], ['ЧАСОВ', pad(hours)], ['МИНУТ', pad(mins)], ['СЕКУНД', pad(secs)]].map(([label, val]) => (
          <div key={label} className="countdown-cell">
            <b>{val}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12 }}>
        <a href="#" className="drop-cta">ЗАБРОНИРОВАТЬ МЕСТО <ArrowRight /></a>
      </div>
    </section>
  );
}

export function Journal() {
  return (
    <>
      <div className="section-head" style={{ borderTop: '1px solid var(--ink)' }}>
        <div className="eyebrow">[ 06 ]<br />JOURNAL</div>
        <h2>Дневник /<br />истории</h2>
        <a href="#" className="chip">ВСЕ СТАТЬИ <Arrow /></a>
      </div>
      <section className="journal">
        {JOURNAL.map(j => (
          <article key={j.id} className="journal-item">
            <div className="journal-img"><img src={j.img} alt={j.title} /></div>
            <span className="cat-tag">{j.tag}</span>
            <h3>{j.title}</h3>
            <div className="date"><span>{j.date}</span><span>{j.read}</span></div>
          </article>
        ))}
      </section>
    </>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('> невалидный email. проверь.');
      return;
    }
    setStatus('> ты в списке. код SINTAX10 — в инбоксе.');
    setEmail('');
    setTimeout(() => setStatus(''), 5000);
  };
  return (
    <section className="newsletter">
      <div>
        <h2>Раньше всех.<br /><em>Меньше всех.</em></h2>
        <p>Первые ссылки на дропы, закрытые превью, код SINTAX10 на первую покупку. Никакого шума.</p>
      </div>
      <div>
        <form className="nl-form" onSubmit={submit}>
          <input
            type="email"
            placeholder="твой email →"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button type="submit">ПОДПИСАТЬСЯ</button>
        </form>
        <div className="nl-checks">
          {[['МУЖСКОЕ', true], ['ЖЕНСКОЕ', true], ['АРХИВ / SAMPLE SALE', false]].map(([label, checked]) => (
            <label key={label as string} className="nl-check">
              <input type="checkbox" defaultChecked={checked as boolean} /> {label}
            </label>
          ))}
        </div>
        <div className="nl-status mono">{status}</div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="foot-grid">
        <div className="foot-brand">
          <div className="word">SINTAX</div>
          <div className="tag">STREETWEAR &amp; HIGH FASHION · EST. 2026</div>
        </div>
        {[
          ['Магазин', ['Новинки', 'Мужчинам', 'Женщинам', 'Архив', 'Sale']],
          ['Помощь', ['Доставка', 'Возврат', 'Размеры', 'FAQ', 'Контакты']],
          ['Студии', ['Москва, Никольская 10', 'СПб, Рубинштейна 3', 'Online 24/7']],
          ['Связь', ['@sintax.world', 'Telegram', 'hello@sintax.ru', '+7 495 000 0000']],
        ].map(([h, items]) => (
          <div key={h as string} className="foot-col">
            <h5>{h as string}</h5>
            {(items as string[]).map(it => <a key={it} href="#">{it}</a>)}
          </div>
        ))}
      </div>
      <div className="foot-bottom">
        <span>© SINTAX 2026 · Все права охраняются</span>
        <div className="right">
          <a href="#">Политика конфиденциальности</a>
          <a href="#">Cookies</a>
          <a href="#">ru / en</a>
        </div>
      </div>
    </footer>
  );
}
