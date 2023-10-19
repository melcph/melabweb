import React from 'react';
import ProjectTypeSection from './ProjectTypeSection';
import Footer from '../footer/footer';
import Navigation from '../components/nav';

const ProjectsPage = () => {
  return (
    <>
        <Navigation />

        <div className="max-w-7xl mx-auto">

        <header className="pt-32 p-4 pb-12 prose  mt-16 lg:prose-lg dark:text-white dark:prose-headings:text-white dark:prose-a:text-white dark:prose-blockquote:text-white">
            <h1 className="text-4xl font-semibold">Our Projects</h1>

            <blockquote>
            You can find a comprehensive list of publications affiliated with the Multisensory Experience Lab <a href='https://vbn.aau.dk/en/organisations/multisensory-experience-laboratory/publications/' target='_blank'>here</a>.
            </blockquote>

            <p className="mt-4">In the Multisensory Experience Lab we investigate the combination of different input and output modalities in interactive applications. We are interested in both development of novel hardware and software technologies as well as evaluation of user experience. We apply our technologies in a variety of areas such as health, rehabilitation, education, art and entertainment.</p>
            <p className="mt-4">We are very interested in collaborating with other institutions and companies, for example via the Danish industrial Ph.D. and postdoc program. If you would like to collaborate, feel free to get in touch.</p>
            <p className="mt-4">We are particularly interested in researching topics related to sonic interaction design for multimodal environments, simulating walking experiences, sound rendering and spatialization, haptic interfaces, cinematic VR and evaluation of user experience in multimodal environments.</p>
            
            <h3 className="mt-4">Discover our current and past research projects.</h3>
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