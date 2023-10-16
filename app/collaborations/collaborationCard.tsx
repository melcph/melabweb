import React from 'react';

interface CollaborationCardProps {
  name: string;
  url: string;
  iconSrc: string;
  iconAlt: string;
}

const CollaborationCard: React.FC<CollaborationCardProps> = ({
  name,
  url,
  iconSrc,
  iconAlt,
}) => {
  return (
    <div className='p-2 justify-center'>
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="relative bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden transition-transform transform hover:-translate-y-2 duration-300 group"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <div className="w-full h-16 lg:h-28 relative">
        <img
          className="w-full h-full object-cover mx-auto"
          src={iconSrc}
          alt={iconAlt}
        />
        <div className="absolute inset-0 bg-gray-800 dark:bg-gray-100 text-white text-center py-2 opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center">
          <p className="text-xs lg:text-sm font-semibold text-gray-100 dark:text-gray-800">
            {name}
          </p>
        </div>
      </div>
    </a>
    </div>
  );
};

export default CollaborationCard;
