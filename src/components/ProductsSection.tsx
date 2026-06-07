'use client';

import { useRef, useEffect, useState } from 'react';
import { Product } from '@/lib/data';

interface ProductCardProps {
  p: Product;
  index: number;
  onAdd: (p: Product, size: string, el: HTMLImageElement | null) => void;
  onQuickView: (p: Product) => void;
}

function ProductCard({ p, index, onAdd, onQuickView }: ProductCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); }
      });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="product reveal" ref={ref} onClick={() => onQuickView(p)}>
      <div className="product-img-wrap">
        {p.badge && (
          <span className={`product-badge ${(p.badge === 'NEW' || p.badge === 'HOT') ? 'accent' : ''}`}>
            {p.badge}
          </span>
        )}
        <span className="product-index mono">#{String(index).padStart(3, '0')}</span>
        <img className="product-img" src={p.img} alt={p.title} ref={imgRef} />
        <img className="product-img alt" src={p.alt} alt="" />
        <div className="size-overlay" onClick={e => e.stopPropagation()}>
          {p.sizes.map(s => (
            <button
              key={s}
              className={`size-pill ${p.oos.includes(s) ? 'oos' : ''}`}
              onClick={e => {
                e.stopPropagation();
                if (!p.oos.includes(s)) onAdd(p, s, imgRef.current);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="product-info">
        <div className="product-title">{p.title}</div>
        <div className="product-price">₽ {p.price.toLocaleString('ru-RU')}</div>
        <div className="product-meta">
          <span>{p.cat} · {p.sku}</span>
          <span className="color-dots">
            {p.colors.map((c, i) => <span key={i} style={{ background: c }} />)}
          </span>
        </div>
      </div>
    </div>
  );
}

interface ProductsSectionProps {
  products: Product[];
  onAdd: (p: Product, size: string, el: HTMLImageElement | null) => void;
  onQuickView: (p: Product) => void;
}

const CATS = ['ALL', 'TOPS', 'BOTTOMS', 'OUTERWEAR', 'KNITWEAR', 'SETS'];

export default function ProductsSection({ products, onAdd, onQuickView }: ProductsSectionProps) {
  const [filter, setFilter] = useState('ALL');
  const filtered = filter === 'ALL' ? products : products.filter(p => p.cat === filter);

  return (
    <section id="shop">
      <div className="section-head">
        <div className="eyebrow">[ 02 ]<br />SHOP</div>
        <h2>Последние<br />поступления</h2>
        <div className="filters">
          {CATS.map(c => (
            <button key={c} className={`chip ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="products">
        {filtered.map((p, i) => (
          <ProductCard key={p.id} p={p} index={i + 1} onAdd={onAdd} onQuickView={onQuickView} />
        ))}
      </div>
    </section>
  );
}
