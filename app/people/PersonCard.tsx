import React from "react";
import Image from "next/image";

interface PersonCardProps {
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
  return (
    <div className="p-2 lg:m-2 justify-center w-36 rounded-lg shadow-md transition-transform transform hover:-translate-y-2 duration-300 group">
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
    </div>
  );
};

export default PersonCard;
