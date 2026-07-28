import { useDeferredValue, useMemo, useState } from 'react';

export function useProductSearch(products) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLocaleLowerCase('id-ID');

    if (!normalizedQuery) {
      return products;
    }

    return products.filter((product) => {
      const searchableText =
        `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase(
          'id-ID',
        );

      return searchableText.includes(normalizedQuery);
    });
  }, [deferredQuery, products]);

  return {
    query,
    setQuery,
    filteredProducts,
  };
}
