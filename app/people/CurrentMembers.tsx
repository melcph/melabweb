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
    name: "Emil R. Høeg",
    role: "Postdoctoral Researcher",
    url: "http://personprofil.aau.dk/136589",
    pictureSrc: getPeopleImageUrl("Emil.png"),
  },
  {
    name: "Razvan Paisa",
    role: "Postdoctoral Researcher",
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
    name: "Scott Naylor",
    role: "Research Assistant",
    url: "https://www.linkedin.com/in/snaylo/",
    pictureSrc: getPeopleImageUrl("Scott.png"),
  },
  {
    name: "Signe T. Henriksen",
    role: "Computer Wizard / Research Assistant",
    url: "https://www.linkedin.com/in/signe-toftgaard-henriksen/",
    pictureSrc: getPeopleImageUrl("Signe.png"),
  },
  {
    name: "Mels Jagt",
    role: "Research Assistant",
    url: "http://www.linkedin.com/in/mels-jagt-81a4301a6",
    pictureSrc: getPeopleImageUrl("mels.png"),
  },

  {
    name: "Emil S. Hansen",
    role: "Student helper",
    url: "https://www.linkedin.com/in/emil-s%C3%B8nderskov-hansen/",
    pictureSrc: getPeopleImageUrl("Emil_SH.png"),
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
