import React from "react";
import Navigation  from "../components/nav";
import Footer from "../footer/footer";
import PersonCard from "./PersonCard";

const people = [
  {
    name: "Stefania Serafin",
    role: "Professor & Lab co-director",
    url: "http://personprofil.aau.dk/107881?lang=en#",
    iconSrc: "/images/people/Stefania.jpg",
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
    name: "Georgios Triantafyllidis",
    role: "Associate Professor",
    url: "https://vbn.aau.dk/da/persons/127463",
    iconSrc: "/images/people/Georgios.jpg",
  },
  {
    name: "Lone Percy-Smith",
    role: "Adjunkt Professor",
    url: "https://research.regionh.dk/en/persons/lone-marianne-percy-smith",
    iconSrc: "/images/people/Lone.png",
  },
  {
    name: "Ali Adjorlu",
    role: "Assistant Professor",
    url: "https://vbn.aau.dk/en/persons/126473",
    iconSrc: "/images/people/Ali.png",
  },
  {
    name: "Carlos Díaz",
    role: "Assistant Professor",
    url: "https://vbn.aau.dk/da/persons/carlos-mauricio-d%C3%ADaz-nissen",
    iconSrc: "/images/people/Carlos.jpg",
  },
  {
    name: "Doga Cavdir",
    role: "Postdoctoral researcher",
    url: "https://www.dogacavdir.com/",
    iconSrc: "/images/people/Doga.png",
  },
  {
    name: "Emil R. Høeg",
    role: "Postdoctoral Researcher",
    url: "http://personprofil.aau.dk/136589",
    iconSrc: "/images/people/Emil.png",
  },
  {
    name: "Razvan Paisa",
    role: "PhD Fellow",
    url: "http://personprofil.aau.dk/131866?lang=en",
    iconSrc: "/images/people/Razvan.png",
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
    name: "Mels Jagt",
    role: "Research Assistant",
    url: "http://www.linkedin.com/in/mels-jagt-81a4301a6",
    iconSrc: "/images/people/mels.png",
  },
  {
    name: "Christian Tsalidis",
    role: "Research Assistant",
    url: "https://ctsalidis.vercel.app/",
    iconSrc: "/images/people/Christian.jpg",
  },
  {
    name: "Kewei Du",
    role: "Research Assistant",
    url: "https://dk.linkedin.com/in/kewei-du-971a29232?trk=public_profile_samename-profile",
    iconSrc: "/images/people/kewei.jpg",
  },
  {
    name: "Christoffer Bendig Mundbjerg-Sunne",
    role: "Research Assistant",
    url: "https://dk.linkedin.com/in/cbms",
    iconSrc: "/images/people/christoffer.jpg",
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
  {
    name: "Emil L. Christensen",
    role: "Intern",
    url: "https://dk.linkedin.com/in/emil-linddahl-christensen-4343701a3",
    iconSrc: "/images/people/Emil_lc.jpg",
  },
  {
    name: "Naoki Kameyama",
    role: "Intern",
    url: "https://www.linkedin.com/in/mtkame/",
    iconSrc: "/images/people/Naoki.jpg",
  },
  {
    name: "Elyas Tigre",
    role: "Intern",
    url: "https://fr.linkedin.com/in/elyastigre/",
    iconSrc: "/images/people/elyas.jfif",
  },
];

const People = () => {
  return (
    <div className=" min-h-screen">
      <Navigation />
      <div className=" pt-20 p-8 dark:bg-opacity-50  dark:bg-black rounded-lg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-bold leading-8 text-gray-900 dark:text-white mb-4 border-b-2">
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
        {/* Former members  */}
        <div className="prose lg:prose-lg dark:text-white dark:prose-headings:text-white dark:prose-a:text-white mt-20">
          <h2>Former members</h2>
          <ul>
            <li><a href="https://www.linkedin.com/in/anastasia-andreasen-a3b57640/?originalSubdomain=dk" target="_blank">Anastasia Andreasen</a> (research assistant)</li>
            <li><a href="https://www.dmif.uniud.it/en/phd-courses/imf/phd-students/andrea.gulli/" target="_blank">Andrea Gulli</a> (visiting researcher)</li>
            <li><a href="https://www.linkedin.com/in/andreas-junker-4135011a1/?originalSubdomain=dk" target="_blank">Andreas Junker</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/camilla-jaller/?originalSubdomain=dk" target="_blank">Camilla Jaller</a> (PhD student)</li>
            <li><a href="https://www.linkedin.com/in/carl-hutters-425bb0195/" target="_blank">Carl Hutters</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/cherelle-connor-88698594/" target="_blank">Cherelle Connor</a> (visiting researcher)</li>
            <li><a href="https://www.linkedin.com/in/daniel-reipur/" target="_blank">Daniel Reipur</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/eduardo-magalhaes-6430a538/" target="_blank">Eduaro Magalhaes</a> (visiting researcher)</li>
            <li><a href="https://www.linkedin.com/in/elishaanneteo/?originalSubdomain=dk" target="_blank">Elisha Anne Teo</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/erik-sikstrom/" target="_blank">Erik Sikström</a> (PhD student)</li>
            <li><a href="https://www.linkedin.com/in/evangelia-triantafyllou/?originalSubdomain=dk" target="_blank">Evangelia Triantafyllou</a> (PhD student and assistant professor)</li>
            <li><a href="https://www.linkedin.com/in/francescograni/" target="_blank">Francesco Grani</a> (assistant professor)</li>
            <li><a href="https://www.linkedin.com/in/jonaswang/?originalSubdomain=dk" target="_blank">Jonas Wang</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/justyna-maculewicz/" target="_blank">Justyna Maculewicz</a> (PhD student and postdoctoral researcher)</li>
            <li><a href="https://www.linkedin.com/in/kevin-baars-1aa622132/?originalSubdomain=dk" target="_blank">Kevin Baars</a> (intern)</li>
            <li><a href="https://www.linkedin.com/in/larskoreska/?originalSubdomain=dk" target="_blank">Lars Koreska Andersen</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/emboel/" target="_blank">Lasse Embøl</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/linneapedersen/" target="_blank">Linnea Pedersen</a> (intern)</li>
            <li><a href="https://www.linkedin.com/in/luca-turchet-06b92a14/" target="_blank">Luca Turchet</a> (PhD student)</li>
            <li><a href="http://personprofil.aau.dk/137890" target="_blank">Lui Thomsen</a> (PhD student)</li>
            <li><a href="https://www.linkedin.com/in/manos-dimogerontakis-218a8423b/" target="_blank">Manos Dimogerontakis</a> (intern)</li>
            <li><a href="https://www.linkedin.com/in/mszeke/?originalSubdomain=dk" target="_blank">Márk Szekér</a> (intern)</li>
            <li><a href="https://www.linkedin.com/in/michele-geronazzo-6bba0a34/?originalSubdomain=it" target="_blank">Michele Geronazzo</a> (postdoctoral researcher)</li>
            <li><a href="https://www.linkedin.com/in/murielalgayresphd" target="_blank">Muriel G. Algayres</a> (PhD student)</li>
            <li><a href="https://www.linkedin.com/in/nathaly-belen94/" target="_blank">Nathaly Betancourt</a> (visiting researcher)</li>
            <li><a href="https://www.linkedin.com/in/nicky-robert-toma-2aa1351a9/?originalSubdomain=dk" target="_blank">Nicky Robert Toma</a> (intern)</li>
            <li><a href="https://www.linkedin.com/in/nielschrnilsson" target="_blank">Niels Christian Nilsson</a> (associate professor)</li>
            <li><a href="https://www.linkedin.com/in/nikolaj-andersson-924a8913b/" target="_blank">Nikolaj Andersson</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/nicklas-bsa/?originalSubdomain=dk" target="_blank">Nicklas Bundgaard Stavad Andersen</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/nolan-lem-a9b87194" target="_blank">Nolan Lem </a> (visiting researcher)</li>
            <li><a href="https://www.linkedin.com/in/smilendimitrov/?originalSubdomain=dk" target="_blank">Smilen Dimitrov</a> (PhD student and postdoctoral researcher)</li>
            <li><a href="https://www.linkedin.com/in/silvinwillemsen/" target="_blank">Silvin Willemsen</a> (PhD student and postdoctoral researcher)</li>
            <li><a href="https://www.linkedin.com/in/simon-rostami/" target="_blank">Simon Rostami</a> (research assistant)</li>
            <li><a href="https://scholar.google.com/citations?user=tZr6LT4AAAAJ&hl=en&oi=ao" target="_blank">Simone Spagnol</a> (postdoctoral researcher)</li>
            <li><a href="https://www.linkedin.com/in/sebastian-boring/?originalSubdomain=dk" target="_blank">Sebastian Boring</a> (professor)</li>
            <li><a href="https://vbn.aau.dk/da/publications/sonic-tennis-a-rhythmic-interaction-game-for-mobile-devices-2" target="_blank">Stefano Baldan</a> (visiting Researcher)</li>
            <li><a href="https://www.linkedin.com/in/stefanotrento/" target="_blank">Stefano Trento</a> (research assistant)</li>
            <li><a href="https://www.linkedin.com/in/vitogentile/" target="_blank">Vito Gentile</a> (visiting researcher)</li>
          </ul>
        </div>
        </div>


      </div>

      <Footer />
    </div>
  );
};

export default People;
