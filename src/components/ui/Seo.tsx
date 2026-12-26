import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  type?: string;
}

function setMeta(
  name: string,
  content: string,
  attribute: 'name' | 'property' = 'name'
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${name}"]`
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80';

export default function Seo({
  title,
  description,
  image = DEFAULT_IMAGE,
  type = 'website',
}: SeoProps) {
  useEffect(() => {
    document.title = `${title} | IRONCLAD Industrial Supply`;
    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:image', image, 'property');
    setMeta('og:type', type, 'property');
    setMeta('twitter:card', 'summary_large_image');
  }, [title, description, image, type]);

  return null;
}