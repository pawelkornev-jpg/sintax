'use client';

import { useState } from 'react';
import { SearchIcon, UserIcon, BagIcon } from './Icons';

interface NavProps {
  cartCount: number;
  onOpenCart: () => void;
}

const links = [
  { id: 'new', label: 'НОВОЕ', sub: ['ВСЁ НОВОЕ', 'DROP 03', 'FW26 ARCHIVE', 'PRE-ORDER'] },
  { id: 'men', label: 'МУЖЧИНАМ', sub: ['ВСЕ', 'TOPS', 'BOTTOMS', 'OUTERWEAR', 'SETS', 'ACCESSORIES'] },
  { id: 'women', label: 'ЖЕНЩИНАМ', sub: ['ВСЕ', 'TOPS', 'DENIM', 'OUTERWEAR', 'ACCESSORIES'] },
  { id: 'sale', label: 'SALE', sub: ['UP TO -40%', 'SAMPLE SALE', 'LAST CHANCE'] },
];

export default function Nav({ cartCount, onOpenCart }: NavProps) {
  const [menu, setMenu] = useState<string | null>(null);

  return (
    <header className="nav" onMouseLeave={() => setMenu(null)}>
      <div className="nav-inner">
        <div className="nav-left">
          {links.map(l => (
            <button
              key={l.id}
              className={`nav-link ${menu === l.id ? 'active' : ''}`}
              onMouseEnter={() => setMenu(l.id)}
            >
              {l.label}
            </button>
          ))}
        </div>
        <a href="#top" className="logo-mark">SINTAX</a>
        <div className="nav-right">
          <button className="icon-btn" title="Search"><SearchIcon /> ПОИСК</button>
          <button className="icon-btn" title="Account"><UserIcon /> ВОЙТИ</button>
          <button
            className="icon-btn"
            onClick={onOpenCart}
            title="Cart"
            data-cart-btn
          >
            <BagIcon /> КОРЗИНА
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>

      {menu && (() => {
        const link = links.find(l => l.id === menu)!;
        return (
          <div className="mega-menu">
            <div className="mega-menu-grid">
              <div className="mega-menu-label">{link.label} · КАТЕГОРИИ</div>
              <div className="mega-menu-links">
                {link.sub.map((it, i) => (
                  <a key={i} href="#">{it}</a>
                ))}
              </div>
              <div className="mega-menu-previews">
                <div>ПОСЛЕДНИЙ ДРОП</div>
                <div className="mega-menu-previews-imgs">
                  <img src="/images/p01.jpg" alt="" />
                  <img src="/images/p15.jpg" alt="" />
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </header>
  );
}
