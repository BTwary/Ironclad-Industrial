import type { Product } from '../types';

const mooringImage =
  'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80';
const towingImage =
  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80';
const liftingImage =
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80';
const syntheticImage =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80';

export const products: Product[] = [
  {
    slug: 'heavy-duty-mooring-bollard',
    sku: 'MB-450',
    name: 'Heavy-Duty Mooring Bollard',
    category: 'mooring-equipment',
    image: mooringImage,
    imageAlt: 'Heavy-duty mooring bollard at a marine terminal',
    shortDescription:
      'Cast-steel bollard for high-load mooring and berthing applications.',
    longDescription:
      'A demonstration mooring bollard for commercial dock and vessel berthing. The MB-450 is presented as a sample product to illustrate how IRONCLAD would structure technical data, applications and quote requests. All values are demonstration data and must not be used for engineering or procurement decisions.',
    specs: [
      { label: 'Base plate', value: '450 × 450 mm (demonstration)' },
      { label: 'Bollard diameter', value: 'Ø 250 mm (demonstration)' },
      { label: 'Height', value: '600 mm (demonstration)' },
      { label: 'Working load reference', value: '120 kN (demonstration)' },
      { label: 'Finish', value: 'Coal-tar epoxy system (demonstration)' },
    ],
    applications: [
      'Commercial docks',
      'Shipyards',
      'Marine terminals',
      'Barge berthing',
    ],
    featured: true,
    datasheetName: 'MB-450-mooring-bollard-datasheet.pdf',
  },
  {
    slug: 'quick-release-mooring-hook',
    sku: 'QRH-120',
    name: 'Quick-Release Mooring Hook',
    category: 'mooring-equipment',
    image: mooringImage,
    imageAlt: 'Quick-release mooring hook for marine line handling',
    shortDescription:
      'Lever-operated quick-release hook for controlled line release under load.',
    longDescription:
      'A demonstration quick-release hook for mooring line handling. It is intended to show how a product detail page can present a compact marine product with clear specifications and application guidance. All data is fictional sample data.',
    specs: [
      { label: 'Working load reference', value: '120 kN (demonstration)' },
      { label: 'Body material', value: 'Cast alloy steel (demonstration)' },
      { label: 'Release mechanism', value: 'Manual lever (demonstration)' },
      { label: 'Safety latch', value: 'Spring-loaded (demonstration)' },
      { label: 'Finish', value: 'Galvanized (demonstration)' },
    ],
    applications: [
      'Mooring line release',
      'Tug and barge operations',
      'Dock quick-release systems',
      'Marine terminals',
    ],
    datasheetName: 'QRH-120-quick-release-hook-datasheet.pdf',
  },
  {
    slug: 'mooring-chain-stopper',
    sku: 'MCS-80',
    name: 'Mooring Chain Stopper',
    category: 'mooring-equipment',
    image: mooringImage,
    imageAlt: 'Mooring chain stopper for vessel and dock chain handling',
    shortDescription:
      'Deck-mounted chain stopper for controlling mooring chain tension.',
    longDescription:
      'A demonstration chain stopper for mooring chain management. The MCS-80 illustrates a deck-mounted product with a simple, technical specification table and application list. All values are demonstration data.',
    specs: [
      { label: 'Chain size range', value: '16–32 mm (demonstration)' },
      { label: 'Working load reference', value: '80 kN (demonstration)' },
      { label: 'Body material', value: 'Cast steel (demonstration)' },
      { label: 'Mounting', value: 'Bolted base (demonstration)' },
      { label: 'Finish', value: 'Painted (demonstration)' },
    ],
    applications: [
      'Mooring chain control',
      'Vessel deck equipment',
      'Dock and terminal systems',
      'Barge mooring',
    ],
    datasheetName: 'MCS-80-chain-stopper-datasheet.pdf',
  },
  {
    slug: 'towing-shackle',
    sku: 'TS-85',
    name: 'Towing Shackle',
    category: 'towing-equipment',
    image: towingImage,
    imageAlt: 'Bolt-type towing shackle for heavy towing lines',
    shortDescription:
      'Bolt-type towing shackle with a broad bow for line and bridle connections.',
    longDescription:
      'A demonstration towing shackle for tug, barge and offshore towing applications. The product page is designed to show a clear connection between a compact hardware item, its working load reference and its applications. All values are demonstration data.',
    specs: [
      { label: 'Working load reference', value: '85 kN (demonstration)' },
      { label: 'Pin diameter', value: '22 mm (demonstration)' },
      { label: 'Body material', value: 'Alloy steel (demonstration)' },
      { label: 'Finish', value: 'Hot-dip galvanized (demonstration)' },
      { label: 'Safety factor', value: '4:1 (demonstration)' },
    ],
    applications: [
      'Towing line connections',
      'Tug operations',
      'Barge and offshore towing',
      'Heavy equipment recovery',
    ],
    datasheetName: 'TS-85-towing-shackle-datasheet.pdf',
  },
  {
    slug: 'towing-bridle-assembly',
    sku: 'TBA-200',
    name: 'Towing Bridle Assembly',
    category: 'towing-equipment',
    image: towingImage,
    imageAlt: 'Two-leg towing bridle assembly for marine towing operations',
    shortDescription:
      'Two-leg synthetic bridle assembly for distributing towing loads.',
    longDescription:
      'A demonstration towing bridle assembly for tug and barge towing. The TBA-200 is presented to show how a larger assembly can be documented with leg configuration, rope type and end fittings. All values are demonstration data.',
    specs: [
      { label: 'Bridle length', value: '12 m (demonstration)' },
      { label: 'Working load reference', value: '200 kN (demonstration)' },
      { label: 'Leg configuration', value: '2-leg (demonstration)' },
      { label: 'Rope type', value: 'Polyester (demonstration)' },
      { label: 'End fittings', value: 'Thimble ends (demonstration)' },
    ],
    applications: [
      'Tug towing',
      'Barge towing',
      'Offshore support vessels',
      'Emergency towing systems',
    ],
    featured: true,
    datasheetName: 'TBA-200-towing-bridle-datasheet.pdf',
  },
  {
    slug: 'towing-winch-line',
    sku: 'TWL-150',
    name: 'Towing Winch Line',
    category: 'towing-equipment',
    image: towingImage,
    imageAlt: 'Synthetic towing winch line for marine winches',
    shortDescription:
      'High-strength synthetic winch line for controlled towing applications.',
    longDescription:
      'A demonstration towing winch line intended for marine winch systems. The product page illustrates how length, diameter, construction and termination can be shown in a consistent B2B format. All values are demonstration data.',
    specs: [
      { label: 'Line diameter', value: '32 mm (demonstration)' },
      { label: 'Length', value: '100 m (demonstration)' },
      { label: 'Construction', value: '12-strand HMPE (demonstration)' },
      { label: 'Working load reference', value: '150 kN (demonstration)' },
      { label: 'Termination', value: 'Spliced eye (demonstration)' },
    ],
    applications: [
      'Marine winches',
      'Towing operations',
      'Offshore support',
      'Heavy equipment recovery',
    ],
    datasheetName: 'TWL-150-towing-winch-line-datasheet.pdf',
  },
  {
    slug: 'alloy-chain-sling',
    sku: 'ACS-150',
    name: 'Alloy Chain Sling',
    category: 'lifting-rigging',
    image: liftingImage,
    imageAlt: 'Two-leg alloy chain sling for industrial lifting',
    shortDescription:
      'Two-leg alloy chain sling for heavy industrial lifting applications.',
    longDescription:
      'A demonstration alloy chain sling for industrial lifting. The ACS-150 is presented to show how a lifting product can combine configuration, working load reference and application guidance in a clear product detail layout. All values are demonstration data.',
    specs: [
      { label: 'Chain size', value: '13 mm (demonstration)' },
      { label: 'Working load reference', value: '150 kN (demonstration)' },
      { label: 'Configuration', value: '2-leg (demonstration)' },
      { label: 'Material', value: 'Alloy steel (demonstration)' },
      { label: 'Finish', value: 'Black oxide (demonstration)' },
    ],
    applications: [
      'Industrial lifting',
      'Construction sites',
      'Shipyard lifting',
      'Heavy fabrication',
    ],
    featured: true,
    datasheetName: 'ACS-150-alloy-chain-sling-datasheet.pdf',
  },
  {
    slug: 'heavy-duty-shackle',
    sku: 'HDS-55',
    name: 'Heavy-Duty Shackle',
    category: 'lifting-rigging',
    image: liftingImage,
    imageAlt: 'Heavy-duty bow shackle for lifting and rigging',
    shortDescription:
      'Bow shackle for lifting, rigging and general industrial connections.',
    longDescription:
      'A demonstration heavy-duty shackle for lifting and rigging. The HDS-55 is a compact product example with a straightforward specification table and application list. All values are demonstration data.',
    specs: [
      { label: 'Working load reference', value: '55 kN (demonstration)' },
      { label: 'Pin diameter', value: '16 mm (demonstration)' },
      { label: 'Body material', value: 'Alloy steel (demonstration)' },
      { label: 'Finish', value: 'Galvanized (demonstration)' },
      { label: 'Style', value: 'Bow shackle (demonstration)' },
    ],
    applications: [
      'Lifting connections',
      'Rigging assemblies',
      'Industrial maintenance',
      'Construction',
    ],
    datasheetName: 'HDS-55-heavy-duty-shackle-datasheet.pdf',
  },
  {
    slug: 'lifting-beam',
    sku: 'LB-300',
    name: 'Lifting Beam',
    category: 'lifting-rigging',
    image: liftingImage,
    imageAlt: 'Adjustable lifting beam for heavy industrial lifts',
    shortDescription:
      'Adjustable lifting beam for controlled, balanced heavy lifts.',
    longDescription:
      'A demonstration lifting beam for heavy industrial lifts. The LB-300 illustrates how a larger rigging product can be documented with length, configuration and working load reference. All values are demonstration data.',
    specs: [
      { label: 'Working load reference', value: '300 kN (demonstration)' },
      { label: 'Beam length', value: '3 m (demonstration)' },
      { label: 'Configuration', value: 'Adjustable (demonstration)' },
      { label: 'Material', value: 'Structural steel (demonstration)' },
      { label: 'Finish', value: 'Safety orange (demonstration)' },
    ],
    applications: [
      'Heavy industrial lifts',
      'Shipyard fabrication',
      'Construction',
      'Offshore modules',
    ],
    datasheetName: 'LB-300-lifting-beam-datasheet.pdf',
  },
  {
    slug: 'hmpe-mooring-rope',
    sku: 'HMR-240',
    name: 'HMPE Mooring Rope',
    category: 'synthetic-rope',
    image: syntheticImage,
    imageAlt: 'HMPE mooring rope for marine mooring applications',
    shortDescription:
      'High-modulus polyethylene mooring rope with low elongation.',
    longDescription:
      'A demonstration HMPE mooring rope for marine mooring applications. The HMR-240 is presented to show how rope construction, diameter, length and flotation can be documented in a consistent B2B product format. All values are demonstration data.',
    specs: [
      { label: 'Diameter', value: '48 mm (demonstration)' },
      { label: 'Length', value: '220 m (demonstration)' },
      { label: 'Construction', value: '12-strand HMPE (demonstration)' },
      { label: 'Working load reference', value: '240 kN (demonstration)' },
      { label: 'Specific gravity', value: '0.98 (demonstration)' },
      { label: 'Flotation', value: 'Yes (demonstration)' },
    ],
    applications: [
      'Vessel mooring',
      'Marine terminals',
      'Offshore support',
      'Temporary mooring systems',
    ],
    featured: true,
    datasheetName: 'HMR-240-hmpe-mooring-rope-datasheet.pdf',
  },
  {
    slug: 'polyester-towline',
    sku: 'PTL-200',
    name: 'Polyester Towline',
    category: 'synthetic-rope',
    image: syntheticImage,
    imageAlt: 'Polyester towline for tug and barge towing',
    shortDescription:
      'Eight-strand plaited polyester towline for controlled energy absorption.',
    longDescription:
      'A demonstration polyester towline for tug and barge towing. The PTL-200 illustrates how a synthetic rope product can be presented with construction, diameter, length and elongation data. All values are demonstration data.',
    specs: [
      { label: 'Diameter', value: '40 mm (demonstration)' },
      { label: 'Length', value: '200 m (demonstration)' },
      { label: 'Construction', value: '8-strand plaited polyester (demonstration)' },
      { label: 'Working load reference', value: '200 kN (demonstration)' },
      { label: 'Elongation', value: '8% (demonstration)' },
      { label: 'Flotation', value: 'Yes (demonstration)' },
    ],
    applications: [
      'Tug towing',
      'Barge towing',
      'Marine line handling',
      'Offshore support',
    ],
    datasheetName: 'PTL-200-polyester-towline-datasheet.pdf',
  },
  {
    slug: 'synthetic-soft-shackle',
    sku: 'SSS-60',
    name: 'Synthetic Soft Shackle',
    category: 'synthetic-rope',
    image: syntheticImage,
    imageAlt: 'Synthetic soft shackle for lightweight rigging connections',
    shortDescription:
      'Lightweight HMPE soft shackle for quick, non-metallic connections.',
    longDescription:
      'A demonstration synthetic soft shackle for lightweight rigging and connection tasks. The SSS-60 is presented as a simple product with clear material, length and working load reference data. All values are demonstration data.',
    specs: [
      { label: 'Diameter', value: '16 mm (demonstration)' },
      { label: 'Working load reference', value: '60 kN (demonstration)' },
      { label: 'Material', value: 'HMPE (demonstration)' },
      { label: 'Length', value: '1.2 m (demonstration)' },
      { label: 'Connection', value: 'Eye-to-eye (demonstration)' },
      { label: 'Flotation', value: 'Yes (demonstration)' },
    ],
    applications: [
      'Lightweight rigging',
      'Marine connections',
      'Temporary lifting',
      'Outdoor and recovery kits',
    ],
    datasheetName: 'SSS-60-synthetic-soft-shackle-datasheet.pdf',
  },
];
