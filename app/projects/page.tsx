"use client";

import React, { useState } from "react";
import ProjectTypeSection from "./ProjectTypeSection";
import Footer from "../footer/footer";
import Navigation from "../components/nav";
import { Project, allProjects } from 'contentlayer/generated';
import AnimatedTabs, { Tab } from "../components/AnimatedTabs";


function getPastProjects(): Project[] {
  const pastProjects = allProjects.filter((p) => p.finished);
  return pastProjects;
}

function getCurrentProjects(): Project[] {
  const currentProjects = allProjects.filter((project) => project.finished === false || typeof project.finished === 'undefined');
  return currentProjects;
}

const ProjectsPage = () => {
  
  const [pastProjects, setPastProjects] = useState<Project[]>(getPastProjects());
  const [currentProjects, setCurrentProjects] = useState<Project[]>(getCurrentProjects());

  const handleTabChange = (tab: Tab) => { 
    console.log("Tab changed to: " + tab.id);

    switch (tab.id) {
      case "all":
        setPastProjects(getPastProjects());
        setCurrentProjects(getCurrentProjects());
        break;
      case "accessible-interaction-design":
        setPastProjects(getPastProjects().filter((p) => p.skills.includes("Accessible Interaction Design")));
        setCurrentProjects(getCurrentProjects().filter((p) => p.skills.includes("Accessible Interaction Design")));
        break;
      case "extended-reality":
        setPastProjects(getPastProjects().filter((p) => p.skills.includes("Extended Reality")));
        setCurrentProjects(getCurrentProjects().filter((p) => p.skills.includes("Extended Reality")));
        break;
      case "sonic-interaction-design":
        setPastProjects(getPastProjects().filter((p) => p.skills.includes("Sonic Interaction Design")));
        setCurrentProjects(getCurrentProjects().filter((p) => p.skills.includes("Sonic Interaction Design")));
        break;
      case "haptic-interfaces":
        setPastProjects(getPastProjects().filter((p) => p.skills.includes("Haptic Interfaces")));
        setCurrentProjects(getCurrentProjects().filter((p) => p.skills.includes("Haptic Interfaces")));
        break;
      case "participatory-design":
        setPastProjects(getPastProjects().filter((p) => p.skills.includes("Participatory Design")));
        setCurrentProjects(getCurrentProjects().filter((p) => p.skills.includes("Participatory Design")));
        break;
      case "multisensory-interactions":
        setPastProjects(getPastProjects().filter((p) => p.skills.includes("Multisensory Interactions")));
        setCurrentProjects(getCurrentProjects().filter((p) => p.skills.includes("Multisensory Interactions")));
        break;
      default:
        setPastProjects(getPastProjects());
        setCurrentProjects(getCurrentProjects());
        break;
    }
  };
  
  return (
    <>
      <Navigation />

      <div className="dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-30">
        <div className="max-w-7xl mx-auto">
          <header className="pt-32 p-4 pb-12 prose  mt-16 lg:prose-lg dark:prose-invert">
            <h1 className="text-4xl font-semibold">Our Projects</h1>

            <blockquote>
              You can find a comprehensive list of publications affiliated with
              the Multisensory Experience Lab{" "}
              <a
                href="https://vbn.aau.dk/en/organisations/multisensory-experience-laboratory/publications/"
                target="_blank"
              >
                here
              </a>
              .
            </blockquote>

            <p className="mt-4">
              In the Multisensory Experience Lab we investigate the combination
              of different input and output modalities in interactive
              applications. We are interested in both development of novel
              hardware and software technologies as well as evaluation of user
              experience. We apply our technologies in a variety of areas such
              as health, rehabilitation, education, art and entertainment.
            </p>
            <p className="mt-4">
              We are very interested in collaborating with other institutions
              and companies, for example via the Danish industrial Ph.D. and
              postdoc program. If you would like to collaborate, feel free to
              get in touch.
            </p>
            <p className="mt-4">
              We are particularly interested in researching topics related to
              sonic interaction design for multimodal environments, simulating
              walking experiences, sound rendering and spatialization, haptic
              interfaces, cinematic VR and evaluation of user experience in
              multimodal environments.
            </p>

            <h3 className="mt-4">
              Discover our current and past research projects.
            </h3>
          </header>   

          <AnimatedTabs onTabChange={handleTabChange}/>       
          
          {/* Current Projects, if there are any */}
          {currentProjects.length > 0 && (
            <ProjectTypeSection
              title="Current Projects"
              projects={currentProjects}
            />
          )}

          {/* Past Projects, if there are any */}
          {pastProjects.length > 0 && (
            <ProjectTypeSection title="Past Projects" projects={pastProjects} />
          )}
        </div>
      </div>

      {/* Footer Section */}
      <Footer />
    </>
  );
};

export default ProjectsPage;
