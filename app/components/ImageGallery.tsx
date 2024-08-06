"use client";
// Gallery.tsx

import React, { useState } from 'react';
import ImageViewer from './ImageViewer';
import CustomImage from './CustomImage';

interface ImageProps {
  src: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
}

interface GalleryProps {
  images: ImageProps[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const handleOnClicked = (src: string, index: number) => {
    setSelectedImage(src);
    setCurrentImageIndex(index);
  };

  const handleNextImage = () => {
    const nextIndex =
      currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
    setSelectedImage(images[nextIndex].src as string);
    setCurrentImageIndex(nextIndex);
  };

  const handlePreviousImage = () => {
    const prevIndex =
      currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
    setSelectedImage(images[prevIndex].src as string);
    setCurrentImageIndex(prevIndex);
  };

  const selectedImageDetails = selectedImage
    ? images.find((image) => image.src === selectedImage)
    : null;

  return (
    <div className="flex flex-col items-center bg-black text-white relative">
      {selectedImage && selectedImageDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <ImageViewer
            selectedImage={selectedImage}
            onNext={handleNextImage}
            onPrev={handlePreviousImage}
            setSelectedImage={setSelectedImage}
            width={selectedImageDetails.width}
            height={selectedImageDetails.height}
          />
        </div>
      )}
      <div className="flex flex-wrap gap-4 justify-center p-4 z-10">
        {images.map((image, index) => (
          <CustomImage
            key={index}
            src={image.src}
            alt={image.alt}
            title={image.title}
            width={image.width}
            height={image.height}
            className="border border-gray-700 hover:border-gray-500 hover:shadow-sm"
            onClick={() => handleOnClicked(image.src as string, index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
