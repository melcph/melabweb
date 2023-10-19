import React from "react";
import Navigation  from "../components/nav";
import Footer from "../footer/footer";
import PersonCard from "./PersonCard";

const people = [
  {
    name: "Stefania Serafin",
    role: "Professor & Lab co-director",
    url: "http://personprofil.aau.dk/107881?lang=en#",
    iconSrc: "/images/people/Stefania.png",
  },
  {
    name: "Rolf Nordahl",
    role: "Associate Professor & Lab co-director",
    url: "http://personprofil.aau.dk/110939",
    iconSrc: "/images/people/Rolf.png",
  },
  {
    name: "Cumhur Erkut",
    role: "Associate Professor",
    url: "http://personprofil.aau.dk/130223",
    iconSrc: "/images/people/Cumhur.png",
  },
  {
    name: "Lone Percy-Smith",
    role: "Associate Professor",
    url: "https://research.regionh.dk/en/persons/lone-marianne-percy-smith",
    iconSrc: "/images/people/Lone.png",
  },
  {
    name: "Doga Cavdir",
    role: "Postdoctoral researcher",
    url: "https://www.dogacavdir.com/",
    iconSrc: "/images/people/Doga.png",
  },
  {
    name: "Razvan Paisa",
    role: "PhD Fellow",
    url: "http://personprofil.aau.dk/131866?lang=en",
    iconSrc: "/images/people/Razvan.png",
  },
  {
    name: "Emil R. Høeg",
    role: "PhD Fellow",
    url: "http://personprofil.aau.dk/136589",
    iconSrc: "/images/people/Emil.png",
  },
  {
    name: "Jesper Andersen",
    role: "PhD Fellow",
    url: "https://www.dkdm.dk/Ansatte/Jesper-Andersen",
    iconSrc: "/images/people/Jesper.png",
  },
  {
    name: "Anders Bargum",
    role: "PhD Fellow",
    url: "https://www.linkedin.com/in/anders-bargum-b887a81a7/",
    iconSrc: "/images/people/Anders_Bargum.png",
  },
  {
    name: "Mark Dourado",
    role: "PhD Fellow",
    url: "https://www.linkedin.com/in/mark-dourado-171828164/",
    iconSrc: "/images/people/Mark.png",
  },
  {
    name: "Francesco Ganis",
    role: "PhD Fellow",
    url: "https://dk.linkedin.com/in/francesco-ganis95",
    iconSrc: "/images/people/Francesco_Ganis.png",
  },
  {
    name: "Daniel Reipur",
    role: "Research Assistant",
    url: "https://www.linkedin.com/in/daniel-reipur/",
    iconSrc: "/images/people/Daniel.png",
  },
  {
    name: "Lasse Embøl",
    role: "Research Assistant",
    url: "https://www.linkedin.com/in/emboel/",
    iconSrc: "/images/people/Lasse.png",
  },
  {
    name: "Mels Jagt",
    role: "Research Assistant",
    url: "http://www.linkedin.com/in/mels-jagt-81a4301a6",
    iconSrc: "/images/people/mels.png",
  },
  {
    name: "Christian Tsalidis",
    role: "Research Assistant",
    url: "http://www.linkedin.com/in/mels-jagt-81a4301a6",
    iconSrc: "/images/people/Christian.jpg",
  },
  {
    name: "Astrid Pedersen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/astrid-pedersen-390296211/",
    iconSrc: "/images/people/Astrid.png",
  },
  {
    name: "Signe T. Henriksen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/signe-toftgaard-henriksen/",
    iconSrc: "/images/people/Signe.png",
  },
  {
    name: "Emil S. Hansen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/emil-s%C3%B8nderskov-hansen/",
    iconSrc: "/images/people/Emil_SH.png",
  },
];

const People = () => {
  return (
    <div className=" min-h-screen">
      <Navigation />
      <div className=" pt-20 p-8 bg-opacity-50 bg-black rounded-lg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-xl font-semibold leading-8 text-gray-900 dark:text-white mb-4 border-b-2">
            Who we are
          </h2>

          {/* Faculty members */}
          <div>
          {/*}
            <h3 className=" text-center text-base font-semibold leading-8 text-gray-900 dark:text-white mb-4 underline">Faculty members</h3>
          */}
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
