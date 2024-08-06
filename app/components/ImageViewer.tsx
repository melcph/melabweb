// ImageViewer.tsx

import React, { useEffect } from 'react';
import Image from 'next/image';
import { FaWindowClose , FaArrowLeft, FaArrowRight } from 'react-icons/fa';

interface ImageViewerProps {
  selectedImage: string;
  onNext: () => void;
  onPrev: () => void;
  setSelectedImage: (image: string | null) => void;
  width?: number;
  height?: number;
}

const ImageViewer: React.FC<ImageViewerProps> = ({
  selectedImage,
  onNext,
  onPrev,
  setSelectedImage,
  width = 800 * 1.25,
  height = 600 * 1.25,
}) => {
  const handleClickOutside = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).id === 'overlay') {
      setSelectedImage(null);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          onPrev();
          break;
        case 'ArrowRight':
          onNext();
          break;
        case 'Escape':
          setSelectedImage(null);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onNext, onPrev, setSelectedImage]);

  return (
    <div
      id="overlay"
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
      onClick={handleClickOutside}
    >
      <div className="relative flex flex-col items-center bg-black p-4 rounded-lg shadow-lg">
        <button onClick={onPrev} className="absolute left-0 p-2 text-white top-1/2 transform -translate-y-1/2">
          <FaArrowLeft size={32} />
        </button>
        <Image src={selectedImage} alt="Selected" width={width} height={height} className="rounded-md" />
        <button onClick={onNext} className="absolute right-0 p-2 text-white top-1/2 transform -translate-y-1/2">
          <FaArrowRight size={32} />
        </button>
        <button onClick={() => setSelectedImage(null)} className="absolute top-0 right-0 p-2 text-white">
          <FaWindowClose  size={32} />
        </button>
      </div>
    </div>
  );
};

export default ImageViewer;
