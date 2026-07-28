import { useState } from 'react';
import { CartDrawer } from './components/cart/CartDrawer';
import { Header } from './components/Header';
import { ProductGrid } from './components/products/ProductGrid';
import { SearchBar } from './components/SearchBar';
import { products } from './data/products';
import { useProductSearch } from './hooks/useProductSearch';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { query, setQuery, filteredProducts } = useProductSearch(products);

  return (
    <>
      <Header onOpenCart={() => setIsCartOpen(true)} />

      <main className="page-shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow">Pilihan esensial untuk setiap hari</p>
            <h1 id="hero-title">Teknologi yang terasa lebih dekat.</h1>
            <p className="hero__description">
              Temukan perangkat pilihan untuk membantu hari kerja, perjalanan,
              dan waktu santai Anda.
            </p>
          </div>

          <div className="hero__note" aria-label="Keunggulan toko">
            <span className="hero__note-number">8</span>
            <span>produk pilihan, satu pengalaman belanja yang sederhana.</span>
          </div>
        </section>

        <section className="catalog" aria-labelledby="catalog-title">
          <div className="catalog__toolbar">
            <div>
              <p className="section-kicker">Koleksi terbaru</p>
              <h2 id="catalog-title">Belanja pilihan kami</h2>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              resultCount={filteredProducts.length}
            />
          </div>

          <ProductGrid products={filteredProducts} query={query} />
        </section>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default App;
