'use client';

import { useState, useEffect, useRef } from 'react';
import { Product } from '@/lib/data';
import { Close } from './Icons';

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product, size: string, el: HTMLImageElement | null) => void;
}

export default function QuickView({ product, onClose, onAdd }: QuickViewProps) {
  const [size, setSize] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => { setSize(null); }, [product?.id]);

  if (!product) return null;

  const doAdd = () => {
    if (!size) return;
    onAdd(product, size, imgRef.current);
    onClose();
  };

  return (
    <div className={`qv-scrim ${product ? 'open' : ''}`} onClick={onClose}>
      <div className="qv-card" onClick={e => e.stopPropagation()}>
        <button className="qv-close" onClick={onClose}>
          <Close size={12} /> ESC
        </button>
        <div className="qv-img">
          <img ref={imgRef} src={product.img} alt={product.title} />
        </div>
        <div className="qv-body">
          <h3>{product.title}</h3>
          <div className="sku">{product.sku} · {product.cat}</div>
          <div className="price">₽ {product.price.toLocaleString('ru-RU')}</div>
          <p>Лимитированный тираж. Плотный хлопок 330 GSM, oversized силуэт, принт методом пуф-печати. Производство — Москва.</p>
          <div className="qv-section-label">
            <span>РАЗМЕР</span>
            <span>ТАБЛИЦА РАЗМЕРОВ →</span>
          </div>
          <div className="qv-sizes">
            {product.sizes.map(s => (
              <button
                key={s}
                className={`size-pill ${product.oos.includes(s) ? 'oos' : ''} ${size === s ? 'selected' : ''}`}
                disabled={product.oos.includes(s)}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <button className="qv-add" disabled={!size} onClick={doAdd}>
            {size ? `ДОБАВИТЬ В КОРЗИНУ · ${size}` : 'ВЫБЕРИ РАЗМЕР'}
          </button>
          <div style={{ marginTop: 14, fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Доставка 1–4 дня по РФ · Возврат 30 дней
          </div>
        </div>
      </div>
    </div>
  );
}
