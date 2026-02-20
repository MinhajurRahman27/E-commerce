import React from 'react';
'use client';

import Image from 'next/image';
import Link from 'next/link';

const ProductCard = () => {
  return (
     <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full cursor-pointer">
        <div className="relative h-64 bg-white p-4">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        
        <div className="p-4 flex flex-col grow">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 min-h-14">
            {product.title}
          </h3>
          
          <p className="text-sm text-gray-600 mb-2 capitalize">
            {product.category}
          </p>
          
          <p className="text-sm text-gray-700 mb-3 line-clamp-3 grow">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mt-auto pt-3 border-t">
            <p className="text-2xl font-bold text-blue-600">
              ${product.price.toFixed(2)}
            </p>
            
            {product.rating && (
              <div className="flex items-center text-sm text-gray-600">
                <span className="mr-1">⭐</span>
                <span>{product.rating.rate}</span>
                <span className="ml-1 text-gray-400">({product.rating.count})</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;