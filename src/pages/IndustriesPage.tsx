import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Compass,
  Factory,
  Ship,
  Wrench,
} from 'lucide-react';
import Seo from '../components/ui/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CtaBand from '../components/ui/CtaBand';

const industries = [
  {
    icon: Ship,
    name: 'Marine Operators',
    description: 'Vessel mooring, towing and line handling.',
    bullets: [
      'Mooring lines and bollards',
      'Quick-release hooks',
      'Towing bridles and shackles',
    ],
  },
  {
    icon: Wrench,
    name: 'Shipyards & Fabrication',
    description: 'Lifting, rigging and heavy assembly.',
    bullets: ['Alloy chain slings', 'Lifting beams', 'Heavy-duty shackles'],
  },
  {
    icon: Compass,
    name: 'Offshore Contractors',
    description: 'Towing, mooring and lifting for offshore operations.',
    bullets: [
      'HMPE mooring rope',
      'Towing winch lines',
      'Custom rigging assemblies',
    ],
  },
  {
    icon: Building2,
    name: 'Construction',
    description: 'Lifting hardware for construction sites.',
    bullets: ['Chain slings', 'Shackles', 'Lifting beams'],
  },
  {
    icon: Factory,
    name: 'Ports & Terminals',
    description: 'Berthing and mooring equipment for terminals.',
    bullets: [
      'Mooring bollards',
      'Chain stoppers',
      'Quick-release systems',
    ],
  },
  {
    icon: ClipboardList,
    name: 'Industrial Procurement',
    description: 'Consolidated sourcing and documentation.',
    bullets: [
      'Single point of supply',
      'Datasheet documentation',
      'Technical consultation',
    ],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Seo
        title="Industries Served"
        description="IRONCLAD supplies mooring, towing, lifting and synthetic rope products to marine operators, shipyards, offshore contractors, construction companies and industrial procurement teams."
      />

      <section className="border-b border-slate-200 bg-offwhite py-10">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Industries Served' },
            ]}
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Industries Served
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            IRONCLAD supplies mooring, towing, lifting and synthetic rope
            products to marine and industrial customers across the Gulf Coast.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.name}
                className="flex flex-col border border-slate-200 bg-white p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-safety text-safety">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-navy">
                  {industry.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {industry.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                  {industry.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        className="mt-2 inline-block h-1 w-1 shrink-0 bg-safety"
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 text-sm font-bold text-navy hover:text-safety"
          >
            Discuss your application <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}