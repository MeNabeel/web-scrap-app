import React from 'react';

export const GalleryCard = ({ tittle, price, image }) => {
  return (
    <div className="bg-white dark:bg-gray-700 shadow-md rounded-lg p-4 hover:shadow-lg transition flex flex-col h-80"> 

      <div className="h-48 flex items-center justify-center mb-4">
        <img
          src={image}
          alt={tittle}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      
      <div className="flex flex-col justify-between flex-1">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2 min-h-[3rem]">
          {tittle}
        </h3>
        
        <p className="font-extrabold text-blue-500 text-lg mt-auto">
          ${price}
        </p>
      </div>
    </div>
  );
};