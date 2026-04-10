'use client';
import React, { useState } from 'react';
import { Product } from '../data/products';
import Link from 'next/link';

interface ProductItemProps {
  product: Product;
}

export default function ProductItem({ product }: ProductItemProps) {
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLiked(!isLiked);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + '₫';
  };
  return (
    <Link href={`/product/${product.id}`} className="product-card">
      <div className="product-image" style={{ position: 'relative' }}>
         <img src={product.image} alt={product.name} />
         <button 
           onClick={toggleLike}
           title="Yêu thích"
           style={{
             position: 'absolute',
             top: '10px',
             left: '10px',
             background: 'transparent',
             border: 'none',
             fontSize: '24px',
             cursor: 'pointer',
             zIndex: 10
           }}
         >
           {isLiked ? '❤️' : '🤍'}
         </button>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price-container">
          <p className="product-price">
            {formatPrice(product.price)}
          </p>
          {product.originalPrice && (
             <p className="product-original-price">
               {formatPrice(product.originalPrice)}
             </p>
          )}
        </div>
      </div>
    </Link>
  );
}