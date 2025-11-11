import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-gray-200 text-center py-8 mt-0">
      <p className="text-sm">
        © {new Date().getFullYear()} Product Gallery | All Rights Reserved.
      </p>
    </footer>
  );
};