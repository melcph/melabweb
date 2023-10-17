import React from "react";
import { Navigation } from "../components/nav";
import Footer from "../footer/footer";
import PersonCard from "./PersonCard";

const people = [
  {
    name: "Stefania Serafin",
    role: "Professor & Lab co-director",
    url: "http://personprofil.aau.dk/107881?lang=en#",
    iconSrc: "/people/Stefania.png",
  },
  {
    name: "Rolf Nordahl",
    role: "Associate Professor & Lab co-director",
    url: "http://personprofil.aau.dk/110939",
    iconSrc: "/people/Rolf.png",
  },
  {
    name: "Cumhur Erkut",
    role: "Associate Professor",
    url: "http://personprofil.aau.dk/130223",
    iconSrc: "/people/Cumhur.png",
  },
  {
    name: "Lone Percy-Smith",
    role: "Associate Professor",
    url: "https://research.regionh.dk/en/persons/lone-marianne-percy-smith",
    iconSrc: "/people/Lone.png",
  },
];

const People = () => {
  return (
    <div className=" min-h-screen">
      <Navigation />
      <div className=" pt-20 p-8 rounded-lg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-xl font-semibold leading-8 text-gray-900 dark:text-white mb-4 border-b-2">
            Who we are.
          </h2>
          <div>
            <div className="flex flex-wrap justify-center">
              {people.map((person, index) => (
                <PersonCard
                  key={index}
                  name={person.name}
                  role= {person.role}
                  url={person.url}
                  pictureSrc={person.iconSrc}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default People;
