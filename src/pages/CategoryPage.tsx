import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import Seo from '../components/ui/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ProductCard from '../components/ui/ProductCard';
import CtaBand from '../components/ui/CtaBand';
import { products } from '../data/products';
import type { Category } from '../types';

export default function CategoryPage({ category }: { category: Category }) {
  const [search, setSearch] = useState('');

  const categoryProducts = useMemo(() => {
    const list = products.filter(
      (product) => product.category === category.slug
    );
    const query = search.trim().toLowerCase();
    if (!query) return list;
    return list.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.applications.some((application) =>
          application.toLowerCase().includes(query)
        )
    );
  }, [category.slug, search]);

  return (
    <>
      <Seo
        title={category.name}
        description={category.description}
        image={category.image}
      />

      <section className="border-b border-slate-200 bg-offwhite py-10">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: category.name },
            ]}
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            {category.description}
          </p>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <label htmlFor="category-search" className="sr-only">
              Search {category.name}
            </label>
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="category-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`Search ${category.name.toLowerCase()}`}
              className="field-input pl-10 pr-10"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
              >
                <X size={17} aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="text-sm text-slate-600" role="status">
            <span className="font-bold text-navy">
              {categoryProducts.length}
            </span>{' '}
            {categoryProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="border border-slate-200 bg-white p-10 text-center">
            <p className="text-sm text-slate-600">
              No products match your search.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categoryProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </section>

      <CtaBand />
    </>
  );
}