import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FlowBackdrop from './FlowBackdrop';

interface CtaBandProps {
  title?: string;
  description?: string;
}

export default function CtaBand({
  title = 'Need a product recommendation or a formal quote?',
  description = 'Send us your application, size and quantity. We will respond with product options and lead-time guidance during business hours.',
}: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden border-y border-white/10 bg-[#050B12] py-16 text-white">
      <FlowBackdrop
        variant="converge"
        tone="dark"
        focalX={1080}
        focalY={520}
      />
      <div className="container-page relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Next step</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Request a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/products" className="btn-outline-light">
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}