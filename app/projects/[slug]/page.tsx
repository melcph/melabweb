import * as generated from "contentlayer/generated";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { useMDXComponent } from "next-contentlayer/hooks";
import { MDXComponents } from "mdx/types";
import Image from "next/image";
import Navigation from "@/app/components/nav";
import Footer from "@/app/footer/footer";
import ProjectCard from "../ProjectCard";

import dynamic from 'next/dynamic';
import { getProjectImageUrl } from "@/utils/urlHelpers";

const MdxVideoComponent = dynamic(() => import('@/app/components/VideoComponent'), { ssr: false });
const MdxImage = dynamic(() => import('@/app/components/Image'), { ssr: false });
const MdxExternalLink = dynamic(() => import('@/app/components/ExternalLink'), { ssr: false });
const MdxImageGallery = dynamic(() => import('@/app/components/ImageGallery'), { ssr: false });
const MdxVideo = dynamic(() => import('@/app/components/Video'), { ssr: false });

// Gets the post for the current page slug
// Renders the 404 page if the post does not exist. See https://beta.nextjs.org/docs/api-reference/notfound
function getProject(slug: string): generated.Project {
  const project = generated.allProjects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}

// Statically generates all post pages
// See https://beta.nextjs.org/docs/api-reference/generate-static-params
export function generateStaticParams() {
  return generated.allProjects.map((project) => ({ slug: project.slug }));
}

// Generates page metadata for the current post
// See https://beta.nextjs.org/docs/api-reference/metadata#generatemetadata-function
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getProject(params.slug);
  return { title: post.title, description: post.description };
}

// Calculates the Jaccard index of two arrays (compute the similarity of two arrays)
function jaccardIndex(a: string[], b: string[]) { 
  const intersection = a.filter(element => b.includes(element)); 
  // const union = [...new Set([...a, ...b])]; 
  const union = arrayUnion(a, b); 
  return intersection.length / union.length; 
}

function arrayUnion(a: string[], b: string[]) {
  const union: string[] = [];
  a.concat(b).forEach((element) => {
    if(union.indexOf(element) === -1) {
      union.push(element);
    }
  });
  return union;
}


function getRelatedProjects(project: generated.Project): generated.Project[] { 
  const rankings: { [key: number]: { index: number, score: number }[] } = {};

  generated.allProjects.forEach((project, index) => {
    // console.log("Project: " + project.skills);
    const scores = generated.allProjects.map((otherProject, otherIndex ) => ({
      index: otherIndex,
      score: jaccardIndex(project.skills, otherProject.skills),
    })).filter(({ index: otherIndex }) => otherIndex !== index); // exclude the current project itself

    rankings[index] = scores.sort((a, b) => b.score - a.score); // sort in descending order
    
  });

  // get the raking for the current project
  const currentProjectRanking = rankings[generated.allProjects.indexOf(project)];

  // related projects are the top 3 projects with the highest scores
  const relatedProjects: generated.Project[] = currentProjectRanking.slice(0, 3).map(({ index }) => generated.allProjects[index]);

  return relatedProjects;

}

// Add your custom React components here to use them in your MDX files
const mdxComponents: MDXComponents = { MdxVideoComponent, MdxImage, MdxExternalLink, MdxImageGallery, MdxVideo };

export default function Project({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  const MDXContent = useMDXComponent(project.body.code);

  const relatedProjects: generated.Project[] = getRelatedProjects(project);
  const isTargetProject =
  project.title ===
  "Vibrotactile Augmentation Of Music For Cochlear Implant Users";
  return (
    <>
      <Navigation />
      <div className=" dark:bg-black bg-opacity-70 min-h-screen">
        <main className="mt-16 mx-auto  py-16 ">
          <article className="mx-auto max-w-5xl">
            <header className="flex flex-col p-6 rounded-lg dark:bg-black bg-opacity-30">
              <h1 className=" text-4xl">
                {project.title}: {project.description}
              </h1>
    
              {/* Image Section */}
              <div className="relative h-40 md:h-60 lg:h-96 mt-6 shadow-lg">
                <Image
                  src={getProjectImageUrl(project.imageUrl)}
                  alt={project.title}
                  fill={true}
                  objectFit="cover"
                />
              </div>
            </header>

            <div className="prose m-6 mt-16 lg:prose-lg prose-quoteless prose-blockquote:text-lg dark:text-white dark:prose-headings:text-white dark:prose-a:text-white dark:prose-blockquote:text-white">
              {/* Conditional Button */}
              {isTargetProject && (
                <div className="mb-8">
                  <a
                    href="/studies"
                    className="bg-blue-400 dark:bg-opacity-50 dark:bg-blue-600 hover:bg-blue-500 dark:hover:bg-blue-700 px-6 py-2 rounded-full text-lg font-semibold transition duration-300 inline-block"
                    style={{
                      fontSize: "clamp(25px, 4vw, 30px)", // Dynamically scales between 20px and 30px based on viewport width
                      whiteSpace: "nowrap", // Ensures the text stays on one line
                    }}
                  >
                    Ongoing study - click to join
                  </a>
                </div>
              )}
              <MDXContent components={mdxComponents} />
            </div>
          </article>
        </main>

        {/* Related Projects Section */}
        <div className="py-8 mx-4 mt-4 lg:mx-0 bg-sky-200 dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-50 rounded-lg p-4 lg:p-12">
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-4xl dark:text-white m-4">Related Projects</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center mx-auto ">
            {relatedProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                comesFromRelatedProjects={true}
              />
            ))}
          </div>
        </div>
        </div>

      </div>

      <Footer />
    </>
  );
}
