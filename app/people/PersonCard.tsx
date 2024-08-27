"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

export interface PersonCardProps {
  name: string;
  role: string;
  url: string;
  pictureSrc: string;
}

const PersonCard: React.FC<PersonCardProps> = ({
  name,
  role,
  url,
  pictureSrc,
}) => {

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref}>
      <motion.div 
      className="p-2 lg:m-2 justify-center w-52  dark:text-white "
      // className="p-2 lg:m-2 justify-center w-52 rounded-lg shadow-md bg-white dark:bg-gray-800 dark:bg-opacity-90 dark:text-white "
      initial={{ y: 100, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
      transition={{ duration: 0.2 }}
      whileHover={{ scale: 1.1 }}
      >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Image
          className="rounded-full shadow-2xl"
          src={pictureSrc}
          alt={name}
          width={150}
          height={150}
        />

        <p className=" p-3 text-sm lg:text-sm font-semibold text-gray-800 dark:text-gray-100">
          {name}
        </p>
        <p className=" p-3 text-xs lg:text-sm text-gray-800 dark:text-gray-100">
          {role}
        </p>
      </a>
      </motion.div>
    </div>
  );
};

export default PersonCard;
