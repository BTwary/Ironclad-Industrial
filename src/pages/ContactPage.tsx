import { Mail, MapPin, Phone } from 'lucide-react';
import Seo from '../components/ui/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import QuoteForm from '../components/forms/QuoteForm';
import { company } from '../data/company';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact & Request a Quote"
        description="Request a quote or technical enquiry. This is a portfolio demonstration — no real quote is issued."
      />

      <section className="border-b border-slate-200 bg-offwhite py-10">
        <div className="container-page">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Contact & Request a Quote
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Send us your application, product interest and quantity. This is a
            portfolio demonstration — the form validates and can post to a
            configured endpoint, but no real quote will be issued.
          </p>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuoteForm />
          </div>

          <aside className="space-y-6">
            <div className="border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-navy">Direct contact</h2>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone
                    size={16}
                    className="mt-0.5 shrink-0 text-safety"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-navy">Phone</p>
                    <a
                      href={`tel:${company.phone.replace(/[^\d+]/g, '')}`}
                      className="text-slate-600 hover:text-safety"
                    >
                      {company.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-safety"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-navy">Email</p>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-slate-600 hover:text-safety"
                    >
                      {company.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-safety"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-navy">Location</p>
                    <p className="text-slate-600">{company.address}</p>
                  </div>
                </li>
              </ul>
              <p className="mt-4 text-xs text-slate-500">{company.hours}</p>
            </div>

            <div className="border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
              <p className="font-semibold text-navy">Demonstration notice</p>
              <p className="mt-2 leading-6">
                {company.note} Contact details, products and specifications
                shown are fictional sample data.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}