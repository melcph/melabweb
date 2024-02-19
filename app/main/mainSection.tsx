"use client";
import React, { useRef } from "react";
import CardSection from "./cardSection";
import LabDescription from "./labDescription";
import ResearchCategory from "./researchCategory";
import { motion, useInView } from "framer-motion";
import FeaturesSection from "../components/FeaturesSection";
import Image from "next/image";

const MainSection: React.FC = () => {
  const cards = [
    {
      title: "Projects",
      description: "Find out what projects we've been working on.",
      link: "/projects",
    },
    {
      title: "People",
      description: "Curious about who we are, and get to know us!",
      link: "/people",
    },
    {
      title: "Contact",
      description: "Have any questions, or want to work with us? Hit us up.",
      link: "/contact",
    },
    {
      title: "Collaborations",
      description: "We collaborate with many organizations and institutions.",
      link: "/collaborations",
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  const animContainer = {
    hidden: { opacity: 0 },
    show: isInView
      ? {
          y: 0,
          opacity: 1,
          transition: {
            staggerChildren: 0.5,
            ease: "easeIn",
          },
        }
      : {
          y: 50,
          opacity: 0,
        },
  };

  const animItem = {
    hidden: { opacity: 0, y: 50 },
    show: isInView
      ? {
          y: 0,
          opacity: 1,
          transition: {
            staggerChildren: 0.5,
            ease: "easeIn",
          },
        }
      : {
          y: 50,
          opacity: 0,
        },
  };

  return (
    <>
      <div ref={ref} className=" dark:bg-opacity-20 dark:bg-black dark:text-white">
        <motion.div
          className="container mx-auto px-4 py-16"
          variants={animContainer}
          initial="hidden"
          animate="show"
        >
          <motion.h1 className="text-4xl font-bold mb-6" variants={animItem}>
            Simulating and extending Reality for Health & Culture
          </motion.h1>

          <motion.div className="text-xl mb-8" variants={animItem}>
            <p className="mb-4">
              At the{" "}
              <span className="font-semibold">Multisensory Experience Lab</span>
              , we pioneer technologies that augment and elevate human senses.
            </p>
            <p className="mb-4">
              Our innovations empower diverse communities, from aiding individuals
              with physical or mental challenges to preserving and amplifying
              musical and cultural legacies.
            </p>
            <p>
              Collaborating with hospitals, municipalities, museums, and industrial partners, our
              designs are tailored for real-world impact.
            </p>
          </motion.div>

          <motion.a
            href="/projects"
            className="bg-blue-400 dark:bg-opacity-50 dark:bg-blue-600 hover:bg-blue-500 dark:hover:bg-blue-700 px-6 py-2 rounded-full text-lg font-semibold transition duration-300"
            variants={animItem}
          >
            Explore Our Research
          </motion.a>
        </motion.div>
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
