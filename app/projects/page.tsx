"use client";

import React, { use, useEffect, useState } from "react";
import ProjectTypeSection from "./ProjectTypeSection";
import Footer from "../footer/footer";
import Navigation from "../components/nav";
import { Project, allProjects } from 'contentlayer/generated';
import AnimatedTabs, { Tab } from "../components/AnimatedTabs";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";


function getPastProjects(): Project[] {
  const pastProjects = allProjects.filter((p) => p.finished);
  return pastProjects;
}

function getCurrentProjects(): Project[] {
  const currentProjects = allProjects.filter((project) => project.finished === false || typeof project.finished === 'undefined');
  return currentProjects;
}

const ProjectsPage = () => {
  
  const searchParams = useSearchParams();

  // 1. accessible interaction design
  // 2. extended reality
  // 3. sonic interaction design
  // 4. haptic interfaces
  // 5. participatory design
  // 6. multisensory interactions
  const tabs: Tab[] = [
    { id: 'all', label: 'All' },
    { id: 'accessible-interaction-design', label: 'Accessible Interaction Design' },
    { id: 'extended-reality', label: 'Extended Reality' },
    { id: 'sonic-interaction-design', label: 'Sonic Interaction Design' },
    { id: 'haptic-interfaces', label: 'Haptic Interfaces' },
    { id: 'participatory-design', label: 'Participatory Design' },
    { id: 'multisensory-interactions', label: 'Multisensory Interactions' },
  ];
  

  const [activeTab, setActiveTab] = useState<Tab>(tabs[0]); // default tab is "All" tab, i.e. tabs[0]
  const [pastProjects, setPastProjects] = useState<Project[]>(getPastProjects());
  const [currentProjects, setCurrentProjects] = useState<Project[]>(getCurrentProjects());
  

  useEffect(() => {
    const activeTabQueryParam = searchParams.get("activeTab");
    if( activeTabQueryParam) {
      const activeTab = { id: activeTabQueryParam, label: activeTabQueryParam };
      handleTabChange(activeTab);
    }
  }, [searchParams]);

  const handleTabChange = (tab: Tab) => { 
    console.log("Tab changed to: " + tab.id);

    setActiveTab(tab);

    switch (tab.id) {
      // go through each tab and set the corresponding projects using the tabs id from the tabs array
      // all projects
      case tabs[0].id:
        setPastProjects(getPastProjects());
        setCurrentProjects(getCurrentProjects());
        break;
      case tabs[1].id:
        setPastProjects(getPastProjects().filter((project) => project.skills.includes(tabs[1].label)));
        setCurrentProjects(getCurrentProjects().filter((project) => project.skills.includes(tabs[1].label)));
        break;
      case tabs[2].id:
        setPastProjects(getPastProjects().filter((project) => project.skills.includes(tabs[2].label)));
        setCurrentProjects(getCurrentProjects().filter((project) => project.skills.includes(tabs[2].label)));
        break;
      case tabs[3].id:
        setPastProjects(getPastProjects().filter((project) => project.skills.includes(tabs[3].label)));
        setCurrentProjects(getCurrentProjects().filter((project) => project.skills.includes(tabs[3].label)));
        break;
      case tabs[4].id:
        setPastProjects(getPastProjects().filter((project) => project.skills.includes(tabs[4].label)));
        setCurrentProjects(getCurrentProjects().filter((project) => project.skills.includes(tabs[4].label)));
        break;
      case tabs[5].id:
        setPastProjects(getPastProjects().filter((project) => project.skills.includes(tabs[5].label)));
        setCurrentProjects(getCurrentProjects().filter((project) => project.skills.includes(tabs[5].label)));
        break;
      case tabs[6].id:
        setPastProjects(getPastProjects().filter((project) => project.skills.includes(tabs[6].label)));
        setCurrentProjects(getCurrentProjects().filter((project) => project.skills.includes(tabs[6].label)));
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
              We are very interested in collaborating with other institutions and companies,
              for example through common research projects or industrial Ph.D. and postdoc program.
              If you would like to collaborate, feel free to <Link href="contact">get in touch</Link>.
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

          <AnimatedTabs tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange}/>       
          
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
