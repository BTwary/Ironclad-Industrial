import { Search, X } from 'lucide-react';
import type { Category } from '../../types';

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  resultCount: number;
}

export default function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  search,
  onSearchChange,
  resultCount,
}: ProductFiltersProps) {
  return (
    <div className="border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex-1">
          <label htmlFor="product-search" className="field-label">
            Search products
          </label>
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by product, SKU or application"
              className="field-input pl-10 pr-10"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
              >
                <X size={17} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="text-sm text-slate-600 lg:pb-3" role="status">
          <span className="font-bold text-navy">{resultCount}</span>{' '}
          {resultCount === 1 ? 'product' : 'products'} shown
        </p>
      </div>

      <div
        className="mt-5 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        <button
          type="button"
          onClick={() => onCategoryChange('all')}
          aria-pressed={selectedCategory === 'all'}
          className={`border px-3 py-2 text-xs font-bold uppercase tracking-wider ${
            selectedCategory === 'all'
              ? 'border-navy bg-navy text-white'
              : 'border-slate-300 bg-white text-slate-700 hover:border-navy hover:text-navy'
          }`}
        >
          All products
        </button>

        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => onCategoryChange(category.slug)}
            aria-pressed={selectedCategory === category.slug}
            className={`border px-3 py-2 text-xs font-bold uppercase tracking-wider ${
              selectedCategory === category.slug
                ? 'border-navy bg-navy text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-navy hover:text-navy'
            }`}
          >
            {category.shortName}
          </button>
        ))}
      </div>
    </div>
  );
}