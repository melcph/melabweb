// components/Image.tsx
"use client";

import React from 'react';
import Img from 'next/image';

interface ImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

const Image: React.FC<ImageProps> = ({ src, alt, width, height }) => {
  return (
    <div className="image-container my-4">
      <Img
        className="mx-auto rounded-md"
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={{ maxWidth: '100%', height: 'auto' }}
      />
    </div>
  );
};

export default Image;
