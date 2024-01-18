import React from "react";
import CollaborationCard from "./collaborationCard";
import Navigation from "../components/nav";
import Footer from "../footer/footer";

const academic = [
  {
    name: "Nordic SMC",
    url: "https://nordicsmc.create.aau.dk/",
    iconSrc: "/images/collaborations/nordicsmc.png",
    iconAlt: "Nordic SMC Collaboration",
  },
  {
    name: "The Royal Danish Academy of Music",
    url: "https://dkdm.dk/en/",
    iconSrc: "/images/collaborations/rdam.jpg",
    iconAlt: "Det Kongelige Danske Musikkonservatorium Collaboration",
  },
  {
    name: "SMC Network",
    url: "https://smcnetwork.org/",
    iconSrc: "/images/collaborations/smcnetwork.png",
    iconAlt: "SMC Network Collaboration",
  },
];

const industrial = [
  {
    name: "Microsoft Research",
    url: "https://www.microsoft.com/en-us/research/",
    iconSrc: "/images/collaborations/msresearch.jpg",
    iconAlt: "Microsoft Research Collaboration",
  },
  {
    name: "GN Group",
    url: "https://www.gn.com/",
    iconSrc: "/images/collaborations/gn.jpg",
    iconAlt: "GN Group Collaboration",
  },
  {
    name: "Heka VR",
    url: "https://www.hekavr.com/",
    iconSrc: "/images/collaborations/hekavr.png",
    iconAlt: "Heka VR Collaboration",
  },
];

const publicSector = [
  {
    name: "Region H",
    url: "https://www.regionh.dk/",
    iconSrc: "/images/collaborations/RegionH.png",
    iconAlt: "The Capital Region of Denmark Collaboration",
  },
  {
    name: "National Museum of Denmark",
    url: "https://en.natmus.dk/",
    iconSrc: "/images/collaborations/natmus.jpg",
    iconAlt: "National Museum of Denmark Collaboration",
  },
  /*
  {
    name: "Rigshospitalet",
    url: "https://www.rigshospitalet.dk/",
    iconSrc: "/images/collaborations/Rigshospitalet.png",
    iconAlt: "Rigshospitalet Collaboration",
  },
  {
    name: "Gentofte Hospital",
    url: "https://www.gentoftehospital.dk/",
    iconSrc: "/images/collaborations/GentofteH.png",
    iconAlt: "Gentofte Hospital Collaboration",
  },
  {
    name: "Frederiksberg Hospital",
    url: "https://www.frederiksberghospital.dk/",
    iconSrc: "/images/collaborations/FrederiksbergH.png",
    iconAlt: "Frederiksberg Hospital Collaboration",
  },
  // municipalities?
  */ 
];


// supporters
const supporters = [
  {
    name: "Augustinus Fonden",
    url: "https://augustinusfonden.dk/",
    iconSrc: "/images/collaborations/supporters/AugustinusFonden.png",
    iconAlt: "Augustinus Fonden",
  },
  {
    name: "Erasmus+",
    url: "https://erasmus-plus.ec.europa.eu/",
    iconSrc: "/images/collaborations/supporters/Erasmus.png",
    iconAlt: "Erasmus+",
  },
  {
    name: "GN Foundation",
    url: "https://gnfoundation.dk/",
    iconSrc: "/images/collaborations/supporters/GNFoundation.jpg",
    iconAlt: "GN Foundation",
  },
  {
    name: "Innovation Fund Denmark",
    url: "https://gnfoundation.dk/",
    iconSrc: "/images/collaborations/supporters/InnovationFundDenmark.png",
    iconAlt: "Innovation Fund Denmark",
  },
  {
    name: "Marie Curie Actions",
    url: "https://marie-sklodowska-curie-actions.ec.europa.eu/",
    iconSrc: "/images/collaborations/supporters/MarieCurieActions.jpg",
    iconAlt: "Marie Curie Actions",
  },
  {
    name: "NordForsk",
    url: "https://www.nordforsk.org/",
    iconSrc: "/images/collaborations/supporters/NordForsk.jpg",
    iconAlt: "NordForsk",
  },
  {
    name: "Velux Foundations",
    url: "https://veluxfoundations.dk/en",
    iconSrc: "/images/collaborations/supporters/VeluxFoundations.png",
    iconAlt: "Velux Foundations",
  },
  {
    name: "Velux Stiftung",
    url: "https://veluxstiftung.ch/",
    iconSrc: "/images/collaborations/supporters/VeluxStiftung.png",
    iconAlt: "Velux Stiftung",
  },

];

const Collaborations = () => {
  return (
    <>
      <Navigation />
      <div className=" bg-sky-200 bg-opacity-30 dark:bg-opacity-20 dark:bg-black">
        <div className="max-w-7xl mx-auto flex justify-center">
          <div className="py-32 prose prose-img:rounded-xl lg:prose-lg dark:text-white dark:prose-headings:text-white dark:prose-a:text-white ">
            <h2 className="text-center text-xl font-semibold leading-8 text-gray-900 dark:text-white mb-4 border-b-2">
              We have collaborated with
            </h2>
            <div>
              <h3 className="text-center">Academic Institutions</h3>
              <div className=" px-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center mx-auto ">
                {academic.map((org, index) => (
                  <CollaborationCard
                    key={index}
                    name={org.name}
                    url={org.url}
                    iconSrc={org.iconSrc}
                    iconAlt={org.iconAlt}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-center">Industrial Partners</h3>
              <div className="px-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center mx-auto ">
                {industrial.map((org, index) => (
                  <CollaborationCard
                    key={index}
                    name={org.name}
                    url={org.url}
                    iconSrc={org.iconSrc}
                    iconAlt={org.iconAlt}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-center">Public Sector</h3>
              <div className="px-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center mx-auto ">
                {publicSector.map((org, index) => (
                  <CollaborationCard
                    key={index}
                    name={org.name}
                    url={org.url}
                    iconSrc={org.iconSrc}
                    iconAlt={org.iconAlt}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-center">With the support of</h3>
              <div className="px-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center mx-auto ">
                {supporters.map((org, index) => (
                  <CollaborationCard
                    key={index}
                    name={org.name}
                    url={org.url}
                    iconSrc={org.iconSrc}
                    iconAlt={org.iconAlt}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Collaborations;
