export type CategorySlug =
  | 'mooring-equipment'
  | 'towing-equipment'
  | 'lifting-rigging'
  | 'synthetic-rope';

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  image: string;
  imageAlt: string;
  shortDescription: string;
  longDescription: string;
  specs: Spec[];
  applications: string[];
  featured?: boolean;
  datasheetName: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: 'anchor' | 'truck' | 'lifting' | 'rope';
}