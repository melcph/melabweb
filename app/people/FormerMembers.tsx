// components/FormerMembers.tsx
import React from 'react';


interface FormerMember {
  name: string;
  role: string;
  url: string;
}

const formerMembers: FormerMember[] = [
    {
    name: "Cumhur Erkut",
    role: "Associate Professor",
      url: "",
  },
  {
    name: "Georgios Triantafyllidis",
    role: "Associate Professor",
    url: "",
  },
  {
    name: "Lone Percy-Smith",
    role: "Adjunkt Professor",
    url: "",
  },
  {
    name: "Ali Adjorlu",
    role: "Associate Professor",
    url: "",
  },
 
  {
    name: "Anastasia Andreasen",
    role: "research assistant",
    url: "https://www.linkedin.com/in/anastasia-andreasen-a3b57640/?originalSubdomain=dk",
  },
  {
    name: "Andrea Gulli",
    role: "visiting researcher",
    url: "https://www.dmif.uniud.it/en/phd-courses/imf/phd-students/andrea.gulli/",
  },
  {
    name: "Andreas Junker",
    role: "research assistant",
    url: "https://www.linkedin.com/in/andreas-junker-4135011a1/?originalSubdomain=dk",
  },
  {
    name: "Camilla Jaller",
    role: "PhD student",
    url: "https://www.linkedin.com/in/camilla-jaller/?originalSubdomain=dk",
  },
  {
    name: "Carl Hutters",
    role: "research assistant",
    url: "https://www.linkedin.com/in/carl-hutters-425bb0195/",
  },
  {
    name: "Cherelle Connor",
    role: "visiting researcher",
    url: "https://www.linkedin.com/in/cherelle-connor-88698594/",
  },
  {
    name: "Daniel Reipur",
    role: "research assistant",
    url: "https://www.linkedin.com/in/daniel-reipur/",
  },
  {
    name: "Eduaro Magalhaes",
    role: "visiting researcher",
    url: "https://www.linkedin.com/in/eduardo-magalhaes-6430a538/",
  },
  {
    name: "Elisha Anne Teo",
    role: "research assistant",
    url: "https://www.linkedin.com/in/elishaanneteo/?originalSubdomain=dk",
  },
  {
    name: "Erik Sikström",
    role: "PhD student",
    url: "https://www.linkedin.com/in/erik-sikstrom/",
  },
  {
    name: "Evangelia Triantafyllou",
    role: "PhD student and assistant professor",
    url: "https://www.linkedin.com/in/evangelia-triantafyllou/?originalSubdomain=dk",
  },
  {
    name: "Francesco Grani",
    role: "assistant professor",
    url: "https://www.linkedin.com/in/francescograni/",
  },
  {
    name: "Jonas Wang",
    role: "research assistant",
    url: "https://www.linkedin.com/in/jonaswang/?originalSubdomain=dk",
  },
  {
    name: "Justyna Maculewicz",
    role: "PhD student and postdoctoral researcher",
    url: "https://www.linkedin.com/in/justyna-maculewicz/",
  },
  {
    name: "Kevin Baars",
    role: "intern",
    url: "https://www.linkedin.com/in/kevin-baars-1aa622132/?originalSubdomain=dk",
  },
  {
    name: "Lars Koreska Andersen",
    role: "research assistant",
    url: "https://www.linkedin.com/in/larskoreska/?originalSubdomain=dk",
  },
  {
    name: "Lasse Embøl",
    role: "research assistant",
    url: "https://www.linkedin.com/in/emboel/",
  },
  {
    name: "Linnea Pedersen",
    role: "intern",
    url: "https://www.linkedin.com/in/linneapedersen/",
  },
  {
    name: "Luca Turchet",
    role: "PhD student",
    url: "https://www.linkedin.com/in/luca-turchet-06b92a14/",
  },
  {
    name: "Lui Thomsen",
    role: "PhD student",
    url: "http://personprofil.aau.dk/137890",
  },
  {
    name: "Manos Dimogerontakis",
    role: "intern",
    url: "https://www.linkedin.com/in/manos-dimogerontakis-218a8423b/",
  },
  {
    name: "Márk Szekér",
    role: "intern",
    url: "https://www.linkedin.com/in/mszeke/?originalSubdomain=dk",
  },
  {
    name: "Michele Geronazzo",
    role: "postdoctoral researcher",
    url: "https://www.linkedin.com/in/michele-geronazzo-6bba0a34/?originalSubdomain=it",
  },
  {
    name: "Muriel G. Algayres",
    role: "PhD student",
    url: "https://www.linkedin.com/in/murielalgayresphd",
  },
  {
    name: "Nathaly Betancourt",
    role: "visiting researcher",
    url: "https://www.linkedin.com/in/nathaly-belen94/",
  },
  {
    name: "Nicky Robert Toma",
    role: "intern",
    url: "https://www.linkedin.com/in/nicky-robert-toma-2aa1351a9/?originalSubdomain=dk",
  },
  {
    name: "Niels Christian Nilsson",
    role: "associate professor",
    url: "https://www.linkedin.com/in/nielschrnilsson",
  },
  {
    name: "Nikolaj Andersson",
    role: "research assistant",
    url: "https://www.linkedin.com/in/nikolaj-andersson-924a8913b/",
  },
  {
    name: "Nicklas Bundgaard Stavad Andersen",
    role: "research assistant",
    url: "https://www.linkedin.com/in/nicklas-bsa/?originalSubdomain=dk",
  },
  {
    name: "Nolan Lem",
    role: "visiting researcher",
    url: "https://www.linkedin.com/in/nolan-lem-a9b87194",
  },
  {
    name: "Smilen Dimitrov",
    role: "PhD student and postdoctoral researcher",
    url: "https://www.linkedin.com/in/smilendimitrov/?originalSubdomain=dk",
  },
  {
    name: "Silvin Willemsen",
    role: "PhD student and postdoctoral researcher",
    url: "https://www.linkedin.com/in/silvinwillemsen/",
  },
  {
    name: "Simon Rostami",
    role: "research assistant",
    url: "https://www.linkedin.com/in/simon-rostami/",
  },
  {
    name: "Simone Spagnol",
    role: "postdoctoral researcher",
    url: "https://scholar.google.com/citations?user=tZr6LT4AAAAJ&hl=en&oi=ao",
  },
  {
    name: "Sebastian Boring",
    role: "professor",
    url: "https://www.linkedin.com/in/sebastian-boring/?originalSubdomain=dk",
  },
  {
    name: "Stefano Baldan",
    role: "visiting Researcher",
    url: "https://vbn.aau.dk/da/publications/sonic-tennis-a-rhythmic-interaction-game-for-mobile-devices-2",
  },
  {
    name: "Stefano Trento",
    role: "research assistant",
    url: "https://www.linkedin.com/in/stefanotrento/",
  },
  {
    name: "Vito Gentile",
    role: "visiting researcher",
    url: "https://www.linkedin.com/in/vitogentile/",
  },
  {
    name: "Doga Cavdir",
    role: "Postdoctoral researcher",
    url: "https://www.dogacavdir.com/",
  },
  {
    name: "Christian Tsalidis",
    role: "Research Assistant",
    url: "https://ctsalidis.vercel.app/",
  },
  {
    name: "Kewei Du",
    role: "Research Assistant",
    url: "https://dk.linkedin.com/in/kewei-du-971a29232?trk=public_profile_samename-profile",
  },
  {
    name: "Christoffer Bendig Mundbjerg-Sunne",
    role: "Research Assistant",
    url: "https://dk.linkedin.com/in/cbms",
  },
  {
    name: "Astrid Pedersen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/astrid-pedersen-390296211/",
  },
  {
    name: "Emil L. Christensen",
    role: "Intern",
    url: "https://dk.linkedin.com/in/emil-linddahl-christensen-4343701a3",
  },
  {
    name: "Naoki Kameyama",
    role: "Intern",
    url: "https://www.linkedin.com/in/mtkame/",
  },
  {
    name: "Elyas Tigre",
    role: "Intern",
    url: "https://fr.linkedin.com/in/elyastigre/",
  },
];

const FormerMembers: React.FC = () => {
  const sortedMembers = formerMembers.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ul>
      {sortedMembers.map((member, index) => (
        <li key={index}>
          <a href={member.url} target="_blank" rel="noopener noreferrer">
            {member.name}
          </a> ({member.role})
        </li>
      ))}
    </ul>
  );
};

export default FormerMembers;
