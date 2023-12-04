import Image from 'next/image';
import React from 'react';
import BackgroundVideo from './BackgroundVideo';

const HeroSection: React.FC = () => {
    return (
    <>
        <div className="relative w-full h-screen">
        
        <BackgroundVideo src='/videos/smc_small.mp4' />

        <div className=" absolute top-0 left-0 w-full h-full flex items-center justify-center flex-col p-6 lg:p-24 ">

        <Image
          // className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70]"
          className=" mt-10 relative dark:invert"
          // src="/melabcolor.png"
          src="/melabbwhero.png"
          // src={"/melab.svg"}
          alt="Multisensory Experience Lab Logo"
          width={180*2}
          height={180*2}
          priority
        />


        <h1 className=" text-5xl p-3 lg:text-7xl text-center font-bold text-zinc-900 dark:text-zinc-100">
          Multisensory <br></br> Experience Lab
        </h1>

        {/*
        <Image
            src="/melabhero.jpg"
            alt="success"
            quality={100}
            className="-z-10 object-cover"
            fill
        />
        */}

        {/* A paragraph explaining what the lab is */}
        <p className="text-center text-xl p-3 lg:text-2xl text-zinc-900 dark:text-zinc-100">
            We develop novel technologies that simulate and extend the human senses. <br></br>
        </p>
        </div>

      </div>

    </>
    );
}

export default HeroSection;