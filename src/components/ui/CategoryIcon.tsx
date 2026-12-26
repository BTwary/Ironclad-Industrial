import { Anchor, ArrowUpFromLine, Cable, Truck } from 'lucide-react';

const icons = {
  anchor: Anchor,
  truck: Truck,
  lifting: ArrowUpFromLine,
  rope: Cable,
};

export default function CategoryIcon({
  name,
  size = 22,
}: {
  name: string;
  size?: number;
}) {
  const Icon = icons[name as keyof typeof icons] ?? Anchor;
  return <Icon size={size} aria-hidden="true" />;
}