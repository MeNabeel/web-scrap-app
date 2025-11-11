import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { GalleryCard } from '../components/GalleryCard';

export const Gallery = ({ darkMode }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log('Error Fetching Data:', err));
  }, []);

  return (
    <section className={`px-6 py-12 ${
      darkMode 
        ? 'bg-gray-700 text-gray-800' 
        : 'bg-gray-50 text-gray-800'
    }`}>
      <h2 className={`text-2xl font-bold mb-8 text-center ${
                darkMode 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-gray-50 text-gray-800'
              }`}>Our Collection</h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map(product => (
          <GalleryCard
            key={product.id}
            tittle={product.title}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </section>
  );
};