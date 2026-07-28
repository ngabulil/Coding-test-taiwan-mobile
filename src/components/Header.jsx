import { ShoppingBag } from 'lucide-react';
import { useCartTotals } from '../hooks/useCartTotals';

export function Header({ onOpenCart }) {
  const { quantity } = useCartTotals();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="/" aria-label="Rona Goods, halaman utama">
          <span className="brand__mark">R</span>
          <span>Rona Goods</span>
        </a>

        <button
          className="cart-trigger"
          type="button"
          onClick={onOpenCart}
          aria-label={`Buka keranjang, ${quantity} item`}
        >
          <ShoppingBag aria-hidden="true" size={20} strokeWidth={1.8} />
          <span className="cart-trigger__label">Keranjang</span>
          <span className="cart-trigger__count" aria-hidden="true">
            {quantity}
          </span>
        </button>
      </div>
    </header>
  );
}
