import React from 'react';

export const Hero = ({ darkMode }) => {
  return (
    <section className={`text-center px-6 py-16 text-white ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200'
    }`}>
      <h2 className={`text-3xl font-bold mb-4 ${
        darkMode 
          ? 'text-white' 
          : 'text-gray-800'
      }`}>Discover Amazing Products</h2>

      <p className={`max-w-2xl mx-auto text-lg leading-relaxed ${
        darkMode 
          ? 'text-gray-300' 
          : 'text-gray-800'
      }`}>
        Built with React and powered by modern APIs. Explore our curated collection of
        products dynamically loaded just for you.
      </p>
    </section>
  );
};