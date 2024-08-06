// components/VideoComponent.tsx
"use client";

import dynamic from 'next/dynamic';
import React from 'react';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

interface VideoProps {
  src: string;
  title: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
}

const VideoComponent: React.FC<VideoProps> = ({ src, title, controls = true, autoPlay = false, loop = false, muted = true }) => {
  return (
    <div className="video-container my-4 relative aspect-video">
      <ReactPlayer
        url={src}
        controls={controls}
        playing={autoPlay}
        loop={loop}
        muted={muted}
        width="100%"
        height="100%"
        config={{
          youtube: {
            playerVars: {
              showinfo: 0,
              autoplay: 1,
              rel: 0,
              modestbranding: 1,
              vq: 'hd1080', // Ensures the video plays in 1080p if available
              origin: window.location.origin
            }
          }
        }}
        className="w-full"
      />
    </div>
  );
};

export default VideoComponent;

