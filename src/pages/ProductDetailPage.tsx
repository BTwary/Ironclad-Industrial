import { Link } from 'react-router-dom';
import { ArrowRight, Download, FileText } from 'lucide-react';
import Seo from '../components/ui/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SpecTable from '../components/ui/SpecTable';
import ProductCard from '../components/ui/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { downloadProductDatasheet } from '../lib/pdf';
import type { Product } from '../types';

export default function ProductDetailPage({ product }: { product: Product }) {
  const category = categories.find(
    (candidate) => candidate.slug === product.category
  );

  const related = products
    .filter(
      (candidate) =>
        candidate.category === product.category &&
        candidate.slug !== product.slug
    )
    .slice(0, 3);

  return (
    <>
      <Seo
        title={product.name}
        description={product.shortDescription}
        image={product.image}
        type="product"
      />

      {/* Product header — image left, info right */}
      <section className="border-b border-slate-200 bg-offwhite">
        <div className="container-page py-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              {
                label: category ? category.name : 'Products',
                to: category
                  ? `/products/${category.slug}`
                  : '/products',
              },
              { label: product.name },
            ]}
          />

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left: product image */}
            <div className="border border-slate-200 bg-white p-2">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>

            {/* Right: product information */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-safety">
                {category ? category.name : 'Product'}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                SKU:{' '}
                <span className="font-semibold text-slate-700">
                  {product.sku}
                </span>
              </p>

              <p className="mt-4 text-base leading-7 text-slate-600">
                {product.longDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/contact?product=${product.slug}`}
                  className="btn-primary"
                >
                  Request a Quote <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => downloadProductDatasheet(product)}
                  className="btn-outline"
                >
                  <Download size={15} aria-hidden="true" /> Download
                  datasheet
                </button>
              </div>

              <div className="mt-6 border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600">
                <strong className="text-navy">Demonstration data:</strong>{' '}
                specifications, dimensions and performance values shown are
                fictional sample data for portfolio purposes and must not be
                used for engineering, procurement or safety decisions.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications + applications */}
      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Technical specifications
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Sample data for demonstration. Confirm all values with a
              qualified supplier before engineering or procurement decisions.
            </p>
            <div className="mt-6">
              <SpecTable specs={product.specs} />
            </div>
          </div>

          <aside>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Applications
            </h2>
            <ul className="mt-6 space-y-3">
              {product.applications.map((application) => (
                <li
                  key={application}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <FileText
                    size={16}
                    className="mt-0.5 shrink-0 text-safety"
                    aria-hidden="true"
                  />
                  {application}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-offwhite py-14">
          <div className="container-page">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Related products
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}