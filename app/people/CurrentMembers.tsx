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
    role: "Associate Professor",
    url: "https://vbn.aau.dk/en/persons/126473",
    pictureSrc: getPeopleImageUrl("Ali.png"),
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
