import { Link } from 'react-router-dom';
import FlowRibbon from '../components/ui/FlowRibbon';
import FlowDivider from '../components/ui/FlowDivider';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import Seo from '../components/ui/Seo';
import SectionHeading from '../components/ui/SectionHeading';
import ProductCard from '../components/ui/ProductCard';
import CategoryIcon from '../components/ui/CategoryIcon';
import CtaBand from '../components/ui/CtaBand';
import { categories } from '../data/categories';
import { products } from '../data/products';

const heroImage =
  'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1600&q=80';

const industries = [
  {
    name: 'Marine Operators',
    description: 'Vessel mooring, towing and line-handling operations.',
  },
  {
    name: 'Shipyards & Fabrication',
    description: 'Lifting, rigging and heavy assembly support.',
  },
  {
    name: 'Offshore Contractors',
    description: 'Towing, mooring and lifting hardware for offshore work.',
  },
  {
    name: 'Construction',
    description: 'Chain slings, shackles and lifting beams.',
  },
  {
    name: 'Ports & Terminals',
    description: 'Berthing, mooring and terminal equipment.',
  },
  {
    name: 'Industrial Procurement',
    description: 'Consolidated sourcing and documentation.',
  },
];

const whyChoose = [
  {
    title: 'Technical expertise',
    description:
      'Practical product guidance from people who understand marine and lifting operations.',
  },
  {
    title: 'Quality documentation',
    description:
      'Clear datasheets, specification tables and traceability on request.',
  },
  {
    title: 'Custom assemblies',
    description:
      'Bridles, slings, ropes and rigging assemblies built to application requirements.',
  },
  {
    title: 'Gulf Coast focus',
    description:
      'Regional supplier with fast response for marine and industrial operations.',
  },
];

const capabilities = [
  {
    title: 'Custom rigging fabrication',
    description:
      'Slings, bridles, chain assemblies and lifting beams built to specification.',
  },
  {
    title: 'Rope splicing & terminations',
    description: 'Spliced eyes, thimbles and end fittings for synthetic ropes.',
  },
  {
    title: 'Technical consultation',
    description: 'Application review and product selection support.',
  },
  {
    title: 'Consolidated sourcing',
    description:
      'Single point of supply across mooring, towing, lifting and rope.',
  },
];

