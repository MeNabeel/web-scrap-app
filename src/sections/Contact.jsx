import React, { useState } from 'react';

export const Contact = ({darkMode}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <section className={`px-6 py-12 ${
      darkMode 
        ? 'bg-gray-800 text-gray-200' 
        : 'bg-gray-100 text-gray-800'
    }`}>
      <h2 className="text-2xl font-bold mb-6 text-center">Get in touch</h2>

      <form
        onSubmit={handleSubmit}
        className={`max-w-md mx-auto p-6 rounded-lg shadow-md space-y-4 transition-colors duration-300 ${
    darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'
  }`}
      >
        <input
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
className={`w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-300 ${
    darkMode
      ? 'bg-gray-600 text-white border-gray-600'
      : 'bg-white text-gray-900 border-gray-300'
  }`}        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
className={`w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-300 ${
    darkMode
      ? 'bg-gray-600 text-white border-gray-600'
      : 'bg-white text-gray-900 border-gray-300'
  }`}        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Enter your message"
className={`w-full border rounded-md p-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-300 ${
    darkMode
      ? 'bg-gray-600 text-white border-gray-600'
      : 'bg-white text-gray-900 border-gray-300'
  }`}        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors duration-300"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};