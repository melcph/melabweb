"use client";
import React from 'react';
import CardSection from './cardSection';
import LabDescription from './labDescription';
import ResearchCategory from './researchCategory';
import { motion } from 'framer-motion';
import FeaturesSection from '../components/FeaturesSection';
import Image from 'next/image';

const MainSection: React.FC = () => {
  const cards = [
    {
      title: 'Projects',
      description: "Find out what projects we've been working on.",
      link: '/projects',
    },
    {
      title: 'People',
      description: 'Curious about who we are, and get to know us!',
      link: '/people',
    },
    {
      title: 'Contact',
      description: 'Have any questions, or want to work with us? Hit us up.',
      link: '/contact',
    },
    {
      title: 'Collaborations',
      description: 'We collaborate with many organizations and institutions.',
      link: '/collaborations',
    }
  ];

  return (
    <>
    <div className=" bg-opacity-70 bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <motion.h1
          className="text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Simulating and extending Reality for Health & Culture
        </motion.h1>
        
        <motion.div
          className="text-xl mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="mb-4">
            At the <span className="font-semibold">Multisensory Experience Lab</span>, we pioneer technologies that augment and elevate human senses.
          </p>
          <p className="mb-4">
            Our innovations empower diverse communities, from aiding those with physical or mental challenges to preserving and amplifying musical and cultural legacies.
          </p>
          <p>
            Collaborating with hospitals, municipalities, and museums, our designs are tailored for real-world impact.
          </p>
        </motion.div>

        <motion.a
          href="/research"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full text-lg font-semibold transition duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Explore Our Research
        </motion.a>

      </div>
    </div>


    <FeaturesSection />

    <CardSection cards={cards} />

      {/*
    <div className='flex flex-col items-center justify-between p-6 lg:p-24'>
      <div className="lg:max-w-5xl lg:w-full lg:mb-0 mx-auto py-10 ">

      <LabDescription />
      <ul>
        <ResearchCategory
          title="Basic research"
          description="We aim to improve multisensory technology and understand its users, including perception, cognition, and affect."
        />
        <ResearchCategory
          title="Applied research"
          description="We assist and empower specific user groups by means of multisensory technology."
        />
        <ResearchCategory
          title="Art and culture"
          description="We explore new forms of artistic expression and preserve cultural heritage using multisensory technology."
        />
      </ul>
    </div>
    </div>
      */}
      


</>
    

  );
};

export default MainSection;
