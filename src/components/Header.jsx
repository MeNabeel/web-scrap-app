import React from 'react';

export const Header = ({ darkMode, setDarkmode }) => {
  return (
    <header
      className={`flex items-center justify-between px-6 py-4 shadow-md ${
        darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}
    >
       <h1
          className={`text-2xl font-semibold mb-1 ${
            darkMode
              ? 'text-white'
              : 'text-gray-800'
          }`}
        >Product Gallery</h1>

      <button
        onClick={() => setDarkmode(!darkMode)}
        className={`px-4 py-2 rounded-md transition ${
  darkMode 
    ? 'bg-white text-gray-800 hover:bg-gray-200' 
    : 'bg-gray-500 text-white hover:bg-gray-600'
}`}>
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </header>
  );
};