import React from 'react';
import ProductItem from './ProductsItem';
import { Product } from '../data/products';
import Link from 'next/link';
interface ProductsListProps {
  data: Product[];
}
export default function ProductsList({ data }: ProductsListProps) {
  const categories = Array.from(new Set(data.map(p => p.category)));
  return (
    <div className="products-container">
      {categories.map((category) => {
        const categoryProducts = data.filter(p => p.category === category);
        return (
          <section key={category} className="category-section">
            <div className="category-header-wrap">
              <h2 className="category-title">{category}</h2>
              <Link href={`/category/${category.toLowerCase()}`} className="view-all-link">Xem thêm ❯</Link>
            </div>            
            <div className="product-grid">
              {categoryProducts.slice(0, 8).map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}