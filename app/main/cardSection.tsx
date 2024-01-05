"use client";
// CardSection.tsx
import React, { useEffect, useRef, useState } from 'react';
import CardItem from './cardItem';
import { motion, stagger, useAnimate, useInView } from 'framer-motion';

interface CardSectionProps {
  cards: { title: string; description: string; link: string }[];
}

/*
const staggerChildren = stagger(0.1, { startDelay: 0.2 });

function useCardAnimation(isInView: boolean) { 
  const [scope, animate] = useAnimate();

  useEffect(() => {
    animate(
      ".card",
      isInView
        ? { opacity: 1, scale: 1, filter: "blur(0px)" }
        : { opacity: 0, scale: 0.3, filter: "blur(20px)" },
      {
        duration: 0.2,
        delay: isInView ? staggerChildren : 0
      }
    );
  }, [isInView]);

  return scope;
}
*/


const CardSection: React.FC<CardSectionProps> = ({ cards }) => {
/*
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });
  const scope = useCardAnimation(isInView);
*/


  return (
    <div className="border-opacity-10 border-black dark:bg-black dark:bg-opacity-60">
      <div className='container mx-auto px-4 py-20 h-1/3'>
        <h1 className="text-left text-lg font-semibold leading-8 text-gray-900 dark:text-white pb-5">
          What do you want to know about us?
        </h1>
        <div className='card'>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            
              <CardItem index={index} key={index} {...card} />
            
          ))}
        </div>
        </div>
      </div>
    </div>
  );
};

export default CardSection;
