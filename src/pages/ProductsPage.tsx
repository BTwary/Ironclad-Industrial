import { useMemo, useState } from 'react';
import Seo from '../components/ui/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ProductFilters from '../components/ui/ProductFilters';
import ProductCard from '../components/ui/ProductCard';
import CtaBand from '../components/ui/CtaBand';
import { categories } from '../data/categories';
import { products } from '../data/products';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      if (
        selectedCategory !== 'all' &&
        product.category !== selectedCategory
      ) {
        return false;
      }
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.applications.some((application) =>
          application.toLowerCase().includes(query)
        )
      );
    });
  }, [selectedCategory, search]);

  return (
    <>
      <Seo
        title="Products — Mooring, Towing, Lifting & Synthetic Rope"
        description="Browse the IRONCLAD product catalog across mooring equipment, towing equipment, lifting and rigging, and synthetic rope."
      />

      <section className="border-b border-slate-200 bg-offwhite py-10">
        <div className="container-page">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Products
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Twelve demonstration products across four categories. Filter by
            category or search by name, SKU or application. Every product has
            its own detail page with specifications and a downloadable
            datasheet.
          </p>
        </div>
      </section>

      <section className="container-page py-10">
        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          search={search}
          onSearchChange={setSearch}
          resultCount={filtered.length}
        />

        {filtered.length === 0 ? (
          <div className="mt-10 border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-lg font-bold text-navy">
              No products match your filters
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing the search or selecting a different category.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </section>

      <CtaBand />
    </>
  );
}