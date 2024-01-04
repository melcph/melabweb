import ProjectCard from './ProjectCard';
import { Project, allProjects } from 'contentlayer/generated';

const ProjectTypeSection = ({ title, projects }: { title: string, projects: Project[] }) => {

  return (
    <section className="py-8 mx-4 mt-4 lg:mx-0 p-4 lg:p-12">
      {/* Project Type Title */}
      <h2 className="text-2xl font-semibold mb-6 underline underline-offset-4 text-center">{title}</h2>

      {/* List of Project Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center mx-auto ">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            comesFromRelatedProjects={false}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectTypeSection;