// components/Video.tsx
"use client";

import React from 'react';

interface VideoProps {
  src: string;
  title: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, title, controls = true, autoPlay = false, loop = false }) => {
  return (
    <div className="video-container my-4">
      <video
        className="w-full"
        src={src}
        title={title}
        controls={controls}
        autoPlay={autoPlay}
        loop={loop}
        playsInline
      />
    </div>
  );
};

export default Video;