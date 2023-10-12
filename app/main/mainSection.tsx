import React from 'react';
import CardSection from './cardSection';
import LabDescription from './labDescription';
import ResearchCategory from './researchCategory';
import Collaborations from './collaborations';

const MainSection: React.FC = () => {
  const cards = [
    {
      title: 'Projects',
      description: "Find out what projects we've been working on.",
      link:
        'https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app',
    },
    {
      title: 'People',
      description: 'Find out who we are, and get to know us!',
      link:
        'https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app',
    },
    {
      title: 'Contact',
      description: 'Have any questions, or want to work with us? Hit us up.',
      link:
        'https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app',
    },
    // Add more cards as needed
  ];

  return (
    <main>
        <div className="lg:max-w-5xl lg:w-full lg:mb-0 mx-auto py-10">
      <LabDescription />
      <ul>
        <ResearchCategory
          title="Basic research"
          description="We aim to improve multisensory technology and understand its users, including perception, cognition, and affect."
        />
        <ResearchCategory
          title="Applied research"
          description="We assist and empower specific user groups by means of multisensory technology."
        />
        <ResearchCategory
          title="Art and culture"
          description="We explore new forms of artistic expression and preserve cultural heritage using multisensory technology."
        />
      </ul>

      <Collaborations />

    </div>
      <CardSection cards={cards} />
    </main>
  );
};

export default MainSection;
