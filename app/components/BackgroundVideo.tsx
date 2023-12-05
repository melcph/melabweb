import React from 'react';

// Define the type for the props
type BackgroundVideoProps = {
  src: string;
};

const BackgroundVideo: React.FC<BackgroundVideoProps> = ({ src }) => {
  return (
    <div className="absolute w-full h-full">
      <video autoPlay loop muted playsInline className="absolute top-0 left-0 w-full h-full object-cover ">
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default BackgroundVideo;
