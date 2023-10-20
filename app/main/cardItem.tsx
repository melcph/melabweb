// CardItem.tsx
import { easeIn, easeInOut, motion } from 'framer-motion';
import Link from 'next/link';
import React from 'react';

interface CardItemProps {
  index: number;
  title: string;
  description: string;
  link: string;
}

const CardItem: React.FC<CardItemProps> = ({ index, title, description, link }) => {
  return (
    <>
    <motion.div 
    className='group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30'
    initial= {{ opacity: 0, y: 50}} whileInView={ { opacity: 1.0, y: 0, transition: { delay: (index) * 0.2, duration: 0.5 } } } 
    >
    <Link
      href={link}
      passHref
      // className=""
      // target="_blank"
      // rel="noopener noreferrer"
    >
      <h2 className="mb-3 text-2xl font-semibold">
        {title}{' '}
        <span className="inline-blo
        ck transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
          -&gt;
        </span>
      </h2>
      <p className="m-0 max-w-[30ch] text-sm opacity-50">{description}</p>
    </Link>
    </motion.div>
    </>
  );
};

export default CardItem;
