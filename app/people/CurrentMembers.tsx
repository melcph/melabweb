// components/CurrentMembers.tsx
import React from 'react';
import PersonCard, { PersonCardProps } from './PersonCard';
import { getPeopleImageUrl } from '@/utils/urlHelpers';

// initialize array of people of person card props
const people: PersonCardProps[] = [
  {
    name: "Stefania Serafin",
    role: "Professor & Lab co-director",
    url: "http://personprofil.aau.dk/107881?lang=en#",
    pictureSrc: getPeopleImageUrl("Stefania.jpg"),
  },
  {
    name: "Rolf Nordahl",
    role: "Associate Professor & Lab co-director",
    url: "http://personprofil.aau.dk/110939",
    pictureSrc: getPeopleImageUrl("Rolf.png"),
  },
  {
    name: "Cumhur Erkut",
    role: "Associate Professor",
    url: "http://personprofil.aau.dk/130223",
    pictureSrc: getPeopleImageUrl("Cumhur.png"),
  },
  {
    name: "Georgios Triantafyllidis",
    role: "Associate Professor",
    url: "https://vbn.aau.dk/da/persons/127463",
    pictureSrc: getPeopleImageUrl("Georgios.jpg"),
  },
  {
    name: "Lone Percy-Smith",
    role: "Adjunkt Professor",
    url: "https://research.regionh.dk/en/persons/lone-marianne-percy-smith",
    pictureSrc: getPeopleImageUrl("Lone.png"),
  },
  {
    name: "Ali Adjorlu",
    role: "Assistant Professor",
    url: "https://vbn.aau.dk/en/persons/126473",
    pictureSrc: getPeopleImageUrl("Ali.png"),
  },
  {
    name: "Carlos Díaz",
    role: "Assistant Professor",
    url: "https://vbn.aau.dk/da/persons/carlos-mauricio-d%C3%ADaz-nissen",
    pictureSrc: getPeopleImageUrl("Carlos.jpg"),
  },
  {
    name: "Doga Cavdir",
    role: "Postdoctoral researcher",
    url: "https://www.dogacavdir.com/",
    pictureSrc: getPeopleImageUrl("Doga.png"),
  },
  {
    name: "Emil R. Høeg",
    role: "Postdoctoral Researcher",
    url: "http://personprofil.aau.dk/136589",
    pictureSrc: getPeopleImageUrl("Emil.png"),
  },
  {
    name: "Razvan Paisa",
    role: "PhD Fellow",
    url: "http://personprofil.aau.dk/131866?lang=en",
    pictureSrc: getPeopleImageUrl("Razvan.png"),
  },
  {
    name: "Jesper Andersen",
    role: "PhD Fellow",
    url: "https://www.dkdm.dk/Ansatte/Jesper-Andersen",
    pictureSrc: getPeopleImageUrl("Jesper.png"),
  },
  {
    name: "Anders Bargum",
    role: "PhD Fellow",
    url: "https://www.linkedin.com/in/anders-bargum-b887a81a7/",
    pictureSrc: getPeopleImageUrl("Anders_Bargum.png"),
  },
  {
    name: "Mark Dourado",
    role: "PhD Fellow",
    url: "https://www.linkedin.com/in/mark-dourado-171828164/",
    pictureSrc: getPeopleImageUrl("Mark.png"),
  },
  {
    name: "Francesco Ganis",
    role: "PhD Fellow",
    url: "https://dk.linkedin.com/in/francesco-ganis95",
    pictureSrc: getPeopleImageUrl("Francesco_Ganis.png"),
  },
  {
    name: "Mels Jagt",
    role: "Research Assistant",
    url: "http://www.linkedin.com/in/mels-jagt-81a4301a6",
    pictureSrc: getPeopleImageUrl("mels.png"),
  },
  {
    name: "Christian Tsalidis",
    role: "Research Assistant",
    url: "https://ctsalidis.vercel.app/",
    pictureSrc: getPeopleImageUrl("Christian.jpg"),
  },
  {
    name: "Kewei Du",
    role: "Research Assistant",
    url: "https://dk.linkedin.com/in/kewei-du-971a29232?trk=public_profile_samename-profile",
    pictureSrc: getPeopleImageUrl("kewei.jpg"),
  },
  {
    name: "Christoffer Bendig Mundbjerg-Sunne",
    role: "Research Assistant",
    url: "https://dk.linkedin.com/in/cbms",
    pictureSrc: getPeopleImageUrl("christoffer.jpg"),
  },
  {
    name: "Astrid Pedersen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/astrid-pedersen-390296211/",
    pictureSrc: getPeopleImageUrl("Astrid.png"),
  },
  {
    name: "Signe T. Henriksen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/signe-toftgaard-henriksen/",
    pictureSrc: getPeopleImageUrl("Signe.png"),
  },
  {
    name: "Emil S. Hansen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/emil-s%C3%B8nderskov-hansen/",
    pictureSrc: getPeopleImageUrl("Emil_SH.png"),
  },
  {
    name: "Emil L. Christensen",
    role: "Intern",
    url: "https://dk.linkedin.com/in/emil-linddahl-christensen-4343701a3",
    pictureSrc: getPeopleImageUrl("Emil_lc.jpg"),
  },
  {
    name: "Naoki Kameyama",
    role: "Intern",
    url: "https://www.linkedin.com/in/mtkame/",
    pictureSrc: getPeopleImageUrl("Naoki.jpg"),
  },
  {
    name: "Elyas Tigre",
    role: "Intern",
    url: "https://fr.linkedin.com/in/elyastigre/",
    pictureSrc: getPeopleImageUrl("elyas.jfif"),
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
          pictureSrc={person.pictureSrc}
        />
      ))}
    </div>
  );
};

export default CurrentMembers;
