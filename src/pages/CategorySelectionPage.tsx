import React from 'react';
import { Link } from 'react-router-dom';

const CategorySelectionPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <Link to="/" className="text-indigo-600 mb-4 block">← Back to Home</Link>
      <h1 className="text-2xl font-bold mb-4">Select Category</h1>
      <p>Coming soon...</p>
    </div>
  );
};

export default CategorySelectionPage;


