import React from 'react';
export default function StarRating({value=0}){
  const full = '★';
  const empty = '☆';
  return <div className="text-lg text-black">{Array.from({length:5}).map((_,i)=> i<value? full: empty).join(' ')}</div>;
}
