import type { ReactNode } from 'react';
import Breadcrumbs, { type Crumb } from './Breadcrumbs';
import FlowBackdrop from './FlowBackdrop';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  flow?: 'converge' | 'diverge';
  children?: ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  flow = 'converge',
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#050B12] text-white">
      <FlowBackdrop variant={flow} tone="dark" focalX={720} focalY={560} />
      <div className="container-page relative py-14 sm:py-20">
        {crumbs && <Breadcrumbs items={crumbs} tone="dark" />}
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-orange-300">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}