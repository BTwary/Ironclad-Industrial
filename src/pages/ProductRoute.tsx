import { useParams } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import CategoryPage from './CategoryPage';
import ProductDetailPage from './ProductDetailPage';
import NotFoundPage from './NotFoundPage';

export default function ProductRoute() {
  const { slug } = useParams<{ slug: string }>();

  const category = categories.find((candidate) => candidate.slug === slug);
  if (category) {
    return <CategoryPage category={category} />;
  }

  const product = products.find((candidate) => candidate.slug === slug);
  if (product) {
    return <ProductDetailPage product={product} />;
  }

  return <NotFoundPage />;
}