import { Link } from 'react-router-dom';
import { Anchor, Mail, MapPin, Phone } from 'lucide-react';
import { categories } from '../../data/categories';
import { company } from '../../data/company';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/industries', label: 'Industries Served' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact & Quote' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-safety bg-safety text-navy-900">
              <Anchor size={20} aria-hidden="true" />
            </span>
            <span className="leading-none">
              <span className="block text-base font-extrabold tracking-tight text-white">
                IRONCLAD
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Industrial Supply
              </span>
            </span>
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Gulf Coast supplier of mooring, towing, lifting and synthetic rope
            products for marine and industrial operations.
          </p>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            {company.note}
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-safety">
            Products
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/products" className="hover:text-white">
                All products
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/products/${category.slug}`}
                  className="hover:text-white"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-safety">
            Company
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-safety">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <a
                href={`tel:${company.phone.replace(/[^\d+]/g, '')}`}
                className="hover:text-white"
              >
                {company.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin
                size={15}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{company.address}</span>
            </li>
            <li className="text-slate-400">{company.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>Portfolio demonstration — not a real company.</p>
        </div>
      </div>
    </footer>
  );
}