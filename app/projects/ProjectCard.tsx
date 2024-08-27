import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from 'contentlayer/generated'
import { getProjectImageUrl } from '@/utils/urlHelpers';


const ProjectCard = ({ project, comesFromRelatedProjects }: { project: Project, comesFromRelatedProjects: boolean }) => {

  const projectUrl = !comesFromRelatedProjects ? project.url: project.urlAsRelatedProject;
  
  // console.log("comesFromRelatedProjects: " + comesFromRelatedProjects);

  return (
    <Link href={projectUrl} passHref>
      <div className="relative rounded-lg shadow-lg mb-4 overflow-hidden dark:text-stone-200 group hover:bg-slate-200 dark:hover:bg-gray-900">
        {/* Image Section */}
        <div className="relative h-40 md:h-60 lg:h-96 group-hover:scale-105 transition-transform duration-300">
          <Image
            src={getProjectImageUrl(project.imageUrl)}
            alt={project.title}
            fill={true}
            style={{objectFit: "cover"}}
          />
        </div>

        {/* Content Section */}
        <div className="p-4 opacity-100 group-hover:opacity-100 transition-opacity duration-300">
          <h2 className="text-lg mb-2">{project.title}</h2>
          <p className="mb-2">{project.description}</p>

          {/* Skills Section */}
          <div className="mt-2 border-t border-gray-300 py-4">
            <p className="text-xs">{project.skills.join(" - ")}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;