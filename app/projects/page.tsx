import React from 'react';
import { Navigation } from '../components/nav';
import ProjectTypeSection from './ProjectTypeSection';
import Footer from '../footer/footer';

const ProjectsPage = () => {
  // Define project data for each project type
  const publishedPapers = [
    {
      id: 1,
      title: 'DuoRhythmo',
      description: "A collaborative accessible digital musical interface (CADMI) for people with ALS (PALS)",
      imageUrl: '/images/duorhythmo.png',
      learnMoreUrl: 'https://dl.acm.org/doi/10.1145/3544548.3581285',
      skills: ["Unity", "C#", "Eye tracking", "Normcore", "PlayFab", "Mirror", "Docker", "Git"],
    },
    {
      id: 2,
      title: 'HoloBand',
      description: 'An Augmented Reality Experience to Train Music Perception for the Hard of Hearing using the HoloLens 2',
      imageUrl: '/images/holoband.png',
      learnMoreUrl: 'https://www.aes.org/e-lib/browse.cfm?elib=21831',
      skills: ["AR", "Unity", "C#", "Normcore", "Git"],
    },
  ];

  return (
    <>
        <Navigation />

        <div className="max-w-7xl mx-auto">

        <header className="pt-32 pb-12  text-center ">
            <h1 className="text-4xl font-semibold">Our Projects</h1>
            <p className="mt-4">Discover our current and past research projects.</p>
            
        </header>

        {/* Project Sections */}
        <ProjectTypeSection title="Publications" data={publishedPapers} />


        </div>

        {/* Footer Section */}
        <Footer />
    </>
  );
};

export default ProjectsPage;