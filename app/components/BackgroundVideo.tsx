import React from 'react';

// Define the type for the props
type BackgroundVideoProps = {
  src: string;
};

const BackgroundVideo: React.FC<BackgroundVideoProps> = ({ src }) => {
  return (
    <div className="fixed right-0 bottom-0 w-full h-full z-[-1]">
      <video autoPlay loop muted className="w-full h-full object-cover">
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default BackgroundVideo;
