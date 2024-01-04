import React from "react";
import Image from "next/image";
import Link from "next/link";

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
    <div className="justify-center">
      <a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      >
        <div className="relative rounded-lg shadow-lg overflow-hidden dark:text-stone-200 group hover:bg-slate-200 dark:hover:bg-gray-900">
          {/* Image Section */}
          <div className=" not-prose relative h-28 w-28 lg:h-40 lg:w-40">
            <Image
              src={iconSrc}
              alt={iconAlt}
              fill={true}
              style={{ objectFit: "cover" }}
              // sizes="(max-width: 768px) 100vw, 33vw"
            />
          <div className="absolute inset-0 bg-gray-800 dark:bg-gray-100 text-white text-center opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center">
            <p className=" font-semibold text-gray-100 dark:text-gray-800">
              {name}
            </p>
          </div>
        </div>
          </div>
      </a>
    </div>
  );
};

export default CollaborationCard;
