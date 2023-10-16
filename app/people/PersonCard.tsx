import React from 'react';

interface PersonCardProps {
  name: string;
  url: string;
  pictureSrc: string;
}

const PersonCard: React.FC<PersonCardProps> = ({
  name,
  url,
  pictureSrc,
}) => {
  return (
    <div className='p-2 justify-center'>
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="relative bg-white dark:bg-gray-700 rounded-full shadow-md overflow-hidden transition-transform transform hover:-translate-y-2 duration-300 group"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <div className="w-full h-16 lg:h-28 relative">
        <img
          className="w-full h-full object-cover mx-auto"
          src={pictureSrc}
          alt={name}
        />
      </div>
    </a>
        
          <p className=" p-3 text-xs lg:text-sm font-semibold text-gray-800 dark:text-gray-100">
            {name}
          </p>
    </div>
  );
};

export default PersonCard;
