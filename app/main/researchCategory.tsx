// ResearchCategory.js
import React from 'react';

interface ResearchCategoryProps {
  title: string;
  description: string;
}

const ResearchCategory: React.FC<ResearchCategoryProps> = ({ title, description }) => {
  return (
    <li className="mb-4">
      <div className="bg-white dark:bg-gray-900 shadow-lg rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400">{description}</p>
      </div>
    </li>
  );
};

export default ResearchCategory;
