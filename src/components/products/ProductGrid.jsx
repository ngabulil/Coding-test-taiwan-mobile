import { SearchX } from 'lucide-react';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, query }) {
  if (products.length === 0) {
    return (
      <div className="empty-search">
        <SearchX size={34} strokeWidth={1.5} aria-hidden="true" />
        <h3>Produk tidak ditemukan</h3>
        <p>
          Tidak ada hasil untuk “{query}”. Coba gunakan nama atau kategori
          lainnya.
        </p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
