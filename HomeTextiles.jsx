import React from 'react';
import products from '../data/products.json';
import ProductCard from '../components/ProductCard';

export default function HomeTextiles(){
  const items = products.filter(p => p.category === "Home Textiles");
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Home Textiles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
