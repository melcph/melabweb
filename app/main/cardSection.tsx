// CardSection.tsx
import React from 'react';
import CardItem from './cardItem';

interface CardSectionProps {
  cards: { title: string; description: string; link: string }[];
}

const CardSection: React.FC<CardSectionProps> = ({ cards }) => {
  return (
    <div className="bg-black bg-opacity-60">
      <div className='container mx-auto px-4 py-20 h-1/3'>
        <h1 className="text-left text-lg font-semibold leading-8 text-gray-900 dark:text-white pb-5">
          What do you want to know about us?
        </h1>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <CardItem key={index} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardSection;
