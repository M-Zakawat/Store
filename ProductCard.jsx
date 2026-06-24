import React from 'react';
import StarRating from './StarRating';

export default function ProductCard({product}){
  return (
    <div className="card-bw rounded-2xl p-4 hover:shadow-lg flex flex-col">
      <div className="h-48 flex items-center justify-center mb-4 overflow-hidden rounded">
        <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
      </div>
      <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
      <p className="text-sm text-gray-700 mb-2">{product.price}</p>
      <div className="flex items-center justify-between mb-3">
        <StarRating value={product.rating || 0} />
        <span className="text-xs text-gray-500">({product.reviews})</span>
      </div>
      <div className="mt-auto flex gap-2">
        <button className="bg-yellow-500 text-white font-bold py-2 px-4 rounded">Add to Cart</button>
        <button className=" bg-blue-500 px-3 py-2 rounded-xl border">Review</button>
      </div>
    </div>
  );
}
