import type { Category } from '../types';

export const categories: Category[] = [
  {
    slug: 'mooring-equipment',
    name: 'Mooring Equipment',
    shortName: 'Mooring',
    description:
      'Bollards, quick-release hooks and chain stoppers for commercial berthing and marine terminals.',
    image:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Commercial port and mooring infrastructure',
    icon: 'anchor',
  },
  {
    slug: 'towing-equipment',
    name: 'Towing Equipment',
    shortName: 'Towing',
    description:
      'Shackles, bridles and winch lines for tug, barge and offshore towing operations.',
    image:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Heavy transport and towing equipment',
    icon: 'truck',
  },
  {
    slug: 'lifting-rigging',
    name: 'Lifting & Rigging',
    shortName: 'Lifting',
    description:
      'Chain slings, heavy-duty shackles and lifting beams for industrial lifting applications.',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Industrial lifting and rigging equipment',
    icon: 'lifting',
  },
  {
    slug: 'synthetic-rope',
    name: 'Synthetic Rope',
    shortName: 'Synthetic Rope',
    description:
      'HMPE mooring ropes, polyester towlines and soft shackles for marine and industrial use.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Industrial rope and synthetic fibre products',
    icon: 'rope',
  },
];