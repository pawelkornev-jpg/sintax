'use client';

export interface CartItem {
  cartId: string;
  id: string;
  title: string;
  img: string;
  price: number;
  size: string;
  sku: string;
  qty: number;
}

interface CartProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onInc: (cartId: string) => void;
  onDec: (cartId: string) => void;
  onRemove: (cartId: string) => void;
}

export default function Cart({ open, items, onClose, onInc, onDec, onRemove }: CartProps) {
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  return (
    <>
      <div className={`drawer-scrim ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`drawer ${open ? 'open' : ''}`}>
        <div className="drawer-head">
          <h3>Корзина ({items.length})</h3>
          <button className="drawer-close" onClick={onClose}>ЗАКРЫТЬ ×</button>
        </div>
        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              Корзина пуста.<br /><br />
              <span className="mono" style={{ fontSize: 11 }}>НАЧНИ С DROP 03 ↓</span>
            </div>
          ) : items.map(it => (
            <div className="cart-row" key={it.cartId}>
              <img src={it.img} alt={it.title} />
              <div>
                <div className="t">{it.title}</div>
                <div className="m">РАЗМЕР · {it.size} / {it.sku}</div>
                <div className="qty">
                  <button onClick={() => onDec(it.cartId)}>−</button>
                  <span>{it.qty}</span>
                  <button onClick={() => onInc(it.cartId)}>+</button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="price">₽ {(it.price * it.qty).toLocaleString('ru-RU')}</div>
                <button className="remove" onClick={() => onRemove(it.cartId)}>УДАЛИТЬ</button>
              </div>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <div className="drawer-total">
            <span>ИТОГО</span>
            <span className="mono">₽ {total.toLocaleString('ru-RU')}</span>
          </div>
          <div className="drawer-sub">Доставка рассчитывается при оплате · RU / Worldwide</div>
          <button
            className="drawer-checkout"
            disabled={items.length === 0}
            style={{ opacity: items.length === 0 ? 0.4 : 1, cursor: items.length === 0 ? 'not-allowed' : 'pointer' }}
          >
            К ОПЛАТЕ →
          </button>
        </div>
      </div>
    </>
  );
}
