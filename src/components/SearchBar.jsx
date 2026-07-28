import { Search, X } from 'lucide-react';

export function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="search">
      <label className="sr-only" htmlFor="product-search">
        Cari produk
      </label>
      <Search
        className="search__icon"
        aria-hidden="true"
        size={19}
        strokeWidth={1.8}
      />
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari nama atau kategori..."
        autoComplete="off"
      />
      {value ? (
        <button
          className="search__clear"
          type="button"
          onClick={() => onChange('')}
          aria-label="Hapus pencarian"
        >
          <X size={17} aria-hidden="true" />
        </button>
      ) : null}
      <span className="search__count" aria-live="polite">
        {resultCount} produk
      </span>
    </div>
  );
}
