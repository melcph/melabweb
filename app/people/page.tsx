import React from "react";
import Navigation  from "../components/nav";
import Footer from "../footer/footer";
import CurrentMembers from "./CurrentMembers";

const People = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-20 p-8 dark:bg-opacity-50 dark:bg-black rounded-lg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-bold leading-8 py-4 text-gray-900 dark:text-white mb-4 border-b-2">
            Who we are
          </h2>

          {/* Members */}
          <div>
            {/*
            <h3 className=" text-center text-base font-semibold leading-8 text-gray-900 dark:text-white mb-4 underline">
              Faculty members
            </h3>
            */}
            <div className="flex flex-wrap justify-center">
              <CurrentMembers />
            </div>
          </div>
        </div> {/* ← MISSING CLOSING DIV WAS HERE */}
      </div>

      <Footer />
    </div>
  );
};

export default People;

