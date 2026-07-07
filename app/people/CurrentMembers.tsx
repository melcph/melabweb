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
