import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Product } from '../../types';
import { categories } from '../../data/categories';

export default function ProductCard({ product }: { product: Product }) {
  const categoryName =
    categories.find((category) => category.slug === product.category)?.name ??
    product.category;

  return (
    <article className="group flex h-full flex-col border border-slate-200 bg-white">
      <Link
        to={`/products/${product.slug}`}
        className="block overflow-hidden bg-navy-900"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-52 w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-safety">
          {categoryName}
        </p>

        <h3 className="mt-2 text-lg font-bold leading-snug text-navy">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          {product.shortDescription}
        </p>

        <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <div>
            <dt className="inline font-semibold text-slate-600">SKU: </dt>
            <dd className="inline">{product.sku}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-slate-600">Reference: </dt>
            <dd className="inline">{product.specs[0]?.value}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-navy hover:text-safety"
          >
            View details <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            to={`/contact?product=${product.slug}`}
            className="text-sm font-bold text-safety hover:text-safety-600"
          >
            Request quote
          </Link>
        </div>
      </div>
    </article>
  );
}