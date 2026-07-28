import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { confirmRemoveItem } from '../../utils/alerts';
import { formatCurrency } from '../../utils/currency';
import { ProductVisual } from '../products/ProductVisual';

export function CartItem({ item }) {
  const { product, quantity } = item;
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const handleRemove = async () => {
    const isConfirmed = await confirmRemoveItem(product.name);

    if (isConfirmed) {
      removeItem(product.id);
    }
  };

  const handleDecrease = () => {
    if (quantity === 1) {
      handleRemove();
      return;
    }

    decreaseQuantity(product.id);
  };

  const handleQuantityInput = (event) => {
    setQuantity(product.id, event.target.value);
  };

  return (
    <article className="cart-item">
      <ProductVisual product={product} compact />

      <div className="cart-item__body">
        <div className="cart-item__heading">
          <div>
            <h3>{product.name}</h3>
            <span>{formatCurrency(product.price)}</span>
          </div>
          <button
            className="remove-button"
            type="button"
            onClick={handleRemove}
            aria-label={`Hapus ${product.name} dari keranjang`}
          >
            <Trash2 size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-item__controls">
          <div className="quantity-control">
            <button
              type="button"
              onClick={handleDecrease}
              aria-label={`Kurangi quantity ${product.name}`}
            >
              <Minus size={15} aria-hidden="true" />
            </button>
            <label>
              <span className="sr-only">Quantity {product.name}</span>
              <input
                type="number"
                min="1"
                max="99"
                step="1"
                inputMode="numeric"
                value={quantity}
                onChange={handleQuantityInput}
              />
            </label>
            <button
              type="button"
              onClick={() => increaseQuantity(product.id)}
              disabled={quantity >= 99}
              aria-label={`Tambah quantity ${product.name}`}
            >
              <Plus size={15} aria-hidden="true" />
            </button>
          </div>

          <strong>{formatCurrency(product.price * quantity)}</strong>
        </div>
      </div>
    </article>
  );
}
