import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Anchor, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { categories } from '../../data/categories';
import { company } from '../../data/company';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold transition-colors ${
    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
  }`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block border-b border-white/10 py-3 text-sm font-semibold ${
    isActive ? 'text-safety' : 'text-slate-200 hover:text-white'
  }`;

export default function Header() {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setProductsOpen(false);
    setMobileOpen(false);
    setMobileProductsOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-white">
      <div className="container-page flex h-20 items-center justify-between gap-5">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="IRONCLAD Industrial Supply home"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-safety bg-safety text-navy-900">
            <Anchor size={22} aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight">
              IRONCLAD
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Industrial Supply
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-300 hover:text-white"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onClick={() => setProductsOpen((open) => !open)}
            >
              Products
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform ${
                  productsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {productsOpen && (
              <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 border border-slate-200 bg-white p-2 text-navy shadow-xl">
                <Link
                  to="/products"
                  className="block border-b border-slate-100 px-3 py-2 text-sm font-bold hover:text-safety"
                >
                  All products
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    to={`/products/${category.slug}`}
                    className="block px-3 py-2 text-sm hover:text-safety"
                  >
                    <span className="block font-semibold">{category.name}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      {category.shortName}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/industries" className={navLinkClass}>
            Industries
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${company.phone.replace(/[^\d+]/g, '')}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white"
          >
            <Phone size={15} aria-hidden="true" />
            {company.phone}
          </a>
          <Link to="/contact" className="btn-primary">
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-900 lg:hidden">
          <div className="container-page py-4">
            <NavLink to="/" end className={mobileLinkClass}>
              Home
            </NavLink>

            <button
              type="button"
              className="flex w-full items-center justify-between border-b border-white/10 py-3 text-sm font-semibold text-slate-200"
              aria-expanded={mobileProductsOpen}
              onClick={() => setMobileProductsOpen((open) => !open)}
            >
              Products
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform ${
                  mobileProductsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileProductsOpen && (
              <div className="border-b border-white/10 py-2 pl-4">
                <Link
                  to="/products"
                  className="block py-2 text-sm font-semibold text-slate-200 hover:text-safety"
                >
                  All products
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    to={`/products/${category.slug}`}
                    className="block py-2 text-sm text-slate-300 hover:text-safety"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}

            <NavLink to="/industries" className={mobileLinkClass}>
              Industries
            </NavLink>
            <NavLink to="/about" className={mobileLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={mobileLinkClass}>
              Contact
            </NavLink>

            <div className="mt-4 flex flex-col gap-3">
              <Link to="/contact" className="btn-primary w-full justify-center">
                Request a Quote
              </Link>
              <a
                href={`tel:${company.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-3 text-sm font-semibold text-white"
              >
                <Phone size={15} aria-hidden="true" />
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}