import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/ui/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you requested could not be found."
      />
      <section className="container-page py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-slate-600">
          The page you requested could not be found. Try the product catalog
          or contact the team.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/products" className="btn-primary">
            Explore products <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link to="/" className="btn-outline">
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}