import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    image:
      "https://deeds.pk/cdn/shop/files/New-Winter-Men-s-Hooded-Parkas-Windbreaker-Fashion-Thermal-Coats-Mens-Thick-Warm-Glossy-Black-Jackets_jpg_640x640_jpg.webp?v=1737463407",
  },
  {
    id: 2,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT9BCS9Q8JznoBnEWzJXKFUgzMxBwo2yHjPA&s",
  },
  {
    id: 3,
    image:
      "https://img.freepik.com/free-photo/still-life-rendering-jackets-display_23-2149745027.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: 4,
    image:
      "https://unze.com.pk/cdn/shop/products/MC1370b.jpg?v=1741193368",
  },
  {
    id: 5,
    image:
      "https://i5.walmartimages.com/asr/96e46704-455b-4325-b2ba-d75016b992f6.d62597714a2c0168b9ead2ca3b021739.jpeg",
  },
  {
    id: 6,
    image:
      "https://stylo.pk/cdn/shop/collections/06.png?v=1735537209",
  },
  {
    id: 7,
    image:
      "https://negativeapparel.com/cdn/shop/files/waisted-mid-length-windbreaker-2024-new-korean-style-jacket-negative-apparel-156698.jpg?v=1729061522",
  },
  {
    id: 8,
    image:
      "https://negativeapparel.com/cdn/shop/files/waisted-mid-length-windbreaker-2024-new-korean-style-jacket-negative-apparel-188929.jpg?v=1729061522",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <section className="mb-10">
        <img
          src="https://d3jmn01ri1fzgl.cloudfront.net/photoadking/webp_thumbnail/nero-and-white-clothing-banner-template-l86f3t473e070f.webp"
          alt="Promotional Banner"
          className="w-full h-80 object-cover rounded-2xl"
        />
      </section>
      <section
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-6
        "
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="
              bg-gray-900
              rounded-2xl
              p-4
              flex
              flex-col
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-[0_0_30px_rgba(59,130,246,0.45)]
              hover:border
              hover:border-blue-500
            "
          >
            
            <div className="h-48 overflow-hidden rounded-xl mb-4">
              <img
                src={product.image}
                alt="Product"
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-300
                  hover:scale-110
                "
              />
            </div>

          
            <div className="mt-auto flex gap-2">
              <button
                className="
                  bg-yellow-500
                  text-black
                  font-bold
                  py-2
                  px-4
                  rounded
                  transition-transform
                  duration-300
                  hover:scale-105
                "
              >
                Add to Cart
              </button>

              <button
                className="
                  bg-blue-600
                  text-white
                  px-3
                  py-2
                  rounded-xl
                  transition-transform
                  duration-300
                  hover:scale-105
                "
              >
                Review
              </button>
            </div>
          </div>
        ))}
      </section>

   
      <section className="mt-12 bg-gray-900 p-6 rounded-2xl text-center">
        <h1 className="text-3xl font-bold mb-2">Zakawat-Store</h1>
        <p className="text-gray-400 mb-4">
          Premium fabrics for Men, Women, Kids and Home
        </p>

        <div className="flex justify-center gap-3">
          <Link
            to="/shop"
            className="px-4 py-2 border rounded hover:bg-blue-500 transition"
          >
            Visit Shop
          </Link>
          <Link
            to="/contact"
            className="px-4 py-2 border rounded hover:bg-blue-500 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}
