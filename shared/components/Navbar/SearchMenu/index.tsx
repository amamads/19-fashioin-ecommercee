'use client';

import { useEffect, useRef, useState } from 'react';
import { SearchIcon } from 'lucide-react';
import {
  selectSearchMenuOpen,
  useNavbarStore,
} from '@/shared/stores/navbar.store';
import { Separator } from '../../ui/separator';
import CollapsibleMenu from '../CollapsibleMenu';
import PopularProducts from './PopularProducts';
import PopularSearches from './PopularSearches';
import LabeledInput from '../../atoms/LabeledInput';
import ProductList from '@/shared/components/ProductList';
import { fetchWishlistProductIds } from '@/actions/wishlist.action';
import {
  fetchPopularProducts,
  searchProducts,
} from '@/db/queries/product.query';
import { fetchPopularSearchTerms } from '@/db/queries/search.query';
import { ProductWithRelations } from '@/shared/types/db';

function SearchMenuContent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ProductWithRelations[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [popular, setPopular] = useState<ProductWithRelations[]>([]);
  const [popularTerms, setPopularTerms] = useState<string[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    fetchWishlistProductIds().then(setWishlistIds).catch(() => {});
  }, []);

  useEffect(() => {
    if (popular.length === 0) {
      fetchPopularProducts(8)
        .then((data) => setPopular(data as unknown as ProductWithRelations[]))
        .catch(() => {});
    }
    if (popularTerms.length === 0) {
      fetchPopularSearchTerms(8)
        .then((terms) => setPopularTerms(terms))
        .catch(() => {});
    }
  }, [popular.length, popularTerms.length]);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    const q = query.trim();
    if (!q) {
      return;
    }

    timerRef.current = setTimeout(async () => {
      try {
        const data = await searchProducts(q, 20);
        setResults(data.products as unknown as ProductWithRelations[]);
        setTotal(data.total);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query]);

  const hasQuery = query.trim().length > 0;
  const hasDefaultContent = popularTerms.length > 0 || popular.length > 0;

  return (
    <>
      <div className="relative">
        <LabeledInput
          floatingLabel="جستجو"
          className="pr-10"
          placeholder="محصول مورد نظر خود را جستجو کنید..."
          value={query}
          onChange={(e) => {
            const next = e.target.value;
            setQuery(next);
            if (!next.trim()) {
              setResults([]);
              setTotal(0);
              setLoading(false);
            } else {
              setLoading(true);
            }
          }}
        />
        <div className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-neutral-7">
          <SearchIcon className="size-4" />
        </div>
      </div>

      {hasQuery ? (
        <div className="mt-6">
          {loading ? (
            <div className="py-4 text-center text-sm text-neutral-10">
              در حال جستجو...
            </div>
          ) : results.length === 0 ? (
            <div className="py-4 text-center text-sm text-neutral-10">
              محصولی پیدا نشد
            </div>
          ) : (
            <ProductList
              products={results}
              layout="scroll"
              searchHeader={{
                shown: results.length,
                total,
              }}
              wishlistIds={wishlistIds}
            />
          )}
        </div>
      ) : (
        <>
          <PopularSearches
            className="mt-6"
            terms={popularTerms}
            onSelect={setQuery}
          />
          {popularTerms.length > 0 && popular.length > 0 && (
            <Separator className="mt-7.5" />
          )}
          <PopularProducts className="py-6" products={popular} wishlistIds={wishlistIds} />
          {!hasDefaultContent && null}
        </>
      )}
    </>
  );
}

export default function SearchMenu() {
  const searchMenuOpen = useNavbarStore(selectSearchMenuOpen);

  return (
    <CollapsibleMenu open={searchMenuOpen} className="">
      <SearchMenuContent key={searchMenuOpen ? 'open' : 'closed'} />
    </CollapsibleMenu>
  );
}
