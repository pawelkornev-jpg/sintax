'use client';

import { useState, useCallback } from 'react';
import AnnounceBar from '@/components/AnnounceBar';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import { Band, Editorial, Lookbook, Categories } from '@/components/Sections';
import { DropCountdown, Journal, Newsletter, Footer } from '@/components/BottomSections';
import Cart, { CartItem } from '@/components/Cart';
import QuickView from '@/components/QuickView';
import { PRODUCTS, Product } from '@/lib/data';

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  const addToCart = useCallback((p: Product, size: string, imgEl: HTMLImageElement | null) => {
    const cartId = `${p.id}-${size}`;
    setCart(prev => {
      const ex = prev.find(x => x.cartId === cartId);
      if (ex) return prev.map(x => x.cartId === cartId ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { cartId, id: p.id, title: p.title, img: p.img, price: p.price, size, sku: p.sku, qty: 1 }];
    });

    // Fly animation
    if (imgEl) {
      const srcRect = imgEl.getBoundingClientRect();
      const cartBtn = document.querySelector('[data-cart-btn]');
      if (cartBtn) {
        const dstRect = cartBtn.getBoundingClientRect();
        const fly = document.createElement('img') as HTMLImageElement;
        fly.src = p.img;
        fly.className = 'fly-img';
        fly.style.left = srcRect.left + 'px';
        fly.style.top = srcRect.top + window.scrollY + 'px';
        fly.style.width = Math.min(80, srcRect.width * 0.3) + 'px';
        fly.style.height = Math.min(100, srcRect.height * 0.3) + 'px';
        document.body.appendChild(fly);
        requestAnimationFrame(() => {
          fly.style.transform = `translate(${dstRect.left - srcRect.left + 20}px, ${dstRect.top - (srcRect.top + window.scrollY) + 10}px) scale(0.2) rotate(10deg)`;
          fly.style.opacity = '0';
        });
        setTimeout(() => fly.remove(), 900);
      }
    }
  }, []);

  const incQty = (cartId: string) => setCart(prev => prev.map(x => x.cartId === cartId ? { ...x, qty: x.qty + 1 } : x));
  const decQty = (cartId: string) => setCart(prev => {
    const it = prev.find(x => x.cartId === cartId);
    if (!it) return prev;
    if (it.qty <= 1) return prev.filter(x => x.cartId !== cartId);
    return prev.map(x => x.cartId === cartId ? { ...x, qty: x.qty - 1 } : x);
  });
  const removeItem = (cartId: string) => setCart(prev => prev.filter(x => x.cartId !== cartId));

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <>
      <AnnounceBar />
      <Nav cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <Hero />
      <Band />
      <ProductsSection
        products={PRODUCTS}
        onAdd={addToCart}
        onQuickView={setQuickView}
      />
      <Editorial />
      <Lookbook onImage={setLightbox} />
      <Categories />
      <DropCountdown enabled={true} />
      <Journal />
      <Newsletter />
      <Footer />

      <Cart
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onInc={incQty}
        onDec={decQty}
        onRemove={removeItem}
      />

      <QuickView
        product={quickView}
        onClose={() => setQuickView(null)}
        onAdd={addToCart}
      />

      {lightbox && (
        <div className="lightbox-scrim" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Lightbox" />
          <button className="lightbox-close" onClick={() => setLightbox(null)}>ESC · ЗАКРЫТЬ ×</button>
        </div>
      )}
    </>
  );
}
