import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Seo from '../components/ui/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionHeading from '../components/ui/SectionHeading';
import CtaBand from '../components/ui/CtaBand';

const values = [
  {
    title: 'Reliable',
    description: 'Products and lead-times our customers can plan around.',
  },
  {
    title: 'Technical',
    description: 'Specification support, not just a product list.',
  },
  {
    title: 'Experienced',
    description: 'Practical understanding of marine and lifting operations.',
  },
  {
    title: 'Professional',
    description: 'Clear documentation, clear communication.',
  },
  {
    title: 'Safety-conscious',
    description:
      'Product recommendations grounded in application and load requirements.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Us"
        description="IRONCLAD Industrial Supply is a fictional Gulf Coast industrial supplier created as a portfolio demonstration of a B2B manufacturing website."
      />

      <section className="border-b border-slate-200 bg-offwhite py-10">
        <div className="container-page">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            About IRONCLAD
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            A Gulf Coast industrial supplier of mooring, towing, lifting and
            synthetic rope products — presented here as a portfolio
            demonstration.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our focus"
              title="Technical supply for marine and industrial operations"
            />
            <div className="mt-6 space-y-4 text-base leading-7 text-slate-600">
              <p>
                IRONCLAD Industrial Supply is a fictional Gulf Coast supplier
                created for this portfolio demonstration. The site presents
                products, capabilities and specifications in a format
                representative of real B2B industrial supply websites.
              </p>
              <p>
                In a live deployment, the company would serve marine
                operators, shipyards, offshore contractors, construction
                companies and industrial procurement teams — supplying
                mooring, towing, lifting and synthetic rope products with
                clear documentation and technical support.
              </p>
              <p>
                Every specification on this site is sample data. Product
                pages, downloadable datasheets and quote requests are all
                functional demonstrations.
              </p>
            </div>
          </div>

          <div className="border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-bold text-navy">
              What this portfolio project demonstrates
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {[
                'B2B information architecture for a multi-category product catalog',
                'Reusable product detail template with specification tables',
                'Functional category filtering and product search',
                'Working quote request form with validation and error states',
                'Downloadable product datasheets generated client-side',
                'Responsive layouts across desktop, tablet and mobile',
                'Structured data model ready to be connected to a CMS',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-safety"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-offwhite py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Brand values" title="How we would operate" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <div
                key={value.title}
                className="border border-slate-200 bg-white p-5"
              >
                <h3 className="text-base font-bold text-navy">
                  {value.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Explore the catalog
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Twelve demonstration products across four categories.
            </p>
          </div>
          <Link to="/products" className="btn-primary">
            Browse products <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}