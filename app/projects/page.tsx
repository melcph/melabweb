import React from 'react';
import ProjectTypeSection from './ProjectTypeSection';
import Footer from '../footer/footer';
import Navigation from '../components/nav';

const ProjectsPage = () => {
  return (
    <>
        <Navigation />

        <div className="max-w-7xl mx-auto">

        <header className="pt-32 pb-12  text-center ">
            <h1 className="text-4xl font-semibold">Our Projects</h1>
            <p className="mt-4">Discover our current and past research projects.</p>
            
        </header>

        {/* Project Sections */}
        <ProjectTypeSection title="Publications" />


        </div>

        {/* Footer Section */}
        <Footer />
    </>
  );
};

export default ProjectsPage;