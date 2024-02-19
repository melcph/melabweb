"use client";
// components/Navigation.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import ThemeImage from "./theme-image";

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 inset-x-0 w-full z-50 backdrop-blur border-b bg-zinc-900/50 dark:bg-zinc-900/500 p-4 lg:flex lg:justify-between lg:items-center">
      <div className="container mx-auto ">
        <div className="flex justify-between lg:flex-grow-0">
          <Link href="/" passHref>
            <div className="flex items-center cursor-pointer">
              <div className="invert"> 
                <Image
                  src="/melabbw.png"
                  alt="Multisensory Experience Lab Logo"
                  width={180/3}
                  height={180/3}
                  priority
                />
                {/*
                <Image 
                className="ml-6"
                  src="/melabtext.png"
                  alt="Multisensory Experience Lab Logo"
                  width={180}
                  height={180}
                  priority
                />
                */}
              </div>
              <Image 
               className="ml-6"
                src="/aaucph_white_simple.png"
                alt="Aalborg University Copenhagen Logo"
                width={100*0.5}
                height={24*0.5}
                priority
              />
              {/* 
              <ThemeImage
                alt={"Aalborg University Copenhagen Logo"}
                srcLight={"/aaucph.png"}
                srcDark={"/aaucph_white.png"}
                width={100 * 0.75}
                height={24 * 0.75}
              />
              */}
            </div>
            {/*<div className="text-gray-900 dark:text-white font-bold text-2xl hover:text-blue-200">ME Lab</div>*/}
          </Link>

          <div className="text-md hidden lg:flex lg:justify-end items-center font-semibold text-white">
            <Link
              href="/projects"
              className="block mt-4 lg:inline-block lg:mt-0 mr-4 hover:text-slate-200"
            >
              Projects
            </Link>
            <Link
              href="/people"
              className="block mt-4 lg:inline-block lg:mt-0 mr-4 hover:text-slate-200"
            >
              People
            </Link>
            <Link
              href="/collaborations"
              className="block mt-4 lg:inline-block lg:mt-0 mr-4 hover:text-slate-200"
            >
              Collaborations
            </Link>
            <Link
              href="/contact"
              className="block mt-4 lg:inline-block lg:mt-0 hover:text-slate-200"
            >
              Contact
            </Link>
          </div>

          <div className="block lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
                />
              </svg>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.3 }}
              className="w-full flex-grow lg:flex lg:items-center lg:w-auto bg-zing-900/500 z-20 lg:bg-transparent lg:p-4"
            >
              <div className="text-md lg:flex-grow lg:flex lg:justify-end text-white">
                <Link
                  href="/projects"
                  className="block mt-4 lg:inline-block lg:mt-0 mr-4"
                >
                  Projects
                </Link>
                <Link
                  href="/people"
                  className="block mt-4 lg:inline-block lg:mt-0 mr-4"
                >
                  People
                </Link>
                <Link
                  href="/collaborations"
                  className="block mt-4 lg:inline-block lg:mt-0 mr-4"
                >
                  Collaborations
                </Link>
                <Link
                  href="/contact"
                  className="block mt-4 lg:inline-block lg:mt-0"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;
