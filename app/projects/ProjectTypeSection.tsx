"use client";
import React, { useState } from 'react';
import ProjectCard from './ProjectCard'; // Import the ProjectCard component


export interface Project {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    learnMoreUrl: string;
    skills: string[]; // Define skills as an array of strings
    // Add other properties as needed
  }

const ProjectTypeSection = ({ title, data }: { title: string; data: Project[] }) => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
    const handleProjectClick = (project: Project) => {
      setSelectedProject(project === selectedProject ? null : project);
    };

  return (
    <section className="py-8 mx-4 mt-4 lg:mx-0 bg-gray-800 bg-opacity-10 rounded-lg p-4 lg:p-12">
      {/* Project Type Title */}
      <h2 className="text-2xl font-semibold mb-6 underline underline-offset-4 text-center">{title}</h2>

      {/* List of Project Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-8 justify-center mx-auto ">
        {data.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isSelected={project === selectedProject}
            onClick={() => handleProjectClick(project)}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectTypeSection;