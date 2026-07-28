import { Plus } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { showAddedNotification } from '../../utils/alerts';
import { formatCurrency } from '../../utils/currency';
import { ProductVisual } from './ProductVisual';

export function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product);
    showAddedNotification(product.name);
  };

  return (
    <article className="product-card">
      <ProductVisual product={product} />

      <div className="product-card__content">
        <span className="product-card__category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="product-card__footer">
          <span className="product-card__price">
            {formatCurrency(product.price)}
          </span>
          <button
            className="add-button"
            type="button"
            onClick={handleAddToCart}
            aria-label={`Tambahkan ${product.name} ke keranjang`}
          >
            <Plus size={18} aria-hidden="true" />
            <span>Tambah</span>
          </button>
        </div>
      </div>
    </article>
  );
}
