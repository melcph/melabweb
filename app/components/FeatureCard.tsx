import { motion } from 'framer-motion';
import React from 'react';
import Link from 'next/link';

interface FeatureCardProps {
  hoverColor: string;
  icon: JSX.Element;
  title: string;
  id: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ hoverColor, icon, title, id }) => {
  return (
    <Link href={ {
      query: {
        id: id,
      },
    }} as = { `projects?activeTab=${id}`} >
    <motion.div 
      className=" text-center p-6 hover:shadow-2xl dark:bg-opacity-10 rounded-lg dark:bg-gray-800 w-40 h-40 flex flex-col items-center justify-center hover:rounded-3xl hover:dark:bg-blue-900 hover:dark:bg-opacity-30"
      // whileHover={{ backgroundColor: hoverColor }}
      transition={{ duration: 0.3 }}
    >
      {icon}
      <h2 className="mt-4 text-xl font-semibold">{title}</h2>
    </motion.div>
    </Link>
  );
}

export default FeatureCard;
