// components/CurrentMembers.tsx
import React from 'react';
import PersonCard from './PersonCard';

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

const CurrentMembers: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center">
      {people.map((person, index) => (
        <PersonCard
          key={index}
          name={person.name}
          role={person.role}
          url={person.url}
          pictureSrc={person.iconSrc}
        />
      ))}
    </div>
  );
};

export default CurrentMembers;
