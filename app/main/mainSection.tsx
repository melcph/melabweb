import React from 'react';
import CardSection from './cardSection';
import LabDescription from './labDescription';
import ResearchCategory from './researchCategory';

const MainSection: React.FC = () => {
  const cards = [
    {
      title: 'Projects',
      description: "Find out what projects we've been working on.",
      link: '/projects',
    },
    {
      title: 'People',
      description: 'Curious about who we are, and get to know us!',
      link: '/people',
    },
    {
      title: 'Contact',
      description: 'Have any questions, or want to work with us? Hit us up.',
      link: '/contact',
    },
    {
      title: 'Collaborations',
      description: 'We collaborate with many organizations and institutions.',
      link: '/collaborations',
    }
  ];

  return (
    <div className='flex min-h-screen flex-col items-center justify-between p-6 lg:p-24'>
        <div className="lg:max-w-5xl lg:w-full lg:mb-0 mx-auto py-10 ">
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

    </div>
      <CardSection cards={cards} />
    </div>
  );
};

export default MainSection;
