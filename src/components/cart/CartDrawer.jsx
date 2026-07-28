import { useEffect, useRef } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { useCartTotals } from '../../hooks/useCartTotals';
import { useCartStore } from '../../store/useCartStore';
import {
  confirmCheckout,
  processCheckout,
  showCheckoutSuccess,
  showEmptyCartAlert,
} from '../../utils/alerts';
import { formatCurrency } from '../../utils/currency';
import { CartItem } from './CartItem';

export function CartDrawer({ isOpen, onClose }) {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const { quantity, price } = useCartTotals();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleCheckout = async () => {
    if (items.length === 0) {
      await showEmptyCartAlert();
      return;
    }

    const isConfirmed = await confirmCheckout({
      quantity,
      formattedTotal: formatCurrency(price),
    });

    if (!isConfirmed) {
      return;
    }

    await processCheckout();
    clearCart();
    onClose();
    await showCheckoutSuccess();
  };

  return (
    <div
      className={`cart-layer ${isOpen ? 'cart-layer--open' : ''}`}
      aria-hidden={!isOpen}
    >
      <button
        className="cart-backdrop"
        type="button"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        aria-label="Tutup keranjang"
      />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-drawer__header">
          <div>
            <p className="section-kicker">Pesanan Anda</p>
            <h2 id="cart-title">Keranjang</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-drawer__summary" aria-live="polite">
          <span>Total quantity</span>
          <strong>
            {quantity} {quantity === 1 ? 'item' : 'items'}
          </strong>
        </div>

        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-cart__icon">
                <ShoppingBag size={28} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3>Keranjang masih kosong</h3>
              <p>Produk yang Anda tambahkan akan muncul di sini.</p>
              <button type="button" onClick={onClose}>
                Lihat koleksi
              </button>
            </div>
          ) : (
            items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))
          )}
        </div>

        <div className="cart-drawer__footer">
          <div className="cart-total-row">
            <span>Subtotal</span>
            <strong>{formatCurrency(price)}</strong>
          </div>
          <p>Biaya pengiriman dihitung pada langkah berikutnya.</p>
          <button
            className="checkout-button"
            type="button"
            onClick={handleCheckout}
          >
            Checkout
            <span>{formatCurrency(price)}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
