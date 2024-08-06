// CustomImage.tsx

import React from 'react';
import Image from 'next/image';

interface CustomImageProps {
  src: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
  className?: string;
  onClick?: () => void;
}

const CustomImage: React.FC<CustomImageProps> = ({
  src,
  alt,
  title,
  width = 200, // increased width
  height = 200, // increased height
  className,
  onClick,
}) => {
  return (
    <div
      className={`relative cursor-pointer rounded-lg shadow-lg overflow-hidden ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
      onClick={onClick}
    >
      <Image src={src} alt={alt} title={title} layout="fill" objectFit="cover" className="rounded-lg" />
    </div>
  );
};

export default CustomImage;
