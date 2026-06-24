import React from 'react';

export default function About() {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-4xl mx-auto my-10">

      {/* Title */}
      <h2 className="text-3xl font-extrabold mb-6 text-gray-900">About Zakawat-Store</h2>

      {/* Introduction */}
      <p className="text-gray-700 mb-6">
        Zakawat-Store is your destination for quality fabrics and stylish apparel for men, women, kids, and home textiles.
        Our demo storefront showcases a sleek Black & White theme for a modern shopping experience.
      </p>

      {/* Section 1: Stylish & Modern Tone */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">🖤 Stylish & Modern Tone</h3>
        <p className="text-gray-700">
          Fashion at Zakawat-Store isn’t just clothing — it’s confidence. We create modern, stylish, and comfortable outfits
          that let you express who you truly are. Every stitch tells a story of quality, creativity, and passion.
          <br />
          <strong>Dress bold. Live free. Be you.</strong>
        </p>
      </div>

      {/* Section 2: Premium / Luxury Feel */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">✨ Premium / Luxury Feel</h3>
        <p className="text-gray-700">
          Zakawat-Store represents elegance, comfort, and timeless style. Our mission is to blend premium fabrics with contemporary design,
          giving you fashion that speaks sophistication. Crafted with detail, designed with passion — because you deserve nothing less than perfection.
        </p>
      </div>

      {/* Section 3: Youthful / Streetwear Vibe */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">🔥 Youthful / Streetwear Vibe</h3>
        <p className="text-gray-700">
          Born from the streets, built for trendsetters — Zakawat-Store brings attitude to every outfit.
          We design for those who don’t follow trends — they create them. Style, comfort, and confidence — that’s how we define fashion.
        </p>
      </div>

      {/* Section 4: Sustainability & Commitment */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">🌱 Sustainability & Commitment</h3>
        <p className="text-gray-700">
          We care about the planet as much as we care about style. Our fabrics are ethically sourced, and we focus on sustainable production practices.
          Every purchase contributes to responsible fashion — so you can look good and feel good.
        </p>
      </div>

      {/* Section 5: Our Vision */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">🎯 Our Vision</h3>
        <p className="text-gray-700">
          To redefine fashion by combining creativity, comfort, and innovation. We aim to empower individuals to express themselves confidently
          through clothing that is both stylish and meaningful.
        </p>
      </div>

      {/* Call to Action */}
      <p className="text-gray-800 font-semibold mt-8">
        Join us at Zakawat-Store — where style meets soul. Explore our collection and experience fashion like never before!
      </p>

    </div>
  );
}
