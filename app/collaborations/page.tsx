// Collaborations.tsx

import React from "react";
import Section from "./Section";
import Navigation from "../components/nav";
import Footer from "../footer/footer";
import Link from "next/link";
import { sections } from "./organizations";

const Collaborations = () => {
  return (
    <>
      <Navigation />
      <div className=" bg-opacity-30 dark:bg-opacity-20 dark:bg-black">
        <div className="max-w-7xl mx-auto flex justify-center">
          <div className="py-32 prose prose-img:rounded-xl lg:prose-lg dark:text-white dark:prose-headings:text-white dark:prose-a:text-white">
            <p>Are you interested in collaborating with us? Please <Link href="contact">contact us</Link>.</p>

            <h2 className="text-center text-xl font-semibold leading-8 text-gray-900 dark:text-white mb-4 border-b-2">
              We collaborate with
            </h2>

            {sections.map(({ title, organizations }) => (
              <Section key={title} title={title} organizations={organizations} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Collaborations;