export default function HomePage() {
  const featured = products.filter((product) => product.featured).slice(0, 4);

  return (
    <>
      <Seo
        title="Gulf Coast supplier of mooring, towing, lifting and synthetic rope"
        description="IRONCLAD Industrial Supply provides mooring equipment, towing hardware, lifting and rigging, and synthetic rope for marine and industrial operations."
        image={heroImage}
      />

      {/* Premium Flow Hero — the river source */}
      <section className="relative isolate overflow-hidden bg-[#050B12] text-white">
        <FlowRibbon />

        <div className="container-page relative py-20 sm:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: editorial headline + CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-safety/40 bg-safety/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-orange-300">
                <span className="h-1.5 w-1.5 bg-safety" />
                Gulf Coast Industrial Supply
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[64px]">
                Equipment you can depend on.
                <span className="mt-2 block bg-gradient-to-r from-white via-slate-200 to-safety bg-clip-text text-transparent">
                  Expertise you can trust.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Mooring, towing, lifting and synthetic rope systems for marine
                operators, shipyards, offshore contractors and industrial
                procurement teams.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/contact" className="btn-primary">
                  Request a Quote <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/10"
                >
                  Explore Products
                </Link>
              </div>

              {/* Telemetry strip */}
              <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 border border-white/10 bg-white/[0.03] backdrop-blur-sm">
                <div className="px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Catalog
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    12 Products
                  </p>
                </div>
                <div className="px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Core Families
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    4 Categories
                  </p>
                </div>
                <div className="px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Service Area
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-safety">
                    Gulf Coast
                  </p>
                </div>
              </div>
            </div>

            {/* Right: floating industrial spec cards over the flow ribbon */}
            <div className="relative hidden lg:col-span-5 lg:block">
              <div className="glass-chip relative ml-auto max-w-sm p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-safety">
                    Active Spec Sheet
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    SKU HMR-240
                  </span>
                </div>
                <p className="mt-3 font-display text-lg font-bold text-white">
                  HMPE Mooring Rope
                </p>
                <dl className="mt-4 space-y-2 font-mono text-xs">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <dt className="text-slate-400">Diameter</dt>
                    <dd className="text-slate-200">48 mm</dd>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <dt className="text-slate-400">Length</dt>
                    <dd className="text-slate-200">220 m</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Load Reference</dt>
                    <dd className="font-semibold text-safety">240 kN*</dd>
                  </div>
                </dl>
                <p className="mt-3 text-[10px] text-slate-500">
                  *Demonstration sample data. Not certified engineering values.
                </p>
              </div>

              <div className="glass-chip mt-4 mr-10 max-w-xs p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  In-house rigging & rope splicing
                </div>
                <p className="mt-1.5 text-xs text-slate-400">
                  Custom bridles, slings and terminations built to application
                  brief.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-10 font-mono text-[11px] text-slate-500">
            Fictional portfolio demonstration — product specifications are
            sample data.
          </p>
        </div>
      </section>

      {/* River fans out into the light sections */}
      <FlowDivider direction="diverge" />

      {/* Product categories */}
      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Product categories"
          title="Equipment organised around real operations"
          description="Four core product families covering mooring, towing, lifting and synthetic rope for marine and industrial use."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/products/${category.slug}`}
              className="group flex flex-col border border-slate-200 bg-white p-6 transition-colors hover:border-navy"
            >
              <span className="flex h-11 w-11 items-center justify-center border border-safety text-safety">
                <CategoryIcon name={category.icon} size={22} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-navy group-hover:text-safety">
                {category.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                {category.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-safety">
                View range <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="border-y border-slate-200 bg-offwhite py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Featured products"
              title="Representative items from our catalog"
              description="Twelve demonstration products across four categories. Full specification tables and downloadable datasheets on each product page."
            />
            <Link
              to="/products"
              className="hidden shrink-0 items-center gap-1 text-sm font-bold text-navy hover:text-safety lg:inline-flex"
            >
              All products <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center lg:hidden">
            <Link to="/products" className="btn-outline">
              View all products
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Industries served"
          title="Built for marine and industrial operations"
          description="Products selected and assembled for the environments our customers actually work in."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="border border-slate-200 bg-white p-6"
            >
              <h3 className="text-base font-bold text-navy">
                {industry.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link
            to="/industries"
            className="inline-flex items-center gap-1 text-sm font-bold text-navy hover:text-safety"
          >
            More on industries served <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Why choose */}
      <section className="border-y border-slate-200 bg-offwhite py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why choose IRONCLAD"
            title="Technical supply, not just product lists"
            description="Practical support from people who understand marine and industrial applications."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => (
              <div
                key={item.title}
                className="border border-slate-200 bg-white p-6"
              >
                <CheckCircle2
                  size={22}
                  className="text-safety"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-base font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Capabilities"
              title="In-house assemblies and technical support"
              description="Custom fabrication and product selection support for marine and industrial applications."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">
                About the company <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href="tel:+17135550142" className="btn-outline">
                <Phone size={15} aria-hidden="true" /> Call the team
              </a>
            </div>
          </div>
          <div className="space-y-4">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="border border-slate-200 bg-white p-5"
              >
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* River gathers before the dark band */}
      <FlowDivider direction="converge" />

      {/* Quality & safety */}
      <section className="border-y border-slate-200 bg-navy py-16 text-white sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Quality & safety</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Clear documentation. Clear specifications. Clear responsibility.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Every product page on this site shows the level of documentation
              we would provide to a real customer: specification tables,
              application guidance, a downloadable datasheet and a clear point
              of contact for technical questions.
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Specification transparency',
                description:
                  'Sample data clearly marked as demonstration, with room for certified documentation in a live deployment.',
              },
              {
                icon: ClipboardList,
                title: 'Traceability documentation',
                description:
                  'In a live deployment, datasheets, batch numbers and mill certificates would be available on request.',
              },
              {
                icon: Wrench,
                title: 'Practical support',
                description: 'Technical consultation before quotation, not after.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 border border-white/10 bg-navy-800 p-5"
                >
                  <Icon
                    size={22}
                    className="mt-0.5 shrink-0 text-safety"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}